import { pageMeta } from "@/lib/seo";
import { languageAlternates } from "@/lib/i18n";
import QuizClient from "@/components/quiz-client";

export const metadata = { ...pageMeta("quiz", "en"), alternates: { canonical: "/quiz", languages: languageAlternates("/quiz") } };

export default function Page() {
  return <QuizClient />;
}
