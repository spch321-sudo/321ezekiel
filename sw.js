/* 321以西結書講義 · Service Worker（離線可用）
   版本字串在每次 make_site.py 重新打包時都會變，
   一變就會清掉舊快取、重新抓一份新的，使用者不必手動清除。 */
const V = '以西結書-1d11c349a267-st1205-pn1220-bg1221h-sp1222-pn1222-xc1224-as1224-mem1224-ch1225-mr1225-sh1226-geo1226-eco1230-hub1230-td1230-pf1230-gp1230-tp1230-due1231-srch1231-men0101-hg0101-as0102-zf0102-r30102';
const PFX = '以西結書-';   /* 同一個 github.io 網域共用 Cache Storage：只清自己的前綴 */
const NC = u => ({ cache: new URL(u).origin === self.location.origin ? 'no-cache' : 'default' });
const SHELL = ['./bgm321.js', './geobook321.js', "./", "./index.html", "./eco321.js", "./sc.html", "./en.html", "./manifest-en.webmanifest", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-180.png", "./icon-167.png", "./icon-152.png", "./icon-120.png", "./icon-64.png", "./icon-32.png", "./favicon.ico", "./xz2.js", './assess321.js', './mem321.js', './mem321.en.js', './assess321.en.js', './chat321.js', "./coread.js", "./peerjs.min.js"];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(c => Promise.all(SHELL.map(u => fetch(new Request(u, { cache: 'reload' })).then(r => (r && r.ok) ? c.put(u, r) : null).catch(() => {})))).catch(() => {}));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks =>
    Promise.all(ks.filter(k => k !== V && k.indexOf(PFX) === 0).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  /* -rf1105：網頁與程式走 shellFetch（慢網路先用快取）；version.json 維持網路優先，不可拿快取先頂 */
  if (url.origin === self.location.origin && !url.pathname.endsWith('/version.json') && (e.request.mode === 'navigate' || url.pathname.endsWith('/') || /\.(html|js|json)$/i.test(url.pathname))) {
    e.respondWith(shellFetch(e.request, e.request.mode === 'navigate'));
    return;
  }
  e.respondWith(
    fetch(e.request, NC(e.request.url)).then(r => {
      const cp = r.clone();
      caches.open(V).then(c => c.put(e.request, cp)).catch(() => {});
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
/* -rf1105（互動聖經 v2.58.3）：網頁與程式 network-first，但網路超過 SHELL_WAIT（1 秒）還沒回應，
   且「自己這一版」的快取裡有同一份，就先用快取開起來；網路那份繼續下載並更新快取。
   弱網路不必乾等。只有導覽請求才可以退回 index.html，程式檔絕不拿網頁頂替。
   快取只查自己這個 App 的 CACHE（同網域底下還有很多 App）。 */
const SHELL_WAIT = 1000;
async function shellFetch(req, nav) {
  const net = fetch(req, { cache: 'no-cache' }).then(res => {
    if (res && res.ok && res.status === 200 && res.type !== 'opaque') {
      const copy = res.clone();
      caches.open(V).then(c => c.put(req, copy)).catch(() => {});
    }
    return res;
  });
  const own = () => caches.open(V).then(c => c.match(req, { ignoreSearch: true }));
  try {
    const first = await Promise.race([net, new Promise(ok => setTimeout(() => ok(null), SHELL_WAIT))]);
    if (first) return first;
    const hit = await own();
    if (hit) { net.catch(() => {}); return hit; }
    return await net;
  } catch (err) {
    let hit = await own();
    if (!hit && nav) hit = await caches.match('./index.html');
    if (hit) return hit;
    throw err;
  }
}

self.addEventListener('message', e => {
  const d = e.data;
  if (d === 'skip' || (d && (d.type === 'SKIP_WAITING' || d.t === 'skip'))) self.skipWaiting();
});
