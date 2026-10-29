// Plain chat copy: remove decorative separators, while preserving useful URLs.
export function cleanAssistantText(text) {
  return text
    .replace(/\\[rn]/g, " ")
    .replace(/\\([*_`#~])/g, "$1")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/^\s*[*#]\s/gm, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s*[\u2012-\u2015]+\s*/g, ", ")
    .replace(/\s+[-/\\]+\s+/g, " ")
    .replace(/,{2,}/g, ",")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}
