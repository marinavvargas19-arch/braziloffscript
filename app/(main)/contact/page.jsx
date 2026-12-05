import { pageMeta } from "@/lib/seo";
import { languageAlternates } from "@/lib/i18n";
import ContactClient from "@/components/contact-client";

export const metadata = { ...pageMeta("contact", "en"), alternates: { canonical: "/contact", languages: languageAlternates("/contact") } };

export default function Page() {
  return <ContactClient />;
}
