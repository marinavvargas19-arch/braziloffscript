import Link from 'next/link';
import { articles, getArticle, blogPath, blogAlternates, BLOG_ORIGIN } from '@/lib/blog';
import { blogPhotos, blogPhotoText } from '@/lib/blog-photos';
import { LANGUAGES, localePath } from '@/lib/i18n';
import { blogCopy } from '@/lib/blog-copy';
import { formatGuideDate } from '@/lib/blog-dates';
import { AUTHOR_PATH } from '@/lib/founder';

const AUTHOR_URL = `${BLOG_ORIGIN}${AUTHOR_PATH}`;
const AUTHOR_ID = `${AUTHOR_URL}#person`;
import styles from './travel-guide.module.css';

const INLINE_LINK = /^\[([^\]]+)\]\(([^)\s]+)\)$/;
function Inline({ text, locale = 'en' }) {
  return text.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
    const link = part.match(INLINE_LINK);
    if (link) {
      const [, label, href] = link;
      const className = 'text-leaf-d underline underline-offset-4 font-semibold';
      return href.startsWith('/')
        ? <Link key={i} href={localePath(href, locale)} className={className}>{label}</Link>
        : <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={className}>{label}</a>;
    }
    return part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> :
      part.startsWith('*') ? <em key={i}>{part.slice(1, -1)}</em> : part;
  });
}
export function Photo({ id, locale = 'en', hero = false, compact = false, eager = false, ratio, bare = false }) {
  const photo = blogPhotos[id];
  if (!photo) throw new Error(`Unknown blog photo: ${id}`);
  const [caption, alt] = blogPhotoText(id, locale);
  // Card thumbnails skip the caption, but licences that require attribution (CC) always keep the credit.
  const needsCredit = photo.credit && /^CC/.test(photo.credit.license);
  return <figure className={styles.photo}>
    <img src={`/blog/optimized/${id}-960.webp`}
      srcSet={[640, 960, 1600].map(w => `/blog/optimized/${id}-${w}.webp ${w}w`).join(', ')}
      sizes={hero ? '(max-width: 800px) 100vw, 760px' : compact ? '(max-width: 639px) 100vw, (max-width: 1023px) 45vw, 520px' : '(max-width: 1023px) 100vw, 700px'}
      alt={alt} width={1600} height={1067}
      loading={hero || eager ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : undefined} decoding="async"
      style={{ ...(ratio ? { aspectRatio: ratio } : hero ? { aspectRatio: '16 / 10' } : {}), ...(photo.position ? { objectPosition: photo.position } : {}) }} />
    {(!bare || needsCredit) && <figcaption>{!bare && caption}{photo.credit && (!bare || needsCredit) && <>{!bare && ' · '}<a href={photo.credit.source}>{photo.credit.name}</a> · <a href={photo.credit.url}>{photo.credit.license}</a> · {blogCopy[locale].adapted}</>}</figcaption>}
  </figure>;
}

const socialLocales = { en: 'en_US', es: 'es_ES', pt: 'pt_BR', fr: 'fr_FR', it: 'it_IT' };

export function guideMetadata(slug, locale = 'en') {
  const article = getArticle(slug, locale);
  if (!article) return { title: 'Not found', robots: { index: false } };
  const url = BLOG_ORIGIN + blogPath(slug, locale);
  return {
    title: { absolute: article.title }, description: article.description,
    authors: [{ name: 'Marina Vargas', url: AUTHOR_URL }],
    alternates: blogAlternates(slug, locale),
    openGraph: {
      title: article.title, description: article.description, type: 'article', url,
      siteName: 'Brazil Off Script', locale: socialLocales[locale],
      alternateLocale: Object.entries(socialLocales).filter(([language]) => language !== locale).map(([, tag]) => tag),
      publishedTime: article.published, modifiedTime: article.modified,
      authors: ['Marina Vargas'], section: article.category,
      images: [{ url: `${BLOG_ORIGIN}/blog/brazil-travel-guide-og.jpg`, width: 1200, height: 630, alt: blogPhotoText('cover', locale)[1] }],
    },
    twitter: { card: 'summary_large_image', title: article.title, description: article.description, images: [`${BLOG_ORIGIN}/blog/brazil-travel-guide-og.jpg`] },
  };
}

export function blogMetadata(locale = 'en') {
  const copy = blogCopy[locale];
  const title = `${copy.title} | Brazil Off Script`;
  const { description } = copy;
  return { title: { absolute: title }, description, alternates: blogAlternates('', locale), openGraph: { title, description, type: 'website', url: BLOG_ORIGIN + blogPath('', locale), images: [`${BLOG_ORIGIN}/blog/brazil-travel-guide-og.jpg`] } };
}

function AuthorLine({ article }) {
  const copy = blogCopy[article.locale];
  const authorHref = localePath(AUTHOR_PATH, article.locale);
  return <div className="flex flex-wrap items-center justify-center gap-3 text-sm mt-5 text-left">
    <Link href={authorHref} aria-label="Marina Vargas"><img src="/marina-vargas-avatar.jpg" width={40} height={40} alt="Marina Vargas" className="w-10 h-10 object-cover rounded-full" /></Link>
    <div>
      <Link href={authorHref} rel="author" className="font-semibold underline decoration-line underline-offset-4">Marina Vargas</Link>
      <div className="text-muted text-xs mt-1">{copy.founder}</div>
    </div>
    <div className="text-muted text-xs border-l border-line pl-3 ml-1">
      <div>{copy.updated} <time dateTime={article.modified}>{formatGuideDate(article.modified, article.locale)}</time></div>
      <div className="mt-1">{article.readMinutes} {copy.readTime}</div>
    </div>
  </div>;
}

function Divider({ children, as: Tag = 'p' }) {
  return <div className="flex items-center gap-5 text-center"><span className="flex-1 h-px bg-line" aria-hidden="true" />
    <Tag className="text-[11px] uppercase tracking-[.24em] text-ink-soft font-semibold">{children}</Tag>
    <span className="flex-1 h-px bg-line" aria-hidden="true" /></div>;
}

function PostCard({ article, locale, ratio, featured = false, eager = false, className = '' }) {
  const href = blogPath(article.slug, locale);
  return <article className={`${styles.card} text-center ${className}`}>
    <Link href={href} aria-label={article.title} className="block"><Photo id={article.cover} locale={locale} compact bare ratio={ratio} eager={eager} /></Link>
    <p className="text-[10.5px] uppercase tracking-[.2em] text-terra-d font-bold mt-4">{article.category}</p>
    <h2 className={`font-serif leading-[1.2] mt-2 mx-auto ${featured ? 'text-[26px] max-w-[30ch]' : 'text-[20px] max-w-[26ch]'}`}><Link href={href} className="hover:text-leaf">{article.title}</Link></h2>
    {featured && <p className={`${styles.clamp3} text-ink-soft text-[14.5px] leading-relaxed mt-2 max-w-[52ch] mx-auto`}>{article.description}</p>}
  </article>;
}

export function BlogHome({ locale = 'en' }) {
  const copy = blogCopy[locale];
  const posts = articles.map(a => getArticle(a.slug, locale));
  const [featured, left, right, ...rest] = posts;
  return <div lang={LANGUAGES[locale].tag} className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-16">
    <header className="text-center max-w-[620px] mx-auto">
      <p className="text-terra-d uppercase tracking-[.24em] text-[11px] font-bold">{copy.journal}</p>
      <h1 className="font-serif text-[clamp(30px,3.2vw,40px)] leading-[1.15] text-ink mt-3">{copy.heading}</h1>
      <p className="text-ink-soft text-[15px] leading-relaxed mt-3">{copy.intro}</p>
    </header>
    <div className="mt-12"><Divider>{copy.latest}</Divider></div>
    <div className="grid gap-x-7 gap-y-10 mt-8 md:grid-cols-[1fr_2fr_1fr] items-start">
      {left && <PostCard article={left} locale={locale} ratio="4 / 5" eager className="order-2 md:order-1" />}
      {featured && <PostCard article={featured} locale={locale} ratio="5 / 4" featured eager className="order-1 md:order-2" />}
      {right && <PostCard article={right} locale={locale} ratio="4 / 5" eager className="order-3" />}
    </div>
    {rest.length > 0 && <>
      <div className="mt-14"><Divider>{copy.more}</Divider></div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10 mt-8">
        {rest.map(article => <PostCard key={article.slug} article={article} locale={locale} ratio="4 / 5" />)}
      </div>
    </>}
  </div>;
}

function Block({ block, locale }) {
  if (block.startsWith('::photo ')) return <Photo id={block.slice(8)} locale={locale} />;
  if (block.startsWith('::gallery ')) return <div className={styles.gallery}>{block.slice(10).split(' ').map(id => <Photo key={id} id={id} locale={locale} compact />)}</div>;
  if (block.startsWith('::tour ')) return <p><Link className="text-leaf-d underline underline-offset-4 font-semibold text-sm" href={localePath(block.slice(7), locale)}>{blogCopy[locale].tour} →</Link></p>;
  if (block.startsWith('::quiz ')) return <Link className={styles.cta} href={localePath('/quiz-discovery', locale)}>{block.slice(7)} <span className="ml-5" aria-hidden="true">→</span></Link>;
  if (block.startsWith('::cta ')) return <Link className={styles.cta} href={localePath('/quiz', locale)}>{block.slice(6)} <span className="ml-5" aria-hidden="true">→</span></Link>;
  if (block.startsWith('### ')) return <h3><Inline text={block.slice(4)} locale={locale} /></h3>;
  if (block.startsWith('- ')) return <ul>{block.split('\n').map((line, i) => <li key={i}><Inline text={line.slice(2)} locale={locale} /></li>)}</ul>;
  if (block.startsWith('> ')) {
    const text = block.replace(/^> ?/gm, '');
    const labelled = text.match(/^\*\*(.+?)\s*:\s*\*\*\s*([\s\S]*)$/);
    if (labelled) return <aside className={styles.callout}><p className={styles.calloutLabel}>{labelled[1]}</p><p className={styles.calloutText}><Inline text={labelled[2].charAt(0).toUpperCase() + labelled[2].slice(1)} locale={locale} /></p></aside>;
    return <blockquote className={styles.quote}><Inline text={text} locale={locale} /></blockquote>;
  }
  if (block === '---') return null;
  if (/^\*\*(?:Off Script Tip|Consejo Off Script|Dica Off Script|Conseil Off Script|Consiglio Off Script)\s*:/.test(block)) return <aside className={styles.tip}><Inline text={block} locale={locale} /></aside>;
  return <p><Inline text={block} locale={locale} /></p>;
}

function Blocks({ blocks, locale }) {
  const nodes = [];
  for (let i = 0; i < blocks.length; i++) {
    if (/^### (7|10|14|21) /.test(blocks[i])) {
      const cards = [];
      while (i < blocks.length && /^### (7|10|14|21) /.test(blocks[i])) {
        const heading = blocks[i++].slice(4), number = heading.match(/^\d+/)[0], content = [];
        while (i < blocks.length && !blocks[i].startsWith('### ')) content.push(blocks[i++]);
        cards.push(<section key={number} className={styles.duration}><h3><span className={styles.durationNumber}>{number}</span>{heading.slice(number.length).trim()}</h3>{content.map((block, j) => <Block key={j} block={block} locale={locale} />)}</section>);
      }
      nodes.push(<div key={`durations-${i}`} className={styles.durations}>{cards}</div>); i--;
    } else if (blocks[i] === `### ${blogCopy[locale].author}`) {
      nodes.push(<section id="author" key="author" className={styles.author}><img src="/marina-vargas-avatar.jpg" alt="Marina Vargas" width={80} height={80} loading="lazy" className="w-20 h-20 rounded-full object-cover mb-5" />{blocks.slice(i).map((block,j) => <Block key={j} block={block} locale={locale} />)}<p><Link href={localePath(AUTHOR_PATH, locale)} rel="author" className="text-leaf-d underline underline-offset-4 font-semibold text-sm">Marina Vargas →</Link></p></section>); break;
    } else nodes.push(<Block key={i} block={blocks[i]} locale={locale} />);
  }
  return nodes;
}

export default function TravelGuide({ article }) {
  const { locale } = article;
  const copy = blogCopy[locale];
  const blocks = article.content.trim().split(/\n\s*\n/);
  const subtitle = blocks[1].replace(/^\*|\*$/g, '');
  const introduction = [], sections = [];
  for (const block of blocks.slice(3)) {
    if (block.startsWith('## ')) sections.push({ heading: block.slice(3), blocks: [] });
    else if (sections.length) sections.at(-1).blocks.push(block);
    else introduction.push(block);
  }
  const url = BLOG_ORIGIN + blogPath(article.slug, locale);
  const schema = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', '@id': `${url}#article`,
    headline: article.title, description: article.description, url,
    datePublished: article.published, dateModified: article.modified,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url }, inLanguage: LANGUAGES[locale].tag,
    articleSection: article.category,
    author: { '@type': 'Person', '@id': AUTHOR_ID, name: 'Marina Vargas', jobTitle: copy.founder, url: AUTHOR_URL, image: `${BLOG_ORIGIN}/marina-vargas-avatar.jpg`, sameAs: ['https://www.instagram.com/marina.offscript/'] },
    publisher: { '@type': 'Organization', name: 'Brazil Off Script', url: BLOG_ORIGIN, logo: { '@type': 'ImageObject', url: `${BLOG_ORIGIN}/logo.png` } },
    image: [`${BLOG_ORIGIN}/blog/brazil-travel-guide-og.jpg`],
    articleBody: blocks.filter(b => !b.startsWith('::')).join('\n\n').replace(/^[#>]+ /gm, '').replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1').replace(/\*/g, ''),
  };
  return <article lang={LANGUAGES[locale].tag} className={`${styles.article} max-w-[1080px] mx-auto px-5 sm:px-8 pt-6 sm:pt-8 pb-16`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <nav aria-label={copy.breadcrumb} className="text-xs text-muted flex gap-3"><Link href={localePath('/',locale)}>{copy.home}</Link><span aria-hidden="true">/</span><Link href={blogPath('',locale)}>Blog</Link><span aria-hidden="true">/</span><span>{article.category}</span></nav>
    <header className="max-w-[760px] mx-auto mt-8 sm:mt-10 text-center">
      <Divider>{article.category}</Divider>
      <h1 className="font-serif text-[clamp(30px,3.4vw,42px)] leading-[1.12] tracking-[-.005em] mt-5">{article.title}</h1>
      <p className="font-serif italic text-[19px] sm:text-[20px] leading-snug text-ink-soft mt-3">{subtitle}</p>
      <AuthorLine article={article} />
    </header>
    <div className={`${styles.layout} mt-8 sm:mt-10`}>
      <div className={styles.hero}><Photo id={article.cover} locale={locale} hero /></div>
      <aside className={styles.side}><nav aria-label={copy.contents} className={`${styles.toc} lg:sticky lg:top-28 border-t border-ink pt-4`}>
        <p className="text-[11px] uppercase tracking-[.16em] font-bold mb-2">{copy.inGuide}</p>
        <ol>{sections.slice(0,5).map((section,i) => <li key={i}><a href={`#section-${i+1}`}>{section.heading}</a></li>)}</ol>
      </nav></aside>
      <div className={styles.body}>
        <Blocks blocks={introduction} locale={locale} />
        {sections.map((section,i) => <section key={i} className={styles.section}>
          <h2 id={`section-${i+1}`}>{section.heading}</h2><Blocks blocks={section.blocks} locale={locale} />
        </section>)}
      </div>
    </div>
  </article>;
}
