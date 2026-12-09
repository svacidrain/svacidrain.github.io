#!/bin/bash
# Makes one REAL visit to the live site: opens the page in a fresh headless Chrome, presses "Accept" in the
# consent bar, and prints what was sent to Google and how Google answered.
#
# Usage:  docs/testing/live-visit.sh [url] [second url]
# Needs:  Google Chrome and Node 22 or newer.
#
# Each run adds one visitor to the real Analytics property. Use it to find out whether measuring works
# end to end, not as a routine test; run.sh is the routine test and sends nothing.
#
# The browser gets an ordinary user agent. With the "HeadlessChrome" one, Analytics is likely to file the
# visit under known bots and leave it out of the reports, and the test would show nothing.
HERE="$(cd "$(dirname "$0")" && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PORT="${DEVTOOLS_PORT:-9333}"
prof="$(mktemp -d "${TMPDIR:-/tmp}/svacidrain-visit.XXXXXX")"
"$CHROME" --headless=new --disable-gpu --no-first-run --no-default-browser-check --disable-component-update \
  --remote-debugging-port="$PORT" --user-data-dir="$prof" --window-size=1280,900 \
  --user-agent="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36" \
  about:blank > /dev/null 2>&1 &
pid=$!
for i in $(seq 1 40); do curl -s -o /dev/null -m 2 "http://127.0.0.1:$PORT/json/version" && break; sleep 0.25; done
node "$HERE/live-visit.mjs" "$PORT" "${1:-https://www.svacidrain.com/}" ${2:+"$2"}
kill $pid 2>/dev/null; wait $pid 2>/dev/null; rm -rf "$prof"
