export type NavLink = { label: string; href: string };
export type FooterGroup = { title: string; links: NavLink[] };

export const navLinks: NavLink[] = [
  { label: "الرئيسية", href: "#home" },
  { label: "من نحن", href: "#about" },
  { label: "خدماتنا", href: "#services" },
  { label: "باقاتنا", href: "#packages" },
  { label: "المدونة", href: "#blog" },
];

export const navCta: NavLink = { label: "تواصل معنا", href: "#support" };

export const footerLinks: FooterGroup[] = [
  { title: "روابط سريعة", links: navLinks },
];

export const legalLinks: NavLink[] = [
  { label: "سياسة الخصوصية", href: "#" },
  { label: "شروط الخدمة والاستخدام", href: "#" },
];
