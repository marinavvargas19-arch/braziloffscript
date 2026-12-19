import { languageAlternates } from "@/lib/i18n";
import { JsonLd, breadcrumbLd, clipDescription, destinationTitle, placeName, socialMeta } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Container, SectionHead } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { NewsletterBand } from "@/components/layout/newsletter";
import { destinationFacts } from "@/lib/destination-facts";
import { DESTINATIONS, CATEGORIES, TOURS, DEST_TRIP, DESTINATION_HIGHLIGHTS, IMG } from "@/lib/data";

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const d = DESTINATIONS.find((x) => x.slug === slug);
  const title = d ? destinationTitle(slug, d.name, "en") : "Destination";
  const description = clipDescription(d?.blurb);
  return { title, description, ...socialMeta(title, description, d?.img), alternates: { canonical: `/destinations/${slug}`, languages: languageAlternates(`/destinations/${slug}`) } };
}

export default async function DestinationPage({ params }) {
  const { slug } = await params;
  const d = DESTINATIONS.find(x=>x.slug===slug);
  if (!d) return notFound();
  const cat = CATEGORIES.find(c=>c.slug===d.category);
  const highlights = DESTINATION_HIGHLIGHTS[d.slug] || [];
  const facts = destinationFacts(d.slug, "en");
  // Sample itineraries: this destination's own itinerary first, then only tours that actually visit it.
  const trip = DEST_TRIP[d.slug];
  const places = (trip?.regions || [d.region]).map(r => r.toLowerCase());
  const ownTour = { slug: d.slug, title: d.name, days: trip?.days, img: d.img, blurb: d.blurb };
  const relatedTours = [ownTour, ...TOURS.filter(t => t.regions.some(r => places.includes(r.toLowerCase())))].slice(0,3);

  return (
    <>
      <JsonLd data={breadcrumbLd([["Brazil Off Script", "/"], [cat.name, `/journeys/${cat.slug}`], [d.name, `/destinations/${d.slug}`]])}/>
      <section className="relative">
        <div className="absolute inset-0">
          <img fetchPriority="high" decoding="async" src={d.img} className="w-full h-full object-cover" alt={d.name}/>
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-leaf-d/65"></div>
        </div>
        <Container className="relative pt-16 pb-20 md:pt-20 md:pb-24 text-cream-50">
          <div className="text-[13px] mb-6 opacity-85">
            <Link href="/" className="underline underline-offset-4">Home</Link>
            <span className="mx-2 opacity-50">/</span>
            <Link href="/journeys" className="underline underline-offset-4">Journeys</Link>
            <span className="mx-2 opacity-50">/</span>
            <span>{d.name}</span>
          </div>
          <Badge variant="light" className="mb-5">{cat.name}</Badge>
          <h1 className="font-serif font-medium text-[clamp(40px,6.4vw,84px)] leading-[1.02] tracking-tight"><span className="block font-sans text-[13px] sm:text-[14px] font-semibold tracking-[.22em] uppercase mb-3 opacity-90">{placeName(d.slug, "en")}</span>{d.name}</h1>
          <p className="mt-4 max-w-2xl text-[17.5px] text-cream-50/90">{d.blurb}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/quiz" size="lg">Plan your trip to {placeName(d.slug, "en")} <ArrowRight size={16}/></Button>
            <Button variant="ghostLight" size="lg" href="/contact">Talk to a Brazil expert</Button>
          </div>
        </Container>
      </section>

      <section className="bg-paper border-b border-line">
        <Container className="py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            {stat:facts.days, v:"recommended days"},
            {stat:facts.season, v:"best season"},
            {stat:"Tailor-made", v:"every itinerary"},
            {stat:cat.name, v:"Collection"},
          ].map((s,i)=>(
            <div key={i} className={`${i<3?"md:border-r border-line":""} py-2`}>
              <div className="font-serif text-[28px] leading-tight text-leaf-d">{s.stat}</div>
              <div className="text-[11.5px] tracking-[.14em] uppercase text-muted mt-1.5">{s.v}</div>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <div className="text-[11px] tracking-[.22em] uppercase font-semibold text-terra mb-3">Why here</div>
            <h2 className="font-serif text-[clamp(28px,3.4vw,44px)] leading-tight text-ink">A region that rewards travelers who slow down.</h2>
            <p className="mt-5 text-ink-soft text-[16.5px] leading-relaxed">
              {facts.intro}
            </p>
            <p className="mt-4 text-ink-soft text-[16.5px] leading-relaxed">
              {facts.note}
            </p>
          </div>
          <div className="md:col-span-7 grid grid-cols-3 gap-2.5">
            <img loading="lazy" decoding="async" src={IMG.beach} className="rounded-xl aspect-square object-cover col-span-1" alt=""/>
            <img loading="lazy" decoding="async" src={IMG.market} className="rounded-xl aspect-square object-cover col-span-1" alt=""/>
            <img loading="lazy" decoding="async" src={IMG.food} className="rounded-xl aspect-square object-cover col-span-1" alt=""/>
            <img loading="lazy" decoding="async" src={d.img} className="rounded-xl col-span-2 aspect-[2/1] object-cover" alt={d.name}/>
            <img loading="lazy" decoding="async" src={IMG.bossa} className="rounded-xl aspect-square object-cover col-span-1" alt=""/>
          </div>
        </Container>
      </section>

      {highlights.length>0 && (
        <section className="bg-paper py-16">
          <Container>
            <SectionHead eyebrow="Off-script highlights" title="The things we'd build your trip around." />
            <div className="grid md:grid-cols-2 gap-5 mt-8">
              {highlights.map((h, i)=>(
                <div key={i} className="bg-cream-50 border border-line rounded-2xl p-6 flex gap-5">
                  <div className="flex-none w-10 h-10 rounded-full bg-terra/15 text-terra-d flex items-center justify-center font-serif text-[20px]">{i+1}</div>
                  <div>
                    <div className="font-semibold text-ink text-[16.5px]">{h.t}</div>
                    <p className="mt-1.5 text-[14.5px] text-ink-soft leading-relaxed">{h.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="py-16">
        <Container>
          <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
            <SectionHead eyebrow="Sample itineraries" title={`Starting points for ${d.name}`} sub="Every trip is custom — these show the shape of what's possible."/>
            <Button variant="ghost" href="/tours">All tours <ArrowRight size={16}/></Button>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {relatedTours.map(t=>(
              <Link key={t.slug} href={`/tours/${t.slug}`} className="group">
                <Card>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img loading="lazy" decoding="async" src={t.img} className="w-full h-full object-cover transition duration-700 group-hover:scale-105" alt={t.title}/>
                  </div>
                  <div className="p-6">
                    <div className="text-[11px] tracking-[.16em] uppercase text-terra font-semibold">{t.days} days</div>
                    <h3 className="font-serif text-[22px] text-ink mt-1.5">{t.title}</h3>
                    <p className="mt-1.5 text-[14.5px] text-ink-soft leading-relaxed">{t.blurb}</p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <NewsletterBand/>
    </>
  );
}
