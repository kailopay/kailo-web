#!/usr/bin/env bash
set -euo pipefail

WEB_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
BE_ROOT="${KAILO_BE_ROOT:-$(cd "$WEB_ROOT/../kailo-be" && pwd)}"
RUN_ID="${VERIFY_RUN_ID:-$(date -u +%Y%m%dT%H%M%SZ)}"
STATE_DIR="${VERIFY_STATE_DIR:-/tmp/kailo-web-verify-${RUN_ID}}"
ARTIFACT_DIR="${VERIFY_ARTIFACT_DIR:-/tmp/kailo-verify-artifacts/${RUN_ID}}"
WEB_PORT="${WEB_PORT:-3000}"
API_ORIGIN="${API_ORIGIN:-http://localhost:8080}"

mkdir -p "$STATE_DIR" "$ARTIFACT_DIR"
printf '%s\n' "$RUN_ID" > "$STATE_DIR/run_id"
printf '%s\n' "$ARTIFACT_DIR" > "$STATE_DIR/artifact_dir"
printf '%s\n' "$STATE_DIR" > /tmp/kailo-web-verify-current

port_busy() {
  python3 - "$1" <<'PY'
import socket, sys
port = int(sys.argv[1])
sock = socket.socket()
sock.settimeout(0.3)
busy = sock.connect_ex(("127.0.0.1", port)) == 0
sock.close()
sys.exit(0 if busy else 1)
PY
}

if [[ ! -d "$BE_ROOT" ]]; then
  echo "Backend checkout not found at $BE_ROOT. Set KAILO_BE_ROOT." >&2
  exit 1
fi

if ! curl -sf "${API_ORIGIN}/readyz" >/dev/null; then
  echo "Starting backend verification stack from $BE_ROOT"
  VERIFY_RUN_ID="$RUN_ID" VERIFY_ARTIFACT_DIR="$ARTIFACT_DIR" \
    "$BE_ROOT/.cursor/skills/verify-kailo-be/scripts/launch.sh"
  printf '1\n' > "$STATE_DIR/started_backend"
fi

if port_busy "$WEB_PORT"; then
  if [[ -f "$STATE_DIR/web.pid" ]] && kill -0 "$(cat "$STATE_DIR/web.pid")" 2>/dev/null; then
    echo "Frontend already launched by this verification run at http://127.0.0.1:${WEB_PORT}"
    exit 0
  fi
  echo "Port ${WEB_PORT} is already in use by a process this run did not start. Refusing to double-drive a shared frontend." >&2
  exit 1
fi

cd "$WEB_ROOT"
if [[ ! -d node_modules ]]; then
  npm install
fi

nohup env API_ORIGIN="$API_ORIGIN" npm run dev -- --port "$WEB_PORT" >"$STATE_DIR/web.log" 2>&1 &
echo $! > "$STATE_DIR/web.pid"

for _ in $(seq 1 90); do
  if curl -sf "http://127.0.0.1:${WEB_PORT}/" -o "$STATE_DIR/home.html" \
    && grep -q "The IDR and XLM corridor" "$STATE_DIR/home.html"; then
    echo "Frontend ready at http://127.0.0.1:${WEB_PORT}"
    echo "STATE_DIR=$STATE_DIR"
    echo "ARTIFACT_DIR=$ARTIFACT_DIR"
    if [[ -f /tmp/kailo-be-verify-current ]]; then
      echo "WORKER_LOG=$(cat /tmp/kailo-be-verify-current)/worker.log"
    fi
    exit 0
  fi
  sleep 1
done

echo "Frontend did not become ready. Last log lines:" >&2
tail -40 "$STATE_DIR/web.log" >&2 || true
exit 1
