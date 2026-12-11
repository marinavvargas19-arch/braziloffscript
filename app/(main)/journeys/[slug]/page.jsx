import { languageAlternates } from "@/lib/i18n";
import { categoryTitle, clipDescription, socialMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import JourneysList from "@/components/journeys-list";
import { CATEGORIES } from "@/lib/data";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = CATEGORIES.find((x) => x.slug === slug);
  const title = c ? categoryTitle(slug, c.name, "en") : "Journeys";
  const description = clipDescription(c?.desc);
  return { title, description, ...socialMeta(title, description), alternates: { canonical: `/journeys/${slug}`, languages: languageAlternates(`/journeys/${slug}`) } };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const c = CATEGORIES.find((x) => x.slug === slug);
  if (!c) return notFound();
  return <JourneysList initialCategory={slug} />;
}
