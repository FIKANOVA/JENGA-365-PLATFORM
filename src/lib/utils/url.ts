/**
 * Centralized URL resolution utility for Jenga365.
 * Resolves the canonical base URL for Better Auth, email callbacks, and API routes.
 *
 * Guarantees:
 * 1. On Vercel preview environments (VERCEL_ENV === "preview"), resolves to the deployment's
 *    preview URL (VERCEL_URL or NEXT_PUBLIC_VERCEL_URL) so OAuth callbacks and email links
 *    stay within the active preview deployment.
 * 2. Outside production, an explicit *.vercel.app URL configured via env is preserved.
 *    In production it resolves to https://jenga365.org.
 * 3. Normalizes www.jenga365.org to the canonical production non-www domain (https://jenga365.org).
 * 4. Preserves localhost development URLs.
 * 5. Falls back to canonical production (https://jenga365.org).
 */
export function getBaseUrl(): string {
    // 1. Prioritize active preview deployment host when in Vercel preview mode
    if (process.env.VERCEL_ENV === "preview") {
        const previewHost = process.env.VERCEL_URL || process.env.NEXT_PUBLIC_VERCEL_URL;
        if (previewHost) {
            const cleaned = previewHost.trim().replace(/\/+$/, "");
            return cleaned.startsWith("http://") || cleaned.startsWith("https://")
                ? cleaned
                : `https://${cleaned}`;
        }
    }

    // 2. Check explicitly configured application URLs
    const raw =
        process.env.NEXT_PUBLIC_APP_URL ||
        process.env.BETTER_AUTH_URL ||
        process.env.APP_URL;

    if (raw) {
        let cleaned = raw.trim().replace(/\/+$/, "");
        if (!cleaned.startsWith("http://") && !cleaned.startsWith("https://")) {
            cleaned = cleaned.includes("localhost") ? `http://${cleaned}` : `https://${cleaned}`;
        }

        if (process.env.VERCEL_ENV === "production" && cleaned.includes(".vercel.app")) {
            return "https://jenga365.org";
        }

        // Canonicalize www.jenga365.org to non-www production
        if (cleaned.includes("www.jenga365.org")) {
            return cleaned.replace("www.jenga365.org", "jenga365.org");
        }

        return cleaned;
    }

    // 3. Fallback to canonical production domain
    return "https://jenga365.org";
}
