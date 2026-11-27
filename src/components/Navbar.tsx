"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Clock, Mail, Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { navLinks, site } from "@/data/site";
import { services } from "@/data/services";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="hidden bg-navy-950 text-sm text-slate-300 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <a href={`tel:${site.phoneHref}`} className="flex items-center gap-1.5 hover:text-white">
              <Phone className="h-3.5 w-3.5" /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-white">
              <Mail className="h-3.5 w-3.5" /> {site.email}
            </a>
          </div>
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" /> {site.hours[0].days}: {site.hours[0].time}
          </span>
        </div>
      </div>

      {/* Main nav */}
      <nav className="border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) =>
              link.href === "/services" ? (
                <li key={link.href} className="group relative">
                  <Link
                    href={link.href}
                    className={`flex items-center gap-1 rounded-md px-3 py-2 text-[0.95rem] font-medium transition-colors hover:text-blue-600 ${
                      isActive(link.href) ? "text-blue-600" : "text-slate-700"
                    }`}
                  >
                    {link.label} <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                  </Link>
                  <div className="invisible absolute left-0 top-full w-80 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                    <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                      {services.map((s) => (
                        <Link
                          key={s.slug}
                          href={`/services/${s.slug}`}
                          className="flex items-start gap-3 rounded-lg p-3 hover:bg-ice-50"
                        >
                          <span className="mt-0.5 rounded-lg bg-ice-100 p-2 text-blue-700">
                            <s.icon className="h-4 w-4" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-navy-900">{s.title}</span>
                            <span className="block text-xs text-slate-500 line-clamp-1">{s.short}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </li>
              ) : (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`rounded-md px-3 py-2 text-[0.95rem] font-medium transition-colors hover:text-blue-600 ${
                      isActive(link.href) ? "text-blue-600" : "text-slate-700"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ),
            )}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/book"
              className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              Book Appointment
            </Link>
          </div>

          <button
            type="button"
            className="rounded-md p-2 text-navy-900 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-6 lg:hidden">
            <ul className="py-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`block rounded-md px-3 py-3 font-medium ${
                      isActive(link.href) ? "bg-ice-50 text-blue-600" : "text-slate-800"
                    }`}
                  >
                    {link.label}
                  </Link>
                  {link.href === "/services" && (
                    <ul className="mb-2 ml-3 border-l border-slate-200 pl-3">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services/${s.slug}`} className="block py-2 text-sm text-slate-600">
                            {s.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <Link
              href="/book"
              className="block rounded-full bg-blue-600 px-5 py-3 text-center font-semibold text-white"
            >
              Book Appointment
            </Link>
            <a
              href={`tel:${site.phoneHref}`}
              className="mt-3 block rounded-full border border-slate-300 px-5 py-3 text-center font-semibold text-navy-900"
            >
              Call {site.phone}
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
