# Couple-aware layout: tests and benchmarks

Reproducible tests for the optional couple-aware automatic layout (`couplesLayout()` in `src/js/app.js`, the setting Application settings > Appearance > Automatic layout). All data is synthetic; nothing here comes from a real family tree.

| File | Purpose |
|---|---|
| `gen_descendants.py` | Descendant trees of a given size: 1–5 children per couple, 75 % of children marry, a quarter of the spouses bring their own parents. |
| `gen_messy.py` | Families with incomplete and complex records: up to 3 partners per person with children by each (half-siblings), single recorded parent, spouses with their own parents and siblings, marriages between relatives, partners from another generation, unconnected people. |
| `layout_harness.mjs` | Runs `graphLayout()` + `alignNearbyRows()` from `src/js/app.js` in Node in `classic` or `couples` mode and prints metrics as JSON. |
| `run_benchmarks.sh` | Runs everything below. It exits non-zero if any messy tree produces errors or overlapping cards. |

Run with `sh tests/layout/run_benchmarks.sh` (Node 18+ and Python 3).

## Metrics

- **ms**: algorithm time only (`graphLayout` + `alignNearbyRows`). It does not include DOM rendering, card measurement, painting or the up to three re-layouts after measuring real card widths.
- **couplesSplit**: partners not placed next to each other (different row or more than one card apart).
- **oneToOneSplit**: the same, only for couples where neither partner has another partner.
- **offCentre**: distance between the parent couple and the middle of its children (median, 90th percentile, number of families over 60 px).
- **errors / overlaps**: missing or non-finite positions, or cards in one row closer than a card width plus the minimum gap.

## Results (2026-12-14)

Environment: Node 22.23.5, Linux, Intel Xeon 2.30 GHz (one core used), nominal card width 210 px.

### Descendant trees (seed 1)

| People | Classic ms | Couples ms | Couples split, classic / couples | Off-centre median px, classic / couples | Off-centre p90 px, classic / couples |
|---|---|---|---|---|---|
| 299 | 55 | 211 | 97 / 0 of 132 | 538 / 31 | 2,647 / 596 |
| 999 | 108 | 489 | 333 / 0 of 435 | 1,969 / 818 | 7,509 / 5,206 |
| 2,499 | 214 | 1,044 | 729 / 0 of 1,103 | 3,264 / 2,084 | 14,372 / 10,281 |
| 4,999 | 410 | 2,246 | 1,475 / 0 of 2,207 | 5,367 / 3,182 | 25,112 / 17,726 |
| 9,999 | 764 | 5,821 | 2,952 / 0 of 4,418 | 8,694 / 7,015 | 44,034 / 37,110 |

### Messy families (seeds 1–60, 60–360 people, couples mode)

- Runs with errors or overlapping cards: 0 of 60.
- Couples where neither partner has another partner: 2,759, none split.
- All partner links: 770 of 6,101 not adjacent. These are people with several partners, where at most two partners can sit directly beside them, and marriages between relatives placed in different branches.
- Slowest run: 183 ms.

## Test status

| Test | Status |
|---|---|
| Layout algorithm on synthetic trees, both modes (this folder) | PASS |
| Messy families: no errors, no overlaps (this folder) | PASS |
| Classic mode identical to unmodified 1.6.12 layout | PASS (positions compared byte for byte in development) |
| JavaScript and PHP syntax (`node --check`, `php -l`) | PASS |
| Catalogs: all 12 JSON catalogs parse, keys sorted; all 12 JS catalogs load | PASS |
| Settings card in Chromium with a simulated API: default, save, re-render, failed save, invalid values, mobile width (`tests/test_layout_mode_setting.py`) | PASS |
| Existing tests `test_relationship_geometry.cjs`, `test_relationship_line_colors.py`, `test_relationship_palette.py`, `test_relationship_print_modes.py`, `test_navigation_icon.py` | PASS |
| Saving `layout_mode` through `/api/preferences` in a live Nextcloud (PHP validation and storage) | NOT_RUN |
| Rendering in a browser (desktop, mobile, light/dark theme), card-width re-layout | NOT_RUN |
| PDF print reports with couples mode | NOT_RUN (print captures the rendered chart, so no separate code path) |
| Saved card positions after switching modes in a live installation | NOT_RUN |
| Performance on mobile devices | NOT_RUN |

## Known limitations

- Couples mode is slower than classic: about 0.5 s at 1,000 people and 2.2 s at 5,000 on the machine above, plus rendering. Phones will be slower.
- A work budget bounds the reordering on very large trees. Results stay deterministic, but those trees get less optimisation.
- A couple whose partners both have parents in the tree cannot be centred under both parent couples; each parent couple sits as close as the spacing allows.
- People with more than two partners in one generation keep at most two of them directly beside them.
