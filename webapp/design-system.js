(() => {
    const root = document.documentElement;
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
    // Navigation preserves the theme without relying on browser storage.
    const chosen = new URLSearchParams(window.location.search).get('theme');
    let manual = chosen === 'light' || chosen === 'dark';
    function apply(theme) {
        root.dataset.theme = theme;
        root.style.colorScheme = theme;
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
    apply(manual ? chosen : systemTheme.matches ? 'dark' : 'light');
    document.querySelectorAll('.theme-toggle').forEach(button => button.addEventListener('click', () => {
        manual = true;
        apply(root.dataset.theme === 'light' ? 'dark' : 'light');
    }));
    systemTheme.addEventListener('change', event => {
        if (!manual) apply(event.matches ? 'dark' : 'light');
    });
})();
