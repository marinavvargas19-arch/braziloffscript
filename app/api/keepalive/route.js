// API route: GET /api/keepalive
// Called once a day by a Vercel cron job (see vercel.json) so the Supabase Free
// project that stores quiz and contact leads sees regular database activity and
// is not paused for inactivity. It only reads one id and returns no lead data.
import { pingLeadStorage } from "@/lib/leads";

export const dynamic = "force-dynamic";

export async function GET(req) {
  // If CRON_SECRET is set in Vercel, only accept calls that carry it
  // (Vercel cron sends it automatically as a Bearer token).
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ ok: false }, { status: 401 });
  }

  try {
    const result = await pingLeadStorage();
    if (!result.configured) {
      return Response.json({ ok: false, error: "Lead storage is not configured" }, { status: 503 });
    }
    if (!result.ok) {
      console.error("Supabase keep-alive failed", { status: result.status });
      return Response.json({ ok: false, status: result.status }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Supabase keep-alive error:", err);
    return Response.json({ ok: false }, { status: 500 });
  }
}
