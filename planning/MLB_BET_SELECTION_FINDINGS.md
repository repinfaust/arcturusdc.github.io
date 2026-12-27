# MLB bet-selection — FINDINGS

_Live document. Each entry is dated and additive. Nothing here amends
`MLB_FILTER_REGISTRATION.md`, which is frozen._

---

## PURPOSE (restated 2026-09-10, binding on every entry below)

**This is a proof of concept. It is not a plan to bet, and not a plan to stake meaningful
money — no life savings, no meaningful bankroll, on any gate outcome.**

It is (a) a research instrument on whether pre-game information movement is exploitable at
real prices, (b) a reusable methods asset — pre-registration, no-leakage rigour,
fail-closed collection — which has already killed the 2025 "61.5%" leakage mirage and caught
four production bugs, and (c) **possibly, entirely TBD, a tool for _avoiding_ poor bets
rather than placing good ones.** That last use is undecided.

Its value does not depend on finding an edge. **No edge, do not bet** remains the most
likely honest outcome and is a success.

**Nothing below is a benchmark or a floor to improve on.** The figure that best represents
the project's value is `F0_all` = 51.5% over 281 games — the vig landing within ~0.1pp of
theory, which is what tells you the instrument is calibrated.

---

## 2026-09-10 — Exploratory sandbox scoring (pre-registration games only)

**Status: NO GATE EVALUATED. NO BET AUTHORISED. F2's forward test remains intact
and unspent.**

### What was scored, and what was deliberately not

Scored: the 315 EV-gradeable games finalizing **on or before 2026-08-16** — the
pre-registration sandbox, which `MLB_FILTER_REGISTRATION.md` §1 permanently excludes
from gate evaluation. These are the games that calibrated θ and φ scale.

**Not scored, not read, not computed:** any correctness value, win rate, or P&L on the
post-registration window (games finalizing 2026-08-17 or later). The scoring script
applies a hard date filter (`date <= '2026-08-16'`) and never queries beyond it.

**Why the distinction is the whole point.** The primary filter `F2_pmove` can be
evaluated exactly once against gate 3. If an interim forward result is computed, every
subsequent decision about F2 is made by a researcher who has seen it, and the forward
test is destroyed — this is spec §4's pre-registration rule and registration §0's
amendment rule. The sandbox costs nothing because it can never satisfy a gate.

### Context: why this was run now

David asked for a season-close review, recalling an agreement that season-end would be
sufficient. Registration §5 says "season-end at the earliest, and realistically 2027 for
gate 3" — the earliest moment scoring becomes *permissible*, not the moment the sample
becomes *sufficient*. The ambiguity is genuine and is recorded here so it is not
re-litigated from memory. Resolution: sandbox scored, forward window untouched.

### Sample

| | |
|---|---|
| Sandbox date range | 2026-07-18 → 2026-08-16 |
| EV-gradeable games in sandbox | 315 |
| Resolvable (both opener + T-2h snapshots matched) | 281 |
| Unresolvable | 34 (10.8%) — see Data quality below |

`P(Over)` computed at full precision via `impliedOverProb(overDec, underDec)` on
snapshot consensus prices, never from the 2dp-rounded `pOver` field, per registration §2.
Frozen thresholds applied unchanged: θ = 0.0274, φ = 0.0196.

### Correct-side accuracy, T-2h pick (breakeven 52.4% at -110)

| filter | selected | graded | pushes | win% | 95% CI (Wilson) |
|---|---|---|---|---|---|
| `F0_all` | 281 | 268 | 13 | 51.5% | 45.5 – 57.4 |
| `F1_revision` | 123 | 117 | 6 | 54.7% | 45.7 – 63.4 |
| **`F2_pmove` (PRIMARY)** | 58 | 55 | 3 | 50.9% | 38.1 – 63.6 |
| `F3_pitcher` | 6 | 6 | 0 | 33.3% | 9.7 – 70.0 |
| `F4_conf` | 55 | 53 | 2 | 60.4% | 46.9 – 72.4 |
| `F5_combo` | 23 | 22 | 1 | 63.6% | 43.0 – 80.3 |

**Every 95% CI lower bound is below 52.4%.** Gate 3 fails for all six filters on this
sample, before any other consideration.

### Realized P&L, flat 1u, at real prices after vig

| filter | bets | worst | consensus | best | mean dec (cons) | ROI% (cons) |
|---|---|---|---|---|---|---|
| `F0_all` | 281 | -14.39 | -10.67 | -5.66 | 1.865 | -3.80 |
| `F1_revision` | 123 | +0.69 | +2.31 | +4.72 | 1.866 | +1.88 |
| **`F2_pmove`** | 58 | -3.91 | -3.32 | -2.17 | 1.848 | -5.72 |
| `F3_pitcher` | 6 | -2.38 | -2.37 | -2.34 | 1.852 | -39.50 |
| `F4_conf` | 55 | +4.93 | +5.47 | +6.68 | 1.827 | +9.95 |
| `F5_combo` | 23 | +3.30 | +3.55 | +4.05 | 1.825 | +15.43 |

### Stability (held-out split, gate 4 in form only)

Split date 2026-08-04.

| filter | H1 n | H1 win% | H1 pnl | H2 n | H2 win% | H2 pnl |
|---|---|---|---|---|---|---|
| `F0_all` | 126 | 51.6% | -4.52 | 142 | 51.4% | -6.15 |
| `F1_revision` | 47 | 59.6% | +5.28 | 70 | 51.4% | -2.97 |
| **`F2_pmove`** | 19 | 42.1% | -4.38 | 36 | 55.6% | +1.06 |
| `F3_pitcher` | 5 | 20.0% | -3.20 | 1 | 100.0% | +0.83 |
| `F4_conf` | 23 | 60.9% | +2.55 | 30 | 60.0% | +2.92 |
| `F5_combo` | 10 | 70.0% | +2.77 | 12 | 58.3% | +0.78 |

### Findings

**1. The null benchmark behaves exactly as theory predicts, and this is the most
informative number in the report.** `F0_all` at 51.5% and -3.80% ROI over 281 games is
the vig arriving almost precisely where it should. This is evidence the *instrument* is
sound — prices, grading, and EV computation are internally consistent. It is not
evidence about any edge.

**2. The primary filter looks poor, and this must change nothing.** `F2_pmove` at 50.9%,
CI 38.1–63.6, -3.32u. That interval spans nearly every hypothesis worth holding, so it is
not evidence F2 is bad — it is evidence 55 games says almost nothing. Per registration §0,
a "better" variant suggested by a poor result is a **new** filter with a **new**
registration date. **F2 remains PRIMARY and remains frozen for 2027.**

**3. `F1_revision` profits at every price variant but fails on stability.** 54.7% over
117 graded games — the largest sample of the three positive-looking filters — and positive
at worst (+0.69), consensus (+2.31) and best (+4.72). But CI lower bound 45.7%, and the
split is unfavourable: 59.6% / +5.28 in H1 collapsing to 51.4% / -2.97 in H2. The apparent
edge lives entirely in the first half of the window. Gate 4 would not pass on this
evidence even if gate 3 could.

**4. F1 and F2 disagree, and that disagreement is worth recording before it matters.**
Both operationalise the same premise — pre-game information arrival moves the price.
Registration §2 notes F1 is the coarser proxy (a side flip is a large move, but a large
move need not flip the side). In the sandbox F1 reads 54.7% and profitable while F2 reads
50.9% and negative. Their CIs overlap almost entirely and both sit on calibration games,
so nothing should be read into it. **Recorded now because of what happens later:** if F2
comes back weak in 2027 while F1 again looks strong, swapping the primary at that point
would convert the forward test into a backfit. The temptation is foreseeable, so it is
written down while nothing is at stake.

**5. `F4_conf` and `F5_combo` are the eye-catching numbers and are the least
trustworthy.** F4 at 60.4% with +9.95% ROI, stable across the split (60.9% / 60.0%);
F5 at 63.6% with +15.43% ROI. Both have CI lower bounds below breakeven (46.9%, 43.0%),
both sit on the sample the thresholds were calibrated on — the sample where a filter is
most likely to flatter itself — and both are exploratory-only, carrying a
Bonferroni-corrected threshold of 0.05/5 = 0.01 that neither approaches. `F3_pitcher` at
n=6 is uninterpretable, as registration §2 predicted.

**6. Realised selectivity is on design.** F2 selected 20.6% of sandbox games (58/281)
against a ~20% target. In the post-registration window (selection counts only, no scoring)
F2 selects 61 of 278, 21.9%. The September distribution shift the registration warned
about has not materialised as of 2026-09-10.

### Data quality — open item

Snapshot matching is by exact `capturedAtIso` equality between the pick record and the
snapshot document. This fails to resolve:

| window | unresolvable | of | rate |
|---|---|---|---|
| Sandbox (≤ 2026-08-16) | 34 | 315 | 10.8% |
| Forward (≥ 2026-08-17) | 21 | 278 | 7.6% |

~9% overall. **Cause not yet established** — this may be the matching method rather than
missing data. Must be diagnosed before any gate evaluation: silently dropping ~9% of games
would bias the selected set in an unknown direction. No code changed for this yet.

### Forward-window status (counts only — no scoring performed)

| | |
|---|---|
| Post-registration EV-gradeable games | 278 |
| F2 selections | 61 (21.9%) |
| Gate 3 target | ~250+ |
| Accrual rate | ~2.6 F2 selections / slate-day |
| Remaining slate-days needed | ~73 |

Regular season ends within weeks; postseason is a handful of games/day. **This does not
conclude in 2026.** Accumulation resumes April 2027, exactly as registration §1 predicted.

### Answer to a direct question asked 2026-09-10

David asked, plainly: do we have — or will we have with x more games — grounding to model
additional data points/factors with a view to increasing profitability from these
benchmarks?

**No, and more games alone will not change it.** Two parts:

- **Sample.** Distinguishing a 55% filter from breakeven with a CI clearing 52.4% needs
  ~250–400 selected bets; a 53% edge needs well over a thousand. That is the easy half,
  and it is answered by time.
- **What the data can support.** The collector stores the market's own price at two
  moments plus the final total. There is no team-rate model, pitcher model, bullpen, park,
  lineup or weather data in this repo. D-SITE-007 already tested team rates and
  as-of-date pitcher form against a real closing line on 2,319 games (2024) and got ~50%,
  with the apparent pitcher signal proven to be look-ahead leakage. Modelling additional
  factors is **not an extension of what is running** — it is a different project requiring
  data the collector does not gather. More snapshots of the same two prices sharpen the
  estimate of how well the market prices itself; they can never say whether park or
  bullpen usage adds anything.

**On the word "benchmarks".** F1 54.7%, F4 60.4%, F5 63.6% are **not** benchmarks and must
not be treated as a floor to improve on. Every one has a CI lower bound below breakeven,
all sit on calibration games, and F1's edge lives in one half of the window. Treating them
as a floor is precisely the error that produced the 2025 "61.5%" mirage (D-SITE-007). The
only defensible benchmark here is `F0_all` at 51.5% — the vig, where theory says it
should be.

**The productive path, if factors are to be tested,** is not more of this collector. It is
choosing the factors, specifying them, and establishing whether they can be sourced
as-of-date without leakage — a new registration with a new date, scoped deliberately
rather than grown out of these results.

**Standing position unchanged: no bet until the project's end point and all five gates
pass on the primary filter.**

---

## 2026-09-10 (same day, later) — `F4b_conf` registered as a second primary

Following the review above, David directed that F4's cross-split stability (60.9% H1 /
60.0% H2) warrants its own clean forward test rather than being either bet or discarded.

**Registered:** `F4b_conf`, `abs(P(Over)@T-2h − 0.5) >= 0.0222`, second primary, evaluated
only on games finalizing **2026-09-11 or later**. Full terms in
`MLB_FILTER_REGISTRATION.md` amendment section (A0–A5).

**φ_b = 0.0222 is NOT the old φ = 0.0196, deliberately.** The old value was calibrated on
games that have now been scored, so re-registering it would freeze a threshold chosen partly
in knowledge of its performance. φ_b was recalibrated on the 278 post-registration games
(2026-08-17 → 2026-09-10) reading **the predictor distribution only** — no correctness, no
win rate, no P&L — at the same p80 target percentile carried over unchanged, so no search
over percentiles occurred. Those 278 games are now spent as F4b's calibration set and are
excluded from its evaluation window.

**Two primaries now run in parallel** on disjoint windows and disjoint calibration sets:
`F2_pmove` (from 2026-08-17) and `F4b_conf` (from 2026-09-11). Two independent experiments,
not two draws from one sample, so no Bonferroni correction applies between them. A gate
outcome for one says nothing about the other, and they must not be traded off against each
other after the fact.

**Timeline:** F4b selects ~21.2% (59 of 278 on the calibration window), ~2.5 selections per
slate-day, so gate 3's ~250+ needs ~100 slate-days. Like F2, **it does not conclude in
2026**; meaningful accumulation begins April 2027.

**Incidental data-quality finding.** All 278 post-registration games resolved a T-2h
snapshot during φ_b calibration. The 21 unresolvable games reported above therefore fail on
the **opener** side, not T-2h. This narrows the open ~9% matching issue to opener-snapshot
matching specifically and is the place to start when diagnosing it.

---

## 2026-09-26 — Collector health check (no scoring performed)

**Status: NO GATE EVALUATED. NO FORWARD-WINDOW CORRECTNESS, WIN RATE OR P&L COMPUTED.**
All queries below read price, timing and provenance fields only.

### Healthy

- All six MLB functions deployed; every one ran on 2026-09-26.
- `mlb_meta/collector`: last run 19:00Z (`cron: 13 games, 0 rejected, 0 unmatched`),
  `lastError: null` since 2026-07-31, finalize 07:30Z (17 games), 135 odds credits remaining
  at ~9/day.
- Every gamePk-linked game 09-12 → 09-25 has opener + close and finalized.
- Since 2026-08-04, **0 of 15,171** non-burst snapshots carry `gamePk: null` — the D-SITE-011
  fix is working on the paths it was deployed to.

### Fault 1 — D-SITE-011 orphaning persists via the burst path (root cause established)

45 `mlb_games` docs have no `gamePk`; 31 were created after the 2026-08-03 fix (08-03 ×6,
08-10 ×4, 08-14 ×1, 08-17 ×3, 08-24 ×4, 08-31 ×5, 09-14 ×4, 09-21 ×10), plus 8 with no
`date` at all (not yet examined). Signature is identical to D-SITE-011: slug id, filed under
the collection date, first pitch 1–2 days later.

**Every orphan snapshot carries `trigger: 'burst:material_event'`** (135 null-gamePk burst
snapshots in total). The burst is fired from inside `pollGameDataImpl`
(`functions/mlb/service.js:540`), so it executes whatever `snapshotLinesImpl` is bundled in
the **`mlbPollGameData` deployment — last updated 2026-07-18T19:10Z**, 16 days before the
D-SITE-011 fix (`a599afc`, 2026-08-03). The 08-03 deploy covered the snapshot, close and
T-2h functions only. Production therefore runs two versions of `snapshotLinesImpl`; the
stale one fails open.

**Impact on the study (measured, same day):** orphans are never finalized or graded, so no
pick or EV is corrupt. Of the 26 post-registration orphans, every one maps to a real gamePk
doc that is final and `evGradeable`. **21 of those real games got their opener at or
before the orphan's time**, so they were unaffected. **5 had their opener captured
0.5–1.0 h late:**

| played | game | gamePk | opener lag | opener line vs orphan |
|---|---|---|---|---|
| 2026-08-25 | Astros @ Yankees | 823505 | 0.5 h | same |
| 2026-08-25 | Royals @ Blue Jays | 822773 | 0.5 h | same |
| 2026-08-25 | Dodgers @ Braves | 824881 | 0.5 h | +0.25 |
| 2026-08-25 | Brewers @ Mets | 823585 | 0.5 h | same |
| 2026-09-15 | Brewers @ Pirates | 823333 | 1.0 h | same |

The earlier guess that this might explain the ~9% opener-matching issue is **not supported**:
5 games cannot account for 21 forward-window failures. Recurs mostly on Mondays. Separately,
8 docs have numeric gamePk-style ids but no `gamePk`, `date`, first pitch or opener. They look
like status-only stubs; they have not been examined further and are excluded by `gamePk: null`.

**Resolution (David, 2026-09-26, D-SITE-030):** all six MLB functions redeployed as one
bundle at 19:26Z. Orphan data documented, not repaired: rewriting the 5 openers would alter F2
inputs after registration.

This is the same lesson as the 2026-07-28 drift finding: source review cannot show what is
deployed. A partial `--only` deploy leaves every other function on its old bundle.

### Fault 2 — T-2h misses, 09-12 → 09-25: 22 games, two causes, one real

| cause | games | status |
|---|---|---|
| Market exactly even at the chosen T-2h snapshot (`overDec === underDec`) → `buildPick` returns no side (`service.js:93-94`) | 15 | **By design, not a bug.** No side exists to grade. Consistent with the registration's eligibility rule (`evGradeable`). |
| No snapshot in the 100–140 min window | 7 | **Real gap.** All are 13:10–13:37 ET first pitches. Their window opens ~11:10 ET; `mlbT2hCheck` runs `*/15 12-23` ET, so it cannot fire in time. The comment in `functions/index.js` claiming 13:05 coverage is wrong. |

The 7 are a **systematic** exclusion of early day games from the eligible population, not
random loss. It must be fixed, or accounted for, before any gate evaluation. **Fixed 2026-09-26 (D-SITE-030):** the check now runs `*/15 9-23` ET; the earliest regular slot (12:10 ET) has its window open at 09:50. Widening the
cron changes who is eligible but no filter, threshold or gate. It should still be recorded
as a dated, additive note against both registrations, not applied silently.

**Correction to the same-day verbal report:** 14 games were first described as "T-2h taken
but no pick, undiagnosed" and orphans as "no snapshots". Both were wrong. The first set is
the even-market case above. The second came from querying a non-existent collection
(`mlb_snapshots` rather than `mlb_line_snapshots`).

### Forward-window counts (no scoring)

| | eligible games (final, `t2hPick.evGradeable`) |
|---|---|
| F2 window (≥ 2026-08-17) | 457 |
| F4b window (≥ 2026-09-11) | 175 |

Filter selection counts were **not** computed. At the observed ~21–22% selection rates, they
imply roughly 100 F2 and 37 F4b selections — against ~250+ each for gate 3. Neither
concludes in 2026.

---

## 2026-11-11 — Season-1 close review (no scoring performed)

**Status: NO GATE EVALUATED. NO FORWARD-WINDOW CORRECTNESS, WIN RATE OR P&L COMPUTED.**
The review script read predictor prices, timestamps and metadata only — `correct`, win
rate and P&L were never queried on any game finalizing on or after 2026-08-17. Both
forward tests remain unspent.

### Where the season ended (verified live)

- **1,023 finalized games**, 2026-07-18 → **2026-10-28** (Jul 205 / Aug 414 / Sep 364 /
  Oct 32, postseason included). Last finalized game 2026-10-28.
- **Collector idle and healthy.** Crons still fire daily; the free schedule gate spends
  nothing (`lastRunNote: "no games today — no credit spent"`, `oddsCalls: 0` on
  2026-11-11). 233 odds credits remaining; `lastError` null since 2026-07-31. The
  offseason idle check required by `MLB_2027_FOLLOWON_SPEC.md` §9 is **passing** — no
  shutoff work needed.

### Forward-window counts at season close (counts only — no scoring)

| | `F2_pmove` (≥ 2026-08-17) | `F4b_conf` (≥ 2026-09-11) |
|---|---|---|
| Eligible (final, `t2hPick.evGradeable`) | 519 | 237 |
| Resolvable (snapshots matched) | 477 | 237 |
| **Selections** | **132 (27.7% of resolvable)** | **23 (9.7%)** |
| Design selectivity | ~20% | ~21.2% |
| Gate-3 target | ~250+ | ~250+ |

Method: full-precision `impliedOverProb` on snapshot consensus prices, exact
`capturedAtIso` matching, frozen θ = 0.0274 / φ_b = 0.0222 — per registration §2/A1.
**Caveat:** computed by a fresh read-only script, not cross-validated against the
2026-09-10 scratch scorer. Treat exact figures as provisional until the committed gate
evaluation script exists (see below).

### Three findings from the counts

**1. F2's realized selectivity has drifted up** — 27.7% vs ~20% design (21.9% on
2026-09-10). The September/postseason distribution shift that registration §3 warned
about appears real. θ stays frozen; the registration's prescribed remedy is reporting
realized selectivity alongside any result, which this entry does and gate evaluation
must repeat.

**2. F4b is accruing at under half its design rate** — 23 selections across its entire
first window (9.7% vs 21.2% on calibration). The warning sign was recorded at
registration (A2: conviction distribution coarse at the top, p80/p85/p90 sharing
0.0222); the forward distribution has evidently compressed below the threshold. At
~0.4 selections/slate-day, gate 3 lands **~2028–29, not 2027**. φ_b stays frozen — this
is a timeline finding, not a licence to recalibrate.

**3. F2 reaches a gradeable sample sooner than estimated.** ~118 selections short; at
the realized rate that is ~40–50 slate-days, so gate evaluation becomes possible
**~mid-May to June 2027** rather than late 2027.

### Opener-matching issue: still open, still ~8%

42 of 519 F2-window games (8.1%) do not resolve an opener snapshot; F4b resolves
237 of 237, re-confirming the 2026-09-10 finding that the failure is opener-side only.
**Unchanged open item and the top pre-2027 engineering task**: silently dropping 8% of
games biases the selected set in an unknown direction, so it must be diagnosed (read-side
work, no collection change) before any gate evaluation.

### Method review — season-1 verdict on the instrument itself

- **The null benchmark landed on theory** (F0_all 51.5%, n=268, CI 45.5–57.4 ≈ the vig),
  which is the proof the instrument is calibrated. Still the project's best result.
- **Pre-registration held under temptation twice, in opposite directions**: F2 looking
  poor in the sandbox was not amended; F4 looking good was re-registered cleanly as F4b
  rather than bet or discarded.
- **The instrument caught four directional faults before any analysis rested on them**
  (status_change duplicates; D-SITE-011 orphaning incl. the stale-deploy recurrence;
  closing-line contamination, 288/408 recovered; T-2h early-day coverage gap).
- **Process risks to carry into 2027**: partial `--only` deploys ran two versions of one
  function for six weeks (fixed by D-SITE-030's bundle rule); the selection spec sat on
  an orphan branch for three weeks; one same-day verbal fault report was wrong before
  correction. All recorded with lessons at the time.

### Pre-2027 actions arising (each needs its own plan + approval before code)

1. Diagnose the opener-snapshot matching failure (~8%), read-side only.
2. Build the gate-evaluation script as committed, reviewed code — validated against the
   already-scored sandbox (the only place scoring is legal) — so the 2027 evaluation
   does not run on a scratch script.
3. Decide the 2027 follow-on (`MLB_2027_FOLLOWON_SPEC.md` §10: primary, weather
   provider approval, calibration length, exploratory scope) in time for a spring
   training dry run (late Feb–Mar 2027).

No D-number for this entry: it records an event and counts, not a decision (SoRR rule —
a decision gets a D-number; an event does not). Scoring-at-season-close policy was
already settled by D-SITE-022.

**Standing position unchanged: no gate evaluated, nothing scored, no bet authorised.
"No edge, do not bet" remains the most likely honest outcome and is a success.**

---

## 2026-11-11 (same day, later) — Opener-matching issue DIAGNOSED: dead-even openers, not missing data

**Status: NO GATE EVALUATED. NO SCORING PERFORMED.** Diagnostic script
(`scripts/mlb-diagnose-opener-matching.mjs`, committed, read-only) classified every
unresolvable game. It reads predictor prices, timestamps and structural fields only, and
never queries `correct`, `push`, `finalTotal`, or any `pnl`/`ev` field.

### Result: one cause, 76 of 76 games

| cause | sandbox | forward |
|---|---|---|
| `h1_even_market` — no `openerPick` exists because the opener's de-vigged P(Over) was exactly 0.5 | 34 | 42 |
| H2 (timestamp mismatch / orphan-doc snapshot) | 0 | 0 |
| H3 (snapshot found, consensus unusable) | 0 | 0 |

**No data is missing.** Every one of the 76 games has snapshots (5–30 each) and a usable
earliest pre-first-pitch snapshot. The chain: `buildPick` (`functions/mlb/service.js:93-94`)
returns no pick when P(Over) is exactly 0.5 (no side exists — correct, by design, for
*pick grading*); with no `openerPick`, the pick-record-dependent resolution used by the
scoring/count scripts (`openerPick.capturedAtIso` → exact snapshot match) finds nothing and
the game was reported "unresolvable". The 2dp rounding of consensus prices makes exactly-even
books common, hence the ~8–11% rate. This is a **measurement-script artifact, not a
collection fault** — same family as the 2026-09-26 "even market at T-2h" finding (15 games,
by design), now confirmed as the entirety of the opener-side issue too.

The exclusion was systematic, exactly as feared: it removed precisely the games whose market
opened dead even. The direction of any bias is still unknowable without outcomes (none read),
but it no longer matters — the games are fully recoverable.

### Proposed remedy (pending David's final sign-off; agreed in principle 2026-11-11)

For F2's predictor computation, resolve the opener as the **earliest pre-first-pitch
snapshot per gameId** (the same selection rule `finalizeDayImpl` uses), independent of the
pick record. This is faithful to the registration, not a change to it: §2 defines F2 on
`P(Over)` at two snapshots — a pick record was never required. `F1_revision` is untouched
(an even-market opener genuinely has no side; F1 stays undefined there by design), and no
stored data changes.

**Measured impact, predictor-only (no outcomes read):** all 76 games resolve; their opener
P(Over) is exactly 0.5 in every case (76 of 76), so for them F2 reduces to
`|P(Over)@T-2h − 0.5| >= θ`. Under the remedy F2 selects **3 more forward games
(132 → 135 of 519 eligible)** and 0 more sandbox games. F4b is unaffected (T-2h side
resolves 237 of 237 regardless).

Decided now, blind, while no outcome on any affected game has been seen — which is the only
time this decision can be made cleanly. On sign-off it gets a D-number alongside the task-2
evaluation-script build, which will implement it; a validation step there is re-scoring the
**sandbox** (the only legal scoring target) with the remedy applied, sandbox resolvable set
281 → 315.

---

## 2026-11-11 (same day, later still) — Gate-evaluation script built, validated; remedy signed off (D-SITE-090)

**Status: NO GATE EVALUATED. Both forward tests remain unspent.** David signed off the
opener-resolution remedy and the evaluation-script build same day. The 2026-09-10 scratch
scorer is retired: everything evaluative now runs through
`scripts/mlb-evaluate-gates.mjs` (committed). Gate operationalisations were fixed blind at
the same time — breakeven formula, G2 on consensus, G4 equal-halves rule, G5 on worst — in
the registration's 2026-11-11 method note, where they cannot drift.

**Safety:** the script scores the sandbox by default (hard `date <= 2026-08-16`). A forward
run refuses without `--evaluate-gate f2|f4b --i-understand-one-shot --confirm "SPEND THE
F2|F4B FORWARD TEST"` verbatim. Every win rate prints with n and its Wilson 95% CI.

**Validation 1 — self-test (offline, synthetic fixtures):** `--self-test` final line:
`SELF-TEST PASSED: all checks ok` (16 checks). It caught one real bug before first use: the
-110 breakeven constant was written as 100/210 (47.6%) instead of 110/210 (52.38%) — exactly
the class of silent error this build exists to prevent.

**Validation 2 — reproduction of the 2026-09-10 published tables:** with
`--opener-resolution pick-record --split-date 2026-08-04`, the script reproduces the
published sandbox accuracy, P&L and stability tables **cell-for-cell** (315 eligible, 281
resolvable, 34 opener-unresolved; F0 51.5% / CI 45.5–57.4 / −10.67u consensus … F5 63.6% /
+15.43% ROI). The exercise also recovered an undocumented semantic of the published
stability table — its n values are graded counts and 2026-08-04 itself sits in H2 — now
recorded in the registration note so it cannot be mis-read later.

**Validation 3 — sandbox re-scored under the remedy** (legal: the sandbox is permanently
gate-ineligible). Resolvable 281 → **315 of 315, zero unresolved**. As the predictor-only
check predicted: F2 selections unchanged (58; the recovered games' opener sits exactly at
0.5, and none reached θ), F1 and F5 unchanged, the 34 recovered games flow into F0 (now
53.3%, n=302 graded, CI 47.7–58.9, −1.83u consensus), F3 (6 → 8) and F4 (55 → 63, 59.0%,
CI 46.5–70.5). The recovered subset's apparent lift on F0 is 34 games of small-sample noise
on calibration data and is evidence of nothing; the CI straddles both 50% and the vig line.
No sandbox number is a benchmark (PURPOSE, above).

**The 2027 evaluation path is now fixed:** when F2's forward sample reaches ~250 selections
(~May–June 2027), the gate run is one command, its method is frozen, and its output is
pasted here verbatim. Until then there is nothing to run and nothing to watch.

---

## 2026-12-27 — Preseason audit for 2027 (D-SITE-133)

**Continue collection. Neither forward test has been scored.** No forward correctness,
push, final score or return fields were requested in this review. All performance figures
below come from the sandbox ending 16 August. No historical record was modified.

### What the 2026 data establish

The live collection contains 1,023 finals, 834 with a real quote at the two-hour pick’s
own total. The November opener correction resolves all 519 eligible forward games.
The counts below use the exact registered thresholds and full-precision probabilities.

| Primary | First game date | Eligible | Selected | Share | Selected with different opening and T-2h totals |
|---|---|---:|---:|---:|---:|
| F2 price movement | 17 Aug 2026 | 519 | 135 | 26.0% | 88 |
| F4b market conviction | 11 Sep 2026 | 237 | 23 | 9.7% | 5 |

- **Overlap.** All 237 eligible F4b games are in the F2 window. Eleven games were
  selected by both rules. The dates in D-SITE-023 are controlling. Its description of
  disjoint evaluation windows is factually incorrect. Keep both individual tests and
  report the overlap. A positive result in both would share evidence. The registered
  analysis provides no joint 5% error guarantee for a claim that either rule works.
- **What F2 measures.** In 88/135 selections (65.2%), the probability of going over at
  the open and at T-2h concerned different totals. A move from 8 to 8.5 can change that
  probability even if the expected runs barely change. Keep F2 intact. A result alone
  cannot identify a news effect or isolate movement at a fixed total.

### Why the F4b forecast was wrong

Using the registration commit time (`dd39cee`, 10 September 2026 at 14:55:48 UTC) and
`finalizedAt` reconstructs the original 278 calibration games. Four more games dated
10 September finalised later. This accounts for the current 282 before F4b starts.

| Predictor-only calculation | Original 278 | Later 237 |
|---|---:|---:|
| Registered comparison to 0.0222 at full precision | 17 (6.1%) | 23 (9.7%) |
| Would round to 0.0222 while strictly below it | 42 | 26 |
| Diagnostic only, rounding before comparison | 59 (21.2%) | 49 (20.7%) |

The two empirical order statistics at p80 and p90 are 0.022193211488250597 and
0.022193211488250653. Both display as 0.0222. Comparing at those raw values reproduces
the published 59 and 40. Prices of 1.83 and 2.00 in opposite directions reproduce this
floating-point difference. Neither value passes the literal registered cutoff.

This resolves the apparent compression reported in November. The comparable rates are
6.1% and 9.7%. Keep **0.0222** exactly and never round the predictor. Do not use the
21.2% estimate to forecast completion. For future registrations publish the actual
count selected by the frozen numeric literal, plus a test for ties at the boundary.

### Sandbox evidence

Both versions of the sandbox tables reproduce. With dead-even openers included,
the following figures use flat one-unit returns on each selection. Pushes contribute
zero and are excluded from accuracy. F4 is exploratory and distinct from F4b.

| Rule | Selected | Graded | Accuracy (Wilson 95% interval) | Consensus units | Worst units | 1 / mean worst price |
|---|---:|---:|---|---:|---:|---:|
| All eligible | 315 | 302 | 53.3% (47.7–58.9) | −1.83 | −6.14 | 54.38% |
| F2 | 58 | 55 | 50.9% (38.1–63.6) | −3.32 | −3.91 | 54.74% |
| F4 | 63 | 61 | 59.0% (46.5–70.5) | +4.79 | +4.22 | 55.20% |

The older 51.5% figure used 268 graded games from 281 selections with a resolvable
opener pick. A single observed hit rate cannot validate probability calibration or
prove that a bookmaker margin has been recovered. Retain the table reproduction and
price checks as the evidence of correct implementation. No sandbox interval clears
the registered floor.

The dashboard also answers a separate question about timing. Among the same 266
sandbox games with two non-push grades, the opener was correct 126 times (47.4%,
95% CI 41.4–53.4) and T-2h 137 times (51.5%, 45.5–57.4). The difference is 11 games.
This comparison requires no EV price. Switching sides helped 63 times and hurt 53.
A change of total can change correctness without a switch of side, so the two
differences need not agree.

### What to decide before either one-shot evaluation

1. **Freeze a stopping rule for both studies while blind.** Treat 250 selections as
   a planning checkpoint only. At the most favourable allowed break-even floor
   (110/210), 146 wins in 250 graded games have a Wilson lower bound of 52.21%.
   It takes 147 (58.8%) to clear it. At exactly 55%, 770/1,400 just clears the
   floor (52.384% lower bound). That is an illustration at an observed rate,
   not a power calculation. Worse prices raise the hurdle. Pushes reduce graded n.
   The May–June 2027 date is unsuitable as an automatic trigger.
2. **Agree on the reporting order.** Prefer a common locked date for both one-shot
   reports to limit exposure through overlapping games and the six F2 tables. Until
   then use `node scripts/mlb-evaluate-gates.mjs --counts-only`. The confirmation
   flags prevent accidental CLI runs. There is no persistent run ledger. Record any
   authorised evaluation here immediately. No new stopping date or test is adopted.
3. **Defer the separate weather study.** Its draft still requires approval. If
   revisited, specify the percentile of absolute wind component for a two-sided
   rule, convert bearings to radians, and define a paired comparison on the same
   games and prices. A forecast must already exist at or before the exact odds
   snapshot used. The nearest snapshot can come from any pass, including a burst.
   A fetch only in the targeted cron would miss games or use later information.

### Operations and verification

- The live route returned 200 at the STEa access check. All six functions were active
  on Node 22 with update times within one second on 18 December. The 27 December
  collector reported zero calls, zero bursts and an off-season skip. The 233 credits
  are the last observed balance, not a new provider query.
- Game 823490 had a T-2h snapshot and abstract status Final. The
  [MLB schedule for 27 September](https://statsapi.mlb.com/api/v1/schedule?sportId=1&date=2026-09-27&fields=dates,games,gamePk,status,abstractGameState,detailedState)
  says Cancelled. Leave it ungraded. The 2026 orphan records also remain unchanged.
- The [2027 schedule](https://statsapi.mlb.com/api/v1/schedule?sportId=1&startDate=2027-02-01&endDate=2027-04-05&fields=dates,date,games,gameType)
  first showed S and E on 19 February and R on 24 March. The odds lookup covers two
  days ahead, so check the collector by 17 February. David chose to keep coverage
  unchanged. S and E get separate review counts wherever MLB supplies the type.
  All 519 historical forward games have unrecorded type.
- Local verification covered the Next production build, `npm run test:mlb` on Node 24,
  collector tests on Node 22, evaluator self-test, both sandbox methods and an
  unchanged historical dry run (422 finals, zero writes). The shared Functions
  entry point has the same 205 lint errors as its original version. The MLB service
  passes lint. The signed-in production UI was not opened because it still aggregates
  protected results. Dashboard database queries were verified independently.
- **Release is outstanding.** Publish the site and deploy all six functions together
  under D-SITE-030. Record the deployment date. Check the first active slates for
  schedule misses, rejected doubleheaders, S/E counts, bursts, odds consumption,
  first-pitch cutoffs and unresolved records using only metadata and predictors.

---

## 2026-12-27 — Independent review of price, direction and prior visibility

**Keep both tests unspent.** David left the proposed end date open. This review
used the registered predictors, pre-game prices and public schedule metadata.
The paired outcome calculation was restricted to the 18 July–16 August sandbox.

### What the first review understated

**The price hurdle.** The earlier 58.8% example used the best possible
break-even floor. For each selected game, take the least favourable real
T-2h price for the chosen side at that exact total. The estimates below use
all such selections, including any eventual pushes. No push indicator was
read. The actual gate will use the prices of graded selections only, after
the sample closes. Neither the final prices nor the future mix are known.

| Filter | Mean worst decimal quote | Estimated break-even | Graded games assumed | Minimum wins for G3 | Chance of clearing G3 at 58% |
|---|---:|---:|---:|---:|---:|
| F2 | 1.81637 | 55.05% | 250 | 154 (61.6%) | 13.8% |
| F2 | 1.81637 | 55.05% | 600 | 355 (59.2%) | 29.6% |
| F4b | 1.78609 | 55.99% | 250 | 156 (62.4%) | 8.9% |
| F4b | 1.78609 | 55.99% | 130 | 84 (64.6%) | 7.4% |

The last column is the exact binomial upper tail from the stated minimum
wins, assuming independent games with a constant 58% probability and the
estimated price hurdle held fixed. It describes the Wilson gate alone. Passing
all five can only be less likely or equally likely under those assumptions.
An observed 55% falls short of both estimated break-even rates regardless of
sample size. A true underlying 55% process can still produce a higher observed
rate by chance.

Treat 600 and 130 as scenarios. A selection can push, and the 2027 selection
rates are unknown. For example, 1,800 more eligible games at the respective
2026 forward selection rates would bring F2 to roughly 603 selections and
F4b to 198. At F4b's 6.1% calibration rate it would instead reach about 133.
The smaller test has limited power under these scenarios. Failing to clear
the gates would leave the effect unproven.

**Direction.** Of 135 F2 selections, 47 kept the opening total and 88 moved.
In 83 of those 88, the change in P(Over) had the opposite sign to the change
in total. In 73 of 88, the T-2h side was Under after a rise or Over after a fall.
That is 54.1% of all F2 selections. The two counts answer different questions.
A probability can fall while remaining above 0.5.

F2 measures how the later market lean performs after a large absolute change
in the quoted probability. Its definition never required following the total's
direction. Do not infer that following new information works or fails from F2.
Keep it frozen. A future test of following a move would need a separately
registered definition of direction, comparable quotes and a fresh sample.
No new filter was added.

**Paired comparison.** Across the 266 sandbox games graded at both times,
64 changed from wrong to correct and 53 from correct to wrong. The exact
two-sided paired test gives p = 0.3553, using 117 discordant games and a
binomial null probability of 0.5. The evidence is compatible with chance.
The earlier 63 helped and 53 hurt count only switches of side. A total
change without a side switch accounts for the extra improvement.

### Exposure and data quality

- **Historical blinding was incomplete.** At commit `378bcdf`, the signed-in
  dashboard fetched all tenant game documents. It aggregated opener and T-2h
  accuracy from 18 July onward and displayed individual grades and actual
  totals. That included forward games. It did not report F2 or F4b separately.
  The old evaluator and diagnostic also fetched whole documents before
  filtering in memory. Earlier claims of complete blindness should be read
  with this limitation. Access was possible. Who viewed the results, and
  whether those results influenced anyone, cannot be established from source.
  Neither registered gate was run in this review. Preserve this disclosure
  with any eventual report. The revised viewer and projected queries protect
  routine use after release. They do not change underlying Firestore permissions.
- **Doubleheaders.** The [official MLB schedule](https://statsapi.mlb.com/api/v1/schedule?sportId=1&startDate=2026-08-17&endDate=2026-10-31&fields=dates,date,games,gamePk,gameDate,doubleHeader,gameNumber,teams,home,away,team,name)
  matched all 519 eligible game IDs. Grouping by the old key of home, away
  and New York game date found 16 schedule entries in repeated matchups.
  Eight were eligible (824478, 823176, 823501, 824387, 823494, 824784,
  823489, 824706). Neither primary selected any of the eight as recorded.
  This establishes exposure to the collision, not which individual prices
  were affected or which selections might have been missed. Leave them in
  the original record and flag the limitation for the all-game comparison.

### Status and proposal

The first local revision incorrectly treated a newly named starter as a
replacement. Two regression tests reproduced the fault. Announcements now
advance tracking without generating a change event or using a burst. Scratching
or replacing a named starter still triggers the normal material-event path.
Each T-2h candidate retains the probable starters from its own schedule read.
Older captures retain as-of event replay. No new provider calls are needed.

The outcome-free command `node scripts/mlb-evaluate-gates.mjs --counts-only`
now reproduces the price and direction diagnostics. All 28 MLB tests passed
on Node 24, including all 18 collector tests also run on Node 22. No deployment
or production write was made.

**Proposal only, explicitly left undecided by David.** The
[MLB schedule](https://statsapi.mlb.com/api/v1/schedule?sportId=1&startDate=2027-09-01&endDate=2027-10-31&fields=dates,date,games,gameType)
currently lists 26 September 2027 as the last regular-season date. One option
is to lock both tests through that New York game date inclusive, reconcile
outstanding statuses, then report both once without extending after seeing
results. No cutoff, automatic evaluation, closure or new registration has
been adopted. The immediate release priority remains the protected dashboard,
followed by the six-function bundle before paid polling can resume.

---

## 2026-12-27 — Release record (D-SITE-133, D-SITE-134)

**Both forward tests remain unspent.** Commit `471cc22`.

- **Functions:** all six deployed as one bundle, 14:57–14:58 UTC. The 15:00 UTC
  event poll ran without error, with 0 odds calls and 233 credits last reported.
  Collector changes, including the F3 starter measurement, apply from this point.
- **Site:** the first Vercel build hung while cloning and was removed. One redeploy
  of the same commit went live by about 15:08 UTC. The served page code has the
  sandbox-only view and no longer contains the forward record. Its queries were
  run separately and returned graded games from 18 July to 16 August only.
- **Follow-up, same day:** David confirmed the signed-in page shows the sandbox only.
  The evaluator now enforces the D-SITE-134 cutoff.
- **Outstanding:** the first paid odds pass under the new code (spring training,
  check by 17 February).
