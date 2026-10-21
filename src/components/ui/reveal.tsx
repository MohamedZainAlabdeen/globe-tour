import type { ComponentProps } from "react";
import { motion } from "motion/react";
import { fadeUp, viewportOnce } from "@/lib/motion";

/** Fades an element up the first time it scrolls into view. */
export function Reveal(props: ComponentProps<typeof motion.div>) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      {...props}
    />
  );
}
