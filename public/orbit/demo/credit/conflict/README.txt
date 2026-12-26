Orbit proof pack: credit file correction, scenario "Conflicting replies" (conflict)
Fictional data only. Every organisation, reference and date is invented.

REQUIREMENTS
  OpenSSL 3            checks the time-stamps.
  Node 18 or later     checks the records themselves: every record's hash and link.
Without Node 18+, verify.sh reports INCOMPLETE and exits 2: the time-stamps are checked, but an
edited record would not be caught. You can check the records in your browser instead, in "Check it
yourself" at https://www.arcturusdc.com/apps/stea/orbit
(macOS: brew install openssl@3, then OPENSSL=$(brew --prefix openssl@3)/bin/openssl sh verify.sh)

WHAT THIS IS
Case CF-017: a lender corrected a disputed missed payment and sent correction C17 to two
credit reference agencies. Each fictional organisation has its own chain of records:
  chain-demo-lender.json      what the lender declared
  chain-demo-agency-a.json    what Agency A declared
  chain-demo-agency-b.json    what Agency B declared
Each record's SHA-256 hash covers its contents and the previous record's hash. The last record
of each chain was time-stamped by DigiCert and by Sectigo (RFC 3161). Each authority signed
"this imprint existed at this time", where the imprint is the SHA-256 of
{"blockIndex":N,"eventHash":"...","orgId":"..."}.

CHECK IT YOURSELF
  sh verify.sh
The first line is the result: ALL CHECKS PASSED (exit 0), CHECKS FAILED (exit 1) or INCOMPLETE
(exit 2). It recomputes each imprint, runs openssl ts -verify on both time-stamp tokens against the
CA files in ca/, and recomputes every record's hash and link.
For one head by hand:
  openssl ts -verify -digest <imprint from manifest.json> -in demo-lender-digicert.tsr -CAfile ca/digicert.pem
Edit any record and run it again: the check fails.

WHAT IT SHOWS AND WHAT IT DOESN'T
It shows the records are unchanged since the time in each time-stamp.
It does not show that a declaration is true, or that every action was reported.
Orbit's own HMAC signatures used a one-off secret that was discarded after the build, so nobody,
including Orbit, can check or recreate them. They are not part of this check.
