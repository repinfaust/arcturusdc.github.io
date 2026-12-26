# Orbit: commercial build spec — verifiable credit-correction evidence and landing page refresh

**For:** Claude Code, working in `arcturusdc.github.io-clean`
**Author:** David Loake (reviewed with Claude), 19 Dec 2026
**Status:** see "Current status" below. The rest is the original build plan, corrected where marked.
Nothing is deployed without David's go-ahead.
**Proposed decision entries:** D-SITE-102 to D-SITE-107 (next free numbers after D-SITE-101).
Confirm the numbering against `planning/DECISIONS.md` before writing entries.

---

## Current status (26 Dec 2026)

- **Done and live:** WS0–WS2, WS4 and WS5.
- **Parked:** WS3 (organisation-held signatures), pending discovery calls. Until it exists, nothing here proves
  who made a record.
- **Proof packs:** the record checks need Node 18 or later (D-SITE-122). The repo's own tests still need Node 24.
- **Overview page:** retired. `/apps/stea/orbit/overview` returns a 308 to the public page, `/apps/stea/orbit`,
  which is also where `/orbit` goes (D-SITE-123).
- **v1 sandbox:** owner-only, page and API, and not linked from the public page (D-SITE-124, 126, 127).
- **Reconciliation:** by record identity, never by business references (section 6, D-SITE-112).
- **External review:** all items closed (D-SITE-120 to 127).
- **Open, low priority:** orange-label contrast across the site (`--accent-text`); the `isOwner` warning in
  `storage.rules` (David redeploys the rules).

`planning/DECISIONS.md` has the detail and is the authority if this section falls behind.

---

## 0. Read first

Read these before writing code. They define the conventions this spec builds on.

- `planning/DECISIONS.md` (D-SITE-101 onwards; D-SITE-101 was the latest when this was written)
- `planning/ORBIT_EVIDENCE_CHAIN_PLAN.md`, `planning/ORBIT_ANCHOR_RECOMMENDATION.md`
- `planning/ORBIT_CLAIMS_AUDIT.md`, `planning/ORBIT_CREDIT_DEMO.md`
- `src/lib/orbit/chainV2.js`, `anchors.js`, `evidenceStore.js`, `eventTypes.js`, `creditCase.js`
- `scripts/orbit/anchor.mjs`, `scripts/orbit/anchor-head.mjs`
- `__tests__/orbit/claims.test.mjs` (the claims guard)

### Repo rules (unchanged, restated)

- **Tests first.** Write each workstream's tests before its implementation.
- **One D-SITE entry per workstream.** Each says what changed, why, and what the copy may now claim.
- **Scoped claims only.** Copy states what the code verifies, where and when. It never claims more.
- **Fictional data only.** No customer data, real account references or production credentials anywhere.
- **Leave David's private evidence ledger alone.** That means `orbit_evidence_events`, `orbit_evidence_heads` and `orbit_evidence_anchors` for his org. Don't read, write, re-anchor or cite them. Its assurance must not be transferred to any demo (ORBIT_CREDIT_DEMO.md).
- **Run before every commit:** `npm run test:orbit` (Node 24) and `npm run build`.

---

## 1. Commercial context (why this order)

**The asset:** chain v2 plus RFC 3161 anchoring by two unrelated timestamp authorities (DigiCert, Sectigo). Anyone can check an anchored record without Orbit's code or secret. This is the reason a sceptical buyer could believe Orbit. Today it only exists in an owner-only ledger.

**The lead use case:** evidence that a credit-file correction landed at every credit reference agency. FCA CP26/7 proposes that firms:
- investigate disputes and respond to the CRA within 14 days;
- correct the information across all CRAs;
- fix systemic causes (paras 3.71 and 3.76).

The proposed rule covers all FSMA mortgage and credit firms. The FCA updated the consultation page on 16 Dec 2026: it expects further engagement before an update on next steps in 2027. **Always describe these as proposals.**

**The core insight already in the walkthrough:** a batch receipt is not an outcome. "Agency B received the file" is not "Agency B applied correction C17".

**The pitch this build must support:**
> When a customer disputes their credit file, show the correction landed at every agency, item by item, with a record nobody (including us) can quietly rewrite.

**Parked:**
- KYC framing
- AI Act documentation as the lead story. It stays as a secondary, correctly labelled prototype.
- GrapheneOS
- health insurance

The charity demo stays as a secondary, honestly labelled prototype.

---

## 2. Workstreams, in build order

Fix known defects first (WS0–WS1), then build the commercial asset (WS2), then the landing page (WS4). WS3 and WS5 follow. Each workstream is a separate branch, PR and D-SITE entry.

### WS0 — Repo hygiene (no D-SITE entry; do this first)

`main` currently carries about 38 uncommitted files. They mix Astra's Orbit credit work (D-SITE-101) with unrelated AssumeZero, Dialled dashboard and `apps.json` changes.

1. Create `claude/orbit-credit-walkthrough` from current `main` and commit **only** the Orbit-related files and the D-SITE-101 entry:
   - `src/app/apps/stea/orbit/**`, `src/app/api/orbit/**`, `src/lib/orbit/**`
   - `__tests__/orbit/**`, `planning/ORBIT_CREDIT_DEMO.md`
   - the Orbit hunks of `src/app/apps/stea/layout.js`, `src/app/apps/stea/page.js` and `WorkspaceLayout.js` (check each hunk)
2. Leave the non-Orbit changes uncommitted on `main`, and list them for David. **Do not discard anything.**
3. Run `npm run test:orbit` and `npm run build` on the branch, and record the baseline: currently 176 passed, with 2 expected v1 failures.

Every later workstream branches from `claude/orbit-credit-walkthrough`.

### WS1 — Correct every remaining false or stale claim (D-SITE-102)

The live `/apps/stea/orbit` page (origin/main) still claims things the code contradicts. The working-tree rewrite fixes the landing page but not the other routes.

**Fix in code:**

| Where | Problem | Fix |
|---|---|---|
| Any Orbit page or README | "Never stores PII" | The sandbox stores supplied profile data in separate snapshots. Say what's stored and where. |
| `AI-Act-Technical-DocumentationBundle/page.js` and any copy | Annex IV, VIII and XI are all presented as "technical documentation" | Annex IV = technical documentation for high-risk systems (Art. 11). Annex VIII = information submitted at registration (Art. 49). Annex XI = technical documentation for general-purpose AI model providers (Art. 53). Generate an **Annex IV draft only**. Remove VIII and XI from the bundle, or describe them correctly with a note that they serve different obligations. |
| Any Orbit copy | "KYC Integration Layer — Primary GTM", "40–60% cost reduction" | Remove. The figure is unsupported. |
| Any Orbit copy | "Phase 1 (2025–2026)" roadmap | Remove dated roadmap copy. |
| `api/orbit/verify/external` and POC UI | A "Simulated verifier · Orbit v1" result is presented as external verification | Label it "simulated: checks Orbit's own signature, not an external party" everywhere it shows, or remove the button from the POC UI. |
| `orbit-charity/poc` | Simulated hashes, signatures and predefined alerts | Make every integrity element say "simulated". Use no ✓ for anything not computed. |
| `src/lib/orbit/README.md` | Stale integrity wording | Align with the claims audit and this spec. |

**Claims guard changes (`__tests__/orbit/claims.test.mjs`):**
- Extend `PAGES` to every Orbit route:
  - `orbit/page.js`, `poc`, `evidence` (`overview` was retired, D-SITE-123)
  - `AI-Act-…`
  - `orbit-charity` (landing and poc), `orbit-grapheneos` (landing and poc)
  - any new component under `src/app/apps/stea/orbit/`
  - the Portfolio data and the Capabilities page (added, D-SITE-125)
- Add banned patterns:
  - `/never stores PII/i`
  - `/Primary GTM/`
  - `/40[–-]60%/`
  - `/Annex (VIII|XI)[^.]{0,80}technical documentation/i`
  - `/Phase 1 \(2025/`
- Keep the existing ban on "independent verification" for now. WS2 replaces it with a scoped rule.

**Acceptance criteria:**
- The guard passes on all routes.
- `grep -ri "PII" src/app/apps/stea/orbit*` returns only accurate statements.
- The D-SITE-102 entry lists every file and line changed.

### WS2 — Public, independently checkable credit-correction demo (D-SITE-103, D-SITE-104)

This is the commercial core. Today the public walkthrough (`CreditCase.js` and `creditCase.js`) is a deterministic UI with no crypto. Turn it into a demo where the records are a real chain v2, really anchored by DigiCert and Sectigo, and checkable by the visitor.

#### 2a. Credit event family (D-SITE-103, tests first)

Add a `credit` family to `EVIDENCE_FAMILIES` in `eventTypes.js`. It follows the same strict rules as the existing families: typed fields, unknown fields refused, no whitespace in strings, identifiers only and no free text.

| Event | Required fields (identifiers or enums) |
|---|---|
| `DISPUTE_RECEIVED` | `caseRef`, `orgId`, `channel` (enum) |
| `CORRECTION_APPROVED` | `caseRef`, `itemRef`, `orgId`, `reviewerRole` (enum) |
| `CORRECTION_SUBMITTED` | `caseRef`, `itemRef`, `batchRef`, `agencyId`, `orgId` |
| `AGENCY_RECEIPT` | `batchRef`, `agencyId`, `orgId` (agency), `scope: 'batch'` |
| `AGENCY_OUTCOME` | `itemRef`, `batchRef`, `agencyId`, `orgId` (agency), `outcome` (`applied` \| `rejected`), `reasonCode` (enum, optional) |
| `CUSTOMER_UPDATED` | `caseRef`, `orgId`, `messageTemplateId` |
| `CASE_CLOSED` | `caseRef`, `orgId`, `closureCode` (enum) |

Write tests for:
- schema acceptance and refusal for each type, including that free text is refused;
- `AGENCY_RECEIPT` carrying no item-level outcome.

#### 2b. Demo chain builder (D-SITE-104)

Write a new script, `scripts/orbit/build-credit-demo.mjs`. It runs **locally, by David**, because it makes the TSA network calls.

**Organisations:** three fictional orgs per scenario: `demo-lender`, `demo-agency-a`, `demo-agency-b`. Each has its own chain (the existing one-chain-per-org model).

**Scenarios:** one bundle per scenario in `creditCase.js`: receipt, missing, applied, rejected, conflict. Build the events from the existing `original` / `receipt` / `applied` / `rejected` records, mapped onto 2a's types. Keep the fictional refs (P09, N12, B42, C17, A61, B62, B71, B72).

**Steps:**
1. Use `linkEventV2` with a per-run random demo HMAC secret. Do not persist or commit the secret. The UI states that HMAC signatures are Orbit-only and that the demo's secret was discarded.
2. Anchor each chain head with the existing `anchor.mjs` logic: both TSAs, verified with `openssl ts -verify`, and nothing written unless both pass.

**Output:** static files under `public/orbit/demo/credit/<scenario>/`, plus `public/orbit/demo/credit/ca/` (the CA chains used).

| File | Contents |
|---|---|
| `chain-<orgId>.json` | events without `recordedAt` |
| `anchor-<orgId>.json` | `orgId`, `blockIndex`, `eventHash`, `imprint`, and per TSA: `genTime`, `serial`, `policyOid`, `tokenDer` (base64) |
| `<orgId>-<tsa>.tsr` | raw reply |
| `<orgId>.tsq` | the query |
| `manifest.json` | scenario, orgs, heads, imprints, build time, tool versions |
| `verify.sh` | recomputes the imprint with `openssl dgst` from `manifest.json` and runs `openssl ts -verify -data`/`-digest` against the committed CA file for each token. Also checks every record's hash and link with Node 18 or later; without it, reports INCOMPLETE (D-SITE-122) |
| `README.txt` | plain-English steps |
| `proof-pack-<scenario>.zip` | the files above |

**Rules:**
- The script is **idempotent**. It refuses to overwrite an existing bundle unless `--rebuild` is passed.
- Tests use the existing `localTsa` fake and Sectigo fixtures, so CI makes no network calls.
- Commit the generated bundles once David has run the script and reviewed them.

#### 2c. In-browser verification (part of D-SITE-104)

**Isomorphic canonicalisation:** `chainV2.js` imports Node `crypto`. Split out:
- `src/lib/orbit/canonical.js`: `canonicalV2`, `pick`, `NOT_HASHED`. No Node imports.
- `src/lib/orbit/verifyPublic.js`: `eventHashV2Web`, `imprintWeb`, `verifyPublicChain`, using WebCrypto `subtle.digest('SHA-256')`.

`chainV2.js` and `anchors.js` re-import from `canonical.js`. Their behaviour is unchanged, and the existing tests must still pass.

**Parity test:** for every committed demo bundle and the chain v2 fixtures, the Node and WebCrypto implementations produce identical hashes, imprints and results.

**`verifyPublicChain(events, anchor)`** returns, per block:
- `hash`: recomputed SHA-256 matches;
- `link`: `previousEventHash` and `blockIndex` are correct;
- whether the block is covered by the anchor, and whether the anchor's imprint matches the recomputed one.

It does **not** check HMAC signatures (no secret) or TSA token signatures. Token signatures are checked by `openssl` via `verify.sh`. The UI says exactly this.

**Tamper toggle:**
1. A visitor can edit one field of one block (e.g. Agency B's `outcome`) in memory.
2. Recompute: that block's hash fails, the next block's link fails, and the anchor no longer matches.
3. Reset restores the original. Nothing is persisted.

#### 2d. Case assessment upgrade (part of D-SITE-104)

Extend `creditCase.js` to read the demo bundles and produce, per agency:

**Evidence status:**
- `confirmed-by-agency`: an `AGENCY_OUTCOME` in the agency's own chain
- `receipt-only`: a batch `AGENCY_RECEIPT`, no item outcome
- `missing`: nothing
- `contradictory`: two different outcomes for one item
- `rejected`

**Record integrity**, kept separate from status: `anchored` / `after-last-anchor` / `failed`.

**Separate the two in the UI:** integrity says the record is unchanged since the anchor time. It does not say the record is true.

**Corrected 19 Dec (David):** CP26/7's 14-day duty is the lender's response to the agency's referral (s159, paras 3.76–3.77). The clock runs from `DISPUTE_REFERRED` to `LENDER_RESPONDED`; agency outcome timing is shown separately with no deadline. Each referring agency has its own clock (D-SITE-121). Original wording, superseded: **14-day indicator:** days from `DISPUTE_RECEIVED` to each agency outcome, against a 14-day window. Label it "proposed in FCA CP26/7; final rules pending (FCA update expected 2027)". All dates are fictional and computed deterministically. Never use `Date.now()` in the assessment.

Keep the existing suggested customer reply and next action. Keep `caseReport` output backward compatible, so existing tests still pass.

#### 2e. Claims guard: scoped lift (part of D-SITE-104)

Replace the blanket "never claims independent verification" test with a scoped rule:
1. Export one constant, `ANCHORED_CLAIM`, from `src/lib/orbit/claims.js`. It is a function of `(orgId, blockIndex, genTime, tsas)` and renders: "Records up to block N were time-stamped by DigiCert and Sectigo at <time>. You can check them yourself with openssl ts -verify."
2. The guard allows "independent"/"independently" in Orbit pages **only** via that constant. Raw strings in page source still fail.
3. The UI renders the claim only when `verifyPublicChain` reports the anchor matches. The ✓ needs more: every record must pass and be covered by the time-stamp (D-SITE-120).

The D-SITE-104 entry must cite the verification:
- the date David ran `verify.sh` on the committed bundles;
- the output summary.

**Acceptance criteria for WS2:**
- Signed out, a visitor at `/apps/stea/orbit` can pick each scenario and see per-agency status, integrity and the 14-day indicator.
- They can tamper with and reset a block.
- They can download the proof pack, and `verify.sh` passes on macOS with Homebrew `openssl@3` and on Linux OpenSSL 3, with Node 18 or later (D-SITE-122).
- No Firebase call is made on the public route (assert in a test or by network inspection).
- All tests pass: parity, schema, scenario mapping, tamper, claims guard.

### WS3 — Party attribution: organisations sign their own declarations (D-SITE-105, demo only)

**Parked 19 Dec (David):** don't build org-held signatures until a buyer asks for non-repudiation. Discovery calls will settle that. The design notes below are kept for that point.

**The gap:** Orbit signs on receipt with HMAC. Anchoring proves a record hasn't changed. It doesn't prove the agency made the declaration, and in a lender–agency dispute that's the question.

**Scope:** demo chains only. No change to v1, to stored chain v2, or to David's ledger.

1. **Chain v3 envelope.** Bump `chainVersion` only for events carrying org signatures. The declaring org signs the event payload, excluding Orbit's chain fields:
   ```
   orgSignatures: [{ alg, keyId, sig }]
   ```
   The array allows hybrid signing. The hash covers `orgSignatures`. v2 verification is untouched. Dispatch on `chainVersion`, as v1/v2 already do.
2. **Algorithm: crypto-agile from day one.** `alg` is a registry value.
   - Default: **hybrid Ed25519 + ML-DSA-65 (FIPS 204)**. Both must verify.
   - Check whether Node 24's `crypto.generateKeyPairSync('ml-dsa-65')` is available. If it isn't, use `@noble/post-quantum` and record the dependency and its audit status in the D-SITE entry.
   - Browser verification uses WebCrypto Ed25519 where available, and the noble implementation for ML-DSA.
   - **Stop and ask David if adding the dependency is needed** (open decision 1).
3. **Demo keys.** One keypair set per fictional org, generated by `build-credit-demo.mjs`. Public keys go in `manifest.json`; private keys are discarded after the build.
4. **UI.** Per event, show "signed by Agency B's key <keyId>" (verified in the browser). Add a short note that in a real deployment each organisation holds its own key and Orbit never sees it.
5. **Tests:**
   - sign and verify round trip per `alg`;
   - a hybrid event fails if either signature fails;
   - a tampered payload fails;
   - the v2 fixtures are unaffected.

**Acceptance criteria:** the demo shows each agency outcome verified against that agency's published public key in the browser, and the proof pack includes the public keys and a verification script step.

### WS4 — Landing page overhaul (D-SITE-106)

**Route:**
- `/apps/stea/orbit` stays public. The `SteaLayout` bypass already exists, and gated descendants keep their gates. Owner-only pages also sit outside that layout, so their gate can return a real 404 (D-SITE-127).
- Add `/orbit` as a permanent redirect for outreach links, if nothing else uses `/orbit`.
- Set metadata, a canonical URL and Open Graph tags.

**Audience:**
- Head of credit reporting or data quality, and head of complaints or customer operations, at an FCA-regulated lender.
- Their information security reviewer.

They have 40 seconds and are sceptical of AI-written marketing.

**Information architecture, top to bottom:**
1. **Hero.** One line on the problem, one on the proof, and a primary CTA: "Arrange a 15-minute walkthrough". Secondary CTA: "Try the case".
   - Headline direction, choose and refine (no exclamation marks, no "revolutionise", no "AI-powered"):
     - "Corrected isn't confirmed."
     - "Can you prove the correction landed?"
   - Subline direction: "Orbit reconciles each credit-file correction with every agency's reply, item by item, in a record that nobody, including us, can quietly rewrite."
2. **The case**, the upgraded `CreditCase`: scenario picker, timeline, per-agency status, the 14-day indicator, and suggested reply and next action.
3. **Check it yourself:** the tamper toggle, the anchor panel (rendered via `ANCHORED_CLAIM`), the proof pack download, and the `openssl` one-liner.
4. **What Orbit shows and what it doesn't.** Four short lines:
   - It shows what each organisation's record says, and that it existed by the time-stamp. (Reworded, D-SITE-120 and D-SITE-129: nothing proves who made a record until WS3, or the moment it was recorded.)
   - It shows the record is unchanged since it was anchored.
   - It doesn't show a declaration is true.
   - It doesn't show that every action was reported.
5. **Who it's for**, as three role cards:
   - credit reporting: exceptions by item, not by batch;
   - complaints and customer operations: what you can tell the customer today;
   - risk and compliance: evidence for an FOS complaint or an internal audit.

   Don't claim FOS or FCA acceptance of Orbit's evidence.
6. **How an engagement works.** A fixed-price operational evidence review using fictional cases, with no integration and no customer data. **No prices on the page** (a previous decision removed pricing; keep it removed).
7. **Regulatory context:** two sentences on CP26/7's proposed 14-day duty and the 2027 update, with the "last checked" date and a link to the FCA page.
8. **Other prototypes**, collapsed: charity consent review, and AI documentation (Annex IV draft, corrected). The shared sandbox is no longer listed: it is owner-only (D-SITE-124, 126). Each has an honest one-line label.
9. **Contact.** The existing mailto, with the prefilled subject and "please leave customer details out".

**Copy rules:**
- Plain UK English, short sentences.
- No unverified numbers, no invented testimonials or logos, no claimed customers.
- Every integrity statement comes from `claims.js` or passes the guard.
- Show a "Regulatory information checked: <date>" line.

**Design:**
- Build on `orbit.module.css` and the site's existing brand: warm off-white, Arcturus orange as a sparing accent, editorial type.
- No dark "immersive" mode.
- Accessible: keyboard operable scenario picker and tamper controls; status never conveyed by colour alone; meets WCAG 2.2 AA contrast; respects `prefers-reduced-motion`.
- Responsive: check at 390, 768, 1024 and 1440.

**Analytics:** if the site already has consent-gated analytics, add events for scenario selected, tamper used, proof pack downloaded and walkthrough CTA clicked. If not, add nothing.

**Acceptance criteria:**
- The page builds statically, with no Firebase call.
- Lighthouse scores ≥ 90 for accessibility and best practices on mobile.
- The claims guard passes.
- Visual check screenshots at the four widths are attached to the PR.

### WS5 — Cryptographic resilience (D-SITE-107; documentation first, small code)

1. **Inventory:** `planning/ORBIT_CRYPTO_INVENTORY.md`. For each item, list where it's used, its risk class, and what happens if the primitive weakens:
   - HMAC-SHA256 (v1 and v2 signatures);
   - SHA-256 (hashes, imprints, API key hashes);
   - TSA token signatures (RSA/ECDSA, classical public-key);
   - TSA certificate expiry dates;
   - TLS to Firebase and the TSAs;
   - WS3's signature algorithms.
2. **Anchor metadata:** add `hashAlg` and `tsaSigAlg` (read from the token) to new anchor records and demo manifests. Older records stay valid.
3. **Re-timestamping policy (document only):** re-anchor existing anchor tokens before TSA certificate expiry or algorithm deprecation, keeping the chain of renewals. This is the Evidence Record Syntax idea from RFC 4998. OpenTimestamps is an optional third anchor (already in ORBIT_ANCHOR_RECOMMENDATION.md). No implementation in this build.
4. **Out of scope:** migrating stored chains, re-anchoring David's ledger, new infrastructure.

---

## 3. Out of scope for this build

- Deploying to production without David's go-ahead. (Updated 26 Dec: Claude may push once David approves, and may redeploy the same commit once after a transient build failure, telling David afterwards.)
- Outreach, LinkedIn, emails or any external contact.
- Real or pseudonymous customer data, real bureau formats or integrations.
- Changes to David's private evidence ledger, its anchors or its copy.
- Prices on the site.
- Health insurance, KYC or GrapheneOS feature work.
- AI-generated case summaries. Deferred until the evidence model is stable.

## 4. Open decisions for David (ask; do not assume)

1. **WS3 signature dependency.** Use `@noble/post-quantum` if Node 24 lacks ML-DSA, or ship Ed25519 only for now with the hybrid slot reserved?
2. **TSA calls.** Confirm the build script may call DigiCert and Sectigo from David's machine for the demo bundles: about 30 requests, once.
3. **`/orbit` short URL.** Add the redirect?
4. **AI Act prototype.** Keep it public and corrected (Annex IV draft only), or gate it behind sign-in?
5. **Headline.** Pick from the WS4 directions, or supply one.

## 5. Definition of done

- WS0–WS2 and WS4 are merged to a review branch, with tests passing and the build green.
- WS3 is behind its decision. WS5 is documented.
- D-SITE-102 to D-SITE-107 are written, each citing tests and, for D-SITE-104, the `verify.sh` run.
- `planning/ORBIT_CREDIT_DEMO.md` is updated: the presenter script now includes "check it yourself" and the proof pack, and removes the line saying no signature verification or external timestamps occur.
- A short PR summary for David covers:
  - what a signed-out visitor can now do;
  - what each claim on the page is backed by;
  - anything left unverified.

## 6. Design principle for any real deployment: reconcile by identity, never by business fields

Added 20 Dec 2026 (David), following D-SITE-111.

**Principle.** Reconciliation matches records by stable identity: the record's ID and its position in
its organisation's chain (`eventId`, `orgId`, `blockIndex`, with `eventHash` and the link). It never
matches by mutable business fields such as batch, item or account references (`batchRef`, `itemRef`,
`caseRef`, account numbers).

**Consequence.** A record whose reference no longer matches its case is surfaced as an exception:
"record found, reference changed or mismatched". It is never treated as "no response". Absence means
that no record exists in that organisation's chain for the case. A record that exists, whatever its
reference now says, is never absence.

**Why: the B42 → B43 finding (D-SITE-111).** In the public demo, changing Agency B's receipt from batch
B42 to B43 made the call-preparation row say "No record from the agency", with no change flagged. The
row found records by matching the batch and item references, so an edit to exactly the matched field
removed the record from view. A quiet edit turned an awkward reply into apparent silence. That is the
outcome the evidence is meant to prevent, and in a dispute "no response" and "response with a changed
reference" call for different actions. The all-scenario tamper test caught it. The fix made each row
cover every record declared for it, whatever its content, so the edit is now flagged ("Record: changed
since the time-stamp").

**How to apply it in a real build:**
- Key reconciliation on record identity and chain position. Use business references only to *propose*
  a match, and show any disagreement between identity and reference as an exception for a person to
  resolve.
- Give "found, reference changed or mismatched" its own status, distinct from confirmed, receipt only,
  rejected, contradictory and missing, with its own next action.
- Test every status by editing each business field of each record and asserting the record never
  disappears into "missing".

**The demo follows this principle (D-SITE-112, 20 Dec 2026).** `assessEvidence` finds each agency's
records for the case by identity (record ID and chain position) and uses batch and item references only
to confirm them. "No record from the agency" appears only when that agency's chain has no record for the
case. A record whose reference no longer matches gives the fifth status, "Found, reference changed", with
the next action "Check the record's reference with the agency before relying on it" and a suggested reply
that says we are confirming the agency's record. The lender's submissions are found the same way. Tests
edit every business field of every record in all five scenarios and check that none produces "missing",
and that the chip, record line, banner and suggested reply agree.
