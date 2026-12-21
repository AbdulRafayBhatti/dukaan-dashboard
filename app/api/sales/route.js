import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "../../../lib/dal";
import { products, sales } from "../../../lib/data";
import { allow } from "../../../lib/rateLimit";

const Sale = z.strictObject({
  productId: z.number().int().positive(),
  quantity: z.number().positive().max(1000),
});
const fail = (status, error) => NextResponse.json({ error }, { status });

export async function POST(request) {
  const origin = request.headers.get("origin"); // CSRF defence in depth
  if (origin && new URL(origin).host !== request.headers.get("host")) return fail(403, "Forbidden");
  const session = await getSession();
  if (!session) return fail(401, "Unauthorized");
  if (!allow(request, "sales", 10)) return fail(429, "Too many requests");
  const body = Sale.safeParse(await request.json().catch(() => null));
  if (!body.success) return fail(400, "Invalid sale data");
  const product = products.find((p) => p.id === body.data.productId);
  if (!product || body.data.quantity > product.stock) return fail(400, "Invalid sale data");
  const sale = { id: sales.length + 1, recordedBy: session.user, ...body.data };
  sales.push(sale);
  return NextResponse.json(sale, { status: 201 });
}
