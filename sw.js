const CORE_CACHE = 'setas-javi-core-v10';
const PHOTO_CACHE = 'setas-javi-fotos-v3';
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./motor_identificacion.js",
  "./app.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./data/model_config.json",
  "./data/setas.json",
  "./data/fotos_prioritarias.json",
  "./data/modelo_setas.onnx",
  "./vendor/ort/ort-wasm-simd-threaded.mjs",
  "./vendor/ort/ort-wasm-simd-threaded.wasm",
  "./vendor/ort/ort.wasm.min.js"
];

async function cacheConReintento(cache, url, intentos = 3) {
  for (let i = 0; i < intentos; i++) {
    try {
      const resp = await fetch(url);
      if (resp.ok) {
        await cache.put(url, resp);
        return true;
      }
    } catch (_) {
      // Reintentar tras breve pausa
    }
    await new Promise((r) => setTimeout(r, 600 * (i + 1)));
  }
  return false;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE).then(async (cache) => {
      const ligeros = CORE_ASSETS.filter((u) => !u.endsWith('.onnx'));
      const pesados = CORE_ASSETS.filter((u) => u.endsWith('.onnx'));
      await Promise.all(ligeros.map((u) => cacheConReintento(cache, u, 3)));
      // El modelo de 17 MB se guarda de forma tolerante para no bloquear la instalacion si falla la red
      await Promise.allSettled(pesados.map((u) => cacheConReintento(cache, u, 3)));
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CORE_CACHE && k !== PHOTO_CACHE)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'CACHE_PRIORITY_PHOTOS') {
    event.waitUntil(cachearPrioritarias());
  }
});

async function cachearPrioritarias() {
  try {
    const resp = await fetch('./data/fotos_prioritarias.json');
    if (!resp.ok) return;
    const files = await resp.json();
    const cache = await caches.open(PHOTO_CACHE);
    for (let i = 0; i < files.length; i += 10) {
      const batch = files.slice(i, i + 10);
      await Promise.allSettled(
        batch.map(async (fn) => {
          const url = './data/fotos/' + fn;
          const hit = await cache.match(url);
          if (!hit) {
            const r = await fetch(url);
            if (r.ok) await cache.put(url, r);
          }
        })
      );
    }
    const clients = await self.clients.matchAll({ type: 'window' });
    for (const c of clients) {
      c.postMessage({ type: 'PRIORITY_PHOTOS_DONE' });
    }
  } catch (_) {
    // Silencioso si no hay red
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.includes('/data/fotos/')) {
    event.respondWith(
      caches.open(PHOTO_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const net = await fetch(req);
        if (net.ok) cache.put(req, net.clone());
        return net;
      })
    );
    return;
  }

  event.respondWith(
    caches.open(CORE_CACHE).then(async (cache) => {
      const cached = await cache.match(req);
      if (cached) return cached;
      const net = await fetch(req);
      if (net.ok) cache.put(req, net.clone());
      return net;
    })
  );
});
