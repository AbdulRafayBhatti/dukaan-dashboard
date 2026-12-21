import { NextResponse } from "next/server";
import { sales } from "../../../lib/data";
export async function POST(request) {
  const body = await request.json();
  const sale = { id: sales.length + 1, recordedBy: "system", ...body };
  sales.push(sale);
  return NextResponse.json(sale, { status: 201 });
}
