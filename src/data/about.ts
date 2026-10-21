import {
  Headset,
  HeartHandshake,
  Package,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export type Feature = { icon: LucideIcon; title: string; text: string };

export const about = {
  eyebrow: "من نحن",
  title: "شريككم الموثوق لرحلات العمرة والحج والسياحة",
  description:
    "في Globe Tour نؤمن أن الرحلة الناجحة تبدأ بتحضير جيد. نجمع بين الخبرة والتنظيم الدقيق والمرافقة الإنسانية لنقدم لكم تجربة سفر مريحة وواضحة، من أول اتصال حتى العودة.",
  imageAlt: "فريق Globe Tour يستقبل مجموعة من المسافرين",
  cta: { label: "تعرف على خدماتنا", href: "#services" },
  badge: { to: 10, suffix: "+", label: "سنوات من الخبرة" },
  features: [
    {
      icon: Package,
      title: "باقة عروض متنوعة",
      text: "برامج عمرة وحج ورحلات سياحية بأسعار واضحة تناسب مختلف الميزانيات.",
    },
    {
      icon: ShieldCheck,
      title: "خبرة مهنية موثوقة",
      text: "فريق يعرف تفاصيل كل مرحلة من مراحل الرحلة وينظمها بدقة.",
    },
    {
      icon: Headset,
      title: "تواصل وتوجيه دائم",
      text: "نجيب عن أسئلتكم قبل السفر وأثناءه وبعده، على مدار الساعة.",
    },
    {
      icon: HeartHandshake,
      title: "زبائن يثقون بنا",
      text: "آلاف المسافرين الراضين عادوا إلينا ونصحوا بنا أقاربهم.",
    },
  ] satisfies Feature[],
  stats: [
    { to: 120, suffix: "+", label: "رحلة منظمة سنوياً" },
    { to: 98, suffix: "%", label: "نسبة رضا الزبائن" },
    { to: 40, suffix: "+", label: "فندق وشريك معتمد" },
    { to: 7000, suffix: "+", label: "مسافر رافقناهم" },
  ],
};
