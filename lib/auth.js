import "server-only";
import { createHmac, timingSafeEqual, createHash } from "node:crypto";

export const MAX_AGE = 30 * 60; // seconds

function sign(value) {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("SESSION_SECRET missing or too short");
  return createHmac("sha256", secret).update(value).digest("base64url");
}
function same(a, b) {
  const h = (s) => createHash("sha256").update(String(s)).digest();
  return timingSafeEqual(h(a), h(b));
}
export const passwordOk = (p) => Boolean(process.env.ADMIN_PASSWORD) && same(p, process.env.ADMIN_PASSWORD);

export function createToken() {
  const payload = `admin.${Math.floor(Date.now() / 1000) + MAX_AGE}`;
  return `${payload}.${sign(payload)}`;
}
export function readSession(token) {
  const [user, expires, mac] = String(token ?? "").split(".");
  if (!mac || !same(mac, sign(`${user}.${expires}`))) return null;
  if (Number(expires) < Date.now() / 1000) return null;
  return { user };
}
