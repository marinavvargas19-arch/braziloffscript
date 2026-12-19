import { Instagram } from "lucide-react";
import { Container } from "@/components/ui/section";
import { AGENCY_INSTAGRAM, FOUNDER_ANCHOR, FOUNDER_INSTAGRAM, FOUNDER_PHOTO, founderCopy, founderTrips } from "@/lib/founder";

// "Meet Marina" block on the About page (all languages).
// Compact layout: smaller photo that stays in view while the text scrolls,
// and the trip photos as one row of thumbnails across the full width.
export function FounderSection({ locale = "en", headingLevel = 2 }) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  const t = founderCopy(locale);
  const trips = founderTrips(locale);
  return (
    <section id={FOUNDER_ANCHOR} className="py-12 sm:py-16 scroll-mt-24">
      <Container>
        <div className="grid md:grid-cols-12 gap-7 md:gap-10 items-start">
          <div className="md:col-span-4 md:sticky md:top-24">
            <div className="overflow-hidden rounded-2xl aspect-[4/5] max-w-[320px] md:max-w-none mx-auto shadow-[0_18px_42px_-22px_rgba(25,40,30,.35)]">
              <img src={FOUNDER_PHOTO} alt={t.photoAlt} width={900} height={1125} fetchPriority="high" decoding="async" className="w-full h-full object-cover"/>
            </div>
          </div>
          <div className="md:col-span-8">
            <div className="text-[11px] tracking-[.22em] uppercase font-semibold text-terra mb-2">{t.eyebrow}</div>
            <Heading className="font-serif text-[clamp(28px,3vw,40px)] leading-tight text-ink">{headingLevel === 1 ? "Marina Vargas" : t.title}</Heading>
            <div className="text-muted text-[14px] mt-1">{t.role}</div>
            <div className="mt-5 space-y-3 text-ink-soft text-[15.5px] leading-relaxed">
              {t.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
              <a href={FOUNDER_INSTAGRAM} target="_blank" rel="noopener" className="inline-flex items-center gap-2 font-semibold text-leaf-d underline underline-offset-4"><Instagram size={16}/>{t.myInstagram}</a>
              <a href={AGENCY_INSTAGRAM} target="_blank" rel="noopener" className="inline-flex items-center gap-2 font-semibold text-leaf-d underline underline-offset-4"><Instagram size={16}/>{t.agencyInstagram}</a>
            </div>
          </div>
        </div>
        {trips.length > 0 && (
          <div className="mt-10 grid grid-cols-3 sm:grid-cols-6 gap-3">
            {trips.map(trip => (
              <figure key={trip.src}>
                <div className="overflow-hidden rounded-xl aspect-square">
                  <img src={trip.src} alt={`Marina Vargas · ${trip.place}`} width={800} height={800} loading="lazy" className="w-full h-full object-cover transition duration-700 hover:scale-105"/>
                </div>
                <figcaption className="mt-1.5 text-[11.5px] leading-snug text-muted truncate" title={trip.place}>{trip.place}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
