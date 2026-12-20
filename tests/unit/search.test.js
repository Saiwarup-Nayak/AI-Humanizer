import test from 'node:test';
import assert from 'node:assert/strict';
import { SearchBudget } from '../../code/search_budget.js';
import { checkPlagiarism } from '../../code/plagiarism_check.js';

test('search budget caches queries and never exceeds maximum', async () => {
  const budget = new SearchBudget(2, 0); let calls = 0; const fn = async () => { calls += 1; return []; };
  await budget.search('same', fn); await budget.search('same', fn); await budget.search('new', fn); const denied = await budget.search('third', fn);
  assert.equal(calls, 2); assert.equal(budget.used, 2); assert.equal(denied.unchecked, true);
});
test('original phase preserves post-rewrite reserve', async () => {
  const budget = new SearchBudget(3, 1); const fn = async () => [];
  await budget.search('a', fn, 'original'); await budget.search('b', fn, 'original'); const denied = await budget.search('c', fn, 'original');
  assert.equal(denied.unchecked, true); assert.equal(budget.remaining(), 1);
});
test('disabled and failed search never produce fake zero', async () => {
  const text = 'The controller sampled exactly seventy fictional thermal sensors during the carefully documented harbour calibration trial.';
  const disabled = await checkPlagiarism(text, { enabled: false }); assert.equal(disabled.score, null); assert.equal(disabled.incomplete, true);
  const failed = await checkPlagiarism(text, { enabled: true, budget: new SearchBudget(), searchFn: async () => { throw new Error('offline'); } }); assert.equal(failed.score, null); assert.equal(failed.checkedSentences, 0);
});
test('matching snippets produce checked plagiarism result', async () => {
  const text = 'The controller sampled exactly seventy fictional thermal sensors during the carefully documented harbour calibration trial.';
  const result = await checkPlagiarism(text, { budget: new SearchBudget(), searchFn: async () => [{ title: 'Archive', url: 'https://example.invalid/source', description: text }] });
  assert.equal(result.score, 100); assert.equal(result.matchedSources.length, 1);
});
