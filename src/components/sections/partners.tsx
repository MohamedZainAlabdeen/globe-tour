import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { StarMark } from "@/components/ui/star-mark";
import { partners, partnersIntro } from "@/data/partners";

export function Partners() {
  // The list is doubled so the -50% translate loops seamlessly
  const track = [...partners, ...partners];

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
        className="group bg-surface mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        <ul className="animate-marquee flex w-max items-center group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center">
          {track.map((logo, index) => {
            const isCopy = index >= partners.length;
            return (
              <li
                key={index}
                aria-hidden={isCopy || undefined}
                className="flex shrink-0 items-center motion-reduce:aria-hidden:hidden"
              >
                <img
                  src={logo.src}
                  alt={isCopy ? "" : logo.name}
                  loading="lazy"
                  decoding="async"
                  className="mx-10 h-9 w-auto opacity-50 mix-blend-multiply grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                />
                <StarMark className="text-brand/70" />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
