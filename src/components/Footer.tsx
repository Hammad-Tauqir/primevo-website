import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import { fullAddress, site } from "@/data/site";
import { services } from "@/data/services";
import { SocialIcon } from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-slate-400">
      <div className="bg-grid-dark mask-radial absolute inset-0 opacity-50" />
      <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        {/* Contact strip */}
        <div className="grid gap-4 border-b border-white/10 py-12 md:grid-cols-3">
          {[
            { icon: Phone, label: "Call us", value: site.phone, href: `tel:${site.phoneHref}` },
            { icon: Mail, label: "Email us", value: site.email, href: `mailto:${site.email}` },
            { icon: MapPin, label: "Visit us", value: fullAddress, href: `https://maps.google.com/?q=${encodeURIComponent(fullAddress)}` },
          ].map((c) => (
            <a
              key={c.label}
              href={c.href}
              className="group flex items-center gap-4 rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10 transition hover:bg-white/[0.08]"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-cyan-500 text-white">
                <c.icon className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold uppercase tracking-widest text-slate-500">{c.label}</span>
                <span className="block truncate font-semibold text-white">{c.value}</span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-500 transition group-hover:text-white" />
            </a>
          ))}
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">{site.description}</p>
            <p className="mt-5 text-xs font-semibold tracking-[0.35em] text-cyan-300">{site.tagline.toUpperCase()}</p>
            <div className="mt-6 flex gap-2.5">
              {(["facebook", "instagram", "linkedin"] as const).map((k) => (
                <a
                  key={k}
                  href={site.social[k]}
                  aria-label={k}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.06] text-slate-300 ring-1 ring-white/10 transition hover:bg-brand-500 hover:text-white"
                >
                  <SocialIcon name={k} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white">Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="transition hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white">Company</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                ["/about", "About Us"],
                ["/pricing", "Pricing"],
                ["/resources", "Resources"],
                ["/faq", "FAQ"],
                ["/book", "Book Appointment"],
                ["/contact", "Contact"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="transition hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white">Office hours</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {site.hours.map((h) => (
                <li key={h.days} className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                  <span>
                    <span className="text-white">{h.days}</span> · {h.time}
                  </span>
                </li>
              ))}
            </ul>
            <Link href="/book" className="btn-primary mt-6 !px-5 !py-2.5 text-sm">
              Book Appointment
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 py-7 text-xs leading-relaxed text-slate-500">
          <p>
            Disclaimer: {site.name} is not a law firm and does not provide legal advice. Immigration services are limited
            to document preparation and filing support.
          </p>
          <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <div className="flex gap-5">
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white">
                Terms of Service
              </Link>
              <Link href="/disclaimer" className="hover:text-white">
                Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
