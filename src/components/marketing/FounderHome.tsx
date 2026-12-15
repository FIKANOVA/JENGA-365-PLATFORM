import Link from "next/link";

const pathways = [
    { title: "Youths and athletes", detail: "Explore mentorship or the Athlete Ambassador Track.", href: "/get-involved#youth" },
    { title: "Mentors and alumni", detail: "Support structured mentorship and career transition clinics.", href: "/get-involved#mentors" },
    { title: "Schools and sports organisers", detail: "Explore GOAT outreach, school chapters or event waste logistics.", href: "/get-involved#institutions" },
    { title: "Corporate ESG sponsors", detail: "Discuss sponsorship, grants or circular off-take partnerships.", href: "/get-involved#sponsors" },
] as const;

const steps = [
    { number: "01", title: "Learn", detail: "Foundational climate literacy and life-skills education." },
    { number: "02", title: "Apply", detail: "Source-segregated waste logistics, green-blue conservation drives and GOAT school outreach." },
    { number: "03", title: "Scale", detail: "Develop licensed circular off-take pipelines and multi-sport youth chapters." },
] as const;

export default function FounderHome() {
    return <>
        <section className="bg-[#F8FAFC] text-[#111827]" aria-labelledby="home-title">
            <div className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pt-20">
                <div className="max-w-4xl">
                    <p className="mb-5 text-xs font-bold uppercase tracking-[.14em] text-[#14532D]">Jenga365 / Kenya</p>
                    <h1 id="home-title" className="max-w-[19ch] text-[clamp(2.1rem,7vw,4.5rem)] font-bold leading-[1.07] tracking-[-.045em]"><span className="text-[#14532D]">Environmental Sustainability</span> and <span className="text-[#B91C1C]">Youth Empowerment,</span> Powered by Sports for Change.</h1>
                    <p className="mt-6 max-w-[66ch] text-base leading-relaxed text-[#34423F] sm:text-lg">We unite practical climate action, circular waste stewardship, and structured youth mentorship across educational levels, training athletes across every sport to lead community transformation.</p>
                    <div className="mt-7 grid max-w-xl gap-3 sm:grid-cols-2">
                        <Link className="flex min-h-12 items-center justify-between gap-3 rounded-lg bg-[#14532D] px-4 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]" href="/pillars">Explore our pillars <span aria-hidden>→</span></Link>
                        <Link className="flex min-h-12 items-center justify-between gap-3 rounded-lg border border-[#14532D] px-4 font-semibold text-[#14532D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]" href="/partner">Become a partner / ambassador <span aria-hidden>↗</span></Link>
                    </div>
                </div>
            </div>
        </section>

        <section className="border-t border-slate-200 bg-white py-14 sm:py-20" aria-labelledby="pillars-title">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <p className="text-xs font-bold uppercase tracking-[.14em] text-[#14532D]">The two core pillars</p>
                <h2 id="pillars-title" className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">Environmental Sustainability and Youth Empowerment</h2>
                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <Link href="/pillars#environment" className="group rounded-xl border border-slate-200 border-t-4 border-t-[#14532D] bg-white p-6 shadow-sm transition-colors hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]">
                        <span className="text-sm font-bold text-[#14532D]">Pillar 1</span>
                        <h3 className="mt-3 text-2xl font-bold">Environmental Sustainability</h3>
                        <p className="mt-3 leading-relaxed text-slate-700">Climate Action: Environmental Education and Green-Blue Activities. Waste Management and Circularity: sorting at source and work toward licensed downstream off-take.</p>
                        <span className="mt-6 inline-block font-semibold text-[#14532D]">Explore environmental work <span aria-hidden>→</span></span>
                    </Link>
                    <Link href="/pillars#youth" className="group rounded-xl border border-slate-200 border-t-4 border-t-[#B91C1C] bg-white p-6 shadow-sm transition-colors hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B91C1C]">
                        <span className="text-sm font-bold text-[#B91C1C]">Pillar 2</span>
                        <h3 className="mt-3 text-2xl font-bold">Youth Empowerment</h3>
                        <p className="mt-3 leading-relaxed text-slate-700">Mentorship and Networking, Collaboration for Action, and Social Welfare and Social Education through the Goals Overcoming Action Tomorrow (GOAT) Project across primary, secondary and tertiary levels.</p>
                        <span className="mt-6 inline-block font-semibold text-[#B91C1C]">Explore youth programmes <span aria-hidden>→</span></span>
                    </Link>
                </div>
            </div>
        </section>

        <section className="bg-[#111827] py-14 text-white sm:py-20" aria-labelledby="sport-title">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <p className="text-xs font-bold uppercase tracking-[.14em] text-[#86EFAC]">Our cross-cutting X-Factor</p>
                <h2 id="sport-title" className="mt-3 max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">Sports for Change</h2>
                <p className="mt-5 max-w-[70ch] leading-relaxed text-slate-200">Athletes across sporting disciplines can train as Brand, Community and Environmental Ambassadors. The track moves from induction in climate action, communication and child safeguarding to certification and community activities.</p>
                <ul className="mt-8 flex flex-wrap gap-2" aria-label="Sports welcomed">
                    {["Athletics", "Football", "Basketball", "Volleyball", "Netball", "Rugby", "Aquatics", "Campus sport"].map(sport => <li key={sport} className="rounded-full border border-slate-500 px-3 py-1.5 text-sm text-slate-100">{sport}</li>)}
                </ul>
                <Link href="/sports-for-change" className="mt-8 inline-flex min-h-12 items-center rounded-lg border border-white px-5 font-semibold text-white hover:bg-white hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Explore Sports for Change <span className="ml-3" aria-hidden>→</span></Link>
            </div>
        </section>

        <section className="bg-[#F8FAFC] py-14 text-[#111827] sm:py-20" aria-labelledby="process-title">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <p className="text-xs font-bold uppercase tracking-[.14em] text-[#14532D]">How we work</p>
                <h2 id="process-title" className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Learn. Apply. Scale.</h2>
                <ol className="mt-8 grid gap-4 md:grid-cols-3">
                    {steps.map(step => <li key={step.number} className="rounded-xl border border-slate-200 bg-white p-6"><span className="text-sm font-bold text-[#14532D]">{step.number}</span><h3 className="mt-3 text-2xl font-bold">{step.title}</h3><p className="mt-3 leading-relaxed text-slate-700">{step.detail}</p></li>)}
                </ol>
            </div>
        </section>

        <section className="bg-white py-14 text-[#111827] sm:py-20" aria-labelledby="pathways-title">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <p className="text-xs font-bold uppercase tracking-[.14em] text-[#14532D]">Get involved</p>
                <h2 id="pathways-title" className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">Four ways to get involved</h2>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {pathways.map(pathway => <Link key={pathway.href} href={pathway.href} className="rounded-xl border border-slate-200 p-5 transition-colors hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"><h3 className="text-lg font-bold">{pathway.title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-700">{pathway.detail}</p><span className="mt-6 inline-block font-semibold text-[#14532D]">Get involved <span aria-hidden>→</span></span></Link>)}
                </div>
            </div>
        </section>
    </>;
}
