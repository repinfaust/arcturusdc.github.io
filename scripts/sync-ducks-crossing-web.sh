#!/usr/bin/env bash
# Builds Ducks Crossing and copies it into the site (D-SITE-135).
set -euo pipefail

SITE_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
GAME_ROOT="${DUCKS_CROSSING_PATH:-/Users/davidloake/dev/ducks}"
TARGET_DIR="$SITE_ROOT/public/apps/ducks-crossing"

cd "$GAME_ROOT"
PATH="$HOME/.nvm/versions/node/v24.21.0/bin:$PATH"
npx tsc --noEmit
npx vite build --base=/apps/ducks-crossing/
test -f dist/index.html

mkdir -p "$TARGET_DIR"
rsync -a --delete dist/ "$TARGET_DIR/"
echo "Ducks Crossing synced from $(git rev-parse --short HEAD)."
