import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import { fullAddress, site } from "@/data/site";
import { services } from "@/data/services";
import { SocialIcon } from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-slate-400">{site.description}</p>
          <p className="mt-4 text-xs font-semibold tracking-[0.3em] text-sky-300">{site.tagline.toUpperCase()}</p>
          <div className="mt-5 flex gap-3">
            {(["facebook", "instagram", "linkedin"] as const).map((k) => (
              <a
                key={k}
                href={site.social[k]}
                aria-label={k}
                className="rounded-full bg-white/10 p-2.5 transition hover:bg-blue-600"
              >
                <SocialIcon name={k} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-white">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              ["/about", "About Us"],
              ["/pricing", "Pricing"],
              ["/resources", "Resources"],
              ["/faq", "FAQ"],
              ["/book", "Book Appointment"],
              ["/contact", "Contact"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-white">Get in touch</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" /> {fullAddress}
            </li>
            <li>
              <a href={`tel:${site.phoneHref}`} className="flex gap-2.5 hover:text-white">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex gap-2.5 hover:text-white">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" /> {site.email}
              </a>
            </li>
            {site.hours.map((h) => (
              <li key={h.days} className="flex gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
                <span>
                  {h.days}: {h.time}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 text-xs leading-relaxed text-slate-500">
          <p>
            Disclaimer: {site.name} is not a law firm and does not provide legal advice. Immigration services are
            limited to document preparation and filing support.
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
