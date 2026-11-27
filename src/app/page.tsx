import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CircleCheck,
  FileCheck,
  HeartHandshake,
  Languages,
  ShieldCheck,
  Upload,
  Zap,
} from "lucide-react";
import DeadlineBanner from "@/components/DeadlineBanner";
import { CTASection, FAQList, SectionHeading, Testimonials } from "@/components/ui";
import { services } from "@/data/services";
import { generalFaqs, taxPackages } from "@/data/content";
import { site, stats } from "@/data/site";

export default function Home() {
  return (
    <>
      <DeadlineBanner />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-ice-50 to-white">
        <div className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-sky-200/50 blur-3xl" />
        <div className="absolute -left-40 top-40 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-blue-700 shadow-sm ring-1 ring-blue-100">
              <BadgeCheck className="h-4 w-4" /> Support for individuals & businesses
            </p>
            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.05] text-navy-900 sm:text-6xl">
              Personal & Business <span className="text-gradient">Solutions</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              Taxes, bookkeeping, payroll, business filings and immigration paperwork — handled by one trusted team, so
              you can focus on what matters.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/book?service=tax"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700"
              >
                File My Taxes <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 font-semibold text-navy-900 transition hover:border-blue-600 hover:text-blue-600"
              >
                Free Consultation
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
              {["Maximum refund", "Transparent pricing", "In-office or remote"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <CircleCheck className="h-4 w-4 text-emerald-500" /> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl bg-white p-6 shadow-2xl shadow-navy-900/10 ring-1 ring-slate-200">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">Your {new Date().getFullYear()} Tax Return</p>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Accepted by IRS
                </span>
              </div>
              <p className="mt-4 text-sm text-slate-500">Estimated federal refund</p>
              <p className="font-display text-5xl font-bold text-navy-900">$3,482</p>
              <div className="mt-6 space-y-3">
                {[
                  ["Documents uploaded", true],
                  ["Return prepared & reviewed", true],
                  ["E-filed with IRS & state", true],
                  ["Refund on its way", false],
                ].map(([label, done]) => (
                  <div key={label as string} className="flex items-center gap-3 text-sm">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full ${
                        done ? "bg-blue-600 text-white" : "bg-ice-100 text-blue-600"
                      }`}
                    >
                      <CircleCheck className="h-4 w-4" />
                    </span>
                    <span className={done ? "text-slate-700" : "font-semibold text-blue-700"}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-navy-900 p-4 text-white shadow-xl sm:block">
              <p className="text-2xl font-bold">4.9★</p>
              <p className="text-xs text-slate-300">Client rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl font-bold text-navy-900 sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-20" id="services">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Our services"
            title="Everything you need, under one roof"
            subtitle="Whether you are filing a personal return or running a growing business, we have you covered."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/5"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ice-100 text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">
                  <s.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-navy-900">{s.title}</h3>
                <p className="mt-2 text-slate-600">{s.short}</p>
                <ul className="mt-4 flex-1 space-y-1.5 text-sm text-slate-600">
                  {s.features.slice(0, 4).map((f) => (
                    <li key={f.title} className="flex gap-2">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" /> {f.title}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                  Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
            <div className="flex flex-col justify-center rounded-2xl bg-navy-900 p-7 text-white">
              <h3 className="font-display text-2xl font-bold">Not sure what you need?</h3>
              <p className="mt-3 text-slate-300">
                Tell us about your situation and we will recommend the right service — no obligation.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy-900 hover:bg-ice-100"
              >
                Ask a question <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-ice-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="How it works" title="Get it done in 3 simple steps" />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { icon: CalendarCheck, title: "Book an appointment", desc: "Choose a time that works for you — in office, by phone or video." },
              { icon: Upload, title: "Share your documents", desc: "Bring them in or send them securely. We give you a clear checklist." },
              { icon: FileCheck, title: "We handle the rest", desc: "We prepare, review and file — and keep you updated every step of the way." },
            ].map((step, i) => (
              <div key={step.title} className="relative rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <span className="absolute right-6 top-6 font-display text-5xl font-bold text-ice-200">0{i + 1}</span>
                <step.icon className="h-10 w-10 text-blue-600" />
                <h3 className="mt-5 text-xl font-bold text-navy-900">{step.title}</h3>
                <p className="mt-2 text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <SectionHeading
              center={false}
              eyebrow="Why Primevo"
              title="Big-firm expertise, small-office attention"
              subtitle="You are never just a number. You get a dedicated preparer who knows your situation and answers your calls."
            />
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-600 hover:underline"
            >
              More about us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { icon: ShieldCheck, title: "Secure & confidential", desc: "Your data is protected following IRS security guidelines." },
              { icon: Zap, title: "Fast turnaround", desc: "Most individual returns are completed in 2–3 business days." },
              { icon: Languages, title: "Multilingual team", desc: `We speak ${site.languages.join(", ")}.` },
              { icon: HeartHandshake, title: "Year-round support", desc: "We are here after tax season, too — for notices, planning and more." },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl border border-slate-200 p-6">
                <f.icon className="h-8 w-8 text-blue-600" />
                <h3 className="mt-4 font-bold text-navy-900">{f.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="bg-navy-950 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">Simple pricing</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">Tax preparation packages</h2>
            <p className="mt-4 text-lg text-slate-400">Upfront prices. No hidden fees.</p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {taxPackages.map((p) => (
              <div
                key={p.name}
                className={`rounded-2xl p-8 ${
                  p.highlighted ? "bg-gradient-to-b from-blue-600 to-navy-700 text-white ring-2 ring-sky-400" : "bg-white/5 text-white ring-1 ring-white/10"
                }`}
              >
                <p className="font-semibold">{p.name}</p>
                <p className="mt-1 text-sm text-slate-300">{p.note}</p>
                <p className="mt-5 text-sm text-slate-300">
                  Starting at <span className="block font-display text-4xl font-bold text-white">{p.price}</span>
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/pricing" className="inline-flex items-center gap-2 font-semibold text-sky-300 hover:text-white">
              See all pricing <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* FAQ */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
          <div className="mt-10">
            <FAQList items={generalFaqs.slice(0, 5)} />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
