import { motion } from "motion/react";
import aboutImage from "@/assets/images/about.webp";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { about } from "@/data/about";
import {
  easeOutExpo,
  fadeUp,
  staggerContainer,
  viewportOnce,
} from "@/lib/motion";

export function About() {
  return (
    <>
      <Section id="about">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="relative order-2 mx-auto w-full max-w-sm lg:order-1 lg:col-span-5 lg:max-w-md">
            {/* Offset outline that slides out from behind the arch */}
            <motion.div
              aria-hidden
              initial={{ opacity: 0, x: 0, y: 0 }}
              whileInView={{ opacity: 1, x: 20, y: 20 }}
              viewport={viewportOnce}
              transition={{ duration: 1.2, delay: 0.6, ease: easeOutExpo }}
              className="border-brand/60 absolute inset-0 rounded-t-full border"
            />
            <motion.div
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              whileInView={{ clipPath: "inset(0% 0 0 0)" }}
              viewport={viewportOnce}
              transition={{ duration: 1.4, ease: easeOutExpo }}
              className="relative aspect-[4/5] overflow-hidden rounded-t-full"
            >
              <motion.img
                src={aboutImage}
                alt={about.imageAlt}
                loading="lazy"
                decoding="async"
                initial={{ scale: 1.2 }}
                whileInView={{ scale: 1 }}
                viewport={viewportOnce}
                transition={{ duration: 1.8, ease: easeOutExpo }}
                className="size-full object-cover"
              />
            </motion.div>

            <div className="bg-ink-strong absolute -end-2 -bottom-6 grid size-32 place-items-center rounded-full text-white shadow-xl md:-end-8 md:size-36">
              <span
                aria-hidden
                className="border-brand/70 animate-spin-slow absolute inset-2 rounded-full border border-dashed motion-reduce:animate-none"
              />
              <div className="text-center">
                <CountUp
                  to={about.badge.to}
                  suffix={about.badge.suffix}
                  className="font-display text-brand block text-4xl leading-none font-bold"
                />
                <span className="mt-1 block max-w-[6rem] text-xs leading-snug text-white/70">
                  {about.badge.label}
                </span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <Reveal>
              <SectionHeading
                align="start"
                eyebrow={about.eyebrow}
                title={about.title}
                description={about.description}
              />
            </Reveal>

            <motion.ol
              variants={staggerContainer(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="divide-ink/10 border-ink/10 mt-10 divide-y border-y"
            >
              {about.features.map(({ title, text }, index) => (
                <motion.li
                  key={title}
                  variants={fadeUp}
                  className="flex gap-6 py-6"
                >
                  <span
                    aria-hidden
                    dir="ltr"
                    className="font-display text-brand pt-1 text-3xl leading-none"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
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
            </motion.ol>

            <Reveal className="mt-10">
              <Button href={about.cta.href} arrow>
                {about.cta.label}
              </Button>
            </Reveal>
          </div>
        </div>
      </Section>

      <section
        aria-label={about.statsLabel}
        className="bg-ink-strong relative isolate overflow-hidden py-16 text-white md:py-20"
      >
        <div
          aria-hidden
          className="bg-star-pattern absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_80%_100%_at_50%_50%,black,transparent)] opacity-[0.06]"
        />
        <div
          aria-hidden
          className="via-brand/60 absolute inset-x-0 top-0 h-px bg-linear-to-l from-transparent to-transparent"
        />

        <Container>
          <Reveal>
            <dl className="grid grid-cols-2 gap-y-12 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
              {about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col-reverse items-center gap-2 px-4 text-center"
                >
                  <dt className="text-sm text-white/60 md:text-base">
                    {stat.label}
                  </dt>
                  <dd>
                    <CountUp
                      to={stat.to}
                      suffix={stat.suffix}
                      className="font-display text-brand text-5xl font-bold md:text-6xl"
                    />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
