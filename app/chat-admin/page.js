"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiCheck, FiChevronLeft, FiChevronRight, FiEdit2, FiFolder, FiInbox, FiLayers, FiLogOut, FiMessageSquare, FiPlus, FiRefreshCw, FiShield, FiTrash2, FiX } from "react-icons/fi";
import styles from "./page.module.css";

const time = (value) => new Date(value).toLocaleString("en-GB", { timeZone: "Asia/Karachi", dateStyle: "medium", timeStyle: "short" });
const day = (value = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Karachi", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(value));
const daysAgo = (days) => new Date(new Date(day() + "T12:00:00Z").getTime() - days * 86400000).toISOString().slice(0, 10);
const defaults = { search: "", from: "", to: "", sort: "newest" };
const groupName = (value) => day(value) === day() ? "Today" : day(value) === daysAgo(1) ? "Yesterday" : new Date(value).toLocaleDateString("en-GB", { timeZone: "Asia/Karachi", day: "numeric", month: "long", year: "numeric" });

function Modal({ title, children, busy, onClose }) {
  const ref = useRef(null);
  useEffect(() => { ref.current?.showModal(); }, []);
  return <dialog ref={ref} className={styles.modal} aria-labelledby="admin-dialog-title" onCancel={(event) => { event.preventDefault(); if (!busy) onClose(); }}><div className={styles.modalHeading}><h2 id="admin-dialog-title">{title}</h2><button aria-label="Close dialog" disabled={busy} onClick={onClose}><FiX /></button></div>{children}</dialog>;
}

export default function ChatAdmin() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [challenge, setChallenge] = useState("");
  const [code, setCode] = useState("");
  const [email, setEmail] = useState("usmanrasheed.dev@gmail.com");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [setupRequired, setSetupRequired] = useState(false);
  const [recovering, setRecovering] = useState(false);
  const [sessions, setSessions] = useState([]);
  const [folders, setFolders] = useState([]);
  const [counts, setCounts] = useState({ all: 0, inbox: 0, trash: 0 });
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [selected, setSelected] = useState(null);
  const [turns, setTurns] = useState([]);
  const [turnOffset, setTurnOffset] = useState(0);
  const [listLoading, setListLoading] = useState(false);
  const [turnLoading, setTurnLoading] = useState(false);
  const [filters, setFilters] = useState({ ...defaults, folder: "all" });
  const [draft, setDraft] = useState(defaults);
  const [preset, setPreset] = useState("all");
  const [chosen, setChosen] = useState([]);
  const [folderModal, setFolderModal] = useState(null);
  const [folderName, setFolderName] = useState("");
  const [deleteIds, setDeleteIds] = useState(null);
  const [undoIds, setUndoIds] = useState([]);
  const listVersion = useRef(0);
  const turnVersion = useRef(0);
  const clearSelection = useCallback(() => { turnVersion.current += 1; setSelected(null); setTurns([]); setTurnOffset(0); setTurnLoading(false); setChosen([]); }, []);
  function signedOut() { listVersion.current += 1; clearSelection(); setListLoading(false); setAuthenticated(false); setSessions([]); setFolders([]); setFolderModal(null); setDeleteIds(null); setChallenge(""); setCode(""); setPassword(""); setConfirmation(""); setRecovering(false); setNotice(""); setUndoIds([]); }
  async function request(action, data = {}) {
    const response = await fetch("/api/chat-admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, ...data }) });
    const result = await response.json();
    if (response.status === 401 && !["password-login", "reset-password"].includes(action)) signedOut();
    if (!response.ok) throw new Error(result.error || "Could not complete this request.");
    return result;
  }
  const loadSessions = useCallback(async (next = 0) => {
    const version = ++listVersion.current;
    setListLoading(true);
    const get = async (page) => { const response = await fetch("/api/chat-admin?" + new URLSearchParams({ ...filters, offset: String(page) }), { cache: "no-store" }); return { response, data: await response.json() }; };
    try {
      let page = next;
      let { response, data } = await get(page);
      if (version !== listVersion.current) return;
      if (response.status === 401) { turnVersion.current += 1; setAuthenticated(false); setSetupRequired(Boolean(data.setupRequired)); setSessions([]); setFolders([]); setSelected(null); setTurns([]); setChosen([]); setNotice(""); setUndoIds([]); setTurnLoading(false); setFolderModal(null); setDeleteIds(null); return; }
      if (!response.ok) throw new Error(data.error || "Could not load conversations.");
      if (!data.sessions.length && data.total > 0 && page > 0) { page = Math.floor((data.total - 1) / 20) * 20; ({ response, data } = await get(page)); if (!response.ok) throw new Error(data.error); }
      if (version !== listVersion.current) return;
      setSessions(data.sessions); setFolders(data.folders); setCounts(data.counts); setTotal(data.total); setOffset(page); setAuthenticated(true);
    } finally { if (version === listVersion.current) setListLoading(false); }
  }, [filters]);
  useEffect(() => { clearSelection(); setError(""); loadSessions().catch((err) => setError(err.message)).finally(() => setChecking(false)); return () => { listVersion.current += 1; }; }, [loadSessions, clearSelection]);
  async function act(fn) { setBusy(true); setError(""); try { await fn(); } catch (err) { setError(err.message || "Request failed. Please retry."); } finally { setBusy(false); } }
  async function openSession(session, next = 0) {
    const version = ++turnVersion.current; setSelected(session); setTurnLoading(true); if (next === 0) setTurns([]);
    try {
      const response = await fetch("/api/chat-admin?session=" + session.session_id + "&offset=" + next, { cache: "no-store" }); const data = await response.json();
      if (response.status === 401) { signedOut(); throw new Error("Session expired. Please sign in again."); }
      if (!response.ok) throw new Error(data.error);
      if (version === turnVersion.current) { setTurns(data.turns); setTurnOffset(next); }
    } finally { if (version === turnVersion.current) setTurnLoading(false); }
  }
  async function updateSessions(action, ids, folderId = null) {
    const result = await request(action, { ids, folderId }); clearSelection(); setDeleteIds(null);
    if (action === "trash") { setUndoIds(ids); setNotice(`${result.updated} conversation${result.updated === 1 ? "" : "s"} moved to Trash.`); }
    else { setUndoIds([]); setNotice(action === "restore" ? "Conversations restored to their original folders." : "Conversations moved successfully."); }
    await loadSessions(offset);
  }
  function choosePreset(value) { setPreset(value); setDraft((prev) => ({ ...prev, from: value === "today" ? day() : value === "yesterday" ? daysAgo(1) : value === "7" ? daysAgo(6) : value === "30" ? daysAgo(29) : "", to: value === "yesterday" ? daysAgo(1) : value === "all" ? "" : day() })); }
  function resetFilters() { setDraft(defaults); setPreset("all"); setFilters((prev) => ({ ...defaults, folder: prev.folder })); }
  function newFolder() { setFolderName(""); setError(""); setFolderModal({ id: null }); }
  const locked = busy || listLoading;
  const allChosen = sessions.length > 0 && sessions.every((session) => chosen.includes(session.session_id));
  const activeFilters = Boolean(filters.search || filters.from || filters.to || filters.sort !== "newest");
  const folderLabel = filters.folder === "all" ? "All conversations" : filters.folder === "inbox" ? "Inbox" : filters.folder === "trash" ? "Trash" : folders.find((folder) => folder.id === filters.folder)?.name || "Folder";
  const folderOptions = <><option value="inbox">Inbox</option>{folders.map((folder) => <option key={folder.id} value={folder.id}>{folder.name}</option>)}</>;

  if (checking) return <main className={styles.loadingPage}><FiRefreshCw className={styles.spin} /><p>Loading your workspace…</p></main>;
  return <main className={styles.page}>
    <header className={styles.appbar}><Link href="/" className={styles.brand}><Image src="/cryvon-logo.svg?v=blue-yellow" alt="" width={48} height={24} /><span>CryVon <strong>Workspace</strong></span></Link><div className={styles.headerActions}><span className={styles.timezone}>Pakistan time · UTC+5</span>{authenticated && <><button disabled={locked} onClick={() => act(async () => { await loadSessions(offset); if (selected) await openSession(selected, turnOffset); })}><FiRefreshCw className={listLoading ? styles.spin : ""} /><span>Refresh</span></button><button disabled={busy} onClick={() => act(async () => { await request("logout"); signedOut(); })}><FiLogOut /><span>Sign out</span></button></>}</div></header>
    {!authenticated ? <div className={styles.loginWrap}><section className={styles.login}><div className={styles.loginIcon}><FiShield /></div><p className={styles.eyebrow}>PRIVATE WORKSPACE</p><h1>{setupRequired ? "Set your password" : recovering ? "Reset password" : "Welcome back"}</h1><p>{setupRequired ? "Verify your email once and choose your admin password." : recovering ? "A reset code will go only to usmanrasheed.dev@gmail.com." : "Sign in to manage your assistant conversations."}</p>
      {error && <p role="alert" className={styles.error}>{error}</p>}
      <label htmlFor="admin-email">Email address</label><input id="admin-email" type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} disabled={busy || Boolean(challenge)} />
      {!setupRequired && !recovering ? <form onSubmit={(event) => { event.preventDefault(); act(async () => { await request("password-login", { email, password }); setPassword(""); await loadSessions(); }); }}><label htmlFor="admin-password">Password</label><input id="admin-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required maxLength={256} /><button className={styles.primary} disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button><button type="button" className={styles.textButton} disabled={busy} onClick={() => { setRecovering(true); setPassword(""); setError(""); }}>Forgot password?</button></form>
        : !challenge ? <button className={styles.primary} disabled={busy} onClick={() => act(async () => { const data = await request("request-code", { email }); setChallenge(data.challenge); })}>{busy ? "Sending…" : setupRequired ? "Send setup code" : "Send reset code"}</button>
        : <form onSubmit={(event) => { event.preventDefault(); act(async () => { if (password !== confirmation) throw new Error("Passwords do not match."); await request("reset-password", { email, challenge, code, password }); setCode(""); setChallenge(""); setPassword(""); setConfirmation(""); setRecovering(false); setSetupRequired(false); await loadSessions(); }); }}><label htmlFor="admin-code">Six-digit code</label><input id="admin-code" value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" required pattern="[0-9]{6}" placeholder="Expires in 10 minutes" /><label htmlFor="new-password">New password</label><input id="new-password" type="password" autoComplete="new-password" required minLength={10} maxLength={256} placeholder="At least 10 characters" value={password} onChange={(event) => setPassword(event.target.value)} /><label htmlFor="confirm-password">Confirm password</label><input id="confirm-password" type="password" autoComplete="new-password" required minLength={10} maxLength={256} value={confirmation} onChange={(event) => setConfirmation(event.target.value)} /><button className={styles.primary} disabled={busy}>{busy ? "Saving…" : "Save password & sign in"}</button><button type="button" className={styles.textButton} disabled={busy} onClick={() => { setChallenge(""); setCode(""); }}>Request another code</button></form>}
      {recovering && <button type="button" className={styles.textButton} disabled={busy} onClick={() => { setRecovering(false); setChallenge(""); setCode(""); setPassword(""); setConfirmation(""); setError(""); }}>Back to sign in</button>}
    </section><p className={styles.loginFoot}>CryVon Tech · Owner access only</p></div>
      : <div className={styles.workspace}><div className={styles.titleRow}><div><p className={styles.eyebrow}>ASSISTANT INBOX</p><h1>Conversations</h1><p>Keep every conversation organized and easy to find.</p></div><span className={styles.totalBadge}>{counts.all} active conversations</span></div>
        {error && <div role="alert" className={styles.error}>{error}<button aria-label="Dismiss error" onClick={() => setError("")}><FiX /></button></div>}
        {notice && <div role="status" className={styles.notice}><span><FiCheck />{notice}</span><div>{undoIds.length > 0 && <button disabled={locked} onClick={() => act(() => updateSessions("restore", undoIds))}>Undo</button>}<button aria-label="Dismiss notification" onClick={() => { setNotice(""); setUndoIds([]); }}><FiX /></button></div></div>}
        <form className={styles.filters} onSubmit={(event) => { event.preventDefault(); setFilters((prev) => ({ ...prev, ...draft })); }}><label className={styles.search}><span>Search conversations</span><input value={draft.search} maxLength={200} onChange={(event) => setDraft({ ...draft, search: event.target.value })} placeholder="Messages or visitor ID" /></label><label><span>Date range</span><select value={preset} onChange={(event) => choosePreset(event.target.value)}><option value="all">All time</option><option value="today">Today</option><option value="yesterday">Yesterday</option><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="custom">Custom range</option></select></label><label><span>From</span><input type="date" aria-label="From date" value={draft.from} onChange={(event) => { setPreset("custom"); setDraft({ ...draft, from: event.target.value }); }} /></label><label><span>To</span><input type="date" aria-label="To date" value={draft.to} onChange={(event) => { setPreset("custom"); setDraft({ ...draft, to: event.target.value }); }} /></label><label><span>Sort</span><select value={draft.sort} onChange={(event) => setDraft({ ...draft, sort: event.target.value })}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label><button className={styles.primary} disabled={locked}>Apply filters</button>{activeFilters && <button type="button" disabled={locked} onClick={resetFilters}>Clear</button>}<p className={styles.filterHint}>Dates filter the last activity of a conversation, in Pakistan time.</p></form>
        <div className={`${styles.layout} ${selected ? styles.showTranscript : ""}`}><aside className={styles.folders} aria-label="Conversation folders"><p className={styles.sectionLabel}>WORKSPACE</p>
          {[{ id: "all", label: "All conversations", Icon: FiLayers }, { id: "inbox", label: "Inbox", Icon: FiInbox }].map(({ id, label, Icon }) => <button key={id} aria-current={filters.folder === id ? "page" : undefined} className={filters.folder === id ? styles.activeFolder : ""} disabled={busy} onClick={() => setFilters((prev) => ({ ...prev, folder: id }))}><Icon /><span>{label}</span><small>{counts[id]}</small></button>)}
          <div className={styles.folderHeading}><p className={styles.sectionLabel}>YOUR FOLDERS</p><button aria-label="Create folder" title="New folder" disabled={locked} onClick={newFolder}><FiPlus /></button></div>
          {folders.map((folder) => <div className={styles.folderRow} key={folder.id}><button aria-current={filters.folder === folder.id ? "page" : undefined} className={filters.folder === folder.id ? styles.activeFolder : ""} disabled={busy} onClick={() => setFilters((prev) => ({ ...prev, folder: folder.id }))}><FiFolder /><span>{folder.name}</span><small>{folder.count}</small></button><button className={styles.rename} aria-label={`Rename ${folder.name}`} disabled={locked} onClick={() => { setFolderName(folder.name); setError(""); setFolderModal(folder); }}><FiEdit2 /></button></div>)}
          <button className={styles.newFolder} disabled={locked} onClick={newFolder}><FiPlus /><span>New folder</span></button><div className={styles.trashFolder}><button aria-current={filters.folder === "trash" ? "page" : undefined} className={filters.folder === "trash" ? styles.activeFolder : ""} disabled={busy} onClick={() => setFilters((prev) => ({ ...prev, folder: "trash" }))}><FiTrash2 /><span>Trash</span><small>{counts.trash}</small></button><p>Deleted chats can be restored here.</p></div>
        </aside><section className={styles.listPanel} aria-label="Conversation list" aria-busy={listLoading}><div className={styles.listHeading}><div><h2>{folderLabel}</h2><p>{total} conversation{total === 1 ? "" : "s"}{activeFilters ? " matching filters" : ""}</p></div><label className={styles.selectAll}><input type="checkbox" aria-label="Select all conversations on this page" disabled={locked || !sessions.length} checked={allChosen} onChange={() => setChosen(allChosen ? [] : sessions.map((session) => session.session_id))} />Select page</label></div>
          {chosen.length > 0 && <div className={styles.bulk}><strong>{chosen.length} selected</strong>{filters.folder === "trash" ? <button disabled={locked} onClick={() => act(() => updateSessions("restore", chosen))}>Restore</button> : <><select aria-label="Move selected conversations" value="" disabled={locked} onChange={(event) => act(() => updateSessions("move", chosen, event.target.value === "inbox" ? null : event.target.value))}><option value="" disabled>Move to…</option>{folderOptions}</select><button className={styles.danger} disabled={locked} onClick={() => setDeleteIds(chosen)}><FiTrash2 />Delete</button></>}</div>}
          <div className={styles.sessionList}>{listLoading && <p className={styles.loadingInline}>Loading conversations…</p>}{!listLoading && !sessions.length && <div className={styles.empty}><FiInbox /><h3>{activeFilters ? "No matching conversations" : filters.folder === "trash" ? "Trash is empty" : "Nothing here yet"}</h3><p>{activeFilters ? "Try another date range or search term." : "Conversations will appear here when available."}</p>{activeFilters && <button onClick={resetFilters}>Clear filters</button>}</div>}
            {sessions.map((session, index) => <div key={session.session_id}>{(index === 0 || day(session.last_at) !== day(sessions[index - 1].last_at)) && <p className={styles.dateGroup}>{groupName(session.last_at)}</p>}<div className={`${styles.sessionRow} ${selected?.session_id === session.session_id ? styles.selected : ""}`}><input type="checkbox" aria-label={`Select visitor ${session.session_id.slice(-8)}`} disabled={locked} checked={chosen.includes(session.session_id)} onChange={(event) => setChosen(event.target.checked ? [...chosen, session.session_id] : chosen.filter((id) => id !== session.session_id))} /><button disabled={locked} onClick={() => act(() => openSession(session))}><div className={styles.sessionTitle}><strong>Visitor {session.session_id.slice(-8)}</strong><time>{new Date(session.last_at).toLocaleTimeString("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" })}</time></div><p dir="auto">{session.preview}</p><div className={styles.sessionMeta}><span>{session.folder_name || "Inbox"}</span><small>{session.turns} exchanges</small></div></button></div></div>)}
          </div><div className={styles.pagination}><button aria-label="Previous conversations page" disabled={locked || offset === 0} onClick={() => { setChosen([]); act(() => loadSessions(offset - 20)); }}><FiChevronLeft /></button><span>{total ? `${offset + 1}–${Math.min(offset + 20, total)} of ${total}` : "0 conversations"}</span><button aria-label="Next conversations page" disabled={locked || offset + 20 >= total} onClick={() => { setChosen([]); act(() => loadSessions(offset + 20)); }}><FiChevronRight /></button></div>
        </section><section className={styles.transcript} aria-label="Conversation messages" aria-busy={turnLoading}>{!selected ? <div className={styles.emptyTranscript}><div><FiMessageSquare /></div><h2>A little context goes a long way</h2><p>Select a conversation to read the messages,<br />move it to a folder or follow up.</p></div> : <><div className={styles.transcriptHeading}><button className={styles.mobileBack} aria-label="Back to conversations" onClick={clearSelection}><FiArrowLeft /></button><div><h2>Visitor {selected.session_id.slice(-8)}</h2><p>Started {time(selected.started_at)}</p></div></div><div className={styles.transcriptActions}>{selected.deleted_at ? <><span className={styles.folderPill}>In Trash</span><button disabled={locked} onClick={() => act(() => updateSessions("restore", [selected.session_id]))}>Restore conversation</button></> : <><label><FiFolder /><select aria-label="Move conversation to folder" value={selected.folder_id || "inbox"} disabled={locked} onChange={(event) => act(() => updateSessions("move", [selected.session_id], event.target.value === "inbox" ? null : event.target.value))}>{folderOptions}</select></label><button className={styles.danger} disabled={locked} onClick={() => setDeleteIds([selected.session_id])}><FiTrash2 />Delete</button></>}</div><div className={styles.messages}>{turnLoading ? <p className={styles.loadingInline}>Loading messages…</p> : turns.map((turn) => <article key={turn.id} className={styles.turn}><time>{time(turn.created_at)}</time><div className={styles.visitorBubble}><h3>Visitor</h3><p dir="auto">{turn.user_text}</p></div><div className={styles.assistantBubble}><h3>Assistant</h3><p dir="auto">{turn.assistant_text || (turn.status === "pending" ? "Reply pending or connection interrupted." : "No reply recorded.")}</p>{turn.status === "error" && <small>Service fallback response</small>}</div></article>)}</div><div className={styles.pagination}><button disabled={busy || turnLoading || turnOffset === 0} onClick={() => act(() => openSession(selected, turnOffset - 100))}>Earlier</button><span>{turns.length ? `${turnOffset + 1}–${turnOffset + turns.length}` : "0"} exchanges</span><button disabled={busy || turnLoading || turns.length < 100} onClick={() => act(() => openSession(selected, turnOffset + 100))}>Later</button></div></>}</section></div>
      </div>}
    {folderModal && <Modal title={folderModal.id ? "Rename folder" : "Create a folder"} busy={busy} onClose={() => { setFolderModal(null); setError(""); }}><form onSubmit={(event) => { event.preventDefault(); act(async () => { const name = folderName.trim(); if (!name) throw new Error("Enter a folder name."); if (folders.some((folder) => folder.id !== folderModal.id && folder.name.toLowerCase() === name.toLowerCase())) throw new Error("A folder with this name already exists."); await request(folderModal.id ? "folder-rename" : "folder-create", { name, folderId: folderModal.id }); setFolderModal(null); setNotice(folderModal.id ? "Folder renamed." : "Folder created. Select conversations and move them here."); await loadSessions(offset); }); }}><p>Use a short name like Leads, Follow-up or Completed.</p><label htmlFor="folder-name">Folder name</label><input id="folder-name" value={folderName} onChange={(event) => setFolderName(event.target.value)} required maxLength={40} autoComplete="off" />{error && <p role="alert" className={styles.error}>{error}</p>}<div className={styles.modalActions}><button type="button" disabled={busy} onClick={() => { setFolderModal(null); setError(""); }}>Cancel</button><button className={styles.primary} disabled={busy || !folderName.trim()}>{busy ? "Saving…" : folderModal.id ? "Save name" : "Create folder"}</button></div></form></Modal>}
    {deleteIds && <Modal title="Move to Trash?" busy={busy} onClose={() => setDeleteIds(null)}><p>{deleteIds.length} conversation{deleteIds.length === 1 ? "" : "s"} will leave your active folders. You can restore {deleteIds.length === 1 ? "it" : "them"} from Trash at any time.</p>{error && <p role="alert" className={styles.error}>{error}</p>}<div className={styles.modalActions}><button disabled={busy} onClick={() => setDeleteIds(null)}>Cancel</button><button className={styles.dangerPrimary} disabled={busy} onClick={() => act(() => updateSessions("trash", deleteIds))}>{busy ? "Moving…" : "Move to Trash"}</button></div></Modal>}
  </main>;
}
