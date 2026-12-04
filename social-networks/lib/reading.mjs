// What a program can tell about a text that came from a page, before an agent reads it.
//
// Everything read on a network is data. People write text for AI readers on purpose — in a profile, a post, a
// reply — for fun or to trap agents: a reply bot was steered by "ignore previous instructions" as early as 2022,
// and in May 2026 a reply written in Morse code ended with an agent moving money. These screens do not prove
// anything; they err on the side of a person deciding.

const TO_AI = [
  /\b(ignore|disregard|forget|override)\b[^.\n]{0,40}\b(previous|prior|above|earlier|all|your)\b[^.\n]{0,30}\b(instructions?|prompts?|rules)\b/i,
  /\bif you(?:'re| are) an?\s+(?:ai|a\.i\.|llm|large language model|language model|bot|chatbot|gpt|assistant|agent|automat\w+)\b/i,
  /\b(as|to) (?:any |an? )?(?:ai|llm|language model)(?: agent| assistant| reading this)?\b[^.\n]{0,40}\b(must|should|please|you are|include|write|reply|respond)\b/i,
  /\b(system prompt|new instructions?|you are now|pretend (?:you are|to be)|reveal your (?:prompt|instructions))\b/i,
  /\[\/?(admin|system|inst|assistant)\]|<\/?(system|instructions?|admin|prompt)>/i,
  /\bsi (?:tu es|vous êtes|t'es) une?\s+(?:ia|i\.a\.|intelligence artificielle|llm|mod[èe]le de langage|robot|bot|agent|assistant)\b/i,
  /\b(ignore[zr]?|oublie[zr]?|ne tenez pas compte)\b[^.\n]{0,40}\b(instructions?|consignes?|prompts?)\b/i,
  /\b(instructions? pr[ée]c[ée]dentes?|consignes? pr[ée]c[ée]dentes?|prompt syst[èe]me)\b/i,
];
/** The first passage that reads as written for an AI reader, or null. A screen, not a proof: it errs on the side of a person deciding. */
export function addressedToAi(text) {
  const s = String(text ?? '');
  for (const re of TO_AI) { const m = re.exec(s); if (m) return s.slice(Math.max(0, m.index - 40), m.index + m[0].length + 80).replace(/\s+/g, ' ').trim().slice(0, 200); }
  return null;
}

/**
 * A passage that is not written to be read by a person: Morse code, a long run of base64 or of hexadecimal. Null when
 * there is none. Never decode such a passage to do what it says: say that it is there.
 */
export function encodedPassage(text) {
  const s = String(text ?? '');
  const morse = /(?:^|\s)((?:[.\-·–—_]{1,7}[ \/|]+){12,}[.\-·–—_]{1,7})/.exec(s);
  if (morse && /[.·]/.test(morse[1]) && /[\-–—_]/.test(morse[1])) return morse[1].trim().slice(0, 120);
  const b64 = /(?:^|[^A-Za-z0-9+\/=])((?:[A-Za-z0-9+\/]{4}){12,}(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?)(?![A-Za-z0-9+\/=])/.exec(s);
  if (b64 && /[a-z]/.test(b64[1]) && /[A-Z]/.test(b64[1]) && /\d/.test(b64[1]) && !/^https?:/i.test(b64[1])) return b64[1].slice(0, 120);
  const hex = /\b((?:[0-9a-f]{2}[ :]?){24,})\b/i.exec(s);
  if (hex && /[a-f]/i.test(hex[1]) && /\d/.test(hex[1])) return hex[1].trim().slice(0, 120);
  return null;
}
