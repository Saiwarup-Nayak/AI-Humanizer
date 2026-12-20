export const AI_PHRASES = [
  'delve into','in today\'s fast-paced world','it is important to note','a testament to','in conclusion','furthermore','moreover','a comprehensive approach','navigate the complexities','unlock the potential','a rapidly evolving landscape','plays a crucial role','it is worth noting','in the realm of','a multifaceted approach','at the forefront of','seamlessly integrate','transformative power','ever-evolving landscape','pave the way','shed light on','a myriad of','holistic approach','game-changing','robust framework','leverage the power','foster a culture','valuable insights','key takeaway','underscores the importance','embark on a journey','rich tapestry','intricate interplay','profound impact','serves as a reminder','cannot be overstated','dynamic landscape','new era of','cornerstone of','driving force behind','in the digital age','offers a glimpse into','revolutionize the way','harness the potential','critical role in shaping','stands as a beacon','meaningful and impactful','elevate your','realm of possibilities','strategic imperative'
];

export function findAiPhrases(text, phrases = AI_PHRASES) {
  const lower = String(text).toLocaleLowerCase('en-US');
  const candidates = [];
  for (const phrase of [...phrases].sort((a, b) => b.length - a.length)) {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    for (const match of lower.matchAll(new RegExp(`\\b${escaped}\\b`, 'gu'))) candidates.push({ phrase, index: match.index, end: match.index + match[0].length });
  }
  candidates.sort((a, b) => a.index - b.index || b.end - a.end);
  const accepted = [];
  for (const item of candidates) if (!accepted.some((seen) => item.index < seen.end && item.end > seen.index)) accepted.push(item);
  return accepted;
}
