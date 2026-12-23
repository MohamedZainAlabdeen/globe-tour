import { ArrowRight } from "lucide-react";
import { AppLink } from "@/components/ui/app-link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { legalLabels, type LegalDocument } from "@/data/legal";
import { site } from "@/data/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { useDocumentTitle } from "@/hooks/use-document-title";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";

const pad = (value: number) => String(value).padStart(2, "0");

export function LegalPage({ title, updated, sections }: LegalDocument) {
  useDocumentTitle(`${title} | ${site.name}`);

  const ids = sections.map((_, index) => `section-${index + 1}`);
  const active = useActiveSection(ids) ?? ids[0];

  return (
    <>
      <Section
        spacing="none"
        className="bg-ink-strong relative isolate overflow-hidden pt-36 pb-16 text-white md:pt-44 md:pb-20"
      >
        <div
          aria-hidden
          className="bg-star-pattern absolute inset-0 -z-10 opacity-[0.06] [mask-image:radial-gradient(ellipse_70%_90%_at_20%_30%,black,transparent)]"
        />
        <Reveal>
          <AppLink
            href="/"
            className="inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white"
          >
            <ArrowRight aria-hidden className="size-4" />
            {legalLabels.back}
          </AppLink>
          <span className="text-brand mt-10 flex items-center gap-3 text-sm font-medium">
            <span aria-hidden className="bg-brand h-px w-8" />
            {legalLabels.eyebrow}
          </span>
          <h1 className="font-display mt-5 text-5xl leading-[1.35] font-bold md:text-6xl">
            {title}
          </h1>
          <p className="mt-5 text-white/60">
            {legalLabels.updated}: {updated}
          </p>
        </Reveal>
      </Section>

      <Section spacing="none" className="py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="hidden lg:col-span-4 lg:block">
            <nav aria-label={legalLabels.contents} className="sticky top-28">
              <p className="font-display text-ink-strong text-xl font-bold">
                {legalLabels.contents}
              </p>
              <ol className="border-ink/10 mt-5 border-s">
                {sections.map((section, index) => {
                  const selected = active === ids[index];
                  return (
                    <li key={section.heading}>
                      <a
                        href={`#${ids[index]}`}
                        aria-current={selected ? "location" : undefined}
                        className={cn(
                          "relative flex gap-3 py-2 ps-5 text-sm transition-colors duration-300",
                          selected
                            ? "text-ink-strong before:bg-brand before:absolute before:inset-y-0 before:-start-px before:w-0.5"
                            : "text-muted hover:text-ink-strong",
                        )}
                      >
                        <span
                          aria-hidden
                          dir="ltr"
                          className={cn(selected && "text-brand")}
                        >
                          {pad(index + 1)}
                        </span>
                        {section.heading}
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </aside>

          <div className="lg:col-span-8">
            <article className="divide-ink/10 divide-y">
              {sections.map((section, index) => (
                <section
                  key={section.heading}
                  id={ids[index]}
                  className="py-10 first:pt-0"
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      aria-hidden
                      dir="ltr"
                      className="font-display text-brand text-3xl"
                    >
                      {pad(index + 1)}
                    </span>
                    <h2 className="font-display text-ink-strong text-3xl font-bold">
                      {section.heading}
                    </h2>
                  </div>
                  {section.paragraphs.map((text) => (
                    <p
                      key={text}
                      className="text-ink/80 mt-5 leading-loose md:ps-14"
                    >
                      {text}
                    </p>
                  ))}
                </section>
              ))}
            </article>

            <div className="bg-surface mt-14 flex flex-col gap-5 p-8 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-display text-ink-strong text-2xl font-bold">
                  {legalLabels.contactTitle}
                </p>
                <p className="text-muted mt-1">{legalLabels.contactText}</p>
              </div>
              <Button
                href={whatsappUrl(legalLabels.contactMessage)}
                variant="outline"
                arrow
              >
                {legalLabels.contactCta}
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
