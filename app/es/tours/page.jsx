import { pageMeta } from "@/lib/seo";
import { languageAlternates } from "@/lib/i18n";
import ToursList from "@/components/tours-list";

export const metadata = {
  ...pageMeta("tours", "es"),
  alternates: { canonical: "/es/tours", languages: languageAlternates("/tours") },
};

export default function Page() {
  return <ToursList locale="es" />;
}
