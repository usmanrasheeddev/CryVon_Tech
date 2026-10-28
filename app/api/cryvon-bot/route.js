import { cryvonBotKnowledge } from "../../lib/cryvonBotKnowledge";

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

function fallbackReply(message) {
  const lower = message.toLowerCase();
  if (/(name|naam|nām)/.test(lower)) {
    return "Mera naam Mian g aa ji. Daso, CryVon walon tuhāḍe project layi ki kar sakde aan?";
  }
  if (/(price|cost|budget|rate|qeemat)/.test(lower)) {
    return "Mian g kehnda ae: sahi quote layi requirements dekhni paindiyan ne. Tusi project type, features te budget range daso; CryVon team tailored estimate share karegi.";
  }
  return "Mian g hazir aa ji. Tusi website, software, mobile app ya AI automation bare gal karna chahnde o?";
}

export async function POST(request) {
  const key = clientKey(request);
  if (!allowRequest(key)) {
    return Response.json({ reply: "Thora jeha pause, Mian g vi saah lai reha ae. Ik minute baad phir message karo." }, { status: 429 });
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid chat request." }, { status: 400 });
  }

  const message = typeof payload.message === "string" ? payload.message.trim().slice(0, 1200) : "";
  const history = Array.isArray(payload.history) ? payload.history.slice(-8) : [];
  if (!message) return Response.json({ error: "Please write a message." }, { status: 400 });

  const cleanHistory = history
    .filter((item) => item && (item.role === "user" || item.role === "model") && typeof item.text === "string")
    .map((item) => ({ role: item.role, parts: [{ text: item.text.slice(0, 1200) }] }));

  if (!process.env.GEMINI_API_KEY) {
    return Response.json({ reply: fallbackReply(message), demo: true });
  }

  try {
    // Flash-Lite has a Free Tier and can be overridden without changing code.
    const model = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: cryvonBotKnowledge }] },
          contents: [...cleanHistory, { role: "user", parts: [{ text: message }] }],
          generationConfig: { temperature: 0.7, maxOutputTokens: 350 },
        }),
        signal: AbortSignal.timeout(20_000),
      },
    );
    if (!response.ok) throw new Error(`Gemini response ${response.status}`);
    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("").trim();
    if (!reply) throw new Error("No text response");
    return Response.json({ reply });
  } catch (error) {
    console.error("CryVon bot response failed", error.message);
    return Response.json({ reply: fallbackReply(message), fallback: true });
  }
}
