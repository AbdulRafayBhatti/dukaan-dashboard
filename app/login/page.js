"use client";
import { useState } from "react";
export default function Login() {
  const [error, setError] = useState("");
  async function submit(e) {
    e.preventDefault();
    const password = new FormData(e.currentTarget).get("password");
    const res = await fetch("/api/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    if (res.ok) window.location.assign("/");
    else setError(res.status === 429 ? "Too many attempts. Wait a minute." : "Wrong password.");
  }
  return (
    <main><h1>Dukaan Ledger</h1>
      <form onSubmit={submit}>
        <input name="password" type="password" placeholder="Shop password" aria-label="Shop password" required />{" "}
        <button type="submit">Sign in</button>
      </form>
      <p role="alert">{error}</p>
    </main>
  );
}
