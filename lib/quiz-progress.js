import { localeOf } from "@/lib/tracking-locale";

const QUIZZES = new Set(["journey", "discovery"]);
const EVENTS = new Set(["view", "answer", "done"]);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function normalizeQuizProgress(body = {}) {
  const { attempt, quiz, event, step, locale } = body;
  if (typeof attempt !== "string" || !UUID.test(attempt)) return null;
  if (!QUIZZES.has(quiz) || !EVENTS.has(event)) return null;
  if (!Number.isInteger(step) || step < 1 || step > 30) return null;
  return { attempt, quiz, event, step, locale: localeOf(locale) };
}

export async function saveQuizProgress(progress) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return { ok: false };

  // The same step is sent again when the visitor goes back; keep only the first.
  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/quiz_progress?on_conflict=attempt,event,step`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal,resolution=ignore-duplicates",
    },
    body: JSON.stringify(progress),
  });
  if (!res.ok) throw new Error(`Supabase answered ${res.status}`);
  return { ok: true };
}
