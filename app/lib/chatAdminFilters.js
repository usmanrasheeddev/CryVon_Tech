const UUID = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
export const isChatId = (value) => typeof value === "string" && UUID.test(value);

function dateBoundary(value, nextDay = false) {
  if (!value) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error("Choose a valid date.");
  const utc = new Date(value + "T00:00:00Z");
  if (!Number.isFinite(utc.getTime()) || utc.toISOString().slice(0,10) !== value) throw new Error("Choose a valid date.");
  return new Date(utc.getTime() - 5 * 3600000 + (nextDay ? 86400000 : 0)).toISOString();
}

export function parseChatFilters(params) {
  const folder = params.get("folder") || "all";
  if (!["all", "inbox", "trash"].includes(folder) && !isChatId(folder)) throw new Error("Choose a valid folder.");
  const from = dateBoundary(params.get("from"));
  const until = dateBoundary(params.get("to"), true);
  if (from && until && from >= until) throw new Error("The end date must be on or after the start date.");
  const search = (params.get("search") || "").trim();
  if (search.length > 200) throw new Error("Search must be under 200 characters.");
  return { folder, from, until, search, sort: params.get("sort") === "oldest" ? "oldest" : "newest" };
}
