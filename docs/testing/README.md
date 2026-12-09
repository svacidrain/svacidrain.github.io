# Test tools

The scripts and test pages that the checks in [site.md](../site.md) and [analytics.md](../analytics.md) were run with. They test the site in headless Chrome. Nothing in this folder is published: `docs` is excluded in `_config.yml`.

They were written on a Mac. They need Google Chrome and Python 3; `live-visit.sh` also needs Node 22 or newer. If Chrome is somewhere else than `/Applications`, set `CHROME` to its path.

| File | What it does |
|---|---|
| `run.sh` | The routine test. Serves the site on this machine and checks links, leftover wording, widths, the consent banner and the console. Sends nothing to Google. |
| `live-check.sh` | Asks the live site for the addresses that must exist and for those that must be gone. |
| `live-visit.sh` | Makes one real, accepted visit to the live site and shows how Google answered. Adds a visitor to the real Analytics data. |
| `screenshot.sh` | Takes a screenshot of a page, to look at a layout by eye. |
| `serve.py`, `report.py`, `live-visit.mjs`, `harness/` | The parts the scripts above are made of. |

## The routine test: `run.sh`

```sh
docs/testing/run.sh              # tests the files in the working folder
docs/testing/run.sh path/to/_site   # tests a build
```

It takes about four minutes and ends with `PASS` or `FAIL` and a list of what failed. The exit status is 0 only for a pass.

What it checks, on every page listed in `PAGES` at the top of `run.sh`:

- **Links and wording.** Every link and file inside the site answers, and every anchor exists. No wording of the preview phase is left (`noindex`, "concept", "preview", "mockup" and the old file names). The page has a canonical address and no robots tag.
- **Widths.** At seven widths from 1440 to 390 pixels, on a first visit with the consent bar showing: no horizontal scrolling, nothing sticks out of the page, every image loads, the consent bar and the "Cookie settings" line are there, and nothing is requested from another site.
- **Consent,** at 1280 and 390 pixels, in nine steps: first visit, decline, next page, "Cookie settings", accept, the clicks that are measured, next page, withdraw, next page. [analytics.md](../analytics.md#testing) says what each step must show.
- **No email address** in any event that is handed to the tag.
- **Console.** A first visit writes nothing to the browser console. A control page that logs an error on purpose is run through the same check, to prove that the check can see one.

**Nothing reaches Google Analytics.** Chrome is started with Google's collection hosts mapped to a closed port. The tag itself loads, but every hit it tries to send is refused. The report counts these attempts from Chrome's network log, and fails if one was answered or if there was none at all.

**A missing result is a failure.** `report.py` is told which pages to expect. A browser run that never reported, or a page that never loaded, fails the test instead of leaving a gap.

**To test what will be published,** not what happens to lie in the working folder, export the commit and build it:

```sh
dir="$(mktemp -d)"
git archive HEAD | tar -x -C "$dir"
(cd "$dir" && jekyll build -q)
find "$dir/_site" -type f | wc -l     # 17 files in December 2026
docs/testing/run.sh "$dir/_site"
```

**When a page is added,** add it to `PAGES` in `run.sh` and to the first list in `live-check.sh`.

## The live site: `live-check.sh`

```sh
docs/testing/live-check.sh
```

It asks www.svacidrain.com for three groups of addresses: the pages and files of the site (must answer 200), the repo's documentation and the stylesheet of GitHub's default theme (must answer 404), and the addresses of the 2022 site and of the three concept previews (must answer 404). It then compares the two pages and the script with the checkout, byte for byte. Run it on `main` after a merge, once GitHub has finished building; on a branch whose pages differ from `main` the comparison fails, as it should.

Last, it checks that HTTPS is enforced: the `http://` address of each page must send the reader on to the same address with `https://`, and the address without `www` must end at the one with it. If that fails right after the setting was changed on GitHub, wait ten minutes: GitHub's cache serves a stored `http://` answer for that long.

## One real visit: `live-visit.sh`

```sh
docs/testing/live-visit.sh
docs/testing/live-visit.sh https://www.svacidrain.com/ https://www.svacidrain.com/blog/night-on-the-rio-dulce/
```

It opens the page in a fresh headless Chrome, presses "Accept" and prints every request to Google with the status of the answer. A working site shows `gtm.js` with status 200 and a `page_view` to `…google-analytics.com/g/collect` with `tid=G-ERQ0HGP926` and status 204.

- **Each run adds one visitor to the real data.** Use it to find out whether measuring works at all, not as a routine test.
- **What it proves** is that the page sends the hit after "Accept" and that Google's collection address takes it. It does not prove that the visit is counted. Only the reports in Analytics show that.
- **The output adds "Chrome then reports net::ERR_ABORTED"** to those hits. Chrome reports this for the hits that Google answered with 204. Why it does was not looked into.
- **The browser is given an ordinary user agent.** Headless Chrome names itself "HeadlessChrome", and Analytics leaves out visits it takes for bots. That it would have left out these was assumed, not tried.

## Screenshots: `screenshot.sh`

```sh
docs/testing/screenshot.sh https://www.svacidrain.com/ /tmp/home.png 1280 900
```

Headless Chrome does not lay a page out narrower than about 500 pixels: a narrower window only cuts the picture off at the right. It also shows only the top of a page. For a phone width, or for a part further down, go through the frame page of the test server:

```sh
python3 docs/testing/serve.py . docs/testing/harness 4173 /tmp/report.jsonl &
docs/testing/screenshot.sh 'http://127.0.0.1:4173/__t/frame.html?w=390&vh=780&u=/' /tmp/phone.png 500 800
docs/testing/screenshot.sh 'http://127.0.0.1:4173/__t/frame.html?w=1280&y=3000&u=/' /tmp/lower.png 1280 900
```

`w` is the width of the frame, `vh` its height, `y` how far down the page to start, and `u` the page. A page in the frame is a first visit, so the consent bar shows.

## How it works

- `serve.py` serves the site at `/` and the pages in `harness/` at `/__t/`, from one address, so that a test page can load a page of the site in a frame and look inside it. A test page posts its findings to `/__t/report`, and the server appends them as one line to a file.
- `harness/launch.html` does the links, wording and widths. `harness/consent.html` walks through the consent steps. `harness/control.html` is the page with the deliberate error. `harness/frame.html` is for screenshots.
- `report.py` reads the findings, Chrome's network logs and the console output, prints them and judges them.
- `live-visit.mjs` drives Chrome through its DevTools protocol, with nothing installed.

Two things to know:

- **Headless Chrome on this Mac writes its output and then does not exit.** Every script therefore waits for the result and stops the browser itself.
- **`run.sh` uses port 4173.** Set `PORT` to use another one. A preview server that is still running on 4173 must be stopped first.

## Last run

9 December 2026, Chrome 150, on the site as merged that day (commit `1ee8196`):

- `run.sh`: pass. Homepage: 30 links and files inside the site, 18 of them with an anchor, none broken. Article: 18 and 13. Fourteen width checks passed. The consent steps passed on both pages at both widths; the clicks handed over six events on the homepage and three on the article. The tag tried to send 18 hits, and all 18 were refused.
- `live-check.sh`: pass. At that time the `http://` address still answered with the page. Run again on 10 December 2026, after Enforce HTTPS had been switched on: pass, with both pages and the address without `www` going on to `https://`.
- `live-visit.sh`: three page views sent, each answered with 204.
