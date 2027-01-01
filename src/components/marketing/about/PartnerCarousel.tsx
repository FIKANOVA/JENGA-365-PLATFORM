import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/lib/sanity/client";

export interface SanityPartner {
    _id: string;
    name: string;
    website?: string;
    logo?: { asset?: { _id?: string; url?: string } };
    approvedForPublic?: boolean;
}

interface PartnerCarouselProps {
    readonly partners?: SanityPartner[];
}

export default function PartnerCarousel({ partners = [] }: PartnerCarouselProps) {
    const seen = new Set<string>();
    const approvedPartners = partners.filter((partner) => {
        const asset = partner.logo?.asset;
        if (!partner.approvedForPublic || !asset || seen.has(partner._id)) return false;
        if (asset.url?.includes("upload.wikimedia.org")) return false;
        if (!asset._id && !asset.url) return false;
        seen.add(partner._id);
        return true;
    });

    if (approvedPartners.length === 0) {
        return (
            <section className="border-y border-border/60 bg-surface-1 py-8 sm:py-10" data-testid="partner-impact-banner">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left">
                    <div>
                        <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[var(--brand-green)]">
                            Institutional and community partners
                        </p>
                        <p className="text-sm text-foreground">Explore a partnership with Jenga365.</p>
                    </div>
                    <Link href="/contact" className="inline-flex min-h-11 items-center font-semibold text-[var(--brand-green)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                        Become a partner
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <section className="border-y border-border/60 bg-surface-1 py-8 sm:py-10" aria-label="Approved partners" data-testid="partner-carousel">
            <div className="mx-auto max-w-7xl px-6">
                <h2 className="mb-5 text-sm font-semibold text-foreground">Approved partners</h2>
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {approvedPartners.map((partner) => {
                        const logoUrl = partner.logo?.asset?._id
                            ? urlFor(partner.logo).height(160).fit("max").auto("format").url()
                            : partner.logo?.asset?.url;
                        if (!logoUrl) return null;
                        const logo = <Image src={logoUrl} alt={partner.name} width={160} height={64} className="max-h-16 max-w-full object-contain" />;
                        const website = partner.website?.startsWith("https://") ? partner.website : undefined;
                        return (
                            <li key={partner._id} className="flex min-h-24 items-center justify-center rounded-xl border border-border/80 bg-card p-4">
                                {website ? <a href={website} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{logo}</a> : logo}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
