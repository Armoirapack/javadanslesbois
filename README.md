# javadanslesbois.org

Site de l'**association Gwallspered** (Bégard, active de 1995 à 2024, aujourd'hui en sommeil), organisatrice du
festival **Java dans les Bois** de 1998 à 2015.

C'est un site **statique** : de simples fichiers HTML (le contenu) et CSS (la mise en forme), sans base de
données et sans outil de construction. Il suffit d'un éditeur de texte pour le modifier, et d'un
navigateur pour le tester. Seule exception : un petit script PHP, `contact.php`, envoie par e-mail les
messages du formulaire de contact (section 10).

Ce choix est volontaire : l'ancien site WordPress (gwallspered.org) a été piraté. Un site statique n'a presque
rien à pirater et ne demande aucune mise à jour de sécurité.

---

## Sommaire

1. [Organisation des fichiers](#1-organisation-des-fichiers)
2. [Règles à respecter](#2-règles-à-respecter)
3. [Modifier le texte d'une page](#3-modifier-le-texte-dune-page)
4. [Ajouter une page](#4-ajouter-une-page)
5. [Modifier le menu ou le pied de page](#5-modifier-le-menu-ou-le-pied-de-page)
6. [Ajouter une image](#6-ajouter-une-image)
7. [Tester sur son ordinateur](#7-tester-sur-son-ordinateur)
8. [Enregistrer les modifications avec Git](#8-enregistrer-les-modifications-avec-git)
9. [Publier sur l'hébergement OVH](#9-publier-sur-lhébergement-ovh)
10. [Formulaire de contact](#10-formulaire-de-contact)
11. [Apparence du site](#11-apparence-du-site)

---

## 1. Organisation des fichiers

```
javadanslesbois/
├── index.html          page d'accueil
├── *.html              les autres pages, toutes au même niveau que index.html
├── modele.html         modèle à copier pour créer une page (pas une page du site)
├── contact.php         envoi par e-mail du formulaire de contact (seul fichier PHP, section 10)
├── 404.html            page « introuvable », affichée pour toute adresse inexistante
├── favicon.ico         icône de l'onglet du navigateur (un chapiteau)
├── robots.txt          consignes pour les moteurs de recherche
├── sitemap.xml         plan du site pour les moteurs de recherche : liste de toutes les pages
├── assets/
│   ├── css/style.css   toute la mise en forme du site, commentée (section 11)
│   ├── fonts/          polices du site (Rye, Bricolage Grotesque) et leur licence libre
│   ├── js/menu.js      page en cours dans le menu, bouton « Menu » sur téléphone (facultatif)
│   ├── js/galerie.js   visionneuse des galeries photos : photo en grand, précédente / suivante (facultatif)
│   └── img/            images optimisées pour le web, dont :
│       ├── decor/               dessins de l'affiche 2015 : chapiteau, buissons, nuage, arabesque
│       ├── illustrations/       le cochon canon de l'affiche 2015, détouré (accueil, page 404)
│       ├── icone-180.png        icône pour l'écran d'accueil des téléphones
│       └── apercu-partage.jpg   image affichée quand une page est partagée (1200 × 630)
├── .htaccess           réglages du serveur web (sécurité)
├── .gitignore          fichiers que Git doit ignorer
└── README.md           ce mode d'emploi
```

Le dépôt GitHub est **public** : c'est nécessaire au déploiement sur OVH. N'importe qui peut lire ce qui y est
envoyé, et l'historique Git garde tout, même ce qu'on supprime ensuite. Les documents de travail internes
(`CONTEXTE.md`, dossier `docs/`) restent donc **uniquement sur l'ordinateur du mainteneur** : ils sont listés
dans `.gitignore` et ne sont jamais envoyés sur GitHub.

**Pourquoi toutes les pages à la racine ?** Pour que le menu soit exactement le même dans chaque page : un lien
`histoire.html` fonctionne alors depuis n'importe quelle page (voir section 5).

Les fichiers `README.md` et `.gitignore` ne font pas partie du site. Comme le déploiement copie tout le dépôt
sur le serveur, le fichier `.htaccess` en bloque l'accès aux visiteurs (ainsi qu'au dossier `.git/`).

---

## 2. Règles à respecter

- **Aucun autre fichier PHP** que `contact.php`, aucun code de l'ancien site WordPress. Seuls des textes et
  des images vérifiés peuvent être repris, à la main. (Le `.htaccess` bloque d'ailleurs tout autre fichier PHP.)
- **Aucun mot de passe, identifiant ou clé** dans le dépôt : il peut devenir public.
- **Aucune donnée personnelle** (adresses, téléphones, listes de bénévoles) sans l'accord des personnes concernées.
- **Noms de fichiers** : minuscules, sans accents ni espaces, mots séparés par des tirets.
  Exemple : `fete-de-la-musique-2015.html`, `affiche-2013.jpg`.
- **Encodage** : UTF-8 (c'est le réglage par défaut de VS Code, visible en bas à droite de la fenêtre).

---

## 3. Modifier le texte d'une page

1. Ouvrir le dossier du dépôt dans VS Code (*Fichier > Ouvrir le dossier…*).
2. Ouvrir la page voulue, par exemple `histoire.html`.
3. Modifier le texte **entre les balises**, sans toucher aux balises elles-mêmes. Rappel des balises courantes :

   | Balise | Rôle |
   |---|---|
   | `<h1>…</h1>` | titre principal de la page (un seul par page) |
   | `<h2>…</h2>` | sous-titre |
   | `<p>…</p>` | paragraphe |
   | `<a href="adresse">texte</a>` | lien |
   | `<ul><li>…</li></ul>` | liste à puces |
   | `<strong>…</strong>` | texte en gras |

4. Enregistrer (Ctrl+S), puis vérifier dans le navigateur (section 7).

Les lignes entre `<!--` et `-->` sont des **commentaires** : invisibles sur le site, elles expliquent le code.

---

## 4. Ajouter une page

1. Copier `modele.html` (ou une page existante qui ressemble à celle voulue) et la renommer
   (règles de nommage en section 2).
2. Dans la nouvelle page, modifier :
   - le `<title>` (titre affiché dans l'onglet du navigateur et dans les moteurs de recherche) ;
   - la `<meta name="description">` (résumé d'une phrase pour les moteurs de recherche) ;
   - les mêmes titre et résumé dans `og:title` et `og:description` (aperçu affiché quand la page est
     partagée sur Facebook, WhatsApp…) ;
   - l'adresse de la page dans `<link rel="canonical">` et `og:url`
     (ex. `https://javadanslesbois.org/histoire.html`) ;
   - le contenu, entre `<main id="contenu">` et `</main>`.
   `modele.html` montre tous les éléments disponibles : titres, paragraphe d'introduction (`class="chapo"`),
   sommaire, listes, boutons, image avec légende, chiffres clés, dates, chronologie, cartes vers des
   sous-pages (`class="cartes"`). La liste complète est en section 11.
3. Ne **pas** toucher aux blocs « EN-TÊTE ET MENU » et « PIED DE PAGE ».
4. Si la page doit apparaître dans le menu, l'y ajouter **dans toutes les pages** (section 5), y compris
   dans `modele.html`.
5. Si c'est une sous-page (sous-menu), l'ajouter aussi aux cartes de la page de sa rubrique : sur téléphone
   sans JavaScript, les sous-menus ne s'affichent pas, et les cartes sont alors le seul chemin vers la sous-page.
6. Ajouter la page au plan du site `sitemap.xml` : copier une ligne `<url>…</url>` et changer le nom du
   fichier. (Pour une page supprimée : retirer sa ligne.)

---

## 5. Modifier le menu ou le pied de page

Le menu et le pied de page sont **recopiés à l'identique dans chaque page**. Ils sont encadrés par des
commentaires repères :

```html
<!-- DÉBUT EN-TÊTE ET MENU (identique dans toutes les pages) -->
…
<!-- FIN EN-TÊTE ET MENU -->

<!-- DÉBUT PIED DE PAGE (identique dans toutes les pages) -->
…
<!-- FIN PIED DE PAGE -->
```

Une entrée de menu est une ligne `<li><a href="fichier.html">Texte</a></li>`. Un sous-menu est une liste
`<ul>…</ul>` placée à l'intérieur du `<li>` de sa rubrique (voir `modele.html`).

Pour les modifier partout d'un coup, utiliser la recherche dans tous les fichiers de VS Code :

1. Ouvrir le panneau **Rechercher/remplacer dans les fichiers** : **Ctrl+Maj+H**.
2. Dans « Rechercher », coller la ligne exacte à changer.
   Exemple : `<li><a href="tarifs.html">Tarifs</a></li>`
3. Dans « Remplacer », écrire la nouvelle version.
   Pour **ajouter** une entrée après celle-ci, écrire la ligne d'origine, puis **Ctrl+Entrée** (retour à la
   ligne), puis la nouvelle ligne.
4. Dans « fichiers à inclure », écrire `*.html`.
5. Vérifier la liste des résultats : le nombre d'occurrences doit être égal au nombre de pages
   (`modele.html` compris).
6. Cliquer sur l'icône **Remplacer tout** (à droite du champ « Remplacer »).
7. Vérifier quelques pages dans le navigateur.

En cas d'erreur : *Modifier > Annuler* (Ctrl+Z) dans chaque fichier, ou revenir en arrière avec Git (section 8).

---

## 6. Ajouter une image

1. **Préparer l'image** avant de la mettre sur le site :
   - largeur maximale **1600 pixels** (800 pixels suffisent pour une image dans le texte) ;
   - format **JPEG** pour les photos, **PNG** pour les logos et dessins à aplats de couleur ;
   - poids visé : **moins de 300 Ko**.

   Outil gratuit dans le navigateur, sans installation : <https://squoosh.app> (redimensionner, puis
   compresser en qualité 75-80 %). Garder les originaux à part (dossier `originaux/`, ignoré par Git).
2. Renommer le fichier (règles de la section 2), puis le placer dans `assets/img/`.
3. L'insérer dans la page :

   ```html
   <img src="assets/img/affiche-2013.jpg" alt="Affiche de la Java dans les Bois 2013" width="800" height="1130">
   ```

   - `alt` : description de l'image, lue aux personnes aveugles et affichée si l'image ne charge pas.
     Obligatoire. Pour une image purement décorative : `alt=""`.
   - `width` et `height` : dimensions réelles en pixels (visibles dans les propriétés du fichier sous Windows).
     Elles évitent que la page « saute » pendant le chargement.

### Ajouter une photo à une galerie (pages `photos-AAAA.html`, `visuels.html`)

Chaque photo de galerie existe en **deux tailles** :

| Version | Dossier | Taille |
|---|---|---|
| Grande (ouverte au clic) | `assets/img/photos/2011/` | 1280 pixels au plus (côté le plus long) |
| Vignette (affichée dans la grille) | `assets/img/photos/2011/vignettes/` | 480 pixels au plus |

1. Préparer les deux versions avec <https://squoosh.app>, **sous le même nom de fichier**.
2. Les placer dans les deux dossiers ci-dessus.
3. Dans la page de la galerie, copier une ligne `<li>…</li>` de la liste `<ul class="galerie">` et l'adapter :

   ```html
   <li><a href="assets/img/photos/2011/ma-photo.jpg"><img src="assets/img/photos/2011/vignettes/ma-photo.jpg" alt="Java dans les Bois 2011, la grande scène" width="480" height="320" loading="lazy"></a></li>
   ```

   `width` et `height` sont ceux de la **vignette**. `loading="lazy"` : la vignette n'est chargée que quand
   on fait défiler la page jusqu'à elle. Le texte `alt` sert aussi de **légende** dans la visionneuse.

**Visionneuse** : un clic sur une vignette ouvre la photo en grand par-dessus la page, avec les boutons
précédente ‹ / suivante › (ou les flèches du clavier, ou un glissement du doigt sur téléphone) et × pour
fermer (ou Échap, ou le bouton « retour »). C'est le script `assets/js/galerie.js`, chargé dans l'en-tête des
pages de galerie par la ligne `<script src="assets/js/galerie.js" defer></script>` : à ajouter dans une
**nouvelle** page de galerie. Rien à faire pour une nouvelle photo dans une galerie existante.

Pour **retirer** une photo (par exemple à la demande d'une personne qui y figure) : supprimer sa ligne `<li>`
dans la page, puis les deux fichiers image.

### Vidéos

Toutes les vidéos de `videos.html` sont **hébergées sur le site** (fichiers MP4) : aucune ne dépend de
YouTube, Vimeo ou Dailymotion, qui peuvent supprimer une vidéo ou changer leurs règles. Elles sont trop lourdes pour GitHub
(100 Mo maximum par fichier) : le dossier `assets/video/` est ignoré par Git et les fichiers sont envoyés
**par FTP**, directement dans `www/assets/video/` sur le serveur. Ils ne sont donc **pas** dans le dépôt :
en garder une copie de sauvegarde ailleurs. Pour en ajouter une :

1. Format : MP4 (vidéo H.264, son AAC), le format que lisent tous les navigateurs.
2. Nom de fichier sans espaces ni accents, ex. `java-dans-les-bois-2009-vendredi.mp4`.
3. Une image d'aperçu (affichée avant la lecture), 640 pixels de large, dans `assets/img/videos/`.
   Pour l'extraire de la vidéo avec FFmpeg (ici l'image à 10 minutes) :
   `ffmpeg -ss 600 -i video.mp4 -frames:v 1 -vf scale=640:-2 -q:v 4 apercu.jpg`
4. Envoyer le MP4 par FTP dans `www/assets/video/`.
5. Dans `videos.html`, copier un bloc `<article class="video-carte">…</article>` (le titre, la vidéo et le
   lien « Télécharger »), puis changer le nom du fichier (trois fois), l'aperçu, le titre, la durée
   et le poids. Classe `video-4-3` pour une vidéo au format 4:3 ; seulement `video` pour du 16:9.
   Les vidéos d'une même année sont regroupées dans un `<div class="videos">`, juste après le titre de
   l'année : elles s'y rangent en grille.

`preload="none"` : la vidéo n'est téléchargée que si le visiteur clique sur lecture.

**Récupérer une vidéo publiée sur YouTube, Vimeo ou Dailymotion** (pour l'héberger ici) : avec l'outil
gratuit yt-dlp (installation : `winget install yt-dlp.yt-dlp`, et FFmpeg : `winget install Gyan.FFmpeg`).

    yt-dlp -f "bv*[ext=mp4]+ba/b[ext=mp4]/bv*+ba/b" --merge-output-format mp4 -o "java-dans-les-bois-AAAA.%(ext)s" ADRESSE

Pour Vimeo, utiliser l'adresse du lecteur `https://player.vimeo.com/video/NUMÉRO` (la page normale
`vimeo.com/NUMÉRO` exige d'être connecté) et ajouter `--referer "https://javadanslesbois.org/"`.

**Clips YouTube des artistes** (`programmation-2015.html`) : ces vidéos appartiennent aux artistes, elles
restent donc intégrées depuis YouTube. Chacune est un bloc `<div class="video"><iframe …></div>` suivi d'un
lien `<p class="video-lien">…</p>` vers la même vidéo (utile si le lecteur intégré ne s'affiche pas). Ces
lecteurs ne s'affichent pas quand la page est ouverte depuis l'ordinateur (double-clic) : c'est normal.

---

## 7. Tester sur son ordinateur

- **Double-cliquer** sur `index.html` : la page s'ouvre dans le navigateur. Après chaque modification,
  enregistrer dans VS Code puis actualiser le navigateur (F5).
- **Vérifier l'affichage sur téléphone** : dans le navigateur, **F12** puis **Ctrl+Maj+M**, et choisir
  un modèle de téléphone en haut de l'écran.
- **Vérifier les liens** : cliquer sur chaque lien modifié.

---

## 8. Enregistrer les modifications avec Git

Git garde l'historique de toutes les versions du site. On peut toujours revenir en arrière.

Dans le terminal de VS Code (*Terminal > Nouveau terminal*) :

```
git status                      # quels fichiers ont changé ?
git diff                        # quelles lignes ont changé ? (touche q pour quitter)
git add .                       # préparer tous les changements
git commit -m "Ajout de la page Fête de la musique 2015"
git push                        # envoyer vers GitHub
```

Écrire des messages de commit clairs, en français, qui disent **ce qui a changé**.

Pour revenir sur un fichier modifié mais pas encore commité : `git restore nom-du-fichier.html`.

VS Code permet aussi de tout faire à la souris : icône **Contrôle de code source** dans la barre de gauche
(Ctrl+Maj+G).

---

## 9. Publier sur l'hébergement OVH

Le site est publié par l'**intégration Git d'OVH** : l'hébergement récupère le contenu du dépôt GitHub
dans le dossier `www/`.

1. Envoyer les modifications sur GitHub (`git push`, section 8).
2. Dans l'espace client OVH, lancer le **déploiement** Git de l'hébergement
   (chemin exact des menus à noter ici à l'étape de déploiement).
3. Vérifier le site en ligne (actualiser avec Ctrl+F5 pour ignorer le cache du navigateur).

> Section à compléter à l'étape de déploiement : chemin exact des menus OVH, branche déployée,
> déploiement automatique ou manuel, HTTPS.

Tout le dépôt est copié sur le serveur, d'où le rôle du fichier `.htaccess` (section 1).

**Adresse principale** : `https://javadanslesbois.org`. Le fichier `.htaccess` y renvoie automatiquement les
visiteurs arrivant en `http://` ou par `www.javadanslesbois.org`. Les deux adresses (avec et sans `www`) sont
déclarées dans l'hébergement OVH (*Mes sites*, même dossier `www/`, option SSL cochée) ; leurs certificats SSL
(Let's Encrypt) sont renouvelés automatiquement par OVH.

Les identifiants OVH et FTP ne doivent jamais être écrits dans ce dépôt.

---

## 10. Formulaire de contact

La page `contact.html` contient un formulaire. À l'envoi, le script `contact.php` vérifie le message et le
transmet par e-mail (fonction `mail()` de l'hébergement OVH). Rien n'est enregistré sur le serveur.

### Adresse de réception : un fichier de réglages, hors du dépôt

Le dépôt étant public, l'adresse qui reçoit les messages n'est pas dans le code. Elle est dans un fichier
`contact-reglages.ini`, à déposer **une seule fois** sur le serveur, par FTP (FileZilla, WinSCP…), dans le
dossier **au-dessus** de `www/` (la racine de l'hébergement), pour qu'il soit inaccessible depuis le web :

```
(racine de l'hébergement OVH)
├── contact-reglages.ini    ← ici
└── www/                    ← le site, déployé depuis GitHub
    └── contact.php
```

Contenu du fichier (texte brut, encodage UTF-8) :

```ini
; Réglages du formulaire de contact de javadanslesbois.org
; Adresse qui reçoit les messages du formulaire
destinataire = "adresse.de.reception@exemple.fr"
; Facultatif : adresse d'expédition (par défaut ne-pas-repondre@javadanslesbois.org)
; expediteur = "ne-pas-repondre@javadanslesbois.org"
```

Pour changer d'adresse de réception, il suffit de modifier ce fichier sur le serveur : aucun déploiement à faire.
Le fichier est ignoré par Git (`*.ini` dans `.gitignore`) : ne jamais le mettre dans le dépôt.

### Répondre à un message

Les messages arrivent avec l'objet `[javadanslesbois.org] …`. Le bouton **Répondre** de la messagerie
écrit directement à la personne (son adresse est dans le champ « Répondre à »).

### Protection contre le spam

- Un **champ piège**, invisible pour les visiteurs : les robots le remplissent, et leur message est ignoré.
- Les messages contenant plus de 3 liens sont ignorés.

Si le spam devient gênant, on pourra ajouter une question simple (« Combien font 3 + 4 ? ») ou un service
de type captcha.

### En cas de problème

- La page affiche « problème technique » : regarder l'adresse dans la barre du navigateur, elle indique
  la cause (`contact.html?cause=…`) :

  | Code | Signification |
  |---|---|
  | `reglages-introuvable` | `contact-reglages.ini` absent, mal nommé (`.ini.txt` ?) ou mal placé |
  | `dossier-parent-inaccessible` | l'hébergement interdit au script de lire le dossier au-dessus du site |
  | `destinataire-invalide` | le fichier est trouvé, mais la ligne `destinataire = "…"` manque ou l'adresse est fausse |
  | `expediteur-invalide` | la ligne facultative `expediteur` contient une adresse fausse |
  | `mail-refuse` | l'hébergement a refusé l'envoi (voir « E-mails de scripts » dans l'espace client OVH) |
- Aucun message reçu alors que la page dit « envoyé » : regarder dans le dossier **spam** de la boîte de
  réception.
- Le formulaire ne fonctionne pas en ouvrant la page par double-clic : il faut le serveur, donc le site en ligne.

---

## 11. Apparence du site

Toute la mise en forme est dans `assets/css/style.css`, organisé en sections numérotées et commenté.
La direction artistique reprend l'affiche de la Java 2015 (le cirque, le cochon canon) dans un site
moderne et aéré :

- **Couleurs** : rouge brique, kraft, crème, olive, moutarde, gris anthracite. Elles sont définies **une
  seule fois**, en section 2 du CSS (`--rouge`, `--kraft`…). Changer une valeur la change partout.
- **Polices** : **Rye** (lettrage de cirque) pour les grands titres, **Bricolage Grotesque** pour le texte.
  Les fichiers sont dans `assets/fonts/`, sous licence libre (OFL, texte de la licence à côté).
- **Bandeau de titre** : sur chaque page, le premier titre `<h1>` de `<main>` s'affiche automatiquement dans
  un bandeau kraft, avec l'arabesque et une lisière de buissons.
- **Largeurs** : le texte est limité à une largeur confortable à lire ; les grilles (cartes, galeries,
  vidéos…) sont plus larges. C'est automatique. Pour élargir un autre élément : `class="large"`, ou
  `class="pleine-largeur"` pour aller d'un bord à l'autre de l'écran.

### Éléments disponibles (exemples dans `modele.html`)

| Classe | Rôle | Exemple dans |
|---|---|---|
| `chapo` | paragraphe d'introduction | toutes les pages |
| `sommaire` | liens vers les parties de la page, en pastilles | `association.html` |
| `bouton`, `bouton bouton-contour` | lien présenté comme un bouton | `index.html` |
| `cartes` (et `cartes-affiches`) | grille de liens vers d'autres pages, avec ou sans image | `java.html` |
| `chiffres` | chiffres clés en « tickets de cirque » | `java.html` |
| `reperes` | grandes dates sur une ligne de temps | `association.html` |
| `chronologie` | événements datés, avec leur affiche | `association.html` |
| `programme` + `artiste` | fiches d'artistes en grille | `programmation-2015.html` |
| `videos` + `video-carte` | vidéos en grille | `videos.html` |
| `galerie` (et `galerie-entiere`) | vignettes de photos, avec visionneuse | `photos-2011.html` |
| `annees` | liens vers l'année précédente et suivante | `photos-2011.html` |
| `<hr>` | séparateur en forme d'arabesque | `modele.html` |

L'accueil (`index.html`) a ses propres éléments : le grand visuel `une` avec le cochon canon, le bloc
`duo` (texte et image encadrée), la `frise` des affiches et le `bandeau-sombre` de fin.

### Le cochon canon

Le cochon de l'accueil et de la page 404 (`assets/img/illustrations/cochon-canon.webp`) a été détouré de
l'affiche 2015 (`assets/img/java-2015/cochon-volant-2015.jpg`) : seule une image de petite taille de
l'affiche existe. Le canon, le jet de la fusée, le chapiteau et les buissons sont dessinés en SVG (dans
`index.html` et `assets/img/decor/`). Si le fichier d'origine de l'illustrateur est retrouvé, il suffira
de remplacer `cochon-canon.webp` par une version plus grande, détourée, au même cadrage.

### Animations

À l'accueil, le cochon sort du canon puis flotte, et les nuages dérivent (section 10 du CSS). Pour les
visiteurs qui ont demandé « moins d'animations » dans les réglages de leur téléphone ou ordinateur,
tout reste immobile.

