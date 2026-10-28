import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

export async function chatStorage(action, data = {}) {
  const url = process.env.CHAT_STORAGE_URL;
  const key = process.env.CHAT_STORAGE_SECRET;
  if (!url || !key) throw new Error("Chat storage not configured");
  const response = await fetch(url, {
    method: "POST", cache: "no-store",
    headers: { "Content-Type": "application/json", "x-cryvon-key": key },
    body: JSON.stringify({ action, data }), signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error("Chat storage unavailable");
  return response.json();
}

export function chatHash(text) {
  if (!process.env.CHAT_STORAGE_SECRET) throw new Error("Chat secret not configured");
  return createHmac("sha256", process.env.CHAT_STORAGE_SECRET).update(text).digest("hex");
}

export function makeAdminToken() {
  const value = String(Date.now() + 12 * 60 * 60 * 1000);
  return value + "." + chatHash("admin-session:" + value);
}

export function validAdminToken(token) {
  if (!token || !process.env.CHAT_STORAGE_SECRET) return false;
  const [value, signature] = token.split(".");
  if (!/^\d{13}$/.test(value || "") || !/^[a-f0-9]{64}$/.test(signature || "")) return false;
  const expiry = Number(value);
  if (expiry < Date.now() || expiry > Date.now() + 12 * 60 * 60 * 1000) return false;
  return timingSafeEqual(Buffer.from(signature, "hex"), Buffer.from(chatHash("admin-session:" + value), "hex"));
}
