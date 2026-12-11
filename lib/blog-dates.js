// Dates shown on blog posts ("Updated …"), in each language and in Brazil's time zone.
const FORMAT_LOCALE = { en: "en-US", es: "es-ES", pt: "pt-BR", fr: "fr-FR", it: "it-IT" };

export function formatGuideDate(iso, locale = "en") {
  return new Intl.DateTimeFormat(FORMAT_LOCALE[locale] || "en-US", {
    day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo",
  }).format(new Date(iso));
}
