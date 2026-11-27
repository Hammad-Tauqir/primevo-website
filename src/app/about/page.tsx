import type { Metadata } from "next";
import Image from "next/image";
import { Award, HeartHandshake, ShieldCheck, Sprout, TrendingUp } from "lucide-react";
import CountUp from "@/components/CountUp";
import Reveal from "@/components/Reveal";
import { CTASection, PageHero, SectionHeading, Testimonials } from "@/components/ui";
import { team } from "@/data/content";
import { site, stats } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Primevo Solutions — a trusted team for tax, bookkeeping, payroll, business and immigration paperwork.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        eyebrow="About us"
        title="Evolve. Grow."
        accent="Succeed."
        subtitle="We help individuals and businesses handle the paperwork that matters — accurately, affordably and personally."
        image="/images/team-office.jpg"
      />

      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-6 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-[2rem] shadow-xl">
                <Image src="/images/signing.jpg" alt="" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] shadow-xl">
                <Image src="/images/growth.jpg" alt="" fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
              </div>
            </div>
            <div className="card-glass absolute -bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-2xl px-5 py-3.5">
              <Image src="/brand/mark.png" alt="" width={579} height={522} className="h-9 w-auto" />
              <span className="text-sm font-bold text-navy-900">{site.tagline}</span>
            </div>
          </Reveal>
          <div>
            <SectionHeading center={false} eyebrow="Our story" title="A one-stop office for" accent="life’s paperwork." />
            <Reveal delay={100} className="mt-6 space-y-4 text-lg leading-relaxed text-slate-600">
              <p>
                {site.name} was founded with a simple idea: people and small businesses deserve expert help with taxes and
                filings — without big-firm prices or being treated like a number.
              </p>
              <p>
                Today we serve individuals, families and business owners with tax preparation, bookkeeping, payroll,
                business formation and immigration application assistance — all under one roof, in multiple languages.
              </p>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 70} className="rounded-2xl bg-ice-50 p-5 ring-1 ring-ice-200">
                  <p className="text-3xl font-extrabold tracking-tight text-navy-900">
                    <CountUp value={s.value} />
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{s.label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy-950 py-24">
        <div className="bg-grid-dark mask-radial absolute inset-0" />
        <div className="absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-brand-500/25 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading dark eyebrow="Our values" title="What we" accent="stand for." />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              { icon: Sprout, title: "Evolve", desc: "We stay current on tax law and regulations so you don’t have to." },
              { icon: TrendingUp, title: "Grow", desc: "We give you the clarity and support to grow your finances and business." },
              { icon: Award, title: "Succeed", desc: "Your success is our success — we’re with you year after year." },
            ].map((v, i) => (
              <Reveal key={v.title} delay={i * 100} className="rounded-3xl bg-white/[0.05] p-8 ring-1 ring-white/10 transition hover:bg-white/[0.08]">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-cyan-500 text-white shadow-lg shadow-brand-500/30">
                  <v.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-2xl font-extrabold text-white">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-400">{v.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading eyebrow="Our team" title="The people" accent="behind Primevo." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 100} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
                  <Image src={m.photo} alt={m.name} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="text-xl font-bold text-white">{m.name}</h3>
                    <p className="text-sm text-cyan-300">{m.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-6">
          <div className="grid gap-4 sm:grid-cols-3">
            {site.credentials.map((c, i) => {
              const Icon = [ShieldCheck, Award, HeartHandshake][i % 3];
              return (
                <Reveal key={c} delay={i * 80} className="flex items-center gap-3 rounded-2xl bg-white p-5 ring-1 ring-slate-200">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ice-100 text-brand-500">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-bold text-navy-900">{c}</span>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <Testimonials />
      <CTASection />
    </>
  );
}
