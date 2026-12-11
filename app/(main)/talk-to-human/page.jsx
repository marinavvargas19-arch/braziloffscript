import { pageMeta } from "@/lib/seo";
import { languageAlternates } from "@/lib/i18n";
import ContactClient from "@/components/contact-client";

export const metadata = {
  ...pageMeta("talk", "en"),
  alternates: {
    canonical: "/talk-to-human",
    languages: languageAlternates("/talk-to-human"),
  },
};

export default function Page() {
  return <ContactClient leadOrigin="talk-to-a-human" humanFlow />;
}
