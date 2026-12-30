"use client";
import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Check, Sparkles, Users, Mail, Phone, Video } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, inputCls } from "@/components/ui/field";
import { QuizImagePanel, QuizResultGallery } from "@/components/quiz-visuals";
import * as EN from "@/lib/data";
import * as BASE_DATA from "@/lib/data.js";
import * as ES from "@/lib/data-es";
import { localePath } from "@/lib/i18n";
import { useQuizTracking } from "@/lib/quiz-tracking";

function cn(...classes) { return classes.filter(Boolean).join(" "); }

const ENGLISH_JOURNEYS = new Map(quizResultJourneys(BASE_DATA).map(journey => [journey.slug, journey]));

const CONTACT_METHOD_LABELS = {
  email: "E-mail",
  whatsapp: "WhatsApp",
  phone: "Phone call",
  meet: "Video call",
};

const DISCOVERY_LS_KEY = "disco-quiz-v2";

const JOURNEY_GALLERY = [
  { src: "/rio-green-coast.jpg", label: "Rio and Costa Verde" },
  { src: "/bahia-praia-do-espelho.jpg", label: "Bahia beaches" },
  { src: "/bonito-river.jpg", label: "Bonito rivers" },
  { src: "/northeast-buggy.jpg", label: "Northeast dunes" },
  { src: "/amazon-aerial.jpg", label: "Amazon waterways" },
  { src: "/iguazu-falls.jpg", label: "Iguazu falls" },
];

function quizResultJourneys(data) {
  const { DESTINATIONS, DEST_TRIP, TOURS } = data;
  return [
  ...DESTINATIONS.map(destination => {
    const trip = DEST_TRIP[destination.slug] || {};
    return {
      slug: destination.slug,
      title: destination.name,
      days: trip.days || 7,
      regions: trip.regions || [destination.region],
      img: trip.heroImg || destination.img,
      tags: [destination.category, destination.region],
      blurb: destination.blurb,
    };
  }),
  TOURS.find(tour => tour.slug === "best-of-brazil-10-days"),
].filter(Boolean);
}

function optionLabels(step, value) {
  if (!step?.options) return value || "—";
  const values = Array.isArray(value) ? value : [value];
  return values
    .map(v => step.options.find(o => o.value === v)?.label || v)
    .join(", ");
}

function buildQuizSummary(answers, extra, steps) {
  return steps
    .filter(step => step.type !== "contact")
    .map(step => ({
      question: step.title,
      answer: optionLabels(step, answers[step.id]) || "—",
      note: extra[step.id] || "",
    }));
}

function buildDiscoveryProfile(saved, data) {
  const { DISCO_DESTINATIONS, DISCO_QUESTIONS } = data;
  if (!saved?.answers || !saved.done) return null;

  const totals = {};
  Object.keys(DISCO_DESTINATIONS).forEach(k => (totals[k] = 0));
  const answers = DISCO_QUESTIONS.map(q => {
    const idx = saved.answers[q.id];
    const option = q.options[idx];
    if (!option) return null;
    Object.entries(option.score || {}).forEach(([k, v]) => {
      totals[k] = (totals[k] || 0) + v;
    });
    return { question: q.title, answer: option.label };
  }).filter(Boolean);

  const ranked = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  const winnerKey = ranked[0]?.[0];
  const runnerKey = ranked[1]?.[1] > 0 ? ranked[1][0] : null;

  return {
    winnerKey,
    winner: DISCO_DESTINATIONS[winnerKey]?.name || winnerKey,
    runnerUp: runnerKey ? DISCO_DESTINATIONS[runnerKey]?.name || runnerKey : "",
    regionWords: DISCO_DESTINATIONS[winnerKey]?.regionWords || "",
    runnerRegionWords: runnerKey ? DISCO_DESTINATIONS[runnerKey]?.regionWords || "" : "",
    answers,
  };
}

export default function QuizClient({ locale = "en" }) {
  const data = locale === "es" ? ES : EN;
  const { QUIZ_STEPS, SITE } = data;
  const resultJourneys = useMemo(() => quizResultJourneys(data), [data]);
  const es = locale === "es";
  const href = path => localePath(path, locale);
  const [step, setStep]     = useState(0);
  const [answers, setAnswers] = useState({});
  const [extra, setExtra]   = useState({});
  const [done, setDone]     = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [discoveryProfile, setDiscoveryProfile] = useState(null);
  const total = QUIZ_STEPS.length;
  const s = QUIZ_STEPS[step];
  const isLast = step === total - 1;
  const answer = answers[s.id];
  const { trackDone } = useQuizTracking({
    quiz: "journey",
    step,
    answered: Array.isArray(answer) ? answer.length > 0 : Boolean(answer),
    finished: done,
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(DISCOVERY_LS_KEY);
      if (!raw) return;
      setDiscoveryProfile(buildDiscoveryProfile(JSON.parse(raw), data));
    } catch (e) {}
  }, [data]);

  const canContinue = useMemo(() => {
    if (s.type === "contact") {
      const c = answers.contact || {};
      return c.name && c.email && /\S+@\S+\.\S+/.test(c.email) && c.phone && c.contactMethod;
    }
    if (!s.required) return true;
    const v = answers[s.id];
    if (s.type === "multi") return Array.isArray(v) && v.length > 0;
    return v != null && v !== "";
  }, [s, answers]);

  function toggle(value) {
    setAnswers(a => {
      if (s.type === "multi") {
        const cur = a[s.id] || [];
        const next = cur.includes(value) ? cur.filter(x => x !== value) : [...cur, value];
        return { ...a, [s.id]: next };
      }
      return { ...a, [s.id]: value };
    });
  }

  async function submitQuiz() {
    if (!canContinue || submitting) return;
    setSubmitting(true);
    setSubmitError("");

    const contact = answers.contact || {};
    const [first = contact.name || "", ...rest] = (contact.name || "").trim().split(/\s+/);
    let leadOrigin = "quiz-direct";
    try { leadOrigin = sessionStorage.getItem("bos-lead-source") || leadOrigin; } catch {}
    const payload = {
      source: "quiz",
      leadOrigin,
      first,
      last: rest.join(" "),
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      contactMethod: CONTACT_METHOD_LABELS[contact.contactMethod] || contact.contactMethod,
      note: contact.note,
      discoveryProfile,
      quizAnswers: buildQuizSummary(answers, extra, QUIZ_STEPS),
      matchedTours: matched.map(t => ({
        title: t.title,
        regions: t.regions,
        days: t.days,
        score: t._score,
      })),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Could not send quiz request");
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || "Could not send quiz request");
      try { sessionStorage.removeItem("bos-lead-source"); } catch {}
      trackDone();
      setDone(true);
    } catch (err) {
      setSubmitError(es ? "No hemos podido enviar el formulario. Inténtalo de nuevo o contacta con soporte en hello@braziloffscript.com." : "We couldn't send your quiz yet. Please try again or contact support at hello@braziloffscript.com.");
    } finally {
      setSubmitting(false);
    }
  }

  const matched = useMemo(() => {
    const regions = answers.region || [];
    const styles  = answers.style  || [];
    const dur     = answers.duration;
    const regionWords = { rio:"rio", bahia:"bahia", pantanal:"pantanal bonito", foz:"iguaçu iguacu foz", south:"south florianópolis porto", central:"chapada jalapão", amazon:"amazon manaus", noronha:"noronha", lencois:"lençóis lencois maranhenses jericoacoara dunes" };
    const styleWords  = { culture:"culture history", food:"food wine", nature:"wildlife nature", beach:"beach island", adventure:"adventure off-road hiking", slow:"slow", city:"city", family:"family" };
    return resultJourneys.map(t => {
      let score = 0;
      const journey = es ? t : ENGLISH_JOURNEYS.get(t.slug) || t;
      const text = (journey.title + " " + journey.regions.join(" ") + " " + journey.tags.join(" ") + " " + journey.blurb).toLowerCase();
      regions.forEach(r  => { if (regionWords[r]  && regionWords[r].split(" ").some(w  => text.includes(w)))  score += 3; });
      styles.forEach(st  => { if (styleWords[st]  && styleWords[st].split(" ").some(w  => text.includes(w)))  score += 1; });
      if (discoveryProfile?.regionWords?.split(" ").some(w => w && text.includes(w.toLowerCase()))) score += 2;
      if (discoveryProfile?.runnerRegionWords?.split(" ").some(w => w && text.includes(w.toLowerCase()))) score += 1;
      if (dur === "short" && t.days <= 7)            score += 1;
      if (dur === "mid"   && t.days >= 7  && t.days <= 12) score += 1;
      if (dur === "long"  && t.days >= 12)           score += 1;
      return { ...t, _score: score };
    }).sort((a, b) => b._score - a._score).slice(0, 3);
  }, [answers, done, discoveryProfile, resultJourneys, es]);

  /* ── SUCCESS SCREEN ─────────────────────────────────────────── */
  if (done) {
    const contact = answers.contact || {};
    return (
      <div className="flex flex-col lg:flex-row min-h-screen">

        <QuizImagePanel
          locale={locale}
          image="/quiz-success.jpg"
          eyebrow={es ? "Formulario completado" : "Quiz complete"}
          title={es ? "Tu viaje empieza a tomar forma." : "Your journey is taking shape."}
          body={es ? "Hemos relacionado tus respuestas con nuestros viajes más apreciados. A partir de aquí, una experta real se ocupará de todo." : "We've matched your answers to the journeys our travelers love most - and a real expert will take it from here."}
        />

        {/* Right content panel */}
        <main className="lg:w-3/5 flex flex-col bg-cream">
          <div className="flex-1 overflow-auto">
            <div className="max-w-2xl mx-auto px-6 py-12 md:py-16">

              <div className="w-16 h-16 rounded-full bg-leaf text-cream-50 flex items-center justify-center mb-6">
                <Check size={28}/>
              </div>
              <div className="text-[11px] tracking-[.22em] uppercase font-semibold text-terra mb-3">{es ? "Tu propuesta está en camino" : "Your match is on the way"}</div>
              <h1 className="font-serif text-[clamp(30px,3.6vw,46px)] leading-[1.1] text-ink text-balance">
                {es ? `Gracias${contact.name ? `, ${contact.name.split(" ")[0]}` : ""}. Ya tenemos todo lo necesario.` : <>Thanks{contact.name ? `, ${contact.name.split(" ")[0]}` : ""} — we&apos;ve got everything we need.</>}
              </h1>
              <p className="mt-5 text-ink-soft text-[16.5px] leading-relaxed">
                {es ? `Una de nuestras expertas en destinos se pondrá en contacto contigo en un máximo de 48 horas con una propuesta personalizada${contact.email ? ` en ${contact.email}` : ""}. Sin compromiso ni llamadas comerciales.` : <>One of our destination experts will reach out within 48 hours with a personalized proposal{contact.email ? ` at ${contact.email}` : ""}. No obligation, no sales calls.</>}
              </p>

              <div className="mt-8 grid sm:grid-cols-3 gap-3">
                {(es ? [
                  { n:"01", t:"Revisamos personalmente tus respuestas" },
                  { n:"02", t:"Preparamos una propuesta a medida" },
                  { n:"03", t:"Te respondemos en un día hábil" },
                ] : [
                  { n:"01", t:"We review your answers by hand" },
                  { n:"02", t:"We craft a tailored proposal" },
                  { n:"03", t:"You hear from us within one business day" },
                ]).map(it => (
                  <div key={it.n} className="rounded-xl border border-line bg-paper p-4">
                    <div className="font-serif text-[22px] text-leaf-d">{it.n}</div>
                    <p className="mt-1.5 text-[13.5px] text-ink-soft leading-snug">{it.t}</p>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-10 border-t border-line">
                <h3 className="font-serif text-[24px] text-ink leading-tight">{es ? "Viajes que encajan con tus respuestas" : "Journeys aligned with your answers"}</h3>
                <p className="mt-2 text-[14.5px] text-ink-soft">{es ? "Una primera selección mientras esperas; tu experta puede recomendarte otras opciones." : "A preview while you wait — your expert may suggest others."}</p>
                <div className="grid sm:grid-cols-2 gap-5 mt-7">
                  {matched.map((t, i) => (
                    <Link key={t.slug} href={href(`/tours/${t.slug}`)} className="group block">
                      <Card>
                        <div className="relative overflow-hidden aspect-[4/3]">
                          <img src={t.img} className="w-full h-full object-cover transition duration-700 group-hover:scale-105" alt={t.title}/>
                          <div className="absolute top-3 left-3 flex gap-2">
                            <Badge variant="light">{t.days} {es ? "días" : "days"}</Badge>
                            {i === 0 && <Badge variant="terra">{es ? "Mejor opción" : "Best match"}</Badge>}
                          </div>
                        </div>
                        <div className="p-5">
                          <h4 className="font-serif text-[20px] text-ink leading-tight">{t.title}</h4>
                          <div className="text-[12.5px] text-muted mt-1">{t.regions.join(" · ")}</div>
                          <div className="mt-3 text-terra font-semibold text-[13.5px] inline-flex items-center gap-1.5">
                            {es ? "Ver itinerario" : "See itinerary"} <ArrowRight size={16}/>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>

              <QuizResultGallery
                title={es ? "Otros lugares que podemos incorporar" : "A few places we may weave in"}
                intro={es ? "Rincones adicionales que tu experta puede integrar en la propuesta según tu ritmo y tu ruta." : "Extra scenes your specialist may stitch into the proposal, depending on your pace and route."}
                images={es ? JOURNEY_GALLERY.map((image, index) => ({ ...image, label: ["Río y Costa Verde", "Playas de Bahía", "Ríos de Bonito", "Dunas del Nordeste", "Canales de la Amazonía", "Cataratas de Iguaçu"][index] })) : JOURNEY_GALLERY}
              />

              <div className="mt-10 flex flex-wrap gap-3">
                <Button href={href("/journeys")}>{es ? "Ver todos los viajes" : "Browse all journeys"}</Button>
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ink-soft px-5 py-3 font-semibold text-[14px] text-ink hover:bg-ink hover:text-cream-50 transition"
                >
                  {es ? "Escríbenos por WhatsApp" : "Message us on WhatsApp"}
                </a>
              </div>

            </div>
          </div>
        </main>
      </div>
    );
  }

  /* ── QUIZ STEPS ─────────────────────────────────────────────── */
  return (
    <div className="flex flex-col lg:flex-row min-h-screen">

      <QuizImagePanel
        locale={locale}
        image={s.image}
        eyebrow={s.type === "contact" ? (es ? "Planifica tu viaje" : "Plan your journey") : (es ? "Formulario rápido" : "60-second quiz")}
        title={s.type === "contact" ? (es ? "Cuéntanos cómo imaginas tu viaje." : "Tell us about your trip.") : (es ? "Descubre tu versión de Brasil." : "Discover your version of Brazil.")}
        body={s.type === "contact"
          ? (es ? "Comparte tus datos y una experta en Brasil te responderá en 48 horas con una propuesta personalizada, sin compromiso." : "Share your details and a real Brazil expert will reply within 48 hours with a personalized proposal - no obligation.")
          : (es ? "Una experta en Brasil te responderá en 48 horas con una propuesta personalizada, sin compromiso." : "A real Brazil expert will reply within 48 hours with a personalized proposal - no obligation.")
        }
      />

      {/* Right form panel */}
      <main className="lg:w-3/5 flex flex-col bg-cream">

        {/* Progress bar */}
        <div className="sticky top-0 z-10 bg-cream/95 backdrop-blur border-b border-line">
          <div className="max-w-2xl mx-auto px-6 py-5">
            <div className="flex items-center justify-between text-[12px] text-muted">
              <span>{es ? `Paso ${step + 1} de ${total}` : `Step ${step + 1} of ${total}`}</span>
              <Link href={href("/")} className="hover:text-leaf-d underline underline-offset-4">{es ? "Cancelar" : "Cancel"}</Link>
            </div>
            <div className="h-1.5 bg-line rounded-full mt-3 overflow-hidden">
              <div className="h-full bg-leaf transition-all duration-500" style={{ width: `${((step + 1) / total) * 100}%` }}/>
            </div>
          </div>
        </div>

        {/* Step content */}
        <div className="flex-1 overflow-auto">
          <div className="max-w-2xl mx-auto px-6 py-10">
            <h1 className="font-serif text-[clamp(28px,3.4vw,42px)] leading-tight text-ink">{s.title}</h1>
            {s.sub && <p className="mt-3 text-ink-soft text-[16.5px]">{s.sub}</p>}

            <div className="mt-8">
              {s.type === "contact" ? (
                <ContactStep value={answers.contact || {}} onChange={v => setAnswers(a => ({ ...a, contact: v }))} locale={locale}/>
              ) : s.options[0]?.img ? (
                /* Image grid (region picker) */
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {s.options.map(o => {
                    const selected = s.type === "multi"
                      ? (answers[s.id] || []).includes(o.value)
                      : answers[s.id] === o.value;
                    return (
                      <button
                        key={o.value}
                        onClick={() => toggle(o.value)}
                        className={cn(
                          "relative group h-full text-left rounded-xl overflow-hidden border transition flex flex-col",
                          selected ? "border-leaf ring-2 ring-leaf/30" : "border-line hover:border-leaf"
                        )}
                      >
                        <div className="aspect-square overflow-hidden bg-line">
                          <img src={o.img} alt={o.label} className="w-full h-full object-cover transition group-hover:scale-105"/>
                        </div>
                        {selected && (
                          <div className="absolute top-2 right-2 w-7 h-7 rounded-full bg-leaf text-cream-50 flex items-center justify-center shadow">
                            <Check size={16}/>
                          </div>
                        )}
                        <div className={cn(
                          "w-full min-h-[76px] flex flex-1 items-center p-3 text-[13.5px] leading-tight font-medium",
                          selected ? "bg-leaf/10 text-leaf-d" : "bg-paper text-ink-soft"
                        )}>
                          {o.label}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                /* Text/icon grid */
                <div className="grid sm:grid-cols-2 gap-3">
                  {s.options.map(o => {
                    const selected = s.type === "multi"
                      ? (answers[s.id] || []).includes(o.value)
                      : answers[s.id] === o.value;
                    return (
                      <button
                        key={o.value}
                        onClick={() => toggle(o.value)}
                        className={cn(
                          "text-left rounded-xl p-5 border transition",
                          selected ? "border-leaf bg-leaf/10" : "border-line bg-paper hover:border-leaf"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          {o.icon && <span className="text-[22px] leading-none">{o.icon}</span>}
                          <div className="font-semibold text-ink">{o.label}</div>
                          {selected && (
                            <span className="ml-auto w-6 h-6 rounded-full bg-leaf text-cream-50 flex items-center justify-center">
                              <Check size={14}/>
                            </span>
                          )}
                        </div>
                        {o.desc && <p className="mt-1.5 text-[13.5px] text-ink-soft">{o.desc}</p>}
                      </button>
                    );
                  })}
                </div>
              )}

              {s.extra && (
                <div className="mt-8">
                  <div className="font-serif text-[20px] text-ink">{s.extra.label}</div>
                  <textarea
                    value={extra[s.id] || ""}
                    onChange={e => setExtra(x => ({ ...x, [s.id]: e.target.value }))}
                    placeholder={s.extra.placeholder}
                    rows={4}
                    className="mt-3 w-full border border-line bg-white rounded-xl p-4 outline-none focus:border-leaf focus:shadow-[0_0_0_3px_rgba(31,74,47,.10)] text-[14.5px] leading-relaxed"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="border-t border-line bg-cream sticky bottom-0">
          <div className="max-w-2xl mx-auto px-6 py-4 flex gap-3">
            <button
              onClick={() => step > 0 && setStep(step - 1)}
              disabled={step === 0}
              className={cn(
                "flex-1 inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 font-semibold text-[14px] transition",
                step === 0
                  ? "opacity-40 cursor-not-allowed border-line text-muted"
                  : "border-ink-soft text-ink hover:bg-ink hover:text-cream-50"
              )}
            >
              <ArrowLeft size={16}/> {es ? "Atrás" : "Back"}
            </button>
            {isLast ? (
              <button
                onClick={submitQuiz}
                disabled={!canContinue || submitting}
                className={cn(
                  "flex-1 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-semibold text-[14px] transition",
                  canContinue && !submitting ? "bg-terra hover:bg-terra-d text-cream-50" : "bg-line text-muted cursor-not-allowed"
                )}
              >
                {submitting ? (es ? "Enviando…" : "Sending...") : (es ? "Solicitar mi propuesta personalizada" : "Request my personalized proposal")} <Sparkles size={16}/>
              </button>
            ) : (
              <button
                onClick={() => canContinue && setStep(step + 1)}
                disabled={!canContinue}
                className={cn(
                  "flex-1 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-semibold text-[14px] transition",
                  canContinue ? "bg-leaf hover:bg-leaf-d text-cream-50" : "bg-line text-muted cursor-not-allowed"
                )}
              >
                {es ? "Continuar" : "Continue"} <ArrowRight size={16}/>
              </button>
            )}
          </div>
          {submitError && (
            <div className="max-w-2xl mx-auto px-6 pb-4 -mt-1 text-[13px] text-terra-d">
              {submitError}
            </div>
          )}
        </div>

      </main>
    </div>
  );
}

/* ── CONTACT STEP ───────────────────────────────────────────────── */
function ContactStep({ value, onChange, locale = "en" }) {
  const es = locale === "es";
  function set(k, v) { onChange({ ...value, [k]: v }); }
  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] tracking-[.14em] uppercase text-muted font-bold mb-2">{es ? "Nombre" : "Your name"}</label>
          <Field icon={<Users size={16}/>}>
            <input className={inputCls} value={value.name || ""} onChange={e => set("name", e.target.value)} placeholder={es ? "Sofía García" : "Emily Johnson"}/>
          </Field>
        </div>
        <div>
          <label className="block text-[11px] tracking-[.14em] uppercase text-muted font-bold mb-2">Email</label>
          <Field icon={<Mail size={16}/>}>
            <input type="email" className={inputCls} value={value.email || ""} onChange={e => set("email", e.target.value)} placeholder="you@yourdomain.com"/>
          </Field>
        </div>
      </div>

      <div>
        <label className="block text-[11px] tracking-[.14em] uppercase text-muted font-bold mb-2">{es ? "Teléfono o WhatsApp" : "Phone or WhatsApp"} *</label>
        <Field icon={<Phone size={16}/>}>
          <input required className={inputCls} value={value.phone || ""} onChange={e => set("phone", e.target.value)} placeholder="+1 555 000 0000"/>
        </Field>
      </div>

      <div>
        <label className="block text-[11px] tracking-[.14em] uppercase text-muted font-bold mb-2">{es ? "¿Cómo prefieres que contactemos contigo?" : "How would you like us to reach out?"}</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { value: "email",    label: "E-mail",      icon: <Mail size={18}/> },
            { value: "whatsapp", label: "WhatsApp",    icon: <Phone size={18}/> },
            { value: "phone",    label: es ? "Llamada" : "Phone call", icon: <Phone size={18}/> },
            { value: "meet",     label: es ? "Videollamada" : "Video call", icon: <Video size={18}/> },
          ].map(o => {
            const selected = value.contactMethod === o.value;
            return (
              <button
                key={o.value}
                type="button"
                onClick={() => set("contactMethod", o.value)}
                className={cn(
                  "flex flex-col items-center justify-center gap-2 rounded-xl border px-3 py-4 text-center transition",
                  selected ? "border-leaf bg-leaf/10 text-leaf-d" : "border-line bg-white text-ink-soft hover:border-leaf"
                )}
              >
                <span className={selected ? "text-leaf-d" : "text-muted"}>{o.icon}</span>
                <span className="text-[13.5px] font-semibold leading-tight">{o.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="block text-[11px] tracking-[.14em] uppercase text-muted font-bold mb-2">{es ? "¿Hay algo más que debamos saber?" : "Anything else we should know?"}</label>
        <textarea
          value={value.note || ""}
          onChange={e => set("note", e.target.value)}
          rows={3}
          placeholder={es ? "Fechas especiales, celebraciones, necesidades alimentarias o de movilidad…" : "Special dates, occasions, dietary needs, mobility considerations…"}
          className="w-full border border-line bg-white rounded-xl p-4 outline-none focus:border-leaf focus:shadow-[0_0_0_3px_rgba(31,74,47,.10)] text-[14.5px] leading-relaxed"
        />
      </div>

      <div className="bg-paper border border-line rounded-xl p-4 text-[13px] text-ink-soft leading-relaxed">
        {es ? "Solo utilizaremos tus datos para enviarte una propuesta personalizada. No recibirás newsletters salvo que lo autorices y nunca cederemos tu información." : "We use your details only to send you a personalized proposal. No newsletters unless you opt in, no resale, ever."}
      </div>
    </div>
  );
}
