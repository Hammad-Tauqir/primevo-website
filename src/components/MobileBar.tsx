import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { SocialIcon } from "./SocialIcons";
import { site } from "@/data/site";

/** Sticky bottom action bar on phones: Call · WhatsApp · Book. Hidden from lg: up. */
export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-8px_24px_-12px_rgba(7,20,64,0.25)] backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-[1fr_1fr_1.3fr] gap-2">
        <a
          href={`tel:${site.phoneHref}`}
          className="flex items-center justify-center gap-2 rounded-xl bg-ice-100 py-3 text-sm font-semibold text-navy-900"
        >
          <Phone className="h-4 w-4 text-brand-500" /> Call
        </a>
        <a
          href={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/15 py-3 text-sm font-semibold text-[#0b7a43]"
        >
          <SocialIcon name="whatsapp" className="h-4 w-4" /> WhatsApp
        </a>
        <Link
          href="/book"
          className="flex items-center justify-center gap-2 rounded-xl bg-brand-500 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/30"
        >
          <CalendarCheck className="h-4 w-4" /> Book
        </Link>
      </div>
    </div>
  );
}
