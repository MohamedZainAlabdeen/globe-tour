import { Reveal } from "@/components/ui/reveal";
import { partners, partnersIntro } from "@/data/partners";

export function Partners() {
  // The list is doubled so the -50% translate loops seamlessly
  const track = [...partners, ...partners];

  return (
    <section aria-label={partnersIntro.title} className="bg-surface py-14">
      <Reveal>
        <h2 className="text-muted text-center text-sm font-medium">
          {partnersIntro.title}
        </h2>
      </Reveal>

      {/* LTR keeps the animation math independent of page direction */}
      <div
        dir="ltr"
        className="group mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        <ul className="animate-marquee flex w-max items-center group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center">
          {track.map((logo, index) => {
            const isCopy = index >= partners.length;
            return (
              <li
                key={index}
                aria-hidden={isCopy || undefined}
                className="shrink-0 px-8 motion-reduce:aria-hidden:hidden"
              >
                <img
                  src={logo.src}
                  alt={isCopy ? "" : logo.name}
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-auto opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
