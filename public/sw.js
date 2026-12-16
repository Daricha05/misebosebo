/**
 * Service worker MISEBOSEBO — mode hors ligne léger (M3).
 *
 * - Pages publiques : réseau d'abord ; chaque page consultée est gardée (60 max.) pour être relue sans réseau.
 *   Sans réseau et sans copie : page /{langue}/offline (mise en cache à l'installation) qui liste les fiches gardées.
 * - Scripts / styles Next, images de la médiathèque, polices : copie locale servie tout de suite, rafraîchie en arrière-plan.
 *   En production, les images de la médiathèque viennent de Supabase Storage (/storage/v1/object/public/…, autre
 *   domaine) : elles sont demandées en CORS pour pouvoir être gardées. Les vidéos ne sont jamais gardées.
 * - Jamais mis en cache : admin, API (sauf fichiers médias), aperçu, requêtes autres que GET.
 * Enregistré par src/components/offline.tsx uniquement pour les visiteurs non connectés.
 * Changer VERSION invalide toutes les copies.
 */
const VERSION = 'v2'
const PAGES = `fito-pages-${VERSION}`
const ASSETS = `fito-assets-${VERSION}`
const MEDIA = `fito-media-${VERSION}`
const LIMITS = { [PAGES]: 60, [ASSETS]: 300, [MEDIA]: 200 }
const LOCALES = ['fr', 'en', 'mg']
const PRIVATE = /^\/(admin|api|next)(\/|$)/

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(PAGES)
      .then((cache) =>
        Promise.all(
          LOCALES.map((l) =>
            fetch(`/${l}/offline`, { cache: 'reload' })
              .then((res) => (res.ok ? cache.put(`/${l}/offline`, res) : undefined))
              .catch(() => undefined),
          ),
        ),
      )
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('fito-') && !k.endsWith(`-${VERSION}`)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)

  if (url.origin === self.location.origin) {
    if (req.mode === 'navigate') {
      if (!PRIVATE.test(url.pathname)) event.respondWith(page(req, url))
      return
    }
    if (url.pathname.startsWith('/_next/static/')) return event.respondWith(staleWhileRevalidate(event, req, ASSETS))
    if (url.pathname.startsWith('/_next/image') || url.pathname.startsWith('/api/media/file/')) return event.respondWith(staleWhileRevalidate(event, req, MEDIA))
    return
  }
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') return event.respondWith(staleWhileRevalidate(event, req, ASSETS))
  if (req.destination === 'image' && url.pathname.includes('/storage/v1/object/public/')) event.respondWith(staleWhileRevalidate(event, req, MEDIA, true))
})

/** Réseau d'abord, copie locale en secours. */
async function page(req, url) {
  const cache = await caches.open(PAGES)
  const key = url.pathname + url.search
  try {
    const res = await fetch(req)
    if (res.status === 200 && (res.headers.get('content-type') || '').includes('text/html')) {
      await cache.delete(key) // ré-insertion : la page devient la plus récente (ordre utilisé par trim)
      await cache.put(key, res.clone())
      trim(PAGES)
    }
    return res
  } catch {
    return (await cache.match(key)) || (await cache.match(`/${localeOf(url)}/offline`)) || Response.error()
  }
}

/** Copie locale immédiate, mise à jour en arrière-plan. */
async function staleWhileRevalidate(event, req, name, cors = false) {
  const cache = await caches.open(name)
  const hit = await cache.match(req.url)
  // Autre domaine : une réponse CORS (lisible) peut être gardée, contrairement à une réponse « opaque ».
  const request = cors ? fetch(new Request(req.url, { mode: 'cors', credentials: 'omit' })).catch(() => fetch(req)) : fetch(req)
  const network = request
    .then(async (res) => {
      if (res.status === 200) {
        await cache.put(req.url, res.clone())
        await trim(name)
      }
      return res
    })
    .catch(() => hit || Response.error())
  if (hit) {
    event.waitUntil(network)
    return hit
  }
  return network
}

async function trim(name) {
  const cache = await caches.open(name)
  const keys = await cache.keys()
  for (const k of keys.slice(0, Math.max(0, keys.length - LIMITS[name]))) await cache.delete(k)
}

function localeOf(url) {
  const first = url.pathname.split('/')[1]
  if (LOCALES.includes(first)) return first
  const nav = (self.navigator.language || '').slice(0, 2)
  return LOCALES.includes(nav) ? nav : 'fr'
}
