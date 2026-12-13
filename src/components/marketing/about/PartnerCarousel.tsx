import Link from "next/link";
import { urlFor } from "@/lib/sanity/client";

export interface SanityPartner {
    _id: string;
    name: string;
    website?: string;
    logo?: { asset?: { _id?: string; url?: string } };
}

export default function PartnerCarousel({ partners = [] }: { readonly partners?: SanityPartner[] }) {
    const unique = [...new Map(partners.filter(p => p.logo?.asset?._id || p.logo?.asset?.url).map(p => [p._id, p])).values()];

    if (unique.length === 0) return (
        <section className="border-y border-border bg-surface-1 py-8" aria-label="Partner with Jenga365">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6">
                <p>Work with Jenga365 on youth empowerment and environmental sustainability.</p>
                <Link href="/contact" className="font-semibold text-[var(--brand-green)] underline">Partner with us</Link>
            </div>
        </section>
    );

    return <section className="border-y border-border bg-surface-1 py-8" aria-label="Approved partners">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-6 sm:grid-cols-3 lg:grid-cols-4">
            {unique.map(partner => {
                const source = partner.logo?.asset?._id ? urlFor(partner.logo).height(160).fit("max").auto("format").url() : partner.logo?.asset?.url;
                const mark = <img src={source} alt={partner.name} loading="lazy" className="h-16 w-full object-contain" />;
                return partner.website ? <a key={partner._id} href={partner.website} rel="noopener noreferrer" className="rounded-lg bg-white p-3 focus-visible:outline">{mark}</a> : <div key={partner._id} className="rounded-lg bg-white p-3">{mark}</div>;
            })}
        </div>
    </section>;
}
