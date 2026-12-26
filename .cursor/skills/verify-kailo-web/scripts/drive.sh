#!/usr/bin/env bash
set -euo pipefail

WEB_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../.." && pwd)"
STATE_DIR="${VERIFY_STATE_DIR:-}"
if [[ -z "$STATE_DIR" && -f /tmp/kailo-web-verify-current ]]; then
  STATE_DIR="$(cat /tmp/kailo-web-verify-current)"
fi
ARTIFACT_DIR="${VERIFY_ARTIFACT_DIR:-}"
if [[ -z "$ARTIFACT_DIR" && -n "$STATE_DIR" && -f "$STATE_DIR/artifact_dir" ]]; then
  ARTIFACT_DIR="$(cat "$STATE_DIR/artifact_dir")"
fi
ARTIFACT_DIR="${ARTIFACT_DIR:-/tmp/kailo-verify-artifacts/manual}"
mkdir -p "$ARTIFACT_DIR/web"

"$WEB_ROOT/.cursor/skills/verify-kailo-web/scripts/doctor.sh"

WORKER_LOG="${VERIFY_WORKER_LOG:-}"
if [[ -z "$WORKER_LOG" && -f /tmp/kailo-be-verify-current ]]; then
  WORKER_LOG="$(cat /tmp/kailo-be-verify-current)/worker.log"
fi

cd "$WEB_ROOT/e2e"
if [[ ! -d node_modules ]]; then
  npm install
fi
npx playwright install chromium >/dev/null
WEB_BASE_URL="${WEB_BASE_URL:-http://localhost:3000}" \
API_BASE_URL="${API_BASE_URL:-http://localhost:8080}" \
VERIFY_WORKER_LOG="${WORKER_LOG:-/tmp/kailo-worker.log}" \
  npm run test:e2e | tee "$ARTIFACT_DIR/web/playwright.txt"
cp -R playwright-report "$ARTIFACT_DIR/web/playwright-report" 2>/dev/null || true
cp -R test-results "$ARTIFACT_DIR/web/test-results" 2>/dev/null || true
echo "FE evidence: $ARTIFACT_DIR/web"
