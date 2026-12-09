#!/bin/bash
# Asks the live site for the addresses that must exist and for those that must be gone, and compares.
# Usage:  docs/testing/live-check.sh
B="${SITE_URL:-https://www.svacidrain.com}"
bad=0
check() {   # check <expected status> <path>
  local got; got=$(curl -s -o /dev/null -w '%{http_code}' -m 20 "$B$2")
  if [ "$got" = "$1" ]; then echo "ok    $got  $2"; else echo "FAIL  $got  $2   (expected $1)"; bad=1; fi
}
# the site
for p in / /blog/night-on-the-rio-dulce/ /js/analytics.js /img/book-cover.jpg /CNAME \
  /new/Alex_fixing_a_broken_jib_pole_with_a_sneaker.jpg /new/Acid_Rain_in_Guatemala.jpeg /new/dinghy_at_the_dock_in_Guatemala.jpeg \
  /new/acid_rain_in_the_boatyard_in_texas.jpeg /new/alex_dirty_in_texas_boatyard.jpeg; do check 200 "$p"; done
# repo documentation, which must not be published
for p in /README.md /docs/site.md /docs/testing/README.md /docs/testing/run.sh; do check 404 "$p"; done
# the stylesheet of GitHub Pages' default theme, switched off with "theme: null"
check 404 /assets/css/style.css
# the site of 2022 and the concept previews, removed in December 2026
for p in /acid-rain-story.html /acid-rain-journal.html /acid-rain-forty.html \
  "/web%20development/2014/07/18/project-1/" "/web%20development/2014/07/17/project-2/" "/web%20development/2014/07/16/project-3/" \
  "/web%20development/2014/07/15/project-4/" "/web%20development/2014/07/14/project-5/" /2014/07/15/project-6/ \
  /mail/contact_me.php /feed.xml /style.css /LICENSE /css/font-awesome/css/font-awesome.min.css /js/jquery-1.11.0.js \
  /img/header-bg.jpg /img/logos/envato.jpg; do check 404 "$p"; done
# the pages are served as they are in the repo
HERE="$(cd "$(dirname "$0")" && pwd)"; REPO="$(cd "$HERE/../.." && pwd)"; tmp="$(mktemp "${TMPDIR:-/tmp}/svacidrain-live.XXXXXX")"
for f in index.html blog/night-on-the-rio-dulce/index.html js/analytics.js; do
  curl -s -m 30 -o "$tmp" "$B/${f%index.html}"
  if cmp -s "$REPO/$f" "$tmp"; then echo "ok    live = repo  /${f%index.html}"; else echo "FAIL  live differs from this checkout  /${f%index.html}"; bad=1; fi
done
rm -f "$tmp"
# HTTPS is enforced (Settings -> Pages -> Enforce HTTPS, on since 10 December 2026): an http address must send
# the reader on to the same address with https. After a change of that setting, GitHub's cache can go on serving
# an http address it has stored for up to ten minutes.
host="${B#https://}"
for p in / /blog/night-on-the-rio-dulce/; do
  got=$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' -m 20 "http://$host$p")
  if [ "$got" = "301 $B$p" ]; then echo "ok    http goes on to https  $p"; else echo "FAIL  http://$host$p answers: $got   (expected 301 $B$p)"; bad=1; fi
done
# The address without www must end at the https address with www.
bare="${host#www.}"
got=$(curl -s -o /dev/null -L -m 30 -w '%{url_effective} %{http_code}' "http://$bare/")
if [ "$got" = "$B/ 200" ]; then echo "ok    http://$bare/ ends at $B/"; else echo "FAIL  http://$bare/ ends at: $got   (expected $B/ 200)"; bad=1; fi
[ "$bad" = 0 ] && echo PASS || echo FAIL
exit $bad
