"use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";

const time = (date) => new Date(date).toLocaleString("en-GB", { timeZone: "Asia/Karachi", dateStyle: "medium", timeStyle: "short" });
export default function ChatAdmin() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [challenge, setChallenge] = useState("");
  const [code, setCode] = useState("");
  const [sessions, setSessions] = useState([]);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [selected, setSelected] = useState(null);
  const [turns, setTurns] = useState([]);
  const [turnOffset, setTurnOffset] = useState(0);

  async function request(action, data = {}) {
    const response = await fetch("/api/chat-admin", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, ...data }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error);
    return result;
  }
  async function loadSessions(next = 0) {
    const response = await fetch("/api/chat-admin?offset=" + next, { cache: "no-store" });
    const data = await response.json();
    if (response.status === 401) { setAuthenticated(false); return; }
    if (!response.ok) throw new Error(data.error);
    setSessions(data.sessions); setTotal(data.total); setOffset(next); setAuthenticated(true);
  }
  useEffect(() => {
    loadSessions().catch((err) => setError(err.message)).finally(() => setChecking(false));
  }, []);
  async function act(fn) {
    setBusy(true); setError("");
    try { await fn(); } catch (err) { setError(err.message || "Request failed. Please retry."); }
    finally { setBusy(false); }
  }
  async function openSession(session, next = 0) {
    const response = await fetch("/api/chat-admin?session=" + session.session_id + "&offset=" + next, { cache: "no-store" });
    const data = await response.json();
    if (response.status === 401) { setAuthenticated(false); throw new Error("Session expired. Please sign in again."); }
    if (!response.ok) throw new Error(data.error);
    setSelected(session); setTurns(data.turns); setTurnOffset(next);
  }
  if (checking) return <main className={styles.page}>Loading chat administration…</main>;
  return <main className={styles.page}>
    <header className={styles.header}><div><h1>Chat administration</h1><p>CryVon Tech · Times shown in Pakistan time</p></div>
      {authenticated && <button disabled={busy} onClick={() => act(async () => { await request("logout"); setAuthenticated(false); setSessions([]); setTurns([]); setSelected(null); })}>Sign out</button>}
    </header>
    {error && <p role="alert" className={styles.error}>{error}</p>}
    {!authenticated ? <section className={styles.login}>
      <h2>Owner access</h2><p>A one-time code goes to the owner inbox configured for this website. No new password needed.</p>
      {!challenge ? <button disabled={busy} onClick={() => act(async () => { const data = await request("request-code"); setChallenge(data.challenge); })}>{busy ? "Sending…" : "Send login code"}</button>
        : <form onSubmit={(event) => { event.preventDefault(); act(async () => { await request("verify", { challenge, code }); setCode(""); setChallenge(""); await loadSessions(); }); }}>
          <label htmlFor="admin-code">Six-digit code (expires in 10 minutes)</label>
          <input id="admin-code" value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" required pattern="[0-9]{6}" />
          <button disabled={busy}>{busy ? "Checking…" : "Sign in"}</button>
          <button type="button" disabled={busy} onClick={() => { setChallenge(""); setCode(""); }}>Request another code</button>
        </form>}
    </section> : <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.toolbar}><h2>{total} conversations</h2><button disabled={busy} onClick={() => act(async () => { await loadSessions(offset); if (selected) await openSession(selected, turnOffset); })}>Refresh</button></div>
        {sessions.length === 0 && <p>No saved conversations yet.</p>}
        {sessions.map((session) => <button disabled={busy} key={session.session_id} className={selected?.session_id === session.session_id ? styles.selected : styles.session}
          onClick={() => act(() => openSession(session))}>
          <strong>Visitor {session.session_id.slice(-8)}</strong><span>{session.preview}</span><small>{time(session.last_at)} · {session.turns} exchanges</small>
        </button>)}
        <div className={styles.pagination}><button disabled={busy || offset === 0} onClick={() => act(() => loadSessions(offset - 20))}>Previous</button>
          <span>{total ? Math.floor(offset / 20) + 1 : 0}</span><button disabled={busy || offset + 20 >= total} onClick={() => act(() => loadSessions(offset + 20))}>Next</button></div>
      </aside>
      <section className={styles.transcript}>
        {!selected ? <p>Select a conversation to read its messages.</p> : <>
          <h2>Visitor {selected.session_id.slice(-8)}</h2><p>Started {time(selected.started_at)}</p>
          {turns.map((turn) => <article key={turn.id} className={styles.turn}>
            <time>{time(turn.created_at)}</time><h3>Visitor</h3><p dir="auto">{turn.user_text}</p>
            <h3>Assistant</h3><p dir="auto">{turn.assistant_text || (turn.status === "pending" ? "Reply pending or connection interrupted." : "No reply recorded.")}</p>
            {turn.status === "error" && <small>Service fallback/error response</small>}
          </article>)}
          <div className={styles.pagination}><button disabled={busy || turnOffset === 0} onClick={() => act(() => openSession(selected, turnOffset - 100))}>Earlier</button>
            <span>Exchanges {turnOffset + 1}–{turnOffset + turns.length}</span><button disabled={busy || turns.length < 100} onClick={() => act(() => openSession(selected, turnOffset + 100))}>Later</button></div>
        </>}
      </section>
    </div>}
  </main>;
}
