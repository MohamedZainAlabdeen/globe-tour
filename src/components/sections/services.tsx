import { ArrowUpLeft } from "lucide-react";
import { motion } from "motion/react";
import { AppLink } from "@/components/ui/app-link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { services, servicesIntro } from "@/data/services";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export function Services() {
  return (
    <Section id="services" tone="surface">
      <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          align="start"
          eyebrow={servicesIntro.eyebrow}
          title={servicesIntro.title}
          className="max-w-xl"
        />
        <p className="text-muted max-w-md leading-loose md:text-lg">
          {servicesIntro.description}
        </p>
      </Reveal>

      {/* The 1px gap exposes the grid background, which draws the hairlines */}
      <motion.ul
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="border-ink/10 bg-ink/10 mt-14 grid gap-px border sm:grid-cols-2 lg:grid-cols-4"
      >
        {services.map(({ icon: Icon, title, text, href }, index) => (
          <motion.li
            key={title}
            variants={fadeUp}
            className="bg-surface group hover:bg-ink-strong relative flex min-h-80 flex-col justify-between overflow-hidden p-8 transition-colors duration-500"
          >
            <div className="flex items-start justify-between">
              <Icon
                aria-hidden
                strokeWidth={1.25}
                className="text-brand size-11"
              />
              <span
                aria-hidden
                dir="ltr"
                className="font-display text-ink/15 text-5xl leading-none transition-colors duration-500 group-hover:text-white/15"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <div>
              <h3 className="font-display text-ink-strong text-3xl font-bold transition-colors duration-500 group-hover:text-white">
                {title}
              </h3>
              <p className="text-muted mt-3 leading-loose transition-colors duration-500 group-hover:text-white/65">
                {text}
              </p>
              {/* The pseudo-element stretches the link over the whole cell */}
              <AppLink
                href={href}
                className="text-brand mt-6 inline-flex items-center gap-2 font-medium after:absolute after:inset-0"
              >
                اكتشف العروض
                <ArrowUpLeft
                  aria-hidden
                  className="size-4 transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1"
                />
              </AppLink>
            </div>

            <span
              aria-hidden
              className="bg-brand absolute inset-x-0 bottom-0 h-0.5 origin-right scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
            />
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}
