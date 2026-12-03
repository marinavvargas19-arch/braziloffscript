import { Instagram } from "lucide-react";
import { Container } from "@/components/ui/section";
import { AGENCY_INSTAGRAM, FOUNDER_ANCHOR, FOUNDER_INSTAGRAM, FOUNDER_PHOTO, founderCopy, founderTrips } from "@/lib/founder";

// "Meet Marina" block on the About page (all languages).
export function FounderSection({ locale = "en" }) {
  const t = founderCopy(locale);
  const trips = founderTrips(locale);
  return (
    <section id={FOUNDER_ANCHOR} className="py-14 sm:py-20 scroll-mt-24">
      <Container className="grid md:grid-cols-12 gap-8 md:gap-12 items-start">
        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-2xl aspect-[4/5] shadow-[0_18px_42px_-22px_rgba(25,40,30,.35)]">
            <img src={FOUNDER_PHOTO} alt={t.photoAlt} width={900} height={1125} loading="lazy" className="w-full h-full object-cover"/>
          </div>
        </div>
        <div className="md:col-span-7">
          <div className="text-[11px] tracking-[.22em] uppercase font-semibold text-terra mb-3">{t.eyebrow}</div>
          <h2 className="font-serif text-[clamp(30px,3.6vw,48px)] leading-tight text-ink">{t.title}</h2>
          <div className="text-muted text-[14px] mt-1">{t.role}</div>
          <div className="mt-6 space-y-4 text-ink-soft text-[16.5px] leading-relaxed">
            {t.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14.5px]">
            <a href={FOUNDER_INSTAGRAM} target="_blank" rel="noopener" className="inline-flex items-center gap-2 font-semibold text-leaf-d underline underline-offset-4"><Instagram size={16}/>{t.myInstagram}</a>
            <a href={AGENCY_INSTAGRAM} target="_blank" rel="noopener" className="inline-flex items-center gap-2 font-semibold text-leaf-d underline underline-offset-4"><Instagram size={16}/>{t.agencyInstagram}</a>
          </div>
          {trips.length > 0 && (
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {trips.map(trip => (
                <figure key={trip.src}>
                  <div className="overflow-hidden rounded-xl aspect-square">
                    <img src={trip.src} alt={`Marina Vargas · ${trip.place}`} width={800} height={800} loading="lazy" className="w-full h-full object-cover transition duration-700 hover:scale-105"/>
                  </div>
                  <figcaption className="mt-2 text-[12.5px] text-muted">{trip.place}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
