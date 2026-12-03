/* =====================================================================
   Met en évidence, dans le menu, le lien de la page affichée.
   ---------------------------------------------------------------------
   Ce script est FACULTATIF : sans lui (JavaScript désactivé, erreur…),
   le site fonctionne normalement, seule cette mise en évidence manque.

   Fonctionnement :
     - on lit le nom du fichier de la page affichée (ex. : photos.html) ;
     - on cherche dans le menu le lien qui pointe vers ce fichier ;
     - on lui ajoute aria-current="page" (le CSS l'affiche différemment,
       et les lecteurs d'écran annoncent « page actuelle ») ;
     - si ce lien est dans un sous-menu, on marque aussi la rubrique
       parente (classe « dans-la-rubrique »).
   ===================================================================== */

(function () {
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
})();
