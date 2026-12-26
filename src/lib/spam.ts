/**
 * Basic spam protection: a hidden field people never see, a minimum fill-in time and a
 * per-visitor limit. The limit is kept in memory, so each server instance counts separately.
 */
export const HONEYPOT = "website";
export const ELAPSED = "elapsedMs";
const MIN_MS = 2500;
const WINDOW_MS = 10 * 60 * 1000;

/** Elapsed time is measured in the browser. Without JavaScript it is absent and the check is skipped. */
export function isTooFast(v: unknown): boolean {
  if (typeof v !== "string" || v === "") return false;
  const t = Number(v);
  return !Number.isFinite(t) || t < MIN_MS;
}

const hits = new Map<string, number[]>();
export function isRateLimited(key: string, now = Date.now()): boolean {
  const limit = Number(process.env.FORM_RATE_LIMIT) || 5;
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= limit) return true;
  if (hits.size > 5000) hits.clear();
  hits.set(key, [...recent, now]);
  return false;
}
