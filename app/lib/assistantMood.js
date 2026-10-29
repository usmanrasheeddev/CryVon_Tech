export function isServiceProblem(text) {
  return /\b(website|site|form|payment|invoice|billing|order|checkout|project|app)\b/i.test(text)
    && /\b(error|bug|broken|issue|problem|fail\w*|complaint|miss\w*|nahi|nahin|masla|kharab)\b/i.test(text);
}

export function getAssistantMood(text, playful = false) {
  if (isServiceProblem(text) || /\b(stop roasting|stop joking|be serious|serious baat|mazak band|mazaq band|bas karo|bas kro)\b/i.test(text)) return "neutral";
  const teasing = /\b(roast\w*|insult\w*|stupid|idiot|dumb|shut up|bakwas|bakwaas|bkwas|bewaqoof|bewakoof|bewaquf|pagal|paagal|gadha|gadhay|nikamma|nalaiq|nalaik|badtameez|batameez|badtameezi|batmeezi|chutiya|chutya|bc|mc|bhos\w*|chawal|chawwal|ullu|phuddu)\b/i.test(text);
  if (teasing) return "angry";
  if (/\b(project|business|website|software|quote|proposal|budget|deadline|hire|hiring|client|course|team|founder|ceo|professional)\b/i.test(text)) return "neutral";
  if (playful || /^hi{2,}[\s!?.]*$/i.test(text) || /\b(asdf\w*|qwerty\w*|ajsd\w*)\b/i.test(text) || /[!?]{5,}/.test(text)) return "angry";
  return "neutral";
}
