import SiWhatsapp from "@icons-pack/react-simple-icons/icons/SiWhatsapp";
import { Phone } from "lucide-react";
import supportImage from "@/assets/images/support.webp";
import { AppLink } from "@/components/ui/app-link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { site } from "@/data/site";
import { support } from "@/data/support";
import { telHref } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

type ContactRow = { label: string; value: string; href?: string };

export function Support() {
  const { phones, email, city } = site.contact;
  const rows: ContactRow[] = [
    ...phones.map((phone) => ({
      label: support.labels.phone,
      value: phone,
      href: telHref(phone),
    })),
    { label: support.labels.email, value: email, href: `mailto:${email}` },
    { label: support.labels.city, value: city },
  ];

  return (
    <Section
      id="support"
      className="bg-brand text-ink-strong relative isolate overflow-hidden"
    >
      {/* Duotone photo fades out toward the text side (right in RTL) */}
      <img
        src={supportImage}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover opacity-30 mix-blend-multiply grayscale [mask-image:linear-gradient(to_right,black,transparent_65%)]"
      />
      <div
        aria-hidden
        className="bg-star-pattern-dark absolute inset-0 -z-10 opacity-[0.1] [mask-image:linear-gradient(to_left,black,transparent_80%)]"
      />

      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-7">
          <span className="flex items-center gap-3 text-sm font-medium">
            <span aria-hidden className="bg-ink-strong/50 h-px w-8" />
            {support.eyebrow}
          </span>
          <h2 className="font-display mt-5 text-5xl leading-[1.35] font-bold md:text-6xl xl:text-7xl">
            {support.title}
          </h2>
          <p className="text-ink-strong/75 mt-6 max-w-xl text-lg leading-loose">
            {support.description}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button
              href={whatsappUrl(support.message)}
              variant="dark"
              size="lg"
            >
              <SiWhatsapp aria-hidden className="size-5" />
              {support.whatsappLabel}
            </Button>
            <Button
              href={telHref(phones[0])}
              variant="outline-dark"
              size="lg"
            >
              <Phone aria-hidden className="size-5" />
              {support.callLabel}
            </Button>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-5">
          <dl className="divide-ink-strong/15 border-ink-strong/15 divide-y border-y">
            {rows.map(({ label, value, href }) => (
              <div
                key={`${label}-${value}`}
                className="flex items-baseline justify-between gap-6 py-5"
              >
                <dt className="text-ink-strong/65 text-sm">{label}</dt>
                <dd className="font-display text-2xl font-bold">
                  {href ? (
                    <AppLink
                      href={href}
                      dir="ltr"
                      className="inline-block hover:underline"
                    >
                      {value}
                    </AppLink>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
