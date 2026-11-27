import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CTASection, FAQList, PageHero, SectionHeading } from "@/components/ui";
import { taxPackages } from "@/data/content";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Transparent starting prices for tax preparation, bookkeeping, payroll, business and immigration services.",
};

const pricingFaqs = [
  { q: "Are these final prices?", a: "These are starting prices. Your final price depends on the complexity of your situation — we always give you a quote before we start." },
  { q: "Can I pay from my refund?", a: "Yes, for tax preparation you can choose to have our fee deducted from your refund." },
  { q: "Do you offer bundles?", a: "Yes. Businesses that combine bookkeeping, payroll and tax services receive discounted monthly pricing." },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Pricing" }]}
        eyebrow="Pricing"
        title="Simple, transparent"
        accent="pricing."
        subtitle="Know what you will pay before we begin. No hidden fees, no surprises."
      />

      <section className="pb-24 pt-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading eyebrow="Tax preparation" title="Choose your" accent="tax package." />
          <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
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
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-500 to-cyan-500 px-4 py-1 text-xs font-semibold text-white shadow-lg">
                      Most popular
                    </span>
                  </>
                )}
                <div className="relative flex flex-1 flex-col">
                  <p className={`text-lg font-semibold ${p.highlighted ? "text-white" : "text-navy-900"}`}>{p.name}</p>
                  <p className={`text-sm ${p.highlighted ? "text-slate-400" : "text-slate-500"}`}>{p.note}</p>
                  <p className={`mt-6 flex items-end gap-1.5 ${p.highlighted ? "text-white" : "text-navy-900"}`}>
                    <span className="text-5xl font-semibold tracking-tight">{p.price}</span>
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
        </div>
      </section>

      <section className="relative overflow-hidden bg-ice-50 py-24">
        <div className="bg-grid mask-radial absolute inset-0" />
        <div className="relative mx-auto max-w-5xl px-5 sm:px-6">
          <SectionHeading eyebrow="All services" title="Starting prices" accent="by service." />
          <Reveal className="mt-12 overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-navy-900/5 ring-1 ring-slate-200">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group flex items-center justify-between gap-4 border-b border-slate-100 p-5 transition last:border-0 hover:bg-ice-50 sm:p-6"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ice-100 text-brand-500 transition group-hover:bg-brand-500 group-hover:text-white">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-navy-900">{s.title}</p>
                    <p className="hidden text-sm text-slate-500 sm:block">
                      {s.features
                        .map((f) => f.title)
                        .slice(0, 3)
                        .join(" · ")}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <p className="text-right">
                    <span className="block text-xs text-slate-500">from</span>
                    <span className="text-xl font-semibold text-navy-900">{s.startingPrice}</span>
                  </p>
                  <ArrowRight className="hidden h-5 w-5 text-slate-300 transition group-hover:translate-x-1 group-hover:text-brand-500 sm:block" />
                </div>
              </Link>
            ))}
          </Reveal>
          <p className="mt-5 text-center text-sm text-slate-500">
            Prices shown are starting rates. Final pricing depends on complexity and is confirmed before work begins.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          <SectionHeading title="Pricing" accent="questions." />
          <Reveal className="mt-12">
            <FAQList items={pricingFaqs} />
          </Reveal>
        </div>
      </section>

      <CTASection title="Get a free," accent="no-obligation quote." subtitle="Tell us about your situation and we’ll give you an exact price before any work begins." />
    </>
  );
}
