import test from 'node:test';
import assert from 'node:assert/strict';
import { validateInput, detectSignature } from '../../code/validate_input.js';
import { cleanText } from '../../code/clean_text.js';
import { chunkText } from '../../code/chunk_text.js';
import { scoreAiLikeWriting } from '../../code/score_ai.js';
import { findAiPhrases } from '../../code/ai_phrases.js';
import { containmentSimilarity, ngrams, plagiarismPercentage } from '../../code/similarity_score.js';
import { validateRewrite } from '../../code/rewrite_validation.js';
import { mergeParagraphs } from '../../code/merge_paragraphs.js';
import { calculateDocumentScores } from '../../code/calculate_scores.js';

const base = { documentTitle: 'Fictional study', receiverName: 'Example Reader', receiverEmail: 'reader@example.invalid' };
const pdf = Buffer.from('%PDF-1.7\nbody'); const docx = Buffer.from([0x50,0x4b,0x03,0x04,1,2]);
test('validates PDF and DOCX signatures', () => { assert.equal(detectSignature(pdf), 'pdf'); assert.equal(detectSignature(docx), 'docx'); assert.equal(validateInput({ ...base, file: { buffer: pdf, fileName: 'a.pdf', mimeType: 'application/pdf' } }).valid, true); });
test('rejects invalid type, empty, oversized, invalid email, and missing fields', () => {
  assert.equal(validateInput({ ...base, file: { buffer: Buffer.from('bad'), fileName: 'a.exe', mimeType: 'x/x' } }).valid, false);
  assert.match(validateInput({ ...base, file: { buffer: Buffer.alloc(0), fileName: 'a.pdf', mimeType: 'application/pdf' } }).errors.join(' '), /empty/i);
  assert.match(validateInput({ ...base, file: { buffer: Buffer.alloc(1025), fileName: 'a.pdf', mimeType: 'application/pdf' } }, { maxFileSizeMB: 0.0005 }).errors.join(' '), /exceeds/i);
  assert.equal(validateInput({ ...base, receiverEmail: 'bad', file: { buffer: pdf, fileName: 'a.pdf', mimeType: 'application/pdf' } }).valid, false);
  assert.equal(validateInput({ file: { buffer: pdf, fileName: 'a.pdf', mimeType: 'application/pdf' } }).valid, false);
});
test('cleans whitespace, page numbers, repeated page edges and preserves Unicode/numbers/quotes', () => {
  const value = cleanText('Report Header\n“Café 42”\n1\fReport Header\n“Café 43”\n2');
  assert.doesNotMatch(value, /Report Header/); assert.match(value, /“Café 42”/); assert.match(value, /43/);
});
test('chunks in order without padding and handles short documents', () => {
  const value = chunkText('First short paragraph.\n\nSecond short paragraph.', { minChunkWords: 3, maxChunkWords: 6 });
  assert.equal(value[0].chunkId, 1); assert.match(mergeParagraphs(value), /^First/); assert.equal(chunkText('Tiny text.')[0].wordCount, 2);
});
test('scores uniform/formulaic text higher and reports components', () => {
  const formulaic = scoreAiLikeWriting('Moreover, progress matters. Furthermore, progress matters. Moreover, progress matters.');
  const varied = scoreAiLikeWriting('Stop. Rain arrived after the long meeting had ended, scattering everyone across three narrow streets.');
  assert.ok(formulaic.score > varied.score); assert.ok(formulaic.components.formulaicPhrases.count >= 2); assert.ok(formulaic.score <= 100);
});
test('phrase matches do not overlap', () => { assert.equal(findAiPhrases('A rapidly evolving landscape.', ['evolving landscape','a rapidly evolving landscape']).length, 1); });
test('five-word n-gram containment and unavailable plagiarism', () => {
  assert.equal(ngrams('one two three four five six').size, 2); assert.equal(containmentSimilarity('one two three four five', 'zero one two three four five seven'), 1); assert.equal(plagiarismPercentage(0, 0), null);
});
test('rewrite validation preserves numbers, names, quotations and length', () => {
  const source = 'Mira Sen recorded 42 items on 12 March 2025. “Keep this note,” she said.';
  assert.equal(validateRewrite(source, source).valid, true); assert.equal(validateRewrite(source, 'Mira recorded some items.').valid, false);
});
test('aggregates AI by word count and plagiarism by checked sentence counts', () => {
  const chunks = [{ wordCount: 100, originalAiScore: 20, currentAiScore: 10, originalPlagiarismResult: {checkedSentences:2,copiedSentences:1,uncheckedSentences:0}, currentPlagiarismResult:{checkedSentences:1,copiedSentences:0,uncheckedSentences:1} }, { wordCount:300, originalAiScore:60,currentAiScore:40, originalPlagiarismResult:{checkedSentences:2,copiedSentences:0,uncheckedSentences:0},currentPlagiarismResult:{checkedSentences:2,copiedSentences:1,uncheckedSentences:0} }];
  const scores = calculateDocumentScores(chunks); assert.equal(scores.originalAiScore, 50); assert.equal(scores.originalPlagiarismScore, 25); assert.equal(scores.finalPlagiarismScore, 33.3); assert.equal(scores.finalPlagiarism.incomplete, true);
});
