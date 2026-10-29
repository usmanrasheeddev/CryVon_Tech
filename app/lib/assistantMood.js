export function isServiceProblem(text) {
  return /\b(website|site|form|payment|invoice|billing|order|checkout|project|app)\b/i.test(text)
    && /\b(error|bug|broken|issue|problem|fail\w*|complaint|miss\w*|nahi|nahin|masla|kharab)\b/i.test(text);
}

const stopBanter = /\b(stop roasting|stop joking|be serious|serious baat|mazak band|mazaq band|bas karo|bas kro)\b/i;
const mentionOnly = (value) => /\b(meaning|matlab|translate|translation|what does|what is the meaning)\b/i.test(value)
  || /\b(stupid|dumb) question\b/i.test(value)
  || /\b(i am|i'm|main|mein) (?:such )?(?:an? )?(idiot|stupid|bewaqoof|bewakoof)\b/i.test(value);

export function hasDirectAbuse(text) {
  if (isServiceProblem(text) || stopBanter.test(text)) return false;
  const value = text.toLowerCase().replace(/(.)\1{2,}/g, "$1")
    .replace(/\bf[*#]+c?k\b/g, "fuck").replace(/\bsh[*#]+t\b/g, "shit");
  // Quoting a word to ask its meaning or describing oneself is not an attack.
  if (mentionOnly(value)) return false;
  const direct = value.replace(/\bdamn (good|great|nice|cool|awesome|amazing|funny|excellent)\b/g, "");
  return /\b(damn(?:ed)?|idiots?|stupid|bastards?|assholes?|arseholes?|motherfuck\w*|fuck\w*|shit\w*|bewaqoof|bewakoof|bewaquf|ullu (?:ka|da) pat{1,2}h?a|kameena|kamina|kameenay|haramzada|haraamzada|haramzaday|chutiya|chutya|(?:bhen|behen|bhain|bhn)\s*chod|ma{1,2}dar\s*chod)\b/i.test(direct);
}

export function directAbuseWarning(text) {
  return hasDirectAbuse(text) ? "Zubaan sambhaal, gaaliyan naal aqal di kami nahi lukdi. Gall karni ae te daleel le aa." : null;
}

export function getAssistantMood(text, playful = false) {
  if (isServiceProblem(text) || stopBanter.test(text) || mentionOnly(text)) return "neutral";
  if (hasDirectAbuse(text)) return "angry";
  const teasing = /\b(roast\w*|insult\w*|stupid|idiot|dumb|shut up|bakwas|bakwaas|bkwas|bewaqoof|bewakoof|bewaquf|pagal|paagal|gadha|gadhay|nikamma|nalaiq|nalaik|badtameez|batameez|badtameezi|batmeezi|chutiya|chutya|bc|mc|bhos\w*|chawal|chawwal|ullu|phuddu)\b/i.test(text);
  if (teasing) return "angry";
  if (/\b(project|business|website|software|quote|proposal|budget|deadline|hire|hiring|client|course|team|founder|ceo|professional)\b/i.test(text)) return "neutral";
  if (playful || /^hi{2,}[\s!?.]*$/i.test(text) || /\b(asdf\w*|qwerty\w*|ajsd\w*)\b/i.test(text) || /[!?]{5,}/.test(text)) return "angry";
  return "neutral";
}
