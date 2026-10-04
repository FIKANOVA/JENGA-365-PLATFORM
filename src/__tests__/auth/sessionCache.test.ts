import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest, NextResponse } from "next/server";
import { invalidateSessionCache, SESSION_DATA_COOKIES } from "@/lib/auth/sessionCache";
import { middleware } from "../../../middleware";

const mockDelete = vi.fn();
const mockCookieStore = {
    delete: mockDelete,
};

vi.mock("next/headers", () => ({
    cookies: vi.fn().mockImplementation(async () => mockCookieStore),
    headers: vi.fn().mockImplementation(async () => new Headers()),
}));

describe("invalidateSessionCache", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("deletes all edge session cache cookies from cookieStore", async () => {
        await invalidateSessionCache();

        expect(mockDelete).toHaveBeenCalledWith("__Secure-better-auth.session_data");
        expect(mockDelete).toHaveBeenCalledWith("better-auth.session_data");
        expect(mockDelete).toHaveBeenCalledTimes(2);
    });

    it("deletes session cache cookies on provided NextResponse", async () => {
        const response = NextResponse.json({ ok: true });
        const resDeleteSpy = vi.spyOn(response.cookies, "delete");

        await invalidateSessionCache(response);

        for (const cookieName of SESSION_DATA_COOKIES) {
            expect(resDeleteSpy).toHaveBeenCalledWith(cookieName);
        }
    });

    it("handles failure or missing cookie store gracefully without throwing", async () => {
        const { cookies } = await import("next/headers");
        vi.mocked(cookies).mockRejectedValueOnce(new Error("Cookies not available outside request scope"));

        await expect(invalidateSessionCache()).resolves.toBeUndefined();
    });
});

describe("middleware session cache invalidation and bypass", () => {
    it("deletes session cache cookies on redirect when org partner has ndaSigned: false", () => {
        const payload = {
            user: {
                role: "CorporatePartner",
                ndaSigned: false,
            },
            expiresAt: Date.now() + 60_000,
        };
        const encoded = Buffer.from(JSON.stringify(payload)).toString("base64");

        const req = new NextRequest("https://jenga365.org/dashboard/partner");
        req.cookies.set("better-auth.session_token", "test-token");
        req.cookies.set("better-auth.session_data", `${encoded}.signature`);

        const res = middleware(req);
        expect(res.status).toBe(307);
        expect(res.headers.get("location")).toBe("https://jenga365.org/legal/nda?next=%2Fdashboard%2Fpartner");

        // The response must clear session_data cookies so subsequent navigation fetches fresh claims
        const setCookie = res.headers.get("set-cookie") || "";
        expect(setCookie).toContain("better-auth.session_data=");
        expect(setCookie).toContain("Expires=Thu, 01 Jan 1970 00:00:00 GMT");
    });

    it("allows request through to server components when session cache has been invalidated", () => {
        // Authenticated user with session_token, but session_data deleted by invalidateSessionCache()
        const req = new NextRequest("https://jenga365.org/dashboard/partner");
        req.cookies.set("better-auth.session_token", "test-token");

        const res = middleware(req);
        // Falls through to Server Components (status 200 / next with no redirect)
        expect(res.status).toBe(200);
        expect(res.headers.get("location")).toBeNull();
    });
});
