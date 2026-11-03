import { ArrowUpLeft, Check } from "lucide-react";
import { motion } from "motion/react";
import { AppLink } from "@/components/ui/app-link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { packages, packagesIntro, type TravelPackage } from "@/data/packages";
import { formatPrice } from "@/lib/format";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { whatsappUrl } from "@/lib/whatsapp";

const inquiryUrl = (item: TravelPackage) =>
  whatsappUrl(`مرحباً، أرغب في الاستفسار عن: ${item.title}`);

function FeaturedPackage({ item }: { item: TravelPackage }) {
  return (
    <article className="group bg-ink-strong relative isolate flex h-full min-h-[30rem] flex-col justify-end overflow-hidden p-8 text-white md:min-h-[38rem] md:p-10">
      <img
        src={item.image}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-1000 group-hover:scale-105"
      />
      <div
        aria-hidden
        className="from-ink-strong via-ink-strong/60 absolute inset-0 -z-10 bg-linear-to-t to-transparent"
      />

      <span className="border-brand/60 text-brand w-fit border px-3 py-1 text-sm">
        {item.badge}
      </span>
      <h3 className="font-display mt-4 text-4xl leading-tight font-bold md:text-5xl">
        {item.title}
      </h3>

      <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/75">
        {item.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <Check aria-hidden className="text-brand size-4" />
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t border-white/15 pt-6">
        <p>
          <span className="font-display text-brand block text-4xl font-bold md:text-5xl">
            {formatPrice(item.price)}
          </span>
          <span className="text-sm text-white/60">للشخص الواحد</span>
        </p>
        <Button href={inquiryUrl(item)} size="lg" arrow>
          احجز عبر واتساب
        </Button>
      </div>
    </article>
  );
}

function PackageRow({ item }: { item: TravelPackage }) {
  return (
    <motion.li
      variants={fadeUp}
      className="group relative flex gap-5 py-6 first:pt-0 last:pb-0"
    >
      <div className="h-32 w-24 shrink-0 overflow-hidden rounded-t-full">
        <img
          src={item.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>

      <div className="flex min-w-0 grow flex-col">
        <span className="text-brand text-sm">{item.badge}</span>
        <h3 className="font-display text-ink-strong mt-1 text-2xl leading-snug font-bold">
          {item.title}
        </h3>
        <p className="text-muted mt-2 line-clamp-2 text-sm leading-relaxed">
          {item.features.join(" · ")}
        </p>

        <div className="mt-auto flex items-end justify-between gap-4 pt-4">
          <p className="font-display text-ink-strong text-2xl font-bold">
            {formatPrice(item.price)}
          </p>
          {/* The pseudo-element stretches the link over the whole row */}
          <AppLink
            href={inquiryUrl(item)}
            className="text-brand inline-flex items-center gap-1.5 text-sm font-medium after:absolute after:inset-0"
          >
            احجز
            <ArrowUpLeft
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1"
            />
          </AppLink>
        </div>
      </div>
    </motion.li>
  );
}

export function Packages() {
  const featured = packages.find((item) => item.featured) ?? packages[0];
  const rest = packages.filter((item) => item !== featured);

  return (
    <Section id="packages">
      <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          align="start"
          eyebrow={packagesIntro.eyebrow}
          title={packagesIntro.title}
          className="max-w-xl"
        />
        <p className="text-muted max-w-md leading-loose md:text-lg">
          {packagesIntro.description}
        </p>
      </Reveal>

      <div className="mt-14 grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-7">
          <FeaturedPackage item={featured} />
        </Reveal>

        <motion.ol
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="divide-ink/10 flex flex-col divide-y lg:col-span-5 lg:justify-between"
        >
          {rest.map((item) => (
            <PackageRow key={item.id} item={item} />
          ))}
        </motion.ol>
      </div>
    </Section>
  );
}
