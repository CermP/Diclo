(() => {
    const root = document.documentElement;
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
    // Navigation preserves the theme without relying on browser storage.
    const chosen = new URLSearchParams(window.location.search).get('theme');
    let manual = chosen === 'light' || chosen === 'dark';
    function apply(theme) {
        root.dataset.theme = theme;
        root.style.colorScheme = theme;
        const themeColorMeta = document.querySelector('meta[name="theme-color"]');
        if (themeColorMeta) themeColorMeta.setAttribute('content', theme === 'dark' ? '#20211f' : '#f3f0e8');
        document.querySelectorAll('.theme-toggle').forEach(button => {
            button.setAttribute('aria-label', theme === 'dark' ? 'Activer le thème clair' : 'Activer le thème sombre');
            button.setAttribute('title', theme === 'dark' ? 'Thème clair' : 'Thème sombre');
            button.setAttribute('aria-pressed', String(theme === 'dark'));
        });
        document.querySelectorAll('a[href]').forEach(anchor => {
            const url = new URL(anchor.getAttribute('href'), location.href);
            if (url.origin === location.origin && /\/(?:index|app)\.html$/.test(url.pathname)) {
                url.searchParams.set('theme', manual ? theme : 'system');
                anchor.setAttribute('href', url.pathname.split('/').pop() + url.search + url.hash);
            }
        });
    }
    function applyInstant(theme) {
        root.classList.add('theme-switching');
        apply(theme);
        void root.offsetHeight;
        requestAnimationFrame(() => root.classList.remove('theme-switching'));
    }
    apply(manual ? chosen : systemTheme.matches ? 'dark' : 'light');
    document.querySelectorAll('.theme-toggle').forEach(button => button.addEventListener('click', () => {
        manual = true;
        applyInstant(root.dataset.theme === 'light' ? 'dark' : 'light');
    }));
    systemTheme.addEventListener('change', event => {
        if (!manual) applyInstant(event.matches ? 'dark' : 'light');
    });

    // Subtle click/keyboard micro-interaction on geometric SVG illustrations.
    document.querySelectorAll('[data-interactive-illo]').forEach(container => {
        const trigger = () => {
            container.classList.remove('is-pulsing');
            void container.offsetWidth;
            container.classList.add('is-pulsing');
        };
        container.addEventListener('click', trigger);
        container.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                trigger();
            }
        });
        container.addEventListener('animationend', () => {
            container.classList.remove('is-pulsing');
        });
    });

    // Register Service Worker for offline app shell & recent audio cache.
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
        });
    }
})();
