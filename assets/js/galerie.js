/* =====================================================================
   Visionneuse de photos pour les galeries (pages photos-AAAA.html et
   visuels.html).
   ---------------------------------------------------------------------
   Un clic sur une vignette d'une galerie (<ul class="galerie">) ouvre
   la photo en grand, par-dessus la page, avec :
     - les boutons ‹ et › pour passer à la photo précédente ou suivante
       (au clavier : flèches gauche et droite ; sur téléphone : glisser
       le doigt vers la gauche ou la droite) ;
     - le bouton × pour fermer (ou la touche Échap, ou un clic à côté de
       la photo, ou le bouton « retour » du téléphone ou du navigateur).
   On reste dans la galerie de la photo cliquée : sur une page qui a
   plusieurs galeries (ex. : visuels.html), chacune se parcourt à part.

   Ce script est FACULTATIF : sans lui (JavaScript désactivé, navigateur
   très ancien…), un clic sur une vignette ouvre simplement la photo
   seule, comme un lien ordinaire.

   Rien à modifier ici pour ajouter une photo : il suffit qu'elle soit
   dans une liste <ul class="galerie"> (README, section 6).
   La mise en forme de la visionneuse est dans style.css, section 7.
   ===================================================================== */

(function () {
    // Navigateur trop ancien pour l'élément <dialog> : on ne fait rien,
    // les liens des vignettes continuent de fonctionner normalement.
    if (typeof HTMLDialogElement !== 'function') {
        return;
    }

    /* --- 1. Création de la visionneuse (une seule pour toute la page) --- */

    var visionneuse = document.createElement('dialog');
    visionneuse.className = 'visionneuse';
    visionneuse.setAttribute('aria-label', 'Visionneuse de photos');
    visionneuse.innerHTML =
        '<figure class="visionneuse-cadre">' +
        '    <img class="visionneuse-image" alt="">' +
        '    <figcaption class="visionneuse-legende"></figcaption>' +
        '</figure>' +
        '<button type="button" class="visionneuse-bouton visionneuse-precedente" aria-label="Photo précédente">‹</button>' +
        '<button type="button" class="visionneuse-bouton visionneuse-suivante" aria-label="Photo suivante">›</button>' +
        '<button type="button" class="visionneuse-bouton visionneuse-fermer" aria-label="Fermer la photo">×</button>';
    document.body.appendChild(visionneuse);

    var image = visionneuse.querySelector('.visionneuse-image');
    var legende = visionneuse.querySelector('.visionneuse-legende');
    var boutonPrecedente = visionneuse.querySelector('.visionneuse-precedente');
    var boutonSuivante = visionneuse.querySelector('.visionneuse-suivante');
    var boutonFermer = visionneuse.querySelector('.visionneuse-fermer');

    var liens = [];     // les liens (<a>) des vignettes de la galerie en cours
    var position = 0;   // numéro de la photo affichée dans cette liste (0 = la première)


    /* --- 2. Afficher une photo --- */

    function afficher(nouvellePosition) {
        // Hors de la galerie (avant la première, après la dernière) : on ne bouge pas
        if (nouvellePosition < 0 || nouvellePosition >= liens.length) {
            return;
        }
        position = nouvellePosition;
        var lien = liens[position];
        var vignette = lien.querySelector('img');

        // La grande photo est l'adresse du lien ; la légende est le texte
        // alternatif de la vignette (ex. : « Affiche, image 3 sur 21 »).
        visionneuse.classList.add('chargement');
        image.src = lien.href;
        image.alt = vignette ? vignette.alt : '';
        legende.textContent = image.alt;

        // Pas de bouton « précédente » sur la première photo, ni « suivante » sur la dernière
        boutonPrecedente.hidden = (position === 0);
        boutonSuivante.hidden = (position === liens.length - 1);

        // Charger à l'avance les photos voisines : le passage à la suivante sera immédiat
        prechargement(position - 1);
        prechargement(position + 1);
    }

    function prechargement(i) {
        if (i >= 0 && i < liens.length) {
            new Image().src = liens[i].href;
        }
    }

    // Pendant le chargement d'une grande photo, elle est légèrement estompée (voir style.css)
    image.addEventListener('load', function () {
        visionneuse.classList.remove('chargement');
    });


    /* --- 3. Ouvrir et fermer --- */

    function ouvrir(lien) {
        // Toutes les vignettes de la même galerie, dans l'ordre de la page
        var galerie = lien.closest('.galerie');
        liens = Array.prototype.slice.call(galerie.querySelectorAll('a'));
        afficher(liens.indexOf(lien));
        visionneuse.showModal();

        // On ajoute une étape dans l'historique du navigateur : ainsi le bouton
        // « retour » (très utilisé sur téléphone) ferme la photo au lieu de quitter la page.
        history.pushState({ visionneuse: true }, '');
    }

    function fermer() {
        if (history.state && history.state.visionneuse) {
            // Revenir en arrière dans l'historique : cela déclenche « popstate » (ci-dessous),
            // qui ferme la visionneuse. L'historique reste ainsi propre.
            history.back();
        } else {
            visionneuse.close();
        }
    }

    window.addEventListener('popstate', function () {
        if (visionneuse.open) {
            visionneuse.close();
        }
    });

    // À la fermeture : remettre le focus (et faire défiler la page) sur la vignette
    // de la dernière photo vue, pour reprendre la visite là où on en était.
    visionneuse.addEventListener('close', function () {
        image.removeAttribute('src');
        if (liens[position]) {
            liens[position].focus();
        }
    });


    /* --- 4. Les commandes --- */

    // Clic sur une vignette de galerie
    document.addEventListener('click', function (evenement) {
        var lien = evenement.target.closest('.galerie a');
        // Ctrl+clic, Maj+clic, clic molette… : laisser le navigateur ouvrir un nouvel onglet
        if (!lien || evenement.ctrlKey || evenement.metaKey || evenement.shiftKey || evenement.button !== 0) {
            return;
        }
        evenement.preventDefault();
        ouvrir(lien);
    });

    boutonPrecedente.addEventListener('click', function () { afficher(position - 1); });
    boutonSuivante.addEventListener('click', function () { afficher(position + 1); });
    boutonFermer.addEventListener('click', fermer);

    // Clic à côté de la photo (sur le fond sombre) : fermer
    visionneuse.addEventListener('click', function (evenement) {
        if (evenement.target === visionneuse || evenement.target.classList.contains('visionneuse-cadre')) {
            fermer();
        }
    });

    // Clavier : flèches pour naviguer ; Échap (événement « cancel » du <dialog>) pour fermer
    // (écouté sur toute la page, pour fonctionner où que soit le focus)
    document.addEventListener('keydown', function (evenement) {
        if (!visionneuse.open) {
            return;
        }
        if (evenement.key === 'ArrowLeft') {
            afficher(position - 1);
        } else if (evenement.key === 'ArrowRight') {
            afficher(position + 1);
        }
    });
    visionneuse.addEventListener('cancel', function (evenement) {
        evenement.preventDefault();
        fermer();
    });

    // Téléphone et tablette : glisser le doigt vers la gauche (suivante) ou la droite (précédente)
    var departX = null;
    visionneuse.addEventListener('touchstart', function (evenement) {
        departX = evenement.touches.length === 1 ? evenement.touches[0].clientX : null;
    }, { passive: true });
    visionneuse.addEventListener('touchend', function (evenement) {
        if (departX === null) {
            return;
        }
        var ecart = evenement.changedTouches[0].clientX - departX;
        if (ecart < -50) {
            afficher(position + 1);
        } else if (ecart > 50) {
            afficher(position - 1);
        }
        departX = null;
    });
})();
