import { pageMeta } from "@/lib/seo";
import { languageAlternates } from "@/lib/i18n";
import QuizDiscoveryClient from "@/components/quiz-discovery-client";

export const metadata = { ...pageMeta("quizDiscovery", "en"), alternates: { canonical: "/quiz-discovery", languages: languageAlternates("/quiz-discovery") } };

export default function Page() {
  return <QuizDiscoveryClient />;
}
