#!/bin/bash
set -euo pipefail

echo "[Build] Compiling otp-system Docker image for linux/amd64..."
docker buildx build --platform linux/amd64 --load -t cyrusn/otp-system:latest .

image_platform=$(docker image inspect --format '{{.Os}}/{{.Architecture}}' cyrusn/otp-system:latest)
if [[ "$image_platform" != "linux/amd64" ]]; then
  echo "[Build] Unexpected image platform: $image_platform" >&2
  exit 1
fi

echo "[Build] Saving image to app.tar..."
temporary_archive=$(mktemp ./app.tar.XXXXXX)
trap 'rm -f "$temporary_archive"' EXIT
docker save -o "$temporary_archive" cyrusn/otp-system:latest
test -s "$temporary_archive"
mv "$temporary_archive" app.tar
trap - EXIT

echo "[Build] Finished packaging. Ready to sync!"
