import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import LeadForm from "@/components/LeadForm";
import Reveal from "@/components/Reveal";
import { PageHero } from "@/components/ui";
import { SocialIcon } from "@/components/SocialIcons";
import { fullAddress, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Primevo Solutions by phone, email, WhatsApp or visit our office.",
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`;
  const cards = [
    { icon: Phone, label: "Call us", value: site.phone, href: `tel:${site.phoneHref}` },
    { icon: Mail, label: "Email us", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: "Visit us", value: fullAddress, href: `https://maps.google.com/?q=${encodeURIComponent(fullAddress)}` },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        eyebrow="Contact"
        title="We’re here"
        accent="to help."
        subtitle="Questions about taxes, your business or an application? Send us a message — we reply within one business day."
      />

      <section className="pb-24 pt-6">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-6 lg:grid-cols-[1fr_1.5fr]">
          <div className="space-y-4">
            {cards.map((c, i) => (
              <Reveal key={c.label} delay={i * 70}>
                <a
                  href={c.href}
                  className="group flex items-center gap-4 rounded-3xl bg-white p-5 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-navy-900/5 hover:ring-brand-500/30"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-cyan-500 text-white shadow-lg shadow-brand-500/25">
                    <c.icon className="h-6 w-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-bold uppercase tracking-widest text-slate-400">{c.label}</span>
                    <span className="block font-bold text-navy-900">{c.value}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-300 transition group-hover:text-brand-500" />
                </a>
              </Reveal>
            ))}
            <Reveal delay={220} className="rounded-3xl bg-navy-950 p-7 text-white">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-cyan-300" />
                <span className="font-bold">Office hours</span>
              </div>
              <ul className="mt-5 space-y-3 text-sm">
                {site.hours.map((h) => (
                  <li key={h.days} className="flex justify-between border-b border-white/10 pb-3 last:border-0 last:pb-0">
                    <span className="text-slate-400">{h.days}</span>
                    <span className="font-semibold">{h.time}</span>
                  </li>
                ))}
              </ul>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-semibold text-white transition hover:brightness-110"
              >
                <SocialIcon name="whatsapp" className="h-5 w-5" /> Chat on WhatsApp
              </a>
            </Reveal>
          </div>

          <Reveal delay={100} className="rounded-[2rem] bg-white p-6 shadow-2xl shadow-navy-900/10 ring-1 ring-slate-200 sm:p-10">
            <h2 className="text-3xl font-extrabold tracking-tight text-navy-900">Send us a message</h2>
            <p className="mt-2 text-slate-600">Fill out the form and our team will get back to you shortly.</p>
            <div className="mt-8">
              <LeadForm variant="contact" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 pb-24 sm:px-6">
        <Reveal className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] shadow-xl ring-1 ring-slate-200">
          <iframe title="Office location" src={mapSrc} className="h-[26rem] w-full border-0 grayscale-[30%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </Reveal>
      </section>
    </>
  );
}
