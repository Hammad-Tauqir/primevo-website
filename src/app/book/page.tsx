import type { Metadata } from "next";
import Image from "next/image";
import { CalendarCheck, CircleCheck, Phone } from "lucide-react";
import LeadForm from "@/components/LeadForm";
import Reveal from "@/components/Reveal";
import { PageHero, Stars } from "@/components/ui";
import { services } from "@/data/services";
import { testimonials } from "@/data/content";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: "Schedule an in-office, phone or video appointment with Primevo Solutions.",
};

type Props = { searchParams: Promise<{ service?: string }> };

export default async function BookPage({ searchParams }: Props) {
  const { service } = await searchParams;
  const defaultService = services.some((s) => s.slug === service) ? service! : "";
  const quote = testimonials[0];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Book appointment" }]}
        eyebrow="Book appointment"
        title="Schedule your"
        accent="appointment."
        subtitle="Pick a time that works for you. We’ll confirm your appointment by phone or email within one business day."
      />

      <section className="pb-24 pt-6">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-6 lg:grid-cols-[1.5fr_1fr]">
          <Reveal className="rounded-[2rem] bg-white p-6 shadow-2xl shadow-navy-900/10 ring-1 ring-slate-200 sm:p-10">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-cyan-500 text-white">
                <CalendarCheck className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-2xl font-extrabold text-navy-900">Appointment details</h2>
                <p className="text-sm text-slate-500">Takes less than a minute</p>
              </div>
            </div>
            <div className="mt-8">
              {/* TODO: optionally replace with a Cal.com / Calendly embed for real-time availability */}
              <LeadForm variant="booking" defaultService={defaultService} />
            </div>
          </Reveal>

          <aside className="space-y-5">
            <Reveal delay={100} className="relative overflow-hidden rounded-[2rem] bg-navy-950 p-8 text-white">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-500/40 blur-3xl" />
              <h3 className="relative text-xl font-extrabold">What to expect</h3>
              <ul className="relative mt-6 space-y-4 text-slate-300">
                {[
                  "We confirm your appointment within one business day.",
                  "You receive a document checklist for your service.",
                  "Meet in office, by phone or by video — your choice.",
                  "Get a clear quote before any work begins.",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" /> {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={180} className="rounded-[2rem] bg-ice-50 p-7 ring-1 ring-ice-200">
              <Stars />
              <p className="mt-3 leading-relaxed text-navy-900">“{quote.text}”</p>
              <div className="mt-5 flex items-center gap-3">
                <Image src={quote.avatar} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-bold text-navy-900">{quote.name}</p>
                  <p className="text-xs text-slate-500">{quote.role}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={240} className="rounded-[2rem] bg-white p-7 ring-1 ring-slate-200">
              <h3 className="text-lg font-extrabold text-navy-900">Prefer to call?</h3>
              <p className="mt-1 text-slate-600">Our team is happy to book for you over the phone.</p>
              <a href={`tel:${site.phoneHref}`} className="btn-primary mt-5">
                <Phone className="h-4 w-4" /> {site.phone}
              </a>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
