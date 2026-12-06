/* =====================================================================
   Menu principal : page en cours et bouton « Menu » sur téléphone.
   ---------------------------------------------------------------------
   Ce script est FACULTATIF : sans lui (JavaScript désactivé, erreur…),
   le site fonctionne normalement. Le menu reste alors affiché en entier
   sous le titre, et la page en cours n'est pas mise en évidence.

   1. Page en cours :
     - on lit le nom du fichier de la page affichée (ex. : photos.html) ;
     - on cherche dans le menu le lien qui pointe vers ce fichier ;
     - on lui ajoute aria-current="page" (le CSS l'affiche différemment,
       et les lecteurs d'écran annoncent « page actuelle ») ;
     - si ce lien est dans un sous-menu, on marque aussi la rubrique
       parente (classe « dans-la-rubrique »).

   2. Bouton « Menu » (téléphone et petite tablette) :
     - on ajoute un bouton dans l'en-tête et la classe « menu-repliable »,
       qui masque le menu (le CSS ne masque le menu que sur petit écran) ;
     - un clic sur le bouton ouvre ou ferme le menu (classe « menu-ouvert ») ;
     - la touche Échap ou un clic sur un lien referme le menu.
   ===================================================================== */

(function () {
    /* --- 1. Page en cours --- */

    // Nom du fichier de la page : la partie de l'adresse après le dernier « / ».
    // Pour l'adresse du site seule (https://javadanslesbois.org/), c'est la page d'accueil.
    var page = window.location.pathname.split('/').pop() || 'index.html';

    var liens = document.querySelectorAll('.menu a');

    for (var i = 0; i < liens.length; i++) {
        var lien = liens[i];

        if (lien.getAttribute('href') === page) {
            lien.setAttribute('aria-current', 'page');

            // Le lien est-il dans un sous-menu ? Si oui, marquer la rubrique parente.
            var sousMenu = lien.closest('ul ul');
            if (sousMenu) {
                var lienRubrique = sousMenu.parentNode.querySelector('a');
                lienRubrique.classList.add('dans-la-rubrique');
            }
        }
    }

    /* --- 2. Bouton « Menu » --- */

    var entete = document.querySelector('.entete');
    var menu = document.querySelector('.menu');
    if (!entete || !menu) {
        return;
    }

    menu.id = menu.id || 'menu-principal';

    var bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = 'menu-bouton';
    bouton.setAttribute('aria-controls', menu.id);
    bouton.setAttribute('aria-expanded', 'false');
    bouton.innerHTML = '<span class="menu-bouton-icone" aria-hidden="true"></span> Menu';

    // Le bouton se place juste avant le menu (à droite du titre)
    entete.insertBefore(bouton, menu);
    entete.classList.add('menu-repliable');

    function ouvrirOuFermer(ouvrir) {
        entete.classList.toggle('menu-ouvert', ouvrir);
        bouton.setAttribute('aria-expanded', ouvrir ? 'true' : 'false');
    }

    bouton.addEventListener('click', function () {
        ouvrirOuFermer(!entete.classList.contains('menu-ouvert'));
    });

    // Échap referme le menu et remet le clavier sur le bouton
    document.addEventListener('keydown', function (evenement) {
        if (evenement.key === 'Escape' && entete.classList.contains('menu-ouvert')) {
            ouvrirOuFermer(false);
            bouton.focus();
        }
    });

    // Un clic sur un lien du menu le referme (utile pour les liens vers #…)
    menu.addEventListener('click', function (evenement) {
        if (evenement.target.closest('a')) {
            ouvrirOuFermer(false);
        }
    });
})();
