import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

export type AccordionItem = { question: string; answer: string };

/** Single-open accordion; the first item starts expanded. */
export function Accordion({ items }: { items: AccordionItem[] }) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-ink/10 border-ink/10 divide-y border-y">
      {items.map((item, index) => {
        const open = openIndex === index;
        const triggerId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
                className="group flex w-full items-center gap-5 py-6 text-start"
              >
                <span
                  aria-hidden
                  dir="ltr"
                  className={cn(
                    "font-display w-8 shrink-0 text-xl transition-colors duration-300",
                    open ? "text-brand" : "text-ink/30",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "font-display grow text-xl font-bold transition-colors duration-300 md:text-2xl",
                    open
                      ? "text-ink-strong"
                      : "text-ink/80 group-hover:text-ink-strong",
                  )}
                >
                  {item.question}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                    open
                      ? "border-brand bg-brand text-white"
                      : "border-ink/15 text-ink group-hover:border-brand",
                  )}
                >
                  <Plus
                    className={cn(
                      "size-4 transition-transform duration-300",
                      open && "rotate-45",
                    )}
                  />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: easeOutExpo }}
                  className="overflow-hidden"
                >
                  <p className="text-muted ps-13 pe-14 pb-6 leading-loose">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
