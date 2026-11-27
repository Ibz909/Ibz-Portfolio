import { isContactConfigured } from "@/lib/contact-config";
import { sendContactEmail } from "@/lib/contact-email";
import { z } from "zod";
import { contactSchema } from "@/lib/contact-schema";
import { createRateLimiter } from "@/lib/rate-limit";

/** Generous for a contact form: 5 messages per visitor every 10 minutes. */
const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

/** Comfortably above the largest valid message, in bytes. */
const MAX_BODY = 32 * 1024;

const json = (body: Record<string, unknown>, status: number) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

/** Rejects posts made from other sites' pages. */
function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isContactConfigured()) return json({ error: "unavailable" }, 503);
  if (!isSameOrigin(request)) return json({ error: "forbidden" }, 403);
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ error: "unsupported" }, 415);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY) return json({ error: "too-large" }, 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: "invalid" }, 400);
  }

  // The schema also rejects a filled honeypot field, which only bots see.
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return json(
      { error: "invalid", fields: z.flattenError(parsed.error).fieldErrors },
      400,
    );
  }

  if (!limiter.check(clientKey(request))) {
    return json({ error: "rate-limited" }, 429);
  }

  try {
    await sendContactEmail(parsed.data);
  } catch (error) {
    console.error("Contact form: sending failed", error);
    return json({ error: "send-failed" }, 502);
  }
  return json({ ok: true }, 200);
}
