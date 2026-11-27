import type { Metadata } from "next";
import { CalendarCheck, CircleCheck, Phone } from "lucide-react";
import LeadForm from "@/components/LeadForm";
import { PageHero } from "@/components/ui";
import { services } from "@/data/services";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: "Schedule an in-office, phone or video appointment with Primevo Solutions.",
};

type Props = { searchParams: Promise<{ service?: string }> };

export default async function BookPage({ searchParams }: Props) {
  const { service } = await searchParams;
  const defaultService = services.some((s) => s.slug === service) ? service! : "";

  return (
    <>
      <PageHero eyebrow="Book appointment" title="Schedule your appointment" subtitle="Pick a time that works for you. We’ll confirm your appointment by phone or email." />

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-3xl bg-white p-6 shadow-xl shadow-navy-900/5 ring-1 ring-slate-200 sm:p-10">
            <h2 className="flex items-center gap-3 font-display text-2xl font-bold text-navy-900">
              <CalendarCheck className="h-7 w-7 text-blue-600" /> Appointment details
            </h2>
            <div className="mt-8">
              {/* TODO: optionally replace with a Cal.com / Calendly embed for real-time availability */}
              <LeadForm variant="booking" defaultService={defaultService} />
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl bg-navy-900 p-8 text-white">
              <h3 className="text-xl font-bold">What to expect</h3>
              <ul className="mt-5 space-y-4 text-slate-300">
                {[
                  "We confirm your appointment within one business day.",
                  "You receive a document checklist for your service.",
                  "Meet in office, by phone or by video — your choice.",
                  "Get a clear quote before any work begins.",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-sky-300" /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200 p-8">
              <h3 className="text-lg font-bold text-navy-900">Prefer to call?</h3>
              <p className="mt-2 text-slate-600">Our team is happy to book for you over the phone.</p>
              <a
                href={`tel:${site.phoneHref}`}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
              >
                <Phone className="h-4 w-4" /> {site.phone}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
