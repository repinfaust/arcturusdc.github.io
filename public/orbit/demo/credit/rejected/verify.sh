#!/bin/sh
# Orbit demo proof pack. Fictional data only.
# Requirements: OpenSSL 3 for the time-stamps; Node 22 or later for the records themselves.
# Prints the overall result first, then each check:
#   1. the imprint, recomputed with openssl from each head's orgId, blockIndex and eventHash in manifest.json;
#   2. both time-stamp tokens, with openssl ts -verify against the CA files in ca/;
#   3. every block's hash and link (verify-chain.mjs, Node 22 or later).
# Exit 0: all checks passed. Exit 1: a check failed. Exit 2: INCOMPLETE, the time-stamps were checked
# but the records were not (no Node 22+), so an edited record would not be caught.
# macOS: brew install openssl@3, then OPENSSL=$(brew --prefix openssl@3)/bin/openssl sh verify.sh
set -u
cd "$(dirname "$0")"
OPENSSL="${OPENSSL:-openssl}"
if [ -d ca ]; then CA=ca; else CA=../ca; fi
fail=0
incomplete=0
why=""
report=""
say() { report="$report$1
"; }
heads=$(grep -o '{"orgId":"[a-z0-9_-]*","blockIndex":[0-9]*,"eventHash":"[0-9a-f]*","imprint":"[0-9a-f]*"}' manifest.json)
if [ -z "$heads" ]; then say "FAIL no chain heads found in manifest.json"; fail=1; fi
for head in $heads; do
  org=$(printf '%s' "$head" | sed 's/.*"orgId":"\([^"]*\)".*/\1/')
  block=$(printf '%s' "$head" | sed 's/.*"blockIndex":\([0-9]*\).*/\1/')
  hash=$(printf '%s' "$head" | sed 's/.*"eventHash":"\([0-9a-f]*\)".*/\1/')
  imprint=$(printf '%s' "$head" | sed 's/.*"imprint":"\([0-9a-f]*\)".*/\1/')
  record="{\"blockIndex\":$block,\"eventHash\":\"$hash\",\"orgId\":\"$org\"}"
  got=$(printf '%s' "$record" | "$OPENSSL" dgst -sha256 -r | cut -d' ' -f1)
  if [ "$got" = "$imprint" ]; then
    say "OK   $org block $block: imprint matches the recorded hash ($imprint)"
  else
    say "FAIL $org block $block: imprint recomputes to $got, manifest says $imprint"; fail=1
  fi
  for tsa in digicert sectigo; do
    if out=$("$OPENSSL" ts -verify -digest "$imprint" -in "$org-$tsa.tsr" -CAfile "$CA/$tsa.pem" 2>&1); then
      say "OK   $org block $block: $tsa: token valid for the recorded hash"
    else
      say "FAIL $org block $block: $tsa: token not valid for the recorded hash: $(printf '%s' "$out" | tail -n 2 | tr '\n' ' ')"; fail=1
    fi
  done
done
say "(the token lines check the hash recorded in manifest.json; the chain lines check the records behind it)"
if ! command -v node >/dev/null 2>&1; then
  say "NOT CHECKED records: Node not found. Install Node 22 or later to check every record's hash and link."
  incomplete=1; why="Node not found"
else
  node_version=$(node -e 'process.stdout.write(process.versions.node)' 2>/dev/null || echo unknown)
  node_major=$(printf '%s' "$node_version" | cut -d. -f1)
  case "$node_major" in ''|*[!0-9]*) node_major=0 ;; esac
  if [ "$node_major" -lt 22 ]; then
    say "NOT CHECKED records: Node $node_version found; Node 22 or later is needed to check every record's hash and link."
    incomplete=1; why="found Node v$node_version, need 22+"
  elif chain=$(node verify-chain.mjs 2>&1); then
    say "$chain"
  else
    say "$chain"; fail=1
  fi
fi
if [ "$fail" -ne 0 ]; then
  echo "RESULT: CHECKS FAILED"; status=1
elif [ "$incomplete" -ne 0 ]; then
  echo "RESULT: INCOMPLETE: time-stamps verified, records NOT checked ($why)"; status=2
else
  echo "RESULT: ALL CHECKS PASSED"; status=0
fi
printf '%s' "$report"
exit $status
