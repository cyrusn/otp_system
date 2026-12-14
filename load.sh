#!/bin/bash
set -euo pipefail

if [[ ! -s ./app.tar ]]; then
  echo "[Remote Load] app.tar is missing or empty." >&2
  exit 1
fi

echo "[Remote Load] Importing Docker image from app.tar..."
docker load -i ./app.tar
docker image inspect cyrusn/otp-system:latest >/dev/null
