import { localeOf } from "@/lib/tracking-locale";

const CHANNELS = new Set(["whatsapp", "email"]);
const BUTTONS = new Set([
  "floating", "footer", "tour", "quiz-result", "quiz", "contact", "corporate", "faq", "start", "blog", "other",
]);

// Keeps only the fields we store. No name, phone, email, IP or cookie is saved.
export function normalizeContactClick(body = {}) {
  const page = typeof body.page === "string" ? body.page : "";
  if (!CHANNELS.has(body.channel) || !/^\/[\w\-/%.]{0,199}$/.test(page)) return null;
  return {
    channel: body.channel,
    button: BUTTONS.has(body.button) ? body.button : "other",
    page,
    locale: localeOf(body.locale),
  };
}

export async function saveContactClick(click) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return { ok: false };

  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/contact_clicks`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(click),
  });
  if (!res.ok) throw new Error(`Supabase answered ${res.status}`);
  return { ok: true };
}
