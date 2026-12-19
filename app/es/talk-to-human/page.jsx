import { pageMeta } from "@/lib/seo";
import { languageAlternates } from "@/lib/i18n";
import ContactClient from "@/components/contact-client";

export const metadata = {
  ...pageMeta("talk", "es"),
  alternates: {
    canonical: "/es/talk-to-human",
    languages: languageAlternates("/talk-to-human"),
  },
};

export default function Page() {
  return <ContactClient locale="es" leadOrigin="talk-to-a-human" humanFlow />;
}
