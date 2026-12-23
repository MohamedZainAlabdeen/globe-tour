import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import logo from "@/assets/images/logo.webp";
import { AppLink } from "@/components/ui/app-link";
import { Button } from "@/components/ui/button";
import { navCta, navLinks } from "@/data/navigation";
import { site } from "@/data/site";
import { telHref } from "@/lib/format";
import { easeOutExpo, fadeUp, staggerContainer } from "@/lib/motion";

type MobileMenuProps = { open: boolean; onClose: () => void };

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const trigger = document.activeElement as HTMLElement | null;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      trigger?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="القائمة الرئيسية"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: easeOutExpo }}
          className="bg-ink-strong fixed inset-0 z-50 flex flex-col overflow-y-auto px-5 pt-5 pb-8 text-white"
        >
          <div
            aria-hidden
            className="bg-star-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_80%_60%_at_20%_80%,black,transparent)] opacity-[0.06]"
          />

          <div className="relative flex items-center justify-between">
            <img src={logo} alt="" className="h-11 w-auto" />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="إغلاق القائمة"
              className="hover:border-brand hover:text-brand grid size-11 place-items-center rounded-full border border-white/20 transition-colors"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>

          <motion.div
            variants={staggerContainer(0.07, 0.3)}
            initial="hidden"
            animate="visible"
            className="relative mt-10 flex grow flex-col"
          >
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {navLinks.map((link, index) => (
                <motion.li key={link.href} variants={fadeUp}>
                  <AppLink
                    href={link.href}
                    onClick={onClose}
                    className="group flex items-baseline gap-5 py-5"
                  >
                    <span
                      aria-hidden
                      dir="ltr"
                      className="font-display text-brand/70 text-xl"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display group-hover:text-brand text-4xl font-bold transition-colors">
                      {link.label}
                    </span>
                  </AppLink>
                </motion.li>
              ))}
            </ul>

            <motion.div variants={fadeUp} className="mt-auto pt-10">
              <Button href={navCta.href} onClick={onClose} size="lg" fullWidth>
                {navCta.label}
              </Button>
              <div className="mt-6 flex flex-wrap justify-between gap-x-6 gap-y-2 text-sm text-white/60">
                <AppLink
                  href={telHref(site.contact.phones[0])}
                  dir="ltr"
                  className="hover:text-white"
                >
                  {site.contact.phones[0]}
                </AppLink>
                <AppLink
                  href={`mailto:${site.contact.email}`}
                  dir="ltr"
                  className="hover:text-white"
                >
                  {site.contact.email}
                </AppLink>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
