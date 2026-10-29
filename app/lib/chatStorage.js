import "server-only";
import { createHmac, timingSafeEqual, randomBytes, scrypt } from "node:crypto";
import { promisify } from "node:util";

const deriveKey = promisify(scrypt);
export async function hashAdminPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = await deriveKey(password, salt, 64);
  return `scrypt:${salt}:${hash.toString("hex")}`;
}

export async function verifyAdminPassword(password, stored) {
  if (!/^scrypt:[a-f0-9]{32}:[a-f0-9]{128}$/.test(stored || "")) return false;
  const [, salt, hash] = stored.split(":");
  const actual = await deriveKey(password, salt, 64);
  return timingSafeEqual(actual, Buffer.from(hash, "hex"));
}

export async function chatStorage(action, data = {}) {
  const url = process.env.CHAT_STORAGE_URL;
  const key = process.env.CHAT_STORAGE_SECRET;
  if (!url || !key) throw new Error("Chat storage not configured");
  const response = await fetch(url, {
    method: "POST", cache: "no-store",
    headers: { "Content-Type": "application/json", "x-cryvon-key": key },
    body: JSON.stringify({ action, data }), signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) { const error = new Error("Chat storage unavailable"); error.status = response.status; throw error; }
  return response.json();
}

export function chatHash(text) {
  if (!process.env.CHAT_STORAGE_SECRET) throw new Error("Chat secret not configured");
  return createHmac("sha256", process.env.CHAT_STORAGE_SECRET).update(text).digest("hex");
}

export function makeAdminToken(version) {
  const value = String(Date.now() + 12 * 60 * 60 * 1000);
  const payload = value + "." + version;
  return payload + "." + chatHash("admin-session:" + payload);
}

export function validAdminToken(token, version) {
  if (!token || !version || !process.env.CHAT_STORAGE_SECRET) return false;
  const [value, tokenVersion, signature] = token.split(".");
  if (tokenVersion !== version) return false;
  if (!/^\d{13}$/.test(value || "") || !/^[a-f0-9]{64}$/.test(signature || "")) return false;
  const expiry = Number(value);
  if (expiry < Date.now() || expiry > Date.now() + 12 * 60 * 60 * 1000) return false;
  return timingSafeEqual(Buffer.from(signature, "hex"), Buffer.from(chatHash("admin-session:" + value + "." + version), "hex"));
}
