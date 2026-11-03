import { Fragment, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import heroImage from "@/assets/images/hero-banner.webp";
import { AppLink } from "@/components/ui/app-link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { CountUp } from "@/components/ui/count-up";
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
  const imageY = useTransform(scrollYProgress, [0, 1], ["-4%", "6%"]);

  return (
    <section
      id="home"
      ref={ref}
      className="bg-ink-strong relative isolate flex min-h-svh items-center overflow-hidden pt-32 pb-24 text-white"
    >
      {/* Warm glow and star pattern are anchored where the arch sits (left in RTL) */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_25%_50%,rgba(217,155,70,0.16),transparent)]" />
        <div className="bg-star-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_70%_80%_at_25%_50%,black,transparent)] opacity-[0.07]" />
      </motion.div>

      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <motion.div
            variants={staggerContainer(0.12, 0.2)}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            <motion.div
              variants={fadeUp}
              className="text-brand flex items-center gap-4 text-sm"
            >
              <span className="bg-brand h-px w-12" />
              {hero.eyebrow}
            </motion.div>

            <motion.h1
              variants={staggerContainer(0.07)}
              className="font-display mt-6 text-5xl leading-[1.45] font-bold md:text-6xl xl:text-7xl"
            >
              {hero.title.map((line) => (
                <span
                  key={line.text}
                  className={cn("block", line.highlight && "text-brand")}
                >
                  {line.text.split(" ").map((word, index) => (
                    <Fragment key={index}>
                      <span className="-my-3 inline-block overflow-hidden py-3 align-bottom">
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
              className="mt-6 max-w-xl text-lg leading-loose text-white/65"
            >
              {hero.description}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
            >
              <Button href={hero.primaryCta.href} size="lg" arrow>
                {hero.primaryCta.label}
              </Button>
              <AppLink
                href={hero.secondaryCta.href}
                className="hover:border-brand hover:text-brand border-b border-white/30 pb-1 text-white/90 transition-colors"
              >
                {hero.secondaryCta.label}
              </AppLink>
            </motion.div>

            <motion.dl
              variants={fadeUp}
              className="mt-14 grid max-w-xl grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-8"
            >
              {hero.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col-reverse gap-1 px-4 first:ps-0"
                >
                  <dt className="text-xs text-white/55 md:text-sm">
                    {stat.label}
                  </dt>
                  <dd>
                    <CountUp
                      to={stat.to}
                      suffix={stat.suffix}
                      className="font-display text-3xl font-bold md:text-4xl"
                    />
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          <div className="relative mx-auto w-full max-w-[20rem] sm:max-w-sm lg:col-span-5 xl:max-w-md">
            {/* Offset outline that slides out from behind the arch */}
            <motion.div
              aria-hidden
              initial={{ opacity: 0, x: 0, y: 0 }}
              animate={{ opacity: 1, x: -20, y: 20 }}
              transition={{ duration: 1.2, delay: 0.9, ease: easeOutExpo }}
              className="border-brand/60 absolute inset-0 rounded-t-full border"
            />
            <motion.div
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              transition={{ duration: 1.6, delay: 0.3, ease: easeOutExpo }}
              className="relative aspect-[4/5] overflow-hidden rounded-t-full ring-1 ring-white/10"
            >
              <motion.img
                src={heroImage}
                alt=""
                fetchPriority="high"
                decoding="async"
                initial={{ scale: 1.25 }}
                animate={{ scale: 1.1 }}
                transition={{ duration: 2.2, ease: easeOutExpo }}
                style={{ y: imageY }}
                className="size-full object-cover"
              />
              <div
                aria-hidden
                className="from-ink-strong/40 absolute inset-0 bg-linear-to-t to-transparent"
              />
            </motion.div>
          </div>
        </div>
      </Container>

      <div className="absolute inset-x-0 bottom-6 hidden justify-center md:flex">
        <a
          href="#about"
          aria-label="انتقل إلى القسم التالي"
          className="relative block h-14 w-px overflow-hidden bg-white/15"
        >
          <motion.span
            className="bg-brand absolute inset-x-0 top-0 h-5"
            animate={{ y: [-20, 56] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </a>
      </div>
    </section>
  );
}
