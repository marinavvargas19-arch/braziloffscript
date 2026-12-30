// API route: POST /api/contact-click
// Counts clicks on WhatsApp and email links (page, language and button only).
// Unlike /api/contact, it never sends an email notification.
import { normalizeContactClick, saveContactClick } from "@/lib/contact-clicks";

const BOTS = /bot|crawl|spider|slurp|headless|lighthouse|preview/i;

export async function POST(req) {
  if (BOTS.test(req.headers.get("user-agent") || "")) return new Response(null, { status: 204 });

  let click = null;
  try {
    click = normalizeContactClick(await req.json());
  } catch {}
  if (!click) return Response.json({ ok: false }, { status: 400 });

  try {
    const result = await saveContactClick(click);
    return new Response(null, { status: result.ok ? 204 : 503 });
  } catch (err) {
    console.error("Contact click save failed:", err);
    return Response.json({ ok: false }, { status: 502 });
  }
}
