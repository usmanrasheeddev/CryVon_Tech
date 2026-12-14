"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FiArrowUp, FiX } from "react-icons/fi";
import { BiEqualizer } from "react-icons/bi";
import styles from "./CryVonBot.module.css";
import { cleanAssistantText } from "../lib/assistantText";
import { getAssistantMood } from "../lib/assistantMood";
import { fallbackReply } from "../lib/cryvonBotFallback";

const voiceLanguages = [["en-PK", "English"], ["ur-PK", "Urdu"], ["pa-IN", "Punjabi"], ["hi-IN", "Hindi"], ["ar-SA", "Arabic"]];
const stripFormatting = cleanAssistantText;

// Tint only the eyes, leaving each sprite's body, visor, mouth and antenna intact.
const eyeMasks = {
  idle: "radial-gradient(ellipse 8% 7% at 46% 52%, #000 65%, transparent 100%), radial-gradient(ellipse 8% 7% at 66% 48%, #000 65%, transparent 100%)",
  thinking: "radial-gradient(ellipse 8% 9% at 47% 56%, #000 65%, transparent 100%), radial-gradient(ellipse 8% 9% at 67% 53%, #000 65%, transparent 100%)",
  replying: "radial-gradient(ellipse 7% 10% at 47% 39%, #000 65%, transparent 100%), radial-gradient(ellipse 7% 10% at 69% 37%, #000 65%, transparent 100%)",
  listening: "radial-gradient(ellipse 7% 10% at 43% 49%, #000 65%, transparent 100%), radial-gradient(ellipse 7% 10% at 63% 56%, #000 65%, transparent 100%)",
  success: "radial-gradient(ellipse 8% 7% at 42% 40%, #000 65%, transparent 100%), radial-gradient(ellipse 8% 7% at 63% 38%, #000 65%, transparent 100%)",
  error: "radial-gradient(ellipse 7% 10% at 43% 43%, #000 65%, transparent 100%), radial-gradient(ellipse 7% 10% at 64% 43%, #000 65%, transparent 100%)",
  curious: "radial-gradient(ellipse 7% 10% at 35% 53%, #000 65%, transparent 100%), radial-gradient(ellipse 7% 10% at 57% 50%, #000 65%, transparent 100%)",
};

// Keep pointer motion outside sprite transforms so blinking and reactions stay intact.
function ParallaxRobot({ children }) {
  const surfaceRef = useRef(null);
  const hitAreaRef = useRef(null);
  const gestureRef = useRef(null);
  const suppressClickRef = useRef(false);
  const motionRef = useRef(null);

  useEffect(() => {
    const surface = surfaceRef.current;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previous = 0;
    let current = { x: 0, y: 0, depth: 0, travel: 0 };
    let target = { ...current };
    function paint(time) {
      const dt = previous ? Math.min(time - previous, 40) : 16;
      previous = time;
      const blend = 1 - Math.exp(-dt / 95);
      let remaining = 0;
      for (const key of Object.keys(current)) {
        current[key] += (target[key] - current[key]) * blend;
        remaining += Math.abs(target[key] - current[key]);
      }
      const distance = 8 + current.travel * 20;
      surface.style.transform = `perspective(360px) translate3d(${current.x * distance}px, ${current.y * distance}px, 0) rotateX(${-current.y * 25}deg) rotateY(${current.x * 30}deg) rotateZ(${current.x * 5}deg) scale(${1 + current.depth * .12})`;
      surface.style.filter = `drop-shadow(${-current.x * 6}px ${4 + current.y * 3}px ${4 + current.depth * 5}px rgba(41,130,255,${current.depth * .4}))`;
      if (remaining > .001) frame = requestAnimationFrame(paint);
      else { frame = 0; previous = 0; }
    }
    function move(x = 0, y = 0, depth = 0, travel = 0) {
      target = preference.matches ? { x: 0, y: 0, depth: 0, travel: 0 } : { x, y, depth, travel };
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function resetPreference() {
      cancelAnimationFrame(frame); frame = 0; previous = 0;
      current = { x: 0, y: 0, depth: 0, travel: 0 };
      target = { ...current }; surface.style.transform = "none"; surface.style.filter = "none";
    }
    function nearbyPointer(event) {
      if (event.pointerType !== "mouse" || gestureRef.current) return;
      const area = hitAreaRef.current;
      if (!area || area.contains(event.target)) return;
      const bounds = area.getBoundingClientRect();
      const dx = event.clientX - (bounds.left + bounds.width / 2);
      const dy = event.clientY - (bounds.top + bounds.height / 2);
      const distance = Math.hypot(dx, dy);
      if (distance > 260) { move(); return; }
      const strength = Math.min(1, (260 - distance) / 100);
      const clamp = (value) => Math.max(-1, Math.min(1, value));
      move(clamp(dx / 90) * strength, clamp(dy / 90) * strength, strength);
    }
    const rest = () => move();
    motionRef.current = move;
    preference.addEventListener("change", resetPreference);
    window.addEventListener("pointermove", nearbyPointer, { passive: true });
    window.addEventListener("blur", rest);
    document.documentElement.addEventListener("pointerleave", rest);
    return () => {
      cancelAnimationFrame(frame); motionRef.current = null;
      preference.removeEventListener("change", resetPreference);
      window.removeEventListener("pointermove", nearbyPointer);
      window.removeEventListener("blur", rest);
      document.documentElement.removeEventListener("pointerleave", rest);
    };
  }, []);

  function track(event) {
    if (!event.isPrimary || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const clamp = (value) => Math.max(-1, Math.min(1, value));
    const start = gestureRef.current;
    // Mouse interaction only. Touchscreens keep the original stationary launcher.
    const x = start ? (event.clientX - start.x) / 45 : (event.clientX - bounds.left) / bounds.width * 2 - 1;
    const y = start ? (event.clientY - start.y) / 45 : (event.clientY - bounds.top) / bounds.height * 2 - 1;
    motionRef.current?.(clamp(x), clamp(y), 1, start ? 1 : 0);
    if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 7) suppressClickRef.current = true;
  }

  return <span ref={hitAreaRef} className={styles.parallaxHitArea}
    onPointerDown={(event) => {
      if (event.pointerType !== "mouse") { motionRef.current?.(); return; }
      if (!event.isPrimary || event.button !== 0) return;
      suppressClickRef.current = false;
      gestureRef.current = { x: event.clientX, y: event.clientY };
      event.currentTarget.setPointerCapture(event.pointerId);
      track(event);
    }}
    onPointerMove={track}
    onPointerUp={(event) => {
      gestureRef.current = null;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
      motionRef.current?.();
    }}
    onPointerLeave={() => { if (!gestureRef.current) motionRef.current?.(); }}
    onPointerCancel={() => { gestureRef.current = null; suppressClickRef.current = false; motionRef.current?.(); }}
    onLostPointerCapture={() => { gestureRef.current = null; motionRef.current?.(); }}
    onClickCapture={(event) => {
      if (suppressClickRef.current && event.detail !== 0) { event.preventDefault(); event.stopPropagation(); }
      suppressClickRef.current = false;
    }}>
    <span ref={surfaceRef} className={styles.parallaxSurface}>{children}</span>
  </span>;
}

export default function CryVonBot() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: "model", text: "Hi! How can I help?" }]);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [reaction, setReaction] = useState("idle");
  const [angry, setAngry] = useState(false);
  const [voiceMode, setVoiceMode] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceLang, setVoiceLang] = useState("en-PK");
  const [notice, setNotice] = useState("");
  const [canListen, setCanListen] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  const [viewport, setViewport] = useState(null);
  const scrollRef = useRef(null);
  const launcherRef = useRef(null);
  const pendingRef = useRef(false);
  const recognitionRef = useRef(null);
  const utteranceRef = useRef(null);
  const timerRef = useRef(null);
  const mountedRef = useRef(true);
  const openRef = useRef(false);
  const voiceRef = useRef(false);
  const playfulRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;
    setCanListen(Boolean(window.SpeechRecognition || window.webkitSpeechRecognition));
    setCanSpeak(Boolean(window.speechSynthesis));
    return () => {
      mountedRef.current = false;
      clearTimeout(timerRef.current);
      recognitionRef.current?.abort();
      window.speechSynthesis?.cancel();
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, sending, open, notice]);

  // Mobile keyboards change the visual viewport, not always the layout viewport.
  // Anchor the entire chat inside the visible area, keeping header and composer on screen.
  useEffect(() => {
    if (!open) return;
    const visual = window.visualViewport;
    let frame;
    function updateViewport() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setViewport({
          top: visual?.offsetTop || 0,
          height: visual?.height || window.innerHeight,
        });
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      });
    }
    updateViewport();
    visual?.addEventListener("resize", updateViewport);
    visual?.addEventListener("scroll", updateViewport);
    window.addEventListener("resize", updateViewport);
    window.addEventListener("orientationchange", updateViewport);
    return () => {
      cancelAnimationFrame(frame);
      visual?.removeEventListener("resize", updateViewport);
      visual?.removeEventListener("scroll", updateViewport);
      window.removeEventListener("resize", updateViewport);
      window.removeEventListener("orientationchange", updateViewport);
    };
  }, [open]);

  function settle(state, duration = 2000) {
    clearTimeout(timerRef.current);
    setReaction(state);
    timerRef.current = window.setTimeout(() => {
      if (mountedRef.current) setReaction("idle");
    }, duration);
  }

  function stopAudio() {
    recognitionRef.current?.abort();
    recognitionRef.current = null;
    window.speechSynthesis?.cancel();
    utteranceRef.current = null;
    setListening(false);
    setSpeaking(false);
  }

  function closeChat() {
    openRef.current = false;
    voiceRef.current = false;
    stopAudio();
    setVoiceMode(false);
    setOpen(false);
    clearTimeout(timerRef.current);
    setReaction("idle");
    requestAnimationFrame(() => launcherRef.current?.focus());
  }

  function readReply(text) {
    if (!window.speechSynthesis) {
      setNotice("Reply audio is unavailable in this browser. You can still read and type.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(stripFormatting(text));
    // Script detection handles common non-Latin replies; Roman Urdu uses the chosen voice.
    const lang = /[\u0600-\u06ff]/.test(text) ? (voiceLang === "ar-SA" ? "ar-SA" : "ur-PK")
      : /[\u0a00-\u0a7f]/.test(text) ? "pa-IN" : /[\u0900-\u097f]/.test(text) ? "hi-IN" : voiceLang;
    utterance.lang = lang;
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find((item) => item.lang.toLowerCase() === lang.toLowerCase())
      || voices.find((item) => item.lang.split("-")[0] === lang.split("-")[0]);
    if (voice) utterance.voice = voice;
    utterance.rate = 1;
    utterance.onstart = () => { if (mountedRef.current) { setSpeaking(true); setReaction("replying"); } };
    utterance.onend = () => { if (mountedRef.current) { setSpeaking(false); settle("success"); } };
    utterance.onerror = (event) => {
      if (!mountedRef.current) return;
      setSpeaking(false);
      if (!["canceled", "interrupted"].includes(event.error)) {
        setNotice("Audio could not play. Try another language or use text.");
        settle("error");
      }
    };
    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }

  function startListening() {
    if (listening) { recognitionRef.current?.stop(); return; }
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      setNotice("Voice input is unavailable here. Try Chrome or Edge, or type your message.");
      return;
    }
    window.speechSynthesis?.cancel();
    setSpeaking(false);
    setNotice("");
    clearTimeout(timerRef.current);
    const recognition = new Recognition();
    recognitionRef.current = recognition;
    recognition.lang = voiceLang;
    recognition.continuous = false;
    recognition.interimResults = true;
    const original = message.trim();
    recognition.onstart = () => { if (mountedRef.current) { setListening(true); setReaction("listening"); } };
    recognition.onresult = (event) => {
      if (!mountedRef.current) return;
      const transcript = Array.from(event.results).map((result) => result[0].transcript).join(" ");
      setMessage([original, transcript].filter(Boolean).join(" ").slice(0, 1200));
    };
    recognition.onerror = (event) => {
      if (!mountedRef.current || event.error === "aborted") return;
      const errors = {
        "not-allowed": "Microphone access was denied. Allow it in site permissions or type instead.",
        "audio-capture": "No microphone was found. Check your microphone or type instead.",
        "no-speech": "No speech detected. Tap the waveform to try again.",
        "network": "Voice recognition could not connect. Try again or type instead.",
        "language-not-supported": "This speech language is unavailable. Select another language.",
      };
      setNotice(errors[event.error] || "Voice input could not start. Please try typing.");
      settle("error");
    };
    recognition.onend = () => {
      if (!mountedRef.current) return;
      setListening(false);
      if (recognitionRef.current === recognition) recognitionRef.current = null;
      setReaction((current) => current === "listening" ? "idle" : current);
    };
    try { recognition.start(); }
    catch { setNotice("Could not start voice input. Try again or type instead."); }
  }

  function toggleVoice() {
    voiceRef.current = !voiceMode;
    if (voiceMode) {
      stopAudio(); setVoiceMode(false); setNotice(""); setReaction("idle");
    } else {
      setVoiceMode(true); setNotice("");
    }
  }

  async function sendMessage(event) {
    event.preventDefault();
    const text = message.trim();
    if (!text || pendingRef.current || listening) return;
    stopAudio();
    clearTimeout(timerRef.current);
    pendingRef.current = true;
    const history = messages.slice(-8);
    if (!messages.some((item) => item.role === "user")) playfulRef.current = /^hi{2,}[\s!?.]*$/i.test(text);
    setAngry(getAssistantMood(text, playfulRef.current) === "angry");
    setMessage("");
    setNotice("");
    setMessages((items) => [...items, { role: "user", text }]);
    setSending(true);
    setReaction("thinking");
    try {
      const response = await fetch("/api/cryvon-bot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history, playful: playfulRef.current }),
        signal: AbortSignal.timeout(30000),
      });
      const data = await response.json();
      if (!mountedRef.current) return;
      const reply = response.status >= 500 ? fallbackReply(text) : data.reply || data.error || fallbackReply(text);
      if (data.mood) setAngry(data.mood === "angry");
      setMessages((items) => [...items, { role: "model", text: reply }]);
      if (!openRef.current) setReaction("idle");
      else if (!response.ok || data.fallback || data.demo) settle("error");
      else if (voiceRef.current && canSpeak) readReply(reply);
      else { setReaction("replying"); timerRef.current = window.setTimeout(() => settle("success"), 900); }
    } catch {
      if (!mountedRef.current) return;
      setAngry(false);
      const reply = fallbackReply(text);
      setMessages((items) => [...items, { role: "model", text: reply }]);
      settle("error");
    } finally {
      pendingRef.current = false;
      if (mountedRef.current) setSending(false);
    }
  }

  const lastReply = [...messages].reverse().find((item) => item.role === "model");

  function robot(large = false) {
    const tintEyes = (state, animation) => angry && <span aria-hidden="true" className={`${styles.eyeTintLayer} ${animation}`}>
      <Image src={`/assistant/${state}.webp`} alt="" width={80} height={80} sizes={large ? "80px" : "46px"}
        className={styles.eyeTintImage} style={{ "--eye-mask": eyeMasks[state] }} />
    </span>;
    const animation = `${styles[reaction] || ""} ${reaction === "idle" ? styles.idleBase : ""}`;
    return <ParallaxRobot><span className={`${styles.avatarFrame} ${large ? styles.launcherFrame : ""}`} role="img" aria-label={`Assistant: ${angry ? "angry, " : ""}${reaction}`}>
      <Image src={`/assistant/${reaction}.webp`} alt="" width={80} height={80} sizes={large ? "80px" : "46px"}
        className={`${styles.avatar} ${styles[reaction] || ""} ${reaction === "idle" ? styles.idleBase : ""}`} />
      {tintEyes(reaction, animation)}
      {reaction === "idle" && <>
        <Image src="/assistant/eyes-off.webp" alt="" aria-hidden="true" width={80} height={80} sizes={large ? "80px" : "46px"} className={`${styles.idleOverlay} ${styles.blinkFrame}`} />
        <Image src="/assistant/curious.webp" alt="" aria-hidden="true" width={80} height={80} sizes={large ? "80px" : "46px"} className={`${styles.idleOverlay} ${styles.curiousFrame}`} />
        {tintEyes("curious", styles.curiousFrame)}
      </>}
    </span></ParallaxRobot>;
  }

  if (pathname?.startsWith("/chat-admin")) return null;

  return (
    <div className={`${styles.widget} ${open ? styles.openWidget : ""}`}
      style={open && viewport ? {
        "--assistant-viewport-top": `${viewport.top}px`,
        "--assistant-viewport-height": `${viewport.height}px`,
      } : undefined}>
      {open ? (
        <section id="cryvon-assistant-chat" role="dialog" aria-label="Assistant chat" className={styles.chat}
          onKeyDown={(event) => { if (event.key === "Escape") closeChat(); }}>
          <header className={styles.header}>
            <div className={styles.identity}>
              {robot()}
              <h2>Assistant</h2>
            </div>
            <button type="button" onClick={closeChat} aria-label="Close chat" className={styles.close}><FiX size={22} /></button>
          </header>
          <div ref={scrollRef} className={styles.messages} role="log" aria-live="polite" aria-relevant="additions text">
            {messages.map((item, index) => (
              <div key={index} dir="auto" className={item.role === "user" ? styles.userMessage : styles.botMessage}>
                {item.role === "model" ? stripFormatting(item.text) : item.text}
              </div>
            ))}
            {sending && <p className={styles.typing} role="status">Thinking…</p>}
          </div>
          <footer className={styles.footer}>
            {voiceMode && <div className={styles.voicePanel} aria-label="Voice controls">
              <div className={styles.voiceControls}>
                <select aria-label="Voice language" value={voiceLang} disabled={listening} onChange={(event) => setVoiceLang(event.target.value)}>
                  {voiceLanguages.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
                <button type="button" onClick={startListening} disabled={!canListen || sending}>
                  {listening ? "Stop listening" : "Speak"}
                </button>
                <button type="button" disabled={!canSpeak || sending || listening} onClick={() => {
                  if (speaking) { stopAudio(); setReaction("idle"); } else if (lastReply) readReply(lastReply.text);
                }}>{speaking ? "Stop audio" : "Read reply"}</button>
              </div>
              <p>{listening ? "Listening… tap Stop, review your message, then send." : !canListen ? "Voice input is unavailable in this browser. Text chat still works." : "Tap Speak, then allow your microphone. Replies read aloud in voice mode."}</p>
            </div>}
            {notice && <p className={styles.notice} role="status">{notice}</p>}
            <form onSubmit={sendMessage} className={styles.composer}>
              <input aria-label="Your message" dir="auto" value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  if (!sending && !listening && !speaking) { clearTimeout(timerRef.current); setReaction(event.target.value ? "listening" : "idle"); }
                }} maxLength={1200} placeholder="Message…" autoComplete="off" enterKeyHint="send" />
              <button type="button" onClick={toggleVoice} aria-label={voiceMode ? "Turn off voice mode" : "Open voice mode"} aria-pressed={voiceMode}
                className={`${styles.voiceButton} ${voiceMode ? styles.voiceActive : ""}`}><BiEqualizer size={24} /></button>
              <button type="submit" className={styles.send} aria-label="Send message" disabled={sending || listening || !message.trim()}><FiArrowUp size={22} /></button>
            </form>
          </footer>
        </section>
      ) : (
        <button ref={launcherRef} type="button" onClick={() => { openRef.current = true; setOpen(true); setReaction(pendingRef.current ? "thinking" : "idle"); }}
          aria-label="Open Assistant chat" aria-expanded={false} aria-controls="cryvon-assistant-chat" className={styles.launcher}>
          {robot(true)}
        </button>
      )}
    </div>
  );
}
