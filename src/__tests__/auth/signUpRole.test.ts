// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from "vitest";

const store = vi.hoisted((): Record<string, Record<string, unknown>[]> => {
    process.env.BETTER_AUTH_SECRET = "test-only-".repeat(4);
    delete process.env.SUPERADMIN_EMAILS;
    delete process.env.SUPERADMIN_EMAIL;
    return {};
});

vi.mock("better-auth/adapters/drizzle", async () => {
    const { memoryAdapter } = await import("better-auth/adapters/memory");
    return { drizzleAdapter: () => memoryAdapter(store) };
});

import { auth } from "@/lib/auth/config";

const signUp = (extra: Record<string, unknown> = {}) =>
    auth.api.signUpEmail({
        body: { name: "New Person", email: "new@example.test", password: "x".repeat(16), ...extra },
        asResponse: true,
    });

describe("sign-up role (FIK-246)", () => {
    beforeEach(() => {
        for (const table of ["user", "session", "account", "verification", "twoFactor"]) store[table] = [];
    });

    it("registers a new account as an unapproved mentee", async () => {
        expect((await signUp()).status).toBe(200);
        expect(store.user[0]).toMatchObject({ role: "Mentee", isApproved: false });
    });

    it("does not declare role as client input", () => {
        expect(auth.options.user.additionalFields.role.input).toBe(false);
    });

    it.each(["SuperAdmin", "Moderator", "Mentor"])("does not accept %s from the sign-up request", async (role) => {
        await signUp({ role });
        expect(store.user.filter((user) => user.role !== "Mentee")).toEqual([]);
    });

    it.each(["SuperAdmin", "Moderator"])("does not accept %s from a profile update", async (role) => {
        const cookie = (await signUp()).headers.getSetCookie().map((c) => c.split(";")[0]).join("; ");
        const body = { name: "Renamed", role };
        const response = await auth.api.updateUser({ body, headers: new Headers({ cookie }), asResponse: true });
        expect(response.status).toBe(400);
        expect(store.user[0].role).toBe("Mentee");
    });

    it.each(["SuperAdmin", "Moderator"])("creates %s as a mentee even from server code", async (role) => {
        const before = auth.options.databaseHooks.user.create.before;
        const result = await before({ email: "new@example.test", role } as unknown as Parameters<typeof before>[0]);
        expect(result.data).toMatchObject({ role: "Mentee" });
    });

    it("does not grant SuperAdmin from an unverified allowlisted address", async () => {
        process.env.SUPERADMIN_EMAILS = "admin@example.test";
        try {
            const before = auth.options.databaseHooks.user.create.before;
            const result = await before({ email: "admin@example.test", emailVerified: false } as Parameters<typeof before>[0]);
            expect(result.data).toMatchObject({ role: "Mentee", emailVerified: false });
        } finally {
            delete process.env.SUPERADMIN_EMAILS;
        }
    });

    it("grants SuperAdmin to a verified allowlisted address", async () => {
        process.env.SUPERADMIN_EMAILS = "admin@example.test";
        try {
            const before = auth.options.databaseHooks.user.create.before;
            const result = await before({ email: "admin@example.test", emailVerified: true } as Parameters<typeof before>[0]);
            expect(result.data).toMatchObject({ role: "SuperAdmin", isApproved: true, emailVerified: true });
        } finally {
            delete process.env.SUPERADMIN_EMAILS;
        }
    });
});
