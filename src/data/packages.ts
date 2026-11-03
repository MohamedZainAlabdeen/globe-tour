import hajjImage from "@/assets/images/package-hajj.jpg";
import mawlidImage from "@/assets/images/package-mawlid.jpeg";
import rajabImage from "@/assets/images/package-rajab.jpeg";
import ramadanImage from "@/assets/images/package-ramadan.webp";

export type TravelPackage = {
  id: string;
  badge: string;
  title: string;
  price: number;
  image: string;
  features: string[];
  featured?: boolean;
};

export const packagesIntro = {
  eyebrow: "أحدث العروض",
  title: "برامج مختارة لرحلة العمر",
  description:
    "عروض شاملة للتأشيرة والطيران والإقامة والتنقل، بأسعار واضحة وبرامج مدروسة تناسب العائلات والمجموعات.",
};

const includedFeatures = [
  "تأشيرة الدخول",
  "تذكرة الطيران ذهاباً وإياباً",
  "إقامة في فندق 5 نجوم",
  "التنقلات مشمولة",
];

export const packages: TravelPackage[] = [
  {
    id: "hajj",
    badge: "الحج",
    title: "برنامج حج مبرور",
    price: 95000,
    image: hajjImage,
    features: includedFeatures,
    featured: true,
  },
  {
    id: "mawlid",
    badge: "العمرة",
    title: "عمرة ذكرى المولد النبوي",
    price: 45000,
    image: mawlidImage,
    features: includedFeatures,
  },
  {
    id: "rajab",
    badge: "العمرة",
    title: "عمرة شهر رجب",
    price: 35000,
    image: rajabImage,
    features: includedFeatures,
  },
  {
    id: "ramadan",
    badge: "العمرة",
    title: "عمرة رمضان لمدة 20 يوماً",
    price: 75000,
    image: ramadanImage,
    features: includedFeatures,
  },
];
