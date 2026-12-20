import { findAiPhrases } from './ai_phrases.js';

export const tokenize = (text) => (String(text).toLocaleLowerCase('en-US').match(/[\p{L}\p{N}]+(?:['’][\p{L}]+)?/gu) ?? []);
export const splitSentences = (text) => (String(text).match(/[^.!?]+(?:[.!?]+["'”’)]*|$)/gu) ?? []).map((s) => s.trim()).filter(Boolean);
const clamp = (n) => Math.min(100, Math.max(0, n));

export function scoreAiLikeWriting(text) {
  const tokens = tokenize(text); const sentenceList = splitSentences(text);
  const lengths = sentenceList.map((s) => tokenize(s).length).filter(Boolean);
  const average = lengths.length ? lengths.reduce((a, b) => a + b, 0) / lengths.length : 0;
  const deviation = lengths.length > 1 ? Math.sqrt(lengths.reduce((sum, n) => sum + (n - average) ** 2, 0) / lengths.length) : null;
  const cv = deviation === null || average === 0 ? null : deviation / average;
  const sentenceUniformityScore = cv === null ? 0 : clamp((0.65 - cv) / 0.55 * 100);
  const frequencies = new Map(); for (const token of tokens) frequencies.set(token, (frequencies.get(token) ?? 0) + 1);
  const unique = frequencies.size; const ttr = tokens.length ? unique / tokens.length : 0;
  const rootTtr = tokens.length ? unique / Math.sqrt(tokens.length) : 0;
  const repeatedShare = tokens.length ? [...frequencies.values()].filter((n) => n > 1).reduce((s, n) => s + n - 1, 0) / tokens.length : 0;
  const diversityPenalty = tokens.length < 20 ? 0 : clamp((0.55 - ttr) * 100 + repeatedShare * 80 - Math.min(rootTtr, 8));
  const phraseMatches = findAiPhrases(text);
  const phraseDensity = tokens.length ? phraseMatches.length / (tokens.length / 100) : 0;
  const formulaicPhraseScore = clamp(phraseDensity * 30);
  const score = clamp(0.4 * sentenceUniformityScore + 0.3 * diversityPenalty + 0.3 * formulaicPhraseScore);
  return { score: Number(score.toFixed(1)), components: {
    sentenceUniformity: { score: Number(sentenceUniformityScore.toFixed(1)), sentenceCount: lengths.length, averageLength: Number(average.toFixed(2)), standardDeviation: deviation === null ? null : Number(deviation.toFixed(2)), coefficientOfVariation: cv === null ? null : Number(cv.toFixed(3)), insufficientData: lengths.length < 2 },
    vocabularyRepetition: { score: Number(diversityPenalty.toFixed(1)), tokenCount: tokens.length, uniqueTokens: unique, typeTokenRatio: Number(ttr.toFixed(3)), rootTypeTokenRatio: Number(rootTtr.toFixed(3)), repeatedTokenShare: Number(repeatedShare.toFixed(3)) },
    formulaicPhrases: { score: Number(formulaicPhraseScore.toFixed(1)), count: phraseMatches.length, matches: phraseMatches.map(({ phrase }) => phrase), occurrencesPer100Words: Number(phraseDensity.toFixed(2)) },
  }, disclaimer: 'This heuristic measures selected stylistic characteristics; it cannot determine authorship or prove that AI was used.' };
}
