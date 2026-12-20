export class SearchBudget {
  constructor(maximum = 20, reserve = 6) { this.maximum = maximum; this.reserve = reserve; this.used = 0; this.cache = new Map(); }
  remaining() { return Math.max(0, this.maximum - this.used); }
  canSearch(phase = 'original') { return this.remaining() > (phase === 'original' ? this.reserve : 0); }
  async search(query, searchFn, phase = 'original') {
    const key = query.toLocaleLowerCase('en-US').replace(/\s+/g, ' ').trim();
    if (this.cache.has(key)) return { ...this.cache.get(key), cached: true };
    if (!this.canSearch(phase)) return { ok: false, unchecked: true, reason: 'Search budget exhausted.', results: [] };
    this.used += 1;
    try { const value = { ok: true, results: await searchFn(query), cached: false }; this.cache.set(key, value); return value; }
    catch (error) { return { ok: false, unchecked: true, reason: `Search failed: ${error.message}`, results: [] }; }
  }
}
