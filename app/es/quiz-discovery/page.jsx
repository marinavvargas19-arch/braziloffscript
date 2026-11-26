import { pageMeta } from "@/lib/seo";
import { languageAlternates } from "@/lib/i18n";
import QuizDiscoveryClient from "@/components/quiz-discovery-client";

export const metadata = {
  ...pageMeta("quizDiscovery", "es"),
  alternates: { canonical: "/es/quiz-discovery", languages: languageAlternates("/quiz-discovery") },
};

export default function Page() {
  return <QuizDiscoveryClient locale="es" />;
}
