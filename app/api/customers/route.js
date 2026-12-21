import { NextResponse } from "next/server";
import { customers } from "../../../lib/data";
export async function GET() {
  return NextResponse.json(customers); // relies on middleware for access control
}
