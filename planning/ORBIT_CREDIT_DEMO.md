# Orbit | Credit file walkthrough

## Present CF-017

Use **/apps/stea/orbit** for the public walkthrough. The signed-in **/apps/stea/orbit/poc**
opens on the same exercise. Neither requires seeding the sandbox. Use a fresh page
for each presentation. The exercise keeps selections in component state and only
creates a local file if the user asks to download one.

1. Ask a complaints handler and a reporting colleague what they would tell the caller.
   Start with **Batch receipt only**. The lender corrected its record and sent C17 to
   both agencies. Agency A confirmed application. Agency B acknowledged batch B42.
2. Select **Reveal case assessment**. Ask which record could settle the remaining
   question. A file receipt leaves the individual outcome unknown.
3. Try **No response**, **Correction rejected**, then **Conflicting replies**. Ask who
   would chase each exception. Neither silence nor a batch receipt implies rejection.
4. Select **Correction applied**. Both agencies now confirm C17. What the customer
   can see on a refreshed report remains unknown.
5. Download the fictional JSON summary. Inspect the references and next action.
   **Start over** restores the original five records without touching the database.
6. Ask how many comparable cases they have per month and how long a second handler
   spends finding each response. Use only fictional examples throughout.

The timeline is a fixed exercise with deterministic rules. No bureau integration,
customer record lookup, AI inference, signature verification, external timestamps
or automatic decision occurs in this exercise. The contact link opens an email draft.

## Shared sandbox only

**Open shared sandbox** switches to the existing v1 Firestore dashboard. It requires
the existing STEa session and workspace membership. All sandbox participants can
read the same demo subject. Never enter personal records, customer identifiers or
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
