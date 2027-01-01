import { z } from "zod";
import type { SelfServiceRole } from "@/lib/auth/roles";

const detail = z.string().max(500).optional();

const profile = z.object({
    profession: detail,
    linkedIn: detail,
    x: detail,
    instagram: detail,
    youtube: detail,
    tiktok: detail,
    website: detail,
});

const partner = profile.extend({
    orgType: detail,
    orgName: detail,
    contactTitle: detail,
    contributionType: detail,
});

/** What each role may record at registration; anything else is dropped. */
export const registrationDetailsSchemas = {
    Mentee: profile.extend({ currentLevel: detail }),
    Mentor: profile.extend({ meetingPreference: detail, professionalTitle: detail }),
    CorporatePartner: partner,
    NGO: partner,
} satisfies Record<SelfServiceRole, z.ZodType>;
