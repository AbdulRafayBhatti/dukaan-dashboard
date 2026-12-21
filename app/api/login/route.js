import { NextResponse } from "next/server";
import { z } from "zod";
import { createToken, passwordOk, MAX_AGE } from "../../../lib/auth";
import { allow } from "../../../lib/rateLimit";

const Body = z.strictObject({ password: z.string().min(1).max(200) });
const fail = (status, error, headers) => NextResponse.json({ error }, { status, headers });

export async function POST(request) {
  if (!allow(request, "login", 5)) return fail(429, "Too many attempts", { "Retry-After": "60" });
  const body = Body.safeParse(await request.json().catch(() => null));
  if (!body.success) return fail(400, "Invalid request");
  if (!passwordOk(body.data.password)) return fail(401, "Wrong password");
  const res = NextResponse.json({ ok: true });
  res.cookies.set("session", createToken(), {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "strict", path: "/", maxAge: MAX_AGE,
  });
  return res;
}
