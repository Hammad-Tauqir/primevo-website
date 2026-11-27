import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import LeadForm from "@/components/LeadForm";
import { PageHero } from "@/components/ui";
import { fullAddress, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Primevo Solutions by phone, email, WhatsApp or visit our office.",
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`;

  return (
    <>
      <PageHero eyebrow="Contact" title="We’re here to help" subtitle="Questions about taxes, your business or an application? Send us a message — we reply within one business day." />

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-5">
            {[
              { icon: Phone, label: "Call us", value: site.phone, href: `tel:${site.phoneHref}` },
              { icon: Mail, label: "Email us", value: site.email, href: `mailto:${site.email}` },
              { icon: MapPin, label: "Visit us", value: fullAddress, href: `https://maps.google.com/?q=${encodeURIComponent(fullAddress)}` },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                className="flex gap-4 rounded-2xl border border-slate-200 p-6 transition hover:border-blue-300 hover:bg-ice-50"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <c.icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-slate-500">{c.label}</span>
                  <span className="block font-semibold text-navy-900">{c.value}</span>
                </span>
              </a>
            ))}
            <div className="flex gap-4 rounded-2xl border border-slate-200 p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-sm text-slate-500">Office hours</span>
                {site.hours.map((h) => (
                  <p key={h.days} className="font-semibold text-navy-900">
                    {h.days}: <span className="font-normal text-slate-600">{h.time}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-xl shadow-navy-900/5 ring-1 ring-slate-200 sm:p-10">
            <h2 className="font-display text-2xl font-bold text-navy-900">Send us a message</h2>
            <p className="mt-2 text-slate-600">Fill out the form and our team will get back to you shortly.</p>
            <div className="mt-8">
              <LeadForm variant="contact" />
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl ring-1 ring-slate-200">
          <iframe
            title="Office location"
            src={mapSrc}
            className="h-96 w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
