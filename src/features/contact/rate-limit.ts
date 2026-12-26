const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_KEYS = 5000;

const hits = new Map<string, number[]>();

/**
 * Seconds to wait, or 0 when allowed. State is per server instance; use a
 * shared store (e.g. Redis) if the app runs on more than one.
 */
export function checkRateLimit(key: string, now = Date.now()): number {
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    return Math.ceil((recent[0] + WINDOW_MS - now) / 1000);
  }
  if (hits.size >= MAX_KEYS) hits.clear();
  hits.set(key, [...recent, now]);
  return 0;
}
