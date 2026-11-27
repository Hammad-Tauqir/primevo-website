import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { CTASection, PageHero } from "@/components/ui";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Tax, bookkeeping, payroll, business and immigration application services for individuals and businesses.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Personal & business solutions"
        subtitle="One trusted team for your taxes, books, payroll, business filings and immigration paperwork."
      />
      <section className="py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-6">
          {services.map((s, i) => (
            <div
              key={s.slug}
              className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-8 md:grid-cols-[auto_1fr_auto] md:items-center md:p-10"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-3xl bg-ice-100 text-blue-700">
                <s.icon className="h-10 w-10" />
              </span>
              <div>
                <p className="text-sm font-semibold text-blue-600">0{i + 1}</p>
                <h2 className="mt-1 font-display text-2xl font-bold text-navy-900 sm:text-3xl">{s.title}</h2>
                <p className="mt-2 max-w-2xl text-slate-600">{s.short}</p>
                <ul className="mt-5 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
                  {s.features.map((f) => (
                    <li key={f.title} className="flex gap-2">
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" /> {f.title}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-3 md:items-end">
                <p className="text-sm text-slate-500">
                  Starting at <span className="text-2xl font-bold text-navy-900">{s.startingPrice}</span>
                </p>
                <Link
                  href={`/services/${s.slug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  View details <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
