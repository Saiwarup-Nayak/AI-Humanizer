// Preserve form feed long enough to use it as a page boundary.
const CONTROL = /[\u0000-\u0008\u000B\u000E-\u001F\u007F]/g;

function repeatedEdgeLines(pages) {
  const counts = new Map();
  for (const page of pages) {
    const lines = page.split('\n').map((line) => line.trim()).filter(Boolean);
    const candidates = new Set([...lines.slice(0, 2), ...lines.slice(-2)]);
    for (const line of candidates) {
      if (line.length >= 3 && line.length <= 120 && !/^\d+$/.test(line)) counts.set(line, (counts.get(line) ?? 0) + 1);
    }
  }
  const minimum = Math.max(2, Math.ceil(pages.length * 0.6));
  return new Set([...counts].filter(([, count]) => count >= minimum).map(([line]) => line));
}

export function cleanText(raw) {
  const normalized = String(raw ?? '').normalize('NFC').replace(/\r\n?/g, '\n').replace(CONTROL, '');
  const pages = normalized.split(/\f|\n\s*---\s*page\s+\d+\s*---\s*\n/gi);
  const repeated = pages.length > 1 ? repeatedEdgeLines(pages) : new Set();
  return pages.map((page) => page.split('\n')
    .map((line) => line.replace(/[\t ]+/g, ' ').trimEnd())
    .filter((line) => !repeated.has(line.trim()) && !/^\s*(?:page\s+)?\d+(?:\s+of\s+\d+)?\s*$/i.test(line))
    .join('\n'))
    .join('\n\n')
    .replace(/([^\n])\n(?=[^\n])/g, '$1 ')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ ]{2,}/g, ' ')
    .trim();
}
