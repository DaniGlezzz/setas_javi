const CORE_CACHE = 'setas-javi-core-v15';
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
  "./data/mapa_provincias.json",
  "./data/fotos_prioritarias.json",
  "./data/modelo_setas.onnx",
  "./vendor/ort/ort-wasm-simd-threaded.mjs",
  "./vendor/ort/ort-wasm-simd-threaded.wasm",
  "./vendor/ort/ort.wasm.min.js"
];

let syncingAllPhotos = false;

async function cacheConReintento(cache, url, intentos = 3) {
  for (let i = 0; i < intentos; i++) {
    try {
      const resp = await fetch(url, { cache: 'no-cache' });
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
  if (
    event.data &&
    (event.data.type === 'CACHE_ALL_PHOTOS' || event.data.type === 'CACHE_PRIORITY_PHOTOS')
  ) {
    event.waitUntil(cachearTodasLasFotos());
  }
});

async function notificarClientes(msg) {
  const clients = await self.clients.matchAll({ type: 'window' });
  for (const c of clients) {
    c.postMessage(msg);
  }
}

async function cachearTodasLasFotos() {
  if (syncingAllPhotos) return;
  syncingAllPhotos = true;

  try {
    const coreCache = await caches.open(CORE_CACHE);
    const photoCache = await caches.open(PHOTO_CACHE);

    // 1. Obtener lista completa de fotos desde setas.json (priorizando las clave primero)
    let setasResp = await coreCache.match('./data/setas.json');
    if (!setasResp) setasResp = await fetch('./data/setas.json');
    if (!setasResp || !setasResp.ok) return;
    const setas = await setasResp.json();

    const orderedFiles = [];
    const seen = new Set();

    // Primero las especies curadas / prioritarias
    for (const s of setas) {
      if (s.img && (s.v || s.p)) {
        const fn = `${s.id}.webp`;
        if (!seen.has(fn)) {
          seen.add(fn);
          orderedFiles.push(fn);
        }
      }
    }
    // Luego el resto de especies con foto
    for (const s of setas) {
      if (s.img) {
        const fn = `${s.id}.webp`;
        if (!seen.has(fn)) {
          seen.add(fn);
          orderedFiles.push(fn);
        }
      }
    }

    const total = orderedFiles.length;
    if (!total) return;

    // Comprobar cuales ya estan en cache para reanudar sin repetir descargas
    const existingKeys = await photoCache.keys();
    const cachedSet = new Set();
    for (const req of existingKeys) {
      const m = req.url.match(/\/data\/fotos\/([^/?#]+)$/);
      if (m) cachedSet.add(m[1]);
    }

    const pending = orderedFiles.filter((fn) => !cachedSet.has(fn));
    let saved = total - pending.length;

    if (pending.length === 0) {
      await notificarClientes({ type: 'PHOTOS_SYNC_STATUS', saved: total, total, done: true });
      return;
    }

    await notificarClientes({ type: 'PHOTOS_SYNC_STATUS', saved, total, done: false });

    let consecutiveFails = 0;
    const BATCH = 14;
    for (let i = 0; i < pending.length; i += BATCH) {
      const batch = pending.slice(i, i + BATCH);
      let okInBatch = 0;
      await Promise.allSettled(
        batch.map(async (fn) => {
          const url = './data/fotos/' + fn;
          const r = await fetch(url);
          if (r.ok) {
            await photoCache.put(url, r);
            okInBatch++;
          }
        })
      );

      if (okInBatch === 0) {
        consecutiveFails++;
        // Si no hay red, pausar silenciosamente hasta la proxima conexion
        if (consecutiveFails >= 3) break;
      } else {
        consecutiveFails = 0;
        saved = Math.min(total, saved + okInBatch);
      }

      if ((i / BATCH) % 3 === 0 || saved >= total) {
        await notificarClientes({
          type: 'PHOTOS_SYNC_STATUS',
          saved,
          total,
          done: saved >= total,
        });
      }
    }

    await notificarClientes({
      type: 'PHOTOS_SYNC_STATUS',
      saved,
      total,
      done: saved >= total,
    });
  } catch (_) {
    // Silencioso si no hay red
  } finally {
    syncingAllPhotos = false;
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

  // Archivos pesados/estaticos (modelo ONNX, WASM, iconos): Cache-First para maxima velocidad
  const isHeavyStatic =
    url.pathname.endsWith('.onnx') ||
    url.pathname.endsWith('.wasm') ||
    url.pathname.endsWith('.png');

  if (isHeavyStatic) {
    event.respondWith(
      caches.open(CORE_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const net = await fetch(req);
        if (net.ok) cache.put(req, net.clone());
        return net;
      })
    );
    return;
  }

  // App shell (HTML, CSS, JS, JSON): Network-First con fallback a cache offline
  event.respondWith(
    caches.open(CORE_CACHE).then(async (cache) => {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 3500);
        const net = await fetch(req, { cache: 'no-cache', signal: ctrl.signal });
        clearTimeout(timer);
        if (net && net.ok) {
          cache.put(req, net.clone());
          return net;
        }
      } catch (_) {
        // Sin cobertura o lento: servir desde cache local
      }
      const cached = await cache.match(req);
      if (cached) return cached;
      return fetch(req);
    })
  );
});
