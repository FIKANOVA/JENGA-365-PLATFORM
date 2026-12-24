import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { getBaseUrl } from "@/lib/utils/url";

describe("FIK-14: Preview Deployment Auth & Callback URL Resolution", () => {
    const originalEnv = { ...process.env };

    beforeEach(() => {
        // Clear all relevant environment variables before each test
        delete process.env.VERCEL_ENV;
        delete process.env.VERCEL_URL;
        delete process.env.NEXT_PUBLIC_VERCEL_URL;
        delete process.env.NEXT_PUBLIC_APP_URL;
        delete process.env.BETTER_AUTH_URL;
        delete process.env.APP_URL;
    });

    afterEach(() => {
        process.env = { ...originalEnv };
    });

    describe("Vercel Preview Environment Resolution", () => {
        it("resolves to the active VERCEL_URL on preview deployments even when NEXT_PUBLIC_APP_URL is set to production", () => {
            process.env.VERCEL_ENV = "preview";
            process.env.VERCEL_URL = "jenga365-git-fik-14-fikanova.vercel.app";
            process.env.NEXT_PUBLIC_APP_URL = "https://jenga365.org";

            const baseUrl = getBaseUrl();
            expect(baseUrl).toBe("https://jenga365-git-fik-14-fikanova.vercel.app");
        });

        it("resolves to NEXT_PUBLIC_VERCEL_URL when VERCEL_URL is not set", () => {
            process.env.VERCEL_ENV = "preview";
            process.env.NEXT_PUBLIC_VERCEL_URL = "preview-branch.vercel.app";

            const baseUrl = getBaseUrl();
            expect(baseUrl).toBe("https://preview-branch.vercel.app");
        });

        it("correctly handles preview URLs that already include protocol and trailing slashes", () => {
            process.env.VERCEL_ENV = "preview";
            process.env.VERCEL_URL = "https://jenga365-deploy-42.vercel.app///";

            const baseUrl = getBaseUrl();
            expect(baseUrl).toBe("https://jenga365-deploy-42.vercel.app");
        });
    });

    describe("Explicit Preview URL Preservation", () => {
        it("preserves .vercel.app domain configured via NEXT_PUBLIC_APP_URL without redirecting to production", () => {
            process.env.NEXT_PUBLIC_APP_URL = "https://my-feature-branch.vercel.app";

            const baseUrl = getBaseUrl();
            expect(baseUrl).toBe("https://my-feature-branch.vercel.app");
        });

        it("preserves .vercel.app domain configured via BETTER_AUTH_URL", () => {
            process.env.BETTER_AUTH_URL = "https://auth-preview.vercel.app/";

            const baseUrl = getBaseUrl();
            expect(baseUrl).toBe("https://auth-preview.vercel.app");
        });
    });

    describe("Canonical Production Normalization", () => {
        it("normalizes www.jenga365.org to canonical non-www https://jenga365.org", () => {
            process.env.NEXT_PUBLIC_APP_URL = "https://www.jenga365.org/";

            const baseUrl = getBaseUrl();
            expect(baseUrl).toBe("https://jenga365.org");
        });

        it("keeps production on jenga365.org when its configured URL is a .vercel.app address", () => {
            process.env.VERCEL_ENV = "production";
            process.env.BETTER_AUTH_URL = "https://jenga-365-platform-bvjh.vercel.app";

            expect(getBaseUrl()).toBe("https://jenga365.org");
        });

        it("falls back to https://jenga365.org when no environment variables are set", () => {
            const baseUrl = getBaseUrl();
            expect(baseUrl).toBe("https://jenga365.org");
        });
    });

    describe("Local Development Support", () => {
        it("preserves localhost URL with port", () => {
            process.env.NEXT_PUBLIC_APP_URL = "http://localhost:3000/";

            const baseUrl = getBaseUrl();
            expect(baseUrl).toBe("http://localhost:3000");
        });

        it("automatically prepends http to localhost if protocol is missing", () => {
            process.env.NEXT_PUBLIC_APP_URL = "localhost:3000";

            const baseUrl = getBaseUrl();
            expect(baseUrl).toBe("http://localhost:3000");
        });
    });
});
