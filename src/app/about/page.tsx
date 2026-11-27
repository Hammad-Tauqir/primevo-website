import type { Metadata } from "next";
import { Award, HeartHandshake, ShieldCheck, Sprout, TrendingUp, UserRound } from "lucide-react";
import { CTASection, PageHero, SectionHeading, Testimonials } from "@/components/ui";
import { site, stats } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Primevo Solutions — a trusted team for tax, bookkeeping, payroll, business and immigration paperwork.",
};

// ⚠️ DUMMY team — replace with real names, roles and photos.
const team = [
  { name: "Team Member", role: "Founder & Lead Tax Preparer" },
  { name: "Team Member", role: "Bookkeeping & Payroll Specialist" },
  { name: "Team Member", role: "Business & Immigration Services" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="Evolve. Grow. Succeed." subtitle="We help individuals and businesses handle the paperwork that matters — accurately, affordably and personally." />

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading center={false} eyebrow="Our story" title="A one-stop office for life’s paperwork" />
            <div className="mt-6 space-y-4 text-slate-600">
              <p>
                {site.name} was founded with a simple idea: people and small businesses deserve expert help with taxes and
                filings without big-firm prices or being treated like a number.
              </p>
              <p>
                Today we serve individuals, families and business owners with tax preparation, bookkeeping, payroll,
                business formation and immigration application assistance — all under one roof, in multiple languages.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-ice-50 p-6 text-center ring-1 ring-ice-200">
                <p className="font-display text-4xl font-bold text-navy-900">{s.value}</p>
                <p className="mt-1 text-sm text-slate-600">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-950 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">Our values</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">What we stand for</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: Sprout, title: "Evolve", desc: "We stay current on tax law and regulations so you don’t have to." },
              { icon: TrendingUp, title: "Grow", desc: "We give you the clarity and support to grow your finances and business." },
              { icon: Award, title: "Succeed", desc: "Your success is our success — we’re with you year after year." },
            ].map((v) => (
              <div key={v.title} className="rounded-2xl bg-white/5 p-8 ring-1 ring-white/10">
                <v.icon className="h-9 w-9 text-sky-300" />
                <h3 className="mt-4 text-xl font-bold text-white">{v.title}</h3>
                <p className="mt-2 text-slate-400">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Our team" title="The people behind Primevo" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 p-8 text-center">
                <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-ice-100 to-ice-200">
                  <UserRound className="h-12 w-12 text-blue-600" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-navy-900">{m.name}</h3>
                <p className="text-sm text-slate-500">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ice-50 py-16">
        <div className="mx-auto max-w-5xl px-6">
          <SectionHeading eyebrow="Credentials" title="Qualified & trusted" />
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {site.credentials.map((c, i) => (
              <div key={c} className="flex items-center gap-3 rounded-xl bg-white p-5 ring-1 ring-slate-200">
                {i === 0 ? <ShieldCheck className="h-7 w-7 text-blue-600" /> : i === 1 ? <Award className="h-7 w-7 text-blue-600" /> : <HeartHandshake className="h-7 w-7 text-blue-600" />}
                <span className="font-semibold text-navy-900">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <CTASection />
    </>
  );
}
