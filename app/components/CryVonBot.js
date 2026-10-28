"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { FiChevronLeft, FiSettings, FiSliders, FiX } from "react-icons/fi";

const welcome = "Sat sri akaal ji — Mian g hazir aa. Website, software, app ya AI automation bare gal karni aa?";
const modes = [
  { id: "normal", label: "Normal", note: "Friendly & helpful" },
  { id: "thinking", label: "Thinking", note: "Analyzing" },
  { id: "excited", label: "Excited", note: "Let’s do this" },
  { id: "sleep", label: "Sleep", note: "Resting" },
  { id: "surprised", label: "Surprised", note: "Woah" },
];
const expressions = ["Happy", "Wink", "Excited", "Thinking", "Surprised", "Sad"];
const speeds = [
  { id: "normal", label: "Normal", note: "Balanced" },
  { id: "fast", label: "Fast", note: "More energetic" },
  { id: "chill", label: "Chill", note: "Calm & relaxed" },
];
const colors = ["blue", "gold", "violet", "teal", "pink"];
const colorClasses = {
  blue: "border-cyan-300 bg-cyan-500 text-slate-950",
  gold: "border-amber-300 bg-amber-400 text-slate-950",
  violet: "border-violet-300 bg-violet-500 text-white",
  teal: "border-teal-300 bg-teal-400 text-slate-950",
  pink: "border-pink-300 bg-pink-500 text-white",
};

function Avatar({ mode, size = "large" }) {
  const motion = mode === "thinking" ? "animate-pulse" : mode === "excited" ? "animate-bounce" : mode === "sleep" ? "opacity-70" : "";
  const dimensions = size === "small" ? "h-14 w-14" : "h-24 w-24";
  return <Image src="/mian-g/assistant-wave.png" alt="Mian g, CryVon AI companion" width={512} height={512} className={`${dimensions} object-contain ${motion}`} priority />;
}

export default function CryVonBot() {
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState("chat");
  const [messages, setMessages] = useState([{ role: "model", text: welcome }]);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [autoMode, setAutoMode] = useState(true);
  const [mode, setMode] = useState("normal");
  const [expression, setExpression] = useState("Happy");
  const [speed, setSpeed] = useState("normal");
  const [color, setColor] = useState("blue");
  const [lead, setLead] = useState({ name: "", email: "", whatsapp: "" });
  const [leadStatus, setLeadStatus] = useState("");
  const history = useMemo(() => messages.slice(-8), [messages]);
  const activeMode = modes.find((item) => item.id === mode) || modes[0];

  function chooseMode(nextMode) {
    setAutoMode(false);
    setMode(nextMode);
  }

  async function sendMessage(event) {
    event.preventDefault();
    const text = message.trim();
    if (!text || sending) return;
    setMessage("");
    setMessages((items) => [...items, { role: "user", text }]);
    setSending(true);
    if (autoMode) setMode("thinking");
    try {
      const response = await fetch("/api/cryvon-bot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history }),
      });
      const data = await response.json();
      setMessages((items) => [...items, { role: "model", text: data.reply || "Mian g nu thori technical mushkil aa gayi. WhatsApp te gal kar layie?" }]);
      if (autoMode) setMode(response.ok ? "excited" : "surprised");
    } catch {
      setMessages((items) => [...items, { role: "model", text: "Connection naal thori shararat ho gayi. WhatsApp te message karo: +92 304 4993095." }]);
      if (autoMode) setMode("surprised");
    } finally {
      setSending(false);
      if (autoMode) window.setTimeout(() => setMode("normal"), 1600);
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
        <section aria-label="Chat with Mian g" className="mb-3 flex h-[min(680px,78vh)] w-[min(390px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-[1.6rem] border border-blue-400/40 bg-[#020b20] shadow-2xl shadow-blue-950/80">
          <header className="flex items-center justify-between border-b border-blue-400/20 bg-[#061737] px-4 py-3 text-white">
            <div className="flex items-center gap-2"><Avatar mode={mode} size="small" /><div><p className="font-semibold">Mian g <span className="text-cyan-300">· CryVon AI</span></p><p className="text-xs text-blue-100">{sending ? "Thinking about your request" : `${activeMode.label} · ${expression}`}</p></div></div>
            <div className="flex items-center gap-1"><button type="button" onClick={() => setPanel(panel === "settings" ? "chat" : "settings")} aria-label="Assistant settings" className="rounded-full p-2 text-blue-100 hover:bg-white/10"><FiSettings /></button><button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-full p-2 text-xl hover:bg-white/10"><FiX /></button></div>
          </header>

          {panel === "settings" ? (
            <div className="flex-1 overflow-y-auto p-4 text-slate-100">
              <button type="button" onClick={() => setPanel("chat")} className="mb-4 flex items-center gap-1 text-sm text-cyan-300"><FiChevronLeft /> Back to chat</button>
              <div className="mb-5 flex items-center justify-between rounded-xl border border-blue-400/25 bg-slate-900/70 p-3"><div><p className="font-semibold">Auto mode</p><p className="text-xs text-slate-400">Mian g reacts to the chat.</p></div><button type="button" onClick={() => setAutoMode(!autoMode)} aria-pressed={autoMode} className={`h-7 w-12 rounded-full border p-1 transition ${autoMode ? colorClasses[color] : "border-slate-600 bg-slate-800"}`}><span className={`block h-5 w-5 rounded-full bg-white transition ${autoMode ? "translate-x-5" : "translate-x-0"}`} /></button></div>
              <p className="mb-2 text-sm font-semibold">Different modes, same friend</p><div className="grid grid-cols-2 gap-2">{modes.map((item) => <button type="button" key={item.id} onClick={() => chooseMode(item.id)} className={`rounded-xl border p-3 text-left ${mode === item.id ? "border-cyan-300 bg-cyan-400/10" : "border-slate-700 bg-slate-900/50"}`}><div className="flex items-center gap-2"><Avatar mode={item.id} size="small" /><span><b className="block text-sm">{item.label}</b><small className="text-slate-400">{item.note}</small></span></div></button>)}</div>
              <p className="mb-2 mt-5 text-sm font-semibold">Expression & reaction</p><div className="flex flex-wrap gap-2">{expressions.map((item) => <button type="button" key={item} onClick={() => setExpression(item)} className={`rounded-full border px-3 py-1.5 text-xs ${expression === item ? "border-cyan-300 bg-cyan-400/10 text-cyan-200" : "border-slate-700 text-slate-300"}`}>{item}</button>)}</div>
              <p className="mb-2 mt-5 text-sm font-semibold">Interaction speed</p><div className="grid grid-cols-3 gap-2">{speeds.map((item) => <button type="button" key={item.id} onClick={() => setSpeed(item.id)} className={`rounded-xl border p-2 text-center ${speed === item.id ? "border-cyan-300 bg-cyan-400/10" : "border-slate-700"}`}><b className="block text-xs">{item.label}</b><small className="text-[10px] text-slate-400">{item.note}</small></button>)}</div>
              <p className="mb-2 mt-5 text-sm font-semibold">Companion color</p><div className="flex gap-3">{colors.map((item) => <button key={item} type="button" onClick={() => setColor(item)} aria-label={`${item} companion color`} className={`h-7 w-7 rounded-full border-2 ${colorClasses[item]} ${color === item ? "ring-2 ring-white ring-offset-2 ring-offset-[#020b20]" : "opacity-70"}`} />)}</div>
            </div>
          ) : (
            <><div className="flex-1 space-y-3 overflow-y-auto bg-[#020b20] p-4" aria-live="polite">{messages.map((item, index) => <p key={`${item.role}-${index}`} className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm leading-6 ${item.role === "user" ? `${colorClasses[color]} ml-auto` : "border border-slate-700 bg-slate-900 text-slate-100"}`}>{item.text}</p>)}{sending && <p className="flex w-fit items-center gap-2 rounded-2xl border border-cyan-400/20 bg-slate-900 px-3 py-2 text-sm text-slate-300"><Avatar mode="thinking" size="small" />Mian g soch reha ae…</p>}</div>
            <div className="border-t border-slate-700 bg-[#061737] p-3"><button type="button" onClick={() => setPanel("lead")} className="mb-2 w-full rounded-xl border border-cyan-300/60 px-3 py-2 text-sm text-cyan-100 hover:bg-cyan-400/10">Send project brief</button><form onSubmit={sendMessage} className="flex gap-2"><input value={message} onChange={(event) => setMessage(event.target.value)} maxLength={1200} placeholder="Type your message…" className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-cyan-300" /><button disabled={sending} className={`rounded-xl px-3 py-2 text-sm font-semibold disabled:opacity-60 ${colorClasses[color]}`}>Send</button></form></div></>
          )}
          {panel === "lead" && <form onSubmit={sendLead} className="absolute inset-x-0 bottom-0 space-y-2 border-t border-cyan-400/25 bg-[#061737] p-4"><button type="button" onClick={() => setPanel("chat")} aria-label="Back to chat" className="float-right text-slate-300"><FiX /></button><p className="text-sm font-semibold text-white">Send your project brief</p><p className="text-xs text-slate-300">Passwords ya payment details na bhejein.</p><input required minLength={2} placeholder="Your name" value={lead.name} onChange={(event) => setLead({ ...lead, name: event.target.value })} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white" /><input type="email" placeholder="Email (or WhatsApp)" value={lead.email} onChange={(event) => setLead({ ...lead, email: event.target.value })} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white" /><input placeholder="WhatsApp (or email)" value={lead.whatsapp} onChange={(event) => setLead({ ...lead, whatsapp: event.target.value })} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white" /><button className={`w-full rounded-lg px-3 py-2 text-sm font-semibold ${colorClasses[color]}`}>Send project brief</button>{leadStatus && <p className="text-xs text-slate-300">{leadStatus}</p>}</form>}
        </section>
      )}
      <button type="button" onClick={() => { setOpen(!open); setPanel("chat"); }} aria-expanded={open} className="group flex items-center gap-2 rounded-full border border-cyan-300/60 bg-[#061737] py-1.5 pl-2 pr-4 text-sm font-semibold text-white shadow-xl shadow-blue-950/80 hover:border-cyan-200"><Avatar mode={mode} size="small" /><span>{open ? "Close Mian g" : "Chat with Mian g"}</span><FiSliders className="text-cyan-300" /></button>
    </div>
  );
}
