import { deliverMessage } from "@/features/contact/delivery";
import { checkRateLimit } from "@/features/contact/rate-limit";
import { validateContact } from "@/features/contact/schema";

const MAX_BODY_CHARS = 10_000;

const deliveryFailures = { unconfigured: 503, timeout: 504, failed: 502 } as const;

const fail = (status: number, error: string, extra?: object, headers?: HeadersInit) =>
  Response.json({ error, ...extra }, { status, headers });

function parseObject(raw: string): Record<string, unknown> | null {
  try {
    const value: unknown = JSON.parse(raw);
    return value && typeof value === "object" && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

// Other methods get 405 from Next.js automatically.
export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return fail(415, "unsupported_media_type");
  }

  const client = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const retryAfter = checkRateLimit(client);
  if (retryAfter > 0) {
    return fail(429, "rate_limited", undefined, { "Retry-After": String(retryAfter) });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARS) return fail(413, "payload_too_large");

  const body = parseObject(raw);
  if (!body) return fail(400, "invalid_json");

  // Honeypot: people never see this field, so a value means a bot.
  if (body.website) return Response.json({ status: "received" });

  const result = validateContact(body);
  if (!result.ok) return fail(422, "validation_failed", { fields: result.errors });

  const delivery = await deliverMessage(result.data);
  if (delivery !== "delivered") {
    console.error(`Contact message not delivered: ${delivery}`);
    return fail(deliveryFailures[delivery], "delivery_failed");
  }
  return Response.json({ status: "received" });
}
