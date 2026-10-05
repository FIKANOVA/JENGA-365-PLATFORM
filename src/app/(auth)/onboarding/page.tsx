import { auth } from "@/lib/auth/config";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { getDashboardHref } from "@/lib/auth/roles";
import { invalidateSessionCache } from "@/lib/auth/sessionCache";
import RoleSelectionScreen from "./RoleSelectionScreen";

const VALID_SELECTABLE_ROLES = ["Mentee", "Mentor", "CorporatePartner", "NGO"] as const;
type SelectableRole = typeof VALID_SELECTABLE_ROLES[number];

export default async function OnboardingPage({
    searchParams,
}: {
    searchParams: Promise<{ reason?: string; role?: string }>;
}) {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user?.id) redirect("/login");

    const sessionUser = session.user as any;
    let dbUser = null;
    try {
        dbUser = await db.query.users.findFirst({
            where: eq(users.id, session.user.id),
            columns: {
                role: true,
                ndaSigned: true,
                emailVerified: true,
                onboarded: true,
                intakeCompleted: true,
                isApproved: true,
                metadata: true,
                name: true,
                email: true,
            },
        });
    } catch (err) {
        console.error("[OnboardingPage] Live DB lookup failed, falling back to session data:", err);
    }

    const user = { ...sessionUser, ...dbUser };
    const params = await searchParams;

    if (params.role && VALID_SELECTABLE_ROLES.includes(params.role as SelectableRole)) {
        const targetRole = params.role as SelectableRole;
        const currentMeta = (dbUser?.metadata as Record<string, unknown>) || {};
        if (user.role !== targetRole || !currentMeta.roleConfirmed) {
            const updatedMeta = { ...currentMeta, roleConfirmed: true };
            await db.update(users).set({
                role: targetRole,
                metadata: updatedMeta,
            }).where(eq(users.id, session.user.id));
            await invalidateSessionCache();
            user.role = targetRole;
            user.metadata = updatedMeta;
        }
    }

    const meta = (user.metadata as Record<string, unknown>) || {};
    const roleConfirmed = meta.roleConfirmed === true;

    if (user.onboarded) {
        redirect(getDashboardHref(user.role));
    }

    if (!roleConfirmed) {
        return (
            <RoleSelectionScreen
                userName={user.name || user.email?.split("@")[0] || "there"}
                currentRole={user.role}
            />
        );
    }

    if (!user.ndaSigned) {
        redirect("/legal/nda");
    }

    if (user.role === "Mentee") {
        if (!user.emailVerified) {
            redirect("/check-email");
        }
        if (!user.intakeCompleted) {
            redirect("/onboarding/intake");
        }
    } else if (user.role === "Mentor" && !user.isApproved) {
        redirect("/pending-approval?role=Mentor");
    } else if (user.role === "CorporatePartner" && !user.isApproved) {
        redirect("/pending-approval?role=Corporate Partner");
    } else if (user.role === "NGO" && !user.isApproved) {
        redirect("/pending-approval?role=NGO Partner");
    }

    if (params.reason === "interview_required") {
        redirect("/dashboard/profile");
    }

    redirect(getDashboardHref(user.role));
}
