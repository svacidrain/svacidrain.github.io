// One real visit to a page in headless Chrome, through the DevTools protocol:
// open the page, press "Accept" in the consent bar, and report what was sent to Google and how Google answered.
// Usage: node live-visit.mjs <devtools port> <url> [second url]
const [port, url, url2] = process.argv.slice(2);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const version = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
const ws = new WebSocket(version.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let nextId = 1; const pending = new Map(); const requests = new Map(); const consoleLines = [];
ws.onmessage = ev => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); return; }
  const p = m.params || {};
  if (m.method === 'Network.requestWillBeSent') requests.set(p.requestId, { url: p.request.url, method: p.request.method, body: p.request.postData || '', status: null, failed: null });
  if (m.method === 'Network.responseReceived' && requests.has(p.requestId)) requests.get(p.requestId).status = p.response.status;
  if (m.method === 'Network.loadingFailed' && requests.has(p.requestId)) requests.get(p.requestId).failed = p.errorText + (p.blockedReason ? ' / ' + p.blockedReason : '');
  if (m.method === 'Runtime.consoleAPICalled') consoleLines.push(p.type + ': ' + p.args.map(a => a.value ?? a.description ?? '').join(' ').slice(0, 200));
  if (m.method === 'Runtime.exceptionThrown') consoleLines.push('exception: ' + (p.exceptionDetails.exception?.description || p.exceptionDetails.text).slice(0, 300));
};
const send = (method, params = {}, sessionId) => new Promise(res => { const id = nextId++; pending.set(id, res); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const { result: { targetId } } = await send('Target.createTarget', { url: 'about:blank' });
const { result: { sessionId } } = await send('Target.attachToTarget', { targetId, flatten: true });
for (const d of ['Network', 'Page', 'Runtime']) await send(d + '.enable', {}, sessionId);
const evaluate = async expr => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }, sessionId)).result?.result?.value;

console.log('time (UTC):', new Date().toISOString());
console.log('user agent:', await evaluate('navigator.userAgent'));
await send('Page.navigate', { url }, sessionId); await sleep(5000);
console.log('page:', await evaluate('location.href'), '| title:', await evaluate('document.title'));
console.log('before Accept: banner', await evaluate('!!document.querySelector(".ar-consent")'), '| requests to Google so far:', [...requests.values()].filter(r => /google/.test(r.url)).length);
console.log('pressed Accept:', await evaluate('(() => { const b = document.querySelector(\'.ar-consent button[data-choice="granted"]\'); if (!b) return false; b.click(); return true; })()'));
await sleep(9000);
console.log('after Accept: stored', await evaluate('localStorage.getItem("acidrain.analytics")'), '| cookies', await evaluate('document.cookie.split(";").map(c => c.split("=")[0].trim()).join(",")'), '| dataLayer entries', await evaluate('(window.dataLayer || []).length'), '| gtm script in page', await evaluate('!!document.querySelector(\'script[src*="googletagmanager.com/gtm.js"]\')'));
if (url2) { await send('Page.navigate', { url: url2 }, sessionId); await sleep(8000); console.log('second page:', await evaluate('location.href'), '| banner', await evaluate('!!document.querySelector(".ar-consent")')); }
console.log('--- requests to Google');
for (const r of requests.values()) {
  if (!/googletagmanager|google-analytics|analytics\.google|doubleclick/.test(r.url)) continue;
  const u = new URL(r.url); const q = u.searchParams;
  const keep = ['tid', 'en', 'gcs', 'gcd', 'dma', 'npa', 'dl', '_dbg', 'ep.debug_mode', 'sid', '_ss', '_fv', 'seg'].filter(k => q.has(k)).map(k => k + '=' + q.get(k).slice(0, 60)).join(' ');
  const bodyEvents = (r.body.match(/en=[a-z_]+/g) || []).join(',');
  // Google answers a hit with status 204. Chrome then also reports that request as net::ERR_ABORTED; the status is what counts.
  const outcome = r.status ? r.status + (r.failed ? ` (Chrome then reports ${r.failed})` : '') : 'NO ANSWER' + (r.failed ? ' ' + r.failed : '');
  console.log(`  ${outcome}  ${r.method} ${u.host}${u.pathname}  ${keep}${bodyEvents ? '  body: ' + bodyEvents : ''}`);
}
console.log('--- console:', consoleLines.length ? consoleLines.join(' | ') : 'empty');
await send('Target.closeTarget', { targetId }); ws.close(); process.exit(0);
