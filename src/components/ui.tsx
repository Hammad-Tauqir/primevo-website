import Link from "next/link";
import { ArrowRight, ChevronDown, Phone, Quote, Star } from "lucide-react";
import { site } from "@/data/site";
import { testimonials } from "@/data/content";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">{eyebrow}</p>
      )}
      <h2 className="mt-2 font-display text-3xl font-bold text-navy-900 sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-lg text-slate-600">{subtitle}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <section className="relative overflow-hidden bg-navy-900">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.25),transparent_45%),radial-gradient(circle_at_10%_90%,rgba(29,78,216,0.45),transparent_50%)]" />
      <div className="relative mx-auto max-w-7xl px-6 py-16 sm:py-20">
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl font-display text-4xl font-bold text-white sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-slate-300">{subtitle}</p>}
      </div>
    </section>
  );
}

export function CTASection({
  title = "Ready to get started?",
  subtitle = "Book a free 15-minute consultation and let our team take the stress out of taxes, books and paperwork.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="px-4 py-16 sm:px-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-700 to-blue-600 px-6 py-14 text-center sm:px-12">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl" />
        <h2 className="relative font-display text-3xl font-bold text-white sm:text-4xl">{title}</h2>
        <p className="relative mx-auto mt-4 max-w-2xl text-lg text-blue-100">{subtitle}</p>
        <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/book"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-navy-900 transition hover:bg-ice-100"
          >
            Book Appointment <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={`tel:${site.phoneHref}`}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
          >
            <Phone className="h-4 w-4" /> {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

export function FAQList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {items.map((item) => (
        <details key={item.q} className="group p-5 sm:p-6">
          <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-navy-900">
            {item.q}
            <ChevronDown className="h-5 w-5 shrink-0 text-blue-600 transition-transform group-open:rotate-180" />
          </summary>
          <p className="mt-3 leading-relaxed text-slate-600">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="bg-ice-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="What our clients say"
          subtitle="Individuals and business owners trust Primevo with their most important paperwork."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <Quote className="h-7 w-7 text-sky-400" />
              <div className="mt-3 flex gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-3 flex-1 text-slate-700">“{t.text}”</blockquote>
              <figcaption className="mt-5 border-t border-slate-100 pt-4">
                <p className="font-semibold text-navy-900">{t.name}</p>
                <p className="text-sm text-slate-500">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
