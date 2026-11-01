import { Section } from "@/components/ui/section";
import type { LegalDocument } from "@/data/legal";
import { site } from "@/data/site";
import { useDocumentTitle } from "@/hooks/use-document-title";

export function LegalPage({ title, updated, sections }: LegalDocument) {
  useDocumentTitle(`${title} | ${site.name}`);

  return (
    <Section spacing="none" className="pt-32 pb-16 md:pt-40 md:pb-24">
      <article className="mx-auto max-w-3xl">
        <h1 className="font-heading text-ink-strong text-4xl font-bold">
          {title}
        </h1>
        <p className="text-muted mt-3 text-sm">آخر تحديث: {updated}</p>

        <div className="mt-10 space-y-10">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-heading text-ink-strong text-xl font-bold">
                {section.heading}
              </h2>
              {section.paragraphs.map((text) => (
                <p key={text} className="text-ink mt-3 leading-loose">
                  {text}
                </p>
              ))}
            </section>
          ))}
        </div>
      </article>
    </Section>
  );
}
