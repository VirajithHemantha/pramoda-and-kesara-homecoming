"use client";

import { useState } from "react";

const MAX = 500;

// Sends a wish to the couple's sheet. Wishes are never shown on the site.
export default function WishForm({ defaultName = "" }: { defaultName?: string }) {
  const [name, setName] = useState(defaultName);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sentBy, setSentBy] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const who = name.trim();
    const wish = message.trim();
    if (!who) { setError("Please write your name so we know who it's from."); return; }
    if (!wish) { setError("Please write a few words for the couple."); return; }
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: who, message: wish, invitedAs: defaultName }),
      });
      const result = await res.json().catch(() => ({ ok: false }));
      if (!result.ok) throw new Error();
      setSentBy(who);
      setMessage("");
    } catch {
      setError("Sorry, we couldn't send your wish. Please try again.");
    } finally {
      setSending(false);
    }
  }

  if (sentBy) {
    return (
      <div className="done" role="status">
        <p className="p">Thank you, {sentBy}! Your wish has been sent to the couple with love.</p>
        <button className="btn" type="button" onClick={() => setSentBy("")}>Send another wish</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="f">
        <label className="lbl" htmlFor="wName">Your name</label>
        <input className="in" id="wName" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="f">
        <label className="lbl" htmlFor="wMsg">Your wish</label>
        <textarea className="in in--area" id="wMsg" rows={4} maxLength={MAX} value={message}
          placeholder="Write a blessing or a few kind words..." onChange={(e) => setMessage(e.target.value)} />
        <span className="count" aria-hidden="true">{message.length}/{MAX}</span>
      </div>
      <button className="btn btn--wide" type="submit" disabled={sending}>{sending ? "Sending..." : "Send my wish"}</button>
      {error && <p className="err" role="alert">{error}</p>}
    </form>
  );
}
