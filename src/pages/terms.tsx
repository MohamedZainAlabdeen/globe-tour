import { LegalPage } from "@/components/ui/legal-page";
import { terms } from "@/data/legal";

export function TermsPage() {
  return <LegalPage {...terms} />;
}
