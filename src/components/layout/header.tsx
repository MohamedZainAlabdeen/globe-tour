import { useCallback, useState } from "react";
import { Menu } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLocation } from "react-router";
import logo from "@/assets/images/logo.webp";
import { AppLink } from "@/components/ui/app-link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { navCta, navLinks } from "@/data/navigation";
import { site } from "@/data/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";

const sectionIds = navLinks.map(({ href }) => href.split("#")[1]);

export function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24);
  const [hidden, setHidden] = useState(false);
  const active = useActiveSection(sectionIds, isHome);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const { scrollY } = useScroll();

  // Hide while scrolling down past the hero, reveal on any upward scroll
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);
    setHidden(latest > previous && latest > 240);
  });

  const solid = scrolled || !isHome || menuOpen;

  return (
    <>
      <motion.header
        animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
        transition={{ duration: 0.4, ease: easeOutExpo }}
        onFocusCapture={() => setHidden(false)}
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b text-white transition-[background-color,border-color,padding] duration-500",
          solid
            ? "border-brand/25 bg-ink-strong/90 py-3 backdrop-blur-xl"
            : "border-transparent py-6",
        )}
      >
        <Container className="flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <AppLink
            href="/#home"
            aria-label={site.name}
            className="justify-self-start"
          >
            <img src={logo} alt={site.name} className="h-11 w-auto md:h-12" />
          </AppLink>

          <nav aria-label="التنقل الرئيسي" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {navLinks.map((link, index) => {
                const current = isHome && active === sectionIds[index];
                return (
                  <li key={link.href}>
                    <AppLink
                      href={link.href}
                      aria-current={current ? "location" : undefined}
                      className={cn(
                        "relative block py-2 text-sm font-medium transition-colors duration-300",
                        current
                          ? "text-white"
                          : "text-white/65 hover:text-white",
                      )}
                    >
                      {link.label}
                      {current && (
                        <motion.span
                          layoutId="nav-indicator"
                          aria-hidden
                          className="bg-brand absolute inset-x-0 -bottom-0.5 h-px"
                        />
                      )}
                    </AppLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3 justify-self-end">
            <Button
              href={navCta.href}
              size="sm"
              variant="outline"
              className="hidden lg:inline-flex"
            >
              {navCta.label}
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="فتح القائمة"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              className="hover:border-brand hover:text-brand grid size-11 place-items-center rounded-full border border-white/20 transition-colors lg:hidden"
            >
              <Menu aria-hidden className="size-5" />
            </button>
          </div>
        </Container>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
