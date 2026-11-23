/* =====================================================================
   inscription.js : comportement de la page de création de compte administrateur.
   Il utilise l'objet "Api" défini dans ../shared/js/api.js.
   ===================================================================== */

// Le code démarre quand toute la page HTML est chargée.
document.addEventListener('DOMContentLoaded', function () {

    // Le formulaire d'inscription.
    var formulaire = document.getElementById('formulaire-inscription');
    // Le paragraphe où l'on affiche les erreurs.
    var messageErreur = document.getElementById('message-erreur');
    // Le bouton "Créer mon compte".
    var bouton = document.getElementById('bouton-inscription');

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
        var nom = formulaire.elements['nom'].value;
        var matricule = formulaire.elements['matricule'].value;
        var motDePasse = formulaire.elements['mot-de-passe'].value;
        var confirmation = formulaire.elements['confirmation'].value;
        var code = formulaire.elements['code'].value;

        // Nom : au moins 2 caractères.
        if (nom.trim().length < 2) {
            afficherErreur('Indiquez votre nom complet.');
            return;
        }
        // Matricule : 3 à 20 signes (lettres, chiffres, tiret ou souligné).
        if (!/^[A-Za-z0-9_-]{3,20}$/.test(matricule.trim())) {
            afficherErreur('Le matricule doit faire 3 à 20 signes (lettres, chiffres, - ou _).');
            return;
        }
        // Mot de passe : au moins 8 caractères.
        if (motDePasse.length < 8) {
            afficherErreur('Le mot de passe doit faire au moins 8 caractères.');
            return;
        }
        // Les deux mots de passe doivent être identiques.
        if (motDePasse !== confirmation) {
            afficherErreur('Les deux mots de passe ne sont pas identiques.');
            return;
        }
        // Le code d'invitation ne doit pas être vide.
        if (code.trim() === '') {
            afficherErreur('Entrez le code d\'invitation donné par le Tech Lead.');
            return;
        }

        // On désactive le bouton pendant l'envoi (évite les doubles clics).
        bouton.disabled = true;

        // On demande à l'Api de créer le compte (simulation aujourd'hui, vrai backend demain).
        Api.creerCompteAdmin({ nom: nom, matricule: matricule, motDePasse: motDePasse, code: code }).then(function (resultat) {
            // Si le compte est créé...
            if (resultat.ok) {
                // ... on va sur la page de connexion, qui affichera un message de succès.
                window.location.href = 'connexion.php?inscrit=1';
                return;
            }
            // Sinon on explique pourquoi.
            if (resultat.erreur === 'code') {
                afficherErreur('Code d\'invitation incorrect.');
            } else if (resultat.erreur === 'matricule') {
                afficherErreur('Ce matricule est déjà utilisé.');
            } else {
                afficherErreur('Impossible de créer le compte.');
            }
            // On réactive le bouton pour réessayer.
            bouton.disabled = false;
        }).catch(function () {
            // Problème inattendu (serveur indisponible, etc.).
            afficherErreur('Une erreur est survenue. Veuillez réessayer dans un instant.');
            // On réactive le bouton.
            bouton.disabled = false;
        });
    });
});
