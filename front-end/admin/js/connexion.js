/* =====================================================================
   connexion.js : comportement de la page de connexion administrateur.
   Il utilise l'objet "Api" défini dans ../shared/js/api.js.
   ===================================================================== */

// Le code démarre quand toute la page HTML est chargée.
document.addEventListener('DOMContentLoaded', function () {

    // Si l'administrateur est déjà connecté, on l'envoie directement vers la liste.
    if (Api.estConnecte()) {
        window.location.href = 'demandes.php';
        return;
    }

    // Le formulaire de connexion.
    var formulaire = document.getElementById('formulaire-connexion');
    // Le paragraphe où l'on affiche les erreurs.
    var messageErreur = document.getElementById('message-erreur');
    // Le bouton "Se connecter".
    var bouton = document.getElementById('bouton-connexion');

    // Si on arrive depuis la page d'inscription (adresse ...connexion.php?inscrit=1), on affiche le message de succès.
    if (window.location.search.indexOf('inscrit=1') !== -1) {
        document.getElementById('message-succes').hidden = false;
    }

    // Fonction qui affiche un message d'erreur au-dessus du formulaire.
    function afficherErreur(texte) {
        // On écrit le texte de l'erreur.
        messageErreur.textContent = texte;
        // On rend le message visible.
        messageErreur.hidden = false;
    }

    // On surveille l'envoi du formulaire.
    formulaire.addEventListener('submit', function (evenement) {
        // On empêche l'envoi classique : c'est notre code qui s'en occupe.
        evenement.preventDefault();
        // On cache l'ancien message d'erreur.
        messageErreur.hidden = true;

        // On lit ce que la personne a écrit.
        var matricule = formulaire.elements['matricule'].value;
        var motDePasse = formulaire.elements['mot-de-passe'].value;

        // Si un des deux champs est vide, on le dit et on s'arrête.
        if (matricule.trim() === '' || motDePasse === '') {
            afficherErreur('Entrez votre matricule et votre mot de passe.');
            return;
        }

        // On désactive le bouton pendant la vérification (évite les doubles clics).
        bouton.disabled = true;

        // On demande à l'Api de vérifier (simulation aujourd'hui, vrai backend demain).
        Api.connecterAdmin(matricule, motDePasse).then(function (resultat) {
            // Si les informations sont correctes...
            if (resultat.ok) {
                // ... on ouvre la liste des demandes.
                window.location.href = 'demandes.php';
            } else {
                // Sinon on affiche une erreur (sans dire si c'est le matricule ou le mot de passe qui est faux).
                afficherErreur('Matricule ou mot de passe incorrect.');
                // On réactive le bouton pour réessayer.
                bouton.disabled = false;
            }
        }).catch(function () {
            // Problème inattendu (serveur indisponible, etc.).
            afficherErreur('Une erreur est survenue. Veuillez réessayer dans un instant.');
            // On réactive le bouton.
            bouton.disabled = false;
        });
    });
});
