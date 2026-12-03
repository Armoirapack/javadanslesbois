<?php
/* =====================================================================
   Envoi du formulaire de contact (page contact.html) par e-mail.
   ---------------------------------------------------------------------
   C'est le SEUL fichier PHP du site (le .htaccess bloque tous les autres).
   Il ne stocke rien : il vérifie le message reçu, l'envoie par e-mail
   avec la fonction mail() de l'hébergement OVH, puis renvoie le visiteur
   vers la page Contact avec un message de confirmation ou d'erreur.

   L'adresse qui reçoit les messages n'est PAS dans ce fichier (le dépôt
   GitHub est public) : elle est dans un fichier de réglages déposé une
   fois pour toutes par FTP, à côté du dossier du site (voir README,
   section « Formulaire de contact ») :

       contact-reglages.ini     ← réglages, hors du site, jamais publié
       www/                     ← dossier du site (déployé depuis GitHub)
           contact.php          ← ce fichier

   Compatible PHP 7.4 et plus récent.
   ===================================================================== */

// Fichier de réglages : dans le dossier PARENT du site, donc inaccessible depuis le web
$fichierReglages = dirname(__DIR__) . '/contact-reglages.ini';

// Adresse d'expédition par défaut (doit appartenir au domaine du site,
// sinon les messages risquent d'être classés comme indésirables)
$expediteurParDefaut = 'ne-pas-repondre@javadanslesbois.org';

// Heure française pour la date indiquée dans l'e-mail
date_default_timezone_set('Europe/Paris');

// Longueurs maximales acceptées (en caractères)
$max = ['nom' => 100, 'email' => 200, 'sujet' => 150, 'message' => 5000];


/* --- Renvoie le visiteur vers la page Contact, à l'endroit indiqué ---
   Les repères (#envoye, #erreur-saisie, #erreur-envoi) affichent le
   message correspondant de contact.html, sans JavaScript.
   En cas d'erreur technique, un code court est ajouté à l'adresse
   (ex. contact.html?cause=reglages-introuvable#erreur-envoi) : il aide
   au diagnostic sans rien révéler (ni chemin, ni adresse e-mail). */
function retourContact($repere, $cause = '')
{
    $parametre = $cause !== '' ? '?cause=' . $cause : '';
    header('Location: contact.html' . $parametre . '#' . $repere, true, 303);
    exit;
}

/* --- Lit un champ du formulaire : texte nettoyé, ou chaîne vide --- */
function champ($nom, $garderLesLignes = false)
{
    $valeur = isset($_POST[$nom]) && is_string($_POST[$nom]) ? $_POST[$nom] : '';
    $valeur = str_replace("\r\n", "\n", $valeur);
    // Supprimer les caractères de contrôle (et les retours à la ligne si non voulus)
    $motif = $garderLesLignes ? '/[\x00-\x09\x0B-\x1F\x7F]/u' : '/[\x00-\x1F\x7F]/u';
    $valeur = preg_replace($motif, '', $valeur);
    return trim((string) $valeur);
}

/* --- Longueur d'un texte en caractères (accents compris) --- */
function longueur($texte)
{
    return function_exists('mb_strlen') ? mb_strlen($texte, 'UTF-8') : strlen($texte);
}


// 1. Seul l'envoi du formulaire est accepté (pas l'ouverture directe de l'adresse)
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    retourContact('formulaire');
}

// 2. Lecture des champs
$nom     = champ('nom');
$email   = champ('email');
$sujet   = champ('sujet');
$message = champ('message', true);
$piege   = champ('site');   // champ invisible : seuls les robots le remplissent

// 3. Anti-spam : champ piège rempli, ou message bourré de liens.
//    On fait comme si tout allait bien, pour ne rien apprendre au robot.
if ($piege !== '' || substr_count(strtolower($message), 'http') > 3) {
    retourContact('envoye');
}

// 4. Vérification des champs (le navigateur les vérifie déjà ; ceci est la sécurité côté serveur)
$valide = $nom !== '' && longueur($nom) <= $max['nom']
    && filter_var($email, FILTER_VALIDATE_EMAIL) !== false && longueur($email) <= $max['email']
    && longueur($sujet) <= $max['sujet']
    && longueur($message) >= 10 && longueur($message) <= $max['message'];
if (!$valide) {
    retourContact('erreur-saisie');
}

// 5. Lecture des réglages (adresse de réception).
//    En cas de problème, la cause précise est notée dans les journaux d'erreurs de l'hébergement.
if (!is_readable($fichierReglages)) {
    error_log('Formulaire de contact : fichier de réglages introuvable ou illisible : ' . $fichierReglages);
    // Distinguer « dossier parent inaccessible » (restriction de l'hébergeur) de « fichier absent »
    $cause = @is_dir(dirname($fichierReglages)) ? 'reglages-introuvable' : 'dossier-parent-inaccessible';
    retourContact('erreur-envoi', $cause);
}
// Le Bloc-notes de Windows ajoute parfois un caractère invisible (BOM) en tête de fichier : on le retire
$texteReglages = preg_replace('/^\xEF\xBB\xBF/', '', (string) file_get_contents($fichierReglages));
$reglages = parse_ini_string($texteReglages);
$destinataire = is_array($reglages) && isset($reglages['destinataire']) ? trim($reglages['destinataire']) : '';
$expediteur = is_array($reglages) && !empty($reglages['expediteur']) ? trim($reglages['expediteur']) : $expediteurParDefaut;
if (filter_var($destinataire, FILTER_VALIDATE_EMAIL) === false) {
    error_log('Formulaire de contact : ligne « destinataire = "…" » absente ou adresse invalide dans ' . $fichierReglages);
    retourContact('erreur-envoi', 'destinataire-invalide');
}
if (filter_var($expediteur, FILTER_VALIDATE_EMAIL) === false) {
    error_log('Formulaire de contact : adresse « expediteur » invalide dans ' . $fichierReglages);
    retourContact('erreur-envoi', 'expediteur-invalide');
}

// 6. Composition de l'e-mail (texte brut, encodage UTF-8)
$objet = '[javadanslesbois.org] ' . ($sujet !== '' ? $sujet : 'Message de ' . $nom);
if (function_exists('mb_encode_mimeheader')) {
    $objet = mb_encode_mimeheader($objet, 'UTF-8', 'B');   // accents dans l'objet
}

$corps = "Message envoyé depuis le formulaire de contact de javadanslesbois.org\n"
    . "Pour répondre, utilisez simplement « Répondre » : la réponse ira à l'adresse ci-dessous.\n\n"
    . "Nom    : $nom\n"
    . "E-mail : $email\n"
    . "Date   : " . date('d/m/Y H:i') . "\n\n"
    . "--------------------------------------------------\n\n"
    . $message . "\n";

// L'adresse du visiteur ne va que dans « Répondre à » : elle a été validée
// ci-dessus (aucun retour à la ligne possible, donc aucune injection d'en-tête).
$entetes = "From: \"Site javadanslesbois.org\" <$expediteur>\r\n"
    . "Reply-To: $email\r\n"
    . "MIME-Version: 1.0\r\n"
    . "Content-Type: text/plain; charset=UTF-8\r\n"
    . "Content-Transfer-Encoding: 8bit\r\n";

// 7. Envoi (le paramètre -f fixe l'adresse d'expédition technique, recommandé chez OVH)
$envoye = mail($destinataire, $objet, $corps, $entetes, '-f' . $expediteur);

if (!$envoye) {
    error_log('Formulaire de contact : échec de la fonction mail() (envoi d\'e-mails par les scripts désactivé ou bloqué chez OVH ?)');
    retourContact('erreur-envoi', 'mail-refuse');
}
retourContact('envoye');
