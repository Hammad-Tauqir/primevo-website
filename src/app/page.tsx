import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarCheck,
  CircleCheck,
  FileCheck,
  Globe,
  HeartHandshake,
  Languages,
  MapPin,
  Phone,
  ShieldCheck,
  TrendingUp,
  Upload,
  Users,
  Zap,
} from "lucide-react";
import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";
import { SocialIcon } from "@/components/SocialIcons";
import { Accent, CTASection, Eyebrow, FAQList, SectionHeading, Stars, Testimonials, TrustMarquee } from "@/components/ui";
import { services } from "@/data/services";
import { generalFaqs, taxPackages } from "@/data/content";
import { site, stats } from "@/data/site";

const avatars = ["/images/avatar-1.jpg", "/images/avatar-2.jpg", "/images/avatar-3.jpg", "/images/avatar-4.jpg", "/images/avatar-5.jpg"];

export default function Home() {
  const [tax, bookkeeping, payroll, business, immigration] = services;

  return (
    <>
      {/* ============================== HERO ============================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-ice-50 via-white to-white">
        <div className="bg-grid mask-radial absolute inset-0" />
        <div className="absolute -right-40 -top-24 h-[36rem] w-[36rem] rounded-full bg-cyan-200/50 blur-3xl" />
        <div className="absolute -left-48 top-48 h-[30rem] w-[30rem] rounded-full bg-brand-400/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 pb-20 pt-32 sm:px-6 sm:pt-40 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
          <div>
            <Reveal immediate>
              <span className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-navy-900 shadow-sm ring-1 ring-slate-200">
                <span className="rounded-full bg-brand-500 px-2.5 py-0.5 text-xs font-bold text-white">New</span>
                {new Date().getFullYear() + 1} tax season appointments now open
              </span>
            </Reveal>
            <Reveal immediate delay={80}>
              <h1 className="mt-7 text-5xl font-extrabold leading-[1.02] tracking-tight text-navy-900 sm:text-6xl lg:text-7xl">
                Personal &amp; Business <Accent>Solutions</Accent>
              </h1>
            </Reveal>
            <Reveal immediate delay={160}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl">
                Taxes, bookkeeping, payroll, business filings and immigration paperwork — handled by one trusted team, so
                you can focus on what matters most.
              </p>
              <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-navy-900">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-brand-500" /> {site.address.city}, {site.address.state}
                </span>
                <span className="flex items-center gap-1.5">
                  <Globe className="h-4 w-4 text-brand-500" /> Serving clients nationwide
                </span>
              </p>
            </Reveal>
            <Reveal immediate delay={240} className="mt-8">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/book?service=tax" className="btn-primary text-base">
                  File my taxes <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/book" className="btn-secondary text-base">
                  <CalendarCheck className="h-4 w-4 text-brand-500" /> Free consultation
                </Link>
              </div>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#128C7E]"
              >
                <SocialIcon name="whatsapp" className="h-4 w-4 text-[#25D366]" /> Or message us on WhatsApp
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </Reveal>
            <Reveal immediate delay={320} className="mt-9 flex items-center gap-4">
              <div className="flex -space-x-3">
                {avatars.map((a) => (
                  <Image key={a} src={a} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover ring-[3px] ring-white" />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <Stars />
                  <span className="text-sm font-bold text-navy-900">4.9/5</span>
                </div>
                <p className="text-sm text-slate-500">Trusted by 1,500+ clients</p>
              </div>
            </Reveal>
          </div>

          {/* Hero visual */}
          <Reveal immediate delay={200} className="relative mx-auto w-full max-w-xl lg:mx-0">
            {/* Straight decorative accents (no rotation) */}
            <div className="absolute -right-5 -top-5 hidden h-36 w-36 rounded-3xl bg-[radial-gradient(#1e5eff_1.5px,transparent_1.5px)] [background-size:14px_14px] opacity-40 sm:block" />
            <div className="absolute -bottom-5 -left-5 hidden h-2/3 w-2/3 rounded-[2rem] bg-gradient-to-br from-brand-500/15 to-cyan-brand/20 sm:block" />

            <div className="relative aspect-square overflow-hidden rounded-[2rem] shadow-2xl shadow-navy-900/20 ring-1 ring-navy-900/5">
              <Image
                src="/images/consultation.jpg"
                alt="Primevo advisor meeting with a client"
                fill
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover object-[30%_center]"
              />
            </div>

            {/* Card — credential */}
            <div className="absolute -right-3 top-6 flex items-center gap-2.5 rounded-2xl bg-white py-3 pl-3 pr-4 shadow-xl shadow-navy-900/10 ring-1 ring-slate-200 sm:-right-8">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ice-100 text-brand-500">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-bold text-navy-900">IRS Authorized</span>
                <span className="block text-xs text-slate-500">e-file Provider</span>
              </span>
            </div>

            {/* Card — refund */}
            <div className="absolute -bottom-8 left-4 w-64 rounded-2xl bg-white p-4 shadow-xl shadow-navy-900/10 ring-1 ring-slate-200 sm:-left-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <TrendingUp className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-slate-500">Average refund secured</p>
                  <p className="text-2xl font-extrabold tracking-tight text-navy-900">$3,482</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3 text-xs font-medium text-slate-600">
                <span className="h-2 w-2 animate-pulse-ring rounded-full bg-emerald-500" />
                E-filed &amp; accepted by IRS
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <TrustMarquee />

      {/* ============================== SERVICES (BENTO) ============================== */}
      <section className="py-24 sm:py-28" id="services">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              center={false}
              eyebrow="What we do"
              title="Everything you need,"
              accent="under one roof."
              subtitle="Whether you are filing a personal return or running a growing business, we have you covered."
            />
            <Reveal delay={100}>
              <Link href="/services" className="btn-secondary">
                Explore all services <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid auto-rows-[minmax(0,auto)] gap-5 md:grid-cols-2 lg:grid-cols-4">
            {/* Tax — large feature card */}
            <Reveal className="md:col-span-2 lg:row-span-2">
              <Link
                href={`/services/${tax.slug}`}
                className="group relative flex h-full min-h-[30rem] flex-col justify-end overflow-hidden rounded-[2rem] p-8 sm:p-10"
              >
                <Image src={tax.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 from-35% via-navy-950/70 via-60% to-transparent" />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-cyan-300 ring-1 ring-white/20 backdrop-blur">
                    <tax.icon className="h-3.5 w-3.5" /> Most popular
                  </span>
                  <h3 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">{tax.title}</h3>
                  <p className="mt-3 max-w-md text-slate-300">{tax.short}</p>
                  <ul className="mt-6 grid gap-2.5 text-sm text-white sm:grid-cols-2">
                    {tax.features.map((f) => (
                      <li key={f.title} className="flex items-center gap-2">
                        <CircleCheck className="h-4 w-4 shrink-0 text-cyan-300" /> {f.title}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex items-center justify-between">
                    <p className="text-sm text-slate-300">
                      Starting at <span className="text-2xl font-extrabold text-white">{tax.startingPrice}</span>
                    </p>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy-900 transition group-hover:rotate-45">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>

            {/* Bookkeeping + Payroll — compact cards */}
            {[bookkeeping, payroll].map((s, i) => (
              <Reveal key={s.slug} delay={(i + 1) * 90}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy-900/10"
                >
                  <div className="relative h-40 overflow-hidden">
                    <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/0 to-navy-950/10" />
                    <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-500 shadow-lg">
                      <s.icon className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-extrabold text-navy-900">{s.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{s.tagline}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-500">
                      From {s.startingPrice} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}

            {/* Business — wide gradient card */}
            <Reveal delay={150} className="md:col-span-2">
              <Link
                href={`/services/${business.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-500 to-navy-800 p-7 text-white transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/30 sm:p-8"
              >
                <div className="bg-grid-dark absolute inset-0 opacity-50" />
                <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-cyan-400/30 blur-2xl" />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
                      <business.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 text-2xl font-extrabold">{business.title}</h3>
                    <p className="mt-1.5 text-blue-100">{business.tagline}</p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-navy-900 transition group-hover:rotate-45">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
                <div className="relative mt-6 flex flex-wrap gap-2">
                  {business.features.map((f) => (
                    <span key={f.title} className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold ring-1 ring-white/20">
                      {f.title}
                    </span>
                  ))}
                </div>
              </Link>
            </Reveal>

            {/* Immigration — full-width card */}
            <Reveal className="md:col-span-2 lg:col-span-4">
              <div className="group relative grid overflow-hidden rounded-[2rem] bg-navy-950 lg:grid-cols-[1.1fr_1fr]">
                <div className="relative z-10 p-8 sm:p-10">
                  <Eyebrow dark>Immigration application assistance</Eyebrow>
                  <h3 className="mt-5 text-3xl font-extrabold text-white sm:text-4xl">
                    Your application, <Accent>prepared with care.</Accent>
                  </h3>
                  <p className="mt-4 max-w-lg text-slate-400">
                    Document preparation and filing support for green card, asylum, passport and visa applications.
                  </p>
                  <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {immigration.features.map((f) => (
                      <div key={f.title} className="rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10">
                        <BadgeCheck className="h-5 w-5 text-cyan-300" />
                        <p className="mt-2 text-sm font-semibold leading-tight text-white">{f.title.replace(" Applications", "")}</p>
                        <p className="text-xs text-slate-500">Applications</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link href={`/services/${immigration.slug}`} className="btn-primary">
                      Learn more <ArrowRight className="h-4 w-4" />
                    </Link>
                    <p className="text-xs text-slate-500">Not a law firm · No legal advice provided</p>
                  </div>
                </div>
                <div className="relative min-h-64">
                  <Image src={immigration.image} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/30 to-transparent lg:via-navy-950/20" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================== STATS ============================== */}
      <section className="px-4 sm:px-6">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-navy-900 via-navy-800 to-brand-600 px-6 py-14 sm:px-12">
          <div className="bg-grid-dark absolute inset-0 opacity-60" />
          <div className="absolute -left-10 -top-24 h-72 w-72 rounded-full bg-cyan-400/25 blur-3xl" />
          <div className="relative grid grid-cols-2 gap-y-10 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80} className="text-center">
                <p className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  <CountUp value={s.value} />
                </p>
                <p className="mt-2 text-sm font-medium text-blue-100/80">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================== WHY US ============================== */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-6 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="relative aspect-[5/6] overflow-hidden rounded-[2.5rem] shadow-2xl shadow-navy-900/15">
              <Image src="/images/hero-advisor.jpg" alt="Primevo advisor talking with a client" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-[32%_center]" />
            </div>
            <div className="absolute -bottom-8 -right-4 w-56 overflow-hidden rounded-3xl border-[6px] border-white shadow-2xl sm:-right-8 sm:w-64">
              <div className="relative aspect-[4/3]">
                <Image src="/images/analytics.jpg" alt="" fill sizes="260px" className="object-cover" />
              </div>
            </div>
            <div className="card-glass absolute -left-4 top-8 rounded-2xl px-5 py-4 sm:-left-8">
              <p className="text-4xl font-extrabold text-navy-900">10+</p>
              <p className="text-sm font-medium text-slate-500">Years of experience</p>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              center={false}
              eyebrow="Why Primevo"
              title="Big-firm expertise,"
              accent="small-office care."
              subtitle="You are never just a number. You get a dedicated advisor who knows your situation and actually picks up the phone."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                { icon: ShieldCheck, title: "Secure & confidential", desc: "Your data is protected following IRS security guidelines." },
                { icon: Zap, title: "Fast turnaround", desc: "Most individual returns done in 2–3 business days." },
                { icon: Languages, title: "Bilingual team", desc: `We serve clients in ${site.languages.join(" and ")}.` },
                { icon: HeartHandshake, title: "Year-round support", desc: "Notices, planning and questions — any time of year." },
              ].map((f, i) => (
                <Reveal
                  key={f.title}
                  delay={i * 80}
                  className="group rounded-2xl bg-white p-5 ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/5 hover:ring-brand-500/30"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ice-100 text-brand-500 transition group-hover:bg-brand-500 group-hover:text-white">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-bold text-navy-900">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{f.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================== HOW IT WORKS ============================== */}
      <section className="relative overflow-hidden bg-navy-950 py-24 sm:py-28">
        <div className="bg-grid-dark mask-radial absolute inset-0" />
        <div className="absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-brand-500/25 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading dark eyebrow="How it works" title="Done in" accent="three simple steps." />
          <div className="relative mt-16 grid gap-6 md:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-white/15 md:block" />
            {[
              { icon: CalendarCheck, title: "Book an appointment", desc: "Pick a time that works for you — in office, by phone or video call." },
              { icon: Upload, title: "Share your documents", desc: "Bring them in or send them securely. We give you a clear checklist." },
              { icon: FileCheck, title: "We handle the rest", desc: "We prepare, review and file — and keep you updated every step of the way." },
            ].map((step, i) => (
              <Reveal key={step.title} delay={i * 120} className="relative text-center">
                <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-500 to-cyan-500 text-white shadow-xl shadow-brand-500/30">
                  <step.icon className="h-8 w-8" />
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-extrabold text-navy-900">
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold text-white">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-slate-400">{step.desc}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={300} className="mt-14 text-center">
            <Link href="/book" className="btn-primary">
              Get started today <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============================== PRICING ============================== */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading eyebrow="Simple pricing" title="Honest prices." accent="No surprises." subtitle="Upfront starting prices for tax preparation. Your exact quote is always confirmed before we begin." />
          <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
            {taxPackages.map((p, i) => (
              <Reveal
                key={p.name}
                delay={i * 100}
                className={`relative flex flex-col rounded-[2rem] p-8 ${
                  p.highlighted
                    ? "bg-navy-950 text-white shadow-2xl shadow-brand-500/20 ring-2 ring-brand-500 lg:-my-4 lg:py-12"
                    : "bg-white ring-1 ring-slate-200"
                }`}
              >
                {p.highlighted && (
                  <>
                    <div className="absolute inset-0 overflow-hidden rounded-[2rem]">
                      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-500/40 blur-3xl" />
                    </div>
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-500 to-cyan-500 px-4 py-1 text-xs font-bold text-white shadow-lg">
                      Most popular
                    </span>
                  </>
                )}
                <div className="relative flex flex-1 flex-col">
                  <p className={`text-lg font-bold ${p.highlighted ? "text-white" : "text-navy-900"}`}>{p.name}</p>
                  <p className={`text-sm ${p.highlighted ? "text-slate-400" : "text-slate-500"}`}>{p.note}</p>
                  <p className={`mt-6 flex items-end gap-1.5 ${p.highlighted ? "text-white" : "text-navy-900"}`}>
                    <span className="text-5xl font-extrabold tracking-tight">{p.price}</span>
                    <span className={`pb-1.5 text-sm ${p.highlighted ? "text-slate-400" : "text-slate-500"}`}>starting</span>
                  </p>
                  <ul className={`mt-7 flex-1 space-y-3 text-sm ${p.highlighted ? "text-slate-300" : "text-slate-600"}`}>
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2.5">
                        <CircleCheck className={`mt-0.5 h-4 w-4 shrink-0 ${p.highlighted ? "text-cyan-300" : "text-brand-500"}`} /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/book?service=tax" className={`mt-8 ${p.highlighted ? "btn-primary" : "btn-secondary"}`}>
                    Choose {p.name}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Link href="/pricing" className="inline-flex items-center gap-1.5 font-bold text-brand-500 hover:underline">
              See pricing for all services <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <Testimonials />

      {/* ============================== FAQ ============================== */}
      <section className="scroll-mt-24 py-24 sm:py-28" id="faq">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions?"
            accent="We’ve got answers."
            subtitle="Quick answers to what clients ask us most before their first appointment."
          />

          <Reveal delay={100} className="mt-12">
            <FAQList items={generalFaqs} columns={2} openFirst />
          </Reveal>

          {/* Still have a question? */}
          <Reveal
            delay={150}
            className="mt-6 flex flex-col items-start gap-5 rounded-3xl bg-ice-50 p-6 ring-1 ring-ice-200 sm:flex-row sm:items-center sm:justify-between sm:px-8"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex shrink-0 -space-x-3">
                {["/images/team-1.jpg", "/images/team-2.jpg", "/images/team-3.jpg"].map((a) => (
                  <Image key={a} src={a} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover object-top ring-[3px] ring-ice-50" />
                ))}
              </div>
              <div>
                <h3 className="text-lg font-bold text-navy-900">Still have a question?</h3>
                <p className="text-sm text-slate-600">Our team is happy to help — call or message us any time.</p>
              </div>
            </div>
            <div className="flex w-full flex-wrap gap-3 sm:w-auto sm:flex-nowrap">
              <a href={`tel:${site.phoneHref}`} className="btn-primary flex-1 whitespace-nowrap !px-5 !py-2.5 text-sm sm:flex-none">
                <Phone className="h-4 w-4" /> Call us
              </a>
              <Link href="/contact" className="btn-secondary flex-1 whitespace-nowrap !px-5 !py-2.5 text-sm sm:flex-none">
                <Users className="h-4 w-4" /> Contact us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
