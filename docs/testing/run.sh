#!/bin/bash
# Tests the site in headless Chrome: links, leftover wording, widths, the consent banner and the console.
#
# Usage:  docs/testing/run.sh [folder to serve]        (default: the repo root)
# Needs:  Google Chrome and Python 3.
#
# Nothing reaches Google Analytics: the collection hosts are mapped to a closed port, so the tag loads,
# but every hit it tries to send is refused. The report checks that this held.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
SITE="$(cd "${1:-$HERE/../..}" && pwd)"
PORT="${PORT:-4173}"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
BLOCK="MAP *.google-analytics.com 127.0.0.1:9, MAP analytics.google.com 127.0.0.1:9, MAP *.doubleclick.net 127.0.0.1:9"

# The pages of the site. Add a new page here.
PAGES=(/ /blog/night-on-the-rio-dulce/)

OUT="$(mktemp -d "${TMPDIR:-/tmp}/svacidrain-test.XXXXXX")"
REPORT="$OUT/report.jsonl"; : > "$REPORT"

python3 "$HERE/serve.py" "$SITE" "$HERE/harness" "$PORT" "$REPORT" 2> "$OUT/server.log" &
server=$!
trap 'kill $server 2>/dev/null' EXIT
for i in $(seq 1 40); do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 0.25; done

# Headless Chrome on some Macs writes its output and then never exits.
# So each run waits for its result and then stops the browser.

harness() {   # harness <name> <page under /__t/, with query>: the page posts one line to the report when it is done
  local name="$1" path="$2" prof before pid
  prof="$(mktemp -d "$OUT/profile.XXXXXX")"; before=$(wc -l < "$REPORT")
  "$CHROME" --headless=new --disable-gpu --no-first-run --no-default-browser-check --disable-component-update \
    --user-data-dir="$prof" --window-size=1400,1000 --host-resolver-rules="$BLOCK" \
    --log-net-log="$OUT/netlog-$name.json" "http://127.0.0.1:$PORT$path" > /dev/null 2>&1 &
  pid=$!
  for i in $(seq 1 180); do
    sleep 0.5
    [ "$(wc -l < "$REPORT")" -gt "$before" ] && break
    kill -0 $pid 2>/dev/null || break
  done
  sleep 1.5; kill $pid 2>/dev/null; wait $pid 2>/dev/null; rm -rf "$prof"
  [ "$(wc -l < "$REPORT")" -gt "$before" ] && echo "ran $name" || echo "NO RESULT from $name"
}

console() {   # console <name> <path>: what a first visit writes to the browser console
  local name="$1" path="$2" prof pid
  prof="$(mktemp -d "$OUT/profile.XXXXXX")"
  "$CHROME" --headless=new --disable-gpu --no-first-run --no-default-browser-check --disable-component-update \
    --user-data-dir="$prof" --window-size=1280,900 --host-resolver-rules="$BLOCK" --enable-logging=stderr --v=0 \
    --virtual-time-budget=6000 --dump-dom "http://127.0.0.1:$PORT$path" > "$OUT/dom-$name.html" 2> "$OUT/console-$name.txt" &
  pid=$!
  for i in $(seq 1 60); do sleep 0.5; kill -0 $pid 2>/dev/null || break; grep -q '</html>' "$OUT/dom-$name.html" && break; done
  sleep 1; kill $pid 2>/dev/null; wait $pid 2>/dev/null; rm -rf "$prof"
  echo "ran console-$name"
}

echo "testing $SITE (about four minutes)"
harness launch "/__t/launch.html?pages=$(IFS=,; echo "${PAGES[*]}")"
n=0
for page in "${PAGES[@]}"; do for width in 1280 390; do
  n=$((n + 1)); harness "consent-$n" "/__t/consent.html?w=$width&u=$page"
done; done
console control "/__t/control.html"      # a page that logs an error on purpose: proves that the check can see one
n=0
for page in "${PAGES[@]}"; do n=$((n + 1)); console "page-$n" "$page"; done

python3 "$HERE/report.py" "$OUT" "${PAGES[@]}"; status=$?
echo "raw results: $OUT"
exit $status
