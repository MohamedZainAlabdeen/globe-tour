import { motion } from "motion/react";
import aboutImage from "@/assets/images/about.webp";
import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/ui/count-up";
import { IconBadge } from "@/components/ui/icon-badge";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { about } from "@/data/about";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

export function About() {
  return (
    <Section id="about">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <SectionHeading
              align="start"
              eyebrow={about.eyebrow}
              title={about.title}
              description={about.description}
            />
          </Reveal>

          <motion.ul
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-10 grid gap-8 sm:grid-cols-2"
          >
            {about.features.map(({ icon, title, text }) => (
              <motion.li
                key={title}
                variants={fadeUp}
                className="group flex gap-4"
              >
                <IconBadge
                  icon={icon}
                  className="size-12 shrink-0 rounded-xl"
                />
                <div>
                  <h3 className="font-heading text-ink-strong font-bold">
                    {title}
                  </h3>
                  <p className="text-muted mt-1 text-sm leading-relaxed">
                    {text}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ul>

          <Reveal className="mt-10">
            <Button href={about.cta.href} arrow>
              {about.cta.label}
            </Button>
          </Reveal>
        </div>

        <Reveal className="relative">
          <img
            src={aboutImage}
            alt={about.imageAlt}
            loading="lazy"
            decoding="async"
            className="shadow-card aspect-[4/5] w-full rounded-3xl object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
          />
          <div className="bg-brand absolute start-6 -bottom-6 rounded-2xl px-6 py-4 text-white shadow-xl">
            <CountUp
              to={about.badge.to}
              suffix={about.badge.suffix}
              className="font-heading block text-4xl font-bold"
            />
            <span className="text-sm text-white/90">{about.badge.label}</span>
          </div>
        </Reveal>
      </div>

      <Reveal className="bg-ink-strong mt-24 rounded-3xl px-6 py-12 text-white md:px-12">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 text-center lg:grid-cols-4">
          {about.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-2">
              <dt className="text-sm text-white/70 md:text-base">
                {stat.label}
              </dt>
              <dd>
                <CountUp
                  to={stat.to}
                  suffix={stat.suffix}
                  className="font-heading text-brand text-4xl font-bold md:text-5xl"
                />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
