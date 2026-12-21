import { NextResponse } from "next/server";
export function middleware(request) {
  if (request.cookies.get("session")) return NextResponse.next();
  if (request.nextUrl.pathname.startsWith("/api/")) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.redirect(new URL("/login", request.url));
}
export const config = { matcher: ["/", "/api/customers", "/api/sales"] };
