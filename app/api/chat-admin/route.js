import { NextResponse } from "next/server";
import { randomInt, randomUUID } from "node:crypto";
import nodemailer from "nodemailer";
import { chatStorage, chatHash, makeAdminToken, validAdminToken } from "../../lib/chatStorage";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const COOKIE = "cryvon_chat_admin";
const json = (data, status = 200) => NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });

export async function GET(request) {
  if (!validAdminToken(request.cookies.get(COOKIE)?.value)) return json({ error: "Please sign in." }, 401);
  try {
    const params = request.nextUrl.searchParams;
    const offset = Math.min(100000, Math.max(0, Number(params.get("offset")) || 0));
    const sessionId = params.get("session");
    if (sessionId) {
      if (!/^[a-f0-9-]{36}$/.test(sessionId)) return json({ error: "Invalid session" }, 400);
      return json(await chatStorage("turns", { sessionId, offset }));
    }
    return json(await chatStorage("sessions", { offset }));
  } catch { return json({ error: "Conversation storage is unavailable. Please retry." }, 503); }
}

export async function POST(request) {
  if (request.headers.get("origin") !== request.nextUrl.origin) return json({ error: "Invalid origin" }, 403);
  let payload;
  try { payload = await request.json(); } catch { return json({ error: "Invalid request" }, 400); }
  try {
    if (payload.action === "logout") {
      const response = json({ ok: true });
      response.cookies.set(COOKIE, "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 0 });
      return response;
    }
    if (payload.action === "request-code") {
      const { EMAIL_USER, EMAIL_PASS, TO_EMAIL } = process.env;
      if (!EMAIL_USER || !EMAIL_PASS || !TO_EMAIL) return json({ error: "Owner email is not configured." }, 503);
      const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
      const perIp = await chatStorage("limit", { key: "admin-ip:" + chatHash(ip), max: 5, seconds: 3600 });
      if (!perIp.allowed) return json({ error: "Too many login requests. Try again in an hour." }, 429);
      const cooldown = await chatStorage("limit", { key: "admin-owner-minute", max: 1, seconds: 60 });
      const hourly = await chatStorage("limit", { key: "admin-owner-hour", max: 5, seconds: 3600 });
      if (!cooldown.allowed || !hourly.allowed) return json({ error: "A code was recently requested. Please wait before trying again." }, 429);
      const challenge = randomUUID();
      const code = String(randomInt(100000, 1000000));
      await chatStorage("login_create", { id: challenge, hash: chatHash(challenge + ":" + code) });
      await nodemailer.createTransport({
        service: "gmail", auth: { user: EMAIL_USER, pass: EMAIL_PASS },
        connectionTimeout: 10000, socketTimeout: 10000,
      }).sendMail({
        from: `"CryVon Chat Admin" <${EMAIL_USER}>`, to: TO_EMAIL,
        subject: "Your CryVon conversation admin login code",
        text: `Your login code is ${code}. It expires in 10 minutes and can be used once. If you did not request it, ignore this email.`,
      });
      return json({ challenge, message: "Code sent to the website owner's configured inbox." });
    }
    if (payload.action === "verify") {
      const { challenge, code } = payload;
      if (!/^[a-f0-9-]{36}$/.test(challenge || "") || !/^\d{6}$/.test(code || "")) return json({ error: "Enter the six-digit code." }, 400);
      const result = await chatStorage("login_verify", { id: challenge, hash: chatHash(challenge + ":" + code) });
      if (!result.ok) return json({ error: "Code is invalid, expired or has reached its attempt limit." }, 401);
      const response = json({ ok: true });
      response.cookies.set(COOKIE, makeAdminToken(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 12 * 3600 });
      return response;
    }
    return json({ error: "Invalid action" }, 400);
  } catch { return json({ error: "Could not complete this request. Please retry. Check the website owner's email setup if no code arrives." }, 503); }
}
