import { LegalPage } from "@/components/ui/legal-page";
import { privacy } from "@/data/legal";

export function PrivacyPage() {
  return <LegalPage {...privacy} />;
}
