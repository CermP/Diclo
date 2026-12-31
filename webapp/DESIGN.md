# Diclo : base visuelle

## Typographie

Instrument Sans pour l’accueil, l’interface et le texte de lecture moderne. IBM Plex Mono pour les numéros, durées, étiquettes et la lecture monospace. Le mode de lecture Newsreader existant reste disponible.

Les deux nouvelles familles sont auto-hébergées dans `fonts/`, avec leurs licences. Présentation et catalogue : [Instrument Sans](https://fonts.google.com/specimen/Instrument+Sans) et [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono).

## Système visuel

Les tokens communs sont dans `design-system.css` : ivoire, encre, cobalt ; thème sombre équivalent ; espacements ; typographie ; boutons et marque provisoire. `index.css` compose l’accueil. `app-design.css` adapte l’application en conservant les IDs et la logique existante.

## Emplacements des assets

- `data-asset-slot="logo"` : monogramme sonore inline `.diclo-mark` (lié aux tokens `--accent` et `--button-text` pour l’adaptation clair/sombre) ; `diclo.svg` sert de favicon adaptatif et d’icône externe.
- `data-asset-slot="hero-illustration"` : composition SVG géométrique animée « La voix prend forme » (`illustrations/hero.svg`, `600×600`, micro-interactive).
- `data-asset-slot="tool-illustration"` : composition SVG géométrique animée « Faire place à la répétition » (`illustrations/pauses.svg`, `600×480`, micro-interactive).
- `data-asset-slot="library-illustration"` : composition SVG géométrique animée « Le petit rituel » (`illustrations/rituel.svg`, `500×300`, micro-interactive).
- `illustrations/emblems/` : emblèmes vectoriels `24×24` (`cc-inp`, `discours`, `litterature`, `actualite`, `import`) pour les onglets et cartes de bibliothèques.
- `illustrations/og-image.png` : carte de partage social Open Graph / Twitter (`1200×630` PNG).

Les styles et animations dédiés sont regroupés dans `illustrations.css`, avec arrêt complet sous `prefers-reduced-motion: reduce`. Le guide détaillé est dans `Illustrations-Diclo.md`.

## Déploiement

La bibliothèque continue à utiliser les chemins relatifs `audio/cc-inp/`. Le workflow GitHub Pages du dépôt copie les fichiers audio dans ce dossier. L’aperçu de cette refonte utilise les MP3 du site GitHub Pages existant afin de ne pas dupliquer toute la bibliothèque dans l’aperçu.

Cette refonte ne publie pas de changement sur GitHub Pages. Les fonctions d’entraînement, d’import et de découpage restent dans `app.js`.

Dans l’aperçu Perplexity uniquement, les réglages et favoris sont gardés en mémoire pour respecter les restrictions de l’iframe ; ils disparaissent au rechargement. Le fichier `app.js` destiné au site GitHub Pages conserve son mécanisme de sauvegarde existant.

## Ajustements du lecteur

Le lecteur tient dans la hauteur visible ; seule la transcription défile. Les réglages détaillés sont regroupés dans le panneau latéral, accessible depuis un unique bouton dans l’en-tête du lecteur, sur ordinateur comme sur mobile. Sous 900 px de largeur, ou 650 px de hauteur, la barre compacte remplace les commandes de transport desktop. Les deux actions favoris passent dans la barre A−/A+, au-dessus du texte, au lieu d’encombrer le transport. L’en-tête compact conserve le retour à la bibliothèque et les textes précédent/suivant.

Sur ordinateur, l’étoile est centrée dans un bouton carré aux angles légèrement arrondis. Le filtre est rectangulaire, avec le libellé Favoris et le compteur. Les deux versions partagent leurs états et le filtre reste actif lors d’un changement de taille de fenêtre. Sous 360 px, Copier devient une icône nommée pour conserver des cibles tactiles de 44 px. Un filtre sans favori affiche une explication plutôt qu’une zone vide.

Le titre du texte ouvre un menu avec recherche par titre ou numéro, liste défilante et repère En cours. Ouvrir, chercher, fermer ou sélectionner le texte actif conserve la séance et la lecture. Un nouveau texte remplace l’ancien seulement après un chargement JSON réussi ; une requête échouée conserve la séance précédente et plusieurs sélections rapides respectent le dernier choix. Les réglages de lecture et de présentation sont conservés, le filtre est remis à zéro pour le nouveau texte, et ses favoris propres sont affichés. Le menu est utilisable au clavier (flèches, Entrée, Échap), se ferme au clic extérieur et propose un retour à la bibliothèque/import.

La bibliothèque utilise le même composant de liste et les mêmes styles que le menu du lecteur, à la place du sélecteur natif visible. La recherche est intégrée dans ce menu, sans champ redondant au-dessus. Choisir un texte actualise uniquement la carte d’aperçu ; le bouton Commencer l’entraînement reste nécessaire pour démarrer. Le menu se positionne au-dessus ou au-dessous du sélecteur selon l’espace disponible, suit les changements du viewport et conserve les actions Aléatoire et Importer. Le champ de recherche n’est pas automatiquement focalisé sur écran tactile, pour ne pas ouvrir immédiatement le clavier.

Sur mobile, l’aide clavier « ? » est masquée et la barre inférieure reprend le fond général, sans bande blanche. Le bouton S’entraîner de l’en-tête de l’accueil conserve sa couleur de texte au hover dans les deux thèmes.

Chaque lecture de segment dispose d’un identifiant qui invalide les callbacks d’une lecture précédente. La progression du surlignage ne revient pas à un mot antérieur à cause d’un petit retour du temps audio ; les clics explicites, répétitions et changements de segment réinitialisent cette progression. Une résolution tardive de `play()` ne ramène plus au début une lecture qui a avancé normalement.

La sélection d’un segment et le bouton Pause utilisent le bleu. Le thème est initialisé par un script synchrone dans le `head`, avant les styles et le contenu : il suit le système par défaut, et un choix manuel est conservé entre les pages via l’URL.

Le microphone demande l’autorisation lors de son activation. La répétition est enregistrée pendant la pause ; l’entraînement s’arrête ensuite pour permettre la comparaison. Les boutons « Modèle natif », « Écouter ma voix » et « Réessayer » restent visibles. La désactivation du micro et la sortie vers la bibliothèque libèrent la capture. Un nouveau sujet efface la comparaison du sujet précédent.

La recette créative et les exports à prévoir sont dans `../Illustrations-Diclo.md`.
