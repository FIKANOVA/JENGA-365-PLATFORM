import Link from "next/link";
import { urlFor } from "@/lib/sanity/client";

export interface SanityTeamOfficial {
    _id: string;
    name: string;
    role: string;
    leadershipCategory?: "board" | "management" | string;
    bio?: string;
    linkedinUrl?: string;
    headshot?: {
        asset?: { _id?: string; url?: string };
        alt?: string;
    };
}

interface LeadershipGridProps {
    readonly team?: SanityTeamOfficial[];
}

function renderMemberCard(member: SanityTeamOfficial) {
    const imgUrl = member.headshot?.asset?.url
        ? urlFor(member.headshot).width(800).height(1067).fit("crop").auto("format").url()
        : null;
    const alt = member.headshot?.alt || member.name;
    const card = (
        <div className="group flex flex-col space-y-8">
            <div className="aspect-[3/4] overflow-hidden bg-black relative border border-black/5">
                {imgUrl ? (
                    <img
                        src={imgUrl}
                        alt={alt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                ) : (
                    <div className="w-full h-full bg-[var(--surface-2)]" aria-hidden />
                )}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            <div className="space-y-3">
                <h4 className="font-bold text-display-sm text-foreground group-hover:text-[var(--brand-green)] transition-colors duration-500">
                    {member.name}
                </h4>
                <div className="h-px w-12 bg-[var(--brand-green)] group-hover:bg-[var(--brand-red)] transition-colors duration-500 mb-4" />
                <span className="text-eyebrow text-[var(--brand-green)] font-bold block">
                    {member.role}
                </span>
            </div>
        </div>
    );

    return member.linkedinUrl ? (
        <Link
            key={member._id}
            href={member.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus:outline-none focus:ring-2 focus:ring-[var(--brand-green)]"
        >
            {card}
        </Link>
    ) : (
        <div key={member._id}>{card}</div>
    );
}

export default function LeadershipGrid({ team = [] }: LeadershipGridProps) {
    if (!team || team.length === 0) {
        return (
            <section className="py-16 md:py-32 bg-[var(--surface-1)]">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    <div className="mb-12 space-y-4">
                        <span className="text-eyebrow text-[var(--brand-green)] block font-bold">
                            The People
                        </span>
                        <h2 className="font-bold text-display-lg text-foreground">
                            Architects of Change
                        </h2>
                    </div>
                    <p className="text-body-lg text-foreground-muted">
                        Team roster coming soon.
                    </p>
                </div>
            </section>
        );
    }

    const boardMembers = team.filter((member) => {
        if (member.leadershipCategory === "board") return true;
        if (member.leadershipCategory === "management") return false;
        return /\b(board|trustee)\b/i.test(member.role);
    });

    const managementMembers = team.filter((member) => !boardMembers.includes(member));

    return (
        <section className="py-16 md:py-32 bg-[var(--surface-1)]" data-testid="leadership-section">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="mb-20 space-y-4">
                    <span className="text-eyebrow text-[var(--brand-green)] block font-bold">
                        The People
                    </span>
                    <h2 className="font-bold text-display-lg text-foreground">
                        Architects of Change
                    </h2>
                    <p className="font-light text-lg text-[var(--foreground-muted)] leading-relaxed max-w-2xl">
                        Built with editorial heritage &amp; technical precision by Kenya&apos;s finest sporting minds.
                    </p>
                </div>

                <div className="space-y-24">
                    {/* Board of Directors Section */}
                    <div data-testid="leadership-board-section">
                        <div className="mb-12 border-b border-black/10 dark:border-white/10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
                            <div>
                                <span className="text-eyebrow text-[var(--brand-green)] block font-bold mb-2">
                                    Governance &amp; Stewardship
                                </span>
                                <h3 className="font-bold text-display-md text-foreground">
                                    Board of Directors
                                </h3>
                            </div>
                            <p className="text-sm md:text-base text-foreground-muted max-w-md">
                                Institutional oversight, governance, and long-term strategic direction.
                            </p>
                        </div>

                        {boardMembers.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12" data-testid="leadership-board-grid">
                                {boardMembers.map(renderMemberCard)}
                            </div>
                        ) : (
                            <p className="text-body-md text-foreground-muted italic py-4">
                                Board appointments in progress.
                            </p>
                        )}
                    </div>

                    {/* Management & Operations Section */}
                    <div data-testid="leadership-management-section">
                        <div className="mb-12 border-b border-black/10 dark:border-white/10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
                            <div>
                                <span className="text-eyebrow text-[var(--brand-green)] block font-bold mb-2">
                                    Executive &amp; Operations
                                </span>
                                <h3 className="font-bold text-display-md text-foreground">
                                    Management
                                </h3>
                            </div>
                            <p className="text-sm md:text-base text-foreground-muted max-w-md">
                                Operational execution, daily program management, and athlete engagement.
                            </p>
                        </div>

                        {managementMembers.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12" data-testid="leadership-management-grid">
                                {managementMembers.map(renderMemberCard)}
                            </div>
                        ) : (
                            <p className="text-body-md text-foreground-muted italic py-4">
                                Management roster in progress.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
