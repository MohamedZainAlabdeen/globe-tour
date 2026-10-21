import { Check } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { packages, packagesIntro, type TravelPackage } from "@/data/packages";
import { formatPrice } from "@/lib/format";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { whatsappUrl } from "@/lib/whatsapp";

function PackageCard({ item }: { item: TravelPackage }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden p-0">
      <div className="relative aspect-4/3 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="text-ink absolute start-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-medium backdrop-blur">
          {item.badge}
        </span>
      </div>

      <div className="flex grow flex-col p-6">
        <h3 className="font-heading text-ink-strong text-xl font-bold">
          {item.title}
        </h3>
        <p className="mt-3 flex items-baseline gap-2">
          <span className="font-heading text-brand text-2xl font-bold">
            {formatPrice(item.price)}
          </span>
          <span className="text-muted text-sm">للشخص الواحد</span>
        </p>

        <ul className="border-ink/10 mt-5 grow space-y-3 border-t pt-5">
          {item.features.map((feature) => (
            <li
              key={feature}
              className="text-ink flex items-center gap-3 text-sm"
            >
              <span className="bg-accent/10 text-accent grid size-5 shrink-0 place-items-center rounded-full">
                <Check aria-hidden className="size-3" />
              </span>
              {feature}
            </li>
          ))}
        </ul>

        <Button
          href={whatsappUrl(`مرحباً، أرغب في الاستفسار عن: ${item.title}`)}
          variant="soft"
          fullWidth
          arrow
          className="mt-6"
        >
          احجز عبر واتساب
        </Button>
      </div>
    </Card>
  );
}

export function Packages() {
  return (
    <Section id="packages">
      <Reveal>
        <SectionHeading {...packagesIntro} />
      </Reveal>

      <motion.ul
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
      >
        {packages.map((item) => (
          <motion.li key={item.id} variants={fadeUp}>
            <PackageCard item={item} />
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}
