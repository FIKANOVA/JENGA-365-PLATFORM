import type { NextResponse } from "next/server";

export const SESSION_DATA_COOKIES = [
    "__Secure-better-auth.session_data",
    "better-auth.session_data",
] as const;

export async function invalidateSessionCache(response?: NextResponse): Promise<void> {
    if (response) {
        for (const cookieName of SESSION_DATA_COOKIES) {
            response.cookies.delete(cookieName);
        }
    }
    try {
        const { cookies } = await import("next/headers");
        const cookieStore = await cookies();
        if (cookieStore && typeof cookieStore.delete === "function") {
            for (const cookieName of SESSION_DATA_COOKIES) {
                cookieStore.delete(cookieName);
            }
        }
    } catch {
        // Fallback for non-request contexts or environments without cookie access
    }
}
