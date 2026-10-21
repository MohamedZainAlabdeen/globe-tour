import { ArrowUpLeft } from "lucide-react";
import { motion } from "motion/react";
import { AppLink } from "@/components/ui/app-link";
import { Card } from "@/components/ui/card";
import { IconBadge } from "@/components/ui/icon-badge";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { services, servicesIntro } from "@/data/services";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export function Services() {
  return (
    <Section id="services" tone="surface">
      <Reveal>
        <SectionHeading {...servicesIntro} />
      </Reveal>

      <motion.ul
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {services.map((service) => (
          <motion.li key={service.title} variants={fadeUp}>
            <Card className="flex h-full flex-col">
              <IconBadge icon={service.icon} />
              <h3 className="font-heading text-ink-strong mt-5 text-xl font-bold">
                {service.title}
              </h3>
              <p className="text-muted mt-2 grow leading-relaxed">
                {service.text}
              </p>
              <AppLink
                href={service.href}
                className="text-brand mt-6 inline-flex items-center gap-2 font-medium"
              >
                اكتشف العروض
                <ArrowUpLeft
                  aria-hidden
                  className="size-4 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1"
                />
              </AppLink>
            </Card>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}
