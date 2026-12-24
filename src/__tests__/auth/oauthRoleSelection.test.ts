import { describe, it, expect, vi, beforeEach } from "vitest";

const mockDelete = vi.fn();
vi.mock("next/headers", () => ({
    cookies: vi.fn().mockImplementation(async () => ({ delete: mockDelete })),
    headers: vi.fn().mockImplementation(async () => new Headers()),
}));

const mockRedirect = vi.fn((url: string) => {
    throw new Error(`REDIRECT:${url}`);
});
vi.mock("next/navigation", () => ({
    redirect: (url: string) => mockRedirect(url),
    useRouter: () => ({ push: vi.fn() }),
}));

const mockSet = vi.fn().mockReturnValue({ where: vi.fn().mockResolvedValue([]) });
const mockUpdate = vi.fn().mockReturnValue({ set: mockSet });
const mockFindFirst = vi.fn();

vi.mock("@/lib/db", () => ({
    db: {
        update: vi.fn().mockImplementation((...args) => mockUpdate(...args)),
        query: {
            users: { findFirst: vi.fn().mockImplementation((...args) => mockFindFirst(...args)) },
            inviteLinks: { findFirst: vi.fn(), findMany: vi.fn() },
        },
    },
}));

vi.mock("@/lib/db/schema", () => ({
    users: { id: "id", role: "role", metadata: "metadata" },
    inviteLinks: {},
}));

vi.mock("drizzle-orm", () => ({
    eq: vi.fn(() => "eq-condition"),
    and: vi.fn(() => "and-condition"),
}));

const mockGetSession = vi.fn();
vi.mock("@/lib/auth/config", () => ({
    auth: {
        api: {
            getSession: vi.fn().mockImplementation((...args) => mockGetSession(...args)),
        },
    },
}));

import { confirmOnboardingRole } from "@/lib/actions/auth";
import DashboardRootPage from "@/app/dashboard/page";
import OnboardingPage from "@/app/(auth)/onboarding/page";

describe("OAuth Onboarding & Role Selection (FIK-17)", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe("confirmOnboardingRole", () => {
        it("returns Unauthorized if session is missing", async () => {
            mockGetSession.mockResolvedValueOnce(null);
            const res = await confirmOnboardingRole("Mentee");
            expect(res).toEqual({ success: false, error: "Unauthorized" });
        });

        it("updates role and sets roleConfirmed: true in metadata", async () => {
            mockGetSession.mockResolvedValueOnce({ user: { id: "user-oauth-1" } });
            mockFindFirst.mockResolvedValueOnce({
                metadata: { source: "google_oauth" },
                ndaSigned: false,
            });

            const res = await confirmOnboardingRole("Mentee");

            expect(mockSet).toHaveBeenCalledWith({
                role: "Mentee",
                metadata: {
                    source: "google_oauth",
                    roleConfirmed: true,
                },
            });
            expect(mockDelete).toHaveBeenCalledWith("__Secure-better-auth.session_data");
            expect(mockDelete).toHaveBeenCalledWith("better-auth.session_data");
            expect(res).toEqual({ success: true, redirectTo: "/legal/nda" });
        });

        it("redirects to /pending-approval when selecting Mentor if NDA was already signed", async () => {
            mockGetSession.mockResolvedValueOnce({ user: { id: "user-oauth-2" } });
            mockFindFirst.mockResolvedValueOnce({
                metadata: {},
                ndaSigned: true,
            });

            const res = await confirmOnboardingRole("Mentor");
            expect(res).toEqual({ success: true, redirectTo: "/pending-approval?role=Mentor" });
        });
    });

    describe("DashboardRootPage intake and role protection", () => {
        it("redirects to /login if no session exists", async () => {
            mockGetSession.mockResolvedValueOnce(null);
            await expect(DashboardRootPage()).rejects.toThrow("REDIRECT:/login");
        });

        it("redirects incomplete Google OAuth user with unconfirmed role to /onboarding", async () => {
            mockGetSession.mockResolvedValueOnce({
                user: { id: "user-oauth-3", role: "Mentee" },
            });
            mockFindFirst.mockResolvedValueOnce({
                role: "Mentee",
                onboarded: false,
                intakeCompleted: false,
                ndaSigned: false,
                metadata: null,
            });

            await expect(DashboardRootPage()).rejects.toThrow("REDIRECT:/onboarding");
        });

        it("redirects Mentee with incomplete diagnostic intake to /onboarding", async () => {
            mockGetSession.mockResolvedValueOnce({
                user: { id: "user-oauth-4", role: "Mentee" },
            });
            mockFindFirst.mockResolvedValueOnce({
                role: "Mentee",
                onboarded: false,
                intakeCompleted: false,
                ndaSigned: true,
                metadata: { roleConfirmed: true },
            });

            await expect(DashboardRootPage()).rejects.toThrow("REDIRECT:/onboarding");
        });

        it("allows fully onboarded Mentee access to /dashboard/mentee", async () => {
            mockGetSession.mockResolvedValueOnce({
                user: { id: "user-oauth-5", role: "Mentee" },
            });
            mockFindFirst.mockResolvedValueOnce({
                role: "Mentee",
                onboarded: true,
                intakeCompleted: true,
                ndaSigned: true,
                metadata: { roleConfirmed: true },
            });

            await expect(DashboardRootPage()).rejects.toThrow("REDIRECT:/dashboard/mentee");
        });

        it("allows SuperAdmin direct access to /dashboard/admin without onboarding gate", async () => {
            mockGetSession.mockResolvedValueOnce({
                user: { id: "admin-1", role: "SuperAdmin" },
            });
            mockFindFirst.mockResolvedValueOnce({
                role: "SuperAdmin",
                onboarded: false,
                intakeCompleted: false,
                ndaSigned: false,
                metadata: null,
            });

            await expect(DashboardRootPage()).rejects.toThrow("REDIRECT:/dashboard/admin");
        });
    });

    describe("OnboardingPage routing", () => {
        it("redirects already onboarded users to their role dashboard", async () => {
            mockGetSession.mockResolvedValueOnce({ user: { id: "user-6", role: "Mentee" } });
            mockFindFirst.mockResolvedValueOnce({
                role: "Mentee",
                onboarded: true,
                ndaSigned: true,
                intakeCompleted: true,
            });

            await expect(OnboardingPage({ searchParams: Promise.resolve({}) })).rejects.toThrow("REDIRECT:/dashboard/mentee");
        });

        it("renders RoleSelectionScreen when role is not confirmed and user is not onboarded", async () => {
            mockGetSession.mockResolvedValueOnce({ user: { id: "user-7", role: "Mentee", name: "Alex" } });
            mockFindFirst.mockResolvedValueOnce({
                role: "Mentee",
                onboarded: false,
                ndaSigned: false,
                intakeCompleted: false,
                metadata: null,
                name: "Alex",
                email: "alex@example.com",
            });

            const element = await OnboardingPage({ searchParams: Promise.resolve({}) });
            expect(element).toBeDefined();
            // Should be the JSX element for RoleSelectionScreen
            expect((element as any).type).toBeDefined();
        });

        it("auto-confirms role when valid role query param is passed (e.g. from /register/mentee)", async () => {
            mockGetSession.mockResolvedValueOnce({ user: { id: "user-8", role: "Mentee" } });
            mockFindFirst.mockResolvedValueOnce({
                role: "Mentee",
                onboarded: false,
                ndaSigned: false,
                intakeCompleted: false,
                metadata: null,
            });

            await expect(
                OnboardingPage({ searchParams: Promise.resolve({ role: "Mentee" }) })
            ).rejects.toThrow("REDIRECT:/legal/nda");

            expect(mockSet).toHaveBeenCalledWith({
                role: "Mentee",
                metadata: { roleConfirmed: true },
            });
        });

        it("redirects to /legal/nda when role is confirmed but NDA is unsigned", async () => {
            mockGetSession.mockResolvedValueOnce({ user: { id: "user-9", role: "Mentee" } });
            mockFindFirst.mockResolvedValueOnce({
                role: "Mentee",
                onboarded: false,
                ndaSigned: false,
                intakeCompleted: false,
                metadata: { roleConfirmed: true },
            });

            await expect(OnboardingPage({ searchParams: Promise.resolve({}) })).rejects.toThrow("REDIRECT:/legal/nda");
        });

        it("redirects to /onboarding/intake when Mentee role is confirmed, NDA signed, but intake is incomplete", async () => {
            mockGetSession.mockResolvedValueOnce({ user: { id: "user-10", role: "Mentee" } });
            mockFindFirst.mockResolvedValueOnce({
                role: "Mentee",
                emailVerified: true,
                onboarded: false,
                ndaSigned: true,
                intakeCompleted: false,
                metadata: { roleConfirmed: true },
            });

            await expect(OnboardingPage({ searchParams: Promise.resolve({}) })).rejects.toThrow("REDIRECT:/onboarding/intake");
        });
    });

    describe("Existing accounts keep their role", () => {
        const existing = (overrides: Record<string, unknown>) => ({
            role: "Mentee",
            onboarded: false,
            ndaSigned: true,
            intakeCompleted: false,
            isApproved: false,
            emailVerified: true,
            metadata: null,
            ...overrides,
        });

        it.each([
            ["SuperAdmin", "/dashboard/admin"],
            ["Moderator", "/dashboard/moderator"],
        ])("sends %s from sign-in straight to their dashboard", async (role, href) => {
            mockGetSession.mockResolvedValueOnce({ user: { id: "staff", role } });
            mockFindFirst.mockResolvedValueOnce(existing({ role, ndaSigned: false }));

            await expect(OnboardingPage({ searchParams: Promise.resolve({}) })).rejects.toThrow(`REDIRECT:${href}`);
        });

        it.each([
            ["SuperAdmin", { role: "SuperAdmin" }],
            ["Moderator", { role: "Moderator" }],
            ["approved Mentor", { role: "Mentor", isApproved: true }],
            ["onboarded Mentee", { onboarded: true, intakeCompleted: true }],
            ["approved Mentee", { isApproved: true }],
        ])("ignores a role query param for %s", async (_label, overrides) => {
            mockGetSession.mockResolvedValueOnce({ user: { id: "existing" } });
            mockFindFirst.mockResolvedValueOnce(existing(overrides));

            await expect(
                OnboardingPage({ searchParams: Promise.resolve({ role: "NGO" }) })
            ).rejects.toThrow("REDIRECT:");
            expect(mockSet).not.toHaveBeenCalled();
        });

        it.each([
            ["SuperAdmin", { role: "SuperAdmin" }],
            ["Moderator", { role: "Moderator" }],
            ["approved Mentor", { role: "Mentor", isApproved: true }],
        ])("confirmOnboardingRole does not overwrite %s", async (_label, overrides) => {
            mockGetSession.mockResolvedValueOnce({ user: { id: "existing" } });
            mockFindFirst.mockResolvedValueOnce(existing(overrides));

            const res = await confirmOnboardingRole("Mentee");
            expect(mockSet).not.toHaveBeenCalled();
            expect(res).toEqual({ success: true, redirectTo: "/dashboard" });
        });

        it("does not ask an approved Mentor to choose a role again", async () => {
            const mentor = existing({ role: "Mentor", isApproved: true });
            mockGetSession.mockResolvedValue({ user: { id: "mentor", role: "Mentor" } });
            mockFindFirst.mockResolvedValue(mentor);

            await expect(DashboardRootPage()).rejects.toThrow("REDIRECT:/dashboard/mentor");
            await expect(OnboardingPage({ searchParams: Promise.resolve({}) })).rejects.toThrow("REDIRECT:/dashboard/mentor");
        });

        it("does not write a role when the account lookup fails", async () => {
            mockGetSession.mockReset();
            mockFindFirst.mockReset();
            mockGetSession.mockResolvedValueOnce({ user: { id: "admin", role: "SuperAdmin" } });
            mockFindFirst.mockRejectedValueOnce(new Error("db down"));

            await expect(
                OnboardingPage({ searchParams: Promise.resolve({ role: "Mentee" }) })
            ).rejects.toThrow("REDIRECT:/dashboard/admin");
            expect(mockSet).not.toHaveBeenCalled();
        });
    });
});
