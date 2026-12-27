#!/usr/bin/env bash
set -euo pipefail

WEB_PORT="${WEB_PORT:-3000}"
API_ORIGIN="${API_ORIGIN:-http://localhost:8080}"
STATE_DIR="${VERIFY_STATE_DIR:-}"
if [[ -z "$STATE_DIR" && -f /tmp/kailo-web-verify-current ]]; then
  STATE_DIR="$(cat /tmp/kailo-web-verify-current)"
fi

fail() {
  echo "doctor: $*" >&2
  exit 1
}

[[ -n "$STATE_DIR" && -d "$STATE_DIR" ]] || fail "no verification state directory; run launch.sh first"
[[ -f "$STATE_DIR/web.pid" ]] || fail "missing web.pid"
kill -0 "$(cat "$STATE_DIR/web.pid")" 2>/dev/null || fail "frontend pid is not running"

home_code="$(curl -s -o /tmp/kailo-web-doctor-home.html -w '%{http_code}' "http://127.0.0.1:${WEB_PORT}/")"
[[ "$home_code" == "200" ]] || fail "GET / returned HTTP $home_code"
grep -q "The IDR and XLM corridor" /tmp/kailo-web-doctor-home.html || fail "homepage is missing the marketing headline"

ready="$(curl -sf "${API_ORIGIN}/readyz")" || fail "backend ${API_ORIGIN}/readyz failed"
[[ "$ready" == *'"status":"ready"'* ]] || fail "backend is not ready: $ready"

proxied="$(curl -sf "http://127.0.0.1:${WEB_PORT}/readyz")" || fail "frontend /readyz rewrite failed; is API_ORIGIN set to the local API?"
[[ "$proxied" == *'"status":"ready"'* ]] || fail "frontend is not proxying the local API: $proxied"

echo "doctor: frontend http://127.0.0.1:${WEB_PORT} ready"
echo "doctor: backend ${API_ORIGIN} ready"
echo "doctor: state $STATE_DIR"
