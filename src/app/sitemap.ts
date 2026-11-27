import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { posts } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/pricing", "/about", "/contact", "/book", "/faq", "/resources", "/privacy-policy", "/terms", "/disclaimer"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified: new Date() })),
    ...posts.map((p) => ({ url: `${site.url}/resources/${p.slug}`, lastModified: new Date(p.date) })),
  ];
}
