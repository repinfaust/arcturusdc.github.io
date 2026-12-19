# Orbit cryptographic inventory

**Status:** written 19 December 2026 for D-SITE-107 (WS5 of `ORBIT_COMMERCIAL_BUILD_SPEC.md`).
Documentation first. The only code change is recording algorithms on new anchors.
**Scope:** the Orbit code in this repo. Nothing here changes stored chains, David's ledger or its anchors.

## What Orbit relies on

| Primitive | Where it is used | Risk class | If it weakens |
|---|---|---|---|
| **HMAC-SHA256** | v1 event signatures (`signatures.js:75`); chain v2 signatures (`chainV2.js:30`); the demo bundles (secret discarded) | Symmetric MAC. Orbit holds the key, so it proves only "unchanged since Orbit signed, if you trust Orbit". | Low practical risk: HMAC-SHA256 has a large margin against known and quantum attacks. Key custody is the real exposure. A leaked secret lets anyone re-sign, which is why anchoring exists. The demo secrets were discarded, so their HMACs cannot be checked by anyone. |
| **SHA-256** | Chain v2 event hashes (`chainV2.js:34`); anchor imprints (`anchors.js:26`); v1 hashes and snapshot hashes (`signatures.js:105`, `:134`); API key hashes (`orgKeys.js:15`); the browser verifier (WebCrypto) | Hash function: collision and second-preimage resistance | Every chain link and anchor imprint depends on it. A practical second-preimage attack would let a changed record keep its hash. Grover's algorithm leaves about 128-bit preimage strength, still adequate. Response: re-hash under a newer function and re-anchor (below). API key hashes would only need re-issuing. |
| **TSA token signatures** | RFC 3161 tokens from DigiCert and Sectigo, verified with `openssl ts -verify` (`scripts/orbit/anchor.mjs`) | Classical public-key signatures (RSA; the TSAs may move to ECDSA or post-quantum) | The anchors' independence rests on these. Real tokens (19 Dec 2026): Sectigo **RSA-4096 with SHA-384**; DigiCert **RSA-4096 with SHA-256**. New anchors record this as `tsaSigAlg`. A large quantum computer would break RSA and ECDSA. A token issued before that point remains evidence only if it is re-time-stamped under a stronger algorithm first. |
| **TSA certificate expiry** | The same tokens' certificate chains | Operational | After the signer certificate expires, `openssl ts -verify` fails at the current time unless the check uses the token's own time. Sectigo (fixture token): signer R37 until **24 Jun 2037**; cross-signed Root R46 and USERTrust RSA root until **18 Jan 2038**; CA R41 until 24 Mar 2041. DigiCert (real tokens, 19 Dec 2026): responder "Timestamp Responder 2026 1" until 4 Nov 2037; CA "Trusted G4 TimeStamping RSA4096 SHA256 2025 CA1" until 14 Jan 2038; self-signed Trusted Root G4 (the `ca/` file) until 15 Jan 2038. **The token also carries a cross-signed Trusted Root G4 that expires on 9 Nov 2031,** the earliest date found. Verification today chains to the self-signed root, but plan the first re-time-stamp before **9 Nov 2031**. |
| **TLS** | Firebase (Admin SDK, client SDK) and the site itself | Transport (classical key exchange today) | Harvest-now, decrypt-later affects confidentiality in transit, not the integrity of anchored records. TSA requests go over plain **HTTP**, which is safe because each reply is verified (imprint, nonce, signature, vendor) and only a hash is sent. |
| **WS3 signature algorithms** | Not built. WS3 is parked (19 Dec 2026). | — | When built, use the design in the spec: algorithm-agile `orgSignatures[{alg, keyId, sig}]`, hybrid Ed25519 + ML-DSA-65 (FIPS 204). Node 24.21 can generate ML-DSA-65 keys natively. |

## Recorded on new anchors (code, this entry)

- `hashAlg: 'sha256'` on each new ledger anchor record (`anchorHead`), on each demo `anchor-<org>.json`
  and in each demo `manifest.json`.
- `tsaSigAlg` per token, read from the token's SignerInfo (`anchor.mjs` `tokenSigAlg`), for example
  `rsaEncryption with sha384`.
- Older records without these fields stay valid; `checkAnchors` does not require them (tested).

## Re-time-stamping policy (document only, nothing implemented)

1. **When.** Re-anchor an existing anchor before the earliest certificate expiry in its token chains, or
   as soon as either the hash or a TSA's signature algorithm is deprecated. Whichever comes first.
2. **What.** Time-stamp the hash of the existing anchor record *and its tokens* (not just the chain
   head), so the new token vouches for the old evidence as it stood. Keep every renewal: each one links
   to the last. This is the Evidence Record Syntax idea from RFC 4998.
3. **Hash change.** If SHA-256 weakens, re-hash the archived data under the new function first, then
   time-stamp that (RFC 4998 hash-tree renewal). The old chain stays as it is; the renewal sits beside it.
4. **Optional third anchor.** OpenTimestamps (Bitcoin), as already assessed in
   `ORBIT_ANCHOR_RECOMMENDATION.md`. Not implemented.

## Out of scope

Migrating stored chains, re-anchoring David's ledger, new infrastructure, and any change to v1 events.
