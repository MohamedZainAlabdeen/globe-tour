import { useCallback, useState } from "react";
import { useLocation } from "react-router";
import { Menu } from "lucide-react";
import logo from "@/assets/images/logo.webp";
import { AppLink } from "@/components/ui/app-link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { navCta, navLinks } from "@/data/navigation";
import { site } from "@/data/site";
import { useScrolled } from "@/hooks/use-scrolled";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const solid = useScrolled() || pathname !== "/";
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          solid ? "bg-white/85 py-3 shadow-sm backdrop-blur-lg" : "py-5",
        )}
      >
        <Container className="flex items-center justify-between gap-6">
          <AppLink href="/#home" aria-label={site.name}>
            <img src={logo} alt={site.name} className="h-12 w-auto md:h-14" />
          </AppLink>

          <nav aria-label="التنقل الرئيسي" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <AppLink
                    href={link.href}
                    className={cn(
                      "hover:text-brand font-medium transition-colors",
                      solid ? "text-ink" : "text-white/90",
                    )}
                  >
                    {link.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Button
              href={navCta.href}
              size="sm"
              className="hidden lg:inline-flex"
            >
              {navCta.label}
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="فتح القائمة"
              aria-expanded={menuOpen}
              className={cn(
                "grid size-11 place-items-center rounded-xl lg:hidden",
                solid ? "text-ink" : "text-white",
              )}
            >
              <Menu className="size-6" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
