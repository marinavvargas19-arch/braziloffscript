// API route: POST /api/quiz-progress
// Counts how far visitors get in the quizzes (question number only, no answers).
// It never sends an email notification.
import { normalizeQuizProgress, saveQuizProgress } from "@/lib/quiz-progress";

const BOTS = /bot|crawl|spider|slurp|headless|lighthouse|preview/i;

export async function POST(req) {
  if (BOTS.test(req.headers.get("user-agent") || "")) return new Response(null, { status: 204 });

  let progress = null;
  try {
    progress = normalizeQuizProgress(await req.json());
  } catch {}
  if (!progress) return Response.json({ ok: false }, { status: 400 });

  try {
    const result = await saveQuizProgress(progress);
    return new Response(null, { status: result.ok ? 204 : 503 });
  } catch (err) {
    console.error("Quiz progress save failed:", err);
    return Response.json({ ok: false }, { status: 502 });
  }
}
