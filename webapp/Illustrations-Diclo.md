# Diclo : identité visuelle et illustrations SVG

Les illustrations de Diclo reposent sur un **graphisme vectoriel géométrique « Premium Tech »** en SVG : formes franches, traits assurés et minimalistes inspirés des instruments audio, et duo chromatique **Cobalt** (`#3456d1` clair / `#a5b6ff` sombre) + **Corail / Vermillon** (`#ef7b45` / `#d84727`) sur les surfaces neutres ivoire/encre.

Elles héritent directement des tokens CSS de `design-system.css` et commutent de manière **atomique et instantanée** entre thème clair et thème sombre (aucune transition de couleur résiduelle).

## Illustrations principales

Les trois compositions sont intégrées en SVG inline dans `index.html` et `app.html` (pour la thématisation instantanée et la micro-interactivité) et archivées en version autonome dans `illustrations/` :

| Illustration | Fichier | Emplacement | Concept & micro-interaction |
| --- | --- | --- | --- |
| **La voix prend forme** | `illustrations/hero.svg` | Accueil (`hero-illustration`), `600×600` | 13 barres de spectre audio + deux paquets d’ondes vocales sinusoïdales modulées (`7.5 px`, Cobalt et Corail, attaque douce → ampleur centrale → relâchement) parcourus chacun par une unique capsule arrondie plus épaisse (`13.5 px`) de couleur opposée. |
| **Faire place à la répétition** | `illustrations/pauses.svg` | Accueil (`tool-illustration`), `600×480` | Chorégraphie continue : flux tranché par 2 curseurs Corail → 3 blocs Cobalt s’écartent pour ouvrir 2 espaces de silence aérés (cadres pointillés transparents + jauge `#ef7b45`). Survol doux sans rupture du cycle. |
| **Le petit rituel** | `illustrations/rituel.svg` | Atelier (`library-illustration`), `500×300` | Boucle continue (∞, `5.8s`) parcourue par deux flux symétriques Cobalt et Corail autour de deux disques pleins identiques. Survol posé (légère mise à l’échelle, flux renforcés et ondes sonar douces) ; double onde au clic. |

Toutes les animations respectent `@media (prefers-reduced-motion: reduce)` et laissent une composition statique équilibrée lorsque les animations sont réduites.

## Logo & favicon

- **Monogramme sonore (`diclo.svg`)** : deux barres sonores ascendantes + arc géométrique du D dans un carré arrondi (`rx="7.5"`, trait `2.8`, centrage optique équilibré).
- **Interface (`index.html`, `app.html`)** : intégré en SVG inline dans `.logo-slot` avec `fill: var(--accent)` et `stroke: var(--button-text)` pour basculer instantanément entre thème clair et thème sombre, avec micro-animation des barres au survol.
- **Favicon (`diclo.svg`)** : embarque une media query `prefers-color-scheme: dark` pour rester lumineux dans les onglets sombres.

## Emblèmes des bibliothèques

Cinq icônes vectorielles géométriques (grille `24×24`, trait `1.8`, `stroke="currentColor"`) dans `illustrations/emblems/` :

- `cc-inp.svg` — CC-INP (architecture / colonnes structurées)
- `discours.svg` — Discours & Éloquence (arcs acoustiques rayonnants)
- `litterature.svg` — Littérature & Classiques (folio / livre ouvert géométrique)
- `actualite.svg` — Actualité, Sciences & Essais (méridien / globe éditorial)
- `import.svg` — Importer un audio personnel

## Partage social (`og:image`)

- `illustrations/og-image.png` (`1200×630` PNG) : carte éditoriale ivoire/encre/cobalt/corail associant le logo affiné, la typographie `Instrument Sans` / `IBM Plex Mono` et les deux ondes géométriques Hero. Référencée dans `index.html` et `app.html` (`og:image`, `twitter:image`).

## Ce qu’il ne faut pas illustrer

Aucune illustration dans le lecteur d’entraînement : l’espace reste dédié au texte, à l’écoute et aux commandes.
