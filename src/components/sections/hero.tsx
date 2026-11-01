import { Fragment, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import heroImage from "@/assets/images/hero-banner.webp";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { hero } from "@/data/hero";
import {
  easeOutExpo,
  fadeUp,
  maskReveal,
  staggerContainer,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="bg-ink-strong relative isolate flex min-h-svh items-center overflow-hidden pt-28 pb-28 text-white"
    >
      {/* Image is taller than the section so the parallax never exposes an edge */}
      <motion.img
        src={heroImage}
        alt=""
        fetchPriority="high"
        decoding="async"
        style={{ y: imageY }}
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: easeOutExpo }}
        className="absolute inset-x-0 -top-[10%] -z-20 h-[120%] w-full object-cover"
      />
      <div
        aria-hidden
        className="from-ink-strong/85 via-ink-strong/55 to-ink-strong absolute inset-0 -z-10 bg-linear-to-b"
      />
      <div
        aria-hidden
        className="bg-brand/20 absolute start-1/2 top-1/3 -z-10 size-[36rem] -translate-x-1/2 rounded-full blur-3xl"
      />

      <Container>
        <motion.div
          style={{ opacity: contentOpacity }}
          variants={staggerContainer(0.12, 0.2)}
          initial="hidden"
          animate="visible"
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm backdrop-blur"
          >
            <span className="bg-brand size-2 animate-pulse rounded-full" />
            {hero.eyebrow}
          </motion.span>

          <motion.h1
            variants={staggerContainer(0.07)}
            className="font-heading mt-6 text-4xl leading-normal font-bold md:text-6xl md:leading-snug"
          >
            {hero.title.map((line) => (
              <span
                key={line.text}
                className={cn("block", line.highlight && "text-brand")}
              >
                {line.text.split(" ").map((word, index) => (
                  <Fragment key={index}>
                    <span className="-mb-2 inline-block overflow-hidden pb-2 align-bottom">
                      <motion.span
                        variants={maskReveal}
                        className="inline-block"
                      >
                        {word}
                      </motion.span>
                    </span>{" "}
                  </Fragment>
                ))}
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-base leading-loose text-white/80 md:text-lg"
          >
            {hero.description}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap justify-center gap-3"
          >
            <Button href={hero.primaryCta.href} size="lg" arrow>
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} size="lg" variant="glass">
              {hero.secondaryCta.label}
            </Button>
          </motion.div>

          <motion.dl
            variants={fadeUp}
            className="mt-14 grid w-full max-w-2xl grid-cols-3 divide-x divide-white/15 rounded-2xl border border-white/15 bg-white/10 py-5 backdrop-blur-md"
          >
            {hero.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col-reverse items-center gap-1 px-2"
              >
                <dt className="text-xs text-white/70 md:text-sm">
                  {stat.label}
                </dt>
                {/* LTR keeps the "+" after the number */}
                <dd
                  dir="ltr"
                  className="font-heading text-2xl font-bold md:text-3xl"
                >
                  {stat.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </Container>

      <div className="absolute inset-x-0 bottom-6 flex justify-center">
        <motion.a
          href="#about"
          aria-label="انتقل إلى القسم التالي"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="grid size-10 place-items-center rounded-full border border-white/25 text-white/80 hover:text-white"
        >
          <ChevronDown className="size-5" />
        </motion.a>
      </div>
    </section>
  );
}
