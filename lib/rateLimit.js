// Fixed window, held in this server instance's memory. Use a shared store in production.
const hits = new Map();
export function allow(request, name, limit, windowMs = 60_000) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const key = `${name}:${ip}`;
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || now > entry.reset) { hits.set(key, { count: 1, reset: now + windowMs }); return true; }
  return ++entry.count <= limit;
}
