import fs from "node:fs";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { NextRequest } from "next/server.js";
const require = createRequire(import.meta.url);
const source = file => fs.readFileSync(new URL("../" + file, import.meta.url), "utf8");
const moduleUrl = text => "data:text/javascript;base64," + Buffer.from(text).toString("base64");
process.env.CHAT_STORAGE_URL = "https://storage.example.test";
process.env.CHAT_STORAGE_SECRET = "isolated-test";
const calls = [];
let failing, providerFail, lastPrompt;
globalThis.fetch = async (url, options) => {
  if (url.startsWith("https://generativelanguage.googleapis.com/")) {
    assert.equal(options.headers["x-goog-api-key"], "fixture-model-only");
    calls.push("model");
    lastPrompt = JSON.parse(options.body);
    return providerFail ? new Response(null, { status: 503 }) : Response.json({ candidates: [{ content: { parts: [{ text: "A useful detailed answer." }] } }] });
  }
  assert.equal(url, "https://storage.example.test", "never use live storage");
  const { action, data } = JSON.parse(options.body);
  calls.push(action);
  if (action === failing) return Response.json({ error: "fixture storage failure" }, { status: 503 });
  if (action === "limit") return Response.json({ allowed: true });
  if (action === "start") return Response.json({ id: "turn-id" });
  if (action === "complete") { assert.equal(data.id, "turn-id"); return Response.json({ saved: true }); }
  throw new Error(action);
};
let route = source("app/api/cryvon-bot/route.js");
for (const name of ["assistantText", "assistantMood", "cryvonBotFallback", "chatStorage"]) {
  let body = source("app/lib/" + name + ".js").replace('import "server-only";', "");
  route = route.replace('"../../lib/' + name + '"', JSON.stringify(moduleUrl(body)));
}
route = route.replace('"../../lib/cryvonBotKnowledge"', JSON.stringify(moduleUrl('export const cryvonBotKnowledge = "CryVon public fixture knowledge";')));
route = route.replace('"next/server"', JSON.stringify(pathToFileURL(require.resolve("next/server")).href));
const { POST } = await import(moduleUrl(route));
let ip = 0;
function req(payload) {
  calls.length = 0;
  return POST(new NextRequest("https://example.test/api/cryvon-bot", { method: "POST", headers: { "Content-Type": "application/json", "x-forwarded-for": String(++ip) }, body: JSON.stringify(payload) }));
}
process.env.GEMINI_API_KEY = "fixture-model-only";
for (const stage of ["limit", "start"]) {
  failing = stage;
  const response = await req({ message: "hi" });
  assert.equal(response.status, 200);
  const result = await response.json();
  assert.match(result.reply, /^Hi!/);
  assert.match(result.reply, /couldn't be saved/);
  assert.equal(result.storageUnavailable, true);
  assert.equal(response.headers.get("set-cookie"), null);
  assert.deepEqual(calls, stage === "start" ? ["limit", "start"] : ["limit"]);
}
failing = "complete";
let response = await req({ message: "Mujhe website ka quote chahiye" });
let result = await response.json();
assert.match(result.reply, /scope dekh kar/);
assert.equal(result.storageUnavailable, true);
assert.deepEqual(calls, ["limit", "start", "model", "complete"]);
assert.equal(response.headers.get("set-cookie"), null);
failing = null;
response = await req({ message: "Compare my options in detail" });
assert.equal((await response.json()).reply, "A useful detailed answer.");
assert.deepEqual(calls, ["limit", "start", "model", "complete"]);
assert.equal(lastPrompt.generationConfig.maxOutputTokens, 700);
assert.match(response.headers.get("set-cookie"), /cryvon_chat_session=/);
providerFail = true;
response = await req({ message: "Where can I contact you?" });
result = await response.json();
assert.equal(result.fallback, true);
assert.equal(result.storageUnavailable, undefined);
assert.match(result.reply, /https:\/\/wa\.me\//);
assert.deepEqual(calls, ["limit", "start", "model", "complete"]);
response = await req(null);
assert.equal(response.status, 400);
assert.deepEqual(calls, []);
console.log("PASS: storage failures at all stages, model fallback, detail mode, language, healthy persistence and malformed input.");
