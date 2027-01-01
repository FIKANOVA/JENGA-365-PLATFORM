import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DesignAMenu } from "@/components/marketing/DesignAMenu";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Design A review",
    robots: { index: false, follow: false },
};

export default function DesignAReview() {
    if (process.env.VERCEL_ENV !== "preview") notFound();

    return (
        <div className="min-h-screen bg-[#F8FAFC] text-[#111827]">
            <header className="border-b border-[#D8E2DB] bg-white">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
                    <Link href="/" className="font-bold text-[#14532D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">Jenga365</Link>
                    <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
                        <Link href="/about" className="hover:underline focus-visible:outline">About</Link>
                        <Link href="/impact" className="hover:underline focus-visible:outline">Impact</Link>
                        <Link href="/events" className="hover:underline focus-visible:outline">Events</Link>
                        <Link href="/contact" className="hover:underline focus-visible:outline">Contact</Link>
                    </nav>
                    <div className="flex items-center gap-2">
                        <Button asChild size="sm" className="hidden min-h-11 bg-[#14532D] text-white sm:inline-flex"><Link href="/contact">Partner with us</Link></Button>
                        <DesignAMenu />
                    </div>
                </div>
            </header>
            <main>
                <section className="mx-auto max-w-7xl px-5 pb-12 pt-8 sm:px-8 sm:pt-16">
                    <div className="max-w-3xl">
                        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-[#14532D]">Jenga365 / Kenya</p>
                        <h1 className="text-[clamp(2rem,8vw,4.5rem)] font-bold leading-[1.07] tracking-tight">
                            <span className="text-[#14532D]">Environmental Sustainability</span> and <span className="text-[#B91C1C]">Youth Empowerment,</span> Powered by Sports for Change.
                        </h1>
                        <p className="mt-5 max-w-[66ch] text-base leading-relaxed text-[#34423F] sm:text-lg">
                            We unite practical climate action, circular waste stewardship, and structured youth mentorship across educational levels, training athletes across every sport to lead community transformation.
                        </p>
                        <div className="mt-6 grid max-w-lg gap-3 sm:grid-cols-2">
                            <Button asChild size="lg" className="min-h-12 justify-start bg-[#14532D] text-white"><Link href="/about">Explore our pillars <span aria-hidden="true">→</span></Link></Button>
                            <Button asChild size="lg" variant="outline" className="min-h-12 justify-start border-[#14532D] text-[#14532D]"><Link href="/contact">Partner or ambassador <span aria-hidden="true">↗</span></Link></Button>
                        </div>
                    </div>
                </section>
                <section className="mx-auto grid max-w-7xl gap-4 px-5 pb-16 sm:grid-cols-2 sm:px-8" aria-label="Our two pillars">
                    <Link href="/about" className="rounded-xl border-t-4 border-[#14532D] bg-white p-6 shadow-sm focus-visible:outline focus-visible:outline-2"><span className="text-sm font-semibold text-[#14532D]">Pillar 1</span><h2 className="mt-3 text-2xl font-bold">Environmental Sustainability</h2><p className="mt-3">Climate action, environmental education and responsible waste management.</p></Link>
                    <Link href="/about" className="rounded-xl border-t-4 border-[#B91C1C] bg-white p-6 shadow-sm focus-visible:outline focus-visible:outline-2"><span className="text-sm font-semibold text-[#B91C1C]">Pillar 2</span><h2 className="mt-3 text-2xl font-bold">Youth Empowerment</h2><p className="mt-3">Mentorship, collaboration and the Goals Overcoming Action Tomorrow (GOAT) Project.</p></Link>
                </section>
            </main>
        </div>
    );
}
