export type SocialPlatform = "facebook" | "instagram" | "whatsapp";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  href: string;
};

export const site = {
  name: "Globe Tour",
  description: "Globe Tour، وكالة أسفار في وجدة.",
  credit: "Developed by MohamedZain",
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
  { platform: "whatsapp", label: "WhatsApp", href: "https://wa.me/" },
];
