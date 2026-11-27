import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Phone, Plus, ShieldCheck, Star } from "lucide-react";
import Reveal from "./Reveal";
import { site } from "@/data/site";
import { testimonials, trustItems } from "@/data/content";

/* ---------------------------------------------------------------- */
/* Typography helpers                                                */
/* ---------------------------------------------------------------- */

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] ${
        dark ? "bg-white/10 text-cyan-300 ring-1 ring-white/15" : "bg-ice-100 text-brand-500 ring-1 ring-brand-500/15"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-cyan-300" : "bg-brand-500"}`} />
      {children}
    </span>
  );
}

/** Title where `accent` is rendered in an italic serif gradient. */
export function Accent({ children }: { children: React.ReactNode }) {
  return <span className="font-serif font-normal italic tracking-normal text-gradient">{children}</span>;
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
  center = true,
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  subtitle?: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2
        className={`mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl ${
          dark ? "text-white" : "text-navy-900"
        }`}
      >
        {title} {accent && <Accent>{accent}</Accent>}
      </h2>
      {subtitle && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-slate-300" : "text-slate-600"}`}>{subtitle}</p>}
    </Reveal>
  );
}

export function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="flex gap-0.5 text-amber-400">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} fill-current`} />
      ))}
    </span>
  );
}

/* ---------------------------------------------------------------- */
/* Page hero for inner pages                                          */
/* ---------------------------------------------------------------- */

export function PageHero({
  eyebrow,
  title,
  accent,
  subtitle,
  crumbs = [],
  image,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  subtitle?: string;
  crumbs?: { href?: string; label: string }[];
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ice-50 via-white to-white">
      <div className="bg-grid mask-radial absolute inset-0" />
      <div className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-cyan-200/40 blur-3xl" />
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-brand-400/15 blur-3xl" />
      <div
        className={`relative mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36 ${
          image ? "lg:grid-cols-[1.1fr_1fr] lg:items-center" : ""
        }`}
      >
        <Reveal immediate>
          <nav className="flex flex-wrap items-center gap-1 text-sm text-slate-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand-500">
              Home
            </Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-1">
                <ChevronRight className="h-3.5 w-3.5" />
                {c.href ? (
                  <Link href={c.href} className="hover:text-brand-500">
                    {c.label}
                  </Link>
                ) : (
                  <span className="font-medium text-navy-900">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
          {eyebrow && (
            <div className="mt-6">
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
          )}
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-navy-900 sm:text-6xl">
            {title} {accent && <Accent>{accent}</Accent>}
          </h1>
          {subtitle && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">{subtitle}</p>}
        </Reveal>
        {image && (
          <Reveal immediate delay={150} className="relative hidden lg:block">
            <div className="absolute -inset-3 rotate-2 rounded-[2.25rem] bg-gradient-to-br from-brand-500/30 to-cyan-brand/30" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl shadow-navy-900/20">
              <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* Trust marquee                                                     */
/* ---------------------------------------------------------------- */

export function TrustMarquee() {
  const items = [...trustItems, ...trustItems];
  return (
    <div className="border-y border-slate-200/80 bg-white py-5">
      <div className="mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
          {items.map((t, i) => (
            <span key={i} className="flex items-center gap-2.5 whitespace-nowrap text-sm font-semibold text-slate-500">
              <ShieldCheck className="h-5 w-5 text-brand-500" /> {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* CTA                                                               */
/* ---------------------------------------------------------------- */

export function CTASection({
  title = "Let’s make this year",
  accent = "your easiest yet.",
  subtitle = "Book a free 15-minute consultation and let our team take the stress out of taxes, books and paperwork.",
}: {
  title?: string;
  accent?: string;
  subtitle?: string;
}) {
  return (
    <section className="px-4 py-20 sm:px-6">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-navy-950">
        <Image src="/images/consultation.jpg" alt="" fill sizes="100vw" className="object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-brand-600/60" />
        <div className="bg-grid-dark absolute inset-0 opacity-60" />
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-cyan-400/25 blur-3xl" />
        <div className="relative grid gap-10 px-6 py-16 sm:px-14 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
              {title} <Accent>{accent}</Accent>
            </h2>
            <p className="mt-5 max-w-xl text-lg text-slate-300">{subtitle}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <Link href="/book" className="btn-primary">
              Book a free consultation <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`tel:${site.phoneHref}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-7 py-3.5 font-semibold text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-white/20"
            >
              <Phone className="h-4 w-4" /> Call {site.phone}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------------------------------------------------------- */
/* FAQ accordion                                                     */
/* ---------------------------------------------------------------- */

type FAQ = { q: string; a: string };

function FAQItem({ item, open = false }: { item: FAQ; open?: boolean }) {
  return (
    <details
      open={open}
      className="group rounded-2xl bg-white ring-1 ring-slate-200 transition hover:ring-brand-500/40 open:shadow-xl open:shadow-navy-900/[0.06] open:ring-brand-500/40"
    >
      <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 text-[1.02rem] font-bold text-navy-900 sm:px-6">
        {item.q}
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ice-100 text-brand-500 transition duration-300 group-open:rotate-45 group-open:bg-brand-500 group-open:text-white">
          <Plus className="h-4 w-4" />
        </span>
      </summary>
      <p className="border-t border-slate-100 px-5 pb-5 pt-4 leading-relaxed text-slate-600 sm:px-6">{item.a}</p>
    </details>
  );
}

/**
 * FAQ accordion. `columns={2}` splits the questions into two independent columns on large
 * screens (opening one never stretches its neighbour). `openFirst` shows the first answer.
 */
export function FAQList({ items, columns = 1, openFirst = false }: { items: FAQ[]; columns?: 1 | 2; openFirst?: boolean }) {
  if (columns === 2) {
    const half = Math.ceil(items.length / 2);
    return (
      <div className="grid items-start gap-3 lg:grid-cols-2 lg:gap-5">
        {[items.slice(0, half), items.slice(half)].map((col, c) => (
          <div key={c} className="space-y-3">
            {col.map((item, i) => (
              <FAQItem key={item.q} item={item} open={openFirst && c === 0 && i === 0} />
            ))}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <FAQItem key={item.q} item={item} open={openFirst && i === 0} />
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Testimonials                                                      */
/* ---------------------------------------------------------------- */

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-ice-50 py-24">
      <div className="bg-grid mask-radial absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            center={false}
            eyebrow="Client love"
            title="Real people."
            accent="Real results."
            subtitle="Individuals, families and business owners trust Primevo with the paperwork that matters most."
          />
          <Reveal delay={100} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-5xl font-extrabold text-navy-900">4.9</p>
            <div>
              <Stars />
              <p className="mt-1 text-sm text-slate-500">Based on 200+ Google reviews</p>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 90}
              as="figure"
              className="flex h-full flex-col rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200/80 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/5"
            >
              <Stars />
              <blockquote className="mt-4 flex-1 text-[0.97rem] leading-relaxed text-slate-700">“{t.text}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                <Image src={t.avatar} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
                <span>
                  <span className="block font-bold text-navy-900">{t.name}</span>
                  <span className="block text-sm text-slate-500">{t.role}</span>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
