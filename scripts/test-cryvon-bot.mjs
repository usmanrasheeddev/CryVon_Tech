import fs from "node:fs";
import assert from "node:assert/strict";
import { NextRequest } from "next/server.js";
const source = file => fs.readFileSync(new URL("../" + file, import.meta.url), "utf8");
const moduleUrl = text => "data:text/javascript;base64," + Buffer.from(text).toString("base64");
delete process.env.CHAT_STORAGE_URL;
delete process.env.CHAT_STORAGE_SECRET;
let calls = 0, providerFail = false, lastPrompt;
globalThis.fetch = async (url, options) => {
  assert.match(String(url), /^https:\/\/generativelanguage\.googleapis\.com\//, "public chat must not contact storage");
  assert.equal(options.headers["x-goog-api-key"], "synthetic-test-key");
  calls++;
  lastPrompt = JSON.parse(options.body);
  return providerFail ? new Response(null, { status: 503 }) : Response.json({ candidates: [{ content: { parts: [{ text: "A useful detailed answer." }] } }] });
};
let route = source("app/api/cryvon-bot/route.js");
for (const name of ["assistantText", "assistantMood", "cryvonBotFallback"]) {
  route = route.replace('"../../lib/' + name + '"', JSON.stringify(moduleUrl(source("app/lib/" + name + ".js"))));
}
route = route.replace('"../../lib/cryvonBotKnowledge"', JSON.stringify(moduleUrl('export const cryvonBotKnowledge = "CryVon public fixture knowledge";')));
const { POST } = await import(moduleUrl(route));
let ip = 0;
function req(payload, ipKey = String(++ip)) {
  return POST(new NextRequest("https://example.test/api/cryvon-bot", { method: "POST", headers: { "Content-Type": "application/json", "x-forwarded-for": ipKey }, body: JSON.stringify(payload) }));
}
function noStorageMessage(result, response) {
  assert.doesNotMatch(result.reply, /storage|database|saved|history|unavailable|ہسٹری/i);
  assert.equal(result.storageUnavailable, undefined);
  assert.equal(response.headers.get("set-cookie"), null);
  assert.equal(response.headers.get("cache-control"), "no-store");
}
process.env.GEMINI_API_KEY = "synthetic-test-key";
let response = await req({ message: "Compare my options in detail", history: [{role:"user",text:"I run a bookstore"}] });
let result = await response.json();
assert.equal(response.status, 200);
assert.equal(result.reply, "A useful detailed answer.");
assert.equal(calls, 1);
assert.equal(lastPrompt.generationConfig.maxOutputTokens, 700);
assert.equal(lastPrompt.contents[0].parts[0].text, "I run a bookstore");
noStorageMessage(result, response);
providerFail = true;
for (const [message, pattern] of [
  ["hi", /^Hi!/], ["Mujhe website ka quote chahiye", /scope dekh kar/],
  ["Where can I contact you?", /https:\/\/wa\.me\//], ["ویب سائٹ", /ویب سائٹس/]
]) {
  response = await req({ message }); result = await response.json();
  assert.equal(response.status, 200);
  assert.equal(result.fallback, true);
  assert.match(result.reply, pattern);
  noStorageMessage(result, response);
}
assert.equal(calls, 5);
delete process.env.GEMINI_API_KEY;
response = await req({ message: "hi" }); result = await response.json();
assert.equal(result.demo, true);
noStorageMessage(result, response);
response = await req({ message: "Hiii" }); result = await response.json();
assert.match(result.reply, /Mian g/);
assert.doesNotMatch(result.reply, /storage|history/);
response = await req(null);
assert.equal(response.status, 400);
for (let i = 0; i < 10; i++) assert.equal((await req({message:"hi"}, "same-visitor")).status, 200);
assert.equal((await req({message:"hi"}, "same-visitor")).status, 429);
assert.equal((await req({message:"hi"}, "another-visitor")).status, 200);
assert.equal(calls, 5);
console.log("PASS: storage-free AI and FAQ, local rate limit, multilingual fallback, client context and no visitor tracking cookie.");
