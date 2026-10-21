import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { easeOutExpo } from "@/lib/motion";

type CountUpProps = { to: number; suffix?: string; className?: string };

export function CountUp({ to, suffix = "", className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const count = useMotionValue(0);
  const text = useTransform(
    count,
    (value) => Math.round(value).toLocaleString("en-US") + suffix,
  );

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      count.set(to);
      return;
    }
    const controls = animate(count, to, { duration: 2, ease: easeOutExpo });
    return () => controls.stop();
  }, [inView, reduceMotion, count, to]);

  return (
    // LTR keeps the suffix after the number inside RTL text
    <motion.span ref={ref} dir="ltr" className={className}>
      {text}
    </motion.span>
  );
}
