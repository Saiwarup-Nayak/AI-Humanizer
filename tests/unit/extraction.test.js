import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { extractText } from '../../code/extract_text.js';

const fixture = (name) => resolve(import.meta.dirname, '..', '..', 'evidence', 'sample_documents', name);

test('extracts generated five-page DOCX', async () => {
  const text = await extractText(await readFile(fixture('five-page-sample.docx')), 'docx');
  assert.ok(text.split(/\s+/u).length > 1000); assert.match(text, /Mira Sen/);
});

test('extracts generated five-page text PDF', async () => {
  const text = await extractText(await readFile(fixture('five-page-sample.pdf')), 'pdf');
  assert.ok(text.split(/\s+/u).length > 1000); assert.match(text, /Client A/);
});

test('classifies image-only PDF and corrupted DOCX', async () => {
  await assert.rejects(extractText(await readFile(fixture('scanned-style-no-text.pdf')), 'pdf'), /SCANNED_PDF/);
  await assert.rejects(extractText(await readFile(fixture('corrupted.docx')), 'docx'), /EXTRACTION_FAILED/);
});
