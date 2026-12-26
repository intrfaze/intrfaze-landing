import type { ContactMessage } from "./schema";

export type DeliveryResult = "delivered" | "unconfigured" | "timeout" | "failed";

const TIMEOUT_MS = 8000;

/** Forwards a message to CONTACT_WEBHOOK_URL (CRM, Zapier, Slack, mailer…). */
export async function deliverMessage(message: ContactMessage): Promise<DeliveryResult> {
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return "unconfigured";

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(message),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return response.ok ? "delivered" : "failed";
  } catch (error) {
    return error instanceof DOMException && error.name === "TimeoutError" ? "timeout" : "failed";
  }
}
