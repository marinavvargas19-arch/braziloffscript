import Link from "next/link";
import { FounderSection } from "@/components/founder-section";
import { articles, blogPath, getArticle, BLOG_ORIGIN } from "@/lib/blog";
import { blogCopy } from "@/lib/blog-copy";
import { AUTHOR_PATH, FOUNDER_INSTAGRAM, FOUNDER_PHOTO } from "@/lib/founder";
import { LANGUAGES, languageAlternates, localePath } from "@/lib/i18n";
import { formatGuideDate } from "@/lib/blog-dates";

// Marina's author page (/about/marina in every language): who writes the guides,
// her background and every guide she has written, with its last update date.
const COPY = {
  en: {
    title: "Marina Vargas, Founder of Brazil Off Script and Author of Our Brazil Guides",
    description: "Marina Vargas is an economist and former fintech product manager who founded Brazil Off Script. She writes every Brazil travel guide on this site.",
    guides: "Guides by Marina", about: "About Brazil Off Script", home: "Home", aboutCrumb: "About",
  },
  es: {
    title: "Marina Vargas, fundadora de Brazil Off Script y autora de nuestras guías de Brasil",
    description: "Marina Vargas es economista y fue product manager en empresas fintech. Fundó Brazil Off Script y escribe todas las guías de viaje a Brasil de este sitio.",
    guides: "Guías de Marina", about: "Sobre Brazil Off Script", home: "Inicio", aboutCrumb: "Sobre nosotros",
  },
  pt: {
    title: "Marina Vargas, fundadora da Brazil Off Script e autora dos nossos guias do Brasil",
    description: "Marina Vargas é economista e foi product manager em fintechs. Fundou a Brazil Off Script e escreve todos os guias de viagem pelo Brasil deste site.",
    guides: "Guias escritos pela Marina", about: "Sobre a Brazil Off Script", home: "Início", aboutCrumb: "Sobre nós",
  },
  fr: {
    title: "Marina Vargas, fondatrice de Brazil Off Script et autrice de nos guides du Brésil",
    description: "Marina Vargas est économiste et ancienne product manager dans la fintech. Elle a fondé Brazil Off Script et écrit tous les guides de voyage au Brésil du site.",
    guides: "Les guides de Marina", about: "À propos de Brazil Off Script", home: "Accueil", aboutCrumb: "À propos",
  },
  it: {
    title: "Marina Vargas, fondatrice di Brazil Off Script e autrice delle nostre guide sul Brasile",
    description: "Marina Vargas è economista ed ex product manager nel fintech. Ha fondato Brazil Off Script e scrive tutte le guide di viaggio sul Brasile di questo sito.",
    guides: "Le guide di Marina", about: "Chi è Brazil Off Script", home: "Home", aboutCrumb: "Chi siamo",
  },
};

const copyFor = locale => COPY[locale] || COPY.en;

export function authorMetadata(locale = "en") {
  const { title, description } = copyFor(locale);
  const url = BLOG_ORIGIN + localePath(AUTHOR_PATH, locale);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: languageAlternates(BLOG_ORIGIN + AUTHOR_PATH) },
    openGraph: { title, description, type: "profile", url, siteName: "Brazil Off Script", images: [BLOG_ORIGIN + FOUNDER_PHOTO] },
    twitter: { card: "summary_large_image", title, description, images: [BLOG_ORIGIN + FOUNDER_PHOTO] },
  };
}

export const AUTHOR_ID = `${BLOG_ORIGIN}${AUTHOR_PATH}#person`;

export default function AuthorPage({ locale = "en" }) {
  const t = copyFor(locale);
  const guides = articles.map(a => getArticle(a.slug, locale)).filter(Boolean);
  const url = BLOG_ORIGIN + localePath(AUTHOR_PATH, locale);
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}#page`,
    url,
    inLanguage: LANGUAGES[locale].tag,
    dateModified: guides.map(g => g.modified).sort().at(-1),
    mainEntity: {
      "@type": "Person",
      "@id": AUTHOR_ID,
      name: "Marina Vargas",
      jobTitle: blogCopy[locale].founder,
      description: t.description,
      url: BLOG_ORIGIN + AUTHOR_PATH,
      image: BLOG_ORIGIN + FOUNDER_PHOTO,
      worksFor: { "@id": `${BLOG_ORIGIN}/#organization` },
      sameAs: [FOUNDER_INSTAGRAM],
    },
    hasPart: guides.map(g => ({ "@type": "BlogPosting", headline: g.title, url: BLOG_ORIGIN + blogPath(g.slug, locale), datePublished: g.published, dateModified: g.modified })),
  };
  return (
    <div lang={LANGUAGES[locale].tag}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <nav aria-label={blogCopy[locale].breadcrumb} className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-6 text-xs text-muted flex gap-3">
        <Link href={localePath("/", locale)}>{t.home}</Link><span aria-hidden="true">/</span>
        <Link href={localePath("/about", locale)}>{t.aboutCrumb}</Link><span aria-hidden="true">/</span>
        <span>Marina Vargas</span>
      </nav>
      <FounderSection locale={locale} headingLevel={1} />
      <section className="pb-16">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <h2 className="font-serif text-[26px] leading-tight text-ink border-t border-line pt-8">{t.guides}</h2>
          <ul className="mt-5 divide-y divide-line">
            {guides.map(g => (
              <li key={g.slug} className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6">
                <Link href={blogPath(g.slug, locale)} className="font-semibold text-ink hover:text-leaf underline-offset-4 hover:underline">{g.title}</Link>
                <span className="text-muted text-xs whitespace-nowrap">{blogCopy[locale].updated} <time dateTime={g.modified}>{formatGuideDate(g.modified, locale)}</time></span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[14px]"><Link href={localePath("/about", locale)} className="font-semibold text-leaf-d underline underline-offset-4">{t.about} →</Link></p>
        </div>
      </section>
    </div>
  );
}

