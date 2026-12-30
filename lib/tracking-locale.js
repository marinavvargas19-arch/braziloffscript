const LOCALES = new Set(["en", "es", "pt", "fr", "it"]);

// The page sends <html lang>, which can carry a region ("pt-BR").
export function localeOf(lang) {
  const code = String(lang || "").slice(0, 2).toLowerCase();
  return LOCALES.has(code) ? code : "en";
}
