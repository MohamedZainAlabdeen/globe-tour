export type SocialPlatform = "facebook" | "instagram" | "whatsapp";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  href: string;
};

export const site = {
  name: "Globe Tour",
  description:
    "وكالة أسفار بوجدة متخصصة في العمرة والحج والرحلات السياحية، نرافقكم في كل خطوة من التحضير إلى العودة.",
  credit: "Developed by MohamedZain",
  contact: {
    phones: ["+212 600 000 000", "+212 500 000 000"],
    whatsapp: "212600000000",
    city: "وجدة، المغرب",
    email: "contact@example.com",
  },
};

export const socialLinks: SocialLink[] = [
  {
    platform: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/",
  },
  {
    platform: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/",
  },
  {
    platform: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/212600000000",
  },
  {
    platform: "whatsapp",
    label: "WhatsApp",
    href: `https://wa.me/${site.contact.whatsapp}`,
  },
];
