/**
 * A best-effort, in-memory sliding-window rate limiter.
 *
 * Limits: on serverless hosts such as Vercel each instance has its own
 * memory and instances are recycled, so this only slows down bursts that
 * hit the same instance. It is not a security boundary, and adding a paid
 * store is deliberately out of scope.
 */
export interface RateLimiter {
  /** Records a hit and returns whether it's allowed. */
  check: (key: string, now?: number) => boolean;
}

export function createRateLimiter({
  limit,
  windowMs,
  maxKeys = 1000,
}: {
  limit: number;
  windowMs: number;
  /** Caps memory use: the oldest keys are dropped past this. */
  maxKeys?: number;
}): RateLimiter {
  const hits = new Map<string, number[]>();

  return {
    check(key, now = Date.now()) {
      const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
      if (recent.length >= limit) {
        hits.set(key, recent);
        return false;
      }
      recent.push(now);
      hits.delete(key);
      hits.set(key, recent);
      if (hits.size > maxKeys) {
        const oldest = hits.keys().next().value;
        if (oldest !== undefined) hits.delete(oldest);
      }
      return true;
    },
  };
}
