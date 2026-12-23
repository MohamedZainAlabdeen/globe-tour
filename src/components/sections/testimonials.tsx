import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials, testimonialsIntro } from "@/data/testimonials";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

function Stars({ rating }: { rating: number }) {
  return (
    <div role="img" aria-label={`تقييم ${rating} من 5`} className="flex gap-1">
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          aria-hidden
          className={cn(
            "size-4",
            index < rating ? "fill-brand text-brand" : "text-white/20",
          )}
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = testimonials[active];

  const tabId = (index: number) => `${baseId}-tab-${index}`;
  const panelId = `${baseId}-panel`;

  function select(index: number) {
    setActive(index);
    tabRefs.current[index]?.focus();
  }

  // Keys follow the RTL layout: left/down go forward, right/up go back
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = testimonials.length - 1;
    if (event.key === "ArrowDown" || event.key === "ArrowLeft") {
      event.preventDefault();
      select(active === last ? 0 : active + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowRight") {
      event.preventDefault();
      select(active === 0 ? last : active - 1);
    }
  }

  return (
    <Section
      id="testimonials"
      className="bg-ink-strong relative isolate overflow-hidden text-white"
    >
      <div
        aria-hidden
        className="bg-star-pattern absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_80%_at_75%_50%,black,transparent)] opacity-[0.05]"
      />

      <Reveal>
        <SectionHeading
          align="start"
          tone="dark"
          eyebrow={testimonialsIntro.eyebrow}
          title={testimonialsIntro.title}
          description={testimonialsIntro.description}
        />
      </Reveal>

      <Reveal className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div
          role="tablist"
          aria-label={testimonialsIntro.title}
          onKeyDown={onKeyDown}
          className="flex gap-4 overflow-x-auto lg:col-span-4 lg:flex-col lg:gap-0 lg:overflow-visible"
        >
          {testimonials.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.name}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={tabId(index)}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                className={cn(
                  "flex shrink-0 items-center gap-4 border-b-2 pb-3 text-start transition-colors duration-300 lg:border-e-2 lg:border-b-0 lg:py-5 lg:pe-6",
                  selected
                    ? "border-brand"
                    : "border-white/10 hover:border-white/30",
                )}
              >
                <span
                  aria-hidden
                  dir="ltr"
                  className={cn(
                    "font-display text-2xl transition-colors duration-300",
                    selected ? "text-brand" : "text-white/30",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span
                    className={cn(
                      "font-heading block font-bold transition-colors duration-300",
                      selected ? "text-white" : "text-white/55",
                    )}
                  >
                    {item.name}
                  </span>
                  <span className="block text-sm text-white/45">
                    {item.trip}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={panelId}
          aria-labelledby={tabId(active)}
          className="relative min-h-[22rem] lg:col-span-8"
        >
          <span
            aria-hidden
            className="font-display text-brand/20 pointer-events-none absolute start-0 -top-12 text-[12rem] leading-none select-none"
          >
            “
          </span>

          <AnimatePresence mode="wait">
            <motion.figure
              key={current.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: easeOutExpo }}
              className="relative pt-8"
            >
              <blockquote className="font-display text-3xl leading-[1.7] md:text-4xl">
                {current.text}
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4 border-t border-white/10 pt-6">
                <span
                  aria-hidden
                  className="border-brand/50 text-brand font-display grid size-12 place-items-center rounded-full border text-xl"
                >
                  {current.name.charAt(0)}
                </span>
                <div>
                  <p className="font-heading font-bold">{current.name}</p>
                  <p className="text-sm text-white/55">{current.trip}</p>
                </div>
                <div className="ms-auto">
                  <Stars rating={current.rating} />
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </Reveal>
    </Section>
  );
}
