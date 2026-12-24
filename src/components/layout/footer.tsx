import type { ComponentType } from "react";
import SiFacebook from "@icons-pack/react-simple-icons/icons/SiFacebook";
import SiInstagram from "@icons-pack/react-simple-icons/icons/SiInstagram";
import SiWhatsapp from "@icons-pack/react-simple-icons/icons/SiWhatsapp";
import logo from "@/assets/images/logo.webp";
import { AppLink } from "@/components/ui/app-link";
import { Container } from "@/components/ui/container";
import { footerLinks, legalLinks } from "@/data/navigation";
import { developer, site, socialLinks, type SocialPlatform } from "@/data/site";

const socialIcons: Record<
  SocialPlatform,
  ComponentType<{ className?: string }>
> = {
  facebook: SiFacebook,
  instagram: SiInstagram,
  whatsapp: SiWhatsapp,
};

const linkClass = "transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="bg-ink-strong text-white/70">
      <Container className="py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2">
            <img src={logo} alt={site.name} className="h-16 w-auto" />
            <p className="mt-4 max-w-sm leading-relaxed">{site.description}</p>
            <ul className="mt-6 flex items-center gap-2">
              {socialLinks.map(({ platform, label, href }) => {
                const Icon = socialIcons[platform];
                return (
                  <li key={platform}>
                    <AppLink
                      href={href}
                      aria-label={label}
                      className="hover:bg-brand grid size-10 place-items-center rounded-xl bg-white/5 text-white transition-colors"
                    >
                      <Icon className="size-4" />
                    </AppLink>
                  </li>
                );
              })}
            </ul>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="font-heading mb-4 text-lg font-bold text-white">
                {group.title}
              </h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <AppLink
                      href={link.href}
                      dir={link.ltr ? "ltr" : undefined}
                      className={linkClass}
                    >
                      {link.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm md:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. جميع الحقوق محفوظة.
          </p>
          <ul className="flex items-center gap-5">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <AppLink
                  href={link.href}
                  dir={link.ltr ? "ltr" : undefined}
                  className={linkClass}
                >
                  {link.label}
                </AppLink>
              </li>
            ))}
          </ul>
          <p>
            تصميم وتطوير{" "}
            <AppLink
              href={developer.url}
              className="hover:text-brand text-white transition-colors"
            >
              {developer.name}
            </AppLink>
          </p>
        </div>
      </Container>
    </footer>
  );
}
