const allowed = new Set([
  "page_view",
  "project_view",
  "project_preview",
  "whatsapp_click",
  "form_start",
  "form_step",
  "form_success",
  "form_error",
  "demo_run",
  "service_select",
]);
const details = new Set([
  "",
  "web",
  "software",
  "ai",
  "other",
  "1",
  "2",
  "3",
  "rb-heaters",
  "a-step-towards-haq",
  "findash",
  "blogify",
  "New project inquiry",
  "Customer support request",
]);
export async function POST(request) {
  try {
    const raw = await request.text();
    if (raw.length > 1024) return new Response(null, { status: 413 });
    const { name, detail = "", path = "/" } = JSON.parse(raw);
    if (
      !allowed.has(name) ||
      typeof detail !== "string" ||
      typeof path !== "string"
    )
      return new Response(null, { status: 400 });
    // Only known, non-personal labels are accepted. No query strings or visitor IDs.
    const safeDetail = details.has(detail) ? detail : "";
    const pathname = path.split("?")[0];
    const safePath =
      /^\/(?:services|projects(?:\/(?:rb-heaters|a-step-towards-haq|findash|blogify|shopedge|bizai-agent|healthtrack|finsecure|travelease))?|team|contact|tech|careers|online-coaching)?$/.test(
        pathname,
      )
        ? pathname
        : "/other";
    console.info(
      JSON.stringify({
        type: "cryvon_engagement",
        event: name,
        detail: safeDetail,
        path: safePath,
        at: new Date().toISOString(),
      }),
    );
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 400 });
  }
}
