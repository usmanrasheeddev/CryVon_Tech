"use client";

import { useMemo, useState } from "react";

const welcome = "Sat sri akaal ji — Mian g hazir aa. Website, software, app ya AI automation bare gal karni aa?";

export default function CryVonBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: "model", text: welcome }]);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [showLead, setShowLead] = useState(false);
  const [lead, setLead] = useState({ name: "", email: "", whatsapp: "" });
  const [leadStatus, setLeadStatus] = useState("");
  const history = useMemo(() => messages.slice(-8), [messages]);

  async function sendMessage(event) {
    event.preventDefault();
    const text = message.trim();
    if (!text || sending) return;
    setMessage("");
    setMessages((items) => [...items, { role: "user", text }]);
    setSending(true);
    try {
      const response = await fetch("/api/cryvon-bot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history }),
      });
      const data = await response.json();
      setMessages((items) => [...items, { role: "model", text: data.reply || "Mian g nu thori technical mushkil aa gayi. WhatsApp te gal kar layie?" }]);
    } catch {
      setMessages((items) => [...items, { role: "model", text: "Connection naal thori shararat ho gayi. WhatsApp te message karo: +92 304 4993095." }]);
    } finally {
      setSending(false);
    }
  }

  async function sendLead(event) {
    event.preventDefault();
    setLeadStatus("Sending your brief…");
    const brief = messages.filter((item) => item.role === "user").map((item) => item.text).join("\n");
    try {
      const response = await fetch("/api/cryvon-bot-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, brief }),
      });
      const data = await response.json();
      setLeadStatus(data.success ? "Project brief sent. CryVon team will contact you soon." : data.message);
    } catch {
      setLeadStatus("Could not send the brief. Please use WhatsApp: +92 304 4993095.");
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[60] font-sans">
      {open && (
        <section aria-label="Chat with Mian g" className="mb-3 flex h-[min(620px,75vh)] w-[min(360px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-violet-300/40 bg-slate-950 shadow-2xl shadow-black/50">
          <header className="flex items-center justify-between bg-gradient-to-r from-blue-600 to-violet-700 px-4 py-3 text-white">
            <div><p className="font-semibold">Mian g · CryVon Assistant</p><p className="text-xs text-blue-100">Project guide · Punjabi first</p></div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="rounded p-1 text-xl hover:bg-white/15">×</button>
          </header>
          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-950 p-3" aria-live="polite">
            {messages.map((item, index) => <p key={`${item.role}-${index}`} className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm leading-6 ${item.role === "user" ? "ml-auto bg-blue-600 text-white" : "bg-slate-800 text-slate-100"}`}>{item.text}</p>)}
            {sending && <p className="w-fit rounded-2xl bg-slate-800 px-3 py-2 text-sm text-slate-300">Mian g soch reha ae…</p>}
          </div>
          {showLead ? (
            <form onSubmit={sendLead} className="space-y-2 border-t border-slate-700 bg-slate-900 p-3">
              <p className="text-xs text-slate-300">Send project brief to CryVon. Passwords ya payment details na bhejein.</p>
              <input required minLength={2} placeholder="Your name" value={lead.name} onChange={(event) => setLead({ ...lead, name: event.target.value })} className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white" />
              <input type="email" placeholder="Email (or WhatsApp)" value={lead.email} onChange={(event) => setLead({ ...lead, email: event.target.value })} className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white" />
              <input placeholder="WhatsApp (or email)" value={lead.whatsapp} onChange={(event) => setLead({ ...lead, whatsapp: event.target.value })} className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white" />
              <button className="w-full rounded-lg bg-violet-500 px-3 py-2 text-sm font-semibold text-white hover:bg-violet-400">Send project brief</button>
              {leadStatus && <p className="text-xs text-slate-300">{leadStatus}</p>}
            </form>
          ) : <div className="border-t border-slate-700 bg-slate-900 p-3"><button type="button" onClick={() => setShowLead(true)} className="mb-2 w-full rounded-lg border border-violet-400/60 px-3 py-2 text-sm text-violet-200 hover:bg-violet-400/10">Send project brief</button><form onSubmit={sendMessage} className="flex gap-2"><input value={message} onChange={(event) => setMessage(event.target.value)} maxLength={1200} placeholder="Type your message…" className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white" /><button disabled={sending} className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white disabled:opacity-60">Send</button></form></div>}
        </section>
      )}
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/50 hover:brightness-110"><span aria-hidden="true">✦</span>{open ? "Close Mian g" : "Chat with Mian g"}</button>
    </div>
  );
}
