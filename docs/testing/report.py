"""Reads the results that run.sh collected, prints them and judges them. Exit status 0 means every check passed.

Usage: report.py <folder with the raw results> <page> [<page> ...]

The pages are the ones run.sh was told to test. A result that is missing counts as a failure:
a browser run that never reported must not look like a pass."""
import glob, json, os, re, sys

out, expected_pages = sys.argv[1], sys.argv[2:]
CONSENT_WIDTHS = (1280, 390)
records = [json.loads(l) for l in open(os.path.join(out, "report.jsonl"), encoding="utf-8") if l.strip()]
failures = []
GOOGLE = ("googletagmanager", "google-analytics", "analytics.google", "doubleclick")
def google(urls): return [u for u in urls if any(k in u for k in GOOGLE)]
def mark(ok): return "ok" if ok else "FAIL"

# ---------- links, wording, head, widths ----------
launch = [r for r in records if "pages" in r]
if len(launch) != 1: failures.append(f"expected one result for links and widths, found {len(launch)}")
for rec in launch:
    for page in expected_pages:
        if page not in [p["page"] for p in rec["pages"]]: failures.append(f"{page}: no result for links and wording")
        if not [w for w in rec["widths"] if w["page"] == page]: failures.append(f"{page}: no result for the widths")
    if "error" in rec: failures.append("launch harness: " + rec["error"])
    print("LINKS AND WORDING")
    for p in rec["pages"]:
        ok = not p["bad"] and not p["leftovers"] and p["robots"] is None and p["canonical"]
        if not ok: failures.append(f"{p['page']}: links, wording or head")
        print(f"  {mark(ok):<4} {p['page']}")
        print(f"       title: {p['title']}")
        print(f"       links and files inside the site: {p['local']} (with an anchor: {p['hashes']}), to other sites: {p['external']}, images: {p['images']}")
        print(f"       broken: {p['bad'] or 'none'} | leftover wording: {p['leftovers'] or 'none'} | robots tag: {p['robots']} | canonical: {p['canonical']}")
    print("WIDTHS (first visit, consent bar showing)")
    for w in rec["widths"]:
        ok = not (w["hscroll"] or w["overflowing"] or w["brokenImages"] or w["notLoaded"] or w["offsite"]) and w["banner"] and w["settings"]
        if not ok: failures.append(f"{w['page']} at {w['width']} px: {json.dumps(w)[:300]}")
        print(f"  {mark(ok):<4} {w['page']:<34}{w['width']:>5} px")

# ---------- the consent walk-through ----------
print("CONSENT (nine steps: first visit, decline, next page, settings, accept, clicks, next page, withdraw, next page)")
consent = [r for r in records if "log" in r]
for page in expected_pages:
    for width in CONSENT_WIDTHS:
        found = len([r for r in consent if r["url"] == page and r["width"] == width])
        if found != 1: failures.append(f"consent on {page} at {width} px: expected one result, found {found}")
for rec in consent:
    steps = {r["step"].split()[0]: r for r in rec["log"] if r["step"] != "ERROR"}
    errors = [r["message"] for r in rec["log"] if r["step"] == "ERROR"]
    if errors or len(steps) < 9:
        failures.append(f"consent on {rec['url']} at {rec['width']} px did not finish: {errors}")
        print(f"  FAIL {rec['url']} at {rec['width']} px: {errors or 'steps missing'}"); continue
    s = steps
    checks = {
        "first visit asks and loads nothing from Google": s["1"]["banner"] and not google(s["1"]["offsite"]) and not s["1"]["cookies"],
        "decline holds on the next page": not s["2"]["banner"] and not s["3"]["banner"] and not google(s["3"]["offsite"]) and "denied" in s["3"]["stored"],
        "cookie settings brings the bar back": s["4"]["banner"],
        "accept loads the tag and sets the cookies": s["5"]["gtmScript"] and "_ga" in s["5"]["cookies"] and "granted" in s["5"]["stored"],
        "every click sends its event": len(s["6"]["pushed"]) == sum(1 for v in s["6"]["clicked"].values() if v),
        "no email address in the events": not any("@" in e for e in s["6"]["pushed"]),
        "next page loads the tag without asking": not s["7"]["banner"] and s["7"]["gtmScript"],
        "withdrawing removes the cookies and stops the tag": not s["8"]["cookies"] and not s["9"]["gtmScript"] and not google(s["9"]["offsite"]),
        "no horizontal scrolling": not any(r.get("hscroll") for r in rec["log"]),
    }
    bad = [name for name, ok in checks.items() if not ok]
    if bad: failures.append(f"consent on {rec['url']} at {rec['width']} px: {bad}")
    events = [re.sub(r"^event \| (\w+).*", r"\1", e) for e in s["6"]["pushed"]]
    print(f"  {mark(not bad):<4} {rec['url']:<34}{rec['width']:>5} px   events: {', '.join(events)}")
    for name in bad: print(f"         failed: {name}")

# ---------- did anything reach Google's collection hosts? ----------
attempted = refused = answered = 0
for path in sorted(glob.glob(os.path.join(out, "netlog-*.json"))):
    raw = open(path, encoding="utf-8", errors="replace").read()
    consts = json.loads(raw.split("\n", 1)[0].rstrip().rstrip(",") + "}")["constants"]
    source_type = {v: k for k, v in consts["logSourceType"].items()}
    event_type = {v: k for k, v in consts["logEventTypes"].items()}
    net_error = {v: k for k, v in consts["netError"].items()}
    sources = {}
    for line in raw.split("\n")[1:]:
        line = line.strip().rstrip(",")
        if not line.startswith("{") or '"source"' not in line: continue
        try: ev = json.loads(line)
        except ValueError: continue
        p = ev.get("params", {})
        d = sources.setdefault(ev["source"]["id"], {"type": source_type.get(ev["source"]["type"]), "url": None, "errors": set(), "read": False})
        if isinstance(p.get("url"), str) and re.search(r"(google-analytics\.com|analytics\.google\.com|doubleclick\.net)", p["url"]): d["url"] = p["url"]
        if "net_error" in p: d["errors"].add(net_error.get(p["net_error"], str(p["net_error"])))
        if event_type.get(ev["type"], "") in ("HTTP_TRANSACTION_READ_RESPONSE_HEADERS", "URL_REQUEST_JOB_BYTES_READ"): d["read"] = True
    for d in sources.values():
        if not d["url"] or d["type"] != "URL_REQUEST": continue
        attempted += 1
        if d["read"]: answered += 1
        elif "ERR_CONNECTION_REFUSED" in d["errors"]: refused += 1
print(f"HITS TO GOOGLE'S COLLECTION HOSTS: {attempted} attempted, {refused} refused, {answered} answered")
if answered or attempted != refused: failures.append("a hit to Google's collection hosts was not refused")
if not attempted: failures.append("the tag tried to send nothing at all: accepting did not start the measurement")

# ---------- the console ----------
print("CONSOLE (first visit)")
def console_lines(name):
    try: return [l for l in open(os.path.join(out, f"console-{name}.txt"), encoding="utf-8", errors="replace") if "CONSOLE" in l]
    except OSError: return None
def dom(name):
    try: return open(os.path.join(out, f"dom-{name}.html"), encoding="utf-8", errors="replace").read()
    except OSError: return ""
control = console_lines("control")
print(f"  {mark(bool(control)):<4} the control page's error is seen")
if not control: failures.append("the console check did not see the control page's error, so it proves nothing")
for number, page in enumerate(expected_pages, 1):
    name = f"page-{number}"
    lines = console_lines(name)
    # An empty console proves nothing if the page never ran: the consent bar in the saved page shows that it did.
    ran = "ar-consent" in dom(name)
    if lines is None or not ran:
        print(f"  FAIL {page}: the page did not load in the browser")
        failures.append(f"{page}: no console result, the page did not load in the browser")
        continue
    print(f"  {mark(not lines):<4} {page}: {len(lines)} message(s)")
    for l in lines: print("        ", re.sub(r"^.*CONSOLE[^\"]*", "", l).strip()[:200])
    if lines: failures.append(f"{page} writes to the console")

if not expected_pages: failures.append("report.py was given no pages to expect")
print()
print("PASS" if not failures else "FAIL")
for f in failures: print("  -", f)
sys.exit(1 if failures else 0)
