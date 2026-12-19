import { Star } from "lucide-react";
import { Container, SectionHead } from "@/components/ui/section";
import { Avatar } from "@/components/ui/avatar";
import { getReviews } from "@/lib/reviews";

// Real client reviews from lib/reviews.js, shared by the home and About pages.
export function ReviewsSection({ locale = "en", className = "py-20" }) {
  const reviews = getReviews(locale);
  return (
    <section className={className}>
      <Container>
        <SectionHead eyebrow={reviews.eyebrow} title={reviews.title} center/>
        <div className="grid md:grid-cols-2 gap-5 mt-10 max-w-5xl mx-auto">
          {reviews.items.map((r,i)=>(
            <figure key={i} className="bg-paper border border-line rounded-2xl p-7 relative flex flex-col">
              <div className="absolute left-6 top-5 font-serif text-[80px] leading-[.55] text-terra/40" aria-hidden="true">&ldquo;</div>
              <div className="flex mt-8" aria-label="5/5">{[0,0,0,0,0].map((_,j)=><Star key={j} size={15} className="text-gold fill-gold"/>)}</div>
              <blockquote className="font-serif text-[19px] leading-relaxed text-ink mt-4 flex-1">{r.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 pt-5 border-t border-line">
                <Avatar src={r.img} size={46} alt={r.name}/>
                <div>
                  <div className="font-semibold text-ink text-[14.5px]">{r.name}</div>
                  <div className="text-[12.5px] text-muted">{r.where}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
