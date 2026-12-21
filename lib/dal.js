// Data access layer: every read checks the session and returns only the fields the UI needs.
import "server-only";
import { cookies } from "next/headers";
import { readSession } from "./auth";
import { products, customers, messages } from "./data";

export async function getSession() {
  return readSession((await cookies()).get("session")?.value);
}
export const toCustomerDTO = ({ id, name, due }) => ({ id, name, due });

export async function getDashboard() {
  if (!(await getSession())) return null;
  return {
    products: products.map(({ id, name, unit, stock, price }) => ({ id, name, unit, stock, price })),
    customers: customers.map(toCustomerDTO),
    messages,
  };
}
