#!/bin/bash
set -euo pipefail

echo "[Remote Deploy] Starting full service upgrade cycle..."

# 1. Load the new Docker image
./load.sh

# 2. Stop existing container if running
echo "[Remote Deploy] Stopping old container..."
docker stop otp-system || true

# 3. Remove old container
echo "[Remote Deploy] Removing old container..."
docker rm otp-system || true

# 4. Spawn new container using start.sh
./start.sh

# 5. Confirm the new image serves both expected routes before cleanup
echo "[Remote Deploy] Checking /otp and /otp/admin..."
route_check_output=''
for attempt in {1..30}; do
  if route_check_output=$(docker exec otp-system node -e '
    (async () => {
      for (const path of ["/otp", "/otp/admin"]) {
        const response = await fetch("http://127.0.0.1:3000" + path, {
          signal: AbortSignal.timeout(5000),
        });
        console.log(path + " returned HTTP " + response.status);
        if (!response.ok) process.exitCode = 1;
      }
    })().catch((error) => {
      console.error(error.message);
      process.exitCode = 1;
    });
  ' 2>&1); then
    printf '%s\n' "$route_check_output"
    break
  fi

  if [[ "$route_check_output" == *"HTTP 404"* ]]; then
    printf '%s\n' "$route_check_output" >&2
    echo "[Remote Deploy] Route check failed; refusing to report success." >&2
    exit 1
  fi

  if [[ "$attempt" -eq 30 ]]; then
    printf '%s\n' "$route_check_output" >&2
    echo "[Remote Deploy] Application did not pass route checks." >&2
    exit 1
  fi
  sleep 1
done

# 6. Clean up stale Docker resources to free disk space
echo "[Remote Deploy] Cleaning up build caches and dangling images..."
docker container prune -f
docker image prune -a -f

echo "[Remote Deploy] Service upgrade cycle completed successfully! 🚀"
