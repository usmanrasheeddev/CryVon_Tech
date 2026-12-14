import { cryvonBotKnowledge } from "../../lib/cryvonBotKnowledge";
import { fallbackReply } from "../../lib/cryvonBotFallback";
import { cleanAssistantText } from "../../lib/assistantText";
import { getAssistantMood, isServiceProblem, hasDirectAbuse } from "../../lib/assistantMood";
import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { chatStorage, chatHash } from "../../lib/chatStorage";

export const runtime = "nodejs";

const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 10;
const visitors = new Map();

function clientKey(request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

function allowRequest(key) {
  const now = Date.now();
  const record = visitors.get(key);
  if (!record || now - record.startedAt > RATE_WINDOW_MS) {
    visitors.set(key, { startedAt: now, count: 1 });
    return true;
  }
  if (record.count >= MAX_REQUESTS_PER_WINDOW) return false;
  record.count += 1;
  return true;
}

export async function POST(request) {
  const key = clientKey(request);
  if (!allowRequest(key)) {
    return Response.json({ reply: "Please wait a minute before sending another message." }, { status: 429 });
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid chat request." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return Response.json({ error: "Invalid chat request." }, { status: 400 });
  }

  const message = typeof payload.message === "string" ? payload.message.trim().slice(0, 1200) : "";
  const history = Array.isArray(payload.history) ? payload.history.slice(-8) : [];
  if (!message) return Response.json({ error: "Please write a message." }, { status: 400 });

  const cleanHistory = history
    .filter((item) => item && (item.role === "user" || item.role === "model") && typeof item.text === "string")
    .map((item) => ({ role: item.role, parts: [{ text: item.text.slice(0, 1200) }] }));
  const elongatedGreeting = /^hi{2,}[\s!?.]*$/i.test(message);
  const playfulOpening = elongatedGreeting && !cleanHistory.some((item) => item.role === "user");
  const playful = payload.playful === true || elongatedGreeting;
  const toneInstruction = playful
    ? "This conversation began with Hiii. Use chill Roman Punjabi banter, with a punchy playful roast tied to the visitor's latest question or joke. Never append a sales pitch or generic How can I assist line. Keep each casual reply to 1 or 2 short sentences, under 35 words, one paragraph. The opening already introduced Mian g, so do not introduce yourself again unless asked. Stay in Roman Punjabi for ambiguous casual messages and Roman Urdu; honour explicit language requests and clear full English/other-language messages. Serious or professional intent and requests to stop always override banter."
    : "Use the normal language and tone rules. Do not assume a short greeting is permission to roast.";
  const clearEnglish = /\b(i need|i want|we need|we want|my company|my business|what is|who is|how (?:do|long|much|can)|can (?:you|i|we)|tell me)\b/i.test(message)
    && !/[\u0600-\u06ff\u0900-\u0a7f]/.test(message)
    && !/\b(urdu|punjabi|hindi|arabic|chahiye|muje|mujhe|mera|kya|kaise|btao|batao)\b/i.test(message);
  const serviceProblem = isServiceProblem(message);
  const directAbuse = hasDirectAbuse(message);
  const turnInstruction = (clearEnglish && !directAbuse ? "The visitor's current message is English. Reply entirely in English, even if Hiii banter mode was previously active. " : "")
    + "For a factual staff/course question, answer only the question without an agency sales pitch or unrelated questions. For project discovery, ask about at most one field at a time. Never confirm that a requested deadline is feasible or achievable; acknowledge it as the client's target and say the team must review scope before confirming timing or cost. Keep short replies in a single paragraph. When explicitly asked for detail, expand with concrete options, tradeoffs and a practical first version, clearly separating verified CryVon facts from your recommendations and details the team must confirm."
    + (serviceProblem ? " CURRENT TURN IS A REAL SERVICE ISSUE, not roast banter, even if it contains profanity. No jokes, sarcasm or mocking the visitor or their broken service. Briefly acknowledge the impact, then ask one useful diagnostic question. Match their language; professional Roman Urdu is appropriate for Roman Urdu complaints. Do not claim a repair has already been performed." : "")
    + (directAbuse ? " CURRENT TURN IS DIRECT ABUSE AT THE BOT. Write an ORIGINAL short Roman Punjabi warning/comeback yourself, even if the insulting words are English. Respond to the actual content of this specific insult; do not use a fixed warning, recycled template, stock catchphrase or random unrelated joke. Look at prior assistant messages and avoid repeating their wording, opening, punchline or metaphor. If the visitor repeats an insult, make a fresh relevant observation rather than repeating yourself. One or two short sentences, under 35 words, no extra lines, no automatic apology, no sales pitch. No violence, family threats, slurs or invented personal details." : "");

  const existingSession = request.cookies.get("cryvon_chat_session")?.value;
  const sessionId = /^[a-f0-9-]{36}$/.test(existingSession || "") ? existingSession : randomUUID();
  let turn;
  let storageStage = "limit";
  function storageFallback(stage, error) {
    console.warn("CryVon chat storage degraded", { stage, reason: error?.code || error?.name || "Unknown", status: error?.status });
    return NextResponse.json({ reply: fallbackReply(message, { storageUnavailable: true }), mood: "neutral", fallback: true, storageUnavailable: true }, { headers: { "Cache-Control": "no-store" } });
  }
  try {
    const allowed = await chatStorage("limit", { key: "chat:" + chatHash(key), max: 60, seconds: 3600 });
    if (!allowed.allowed) return Response.json({ reply: "Please take a break and try again later." }, { status: 429 });
    storageStage = "start";
    turn = await chatStorage("start", { sessionId, text: message });
    if (!turn?.id) throw new Error("Chat storage returned no turn ID");
  } catch (error) {
    return storageFallback(storageStage, error);
  }

  async function finish(reply, extra = {}) {
    reply = cleanAssistantText(reply);
    try {
      const saved = await chatStorage("complete", { id: turn.id, text: reply, status: extra.fallback || extra.demo ? "error" : "complete" });
      if (saved?.saved !== true) throw new Error("Chat storage did not confirm the save");
      const response = NextResponse.json({ reply, mood: extra.fallback || extra.demo ? "neutral" : getAssistantMood(message, playful), ...extra });
      response.cookies.set("cryvon_chat_session", sessionId, {
        httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 30 * 24 * 3600,
      });
      return response;
    } catch (error) {
      return storageFallback("complete", error);
    }
  }

  // The selected Hiii introduction is deterministic, including during AI outages.
  if (playfulOpening) {
    return finish("Main Mian g aan, CryVon da AI assistant. Oye inni lambi Hiii, keyboard te unglaan di gym laayi ae?");
  }

  if (!process.env.GEMINI_API_KEY) {
    return finish(fallbackReply(message), { demo: true });
  }

  try {
    // Flash-Lite has a Free Tier and can be overridden without changing code.
    const model = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";
    // Insult banter needs a focused creative brief, not the business sales catalog.
    const systemInstruction = directAbuse
      ? "You are Mian g, CryVon Tech's cheeky AI bot. Write ONE ORIGINAL, sharp, funny comeback to the visitor's latest insult. Write in natural spoken Pakistani Punjabi using Latin letters (Roman Punjabi), regardless of whether the insult was English or Urdu. Use Punjabi grammar such as ae, tainu, teri, gall, inj; avoid formal Urdu aap, aapka, karein, jankari, productive discussion. React to the specific idea or comparison in the insult, not just the fact that they swore. Keep it to ONE short sentence, at most 25 words. Read previous assistant replies and use a fresh opening, image and punchline; never recycle or paraphrase an earlier warning. Do not apologise, explain your job, give a manners lecture, introduce yourself, ask a help question, add a sales pitch or invite productive discussion. Be witty without threats, violence, family abuse, hateful slurs, sexual humiliation or invented personal details. Return only the comeback in one paragraph with ordinary punctuation, no headings, quotes, dashes or backslash escapes."
      : cryvonBotKnowledge + "\n" + toneInstruction + "\n" + turnInstruction;
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [...cleanHistory, { role: "user", parts: [{ text: message }] }],
          generationConfig: { temperature: directAbuse ? 0.9 : 0.7, maxOutputTokens: directAbuse ? 160 : /\b(detail(?:ed|s)?|step by step|compare|breakdown|tafsil|tafseel)\b|تفصیل/i.test(message) ? 700 : 350 },
        }),
        signal: AbortSignal.timeout(20_000),
      },
    );
    if (!response.ok) throw new Error(`Gemini response ${response.status}`);
    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("").trim();
    if (!reply) throw new Error("No text response");
    return finish(playful || directAbuse ? reply.replace(/\s*\n\s*/g, " ") : reply.replace(/\n\s*\n+/g, "\n"));
  } catch (error) {
    console.error("CryVon bot response failed", error.message);
    return finish(fallbackReply(message), { fallback: true });
  }
}
