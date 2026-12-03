"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import * as EN from "@/lib/data";
import * as ES from "@/lib/data-es";
import { localePath } from "@/lib/i18n";

function cn(...classes) { return classes.filter(Boolean).join(" "); }

function catBadgeVariant(color) {
  if (color === "terra") return "terraSolid";
  if (color === "leaf")  return "leafSolid";
  return "azulSolid";
}

export default function JourneysList({ initialCategory, locale = "en" }) {
  const { CATEGORIES, DESTINATIONS, DEST_TRIP } = locale === "es" ? ES : EN;
  const es = locale === "es";
  const href = path => localePath(path, locale);
  const [tab, setTab] = useState(
    initialCategory && CATEGORIES.find(c => c.slug === initialCategory) ? initialCategory : "all"
  );
  const list = useMemo(
    () => tab === "all" ? DESTINATIONS : DESTINATIONS.filter(d => d.category === tab),
    [tab]
  );

  return (
    <>
      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0">
          <img fetchPriority="high" decoding="async" src="/start-beach.jpg" className="w-full h-full object-cover" alt="Aerial view of a beach in northeastern Brazil"/>
          <div className="absolute inset-0 bg-leaf-d/55"/>
        </div>
        <Container className="relative py-12 sm:py-16 md:py-20 text-cream-50">
          <div className="text-[11px] tracking-[.22em] uppercase opacity-85 mb-3">{es ? "Nuestros viajes" : "Our Journeys"}</div>
          <h1 className="font-serif font-medium text-[30px] sm:text-[clamp(32px,4vw,54px)] leading-[1.1] sm:leading-[1.06] tracking-tight max-w-4xl">
            {es ? "Brasil: muchos mundos en un solo país." : "Brazil — many worlds in one country."}
          </h1>
          <p className="mt-4 sm:mt-5 max-w-2xl text-cream-50/90 text-[15px] sm:text-[16px] leading-relaxed">
            {es ? "Desde paisajes emblemáticos hasta pueblos costeros escondidos, ciudades llenas de vida, naturaleza salvaje y escapadas culturales. Te ayudamos a diseñar un viaje personal, auténtico e inolvidable." : "From iconic landscapes to hidden coastal towns, vibrant cities, wild nature, and cultural escapes. We help you design a journey that feels personal, authentic, and unforgettable."}
          </p>
        </Container>
      </section>

      {/* Grid */}
      <section className="py-10 sm:py-12 md:py-20">
        <Container>
          {/* Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8">
            <div className="flex w-full sm:w-auto p-1 rounded-2xl sm:rounded-full bg-paper border border-line overflow-x-auto sm:flex-wrap">
              {[{ value: "all", label: es ? "Todos los viajes" : "All journeys" }, ...CATEGORIES.map(c => ({ value: c.slug, label: c.name }))].map(t => (
                <button
                  key={t.value}
                  onClick={() => setTab(t.value)}
                  className={cn(
                    "shrink-0 px-3.5 sm:px-4 py-2 rounded-full text-[13px] sm:text-sm font-semibold transition",
                    tab === t.value ? "bg-leaf text-cream-50" : "text-ink-soft hover:text-leaf-d"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="text-[12px] sm:text-[13px] text-muted">{list.length} {es ? "destinos" : "destinations"}</div>
          </div>

          {/* Collection description banner */}
          {tab === "all" ? (
            <div className="mb-6 sm:mb-8 rounded-2xl bg-leaf/[.06] border border-leaf/20 p-5 sm:p-7 md:p-9">
              <div className="text-[11px] tracking-[.22em] uppercase font-semibold text-leaf-d mb-2">{es ? "Colección" : "Collection"}</div>
              <h2 className="font-serif text-[clamp(28px,3.4vw,40px)] leading-tight text-ink">{es ? "Todos los viajes" : "All Journeys"}</h2>
              <p className="mt-4 text-ink-soft max-w-3xl text-[16px] leading-relaxed">
                {es ? <>No existe una única forma de vivir Brasil.<br className="hidden md:block"/>Explora nuestras colecciones y descubre distintas caras del país: destinos emblemáticos más allá de lo evidente, maravillas naturales intactas y lugares que aún conservan toda su autenticidad.</> : <>There is no single way to experience Brazil.<br className="hidden md:block"/>Explore our signature collections and discover different sides of the country — iconic destinations beyond the obvious, untouched natural wonders, and places that remain beautifully off the beaten path.</>}
              </p>
              <p className="mt-3 text-ink-soft max-w-3xl text-[16px] leading-relaxed font-serif italic">
                {es ? "Cada colección inspira. Cada viaje se diseña a tu medida." : "Each collection offers inspiration. Every journey is crafted around you."}
              </p>
            </div>
          ) : (() => {
            const c = CATEGORIES.find(x => x.slug === tab);
            return (
              <div className={cn(
                "mb-8 rounded-2xl p-7 md:p-9",
                c.color === "terra" ? "bg-terra/10" : c.color === "leaf" ? "bg-leaf/10" : "bg-azul/10"
              )}>
                <div className={cn(
                  "text-[11px] tracking-[.22em] uppercase font-semibold mb-2",
                  c.color === "terra" ? "text-terra-d" : c.color === "leaf" ? "text-leaf-d" : "text-azul"
                )}>
                  {es ? "Colección" : "Collection"}
                </div>
                <h2 className="font-serif text-[clamp(28px,3.4vw,40px)] leading-tight text-ink">{c.name}</h2>
                <p className="font-serif italic text-[18px] text-ink-soft mt-2">{c.tagline}</p>
                <p className="mt-3 text-ink-soft max-w-3xl leading-relaxed">{c.desc}</p>
              </div>
            );
          })()}

          {/* Destination cards */}
          <div className="grid md:grid-cols-3 gap-5">
            {list.map(d => {
              const c = CATEGORIES.find(c => c.slug === d.category);
              return (
                <Link key={d.slug} href={href(`/tours/${d.slug}`)} className="group h-full">
                  <Card className="h-full flex flex-col">
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <img
                        loading="lazy" decoding="async"
                        src={d.img}
                        alt={d.name}
                        className="w-full h-full object-cover transition duration-700 group-hover:scale-[1.05]"
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <Badge variant="inkSolid">
                          {d.slug === "bahia"
                            ? `10–15 ${es ? "días" : "days"}`
                            : `${DEST_TRIP[d.slug]?.days ?? "—"} ${es ? "días" : "days"}`}
                        </Badge>
                        <Badge variant={catBadgeVariant(c.color)}>{c.name}</Badge>
                      </div>
                    </div>
                    <div className="p-5 sm:p-6 flex flex-col flex-1">
                      <h3 className="font-serif text-[24px] text-ink leading-tight">{d.name}</h3>
                      <div className="text-[12.5px] text-muted mt-1.5">
                        {(DEST_TRIP[d.slug]?.regions || [d.region]).join(" · ")}
                      </div>
                      <p className="mt-3 text-[14.5px] text-ink-soft leading-relaxed">{d.blurb}</p>
                      <div className="mt-auto pt-5 border-t border-line flex items-center justify-end">
                        <span className="inline-flex items-center gap-1.5 text-terra font-semibold text-[14px] group-hover:gap-2.5 transition-all">
                          {es ? "Descubrir" : "Discover"} <ArrowRight size={16}/>
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-paper py-12 sm:py-16 border-t border-line">
        <Container className="text-center">
          <h2 className="font-serif text-[clamp(28px,3.4vw,42px)] leading-tight text-ink">{es ? "¿No encuentras el Brasil que imaginas?" : <>Don&apos;t see your dream Brazil?</>}</h2>
          <p className="mt-4 max-w-xl mx-auto text-ink-soft text-[17px]">
            {es ? "Cuéntanos qué tienes en mente: diseñamos viajes completamente a medida, región por región." : <>Tell us what you&apos;re imagining — we design entirely custom journeys, region by region.</>}
          </p>
          <div className="mt-7 flex justify-center gap-3 flex-wrap">
            <Button href={href("/quiz-discovery")} size="lg">{es ? "Haz el test de 60 segundos" : "Take the 60-second quiz"} <Sparkles size={16}/></Button>
            <Button variant="ghost" size="lg" href={href("/start")}>{es ? "Habla con una experta" : "Talk to an expert"}</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
