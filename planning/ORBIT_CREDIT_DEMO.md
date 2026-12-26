# Orbit | Credit file walkthrough

## Present CF-017

Use **/apps/stea/orbit**, signed out, and no other Orbit page. Use a fresh page
for each presentation. The exercise keeps selections in component state and only
creates a local file if the user asks to download one.

1. Ask a complaints handler and a reporting colleague what they would tell the caller.
   Start with **Receipt only**. The lender corrected its own record and asked both agencies for a
   manual amendment (C17, request M42). Agency A confirmed application. Agency B acknowledged the request.
   If asked why it isn't in the monthly file: one agency's public file specification says earlier
   monthly status codes can only be changed by manual amendment (source in D-SITE-132). Don't assume every agency works the same way.
2. Select **Reveal case assessment**. Ask which record could settle the remaining
   question. A receipt leaves the outcome unknown.
3. Try **No response**, **Correction rejected**, then **Conflicting replies**. Ask who
   would chase each exception. Neither silence nor a receipt implies rejection.
4. Select **Correction applied**. Both agencies now confirm C17. What the customer
   can see on a refreshed report remains unknown.
5. Point to each agency's status and record integrity. Then the response clock: Agency
   B referred the dispute (R30) on 30 Oct (first in the case history) and the lender responded on 05 Nov, day 6 of
   the 14 days proposed in FCA CP26/7 for the lender's response. Say it is a proposal;
   final rules are pending. Agency outcomes are timed from submission, with no deadline.
6. **Check it yourself.** Each organisation's records are a hash-linked chain whose
   last record was time-stamped by DigiCert and Sectigo. In **Change a record**, flip
   Agency B's outcome. The block's hash fails, the next link fails and the anchor no
   longer matches. Select **Reset**. Status and integrity are separate: an unchanged
   record shows what was declared, not that it is true.
7. Download the proof pack. `sh verify.sh` (OpenSSL 3, and Node 18 or later for the records) re-checks both time-stamps and
   every hash without Orbit. Orbit's HMAC signatures used a discarded one-off secret
   and are not part of the check.
8. Download the fictional JSON summary. **Start over** restores the original records.
   Ask how many comparable cases they have per month and how long a second handler
   spends finding each response. Use only fictional examples throughout.

The records and rules are fixed and fictional. No bureau integration, customer record
lookup, AI inference or automatic decision occurs. The browser recomputes hashes, links
and imprints; `verify.sh` checks the time-stamp signatures. The page reads only its own
static files under `/orbit/demo/credit/`. The contact link opens an email draft.

## Shared sandbox: internal, not for buyers

Older technical prototype (v1): shared demo data and Orbit-only checks, not the anchored evidence
above. The public page doesn't link to it (D-SITE-124). Don't show it in a buyer walkthrough.

**/apps/stea/orbit/poc** opens on the same credit case. **Open shared sandbox** switches to
the existing v1 Firestore dashboard. The page and its API are owner-only (D-SITE-126): anyone
else gets a 404 or a 403. Never enter personal records, customer identifiers or
production credentials. Keep the API console closed during presentations.

- **Seed Demo Data** creates missing demo organisations. Re-seeding an existing one
  leaves its keys and expiry unchanged. New API keys are returned once and kept in
  memory by the PoC. HMAC signing material remains server-side.
- A known legacy demo key, a retired key or an expired key cannot write. After an
  owner review, the verified owner can use **Org Sandbox → Organisation → Replace
  demo keys** for a selected seeded organisation. This invalidates the old API key
  for every tab. A new key lasts up to 90 days. This action retains earlier signing
  material for historical checks. The old embedded demo secrets were public to
  anyone with the source, so a historical match cannot establish origin.
- The mock verifier uses the Agency A (Demo) organisation (org ID `experian`). Its key must also be current.
  An existing active key can be entered directly in the password field. The UI has
  no credential recovery feature. Do not use Reset Sandbox for credential renewal.
- **Reset Sandbox** deletes every sandbox record and the demo organisations. It asks for
  RESET to be typed, and the server checks that too.
- The legacy summary is an unverified export of the display. HMAC-SHA256 is a
  message authentication code. The v1 format excludes links and does not fully
  cover nested fields. Two expected test failures document these limits. Policy
  alerts reflect current recorded scope grants and declared actions only.
- The AI documentation prototype requires a separately configured server-only
  ORBIT_SYSTEM_SECRET with at least 32 characters of strong random material.
  Missing configuration refuses ingestion and generation. Only use synthetic logs.
  No real data, credentials, keys, anchors or deployments were changed by this work.

## Before any real-data pilot

Obtain a separate decision covering permitted data, retention, workspace isolation,
custody and independent assessment. Inventory transport and signing dependencies,
provider migration options, certificate lifetimes and timestamp renewal. Do not
transfer the private v2 ledger's assurance to the demos. No post-quantum migration
or new infrastructure is part of CF-017.

Run `npm run test:orbit` with Node 24 and `npm run build`. Check the five scenarios,
summary and reset in a browser. Confirm a signed-out request to /apps/stea/orbit/poc
redirects to STEa. Rehearse authorised Firestore actions only in a configured workspace
with permission to create demo records or renew keys.
