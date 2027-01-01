import { auth } from "@/lib/auth/config";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { normalizeRole, getDashboardHref, isRoleSettled, isStaffRole } from "@/lib/auth/roles";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function DashboardRootPage() {
    let session = null;
    try {
        session = await auth.api.getSession({ headers: await headers() });
    } catch {
        // ignore
    }

    if (!session?.user) redirect("/login");

    const user = session.user as { id: string; role?: string };

    const dbUser = await db.query.users.findFirst({
        where: eq(users.id, user.id),
        columns: { role: true, metadata: true, onboarded: true, intakeCompleted: true, ndaSigned: true, isApproved: true },
    }).catch(() => null);

    let role = normalizeRole(dbUser?.role ?? user.role);

    if (dbUser && !isStaffRole(role) && !dbUser.onboarded) {
        if (!isRoleSettled(dbUser) || !dbUser.ndaSigned || (role === "Mentee" && !dbUser.intakeCompleted)) {
            redirect("/onboarding");
        }
    }

    if (role === "CorporatePartner") {
        const meta = dbUser?.metadata as Record<string, unknown> | undefined;
        if (dbUser?.role === "NGO" || meta?.orgType === "NGO") {
            role = "NGO";
        }
    }

    redirect(getDashboardHref(role));
}
