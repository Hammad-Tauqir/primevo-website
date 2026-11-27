import { PageHero } from "./ui";

export default function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <>
      <PageHero crumbs={[{ label: title }]} title={title} subtitle={`Last updated: ${updated}`} />
      <article className="prose-content mx-auto max-w-3xl px-5 pb-24 sm:px-6">
        <p className="rounded-2xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200">
          Placeholder text — have this page reviewed by the business owner or an attorney before publishing.
        </p>
        {sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>
        ))}
      </article>
    </>
  );
}
