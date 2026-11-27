import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CTASection, PageHero, TrustMarquee } from "@/components/ui";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Tax, bookkeeping, payroll, business and immigration application services for individuals and businesses.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        eyebrow="Our services"
        title="One team for all your"
        accent="paperwork."
        subtitle="Taxes, books, payroll, business filings and immigration applications — handled accurately, affordably and personally."
      />
      <TrustMarquee />

      <section className="py-24">
        <div className="mx-auto max-w-7xl space-y-24 px-5 sm:px-6">
          {services.map((s, i) => (
            <div key={s.slug} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <Reveal className={`relative ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div
                  className={`absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-brand-500/25 to-cyan-brand/25 ${
                    i % 2 === 1 ? "-rotate-2" : "rotate-2"
                  }`}
                />
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2.25rem] shadow-2xl shadow-navy-900/15">
                  <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                </div>
                <div className="card-glass absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl px-5 py-3.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-cyan-500 text-white">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-slate-500">Starting at</span>
                    <span className="block text-xl font-extrabold text-navy-900">{s.startingPrice}</span>
                  </span>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <p className="text-sm font-extrabold tracking-widest text-brand-500">0{i + 1} — SERVICE</p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-navy-900">{s.title}</h2>
                <p className="mt-2 font-serif text-2xl italic text-slate-500">{s.tagline}</p>
                <p className="mt-5 leading-relaxed text-slate-600">{s.description}</p>
                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {s.features.map((f) => (
                    <li key={f.title} className="flex items-start gap-2.5 text-[0.95rem] font-medium text-navy-900">
                      <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" /> {f.title}
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Link href={`/services/${s.slug}`} className="btn-primary">
                    View details <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href={`/book?service=${s.slug}`} className="btn-secondary">
                    Book this service
                  </Link>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
