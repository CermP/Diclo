// ========================================================
// Diclo — Service Worker (App Shell + Offline Audio LRU)
// ========================================================

const SHELL_CACHE = 'diclo-shell-v6';
const MEDIA_CACHE = 'diclo-media-v1';
const MEDIA_META_KEY = '__diclo_media_lru__';
const MAX_MEDIA_ENTRIES = 20; // ~10 lessons (mp3 + json pairs)

const SHELL_ASSETS = [
    './',
    './index.html',
    './app.html',
    './diclo.svg',
    './manifest.webmanifest',
    './design-system.css?v=5',
    './design-system.js?v=5',
    './illustrations.css?v=7',
    './index.css?v=2',
    './app.css?v=3',
    './app-design.css?v=8',
    './app.js?v=8',
    './fonts/instrument-sans-latin.woff2',
    './fonts/instrument-sans-latin-ext.woff2',
    './fonts/ibm-plex-mono-latin.woff2',
    './fonts/ibm-plex-mono-latin-ext.woff2',
    './audio/catalog.json',
    './audio/lessons.json',
    './icons/icon-192.png',
    './icons/icon-512.png',
    './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
    event.waitUntil((async () => {
        const cache = await caches.open(SHELL_CACHE);
        await Promise.allSettled(SHELL_ASSETS.map(url => cache.add(url)));
        await self.skipWaiting();
    })());
});

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        const keys = await caches.keys();
        await Promise.all(
            keys
                .filter(k => k !== SHELL_CACHE && k !== MEDIA_CACHE)
                .map(k => caches.delete(k))
        );
        await self.clients.claim();
    })());
});

function isMediaAsset(url) {
    if (url.origin !== self.location.origin) return false;
    const p = url.pathname;
    if (!p.includes('/audio/')) return false;
    if (p.endsWith('/catalog.json') || p.endsWith('/lessons.json')) return false;
    return p.endsWith('.mp3') || p.endsWith('.json');
}

function isExternalApi(url) {
    return (
        url.hostname.includes('dictionaryapi.dev') ||
        url.hostname.includes('mymemory.translated.net') ||
        url.hostname.includes('translate.googleapis.com') ||
        url.hostname.includes('api.datamuse.com')
    );
}

async function touchMediaLru(cache, urlStr) {
    try {
        const metaReq = new Request(new URL(MEDIA_META_KEY, self.location.href).href);
        const existing = await cache.match(metaReq);
        let list = existing ? await existing.json() : [];
        if (!Array.isArray(list)) list = [];
        list = list.filter(u => u !== urlStr);
        list.push(urlStr);
        while (list.length > MAX_MEDIA_ENTRIES) {
            const oldest = list.shift();
            if (oldest) await cache.delete(oldest);
        }
        await cache.put(
            metaReq,
            new Response(JSON.stringify(list), {
                headers: { 'Content-Type': 'application/json' }
            })
        );
    } catch (e) {}
}

async function serveRangeFromFullResponse(fullResponse, rangeHeader) {
    const buffer = await fullResponse.arrayBuffer();
    const total = buffer.byteLength;
    const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader || '');
    if (!match) return fullResponse;
    let start = match[1] ? parseInt(match[1], 10) : 0;
    let end = match[2] ? parseInt(match[2], 10) : total - 1;
    if (isNaN(start) || start < 0) start = 0;
    if (isNaN(end) || end >= total) end = total - 1;
    if (start > end || start >= total) {
        return new Response(null, {
            status: 416,
            headers: { 'Content-Range': `bytes */${total}` }
        });
    }
    const chunk = buffer.slice(start, end + 1);
    const contentType = fullResponse.headers.get('Content-Type') || 'audio/mpeg';
    return new Response(chunk, {
        status: 206,
        statusText: 'Partial Content',
        headers: {
            'Content-Type': contentType,
            'Content-Range': `bytes ${start}-${end}/${total}`,
            'Accept-Ranges': 'bytes',
            'Content-Length': String(chunk.byteLength)
        }
    });
}

async function handleMediaRequest(request, url) {
    const cache = await caches.open(MEDIA_CACHE);
    const cacheKey = url.href;
    const rangeHeader = request.headers.get('range');

    const cached = await cache.match(cacheKey);
    if (cached) {
        touchMediaLru(cache, cacheKey);
        if (rangeHeader) {
            return serveRangeFromFullResponse(cached.clone(), rangeHeader);
        }
        return cached;
    }

    if (rangeHeader) {
        try {
            const netRes = await fetch(request);
            // Warm the full audio file into cache in the background for offline use
            fetch(cacheKey)
                .then(full => {
                    if (full && full.status === 200) {
                        cache.put(cacheKey, full.clone()).then(() => touchMediaLru(cache, cacheKey));
                    }
                })
                .catch(() => {});
            return netRes;
        } catch (err) {
            return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
        }
    }

    try {
        const netRes = await fetch(request);
        if (netRes && netRes.status === 200) {
            cache.put(cacheKey, netRes.clone()).then(() => touchMediaLru(cache, cacheKey));
        }
        return netRes;
    } catch (err) {
        const fallback = await cache.match(cacheKey);
        if (fallback) return fallback;
        return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
    }
}

async function handleShellRequest(request) {
    const cache = await caches.open(SHELL_CACHE);
    const cached = await cache.match(request, { ignoreSearch: request.mode === 'navigate' });
    const networkFetch = fetch(request)
        .then(res => {
            if (res && res.status === 200 && res.type === 'basic') {
                cache.put(request, res.clone());
            }
            return res;
        })
        .catch(() => null);

    const isLocalDev = self.location.hostname === 'localhost' || self.location.hostname === '127.0.0.1';

    if (request.mode === 'navigate' || isLocalDev) {
        const net = await networkFetch;
        if (net) return net;
        if (cached) return cached;
        if (request.mode === 'navigate') {
            const appFallback = await cache.match('./app.html');
            if (appFallback) return appFallback;
            return new Response('Hors ligne', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
        }
        return new Response('Offline', { status: 503 });
    }

    if (cached) {
        // Stale-while-revalidate
        networkFetch.catch(() => {});
        return cached;
    }

    const net = await networkFetch;
    if (net) return net;
    return new Response('Offline', { status: 503 });
}

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;
    const url = new URL(req.url);

    if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
    if (isExternalApi(url)) return;

    if (isMediaAsset(url)) {
        event.respondWith(handleMediaRequest(req, url));
        return;
    }

    if (url.origin === self.location.origin) {
        event.respondWith(handleShellRequest(req));
    }
});
