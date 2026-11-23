/* =====================================================================
   demandes.js : comportement de la page "Devis reçues" (administration).
   Il utilise l'objet "Api" défini dans ../shared/js/api.js.
   ===================================================================== */

// Le code démarre quand toute la page HTML est chargée.
document.addEventListener('DOMContentLoaded', function () {

    // Page réservée : si personne n'est connecté, on renvoie vers la connexion.
    if (!Api.estConnecte()) {
        window.location.href = 'connexion.php';
        return;
    }

    /* ---------- Données de la page ---------- */

    // Toutes les demandes reçues de l'Api.
    var demandes = [];
    // Numéros des demandes cochées : { 3: true, 5: true }.
    var selection = {};
    // Numéros des demandes dont les détails sont ouverts.
    var ouvertes = {};
    // Texte tapé dans la recherche.
    var recherche = '';

    // Les textes affichés pour chaque statut.
    var LIBELLES = { nouvelle: 'Nouvelle', a_traiter: 'À traiter', traitee: 'Traitée' };

    /* ---------- Éléments de la page ---------- */

    var corps = document.getElementById('lignes');               // le corps du tableau
    var listeVide = document.getElementById('liste-vide');       // message "aucune demande"
    var toutCocher = document.getElementById('tout-cocher');     // case "tout sélectionner"
    var notice = document.getElementById('notice');              // message d'information
    var barreInfo = document.getElementById('barre-info');       // texte "N demandes sélectionnées"
    var dialogue = document.getElementById('dialogue-suppression'); // fenêtre de confirmation

    /* ---------- Petites fonctions utiles ---------- */

    // Crée un élément HTML avec une classe et un texte (le texte est inséré de façon sûre : pas de code injecté).
    function creer(balise, classe, texte) {
        var element = document.createElement(balise);   // crée la balise
        if (classe) { element.className = classe; }     // ajoute la classe si elle est donnée
        if (texte !== undefined) { element.textContent = texte; } // ajoute le texte (textContent est sans danger)
        return element;                                 // renvoie l'élément créé
    }

    // Transforme une date "2026-11-17" en "17/11/2026".
    function formaterDate(iso) {
        var morceaux = iso.split('-');                  // sépare année, mois, jour
        return morceaux[2] + '/' + morceaux[1] + '/' + morceaux[0];
    }

    // Choisit le singulier ou le pluriel selon le nombre : pluriel(2, 'demande', 'demandes') donne "2 demandes".
    function pluriel(nombre, singulier, plurielTexte) {
        return nombre + ' ' + (nombre === 1 ? singulier : plurielTexte);
    }

    // Affiche un message d'information (type "succes" ou rien pour un avertissement).
    function afficherNotice(texte, type) {
        notice.textContent = texte;                     // écrit le texte
        notice.className = 'notice' + (type === 'succes' ? ' notice--succes' : ''); // choisit la couleur
        notice.hidden = false;                          // rend le message visible
    }

    // Cache le message d'information.
    function cacherNotice() {
        notice.hidden = true;
    }

    // Renvoie les demandes qui correspondent à la recherche.
    function demandesVisibles() {
        var mot = recherche.trim().toLowerCase();       // texte cherché en minuscules
        return demandes.filter(function (d) {
            // On cherche dans le nom, le service et le numéro de téléphone.
            var texte = (d.nom + ' ' + d.service + ' ' + d.telephone).toLowerCase();
            return mot === '' || texte.indexOf(mot) !== -1;
        });
    }

    /* ---------- Affichage ---------- */

    // Met à jour les trois compteurs du haut.
    function afficherCompteurs() {
        // Nombre de demandes "nouvelle" ou "à traiter".
        var aTraiter = demandes.filter(function (d) { return d.statut !== 'traitee'; }).length;
        // Total, à traiter, traitées.
        document.getElementById('compteur-total').textContent = demandes.length;
        document.getElementById('compteur-a-traiter').textContent = aTraiter;
        document.getElementById('compteur-traitees').textContent = demandes.length - aTraiter;
    }

    // Met à jour la barre noire du bas.
    function afficherBarre() {
        var nombre = Object.keys(selection).length;     // nombre de demandes cochées
        barreInfo.textContent = nombre + (nombre === 1 ? ' demande sélectionnée' : ' demandes sélectionnées');
    }

    // Dessine le tableau.
    function afficherTableau() {
        corps.innerHTML = '';                           // on vide le tableau
        var liste = demandesVisibles();                 // demandes à montrer
        listeVide.hidden = liste.length > 0;            // message "aucune demande" si la liste est vide

        liste.forEach(function (d) {
            // ----- Ligne principale -----
            var ligne = creer('tr', 'ligne' + (selection[d.id] ? ' ligne--choisie' : ''));

            // Cellule 1 : case à cocher.
            var celluleCase = creer('td', 'col-case');
            var caseCoche = document.createElement('input');          // crée la case
            caseCoche.type = 'checkbox';                               // de type "case à cocher"
            caseCoche.checked = !!selection[d.id];                     // cochée si la demande est sélectionnée
            caseCoche.setAttribute('aria-label', 'Sélectionner la demande de ' + d.nom);
            caseCoche.addEventListener('click', function (e) { e.stopPropagation(); }); // un clic sur la case n'ouvre pas les détails
            caseCoche.addEventListener('change', function () {
                if (caseCoche.checked) { selection[d.id] = true; } else { delete selection[d.id]; } // met à jour la sélection
                cacherNotice();                                        // efface l'ancien message
                afficherTableau();                                     // redessine le tableau
            });
            celluleCase.appendChild(caseCoche);

            // Cellule 2 : nom et service.
            var celluleNom = creer('td');
            celluleNom.appendChild(creer('span', 'ligne__nom', d.nom));
            celluleNom.appendChild(creer('span', 'ligne__service', d.service));

            // Cellule 3 : numéro de téléphone.
            var celluleNumero = creer('td', 'ligne__texte', d.telephone);

            // Cellule 4 : date.
            var celluleDate = creer('td', 'ligne__texte', formaterDate(d.date));

            // Cellule 5 : liste déroulante du statut.
            var celluleStatut = creer('td');
            var choix = creer('select', 'statut statut--' + d.statut);  // la classe change la couleur de fond
            choix.setAttribute('aria-label', 'Statut de la demande de ' + d.nom);
            Object.keys(LIBELLES).forEach(function (valeur) {
                var option = creer('option', '', LIBELLES[valeur]);     // une option par statut
                option.value = valeur;                                  // valeur envoyée à l'Api
                option.selected = (valeur === d.statut);                // l'option actuelle est présélectionnée
                choix.appendChild(option);
            });
            choix.addEventListener('click', function (e) { e.stopPropagation(); }); // un clic sur la liste n'ouvre pas les détails
            choix.addEventListener('change', function () {
                // On demande à l'Api de changer le statut, puis on recharge les données.
                Api.changerStatut(d.id, choix.value).then(chargerDemandes);
            });
            celluleStatut.appendChild(choix);

            // On assemble la ligne.
            [celluleCase, celluleNom, celluleNumero, celluleDate, celluleStatut].forEach(function (c) {
                ligne.appendChild(c);
            });

            // Un clic sur la ligne ouvre ou ferme les détails.
            ligne.addEventListener('click', function () {
                if (ouvertes[d.id]) { delete ouvertes[d.id]; } else { ouvertes[d.id] = true; }
                afficherTableau();
            });
            corps.appendChild(ligne);

            // ----- Ligne de détails (e-mail et message), visible seulement si ouverte -----
            if (ouvertes[d.id]) {
                var detail = creer('tr', 'details');
                var celluleDetail = creer('td');
                celluleDetail.colSpan = 5;                                   // occupe les 5 colonnes
                var pEmail = creer('p');
                pEmail.appendChild(creer('strong', '', 'E-mail : '));        // étiquette en gras
                pEmail.appendChild(document.createTextNode(d.email));        // valeur (texte sûr)
                var pMessage = creer('p');
                pMessage.appendChild(creer('strong', '', 'Message : '));
                pMessage.appendChild(document.createTextNode(d.message));
                celluleDetail.appendChild(pEmail);
                celluleDetail.appendChild(pMessage);
                detail.appendChild(celluleDetail);
                corps.appendChild(detail);
            }
        });

        // La case "tout cocher" est cochée si toutes les lignes visibles le sont.
        toutCocher.checked = liste.length > 0 && liste.every(function (d) { return selection[d.id]; });
        afficherBarre();                                // met à jour la barre du bas
    }

    // Demande les demandes à l'Api puis met tout à jour.
    function chargerDemandes() {
        return Api.listerDemandes().then(function (liste) {
            demandes = liste;                           // on garde la liste reçue
            // On retire de la sélection les demandes qui n'existent plus.
            Object.keys(selection).forEach(function (id) {
                var existe = demandes.some(function (d) { return String(d.id) === id; });
                if (!existe) { delete selection[id]; }
            });
            afficherCompteurs();                        // met à jour les compteurs
            afficherTableau();                          // redessine le tableau
        });
    }

    /* ---------- Actions de l'utilisateur ---------- */

    // Recherche : on filtre pendant qu'on tape.
    document.getElementById('recherche').addEventListener('input', function (e) {
        recherche = e.target.value;                     // retient le texte tapé
        afficherTableau();                              // redessine le tableau filtré
    });

    // Case "tout cocher" : coche ou décoche toutes les lignes visibles.
    toutCocher.addEventListener('change', function () {
        demandesVisibles().forEach(function (d) {
            if (toutCocher.checked) { selection[d.id] = true; } else { delete selection[d.id]; }
        });
        cacherNotice();
        afficherTableau();
    });

    // Bouton "Annuler" : on décoche tout.
    document.getElementById('barre-annuler').addEventListener('click', function () {
        selection = {};
        cacherNotice();
        afficherTableau();
    });

    // Bouton "Supprimer" : vérifications puis confirmation.
    document.getElementById('barre-supprimer').addEventListener('click', function () {
        // Numéros cochés, en nombres.
        var ids = Object.keys(selection).map(Number);

        // Rien de coché : on prévient.
        if (ids.length === 0) {
            afficherNotice('Cochez au moins une demande à supprimer.');
            return;
        }

        // Si une demande cochée n'est pas "traitée", on refuse (règle du sujet).
        var nonTraitees = demandes.filter(function (d) { return selection[d.id] && d.statut !== 'traitee'; });
        if (nonTraitees.length > 0) {
            afficherNotice('Seules les demandes déjà traitées peuvent être supprimées. Décochez les demandes « Nouvelle » ou « À traiter », ou passez-les d\'abord en « Traitée ».');
            return;
        }

        // On écrit le texte de la fenêtre de confirmation.
        document.getElementById('dialogue-texte').textContent =
            pluriel(ids.length, 'demande traitée', 'demandes traitées') + ' ' + (ids.length === 1 ? 'sera supprimée' : 'seront supprimées') + ' définitivement.';

        // On ouvre la fenêtre (ou, sur un très vieux navigateur, une simple boîte de confirmation).
        if (typeof dialogue.showModal === 'function') {
            dialogue.showModal();
        } else if (window.confirm('Supprimer définitivement la sélection ?')) {
            supprimer(ids);
        }
    });

    // Fenêtre de confirmation : bouton "Annuler".
    document.getElementById('dialogue-annuler').addEventListener('click', function () {
        dialogue.close();
    });

    // Fenêtre de confirmation : bouton "Supprimer".
    document.getElementById('dialogue-confirmer').addEventListener('click', function () {
        dialogue.close();                               // on ferme la fenêtre
        supprimer(Object.keys(selection).map(Number)); // on supprime les demandes cochées
    });

    // Supprime les demandes données puis met la page à jour.
    function supprimer(ids) {
        Api.supprimerDemandes(ids).then(function (resultat) {
            selection = {};                             // plus rien n'est coché
            chargerDemandes().then(function () {
                afficherNotice(pluriel(resultat.supprimees, 'demande supprimée', 'demandes supprimées') + '.', 'succes');
            });
        });
    }

    // Bouton "Se déconnecter".
    document.getElementById('bouton-deconnexion').addEventListener('click', function () {
        Api.deconnecter();                              // oublie la connexion
        window.location.href = 'connexion.php';        // retour à la page de connexion
    });

    // Au démarrage : on charge les demandes.
    chargerDemandes();
});
