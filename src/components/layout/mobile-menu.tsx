import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import logo from "@/assets/images/logo.webp";
import { AppLink } from "@/components/ui/app-link";
import { Button } from "@/components/ui/button";
import { navCta, navLinks } from "@/data/navigation";

type MobileMenuProps = { open: boolean; onClose: () => void };

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="overlay"
          aria-hidden
          onClick={onClose}
          className="bg-ink-strong/50 fixed inset-0 z-50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}
      {open && (
        <motion.aside
          key="drawer"
          role="dialog"
          aria-modal="true"
          aria-label="القائمة الرئيسية"
          className="shadow-card fixed inset-y-0 start-0 z-50 flex w-80 max-w-[85vw] flex-col bg-white p-6"
          // The site is RTL-only, so the drawer slides in from the right.
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <div className="flex items-center justify-between">
            <img src={logo} alt="" className="h-10 w-auto" />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="إغلاق القائمة"
              className="text-ink hover:bg-surface grid size-10 place-items-center rounded-xl"
            >
              <X className="size-5" />
            </button>
          </div>

          <ul className="mt-8 flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <AppLink
                  href={link.href}
                  onClick={onClose}
                  className="text-ink hover:bg-brand-soft hover:text-brand block rounded-xl px-4 py-3 text-lg transition-colors"
                >
                  {link.label}
                </AppLink>
              </li>
            ))}
          </ul>

          <Button
            href={navCta.href}
            onClick={onClose}
            fullWidth
            className="mt-auto"
          >
            {navCta.label}
          </Button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
