import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { site } from "@/data/site";
import { useDocumentTitle } from "@/hooks/use-document-title";

export function NotFoundPage() {
  useDocumentTitle(`الصفحة غير موجودة | ${site.name}`);

  return (
    <Section spacing="none" className="pt-40 pb-24">
      <div className="mx-auto max-w-md text-center">
        <p dir="ltr" className="font-heading text-brand text-7xl font-bold">
          404
        </p>
        <h1 className="font-heading text-ink-strong mt-4 text-2xl font-bold">
          الصفحة غير موجودة
        </h1>
        <p className="text-muted mt-3">
          ربما تغيّر الرابط أو لم تعد الصفحة متاحة.
        </p>
        <Button href="/" className="mt-8" arrow>
          العودة إلى الرئيسية
        </Button>
      </div>
    </Section>
  );
}
