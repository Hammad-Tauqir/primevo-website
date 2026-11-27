import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CircleCheck, FileText, Phone, TriangleAlert, UserRound } from "lucide-react";
import { CTASection, FAQList, SectionHeading } from "@/components/ui";
import { getService, services } from "@/data/services";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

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
      <section className="relative overflow-hidden bg-navy-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_30%,rgba(56,189,248,0.25),transparent_45%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <nav className="text-sm text-slate-400">
              <Link href="/services" className="hover:text-white">
                Services
              </Link>{" "}
              / <span className="text-sky-300">{service.title}</span>
            </nav>
            <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">{service.title}</h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-300">{service.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/book?service=${service.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-navy-900 hover:bg-ice-100"
              >
                Book Appointment <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${site.phoneHref}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white hover:bg-white/10"
              >
                <Phone className="h-4 w-4" /> {site.phone}
              </a>
            </div>
          </div>
          <div className="rounded-3xl bg-white/10 p-8 text-center ring-1 ring-white/20 backdrop-blur">
            <service.icon className="mx-auto h-14 w-14 text-sky-300" />
            <p className="mt-4 text-sm text-slate-300">Starting at</p>
            <p className="font-display text-4xl font-bold text-white">{service.startingPrice}</p>
            <Link href="/pricing" className="mt-2 inline-block text-sm text-sky-300 hover:text-white">
              View pricing →
            </Link>
          </div>
        </div>
      </section>

      {service.disclaimer && (
        <div className="border-b border-amber-200 bg-amber-50">
          <div className="mx-auto flex max-w-7xl gap-3 px-6 py-4 text-sm text-amber-900">
            <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" />
            <p>
              <strong>Important:</strong> {service.disclaimer}
            </p>
          </div>
        </div>
      )}

      {/* What's included */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="What’s included" title={`Our ${service.title.toLowerCase()}`} />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {service.features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-7">
                <CircleCheck className="h-8 w-8 text-blue-600" />
                <h3 className="mt-4 text-lg font-bold text-navy-900">{f.title}</h3>
                <p className="mt-2 text-slate-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for + documents */}
      <section className="bg-ice-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 ring-1 ring-slate-200">
            <UserRound className="h-9 w-9 text-blue-600" />
            <h2 className="mt-4 font-display text-2xl font-bold text-navy-900">Who it’s for</h2>
            <ul className="mt-5 space-y-3">
              {service.audience.map((a) => (
                <li key={a} className="flex gap-3 text-slate-700">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" /> {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-8 ring-1 ring-slate-200">
            <FileText className="h-9 w-9 text-blue-600" />
            <h2 className="mt-4 font-display text-2xl font-bold text-navy-900">Documents to bring</h2>
            <ul className="mt-5 space-y-3">
              {service.documents.map((d) => (
                <li key={d} className="flex gap-3 text-slate-700">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" /> {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading eyebrow="FAQ" title={`${service.title} questions`} />
          <div className="mt-10">
            <FAQList items={service.faqs} />
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="border-t border-slate-200 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-2xl font-bold text-navy-900">Other services</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group flex items-center gap-3 rounded-xl border border-slate-200 p-4 hover:border-blue-300 hover:bg-ice-50"
              >
                <s.icon className="h-6 w-6 text-blue-600" />
                <span className="font-semibold text-navy-900">{s.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection title={`Get help with ${service.title.toLowerCase()}`} />
    </>
  );
}
