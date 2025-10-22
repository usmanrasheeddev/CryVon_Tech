export function getBackendUrl() {
  const fallback = 'https://beautiful-hope-production-5cfa.up.railway.app';
  const raw = (process.env.NEXT_PUBLIC_BACKEND_URL || fallback).trim();
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withProtocol.replace(/\/$/, '');
}
