import { useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5001";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    setSending(true);
    setStatus("");
    try {
      const res = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      setStatus("Message sent!");
      form.reset();
    } catch {
      setStatus("Something went wrong. Please try again later.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact">
      <h2>Contact</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" required />
        <input name="email" type="email" placeholder="Email" required />
        <input name="subject" placeholder="Subject" required />
        <textarea name="message" placeholder="Message" maxLength="2000" required />
        <input name="website" className="hidden-field" tabIndex="-1" autoComplete="off" />
        <button disabled={sending}>{sending ? "Sending..." : "Send"}</button>
      </form>
      <p role="status">{status}</p>
    </section>
  );
}
