import Link from "next/link";
export const metadata = { title: "Design A review | Jenga365", robots: { index: false, follow: false } };
export default function DesignAReview() {
    return <div className="bg-[#F8FAFC] text-[#111827]">
        <section className="mx-auto max-w-7xl px-5 pb-14 pt-8 sm:px-8 sm:pt-16"><div className="max-w-3xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[.14em] text-[#14532D]">Jenga365 / Kenya</p>
            <h1 className="max-w-[18ch] text-[clamp(2rem,8vw,4.5rem)] font-bold leading-[1.07] tracking-[-.045em]"><span className="text-[#14532D]">Environmental Sustainability</span> and <span className="text-[#B91C1C]">Youth Empowerment,</span> Powered by Sports for Change.</h1>
            <p className="mt-6 max-w-[66ch] text-base leading-relaxed text-[#34423F] sm:text-lg">We unite practical climate action, circular waste stewardship, and structured youth mentorship across educational levels, training athletes across every sport to lead community transformation.</p>
            <div className="mt-7 grid max-w-lg gap-3 sm:grid-cols-2">
                <Link className="flex min-h-12 items-center justify-between rounded-lg bg-[#14532D] px-4 font-semibold text-white" href="/pillars">Explore Our Pillars <span aria-hidden>→</span></Link>
                <Link className="flex min-h-12 items-center justify-between rounded-lg border border-[#14532D] px-4 font-semibold text-[#14532D]" href="/partner">Partner / Ambassador <span aria-hidden>↗</span></Link>
            </div>
        </div></section>
        <section className="mx-auto grid max-w-7xl gap-4 px-5 pb-16 sm:grid-cols-2 sm:px-8" aria-label="Our two pillars">
            <Link href="/pillars#environment" className="rounded-xl border-t-4 border-[#14532D] bg-white p-6 shadow-sm"><span className="text-sm font-semibold text-[#14532D]">Pillar 1</span><h2 className="mt-3 text-2xl font-bold">Environmental Sustainability</h2><p className="mt-3">Climate action, environmental education and responsible waste management.</p></Link>
            <Link href="/pillars#youth" className="rounded-xl border-t-4 border-[#B91C1C] bg-white p-6 shadow-sm"><span className="text-sm font-semibold text-[#B91C1C]">Pillar 2</span><h2 className="mt-3 text-2xl font-bold">Youth Empowerment</h2><p className="mt-3">Mentorship, collaboration and the Goals Overcoming Action Tomorrow (GOAT) Project.</p></Link>
        </section>
    </div>;
}
