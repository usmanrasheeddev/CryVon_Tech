import { NextResponse } from "next/server";
import { randomInt, randomUUID } from "node:crypto";
import nodemailer from "nodemailer";
import { chatStorage, chatHash, makeAdminToken, validAdminToken, hashAdminPassword, verifyAdminPassword } from "../../lib/chatStorage";
import { isChatId, parseChatFilters } from "../../lib/chatAdminFilters";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const COOKIE = "cryvon_chat_admin";
const OWNER = "usmanrasheed.dev@gmail.com";
const json = (data, status = 200) => NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
function signedIn(version) {
  const response = json({ ok: true });
  response.cookies.set(COOKIE, makeAdminToken(version), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 12 * 3600 });
  return response;
}

export async function GET(request) {
  try {
    const { credentials } = await chatStorage("credentials");
    if (!validAdminToken(request.cookies.get(COOKIE)?.value, credentials?.version)) return json({ error: "Please sign in.", setupRequired: !credentials }, 401);
    const params = request.nextUrl.searchParams;
    const offset = Math.min(100000, Math.max(0, Math.trunc(Number(params.get("offset")) || 0)));
    const sessionId = params.get("session");
    if (sessionId) {
      if (!isChatId(sessionId)) return json({ error: "Invalid session" }, 400);
      return json(await chatStorage("turns", { sessionId, offset }));
    }
    let filters;
    try { filters = parseChatFilters(params); } catch (error) { return json({ error: error.message }, 400); }
    return json(await chatStorage("admin_sessions", { offset, ...filters }));
  } catch { return json({ error: "Conversation storage is unavailable. Please retry." }, 503); }
}

export async function POST(request) {
  if (request.headers.get("origin") !== request.nextUrl.origin) return json({ error: "Invalid origin" }, 403);
  let payload;
  try { payload = await request.json(); } catch { return json({ error: "Invalid request" }, 400); }
  try {
    if (["move", "trash", "restore", "folder-create", "folder-rename"].includes(payload.action)) {
      const { credentials } = await chatStorage("credentials");
      if (!validAdminToken(request.cookies.get(COOKIE)?.value, credentials?.version)) return json({ error: "Please sign in again." }, 401);
      if (payload.action.startsWith("folder-")) {
        const name = typeof payload.name === "string" ? payload.name.trim() : "";
        if (!name || name.length > 40) return json({ error: "Folder names must be 1 to 40 characters." }, 400);
        if (payload.action === "folder-rename" && !isChatId(payload.folderId)) return json({ error: "Invalid folder." }, 400);
        return json(await chatStorage("admin_folder", { name, id: payload.action === "folder-rename" ? payload.folderId : null }));
      }
      if (!Array.isArray(payload.ids) || payload.ids.length < 1 || payload.ids.length > 100 || payload.ids.some((id) => !isChatId(id))) return json({ error: "Choose 1 to 100 valid conversations." }, 400);
      if (payload.action === "move" && payload.folderId != null && !isChatId(payload.folderId)) return json({ error: "Invalid destination folder." }, 400);
      return json(await chatStorage("admin_update", { ids: [...new Set(payload.ids)], operation: payload.action, folderId: payload.folderId || null }));
    }
    if (payload.action === "logout") {
      const response = json({ ok: true });
      response.cookies.set(COOKIE, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
      return response;
    }
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (payload.action === "password-login") {
      const limit = await chatStorage("limit", { key: "password-login:" + chatHash(ip), max: 10, seconds: 900 });
      if (!limit.allowed) return json({ error: "Too many attempts. Try again in 15 minutes." }, 429);
      if (typeof payload.password !== "string" || payload.password.length > 256) return json({ error: "Invalid email or password." }, 401);
      const { credentials } = await chatStorage("credentials");
      if (!credentials) return json({ error: "Set your password first.", setupRequired: true }, 409);
      const correct = await verifyAdminPassword(payload.password, credentials.password_hash);
      if (!correct || (payload.email || "").trim().toLowerCase() !== OWNER) return json({ error: "Invalid email or password." }, 401);
      return signedIn(credentials.version);
    }
    if (payload.action === "request-code") {
      if ((payload.email || "").trim().toLowerCase() !== OWNER) return json({ error: "Use the configured owner email." }, 400);
      const { EMAIL_USER, EMAIL_PASS } = process.env;
      if (!EMAIL_USER || !EMAIL_PASS) return json({ error: "Email delivery is not configured." }, 503);
      const perIp = await chatStorage("limit", { key: "reset-ip:" + chatHash(ip), max: 5, seconds: 3600 });
      if (!perIp.allowed) return json({ error: "Too many requests. Try again in an hour." }, 429);
      const cooldown = await chatStorage("limit", { key: "reset-owner-minute", max: 1, seconds: 60 });
      const hourly = await chatStorage("limit", { key: "reset-owner-hour", max: 5, seconds: 3600 });
      if (!cooldown.allowed || !hourly.allowed) return json({ error: "A code was recently requested. Please wait before trying again." }, 429);
      const challenge = randomUUID();
      const code = String(randomInt(100000, 1000000));
      await chatStorage("login_create", { id: challenge, hash: chatHash("password-reset:" + challenge + ":" + code) });
      await nodemailer.createTransport({
        service: "gmail", auth: { user: EMAIL_USER, pass: EMAIL_PASS },
        connectionTimeout: 10000, socketTimeout: 10000,
      }).sendMail({
        from: `"CryVon Chat Admin" <${EMAIL_USER}>`, to: OWNER,
        subject: "Your CryVon admin password setup/reset code",
        text: `Your password setup/reset code is ${code}. It expires in 10 minutes and can be used once. Use it only on getcryvon.tech/chat-admin. If you did not request it, ignore this email.`,
      });
      return json({ challenge, message: "Password setup/reset code sent to " + OWNER });
    }
    if (payload.action === "reset-password") {
      const { challenge, code, password } = payload;
      if ((payload.email || "").trim().toLowerCase() !== OWNER) return json({ error: "Use the configured owner email." }, 400);
      if (!/^[a-f0-9-]{36}$/.test(challenge || "") || !/^\d{6}$/.test(code || "")) return json({ error: "Enter the six-digit code." }, 400);
      if (typeof password !== "string" || password.length < 10 || password.length > 256) return json({ error: "Choose a password between 10 and 256 characters." }, 400);
      const perIp = await chatStorage("limit", { key: "reset-verify:" + chatHash(ip), max: 15, seconds: 900 });
      if (!perIp.allowed) return json({ error: "Too many attempts. Try again later." }, 429);
      const result = await chatStorage("password_reset", {
        id: challenge, hash: chatHash("password-reset:" + challenge + ":" + code),
        passwordHash: await hashAdminPassword(password),
      });
      if (!result.ok) return json({ error: "Code is invalid, expired or has reached its attempt limit." }, 401);
      const { credentials } = await chatStorage("credentials");
      return signedIn(credentials.version);
    }
    return json({ error: "Invalid action" }, 400);
  } catch (error) {
    if (error.status === 409) return json({ error: "A folder with this name already exists." }, 409);
    return json({ error: "Could not complete this request. Please retry. Check email delivery settings if no code arrives." }, 503);
  }
}
