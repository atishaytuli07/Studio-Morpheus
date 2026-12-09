import { EMAIL } from "@/content/site";
import { SERVICES } from "@/content/services";
import { BRIEF_LIMITS, BRIEF_STARTS, briefBody, briefSubject } from "@/lib/brief";

/* POST /api/brief: the brief from the contact page or the "Start a project"
   sheet, sent to the studio as an email through Resend (free tier).

   Environment (set in Vercel, never in the code):
     RESEND_API_KEY  required; without it the route answers 503 and the
                     form offers the mail-app fallback instead
     BRIEF_TO        optional; who receives briefs (default: the site email)
     BRIEF_FROM      optional; the sender, on a domain verified in Resend
                     (default: Resend's test sender, onboarding@resend.dev,
                     which can only deliver to the Resend account's own email)

   The visitor's email is the reply-to, so answering the brief in the inbox
   writes straight back to them. Nothing is stored. */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// a few briefs per visitor every ten minutes; per server instance, which is
// enough to blunt a script hammering the form
const WINDOW = 10 * 60 * 1000;
const PER_WINDOW = 5;
const recent = new Map();

function limited(ip) {
  const now = Date.now();
  const hits = (recent.get(ip) || []).filter((t) => now - t < WINDOW);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 1000) recent.clear();
  return hits.length > PER_WINDOW;
}

// one line, no control characters (they would break the subject header)
const line = (v, max) => String(v ?? "").replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return Response.json({ error: "bad-request" }, { status: 400 });
  }
  // valid JSON that is not an object (null, a number, a list) is not a brief
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return Response.json({ error: "bad-request" }, { status: 400 });
  }

  // the hidden field: a person never fills it in, so pretend it worked
  if (data.website) return Response.json({ ok: true });

  const brief = {
    picked: Array.isArray(data.picked)
      ? SERVICES.map((s) => s.name).filter((n) => data.picked.includes(n))
      : [],
    message: String(data.message ?? "").trim().slice(0, BRIEF_LIMITS.message),
    name: line(data.name, BRIEF_LIMITS.name),
    email: line(data.email, BRIEF_LIMITS.email),
    start: BRIEF_STARTS.includes(data.start) ? data.start : "",
  };

  if (!EMAIL_RE.test(brief.email) || !brief.message) {
    return Response.json({ error: "invalid" }, { status: 422 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return Response.json({ error: "too-many" }, { status: 429 });

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: "not-configured" }, { status: 503 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.BRIEF_FROM || "studio morpheus. <onboarding@resend.dev>",
      to: [process.env.BRIEF_TO || EMAIL],
      reply_to: brief.email,
      subject: briefSubject(brief),
      text: briefBody(brief),
    }),
  }).catch(() => null);

  if (!res?.ok) return Response.json({ error: "send-failed" }, { status: 502 });
  return Response.json({ ok: true });
}
