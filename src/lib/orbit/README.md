# Orbit POC Implementation

The public Orbit page and the workspace PoC open on the same fictional case, CF-017.
See [the demo guide](../../../planning/ORBIT_CREDIT_DEMO.md) for the walkthrough,
limitations and safe handling of the separate shared sandbox.

## Architecture

### Core Components

1. **Signatures** (`signatures.js`)
   - HMAC-SHA256 event signing (Orbit holds the secret; nested values and chain links are not yet covered, see planning/ORBIT_EVIDENCE_CHAIN_PLAN.md §0)
   - SHA-256 hash of each snapshot's top-level fields as recorded (nested values not covered)
   - Signature verification by Orbit, with Orbit's own secret

2. **Event Types** (`eventTypes.js`)
   - Event type definitions
   - Schema validation
   - Event ID generation

3. **Database** (`db.js`)
   - Firestore collection helpers
   - CRUD operations for orgs, snapshots, events, consent state, alerts

4. **Policy Engine** (`policyEngine.js`)
   - Checks on declared events only
   - Consent violation checking
   - Snapshot hash comparison (top-level fields only)
   - Volume threshold check (not wired into event creation)

### API Routes

- `POST /api/orbit/orgs` - Create/update organisation
- `GET /api/orbit/orgs` - List/get organisations
- `POST /api/orbit/snapshots` - Create snapshot
- `GET /api/orbit/snapshots` - Get snapshot
- `POST /api/orbit/events` - Create ledger event
- `GET /api/orbit/events` - Query events
- `POST /api/orbit/verification/request` - Request verification
- `GET /api/orbit/alerts` - Get alerts
- `GET /api/orbit/consent` - Get consent state

### UI

- `/apps/stea/orbit/poc` - POC Dashboard with:
  - Overview of orgs and stats
  - Event timeline
  - Consent management view
  - Policy alerts
  - Org sandbox for simulating events

## Usage

### 1. Seed Demo Data

Signed in as the owner, choose Open shared sandbox in the PoC and click "Seed Demo Data" to create:
- 4 demo organisations (org IDs experian, shown as Agency A (Demo); challenger_bank; broker_app; healthcare_provider)
- Demo user: `user_12345`

### 2. Simulate Events

Use the "Org Sandbox" tab to:
- Register/update user profiles
- Grant/revoke consent
- Declare data usage
- Request verifications

### 3. View Results

- **Timeline**: See all events in chronological order
- **Consent**: View current consent state per org/scope
- **Alerts**: See policy violations and anomalies

## Firestore Collections

- `orbit_orgs` - Organisation metadata, API key hashes, server-only signing credentials, scope configs
- `orbit_snapshots` - Off-ledger user profile snapshots. The shared sandbox stores the supplied fictional profile data here, separate from event metadata
- `orbit_ledger_events` - Event log (not append-only: the owner reset deletes from it)
- `orbit_consent_state` - Derived consent state per user/org/scope
- `orbit_verification_routes` - Verification routing config (future)
- `orbit_alerts` - Policy violation alerts

## Authentication

The sandbox page and every route above are owner-only, checked on the server (D-SITE-126). Anyone else gets a 404 from the page and a 403 from the API. Reset also needs `{ confirm: 'RESET' }`. The public demo at `/apps/stea/orbit` uses static files and none of these routes. The three organisation write routes also require these headers. API keys expire after 90 days.
- `X-Orbit-Org-Id`: Organisation ID
- `X-Orbit-Api-Key`: API key (generated on org creation)

## Event Flow

1. Org creates snapshot → `PROFILE_REGISTERED` event
2. Org updates snapshot → `PROFILE_UPDATED` event
3. User grants consent → `CONSENT_GRANTED` event → consent state updated
4. Org uses data → `DATA_USED` event → policy engine checks consent
5. Org shares data → `DATA_SHARED` event → policy engine validates recipient
6. Verification request → `VERIFICATION_REQUESTED` → simulated verifier → `VERIFICATION_RESPONDED`

`POST /api/orbit/verify/external` is also simulated: Orbit re-checks its own signature with its own secret. No external party is involved.

## Known v1 limits

- Block numbers can repeat: v1 reads the latest block and then writes, without a transaction. Not fixed, because v1 is a prototype; chain v2 (`evidenceStore.js`) appends in a transaction.

## Policy Engine Rules

1. **Usage without Consent**: Flags `DATA_USED`/`DATA_SHARED` events without active consent
2. **Unknown Recipient**: Flags `DATA_SHARED` to non-existent orgs
3. **Hash Mismatch**: Flags a snapshot whose recomputed top-level hash differs from the recorded one
4. **Anomalous Volume**: Detects unusual access patterns (future)

## Next Steps

- [ ] Add integrity check UI
- [ ] Implement snapshot versioning UI
- [ ] Add event filtering and search
- [ ] Create org onboarding UI
- [ ] Add export functionality
- [ ] Implement real verification providers (none exist; all verification responses are simulated)
- [ ] Add multi-user support
- [ ] Enhance policy engine with ML-based anomaly detection

