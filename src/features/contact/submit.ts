import type { ContactErrors } from "./schema";

export type SubmitResult =
  | { status: "sent" }
  | { status: "invalid"; errors: ContactErrors }
  | { status: "error"; message: string };

const TIMEOUT_MS = 15_000;

function messageFor(status: number) {
  if (status === 429) {
    return "You've sent several messages already. Wait a few minutes, then try again.";
  }
  if (status === 504) {
    return "Our mail service took too long to answer. Try again in a minute, or email us.";
  }
  return "Your message wasn't sent because of a problem on our side. Try again, or email us.";
}

export async function submitContact(payload: Record<string, unknown>): Promise<SubmitResult> {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (response.ok) return { status: "sent" };
    if (response.status === 422) {
      const { fields } = (await response.json()) as { fields: ContactErrors };
      return { status: "invalid", errors: fields };
    }
    return { status: "error", message: messageFor(response.status) };
  } catch {
    return {
      status: "error",
      message: "Couldn't reach the server. Check your connection, then try again.",
    };
  }
}
