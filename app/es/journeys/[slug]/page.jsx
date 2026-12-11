import { languageAlternates } from "@/lib/i18n";
import { categoryTitle, clipDescription, socialMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import JourneysList from "@/components/journeys-list";
import { CATEGORIES } from "@/lib/data-es";

export function generateStaticParams() {
  return CATEGORIES.map(category => ({ slug: category.slug }));
}

export function generateMetadata({ params }) {
  const category = CATEGORIES.find(item => item.slug === params.slug);
  const title = category ? categoryTitle(params.slug, category.name, "es") : "Viajes";
  const description = clipDescription(category?.desc);
  return {
    title,
    description,
    ...socialMeta(title, description),
    alternates: {
      canonical: `/es/journeys/${params.slug}`,
      languages: languageAlternates(`/journeys/${params.slug}`),
    },
  };
}

export default function Page({ params }) {
  if (!CATEGORIES.some(category => category.slug === params.slug)) notFound();
  return <JourneysList initialCategory={params.slug} locale="es" />;
}
