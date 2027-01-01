import Link from "next/link";
export const metadata = {
  title: "Sports for Change | Jenga365",
  description: "Every sport can take part through Jenga365 in Kenya.",
};
export default function Page() {
  return (
    <main className="bg-[#F8FAFC] text-[#111827]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#14532D]">
          Jenga365
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
          Every sport can take part
        </h1>
        <div className="mt-10 grid gap-5">
          <section
            id="invitation"
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <h2 className="text-2xl font-semibold">A multi-sport invitation</h2>
            <p className="mt-3 max-w-[70ch] leading-relaxed text-slate-700">
              Jenga365 welcomes athletes, coaches, clubs, race organisers and
              federations across athletics, football, basketball, volleyball,
              netball, rugby, aquatics and campus sport.
            </p>
          </section>
          <section
            id="journey"
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <h2 className="text-2xl font-semibold">Apply, train and lead</h2>
            <p className="mt-3 max-w-[70ch] leading-relaxed text-slate-700">
              Athlete ambassadors first complete induction in climate and
              circularity, public speaking and child safeguarding. Certification
              follows training. Approved ambassadors then lead school outreach,
              event waste drives and community campaigns.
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
