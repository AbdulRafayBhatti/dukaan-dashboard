"use client";
export default function SyncButton() {
  const sync = () => fetch("/api/customers", {
    headers: { "x-api-key": process.env.NEXT_PUBLIC_ADMIN_API_KEY },
  });
  return <button onClick={sync}>Refresh records</button>;
}
