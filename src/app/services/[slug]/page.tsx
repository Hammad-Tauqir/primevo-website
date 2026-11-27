import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CalendarCheck, ChevronRight, CircleCheck, FileText, Phone, TriangleAlert, UserRound } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Accent, CTASection, Eyebrow, FAQList, SectionHeading, Stars } from "@/components/ui";
import { getService, services } from "@/data/services";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

/**
 * Column spans so feature cards always fill complete rows (no lonely card on the last row).
 * e.g. 4 cards → 2 + 2, 5 → 3 + 2, 7 → 3 + 2 + 2.
 */
function featureSpan(count: number, index: number) {
  const rows = Math.ceil(count / 3);
  const base = Math.floor(count / rows);
  const extra = count % rows;
  let start = 0;
  let size = base;
  for (let r = 0; r < rows; r++) {
    size = base + (r < extra ? 1 : 0);
    if (index < start + size) break;
    start += size;
  }
  const lg = size === 1 ? "lg:col-span-12" : size === 2 ? "lg:col-span-6" : "lg:col-span-4";
  const md = count % 2 === 1 && index === count - 1 ? "md:col-span-2" : "";
  return `${md} ${lg}`;
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return { title: service.title, description: service.short };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy-950">
        <Image src={service.image} alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/40" />
        <div className="bg-grid-dark mask-radial absolute inset-0" />
        <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-brand-500/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-36 sm:px-6 sm:pt-44 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <Reveal immediate>
            <nav className="flex items-center gap-1 text-sm text-slate-400" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link href="/services" className="hover:text-white">
                Services
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-white">{service.title}</span>
            </nav>
            <div className="mt-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-cyan-500 text-white shadow-xl shadow-brand-500/30">
              <service.icon className="h-7 w-7" />
            </div>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">{service.title}</h1>
            <p className="mt-3 font-serif text-2xl italic text-cyan-300 sm:text-3xl">{service.tagline}</p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{service.description}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href={`/book?service=${service.slug}`} className="btn-primary">
                Book appointment <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${site.phoneHref}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-7 py-3.5 font-semibold text-white ring-1 ring-white/25 backdrop-blur hover:bg-white/20"
              >
                <Phone className="h-4 w-4" /> {site.phone}
              </a>
            </div>
          </Reveal>

          <Reveal immediate delay={150} className="rounded-3xl bg-white/[0.07] p-7 ring-1 ring-white/15 backdrop-blur-xl">
            <p className="text-sm text-slate-400">Starting at</p>
            <p className="text-5xl font-extrabold tracking-tight text-white">{service.startingPrice}</p>
            <div className="my-6 h-px bg-white/10" />
            <ul className="space-y-3 text-sm text-slate-300">
              {["Free initial consultation", "Upfront quote before we start", "In-office, phone or video"].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <CircleCheck className="h-4 w-4 text-cyan-300" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-2 text-sm text-slate-400">
              <Stars className="h-3.5 w-3.5" /> 4.9 from 200+ reviews
            </div>
          </Reveal>
        </div>
      </section>

      {service.disclaimer && (
        <div className="border-b border-amber-200 bg-amber-50">
          <div className="mx-auto flex max-w-7xl gap-3 px-5 py-4 text-sm text-amber-900 sm:px-6">
            <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" />
            <p>
              <strong>Important:</strong> {service.disclaimer}
            </p>
          </div>
        </div>
      )}

      {/* What's included */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <SectionHeading eyebrow="What’s included" title="Everything covered," accent="start to finish." />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
            {service.features.map((f, i) => (
              <Reveal
                key={f.title}
                delay={i * 70}
                className={`group relative overflow-hidden rounded-3xl bg-white p-7 ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy-900/10 hover:ring-brand-500/30 ${featureSpan(
                  service.features.length,
                  i,
                )}`}
              >
                <span className="absolute right-6 top-5 text-5xl font-extrabold text-ice-100 transition group-hover:text-ice-200">
                  0{i + 1}
                </span>
                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-ice-100 text-brand-500 transition group-hover:bg-brand-500 group-hover:text-white">
                  <CircleCheck className="h-6 w-6" />
                </span>
                <h3 className="relative mt-5 text-lg font-bold text-navy-900">{f.title}</h3>
                <p className="relative mt-2 leading-relaxed text-slate-600">{f.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for + documents */}
      <section className="relative overflow-hidden bg-ice-50 py-24">
        <div className="bg-grid mask-radial absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl gap-6 px-5 sm:px-6 lg:grid-cols-2">
          <Reveal className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200 sm:p-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-cyan-500 text-white">
              <UserRound className="h-6 w-6" />
            </span>
            <h2 className="mt-5 text-2xl font-extrabold text-navy-900">Who it’s for</h2>
            <ul className="mt-6 space-y-3">
              {service.audience.map((a) => (
                <li key={a} className="flex items-center gap-3 rounded-xl bg-ice-50 px-4 py-3 font-medium text-navy-900">
                  <CircleCheck className="h-5 w-5 shrink-0 text-emerald-500" /> {a}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100} className="rounded-[2rem] bg-navy-950 p-8 text-white sm:p-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
              <FileText className="h-6 w-6 text-cyan-300" />
            </span>
            <h2 className="mt-5 text-2xl font-extrabold">Documents checklist</h2>
            <p className="mt-1 text-sm text-slate-400">Bring these to your appointment to speed things up.</p>
            <ul className="mt-6 space-y-3">
              {service.documents.map((d, i) => (
                <li key={d} className="flex items-start gap-3 text-slate-200">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/10 text-xs font-bold text-cyan-300">
                    {i + 1}
                  </span>
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Reveal>
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-navy-900">
                Common <Accent>questions.</Accent>
              </h2>
            </Reveal>
            <Reveal delay={100} className="mt-8 rounded-3xl bg-gradient-to-br from-brand-500 to-navy-800 p-7 text-white">
              <CalendarCheck className="h-8 w-8 text-cyan-300" />
              <p className="mt-4 text-xl font-bold">Ready to get started?</p>
              <p className="mt-1 text-blue-100">Book a time that works for you.</p>
              <Link
                href={`/book?service=${service.slug}`}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-navy-900"
              >
                Book now <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={100}>
            <FAQList items={service.faqs} />
          </Reveal>
        </div>
      </section>

      {/* Other services */}
      <section className="border-t border-slate-200 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight text-navy-900">
            Explore <Accent>other services</Accent>
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((s, i) => (
              <Reveal key={s.slug} delay={i * 70}>
                <Link href={`/services/${s.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl">
                  <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <s.icon className="h-6 w-6 text-cyan-300" />
                    <p className="mt-3 text-lg font-bold leading-tight text-white">{s.title}</p>
                    <p className="mt-1 text-sm text-slate-300">{s.tagline}</p>
                  </div>
                  <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy-900 transition group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection title={`Get expert help with`} accent={`${service.title.toLowerCase()}.`} />
    </>
  );
}
