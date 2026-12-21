import { redirect } from "next/navigation";
import { getDashboard } from "../lib/dal";
import CustomerTable from "./CustomerTable";
import Messages from "./Messages";

export default async function Home() {
  const data = await getDashboard();
  if (!data) redirect("/login");
  return (
    <main>
      <h1>Dukaan Ledger</h1>
      <h2>Stock</h2>
      <table><thead><tr><th>Product</th><th>Stock</th><th>Price (PKR)</th></tr></thead>
        <tbody>{data.products.map((p) => (<tr key={p.id}><td>{p.name}</td><td>{p.stock} {p.unit}</td><td>{p.price}</td></tr>))}</tbody></table>
      <h2>Customer dues</h2>
      <CustomerTable customers={data.customers} />
      <h2>WhatsApp messages</h2>
      <Messages messages={data.messages} />
    </main>
  );
}
