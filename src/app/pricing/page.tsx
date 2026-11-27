import type { Metadata } from "next";
import Link from "next/link";
import { CircleCheck } from "lucide-react";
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
      <PageHero eyebrow="Pricing" title="Simple, transparent pricing" subtitle="Know what you will pay before we begin. No hidden fees." />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Tax preparation" title="Choose your tax package" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {taxPackages.map((p) => (
              <div
                key={p.name}
                className={`relative flex flex-col rounded-3xl p-8 ${
                  p.highlighted ? "bg-navy-900 text-white shadow-2xl ring-2 ring-blue-500" : "bg-white ring-1 ring-slate-200"
                }`}
              >
                {p.highlighted && (
                  <span className="absolute -top-3 left-8 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                    Most popular
                  </span>
                )}
                <p className={`text-lg font-bold ${p.highlighted ? "text-white" : "text-navy-900"}`}>{p.name}</p>
                <p className={`text-sm ${p.highlighted ? "text-slate-300" : "text-slate-500"}`}>{p.note}</p>
                <p className={`mt-6 text-sm ${p.highlighted ? "text-slate-300" : "text-slate-500"}`}>Starting at</p>
                <p className={`font-display text-5xl font-bold ${p.highlighted ? "text-white" : "text-navy-900"}`}>{p.price}</p>
                <ul className={`mt-6 flex-1 space-y-3 text-sm ${p.highlighted ? "text-slate-200" : "text-slate-700"}`}>
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <CircleCheck className={`mt-0.5 h-4 w-4 shrink-0 ${p.highlighted ? "text-sky-300" : "text-blue-600"}`} /> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/book?service=tax"
                  className={`mt-8 rounded-full px-6 py-3 text-center font-semibold transition ${
                    p.highlighted ? "bg-white text-navy-900 hover:bg-ice-100" : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  Get started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ice-50 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading eyebrow="All services" title="Starting prices by service" />
          <div className="mt-10 overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
            {services.map((s) => (
              <div key={s.slug} className="flex items-center justify-between gap-4 border-b border-slate-100 p-5 last:border-0">
                <div className="flex items-center gap-4">
                  <span className="rounded-xl bg-ice-100 p-2.5 text-blue-700">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <Link href={`/services/${s.slug}`} className="font-semibold text-navy-900 hover:text-blue-600">
                      {s.title}
                    </Link>
                    <p className="hidden text-sm text-slate-500 sm:block">{s.features.map((f) => f.title).slice(0, 3).join(" · ")}</p>
                  </div>
                </div>
                <p className="shrink-0 text-right">
                  <span className="block text-xs text-slate-500">from</span>
                  <span className="text-lg font-bold text-navy-900">{s.startingPrice}</span>
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-slate-500">
            Prices shown are starting rates. Final pricing depends on complexity and is confirmed before work begins.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading title="Pricing questions" />
          <div className="mt-10">
            <FAQList items={pricingFaqs} />
          </div>
        </div>
      </section>

      <CTASection title="Get a free quote" subtitle="Tell us about your situation and we’ll give you an exact price — no obligation." />
    </>
  );
}
