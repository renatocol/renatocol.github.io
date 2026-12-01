// Service worker do site renatocol.github.io (Autonomia EV e demais páginas)
// Estratégia:
//  - Páginas (HTML): REDE PRIMEIRO, revalidando sempre (cache:'no-cache'); o cache só é usado offline.
//    Assim toda atualização publicada no GitHub chega na próxima abertura com internet.
//  - Demais recursos (ícones, fontes): cache com atualização em segundo plano.
//  - Ao ativar, apaga TODOS os caches de versões anteriores (inclusive o antigo 'autonomia-ev-v1',
//    que servia o HTML congelado).
// Ao alterar este arquivo, suba o número em CACHE.
const CACHE = 'site-v2';

// Página principal já guardada na instalação, para o app abrir offline desde o primeiro uso.
const PRECACHE = ['/autonomia_ev.html'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(c =>
      Promise.all(PRECACHE.map(u =>
        fetch(u, { cache: 'no-cache' }).then(r => { if (r.ok) return c.put(u, r); }).catch(() => {})
      ))
    )
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isPage(req) {
  return req.mode === 'navigate' || req.destination === 'document';
}

function cacheable(res) {
  return res && (res.ok || res.type === 'opaque');
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!sameOrigin && !isFont) return; // deixa o navegador tratar normalmente

  if (isPage(req)) {
    e.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then(res => {
          if (cacheable(res)) {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req, { ignoreSearch: true })
            .then(r => r || caches.match(url.pathname))
        )
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(cached => {
      const net = fetch(req)
        .then(res => {
          if (cacheable(res)) {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || net;
    })
  );
});
