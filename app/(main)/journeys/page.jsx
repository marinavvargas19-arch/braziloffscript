import { pageMeta } from "@/lib/seo";
import { languageAlternates } from "@/lib/i18n";
import JourneysList from "@/components/journeys-list";

export const metadata = { ...pageMeta("journeys", "en"), alternates: { canonical: "/journeys", languages: languageAlternates("/journeys") } };

export default function Page() {
  return <JourneysList />;
}
