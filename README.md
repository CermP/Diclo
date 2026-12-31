# <img src="webapp/diclo.svg" width="32" height="32" alt=""> Diclo

Diclo permet de travailler sa prononciation en anglais, une phrase à la fois. Écoutez un extrait, répétez-le pendant la pause, puis comparez votre voix à l’original.

**[Commencer l’entraînement](https://cermp.github.io/Diclo/app.html)** · [Préparer un audio](https://cermp.github.io/Diclo/app.html#decoupage) · [Découvrir la méthode](https://cermp.github.io/Diclo/#methode)

## Première séance

La bibliothèque réunit [134 textes des annales CC-INP 2026](webapp/audio/lessons.json) avec leur enregistrement et une transcription synchronisée mot à mot. L’entraînement fonctionne dans le navigateur, sans compte ni installation.

1. **Choisissez un texte.** Recherchez un titre ou un numéro dans la bibliothèque.
2. **Écoutez et répétez.** Suivez les mots surlignés, puis répétez la phrase à voix haute. Si vous manquez de temps, allongez la pause sans ralentir la voix d’origine.
3. **Comparez les deux voix.** Activez le microphone pour enregistrer votre répétition et la réécouter. Vous pouvez aussi vous entraîner sans micro.
4. **Revenez sur les passages difficiles.** Ajoutez une phrase aux favoris, puis utilisez le filtre **Favoris** pour ne retravailler que les phrases sélectionnées.

Pour passer progressivement de la lecture à l’écoute seule, activez le mode Focus pour estomper les autres phrases, puis masquez le texte. Le lecteur propose aussi un réglage de la taille du texte, plusieurs polices et un thème sombre.

## Utiliser ses propres enregistrements

Le choix dépend du résultat souhaité : un fichier à écouter hors de Diclo ou une séance interactive avec le texte synchronisé.

| Objectif | Fichiers nécessaires | Marche à suivre |
| --- | --- | --- |
| Écouter un enregistrement avec des pauses | Un fichier audio | Dans [Découpage](https://cermp.github.io/Diclo/app.html#decoupage), ajustez la détection des silences et la durée des pauses, puis exportez en WAV ou MP3. |
| Suivre le texte mot à mot dans le lecteur | Un MP3 ou WAV et son fichier JSON | Dans [Entraînement](https://cermp.github.io/Diclo/app.html), choisissez **Importer** et sélectionnez les deux fichiers. |

Vous n’avez pas encore de JSON ? Le [script de synchronisation](#générer-une-synchronisation) permet de le créer à partir de l’audio. Utilisez le même enregistrement pour la génération et l’import : ajouter des pauses après coup décalerait le texte.

Les fichiers importés et les prises de voix sont traités dans le navigateur. Une connexion reste nécessaire pour charger les audios de la bibliothèque et certaines ressources de l’application.

## Raccourcis du lecteur

| Touche | Action |
| --- | --- |
| `Espace` | Lire ou mettre en pause |
| `←` / `→` | Passer à la phrase précédente ou suivante |
| `↑` / `↓` | Passer au texte précédent ou suivant de la bibliothèque |
| `R` | Réécouter la phrase |
| `L` | Changer le mode de répétition |
| `S` | Ajouter ou retirer la phrase des favoris |
| `H` | Masquer ou afficher le texte |
| `M` | Activer ou couper le microphone |
| `+` / `-` | Ajuster la vitesse par pas de 0,1 |
| `?` | Afficher l’aide des raccourcis |

## Lancer le site en local

Le site est écrit en HTML, CSS et JavaScript. Aucune compilation n’est nécessaire. Avec Git et Python 3 installés, exécutez :

```bash
git clone https://github.com/CermP/Diclo.git
cd Diclo
python3 -m http.server 8080 --directory webapp
```

Ouvrez [Diclo sur localhost](http://localhost:8080/). Le serveur local fournit l’interface et les fichiers de synchronisation. Les liens MP3 du [catalogue](webapp/audio/lessons.json) pointent vers GitHub Pages.

## Générer une synchronisation

Cette étape est facultative. Elle concerne uniquement la préparation de nouveaux supports, pas l’utilisation de la bibliothèque.

Installez [FFmpeg](https://ffmpeg.org/download.html) et vérifiez que la commande `ffmpeg` est disponible. Depuis la racine du dépôt, créez un environnement Python dans un second terminal :

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m pip install openai-whisper
```

Sous Windows PowerShell, remplacez la commande d’activation par `.venv\Scripts\Activate.ps1`.

Pour obtenir `extrait.json` à côté de `extrait.mp3`, lancez [generate_sync.py](generate_sync.py) avec le fichier de votre choix :

```bash
python generate_sync.py extrait.mp3 --language en --model medium
```

Si vous disposez déjà d’un recueil de textes numérotés, [generate_sync_pdf.py](generate_sync_pdf.py) peut aligner le texte du PDF sur l’enregistrement. Le nom du fichier doit correspondre au numéro du texte, par exemple `42.mp3` pour le texte 42.

```bash
python -m pip install pymupdf
python generate_sync_pdf.py 42.mp3 annales.pdf --language en
```

## Repères dans le dépôt

| Chemin | Contenu |
| --- | --- |
| [webapp/](webapp/) | [Page d’accueil](webapp/index.html), [atelier](webapp/app.html) et [logique du lecteur](webapp/app.js) |
| [webapp/DESIGN.md](webapp/DESIGN.md) | Principes visuels, [styles partagés](webapp/design-system.css), [logo](webapp/diclo.svg) et [illustrations pour ordinateur et mobile](webapp/illustrations/) |
| [webapp/audio/](webapp/audio/) | Catalogue et fichiers de synchronisation |
| [Fichiers audio/](Fichiers%20audio/) | Enregistrements et recueil de textes CC-INP |
| [generate_lessons_index.py](generate_lessons_index.py) | Génération du catalogue de la bibliothèque |
| [process_audio.py](process_audio.py) et [advanced_audio.py](advanced_audio.py) | Découpage en ligne de commande, réglage des pauses et traitement par lots |
| [pages.yml](.github/workflows/pages.yml) | Préparation des audios et publication de `webapp/` sur GitHub Pages à chaque envoi sur `main` |

## Licence et contributions

Le **code source** de Diclo (interface web, scripts Python et illustrations SVG) est distribué sous licence MIT.

Cette licence **ne couvre pas les textes ni les enregistrements audio** des bibliothèques ([webapp/audio/](webapp/audio/) et [Fichiers audio/](Fichiers%20audio/)) :

- **Discours, Littérature et Actualité** : textes et enregistrements issus du domaine public (NASA, NARA, VOA Learning English, Project Gutenberg) ou sous licence CC0 (LibriVox), avec mention de la source et de la licence dans chaque fichier `meta.json`.
- **Annales CC-INP** : les textes, articles et enregistrements restent la propriété exclusive de leurs auteurs, éditeurs de presse et organismes respectifs et sont exclus de la licence MIT. Tout ayant droit souhaitant le retrait d’un contenu peut le signaler en ouvrant une issue.

Pour signaler un problème ou proposer une amélioration, [ouvrez une issue](https://github.com/CermP/Diclo/issues).
