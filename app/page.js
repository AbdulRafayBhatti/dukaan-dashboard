import { products, customers, messages } from "../lib/data";
import CustomerTable from "./CustomerTable";
import Messages from "./Messages";
import SyncButton from "./SyncButton";

export default function Home() {
  return (
    <main>
      <h1>Dukaan Ledger</h1>
      <h2>Stock</h2>
      <table><thead><tr><th>Product</th><th>Stock</th><th>Price (PKR)</th></tr></thead>
        <tbody>{products.map((p) => (<tr key={p.id}><td>{p.name}</td><td>{p.stock} {p.unit}</td><td>{p.price}</td></tr>))}</tbody></table>
      <h2>Customer dues</h2>
      <CustomerTable customers={customers} />
      <h2>WhatsApp messages</h2>
      <Messages messages={messages} />
      <SyncButton />
    </main>
  );
}
