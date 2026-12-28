// Guarda o app no telefone para abrir sem rede. A versão é trocada pelo montar.sh.
const V = 'sauva-4f074477', BASE = ['./', 'ligar.html', 'app.js', 'contas.js', 'loja.js', 'ceps.js', 'rota.js', 'robos.js', 'textos.js', 'linguas.js', 'tema.js', 'fotos.js', 'etiqueta.js', 'leitor.js', 'atualiza.js', 'icone.svg', 'icone-180.png', 'icone-512.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(BASE.map(x => new Request(x, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('sauva-') && x !== V && x !== 'sauva-ocr').map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return; const u = new URL(e.request.url), mesmo = u.origin === location.origin; if (u.pathname.startsWith(new URL('sauva/', registration.scope).pathname)) return; // o site da Sauva mora ao lado e não é do app
  if (!mesmo && !/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
  const cofre = u.pathname.includes('/ocr/') || !mesmo ? 'sauva-ocr' : V;
  e.respondWith(caches.open(cofre).then(async c => (await c.match(e.request, { ignoreSearch: mesmo })) || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; })));
});
