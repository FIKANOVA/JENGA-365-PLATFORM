import Link from "next/link";
export const metadata = {
  title: "Our pillars | Jenga365",
  description:
    "Environmental Sustainability and Youth Empowerment through Jenga365 in Kenya.",
};
export default function Page() {
  return (
    <main className="bg-[#F8FAFC] text-[#111827]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#14532D]">
          Jenga365
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
          Environmental Sustainability and Youth Empowerment
        </h1>
        <div className="mt-10 grid gap-5">
          <section
            id="environment"
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <h2 className="text-2xl font-semibold">
              Environmental Sustainability
            </h2>
            <p className="mt-3 max-w-[70ch] leading-relaxed text-slate-700">
              Climate action brings environmental education, green corridors and
              waterway stewardship into community activity. Waste management
              begins with sorting at source and continues through licensed
              recovery partners.
            </p>
          </section>
          <section
            id="youth"
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <h2 className="text-2xl font-semibold">Youth Empowerment</h2>
            <p className="mt-3 max-w-[70ch] leading-relaxed text-slate-700">
              Mentorship and networking connect young people with experience.
              Collaboration supports youth chapters and school outreach. The
              Goals Overcoming Action Tomorrow (GOAT) Project develops life
              skills and financial literacy at primary, secondary and tertiary
              levels.
            </p>
          </section>
        </div>
        <Link
          href="/contact"
          className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-[#14532D] px-5 font-semibold text-white"
        >
          Contact Jenga365
        </Link>
      </div>
    </main>
  );
}
