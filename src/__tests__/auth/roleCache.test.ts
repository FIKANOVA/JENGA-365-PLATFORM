import { describe, it, expect, vi, beforeEach } from "vitest";

const mockDelete = vi.fn();
vi.mock("next/headers", () => ({
    cookies: vi.fn().mockImplementation(async () => ({ delete: mockDelete })),
    headers: vi.fn().mockImplementation(async () => new Headers()),
}));

const mockSet = vi.fn().mockReturnValue({ where: vi.fn().mockResolvedValue([]) });
const mockUpdate = vi.fn().mockReturnValue({ set: mockSet });

vi.mock("@/lib/db", () => ({
    db: {
        update: vi.fn().mockImplementation((...args) => mockUpdate(...args)),
        query: {
            inviteLinks: { findFirst: vi.fn(), findMany: vi.fn() },
            users: { findFirst: vi.fn() },
        },
    },
}));

vi.mock("@/lib/db/schema", () => ({
    users: { id: "id", role: "role", moderationScope: "moderationScope", isApproved: "isApproved" },
    inviteLinks: {},
}));

vi.mock("drizzle-orm", () => ({
    eq: vi.fn(() => "eq-condition"),
    and: vi.fn(() => "and-condition"),
}));

vi.mock("@/lib/email/service", () => ({
    EmailService: {
        sendModeratorInvitation: vi.fn().mockResolvedValue(true),
    },
}));

vi.mock("@/lib/auth/config", () => ({
    auth: {
        api: {},
    },
}));

import { setUserRole, setModeratorScope, setUserRoleAndApprove } from "@/lib/actions/auth";

describe("role and scope cache invalidation", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("setUserRole updates user record and invalidates session cache", async () => {
        const result = await setUserRole("user-123", "Mentor");
        expect(result).toEqual({ success: true });
        expect(mockSet).toHaveBeenCalledWith({ role: "Mentor" });
        expect(mockDelete).toHaveBeenCalledWith("__Secure-better-auth.session_data");
        expect(mockDelete).toHaveBeenCalledWith("better-auth.session_data");
    });

    it("setModeratorScope updates moderation scope and invalidates session cache", async () => {
        const result = await setModeratorScope("user-456", "content");
        expect(result).toEqual({ success: true });
        expect(mockSet).toHaveBeenCalledWith({ moderationScope: "content" });
        expect(mockDelete).toHaveBeenCalledWith("__Secure-better-auth.session_data");
        expect(mockDelete).toHaveBeenCalledWith("better-auth.session_data");
    });

    it("setUserRoleAndApprove updates role, approves user, and invalidates session cache", async () => {
        const result = await setUserRoleAndApprove("user-789", "Mentee");
        expect(result).toEqual({ success: true });
        expect(mockSet).toHaveBeenCalledWith({ role: "Mentee", isApproved: true });
        expect(mockDelete).toHaveBeenCalledWith("__Secure-better-auth.session_data");
        expect(mockDelete).toHaveBeenCalledWith("better-auth.session_data");
    });
});
