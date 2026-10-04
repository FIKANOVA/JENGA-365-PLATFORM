"use client";

import Link from "next/link";
import { urlFor } from "@/lib/sanity/client";

export interface SanityPartner {
    _id: string;
    name: string;
    website?: string;
    logo?: { asset?: { _id?: string; url?: string } };
    tier?: string;
}

interface PartnerCarouselProps {
    readonly partners?: SanityPartner[];
}

export default function PartnerCarousel({ partners = [] }: PartnerCarouselProps) {
    // Only permit verified partners with actual logos, strictly excluding unverified dummy Wikimedia SVGs
    const verifiedPartners = partners.filter((p) => {
        const url = p.logo?.asset?.url || "";
        if (url.includes("upload.wikimedia.org")) return false;
        return Boolean(p.logo?.asset?.url || p.logo?.asset?._id);
    });

    if (verifiedPartners.length === 0) {
        return (
            <section className="py-8 sm:py-10 bg-surface-1 border-y border-border/60" data-testid="partner-impact-banner">
                <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                    <div>
                        <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-green)] mb-1">
                            Institutional &amp; Community Partners
                        </p>
                        <p className="text-sm font-medium text-foreground">
                            Partnering with purpose-driven organizations to scale mentorship and sports development.
                        </p>
                    </div>
                    <Link
                        href="/register/partner"
                        className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[var(--brand-green)] hover:underline whitespace-nowrap"
                    >
                        Become an Impact Partner &rarr;
                    </Link>
                </div>
            </section>
        );
    }

    // Multiply to guarantee seamless infinite marquee coverage across widescreen resolutions
    const repeatFactor = Math.max(2, Math.ceil(12 / verifiedPartners.length));
    const trackItems = Array.from({ length: repeatFactor }, () => verifiedPartners).flat();

    const renderPartnerLogo = (partner: SanityPartner, key: string) => {
        const isSanityImage = !!partner.logo?.asset?._id;
        const logoUrl = isSanityImage
            ? urlFor(partner.logo).height(160).fit("max").auto("format").url()
            : partner.logo?.asset?.url;

        if (!logoUrl) return null;

        const content = (
            <div className="h-14 sm:h-16 w-36 sm:w-44 flex items-center justify-center px-4 py-2 mx-2.5 sm:mx-3.5 rounded-xl bg-card border border-border/80 shadow-sm transition-all duration-300 hover:border-foreground/30 hover:shadow-md hover:-translate-y-0.5">
                <img
                    src={logoUrl}
                    alt={partner.name}
                    loading="lazy"
                    className="max-h-9 sm:max-h-10 max-w-[120px] sm:max-w-[140px] w-auto h-auto object-contain opacity-85 hover:opacity-100 transition-opacity duration-200"
                />
            </div>
        );

        return partner.website ? (
            <a
                key={key}
                href={partner.website}
                target="_blank"
                rel="noopener noreferrer"
                title={partner.name}
                className="inline-flex items-center justify-center shrink-0 focus:outline-none"
            >
                {content}
            </a>
        ) : (
            <div
                key={key}
                title={partner.name}
                className="inline-flex items-center justify-center shrink-0"
            >
                {content}
            </div>
        );
    };

    return (
        <section className="py-8 sm:py-10 bg-surface-1 overflow-hidden border-y border-border/60" data-testid="partner-carousel">
            <div className="mx-auto max-w-7xl px-4 mb-5 sm:mb-6">
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-center text-foreground-muted/70">
                    Trusted by forward-thinking partners & organizations
                </p>
            </div>

            <div className="jenga-marquee relative group">
                <div className="jenga-marquee-track flex whitespace-nowrap">
                    <div className="flex items-center shrink-0">
                        {trackItems.map((partner, i) => renderPartnerLogo(partner, `track1-${partner._id}-${i}`))}
                    </div>
                    <div className="flex items-center shrink-0" aria-hidden="true">
                        {trackItems.map((partner, i) => renderPartnerLogo(partner, `track2-${partner._id}-${i}`))}
                    </div>
                </div>

                {/* Left & Right Subtle Gradient Fade Masks */}
                <div className="absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-surface-1 to-transparent pointer-events-none z-10" />
                <div className="absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-surface-1 to-transparent pointer-events-none z-10" />
            </div>
        </section>
    );
}
