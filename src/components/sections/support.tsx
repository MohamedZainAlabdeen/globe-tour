import { SiWhatsapp } from "@icons-pack/react-simple-icons";
import { Phone } from "lucide-react";
import supportImage from "@/assets/images/support.png";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { support } from "@/data/support";
import { site } from "@/data/site";
import { telHref } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

export function Support() {
  return (
    // Vertical spacing comes from the neighbouring sections
    <Section id="support" className="py-0">
      <Reveal className="relative isolate overflow-hidden rounded-3xl px-6 py-14 text-white md:px-16 md:py-20">
        <img
          src={supportImage}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        {/* RTL-only site: the dark side of the gradient sits under the text at the start */}
        <div
          aria-hidden
          className="from-ink-strong/95 via-ink-strong/80 to-brand/60 absolute inset-0 -z-10 bg-linear-to-l"
        />
        <SiWhatsapp
          aria-hidden
          className="absolute end-8 -bottom-12 -z-10 size-64 text-white/5"
        />

        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">
            {support.title}
          </h2>
          <p className="mt-4 leading-loose text-white/80 md:text-lg">
            {support.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={whatsappUrl(support.message)} size="lg">
              <SiWhatsapp aria-hidden className="size-5" />
              {support.whatsappLabel}
            </Button>
            <Button
              href={telHref(site.contact.phones[0])}
              size="lg"
              variant="glass"
            >
              <Phone aria-hidden className="size-5" />
              {support.callLabel}
            </Button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
