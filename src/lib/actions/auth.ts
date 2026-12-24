"use server";

import { db } from "@/lib/db";
import { users, inviteLinks } from "@/lib/db/schema";
import { eq, and } from "drizzle-orm";
import { randomUUID } from "crypto";
import { EmailService } from "@/lib/email/service";
import { auth } from "@/lib/auth/config";
import { invalidateSessionCache } from "@/lib/auth/sessionCache";
import { requireCapability } from "@/lib/auth/guard";
import {
    isRoleSettled,
    isSelfServiceRole,
    isStaffRole,
    normalizeRole,
    type SelfServiceRole,
} from "@/lib/auth/roles";
import { registrationDetailsSchemas } from "@/lib/auth/registrationDetails";
import { headers } from "next/headers";

async function getSessionUser() {
    const session = await auth.api.getSession({ headers: await headers() });
    return session?.user ?? null;
}

async function findOpenInvite(token: string) {
    const invite = await db.query.inviteLinks.findFirst({
        where: and(eq(inviteLinks.token, token), eq(inviteLinks.isUsed, false)),
    });
    return invite && new Date() <= invite.expiresAt ? invite : null;
}

const isSameEmail = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

/**
 * Validates an invite token and returns the invitee email + role.
 * Works for both SuperAdmin setup tokens and moderator invite tokens.
 */
export async function validateAdminInvite(token: string) {
    try {
        const invite = await db.query.inviteLinks.findFirst({
            where: and(
                eq(inviteLinks.token, token),
                eq(inviteLinks.isUsed, false)
            )
        });

        if (!invite) {
            return { success: false, error: "Invalid or expired invite token" };
        }

        if (new Date() > invite.expiresAt) {
            return { success: false, error: "Invite token has expired" };
        }

        // For moderator invites, inviteeEmail is stored directly on the invite record
        if (invite.inviteeEmail) {
            return {
                success: true,
                data: {
                    email: invite.inviteeEmail,
                    name: null,
                    role: invite.roleAssigned,
                    moderationScope: invite.moderationScope ?? null,
                }
            };
        }

        // Fallback: look up the inviter (legacy SuperAdmin setup flow)
        const user = await db.query.users.findFirst({
            where: eq(users.id, invite.inviterId)
        });

        if (!user) {
            return { success: false, error: "Associated user not found" };
        }

        return {
            success: true,
            data: {
                email: user.email,
                name: user.name,
                role: invite.roleAssigned,
                moderationScope: invite.moderationScope ?? null,
            }
        };
    } catch (err: unknown) {
        return { success: false, error: err instanceof Error ? err.message : "An unknown error occurred" };
    }
}

/**
 * Marks an invite token as used after successful account setup. Only the person
 * the invite was issued to can do this.
 */
export async function finishAdminInvite(token: string) {
    try {
        const user = await getSessionUser();
        if (!user) return { success: false, error: "Unauthorized" };

        const invite = await findOpenInvite(token);
        // Setup invites for the seeded SuperAdmin name no invitee; they belong to the inviter.
        const isInvitee = invite?.inviteeEmail
            ? isSameEmail(invite.inviteeEmail, user.email)
            : invite?.inviterId === user.id;
        if (!invite || !isInvitee) {
            return { success: false, error: "This invite is not valid for your account" };
        }

        await db.update(inviteLinks).set({ isUsed: true }).where(eq(inviteLinks.id, invite.id));
        return { success: true };
    } catch (err: unknown) {
        return { success: false, error: err instanceof Error ? err.message : "An unknown error occurred" };
    }
}

/**
 * Gives the signed-in invitee the staff role and scope recorded on their invite.
 */
export async function acceptStaffInvite(token: string) {
    try {
        const user = await getSessionUser();
        if (!user) return { success: false, error: "Unauthorized" };

        const invite = await findOpenInvite(token);
        const inviter = invite && await db.query.users.findFirst({
            where: eq(users.id, invite.inviterId),
            columns: { role: true },
        });
        if (
            !invite?.inviteeEmail ||
            !isSameEmail(invite.inviteeEmail, user.email) ||
            !isStaffRole(invite.roleAssigned) ||
            normalizeRole(inviter?.role) !== "SuperAdmin"
        ) {
            return { success: false, error: "This invite is not valid for your account" };
        }

        await db.update(users).set({
            role: invite.roleAssigned,
            ...(invite.roleAssigned === "Moderator" && { moderationScope: invite.moderationScope }),
        }).where(eq(users.id, user.id));
        await db.update(inviteLinks).set({ isUsed: true }).where(eq(inviteLinks.id, invite.id));
        await invalidateSessionCache();
        return { success: true };
    } catch (err: unknown) {
        return { success: false, error: err instanceof Error ? err.message : "An unknown error occurred" };
    }
}

import { getBaseUrl } from "@/lib/utils/url";

/**
 * SuperAdmin creates an admin or moderator invite: generates token, stores it, sends email.
 */
export async function createModeratorInvite(
    inviteeEmail: string,
    moderationScope: string = "all",
    roleAssigned: "Moderator" | "SuperAdmin" = "Moderator"
) {
    try {
        await requireCapability("CREATE_MODERATOR_ACCOUNT");
        const inviter = await getSessionUser();
        if (!inviter) return { success: false, error: "Unauthorized" };

        const token = randomUUID();
        const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

        await db.insert(inviteLinks).values({
            inviterId: inviter.id,
            token,
            roleAssigned,
            inviteeEmail: inviteeEmail.trim().toLowerCase(),
            moderationScope: roleAssigned === "SuperAdmin" ? "all" : moderationScope,
            isUsed: false,
            expiresAt,
        });

        const appUrl = getBaseUrl();
        const inviteUrl = `${appUrl}/moderator-invite/${token}`;

        // Fire-and-forget email
        EmailService.sendModeratorInvitation(
            inviteeEmail,
            inviteeEmail.split("@")[0],
            "SuperAdmin",
            [roleAssigned === "SuperAdmin" ? "SuperAdmin (Full Platform Administration)" : moderationScope],
            inviteUrl
        ).catch((err) => console.error("Admin/Moderator invite email failed:", err));

        return { success: true, inviteUrl };
    } catch (err: unknown) {
        return { success: false, error: err instanceof Error ? err.message : "An unknown error occurred" };
    }
}

/**
 * Returns list of recent administrative invites with their active/used status.
 */
export async function getAdminInvites() {
    try {
        await requireCapability("CREATE_MODERATOR_ACCOUNT");
        const appUrl = getBaseUrl();

        const list = await db.query.inviteLinks.findMany({
            where: and(
                eq(inviteLinks.roleAssigned, "Moderator")
            ),
            orderBy: (t, { desc }) => [desc(t.createdAt)],
            limit: 30,
        });

        const formatted = list.map((inv) => ({
            id: inv.id,
            email: inv.inviteeEmail,
            role: inv.roleAssigned,
            scope: inv.moderationScope,
            isUsed: inv.isUsed,
            isExpired: new Date() > inv.expiresAt,
            expiresAt: inv.expiresAt,
            createdAt: inv.createdAt,
            inviteUrl: `${appUrl}/moderator-invite/${inv.token}`,
        }));

        return { success: true, data: formatted };
    } catch (err: unknown) {
        return { success: false, error: err instanceof Error ? err.message : "Failed to load invites", data: [] };
    }
}

/**
 * Records the role and registration details for the signed-in person's own new
 * account. Mentees are approved automatically; every other role waits for review.
 */
export async function completeRegistration(role: SelfServiceRole, details: Record<string, string>) {
    try {
        const user = await getSessionUser();
        if (!user) return { success: false, error: "Unauthorized" };
        if (!isSelfServiceRole(role)) return { success: false, error: "Invalid role" };

        const parsed = registrationDetailsSchemas[role].safeParse(details);
        if (!parsed.success) return { success: false, error: "Invalid registration details" };

        const existing = await db.query.users.findFirst({
            where: eq(users.id, user.id),
            columns: {
                role: true,
                status: true,
                metadata: true,
                ndaSigned: true,
                onboarded: true,
                intakeCompleted: true,
                isApproved: true,
            },
        });
        if (!existing || existing.status !== "pending" || existing.ndaSigned || isRoleSettled(existing)) {
            return { success: false, error: "This account is already registered" };
        }

        await db.update(users).set({
            role,
            metadata: { ...parsed.data, ...existing.metadata },
            ...(role === "Mentee" && { isApproved: true }),
        }).where(eq(users.id, user.id));
        await invalidateSessionCache();
        return { success: true };
    } catch (err: unknown) {
        return { success: false, error: err instanceof Error ? err.message : "An unknown error occurred" };
    }
}

/**
 * Triggers a password reset email via Better Auth.
 */
export async function requestPasswordResetAction(email: string) {
    try {
        const baseUrl = getBaseUrl();
        await (auth.api as any).requestPasswordReset({
            body: {
                email: email.trim().toLowerCase(),
                redirectTo: `${baseUrl}/reset-password`,
            }
        });
        return { success: true };
    } catch (err: unknown) {
        console.error("[requestPasswordResetAction] error:", err);
        return { success: false, error: err instanceof Error ? err.message : "Failed to send reset link" };
    }
}

/**
 * Confirms or updates the user's platform role during onboarding (e.g. for Google OAuth signups).
 */
export async function confirmOnboardingRole(role: SelfServiceRole) {
    try {
        const user = await getSessionUser();
        if (!user) return { success: false, error: "Unauthorized" };
        if (!isSelfServiceRole(role)) return { success: false, error: "Invalid role" };

        const userId = user.id;
        const existing = await db.query.users.findFirst({
            where: eq(users.id, userId),
            columns: {
                role: true,
                metadata: true,
                ndaSigned: true,
                onboarded: true,
                intakeCompleted: true,
                isApproved: true,
            },
        });
        if (!existing) {
            return { success: false, error: "Account not found" };
        }
        if (isRoleSettled(existing)) {
            return { success: true, redirectTo: "/dashboard" };
        }

        await db.update(users).set({
            role,
            metadata: {
                ...existing.metadata,
                roleConfirmed: true,
            },
        }).where(eq(users.id, userId));

        await invalidateSessionCache();

        let redirectTo = "/legal/nda";
        if (existing.ndaSigned) {
            if (role === "Mentee") {
                redirectTo = "/onboarding/intake";
            } else if (role === "Mentor") {
                redirectTo = "/pending-approval?role=Mentor";
            } else if (role === "CorporatePartner") {
                redirectTo = "/pending-approval?role=Corporate Partner";
            } else if (role === "NGO") {
                redirectTo = "/pending-approval?role=NGO Partner";
            }
        }

        return { success: true, redirectTo };
    } catch (err: unknown) {
        return { success: false, error: err instanceof Error ? err.message : "Failed to confirm role" };
    }
}
