import Link from "next/link";
import { ArrowRight, Sparkles, Star, Shield, Leaf } from "lucide-react";
import { Container, SectionHead } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { NewsletterBand } from "@/components/layout/newsletter";
import * as EN from "@/lib/data";
import * as ES from "@/lib/data-es";
import { HOME_LOCALES } from "@/lib/home-locales";
import { homeLanguages, localePath } from "@/lib/i18n";

const COPY = {
  en: {
    heroBadge: "Real Brazil, curated for you",
    heroTitle: <>Brazil is more <br/>than a destination <br/>— it&apos;s a <em className="not-italic text-terra-l">feeling.</em></>,
    heroBody: <>The warmth of the people, the spontaneity, the joy, the music, the flavors, the breathtaking natural beauty, the lifestyle, the emotional connection that make Brazil truly unique. <br/><span className="font-semibold">This is Brazil, off script.</span></>,
    design: "Design your journey", exploreJourneys: "Explore our journeys",
    protected: "Financially protected", sustainable: "Sustainable stays",
    essence: "Our Essence", essenceTitle: <>The way we believe Brazil <em className="not-italic text-leaf">should be experienced.</em></>,
    essenceBody: "We go beyond the obvious to connect you with the real Brazil — crafted with care, soul, and local perspective. Every journey is built around six commitments.",
    commitments: [
      ["Feel Brazil, not just visit", "We design experiences that leave you feeling Brazil — not just photographing it."],
      ["Beyond the obvious", "We move past checklists. Every itinerary is intentionally curated to reveal a more authentic country."],
      ["Real connections", "Meaningful local encounters and memorable stories over mass tourism. Always."],
      ["Tailored for you", "Built around your interests, pace, travel style, and desired level of comfort — no templates."],
      ["Curated by locals", "Itineraries are built from local knowledge, trusted connections, and real cultural immersion."],
      ["Slow & meaningful", "We believe the best journeys are the ones that stay with you forever — not the ones that exhaust you."],
    ],
    journeysEyebrow: "Our Journeys", journeysTitle: "Three ways to experience Brazil", journeysSub: "Signature collections, thoughtfully curated to reveal different sides of the country.", discover: "Discover",
    quizBadge: "Quiz · 60 seconds", quizTitle: <>Find the Brazil that <em className="not-italic text-gold">feels like you.</em></>,
    quizBody: "A quick, intuitive quiz that turns your travel style into a curated starting point: where to go, what pace to choose, and which experiences are worth building the trip around.",
    quizSteps: ["Choose your mood", "Reveal your match", "Start planning"], takeQuiz: "Take the Travel Quiz", browse: "Browse first", yourMatch: "Your match", matchTitle: "Bahia & the Northeast", matchBody: "Culture, warm coastlines, and a slower rhythm with local soul.", matchTags: ["Beach", "Wildlife", "Culture", "Slow travel"],
    featured: "Featured Tours", featuredTitle: "Hand-picked starting points", featuredSub: "Iconic Brazil, wild nature, and a journey designed especially for women — each itinerary is fully tailor-made.", exploreDestinations: "Explore Destinations", days: "days", women: "Women’s Journey",
  },
  es: {
    heroBadge: "Brasil auténtico, diseñado para ti",
    heroTitle: <>Brasil es mucho más <br/>que un destino <br/>— es una <em className="not-italic text-terra-l">emoción.</em></>,
    heroBody: <>La calidez de su gente, la espontaneidad, la alegría, la música, los sabores, una naturaleza que corta la respiración, su forma de vivir y esa conexión emocional que hace de Brasil un lugar único. <br/><span className="font-semibold">Así es Brasil, fuera de guion.</span></>,
    design: "Diseña tu viaje", exploreJourneys: "Explora nuestros viajes",
    protected: "Protección financiera", sustainable: "Alojamientos sostenibles",
    essence: "Nuestra esencia", essenceTitle: <>Cómo creemos que <em className="not-italic text-leaf">debe vivirse Brasil.</em></>,
    essenceBody: "Vamos más allá de lo evidente para conectarte con el Brasil real, con cuidado, alma y mirada local. Cada viaje nace de seis compromisos.",
    commitments: [
      ["Siente Brasil, no solo lo visites", "Diseñamos experiencias que te permiten sentir Brasil, no limitarte a fotografiarlo."],
      ["Más allá de lo evidente", "Dejamos atrás las listas. Cada itinerario está pensado para descubrir un país más auténtico."],
      ["Conexiones reales", "Encuentros locales con sentido e historias memorables, lejos del turismo de masas."],
      ["Hecho a tu medida", "Adaptado a tus intereses, tu ritmo, tu estilo de viaje y el nivel de comodidad que buscas."],
      ["Diseñado por personas locales", "Itinerarios creados con conocimiento local, contactos de confianza e inmersión cultural real."],
      ["Sin prisas y con sentido", "Los mejores viajes son los que permanecen contigo, no los que te dejan agotado."],
    ],
    journeysEyebrow: "Nuestros viajes", journeysTitle: "Tres formas de vivir Brasil", journeysSub: "Colecciones diseñadas con mimo para revelar distintas caras del país.", discover: "Descubrir",
    quizBadge: "Test · 60 segundos", quizTitle: <>Encuentra el Brasil que <em className="not-italic text-gold">encaja contigo.</em></>,
    quizBody: "Un test rápido e intuitivo que transforma tu manera de viajar en un punto de partida: dónde ir, qué ritmo elegir y qué experiencias merecen formar parte del viaje.",
    quizSteps: ["Elige tu estilo", "Descubre tu resultado", "Empieza a planificar"], takeQuiz: "Haz el test de viaje", browse: "Explorar primero", yourMatch: "Tu resultado", matchTitle: "Bahía y el Nordeste", matchBody: "Cultura, costas cálidas y un ritmo más pausado con alma local.", matchTags: ["Playa", "Fauna", "Cultura", "Viajar sin prisas"],
    featured: "Viajes destacados", featuredTitle: "Puntos de partida seleccionados", featuredSub: "Iconos de Brasil, naturaleza salvaje y un viaje diseñado especialmente para mujeres; todos los itinerarios son completamente a medida.", exploreDestinations: "Explorar destinos", days: "días", women: "Viaje para mujeres",
  },
};

export const metadata = {
  title: { absolute: "Brazil Off Script — Tailor-Made Brazil Travel Agency, Planned by Locals" },
  description: "Brazil Off Script is a local travel agency designing private, tailor-made trips across Brazil — Rio, Bahia, the Amazon, Pantanal, Lençóis Maranhenses, Iguaçu and more. Real Brazil, curated for you.",
  alternates: { canonical: "/", languages: homeLanguages },
};

export default function HomePage({ locale = "en", Newsletter = NewsletterBand }) {
  const { IMG, CATEGORIES, TOURS, REVIEWS, DESTINATIONS, DEST_TRIP } = locale === "es" ? ES : EN;
  const copy = COPY[locale] || HOME_LOCALES[locale] || COPY.en;
  const href = path => localePath(path, locale);
  const pantanal = DESTINATIONS.find(destination => destination.slug === "pantanal");
  const featuredTours = [
    TOURS.find(tour => tour.slug === "best-of-brazil-10-days"),
    TOURS.find(tour => tour.slug === "women-who-explore"),
    pantanal && {
      ...pantanal,
      title: pantanal.name,
      days: DEST_TRIP.pantanal.days,
      regions: DEST_TRIP.pantanal.regions,
      tags: [],
    },
  ].filter(Boolean);

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[calc(100svh-69px)] sm:min-h-[calc(100svh-93px)] lg:min-h-[calc(100svh-105px)] overflow-hidden">
        <div className="absolute inset-0">
          <video
            src="/hero.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={IMG.rioSugar}
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Light base wash keeps the landscape visible away from the copy. */}
          <div className="absolute inset-0" style={{background: "linear-gradient(to bottom, rgba(10,25,15,.28), rgba(10,25,15,.08) 42%, rgba(10,25,15,.18) 72%, rgba(10,25,15,.38))"}}></div>
          {/* Left-side vignette where the text sits */}
          <div className="absolute inset-0" style={{background: "linear-gradient(105deg, rgba(10,25,15,.72), rgba(10,25,15,.56) 32%, rgba(10,25,15,.18) 54%, rgba(10,25,15,0) 76%)"}}></div>
          <div className="absolute inset-0" style={{background: "linear-gradient(to right, rgba(255,248,232,0) 48%, rgba(255,248,232,.08) 70%, rgba(255,248,232,.16))"}}></div>
        </div>
        <div className="relative flex min-h-[calc(100svh-69px)] sm:min-h-[calc(100svh-93px)] lg:min-h-[calc(100svh-105px)] items-center">
          <Container className="w-full py-7 sm:py-12 lg:py-12">
            <div className="max-w-[680px] text-cream-50" style={{textShadow: "0 2px 18px rgba(0,0,0,.45)"}}>
              <Badge variant="light" className="mb-3 sm:mb-5 !bg-cream-50/15 !text-cream-50 backdrop-blur-sm" style={{textShadow: "none"}}>
                <span className="w-1.5 h-1.5 rounded-full bg-terra"></span> {copy.heroBadge}
              </Badge>
              <h1
                className="font-serif font-medium tracking-tight text-[34px] min-[380px]:text-[37px] sm:text-[clamp(40px,5.2vw,72px)]"
                style={{lineHeight: 1.08, textShadow: "0 3px 24px rgba(0,0,0,.45), 0 1px 2px rgba(0,0,0,.35)"}}
              >
                {copy.heroTitle}
              </h1>
              <p className="mt-4 sm:mt-6 max-w-xl text-[14px] min-[380px]:text-[14.5px] sm:text-[17px] leading-[1.65] text-cream-50">
                {copy.heroBody}
              </p>
              <div className="mt-5 sm:mt-7 flex flex-col min-[420px]:flex-row min-[420px]:flex-wrap gap-2.5 sm:gap-3">
                <Button href={href("/start")} size="lg" className="w-full min-[420px]:w-auto">{copy.design} <ArrowRight size={16}/></Button>
                <Button variant="ghostLight" size="lg" href={href("/journeys")} className="w-full min-[420px]:w-auto">{copy.exploreJourneys}</Button>
              </div>
              <div className="mt-0 sm:mt-8 flex flex-wrap items-center gap-6 text-cream-50/85 text-[13px]">
                <div className="hidden sm:flex items-center gap-2"><Shield size={14}/> {copy.protected}</div>
                <div className="hidden md:flex items-center gap-2"><Leaf size={14}/> {copy.sustainable}</div>
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* Trust strip — hidden for now, keep for future social-proof section
      <section className="bg-paper border-b border-line">
        <Container className="py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            {k:"12+", v:"years curating Brazil"},
            {k:"320+", v:"trips designed"},
            {k:"4.96 ★", v:"avg guest rating"},
            {k:"48h", v:"reply guarantee"},
          ].map((s,i)=>(
            <div key={i} className={`${i<3?"md:border-r border-line":""} py-2`}>
              <div className="font-serif text-[34px] leading-none text-leaf-d">{s.k}</div>
              <div className="text-[12px] tracking-[.14em] uppercase text-muted mt-1.5">{s.v}</div>
            </div>
          ))}
        </Container>
      </section>
      */}

      {/* Method */}
      <section id="about" className="py-14 sm:py-20 md:py-24">
        <Container>
          <div className="grid md:grid-cols-12 gap-5 sm:gap-8 items-end mb-8 sm:mb-12">
            <div className="md:col-span-7">
              <div className="text-[10px] sm:text-[11px] tracking-[.22em] uppercase font-semibold text-terra mb-3 sm:mb-4">{copy.essence}</div>
              <h2 className="font-serif text-[30px] sm:text-[clamp(34px,4.6vw,58px)] leading-[1.1] sm:leading-[1.05] tracking-tight text-ink text-balance">
                {copy.essenceTitle}
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="text-[15px] sm:text-[17px] leading-relaxed text-ink-soft max-w-xl">
                {copy.essenceBody}
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {copy.commitments.map(([t, d], index) => ({ n: String(index + 1).padStart(2, "0"), t, d, c: ["terra", "leaf", "gold", "azul", "terra", "leaf"][index] })).map((it)=>(
              <div key={it.n} className="bg-paper border border-line rounded-2xl p-5 sm:p-7 flex gap-4 sm:gap-5 transition hover:shadow-[0_18px_42px_-22px_rgba(25,40,30,.28)] hover:-translate-y-0.5">
                <div className={`font-serif text-[36px] sm:text-[44px] leading-none ${it.c==="terra"?"text-terra":it.c==="leaf"?"text-leaf":it.c==="gold"?"text-[#b88a3f]":"text-azul"}`}>{it.n}</div>
                <div>
                  <div className="font-semibold text-ink text-[16.5px]">{it.t}</div>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-soft">{it.d}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Three collections */}
      <section id="journeys" className="bg-paper py-14 sm:py-20">
        <Container>
          <SectionHead eyebrow={copy.journeysEyebrow} title={copy.journeysTitle} sub={copy.journeysSub} center/>
          <div className="grid md:grid-cols-3 gap-5 mt-7 sm:mt-10">
            {CATEGORIES.map((c, i) => {
              const heroImg = i === 0 ? IMG.rioSugar : i === 1 ? "/the-explorer.jpg" : "/paradise-found.jpg";
              const tint = c.color === "terra" ? "224,122,78" : c.color === "leaf" ? "31,74,47" : "45,90,138";
              return (
                <Link key={c.slug} href={href(`/journeys/${c.slug}`)} className="group relative rounded-2xl overflow-hidden block aspect-[4/3] md:aspect-[3/4]">
                  <img src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-[1.06]"/>
                  {/* Soft brand-color tint, stronger near the bottom but never hiding the image */}
                  <div className="absolute inset-0" style={{background: `linear-gradient(to top, rgba(${tint},.5) 0%, rgba(${tint},.22) 55%, rgba(${tint},.08) 100%)`}}></div>
                  {/* Dark scrim concentrated at the bottom for text legibility */}
                  <div className="absolute inset-0" style={{background: "linear-gradient(to top, rgba(0,0,0,.7) 0%, rgba(0,0,0,.42) 28%, rgba(0,0,0,.08) 55%, transparent 75%)"}}></div>
                  <div className="absolute inset-0 p-5 sm:p-7 flex flex-col justify-end text-cream-50" style={{textShadow: "0 2px 14px rgba(0,0,0,.7), 0 1px 2px rgba(0,0,0,.55)"}}>
                    <div className="font-serif text-[27px] sm:text-[32px] leading-tight">{copy.categories?.[i][0] || c.name}</div>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-cream-50 max-w-xs">{copy.categories?.[i][1] || c.tagline}</p>
                    <div className="mt-5 inline-flex items-center gap-2 text-[13.5px] font-semibold">{copy.discover} <ArrowRight size={16} className="transition group-hover:translate-x-1"/></div>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Quiz CTA */}
      <section id="quiz" className="relative scroll-mt-16 bg-leaf-d text-cream-50 overflow-hidden">
        <div className="absolute inset-0 opacity-[.08]" style={{backgroundImage: "radial-gradient(circle at 1px 1px, #f8f1df 1px, transparent 0)", backgroundSize: "26px 26px"}}></div>
        <div className="absolute inset-x-0 top-0 h-px bg-cream-50/15"></div>
        <Container className="relative">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center py-14 sm:py-16 md:py-20">
            <div className="lg:col-span-5">
              <Badge variant="light" className="!bg-cream-50/15 !text-cream-50 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-gold"></span> {copy.quizBadge}
              </Badge>
              <h2 className="font-serif text-[32px] sm:text-[clamp(38px,5vw,66px)] leading-[1.1] sm:leading-[1.05] mt-4 sm:mt-6 text-balance">
                {copy.quizTitle}
              </h2>
              <p className="mt-4 sm:mt-6 text-cream-50/84 text-[15px] sm:text-[17px] md:text-[18px] leading-relaxed max-w-xl">
                {copy.quizBody}
              </p>

              <div className="mt-6 sm:mt-7 grid grid-cols-3 gap-2 sm:gap-3 max-w-xl">
                {copy.quizSteps.map((t, index) => [String(index + 1).padStart(2, "0"), t]).map(([n, t]) => (
                  <div key={n} className="border border-cream-50/15 bg-cream-50/[.06] rounded-xl px-3 sm:px-4 py-2.5 sm:py-3">
                    <div className="font-serif text-[22px] sm:text-[26px] leading-none text-gold">{n}</div>
                    <div className="mt-1 text-[11px] sm:text-[12.5px] leading-snug text-cream-50/82">{t}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 sm:mt-8 flex flex-col min-[420px]:flex-row min-[420px]:flex-wrap gap-2.5 sm:gap-3">
                <Button href={href("/quiz-discovery")} size="lg" className="w-full min-[420px]:w-auto">{copy.takeQuiz} <Sparkles size={16}/></Button>
                <Button href={href("/tours")} variant="ghostLight" size="lg" className="w-full min-[420px]:w-auto">{copy.browse}</Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative isolate">
                <div className="grid grid-cols-2 grid-flow-dense auto-rows-[118px] gap-3 sm:grid-cols-4 md:auto-rows-[136px] md:gap-4">
                  {[
                    { src:"/iguazu.jpg", label:"Iguaçu Falls", alt:"Iguaçu Falls", cls:"col-span-2 row-span-2 sm:col-start-1 sm:row-start-1" },
                    { src:"/bahia-day-6-trancoso.jpg", label:"Bahia coast", alt:"Bahia beach", cls:"sm:col-start-3 sm:row-start-1" },
                    { src:"/the-explorer.jpg", label:"Amazon", alt:"Amazon river landscape", cls:"row-span-2 sm:col-start-4 sm:row-start-1" },
                    { src:"/noronha.jpg", label:"Noronha", alt:"Fernando de Noronha", cls:"sm:col-start-3 sm:row-start-2" },
                    { src:"/rio-ipanema-sunset.jpg", label:"Rio de Janeiro", alt:"Rio de Janeiro coastline at sunset", cls:"sm:col-start-1 sm:row-start-3" },
                    { src:"/bonito-river.jpg", label:"Bonito", alt:"Bonito crystal river", cls:"sm:col-start-2 sm:row-start-3" },
                    { src:"https://upload.wikimedia.org/wikipedia/commons/8/8a/Fervedouro_Parque_Jalap%C3%A3o_02.jpg", label:"Jalapão", alt:"Jalapão fervedouro spring", cls:"sm:col-start-3 sm:row-start-3" },
                    { src:"/pantanal.jpg", label:"Pantanal", alt:"Pantanal landscape", cls:"sm:col-start-4 sm:row-start-3" },
                    { src:"https://upload.wikimedia.org/wikipedia/commons/7/75/Dunas_e_lagoas_dos_Len%C3%A7ois_Maranhenses_%28cropped%29.jpg", label:"Lençóis Maranhenses", alt:"Lençóis Maranhenses dunes and lagoons", cls:"col-span-2 sm:col-start-1 sm:row-start-4" },
                  ].map((img, index) => (
                    <div key={img.src} className={`group relative overflow-hidden rounded-2xl shadow-[0_22px_50px_-32px_rgba(0,0,0,.75)] ${img.cls}`}>
                      <img src={img.src} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.05]" alt={copy.places ? "" : img.alt}/>
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/82 via-ink/20 to-transparent"></div>
                      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/78 to-transparent"></div>
                      <div className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-full bg-ink/92 px-3 py-1.5 text-[11.5px] font-bold leading-none text-cream-50 shadow-[0_14px_28px_-14px_rgba(0,0,0,.95)] ring-1 ring-cream-50/25 backdrop-blur-md [text-shadow:0_1px_2px_rgba(0,0,0,.85)]">
                        {copy.places?.[index] || img.label}
                      </div>
                    </div>
                  ))}

                  <div className="col-span-2 flex flex-col justify-center rounded-2xl border border-cream-50/30 p-5 text-ink shadow-[0_22px_50px_-32px_rgba(0,0,0,.75)] sm:col-start-3 sm:row-start-4" style={{background: "rgba(248,241,223,.97)"}}>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[10px] tracking-[.18em] uppercase font-bold text-terra">{copy.yourMatch}</span>
                      <Star size={15} className="text-gold fill-gold"/>
                    </div>
                    <div className="mt-3 font-serif text-[25px] leading-none text-leaf-d md:text-[27px]">{copy.matchTitle}</div>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-ink-soft">{copy.matchBody}</p>
                  </div>
                </div>

                <div className="absolute left-4 top-4 z-20 hidden max-w-[300px] flex-wrap gap-2 md:flex">
                  {copy.matchTags.map((x) => (
                    <span key={x} className="rounded-full bg-ink/76 px-3 py-1.5 text-[12px] font-bold text-cream-50 shadow-[0_14px_30px_-22px_rgba(0,0,0,.9)] ring-1 ring-cream-50/15 backdrop-blur-sm">{x}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Featured tours */}
      <section id="tours" className="py-14 sm:py-20">
        <Container>
          <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
            <SectionHead eyebrow={copy.featured} title={copy.featuredTitle} sub={copy.featuredSub}/>
            <Button variant="ghost" href={href("/tours")}>{copy.exploreDestinations} <ArrowRight size={16}/></Button>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {featuredTours.map((t, index) => {
              const isWomensJourney = t.slug === "women-who-explore";
              return (
                <Link key={t.slug} href={href(`/tours/${t.slug}`)} className="group h-full">
                  <Card className="h-full flex flex-col">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img src={t.img} alt="" className="w-full h-full object-cover transition duration-700 group-hover:scale-[1.05]"/>
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        <Badge variant="inkSolid">{t.days} {copy.days}</Badge>
                        {isWomensJourney && <Badge variant="terraSolid">{copy.women}</Badge>}
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="text-[11.5px] tracking-[.16em] uppercase text-terra font-semibold">{copy.categories?.[CATEGORIES.findIndex(c => c.slug === t.category)]?.[0] || CATEGORIES.find(c=>c.slug===t.category).name}</div>
                      <h3 className="font-serif text-[24px] mt-1.5 text-ink leading-tight">{copy.tours?.[index][0] || t.title}</h3>
                      <p className="mt-2 text-[14.5px] text-ink-soft leading-relaxed">{copy.tours?.[index][1] || t.blurb}</p>
                      <div className="mt-auto pt-5 flex items-center justify-end">
                        <span className="inline-flex items-center gap-1.5 text-terra font-semibold text-[14px] group-hover:gap-2.5 transition-all">{copy.discover} <ArrowRight size={16}/></span>
                      </div>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>


      {/* ===== ARCHIVED FOR FUTURE USE — "What guests say" testimonials. Uncomment to restore. =====
      <section className="py-20">
        <Container>
          <SectionHead eyebrow="What guests say" title="The trips that stay with you." center/>
          <div className="grid md:grid-cols-3 gap-5 mt-10">
            {REVIEWS.map((r,i)=>(
              <div key={i} className="bg-paper border border-line rounded-2xl p-7 relative">
                <div className="absolute left-6 top-5 font-serif text-[80px] leading-[.55] text-terra/40">&ldquo;</div>
                <p className="font-serif text-[20px] leading-relaxed text-ink mt-8">{r.quote}</p>
                <div className="mt-6 flex items-center gap-3 pt-5 border-t border-line">
                  <Avatar src={r.img} size={42} alt={r.name}/>
                  <div>
                    <div className="font-semibold text-ink text-[14.5px]">{r.name}</div>
                    <div className="text-[12.5px] text-muted">{r.where}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <div className="inline-flex items-center gap-2 text-muted text-[13px]">
              <div className="flex">{[0,0,0,0,0].map((_,i)=><Star key={i} size={14} className="text-gold fill-gold"/>)}</div>
              <strong className="text-ink">4.96 / 5</strong>
              <span>from 320+ verified guests</span>
            </div>
          </div>
        </Container>
      </section>
      ===== END ARCHIVED ===== */}

      <Newsletter locale={locale}/>
    </>
  );
}
