#!/bin/bash
# Takes a screenshot of a page in headless Chrome, to look at a layout by eye.
#
# Usage:  docs/testing/screenshot.sh <url> <out.png> [width] [height]
#
# For a phone width, or for a part further down the page, go through the frame page of the test server
# (start it with: python3 docs/testing/serve.py . docs/testing/harness 4173 /tmp/report.jsonl):
#   .../__t/frame.html?w=390&vh=780&u=/          the top of the homepage at 390 pixels
#   .../__t/frame.html?w=1280&y=3000&u=/         the homepage from 3000 pixels down
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
url="$1"; out="$2"; width="${3:-1280}"; height="${4:-900}"
prof="$(mktemp -d "${TMPDIR:-/tmp}/svacidrain-shot.XXXXXX")"
rm -f "$out"
"$CHROME" --headless=new --disable-gpu --no-first-run --no-default-browser-check --disable-background-networking \
  --disable-component-update --hide-scrollbars --user-data-dir="$prof" --window-size="$width,$height" \
  --virtual-time-budget=6000 --screenshot="$out" "$url" > /dev/null 2>&1 &
pid=$!
# Headless Chrome may not exit after writing the file: wait until the file stops growing, then stop the browser.
last=-1
for i in $(seq 1 80); do
  sleep 0.5
  kill -0 $pid 2>/dev/null || break
  if [ -s "$out" ]; then size=$(wc -c < "$out"); [ "$size" = "$last" ] && break; last=$size; fi
done
kill $pid 2>/dev/null; wait $pid 2>/dev/null; rm -rf "$prof"
[ -s "$out" ] && echo "wrote $out"
