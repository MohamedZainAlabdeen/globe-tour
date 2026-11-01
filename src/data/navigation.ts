import { telHref } from "@/lib/format";
import { site } from "./site";

export type NavLink = { label: string; href: string; ltr?: boolean };
export type FooterGroup = { title: string; links: NavLink[] };

export const navLinks: NavLink[] = [
  { label: "الرئيسية", href: "/#home" },
  { label: "من نحن", href: "/#about" },
  { label: "خدماتنا", href: "/#services" },
  { label: "أحدث العروض", href: "/#packages" },
  { label: "الأسئلة الشائعة", href: "/#faq" },
];

export const navCta: NavLink = { label: "تواصل معنا", href: "/#support" };

export const legalLinks: NavLink[] = [
  { label: "سياسة الخصوصية", href: "/privacy" },
  { label: "شروط الخدمة والاستخدام", href: "/terms" },
];

export const footerLinks: FooterGroup[] = [
  {
    title: "خدمات الوكالة",
    links: [
      { label: "برامج العمرة", href: "/#packages" },
      { label: "مواسم الحج", href: "/#services" },
      { label: "التسجيل المسبق للعمرة", href: "/#support" },
      { label: "الرحلات السياحية", href: "/#services" },
    ],
  },
  {
    title: "روابط مختصرة",
    links: [
      { label: "عن الوكالة", href: "/#about" },
      { label: "أحدث العروض", href: "/#packages" },
      { label: "آراء المسافرين", href: "/#testimonials" },
      { label: "الأسئلة الشائعة", href: "/#faq" },
    ],
  },
  {
    title: "للتواصل معنا",
    links: [
      ...site.contact.phones.map((phone) => ({
        label: phone,
        href: telHref(phone),
        ltr: true,
      })),
      {
        label: site.contact.email,
        href: `mailto:${site.contact.email}`,
        ltr: true,
      },
    ],
  },
];
