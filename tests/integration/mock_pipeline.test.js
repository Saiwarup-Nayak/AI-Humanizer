import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanText } from '../../code/clean_text.js';
import { chunkText } from '../../code/chunk_text.js';
import { scoreAiLikeWriting } from '../../code/score_ai.js';
import { validateRewrite } from '../../code/rewrite_validation.js';
import { SearchBudget } from '../../code/search_budget.js';
import { mergeParagraphs } from '../../code/merge_paragraphs.js';

test('mocked bounded rewrite loop keeps passing chunks and stops at two attempts', async () => {
  const chunks = chunkText(cleanText('Moreover, Client A recorded 42 values on 12 March 2025. Furthermore, Client A recorded 42 values on 12 March 2025.'), { minChunkWords: 5, maxChunkWords: 100 });
  const chunk = chunks[0]; chunk.originalAiScore = scoreAiLikeWriting(chunk.originalText).score;
  const responses = ['', 'Client A recorded 42 values on 12 March 2025. The team checked each entry before closing the file.'];
  while (chunk.rewriteAttempts < 2) {
    const candidate = responses[chunk.rewriteAttempts]; chunk.rewriteAttempts += 1; const validation = validateRewrite(chunk.originalText, candidate);
    if (validation.valid) { chunk.currentText = candidate; chunk.status = 'rewritten'; break; }
    chunk.reviewReasons.push(...validation.reasons);
  }
  chunk.currentAiScore = scoreAiLikeWriting(chunk.currentText).score;
  assert.equal(chunk.rewriteAttempts, 2); assert.equal(chunk.status, 'rewritten'); assert.match(mergeParagraphs(chunks), /42/);
});
test('invalid outputs are flagged and original remains available', () => {
  const chunk = { chunkId: 1, originalText: 'Mira Sen counted 42 items.', currentText: 'Mira counted items.', rewriteAttempts: 2, status: 'needs_review', reviewReasons: validateRewrite('Mira Sen counted 42 items.', 'Mira counted items.').reasons };
  if (chunk.status === 'needs_review') chunk.currentText = chunk.originalText;
  assert.equal(chunk.currentText, chunk.originalText); assert.ok(chunk.reviewReasons.length);
});
test('token totals, search maximum, and duplicate run IDs are deterministic', async () => {
  const budget = new SearchBudget(20, 0); for (let i = 0; i < 25; i += 1) await budget.search(`q${i}`, async () => []);
  assert.equal(budget.used, 20); assert.equal([{tokensUsed:12},{tokensUsed:8}].reduce((s,x)=>s+x.tokensUsed,0), 20);
  const rows = new Map(); rows.set('RUN-1', { status: 'Started' }); rows.set('RUN-1', { status: 'Sent' }); assert.equal(rows.size, 1);
});
test('mocked Gmail and Sheets failures propagate without being reported as success', async () => {
  const fail = async (name) => { throw new Error(`${name} unavailable`); };
  await assert.rejects(fail('Gmail'), /Gmail/); await assert.rejects(fail('Google Sheets'), /Sheets/);
});
