import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import assert from "node:assert/strict";

const require = createRequire(import.meta.url);
const root = fileURLToPath(new URL("..", import.meta.url));
const source = (file) => fs.readFileSync(path.join(root, file), "utf8");
const moduleUrl = (text) => "data:text/javascript;base64," + Buffer.from(text).toString("base64");
process.env.CHAT_STORAGE_URL = "https://storage.example.test";
process.env.CHAT_STORAGE_SECRET = "isolated-admin-test-secret";
const version = "11111111-2222-4333-8444-555555555555";
const session = "22222222-3333-4444-8555-666666666666";
let calls = [];
let conflict = false;
globalThis.fetch = async (url, options) => {
  assert.equal(url, process.env.CHAT_STORAGE_URL, "tests must never call live storage");
  const { action, data } = JSON.parse(options.body);
  calls.push({ action, data });
  if (action === "credentials") return Response.json({ credentials: { version, password_hash: "unused" } });
  if (action === "admin_sessions") return Response.json({ sessions: [], total: 0, counts: { all: 0, inbox: 0, trash: 0 }, folders: [] });
  if (action === "admin_update") return Response.json({ updated: data.ids.length });
  if (action === "admin_folder") return conflict ? Response.json({ error: "Duplicate folder" }, { status: 409 }) : Response.json({ folder: { id: session, name: data.name } });
  if (action === "turns") return Response.json({ turns: [] });
  throw new Error("Unexpected storage action: " + action);
};
const storageUrl = moduleUrl(source("app/lib/chatStorage.js").replace('import "server-only";', ""));
const filtersUrl = moduleUrl(source("app/lib/chatAdminFilters.js"));
const { makeAdminToken } = await import(storageUrl);
const { NextRequest } = await import("next/server.js");
const nextUrl = pathToFileURL(require.resolve("next/server")).href;
const mailUrl = moduleUrl("export default {createTransport(){throw new Error('Email must not run in these tests')}}");
const routeSource = source("app/api/chat-admin/route.js")
  .replace('from "next/server"', "from " + JSON.stringify(nextUrl))
  .replace('from "nodemailer"', "from " + JSON.stringify(mailUrl))
  .replace('from "../../lib/chatStorage"', "from " + JSON.stringify(storageUrl))
  .replace('from "../../lib/chatAdminFilters"', "from " + JSON.stringify(filtersUrl));
const { GET, POST } = await import(moduleUrl(routeSource));
const cookie = "cryvon_chat_admin=" + makeAdminToken(version);
const get = (query = "", signed = true) => GET(new NextRequest("https://getcryvon.tech/api/chat-admin" + query, { headers: signed ? { cookie } : {} }));
const post = (payload, signed = true, origin = "https://getcryvon.tech") => POST(new NextRequest("https://getcryvon.tech/api/chat-admin", { method: "POST", headers: { origin, "Content-Type": "application/json", ...(signed ? { cookie } : {}) }, body: JSON.stringify(payload) }));

assert.equal((await get("", false)).status, 401);
assert.equal((await post({ action: "trash", ids: [session] }, false)).status, 401);
assert.equal((await post({ action: "trash", ids: [session] }, true, "https://other.example")).status, 403);
assert.equal((await post({ action: "move", ids: ["not-a-uuid"] })).status, 400);
assert.equal((await post({ action: "move", ids: [session], folderId: "bad" })).status, 400);
assert.equal((await get("?from=2026-02-30")).status, 400);
assert.equal((await get("?folder=bad")).status, 400);
assert.equal((await get("?from=2026-10-29&to=2026-10-29&search=hello&folder=inbox")).status, 200);
let call = calls.findLast((item) => item.action === "admin_sessions");
assert.equal(call.data.from, "2026-10-28T19:00:00.000Z");
assert.equal(call.data.until, "2026-10-29T19:00:00.000Z");
assert.equal(call.data.folder, "inbox");
assert.equal(call.data.search, "hello");
assert.equal((await post({ action: "move", ids: [session, session], folderId: null })).status, 200);
call = calls.findLast((item) => item.action === "admin_update");
assert.deepEqual(call.data.ids, [session]);
assert.equal(call.data.folderId, null);
assert.equal((await post({ action: "folder-create", name: "Leads" })).status, 200);
conflict = true;
assert.equal((await post({ action: "folder-create", name: "Leads" })).status, 409);
assert.equal((await post({ action: "folder-rename", name: " ", folderId: session })).status, 400);
assert.equal((await get("?session=not-a-uuid")).status, 400);
assert.equal((await get("?session=" + session)).status, 200);
console.log("PASS: owner authentication, CSRF, mutation validation, duplicate IDs/folders, date filters, private transcript access. No live data used.");
