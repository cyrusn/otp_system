#!/bin/bash
set -euo pipefail

LOCATION='otp_system'
DEST='root@calp'

if [[ ! -s app.tar ]]; then
  echo "[Sync] app.tar is missing or empty; run ./build.sh first." >&2
  exit 1
fi

echo "[Sync] Making directory on server..."
ssh "$DEST" "mkdir -p ~/$LOCATION"

echo "[Sync] Syncing app.tar and server control scripts to $DEST..."
rsync -rvv app.tar load.sh restart.sh start.sh init-db.sh .env.production "$DEST:~/$LOCATION/"
if ! ssh "$DEST" "test -s ~/$LOCATION/app.tar"; then
  echo "[Sync] The uploaded app.tar is missing or empty on the server." >&2
  exit 1
fi

echo "[Sync] Sync finished!"
