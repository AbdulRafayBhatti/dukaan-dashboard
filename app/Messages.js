"use client";
import { useEffect, useState } from "react";
export default function Messages({ messages }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return null;
  return messages.map((m) => (
    <div className="msg" key={m.id}>
      <b>{m.from}</b>
      <div dangerouslySetInnerHTML={{ __html: m.text }} />
    </div>
  ));
}
