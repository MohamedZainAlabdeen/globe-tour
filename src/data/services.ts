import {
  Compass,
  Globe,
  Landmark,
  MoonStar,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  icon: LucideIcon;
  title: string;
  text: string;
  href: string;
};

export const servicesIntro = {
  eyebrow: "خدماتنا",
  title: "كل ما تحتاجونه لرحلة بلا عناء",
  description:
    "باقة متكاملة من البرامج والخدمات نضعها بين أيديكم، لتستمتعوا بتجربة سفر منظمة ومريحة من البداية إلى النهاية.",
};

export const services: Service[] = [
  {
    icon: Landmark,
    title: "موسم الحج",
    text: "برامج حج مدروسة بإقامة قريبة من المشاعر ومرافقة فريق متخصص في كل خطوة.",
    href: "#packages",
  },
  {
    icon: MoonStar,
    title: "رحلات العمرة",
    text: "عمرة على مدار السنة بتأشيرة وطيران وفندق مضمونة، وبرامج خاصة برجب ورمضان.",
    href: "#packages",
  },
  {
    icon: Compass,
    title: "رحلات داخل المغرب",
    text: "اكتشفوا مدن المغرب وطبيعته بجولات منظمة تناسب العائلات والمجموعات.",
    href: "#packages",
  },
  {
    icon: Globe,
    title: "السياحة الخارجية",
    text: "وجهات حول العالم بتذاكر وإقامة وبرامج سياحية مصممة حسب ميزانيتكم.",
    href: "#packages",
  },
];
