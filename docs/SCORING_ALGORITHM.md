# Scoring Algorithm

The AI-like writing score is an explainable editorial heuristic, not an AI detector and not evidence of authorship.

1. Sentence uniformity: sentence word counts produce mean, population standard deviation, and coefficient of variation (`CV = SD / mean`). For two or more sentences, `clamp((0.65 − CV) / 0.55 × 100)`. Insufficient data scores zero.
2. Vocabulary repetition: Unicode word tokens produce type-token ratio, root TTR and repeated-token share. For 20+ tokens, `clamp((0.55 − TTR) × 100 + repeatedShare × 80 − min(rootTTR, 8))`; shorter text scores zero.
3. Formulaic phrases: non-overlapping, case-insensitive matches from 50 phrases. `clamp(matches per 100 words × 30)`.

Final score: `0.40 × uniformity + 0.30 × repetition + 0.30 × phrase score`, clamped to 0–100. The default threshold 40 is an initial configurable editorial choice, not a validated scientific cutoff.

For web similarity, selected sentences and result title/snippet text are normalized. Every overlapping five-word n-gram from the submitted sentence is compared with the source snippet. `similarity = matching submitted n-grams / submitted n-grams`. A result over 0.5 is a potential match. Estimated percentage is `copied checked sentences / successfully checked sentences × 100`. With no successful checks the value is `null`, never zero. Coverage is reported separately.

Document AI scores are chunk-word-count weighted. Document similarity uses total checked and matched sentence counts rather than averaging percentages.
