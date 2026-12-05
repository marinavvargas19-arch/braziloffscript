import { pageMeta } from "@/lib/seo";
import { languageAlternates } from "@/lib/i18n";
import JourneysList from "@/components/journeys-list";

export const metadata = {
  ...pageMeta("journeys", "es"),
  alternates: { canonical: "/es/journeys", languages: languageAlternates("/journeys") },
};

export default function Page() {
  return <JourneysList locale="es" />;
}
