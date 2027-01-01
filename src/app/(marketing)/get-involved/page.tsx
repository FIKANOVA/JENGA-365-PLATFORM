import Link from "next/link";
export const metadata = {
  title: "Get involved | Jenga365",
  description: "Choose how to take part through Jenga365 in Kenya.",
};
export default function Page() {
  return (
    <main className="bg-[#F8FAFC] text-[#111827]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#14532D]">
          Jenga365
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
          Choose how to take part
        </h1>
        <div className="mt-10 grid gap-5">
          <section
            id="youth"
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <h2 className="text-2xl font-semibold">Youth and athletes</h2>
            <p className="mt-3 max-w-[70ch] leading-relaxed text-slate-700">
              Tell us your age bracket, education level, sport and area of
              interest. Under-18 participants need a guardian contact before any
              follow-up.
            </p>
          </section>
          <section
            id="mentors"
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <h2 className="text-2xl font-semibold">Mentors and alumni</h2>
            <p className="mt-3 max-w-[70ch] leading-relaxed text-slate-700">
              Share your professional experience, expertise and monthly
              availability. Mentor participation is subject to screening.
            </p>
          </section>
          <section
            id="institutions"
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <h2 className="text-2xl font-semibold">
              Schools and sports organisations
            </h2>
            <p className="mt-3 max-w-[70ch] leading-relaxed text-slate-700">
              Describe your institution, location, proposed dates and the
              collaboration you have in mind.
            </p>
          </section>
          <section
            id="sponsors"
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <h2 className="text-2xl font-semibold">
              Corporate and circularity partners
            </h2>
            <p className="mt-3 max-w-[70ch] leading-relaxed text-slate-700">
              Tell us about your organisation, sustainability goals and whether
              you are exploring sponsorship, a grant or licensed material
              recovery.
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
