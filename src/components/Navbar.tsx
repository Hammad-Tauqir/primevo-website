"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { navLinks, site } from "@/data/site";
import { services } from "@/data/services";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        className={`mx-auto max-w-7xl rounded-2xl transition-all duration-300 ${
          scrolled || open
            ? "bg-white/90 shadow-lg shadow-navy-900/[0.06] ring-1 ring-slate-200/80 backdrop-blur-xl"
            : "bg-white/60 ring-1 ring-white/60 backdrop-blur-md"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-2.5 sm:px-5">
          <Logo />

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) =>
              link.href === "/services" ? (
                <li key={link.href} className="group">
                  <Link
                    href={link.href}
                    className={`flex items-center gap-1 rounded-full px-4 py-2 text-[0.93rem] font-semibold transition-colors hover:bg-ice-100 hover:text-brand-500 ${
                      isActive(link.href) ? "text-brand-500" : "text-navy-900"
                    }`}
                  >
                    {link.label}
                    <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180" />
                  </Link>

                  {/* Mega menu */}
                  <div className="invisible absolute inset-x-0 top-full px-3 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 sm:px-5">
                    <div className="mx-auto grid max-w-5xl translate-y-2 grid-cols-[1.6fr_1fr] gap-3 rounded-3xl bg-white p-3 shadow-2xl shadow-navy-900/15 ring-1 ring-slate-200 transition-transform duration-300 group-hover:translate-y-0">
                      <div className="grid grid-cols-2 gap-1 p-2">
                        {services.map((s) => (
                          <Link
                            key={s.slug}
                            href={`/services/${s.slug}`}
                            className="group/item flex items-start gap-3 rounded-2xl p-3 transition hover:bg-ice-50"
                          >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ice-100 text-brand-500 transition group-hover/item:bg-brand-500 group-hover/item:text-white">
                              <s.icon className="h-5 w-5" />
                            </span>
                            <span>
                              <span className="block text-sm font-bold text-navy-900">{s.title}</span>
                              <span className="mt-0.5 block text-xs leading-snug text-slate-500">{s.tagline}</span>
                            </span>
                          </Link>
                        ))}
                        <Link
                          href="/services"
                          className="flex items-center gap-2 rounded-2xl p-3 text-sm font-bold text-brand-500 hover:bg-ice-50"
                        >
                          View all services <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                      <Link
                        href="/book?service=tax"
                        className="relative flex min-h-64 flex-col justify-end overflow-hidden rounded-2xl p-5"
                      >
                        <Image src="/images/tax.jpg" alt="" fill sizes="320px" className="object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-transparent" />
                        <span className="relative text-xs font-bold uppercase tracking-widest text-cyan-300">Tax season</span>
                        <span className="relative mt-1 text-lg font-bold leading-snug text-white">
                          Reserve your spot before the April rush
                        </span>
                        <span className="relative mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                          Book now <ArrowRight className="h-4 w-4" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`rounded-full px-4 py-2 text-[0.93rem] font-semibold transition-colors hover:bg-ice-100 hover:text-brand-500 ${
                      isActive(link.href) ? "text-brand-500" : "text-navy-900"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ),
            )}
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={`tel:${site.phoneHref}`}
              className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-navy-900 hover:text-brand-500"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ice-100 text-brand-500">
                <Phone className="h-4 w-4" />
              </span>
              <span className="hidden xl:inline">{site.phone}</span>
            </a>
            <Link href="/book" className="btn-primary !px-5 !py-2.5 text-sm">
              Book Appointment
            </Link>
          </div>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-ice-100 text-navy-900 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-slate-200 px-4 pb-6 lg:hidden">
            <div className="grid grid-cols-2 gap-2 py-4">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="flex flex-col gap-2 rounded-2xl bg-ice-50 p-4 ring-1 ring-ice-200"
                >
                  <s.icon className="h-5 w-5 text-brand-500" />
                  <span className="text-sm font-bold leading-tight text-navy-900">{s.title}</span>
                </Link>
              ))}
            </div>
            <ul className="divide-y divide-slate-100">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`flex items-center justify-between py-3.5 font-semibold ${
                      isActive(link.href) ? "text-brand-500" : "text-navy-900"
                    }`}
                  >
                    {link.label} <ArrowRight className="h-4 w-4 text-slate-400" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid gap-2">
              <Link href="/book" className="btn-primary">
                Book Appointment
              </Link>
              <a href={`tel:${site.phoneHref}`} className="btn-secondary">
                <Phone className="h-4 w-4" /> {site.phone}
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
