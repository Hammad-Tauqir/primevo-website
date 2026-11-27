import type { Metadata } from "next";
import { CTASection, FAQList, PageHero } from "@/components/ui";
import { generalFaqs } from "@/data/content";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about our tax, bookkeeping, payroll, business and immigration services.",
};

export default function FAQPage() {
  const allFaqs = [...generalFaqs, ...services.flatMap((s) => s.faqs)];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow="FAQ" title="Frequently asked questions" subtitle="Can’t find your answer? Contact us — we’re happy to help." />
      <section className="py-20">
        <div className="mx-auto max-w-3xl space-y-14 px-6">
          <div>
            <h2 className="mb-5 font-display text-2xl font-bold text-navy-900">General</h2>
            <FAQList items={generalFaqs} />
          </div>
          {services.map((s) => (
            <div key={s.slug} id={s.slug}>
              <h2 className="mb-5 flex items-center gap-3 font-display text-2xl font-bold text-navy-900">
                <s.icon className="h-6 w-6 text-blue-600" /> {s.title}
              </h2>
              <FAQList items={s.faqs} />
            </div>
          ))}
        </div>
      </section>
      <CTASection title="Still have questions?" />
    </>
  );
}
