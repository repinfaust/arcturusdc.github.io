#!/bin/sh
# Orbit demo proof pack. Fictional data only.
# Checks, for every chain head listed in manifest.json:
#   1. the imprint, recomputed with openssl from the head's orgId, blockIndex and eventHash;
#   2. both time-stamp replies, with openssl ts -verify against the CA files in ca/;
#   3. with Node 22 or later, every block's hash and link (verify-chain.mjs).
# Needs OpenSSL 3 (macOS: brew install openssl@3, then OPENSSL=$(brew --prefix openssl@3)/bin/openssl sh verify.sh).
set -u
cd "$(dirname "$0")"
OPENSSL="${OPENSSL:-openssl}"
if [ -d ca ]; then CA=ca; else CA=../ca; fi
fail=0
heads=$(grep -o '{"orgId":"[a-z0-9_-]*","blockIndex":[0-9]*,"eventHash":"[0-9a-f]*","imprint":"[0-9a-f]*"}' manifest.json)
[ -n "$heads" ] || { echo "FAIL: no chain heads found in manifest.json"; exit 1; }
for head in $heads; do
  org=$(printf '%s' "$head" | sed 's/.*"orgId":"\([^"]*\)".*/\1/')
  block=$(printf '%s' "$head" | sed 's/.*"blockIndex":\([0-9]*\).*/\1/')
  hash=$(printf '%s' "$head" | sed 's/.*"eventHash":"\([0-9a-f]*\)".*/\1/')
  imprint=$(printf '%s' "$head" | sed 's/.*"imprint":"\([0-9a-f]*\)".*/\1/')
  record="{\"blockIndex\":$block,\"eventHash\":\"$hash\",\"orgId\":\"$org\"}"
  got=$(printf '%s' "$record" | "$OPENSSL" dgst -sha256 -r | cut -d' ' -f1)
  if [ "$got" = "$imprint" ]; then
    echo "OK   $org block $block: imprint $imprint"
  else
    echo "FAIL $org block $block: imprint recomputes to $got, manifest says $imprint"; fail=1
  fi
  for tsa in digicert sectigo; do
    if out=$("$OPENSSL" ts -verify -digest "$imprint" -in "$org-$tsa.tsr" -CAfile "$CA/$tsa.pem" 2>&1); then
      echo "OK   $org block $block: $tsa time-stamp verified"
    else
      echo "FAIL $org block $block: $tsa time-stamp: $(printf '%s' "$out" | tail -n 2 | tr '\n' ' ')"; fail=1
    fi
  done
done
if command -v node >/dev/null 2>&1; then
  node verify-chain.mjs || fail=1
else
  echo "SKIP chain: Node not found; block hashes and links not recomputed"
fi
if [ "$fail" -eq 0 ]; then echo "ALL CHECKS PASSED"; else echo "CHECKS FAILED"; fi
exit $fail
