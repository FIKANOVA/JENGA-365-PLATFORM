"use server"

import { auth } from "@/lib/auth/config"
import { db } from "@/lib/db"
import { inviteLinks, users } from "@/lib/db/schema"
import { and, eq } from "drizzle-orm"
import { cookies } from "next/headers"

/**
 * Signs in with the server-only bootstrap password, immediately changes it to
 * the admin's chosen password, and sets the resulting session cookies.
 *
 * The bootstrap password (SUPERADMIN_BOOTSTRAP_PASSWORD) never reaches the
 * client bundle — it only lives in Vercel env vars.
 *
 * Forwards the new session cookie so the client stays authenticated through
 * the 2FA and NDA steps that follow.
 */
export async function bootstrapAdminSetPassword(
    token: string,
    newPassword: string,
): Promise<void> {
    const bootstrapPassword = process.env.SUPERADMIN_BOOTSTRAP_PASSWORD
    if (!bootstrapPassword) {
        throw new Error("SUPERADMIN_BOOTSTRAP_PASSWORD is not configured on the server.")
    }

    const invite = await db.query.inviteLinks.findFirst({
        where: and(eq(inviteLinks.token, token), eq(inviteLinks.isUsed, false)),
    })
    if (!invite || invite.roleAssigned !== "SuperAdmin" || new Date() > invite.expiresAt) {
        throw new Error("Invalid or expired setup invitation.")
    }

    const account = await db.query.users.findFirst({
        where: invite.inviteeEmail
            ? eq(users.email, invite.inviteeEmail.trim().toLowerCase())
            : eq(users.id, invite.inviterId),
    })
    if (!account || account.role !== "SuperAdmin" ||
        (invite.inviteeEmail && account.email.toLowerCase() !== invite.inviteeEmail.trim().toLowerCase())) {
        throw new Error("Setup invitation does not match an administrator account.")
    }

    // Step 1 — sign in with the bootstrap password
    const signInRes = await auth.api.signInEmail({
        body: { email: account.email, password: bootstrapPassword },
        asResponse: true,
    })

    if (!signInRes.ok) {
        throw new Error("Bootstrap sign-in failed. Has the seed script been run for this environment?")
    }

    // Step 2 — extract the session token from the sign-in response cookies
    //           so we can authenticate the changePassword call
    const signInCookies = signInRes.headers.getSetCookie()
    const sessionCookieRaw = signInCookies.find(c =>
        c.startsWith("better-auth.session_token=") || c.startsWith("__Secure-better-auth.session_token="))
    const sessionCookie = sessionCookieRaw?.split(";")[0]
    if (!sessionCookie) throw new Error("Bootstrap sign-in did not create a session.")

    const signedIn = await auth.api.getSession({ headers: new Headers({ cookie: sessionCookie }) })
    if (signedIn?.user.id !== account.id) {
        throw new Error("Setup invitation does not match the signed-in account.")
    }

    // Step 3 — change the password server-side using the fresh session
    const changeRes = await auth.api.changePassword({
        body: {
            currentPassword: bootstrapPassword,
            newPassword,
            revokeOtherSessions: true,
        },
        headers: new Headers({
            cookie: sessionCookie,
        }),
        asResponse: true,
    })

    if (!changeRes.ok) {
        throw new Error("Password change failed.")
    }

    // Step 4 — forward the new session cookies to the browser so the client
    //           can continue with 2FA setup using authClient.*
    const jar = await cookies()
    for (const raw of changeRes.headers.getSetCookie()) {
        const [kv, ...attrs] = raw.split(";").map(s => s.trim())
        const eq = kv.indexOf("=")
        const name = kv.slice(0, eq)
        const value = kv.slice(eq + 1)

        const opts: Parameters<typeof jar.set>[2] = {}
        for (const attr of attrs) {
            const [k, v] = attr.split("=").map(s => s.trim())
            switch (k.toLowerCase()) {
                case "httponly":  opts.httpOnly = true; break
                case "secure":    opts.secure   = true; break
                case "path":      opts.path     = v;    break
                case "max-age":   opts.maxAge   = Number(v); break
                case "samesite":  opts.sameSite = v.toLowerCase() as "lax" | "strict" | "none"; break
            }
        }
        jar.set(name, value, opts)
    }
}
