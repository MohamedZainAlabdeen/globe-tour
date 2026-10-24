import { Quote, Star } from "lucide-react";
import { motion } from "motion/react";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  testimonials,
  testimonialsIntro,
  type Testimonial,
} from "@/data/testimonials";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

function Stars({ rating }: { rating: number }) {
  return (
    <div
      role="img"
      aria-label={`تقييم ${rating} من 5`}
      className="flex gap-0.5"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          aria-hidden
          className={cn(
            "size-4",
            index < rating ? "fill-brand text-brand" : "text-ink/20",
          )}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <Card className="relative flex h-full flex-col">
      <Quote
        aria-hidden
        className="text-brand/15 absolute end-6 top-6 size-10"
      />
      <Stars rating={item.rating} />
      <blockquote className="text-ink mt-4 grow leading-loose">
        {item.text}
      </blockquote>
      <div className="border-ink/10 mt-6 flex items-center gap-3 border-t pt-5">
        <span
          aria-hidden
          className="bg-brand font-heading grid size-11 place-items-center rounded-full font-bold text-white"
        >
          {item.name.charAt(0)}
        </span>
        <div>
          <p className="font-heading text-ink-strong font-bold">{item.name}</p>
          <p className="text-muted text-sm">{item.trip}</p>
        </div>
      </div>
    </Card>
  );
}

export function Testimonials() {
  return (
    <Section id="testimonials">
      <Reveal>
        <SectionHeading {...testimonialsIntro} />
      </Reveal>

      <motion.ul
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {testimonials.map((item) => (
          <motion.li key={item.name} variants={fadeUp}>
            <TestimonialCard item={item} />
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}
