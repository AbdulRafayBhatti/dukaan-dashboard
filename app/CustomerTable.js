"use client";
export default function CustomerTable({ customers }) {
  return (
    <table><thead><tr><th>Customer</th><th>Due (PKR)</th></tr></thead>
      <tbody>{customers.map((c) => (<tr key={c.id}><td>{c.name}</td><td>{c.due}</td></tr>))}</tbody></table>
  );
}
