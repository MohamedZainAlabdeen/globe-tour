import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { site } from "@/data/site";
import { useDocumentTitle } from "@/hooks/use-document-title";

export function NotFoundPage() {
  useDocumentTitle(`الصفحة غير موجودة | ${site.name}`);

  return (
    <Section
      spacing="none"
      className="bg-ink-strong relative isolate flex min-h-svh items-center overflow-hidden pt-24 text-white"
    >
      <div
        aria-hidden
        className="bg-star-pattern absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)] opacity-[0.06]"
      />
      <div className="mx-auto max-w-md text-center">
        <p
          dir="ltr"
          className="font-display text-brand text-9xl leading-none font-bold"
        >
          404
        </p>
        <h1 className="font-display mt-6 text-4xl font-bold">
          الصفحة غير موجودة
        </h1>
        <p className="mt-4 leading-loose text-white/60">
          ربما تغيّر الرابط أو لم تعد الصفحة متاحة.
        </p>
        <Button href="/" size="lg" className="mt-10" arrow>
          العودة إلى الرئيسية
        </Button>
      </div>
    </Section>
  );
}
