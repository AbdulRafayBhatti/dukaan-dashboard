import { NextResponse } from "next/server";
import { getSession, toCustomerDTO } from "../../../lib/dal";
import { customers } from "../../../lib/data";

export async function GET() {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(customers.map(toCustomerDTO));
}
