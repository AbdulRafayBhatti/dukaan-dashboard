export default function Messages({ messages }) {
  return messages.map((m) => (
    <div className="msg" key={m.id}>
      <b>{m.from}</b>
      <div>{m.text}</div> {/* React escapes this */}
    </div>
  ));
}
