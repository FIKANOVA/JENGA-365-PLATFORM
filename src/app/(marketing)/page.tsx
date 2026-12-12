import { getGlobalImpactStats } from "@/lib/actions/marketing";
import HeroSection from "@/components/marketing/HeroSection";
import FeaturedVideoSection from "@/components/marketing/FeaturedVideoSection";
import ImpactTicker from "@/components/marketing/ImpactTicker";
import SweatEquityBand from "@/components/marketing/SweatEquityBand";
import WhatWeDoSection from "@/components/marketing/WhatWeDoSection";
import ChoosePathSection from "@/components/marketing/ChoosePathSection";
import EventsSection from "@/components/marketing/EventsSection";
import HomeArticlesSection from "@/components/marketing/HomeArticlesSection";
import FinalCTAStrip from "@/components/marketing/FinalCTAStrip";

import {
    fetchEvents,
    fetchArticles,
    fetchSiteSettings,
    fetchPartners,
} from "@/lib/sanity/queries";
import PartnerCarousel from "@/components/marketing/about/PartnerCarousel";
import { urlFor } from "@/lib/sanity/client";

export async function generateMetadata() {
    const settings = await fetchSiteSettings();
    const ogUrl = settings?.openGraphImage?.asset?.url
        ? urlFor(settings.openGraphImage).width(1200).height(630).fit("crop").url()
        : undefined;

    return {
        title: "Jenga365 — Dual-Engine Platform for Mentorship & Climate Action",
        applicationName: "Jenga365",
        description: "Jenga365 is Kenya's AI-native mentorship and climate action platform. Building growth and connecting futures 365 days a year.",
        openGraph: {
            title: "Jenga365 — Dual-Engine Platform for Mentorship & Climate Action",
            siteName: "Jenga365",
            description: "Jenga365 is Kenya's AI-native mentorship and climate action platform.",
            ...(ogUrl ? { images: [{ url: ogUrl }] } : {}),
        },
    };
}

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function HomePage() {
    const [dbStats, events, articles, settings, partners] = await Promise.all([
        getGlobalImpactStats(),
        fetchEvents().catch(() => []),
        fetchArticles().catch(() => []),
        fetchSiteSettings(),
        fetchPartners().catch(() => []),
    ]);

    const tickerStats = dbStats
        ? {
            activeMentors: dbStats.activeMentors,
            youthImpacted: dbStats.youthEngagedActive,
            mentorshipHours: dbStats.mentorshipHoursTotal,
            treesPlanted: dbStats.treesPlantedTotal,
            activePartnerships: dbStats.activeCorporatePartners,
            activeNgoPartners: dbStats.activeNgoPartners,
        }
        : undefined;

    return (
        <div className="flex flex-col">
            <HeroSection
                heroImage={settings?.landingHeroImage ?? null}
                copy={settings?.landingHero ?? null}
            />
            <ImpactTicker stats={tickerStats} />
            <WhatWeDoSection />
            <FeaturedVideoSection
                video={settings?.featuredVideo ?? null}
                heading={settings?.featuredVideoHeading ?? null}
            />
            <ChoosePathSection />
            <SweatEquityBand 
                bgImage={settings?.sweatEquityImage?.asset?.url ? urlFor(settings.sweatEquityImage).url() : null}
            />
            {events?.length > 0 && <EventsSection events={events} />}
            <HomeArticlesSection articles={articles} />
            <FinalCTAStrip />
        </div>
    );
}
