export type Testimonial = {
  name: string;
  trip: string;
  rating: number;
  text: string;
};

export const testimonialsIntro = {
  eyebrow: "آراء المسافرين",
  title: "ماذا يقول من سافروا معنا",
  description: "تجارب حقيقية من مسافرين وثقوا بنا في رحلة العمر.",
};

// Placeholder reviews: replace with real ones before launch.
export const testimonials: Testimonial[] = [
  {
    name: "عبد الرحمان بنعلي",
    trip: "عمرة رمضان",
    rating: 5,
    text: "تنظيم دقيق من أول يوم إلى العودة. الفندق قريب من الحرم والمرافق كان معنا في كل خطوة، فتفرغنا للعبادة بكل طمأنينة.",
  },
  {
    name: "فاطمة الزهراء المرابط",
    trip: "عمرة رجب",
    rating: 5,
    text: "سافرت مع والدتي وكنت قلقة من التفاصيل، لكن فريق الوكالة تكفل بكل شيء وأجاب عن أسئلتي في أي وقت.",
  },
  {
    name: "محمد الإدريسي",
    trip: "حج مبرور",
    rating: 5,
    text: "برنامج الحج كان واضحاً وأسعاره دقيقة دون مفاجآت. أنصح به كل من يريد رحلة منظمة ومريحة.",
  },
];
