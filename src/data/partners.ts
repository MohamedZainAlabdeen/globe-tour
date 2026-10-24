import { loadImages } from "@/lib/assets";

export const partnersIntro = { title: "شركاؤنا المعتمدون في الطيران والإقامة" };

export const partners = loadImages(
  import.meta.glob<string>("/src/assets/images/partners/*.{webp,png,svg}", {
    eager: true,
    import: "default",
  }),
);
