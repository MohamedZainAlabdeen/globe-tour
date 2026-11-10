import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { StarMark } from "@/components/ui/star-mark";
import { partners, partnersIntro } from "@/data/partners";
import { cn } from "@/lib/utils";

export function Partners() {
  return (
    <section aria-label={partnersIntro.title} className="bg-surface py-16">
      <Container>
        <Reveal className="flex items-center gap-6">
          <span aria-hidden className="bg-ink/10 h-px grow" />
          <h2 className="text-muted text-sm font-medium">
            {partnersIntro.title}
          </h2>
          <span aria-hidden className="bg-ink/10 h-px grow" />
        </Reveal>
      </Container>

      {/* LTR keeps the animation math independent of page direction.
          The solid background gives mix-blend-multiply something to blend with. */}
      <div
        dir="ltr"
        className="group bg-surface mt-10 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        {/* Two groups, each at least as wide as the viewport and shifted by its own width */}
        {[false, true].map((isCopy) => (
          <ul
            key={String(isCopy)}
            aria-hidden={isCopy || undefined}
            className={cn(
              "animate-marquee flex min-w-full shrink-0 items-center justify-around group-hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center",
              isCopy && "motion-reduce:hidden",
            )}
          >
            {partners.map((logo) => (
              <li key={logo.src} className="flex shrink-0 items-center">
                <img
                  src={logo.src}
                  alt={isCopy ? "" : logo.name}
                  loading="lazy"
                  decoding="async"
                  className="mx-10 h-9 w-auto opacity-50 mix-blend-multiply grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                />
                <StarMark className="text-brand/70" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
