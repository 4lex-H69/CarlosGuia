const CACHE_NAME = "vcp-guia-offline-v10";
const ASSETS_TO_CACHE = [
    "./",
    "./index.html",
    "./privacidad.html",
    "./styles.css",
    "./app.js", "./publicidad.js", "./catalogo.js", "./fotos-locales.js", "./foro.html", "./foro.js", "./foro-config.js", "./vendor/supabase.js",
    "./vendor/fa/css/all.min.css", "./vendor/fa/webfonts/fa-solid-900.woff2", "./vendor/fa/webfonts/fa-regular-400.woff2", "./vendor/fa/webfonts/fa-brands-400.woff2",
    "./manifest.json", "./wo.js", "./img/wo-oficial.svg",
    "./img/shopping-wo.webp", "./img/cerro-cruz.jpg", "./img/reloj-cucu.jpg", "./img/puente-uruguay.jpg", "./img/aerosilla.jpg", "./img/dique-san-roque.jpg", "./img/costanera.jpg", "./img/plaza-cas.jpg", "./img/junior-b.jpg", "./img/alfajores.webp", "./img/comida-rapida.jpg", "./img/bares-libertad.jpg", "./img/teatro-luxor.jpg", "./img/zebra-club.jpg", "./img/khalama.jpg", "./img/keops.jpg", "./img/super-disco.jpg", "./img/super-mariano-max.jpg", "./img/super-becerra.jpg", "./img/super-vea.jpg"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
    );
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys.filter((key) => key.startsWith("vcp-guia-offline-") && key !== CACHE_NAME).map((key) => caches.delete(key))
            )
        )
    );
    self.clients.claim();
});

self.addEventListener("fetch", (event) => {
    const url = new URL(event.request.url);
    if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
    const base = new URL(self.registration.scope);
    const asset = ASSETS_TO_CACHE.find(path => new URL(path, base).pathname === url.pathname);
    const localPhoto = url.pathname.startsWith(new URL('img/locales/',base).pathname);
    if (!asset && !localPhoto) return;
    const cacheKey = asset || url.pathname;
    event.respondWith(
        fetch(event.request)
            .then((response) => {
                if (response.status === 200) {
                    const clone = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, clone));
                }
                return response;
            })
            .catch(() => caches.match(cacheKey))
    );
});
