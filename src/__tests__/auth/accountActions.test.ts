// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from "vitest";

const state = vi.hoisted(() => ({
    session: null as { user: Record<string, unknown> } | null,
    user: undefined as Record<string, unknown> | undefined,
    invite: undefined as Record<string, unknown> | undefined,
    updates: [] as Array<{ table: string; values: Record<string, unknown>; where: unknown }>,
    inserts: [] as Array<Record<string, unknown>>,
    deletedCookies: [] as string[],
}));

vi.mock("next/headers", () => ({
    cookies: async () => ({ delete: (name: string) => state.deletedCookies.push(name) }),
    headers: async () => new Headers(),
}));

vi.mock("@/lib/db/schema", () => ({
    users: { table: "users", id: "users.id" },
    inviteLinks: {
        table: "inviteLinks",
        id: "invite.id",
        token: "invite.token",
        isUsed: "invite.isUsed",
        roleAssigned: "invite.roleAssigned",
    },
}));

vi.mock("drizzle-orm", () => ({
    eq: (column: string, value: unknown) => ({ [column]: value }),
    and: (...conditions: object[]) => Object.assign({}, ...conditions),
}));

vi.mock("@/lib/db", () => ({
    db: {
        update: ({ table }: { table: string }) => ({
            set: (values: Record<string, unknown>) => ({
                where: async (where: unknown) => {
                    state.updates.push({ table, values, where });
                },
            }),
        }),
        insert: () => ({
            values: async (values: Record<string, unknown>) => {
                state.inserts.push(values);
            },
        }),
        query: {
            users: {
                findFirst: async ({ where }: { where: Record<string, unknown> }) =>
                    where["users.id"] === INVITER.id ? inviter : state.user,
            },
            inviteLinks: {
                findFirst: async () => (state.invite?.isUsed ? undefined : state.invite),
                findMany: async () => (state.invite ? [state.invite] : []),
            },
        },
    },
}));

vi.mock("@/lib/email/service", () => ({
    EmailService: { sendModeratorInvitation: vi.fn().mockResolvedValue(true) },
}));

vi.mock("@/lib/auth/config", () => ({
    auth: { api: { getSession: async () => state.session } },
}));

import * as actions from "@/lib/actions/auth";

const {
    acceptStaffInvite,
    completeRegistration,
    confirmOnboardingRole,
    createModeratorInvite,
    finishAdminInvite,
    getAdminInvites,
} = actions;

const INVITER = { id: "inviter-1", role: "SuperAdmin", email: "founder@example.test" };
let inviter: Record<string, unknown> = INVITER;

const NEW_USER = {
    role: "Mentee",
    status: "pending",
    metadata: null,
    ndaSigned: false,
    onboarded: false,
    intakeCompleted: false,
    isApproved: false,
};

const OPEN_INVITE = {
    id: "invite-1",
    token: "token-1",
    inviterId: INVITER.id,
    inviteeEmail: "invitee@example.test",
    roleAssigned: "Moderator",
    moderationScope: "content",
    isUsed: false,
    expiresAt: new Date(Date.now() + 60_000),
};

const signIn = (user: Record<string, unknown> = {}) => {
    state.session = { user: { id: "user-1", email: "invitee@example.test", role: "Mentee", ...user } };
};

const STAFF_ROLES = ["SuperAdmin", "Moderator"];
type AnyRole = Parameters<typeof completeRegistration>[0];

describe("account and invite actions (FIK-246)", () => {
    beforeEach(() => {
        state.session = null;
        state.user = { ...NEW_USER };
        state.invite = { ...OPEN_INVITE };
        state.updates = [];
        state.inserts = [];
        state.deletedCookies = [];
        inviter = INVITER;
    });

    it("does not export actions that take a user id", () => {
        for (const name of ["setUserRole", "setModeratorScope", "setUserRoleAndApprove", "saveUserMetadata"]) {
            expect(actions).not.toHaveProperty(name);
        }
    });

    describe("completeRegistration", () => {
        it("refuses a signed-out caller", async () => {
            expect(await completeRegistration("Mentee", {})).toEqual({ success: false, error: "Unauthorized" });
            expect(state.updates).toEqual([]);
        });

        it.each([...STAFF_ROLES, "superadmin", "admin", ""])("refuses the role %j", async (role) => {
            signIn();
            const result = await completeRegistration(role as AnyRole, {});
            expect(result.success).toBe(false);
            expect(state.updates).toEqual([]);
        });

        it("updates only the signed-in person's account and clears their session cache", async () => {
            signIn();
            const result = await completeRegistration("Mentor", { meetingPreference: "Video Call" });
            expect(result).toEqual({ success: true });
            expect(state.updates).toEqual([
                {
                    table: "users",
                    values: { role: "Mentor", metadata: { meetingPreference: "Video Call" } },
                    where: { "users.id": "user-1" },
                },
            ]);
            expect(state.deletedCookies).toContain("__Secure-better-auth.session_data");
        });

        it("approves mentees automatically", async () => {
            signIn();
            await completeRegistration("Mentee", {});
            expect(state.updates[0].values).toMatchObject({ role: "Mentee", isApproved: true });
        });

        it.each(["Mentor", "CorporatePartner", "NGO"] as const)("does not approve %s", async (role) => {
            signIn();
            await completeRegistration(role, {});
            expect(state.updates[0].values).not.toHaveProperty("isApproved");
        });

        it.each([
            ["staff", { role: "Moderator" }],
            ["an approved mentee", { isApproved: true }],
            ["a mentor", { role: "Mentor" }],
            ["someone who has signed the NDA", { ndaSigned: true }],
            ["a suspended account", { status: "suspended" }],
            ["a rejected account", { status: "rejected" }],
            ["a confirmed role", { metadata: { roleConfirmed: true } }],
        ])("refuses %s", async (_label, overrides) => {
            signIn();
            state.user = { ...NEW_USER, ...overrides };
            const result = await completeRegistration("Mentee", {});
            expect(result.success).toBe(false);
            expect(state.updates).toEqual([]);
        });

        it("drops internal flags and unknown details", async () => {
            signIn();
            await completeRegistration("Mentor", { linkedIn: "in/a", roleConfirmed: "true", anything: "x" });
            expect(state.updates[0].values.metadata).toEqual({ linkedIn: "in/a" });
        });

        it("keeps organisation details to partner roles", async () => {
            signIn();
            await completeRegistration("Mentee", { orgType: "NGO" });
            await completeRegistration("NGO", { orgType: "NGO", orgName: "Trees" });
            expect(state.updates[0].values.metadata).toEqual({});
            expect(state.updates[1].values.metadata).toEqual({ orgType: "NGO", orgName: "Trees" });
        });

        it("does not overwrite saved details", async () => {
            signIn();
            state.user = { ...NEW_USER, metadata: { linkedIn: "in/original", source: "import" } };
            await completeRegistration("Mentor", { linkedIn: "in/new", website: "example.test" });
            expect(state.updates[0].values.metadata).toEqual({
                linkedIn: "in/original",
                source: "import",
                website: "example.test",
            });
        });
    });

    describe("acceptStaffInvite", () => {
        it("refuses a signed-out caller", async () => {
            expect(await acceptStaffInvite("token-1")).toEqual({ success: false, error: "Unauthorized" });
            expect(state.updates).toEqual([]);
        });

        it("applies the role and scope stored on the invite, then marks it used", async () => {
            signIn({ email: "Invitee@Example.test" });
            expect(await acceptStaffInvite("token-1")).toEqual({ success: true });
            expect(state.updates).toEqual([
                {
                    table: "users",
                    values: { role: "Moderator", moderationScope: "content" },
                    where: { "users.id": "user-1" },
                },
                { table: "inviteLinks", values: { isUsed: true }, where: { "invite.id": "invite-1" } },
            ]);
            expect(state.deletedCookies).toContain("__Secure-better-auth.session_data");
        });

        it.each([
            ["a missing invite", undefined],
            ["a used invite", { ...OPEN_INVITE, isUsed: true }],
            ["an expired invite", { ...OPEN_INVITE, expiresAt: new Date(Date.now() - 1) }],
            ["an invite for someone else", { ...OPEN_INVITE, inviteeEmail: "other@example.test" }],
            ["an invite with no named invitee", { ...OPEN_INVITE, inviteeEmail: null }],
            ["a partner invite", { ...OPEN_INVITE, roleAssigned: "CorporatePartner" }],
        ])("refuses %s", async (_label, invite) => {
            signIn();
            state.invite = invite;
            expect((await acceptStaffInvite("token-1")).success).toBe(false);
            expect(state.updates).toEqual([]);
        });

        it("refuses an invite whose sender is not a SuperAdmin", async () => {
            signIn();
            inviter = { ...INVITER, role: "Mentee" };
            expect((await acceptStaffInvite("token-1")).success).toBe(false);
            expect(state.updates).toEqual([]);
        });
    });

    describe("finishAdminInvite", () => {
        it("refuses a signed-out caller and a different person", async () => {
            expect((await finishAdminInvite("token-1")).success).toBe(false);
            signIn({ email: "other@example.test" });
            expect((await finishAdminInvite("token-1")).success).toBe(false);
            expect(state.updates).toEqual([]);
        });

        it("lets the seeded admin finish a setup invite that names no invitee", async () => {
            signIn({ id: INVITER.id, email: INVITER.email });
            state.invite = { ...OPEN_INVITE, inviteeEmail: null, roleAssigned: "SuperAdmin" };
            expect(await finishAdminInvite("token-1")).toEqual({ success: true });
            expect(state.updates).toEqual([
                { table: "inviteLinks", values: { isUsed: true }, where: { "invite.id": "invite-1" } },
            ]);
        });
    });

    describe("staff invites", () => {
        it.each([
            ["a signed-out caller", null],
            ["a mentee", { role: "Mentee" }],
            ["a moderator with every scope", { role: "Moderator", moderationScope: "all" }],
        ])("refuses to create or list invites for %s", async (_label, user) => {
            if (user) signIn(user);
            expect((await createModeratorInvite("new@example.test")).success).toBe(false);
            expect(await getAdminInvites()).toMatchObject({ success: false, data: [] });
            expect(state.inserts).toEqual([]);
        });

        it("records the signed-in SuperAdmin as the sender", async () => {
            signIn({ id: "admin-1", role: "SuperAdmin" });
            const result = await createModeratorInvite(" New@Example.test ", "content");
            expect(result.success).toBe(true);
            expect(state.inserts[0]).toMatchObject({
                inviterId: "admin-1",
                inviteeEmail: "new@example.test",
                roleAssigned: "Moderator",
                moderationScope: "content",
            });
            expect((await getAdminInvites()).data).toHaveLength(1);
        });
    });

    it.each(STAFF_ROLES)("confirmOnboardingRole refuses the role %s", async (role) => {
        signIn();
        const result = await confirmOnboardingRole(role as AnyRole);
        expect(result.success).toBe(false);
        expect(state.updates).toEqual([]);
    });
});
