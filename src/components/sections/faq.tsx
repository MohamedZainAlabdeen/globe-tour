import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqCta, faqIntro, faqItems } from "@/data/faq";
import { whatsappUrl } from "@/lib/whatsapp";

export function Faq() {
  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:col-span-2 lg:self-start">
          <SectionHeading align="start" {...faqIntro} />
          <Button
            href={whatsappUrl(faqCta.message)}
            variant="outline"
            arrow
            className="mt-8"
          >
            {faqCta.label}
          </Button>
        </Reveal>

        <Reveal className="lg:col-span-3">
          <Accordion items={faqItems} />
        </Reveal>
      </div>
    </Section>
  );
}
