export function trackEvent(name, detail = "") {
  if (typeof window === "undefined" || navigator.doNotTrack === "1") return;
  const payload = JSON.stringify({
    name,
    detail,
    path: window.location.pathname,
  });
  window.dispatchEvent(
    new CustomEvent("cryvon:engagement", { detail: { name, detail } }),
  );
  try {
    if (
      navigator.sendBeacon?.(
        "/api/events",
        new Blob([payload], { type: "application/json" }),
      )
    )
      return;
    void fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* Analytics must never interrupt a visitor. */
  }
}
