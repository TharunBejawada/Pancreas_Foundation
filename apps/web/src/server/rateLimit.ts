import "server-only";

const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

// Per server instance only: it slows casual abuse and is not a substitute for AWS WAF.
export function rateLimited(request: Request, scope: string, max: number) {
  // CloudFront appends the real client address last; earlier entries are caller-controlled.
  const ip = request.headers.get("x-forwarded-for")?.split(",").pop()?.trim() ?? "unknown";
  const key = `${scope}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(key, recent);
  return recent.length > max;
}
