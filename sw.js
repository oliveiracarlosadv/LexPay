// Lex Pay — service worker: guarda o app no aparelho para funcionar sem internet.
// Não envia nenhum dado para lugar nenhum; apenas armazena os arquivos do próprio app.
const CACHE = 'lexpay-v3';
const ARQUIVOS = [
  './',
  './index.html',
  './app/',
  './app/index.html',
  './favicon.svg',
  './manifest.webmanifest',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Rede primeiro, sem cache do navegador: toda vez que o app é aberto com internet, ele carrega a versão mais nova.
// Sem internet, usa a cópia guardada no aparelho.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const local = e.request.url.startsWith(self.location.origin);
  const rede = local ? fetch(e.request.url, {cache: 'no-store'}) : fetch(e.request);
  e.respondWith(
    rede.then(r => {
      if (r.ok && (local || e.request.url.startsWith('https://cdnjs.cloudflare.com/'))) {
        const copia = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copia));
      }
      return r;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match(new URL(e.request.url).pathname.includes('/app/') ? './app/index.html' : './index.html')))
  );
});
