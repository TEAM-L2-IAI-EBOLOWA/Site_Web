/* =====================================================================
   api.js : la "porte d'entrée" vers les données.

   POUR LE MOMENT il n'y a pas encore de backend ni de base de données :
   ce fichier SIMULE le backend en gardant les données dans le navigateur
   (localStorage). Le côté client et le côté administrateur utilisent le
   même stockage : ils sont donc "reliés" comme ils le seront avec la vraie
   base de données.

   PLUS TARD : on remplacera le contenu de chaque fonction par un appel
   fetch() vers le backend (dossier /backend). Les pages (client et admin)
   n'auront PAS besoin d'être modifiées, car elles n'utilisent que les noms
   de fonctions de cet objet "Api".
   ===================================================================== */

// On range tout dans un objet "Api" pour ne pas polluer le reste du code.
// La fonction est appelée immédiatement ( ... )() et renvoie l'objet public.
var Api = (function () {

    // Nom sous lequel les demandes sont gardées dans le navigateur.
    var CLE_DEMANDES = 'sv_demandes';
    // Nom sous lequel on retient qu'un administrateur est connecté.
    var CLE_SESSION = 'sv_admin_connecte';

    // Nom sous lequel les comptes administrateurs créés sont gardés dans le navigateur.
    var CLE_ADMINS = 'sv_admins';
    // Code d'invitation à connaître pour créer un compte (SIMULATION : le backend le vérifiera plus tard).
    var CODE_INVITATION_DEMO = 'SANDS-2026';

    // Compte de démonstration (SIMULATION : disparaîtra avec le vrai backend).
    var MATRICULE_DEMO = 'ADMIN001';
    // Mot de passe de démonstration.
    var MOT_DE_PASSE_DEMO = 'admin123';

    // Demandes d'exemple (reprises de la maquette) affichées au premier lancement.
    var DEMANDES_EXEMPLE = [
        { id: 1, nom: 'Sophie Laurent', telephone: '+237 64832772', email: 'sophie.laurent@mail.com', service: 'Création de site web', message: 'Bonjour, je souhaite un site vitrine pour mon restaurant à Yaoundé.', date: '2026-11-17', statut: 'nouvelle' },
        { id: 2, nom: 'Mayega M', telephone: '+237 68755654', email: 'mayega@mail.com', service: 'Maintenance et assistance', message: 'Mon site est lent et doit être mis à jour.', date: '2026-11-16', statut: 'traitee' },
        { id: 3, nom: 'Aicha Banna', telephone: '+237 64466562', email: 'aicha.banna@mail.com', service: 'Formation', message: 'Je cherche une formation pour mon équipe de 5 personnes.', date: '2026-11-14', statut: 'traitee' },
        { id: 4, nom: 'Paul Martin', telephone: '+237 64245656', email: 'paul.martin@mail.com', service: 'Création de site web', message: 'Besoin d\'un site pour présenter mon entreprise.', date: '2026-11-12', statut: 'a_traiter' },
        { id: 5, nom: 'Louko Anki', telephone: '+237 61236556', email: 'louko.anki@mail.com', service: 'Conseil', message: 'Quels outils choisir pour gérer mon stock ?', date: '2026-11-09', statut: 'a_traiter' }
    ];

    // Les 3 statuts possibles d'une demande.
    var STATUTS = ['nouvelle', 'a_traiter', 'traitee'];

    // Lit la liste des demandes dans le navigateur.
    function lire() {
        // On récupère le texte enregistré (ou null s'il n'y en a pas encore).
        var texte = localStorage.getItem(CLE_DEMANDES);
        // Premier lancement : on enregistre les demandes d'exemple.
        if (texte === null) {
            ecrire(DEMANDES_EXEMPLE);
            return DEMANDES_EXEMPLE.slice();
        }
        // JSON.parse transforme le texte enregistré en tableau JavaScript.
        return JSON.parse(texte);
    }

    // Enregistre la liste des demandes dans le navigateur.
    function ecrire(demandes) {
        // JSON.stringify transforme le tableau en texte, seul format que localStorage accepte.
        localStorage.setItem(CLE_DEMANDES, JSON.stringify(demandes));
    }

    // Lit la liste des comptes administrateurs créés (tableau vide s'il n'y en a pas encore).
    function lireAdmins() {
        // On récupère le texte enregistré (ou null).
        var texte = localStorage.getItem(CLE_ADMINS);
        // JSON.parse transforme le texte en tableau ; sinon on renvoie un tableau vide.
        return texte === null ? [] : JSON.parse(texte);
    }

    // Petite pause pour imiter le temps de réponse d'un vrai serveur (et tester les messages d'attente).
    function reponse(valeur) {
        // Une "Promise" est une valeur qui arrive plus tard : c'est ce que renvoie fetch() avec un vrai serveur.
        return new Promise(function (resoudre) {
            // Après 250 ms, on "résout" la promesse avec la valeur.
            setTimeout(function () { resoudre(valeur); }, 250);
        });
    }

    // ---------- Les fonctions publiques ----------
    return {

        // CÔTÉ CLIENT : enregistre une nouvelle demande de devis.
        // donnees = { nom, telephone, email, service, message }
        envoyerDemande: function (donnees) {
            // On lit les demandes existantes.
            var demandes = lire();
            // On calcule le prochain numéro : plus grand numéro + 1 (la vraie base le fera toute seule).
            var prochainId = demandes.reduce(function (max, d) { return Math.max(max, d.id); }, 0) + 1;
            // On ajoute la nouvelle demande en tête de liste.
            demandes.unshift({
                id: prochainId,                                  // numéro unique
                nom: donnees.nom,                                // nom du visiteur
                telephone: donnees.telephone,                    // téléphone (WhatsApp)
                email: donnees.email,                            // e-mail
                service: donnees.service,                        // service choisi
                message: donnees.message,                        // message
                date: new Date().toISOString().slice(0, 10),    // date du jour au format AAAA-MM-JJ
                statut: 'nouvelle'                               // toute nouvelle demande est "nouvelle"
            });
            // On enregistre la liste mise à jour.
            ecrire(demandes);
            // On répond que tout s'est bien passé.
            return reponse({ ok: true });
        },

        // CÔTÉ ADMIN : création d'un compte administrateur.
        // donnees = { nom, matricule, motDePasse, code }
        // SIMULATION : le vrai backend stockera un mot de passe HACHÉ, jamais en clair.
        creerCompteAdmin: function (donnees) {
            // On nettoie le matricule : majuscules, sans espaces autour.
            var matricule = donnees.matricule.trim().toUpperCase();
            // Mauvais code d'invitation : on refuse.
            if (donnees.code.trim() !== CODE_INVITATION_DEMO) {
                return reponse({ ok: false, erreur: 'code' });
            }
            // On lit les comptes déjà créés.
            var admins = lireAdmins();
            // Matricule déjà pris (compte de démonstration inclus) : on refuse.
            var dejaPris = matricule === MATRICULE_DEMO || admins.some(function (a) { return a.matricule === matricule; });
            if (dejaPris) {
                return reponse({ ok: false, erreur: 'matricule' });
            }
            // On ajoute le nouveau compte et on enregistre.
            admins.push({ nom: donnees.nom.trim(), matricule: matricule, motDePasse: donnees.motDePasse });
            localStorage.setItem(CLE_ADMINS, JSON.stringify(admins));
            return reponse({ ok: true });
        },

        // CÔTÉ ADMIN : connexion avec matricule et mot de passe.
        connecterAdmin: function (matricule, motDePasse) {
            // On met le matricule en majuscules, sans espaces autour.
            var saisi = matricule.trim().toUpperCase();
            // Compte de démonstration ?
            var ok = saisi === MATRICULE_DEMO && motDePasse === MOT_DE_PASSE_DEMO;
            // Sinon, on cherche parmi les comptes créés avec la page d'inscription.
            if (!ok) {
                ok = lireAdmins().some(function (a) { return a.matricule === saisi && a.motDePasse === motDePasse; });
            }
            // Si c'est bon, on retient la connexion pour la durée de l'onglet (sessionStorage).
            if (ok) { sessionStorage.setItem(CLE_SESSION, '1'); }
            // On renvoie le résultat.
            return reponse({ ok: ok });
        },

        // CÔTÉ ADMIN : dit si quelqu'un est connecté (réponse immédiate, sans attente).
        estConnecte: function () {
            return sessionStorage.getItem(CLE_SESSION) === '1';
        },

        // CÔTÉ ADMIN : déconnexion.
        deconnecter: function () {
            sessionStorage.removeItem(CLE_SESSION);
        },

        // CÔTÉ ADMIN : renvoie toutes les demandes, les plus récentes en premier.
        listerDemandes: function () {
            // On copie la liste et on la trie par date décroissante (puis par numéro).
            var demandes = lire().sort(function (a, b) {
                return b.date.localeCompare(a.date) || b.id - a.id;
            });
            return reponse(demandes);
        },

        // CÔTÉ ADMIN : change le statut d'une demande ("nouvelle", "a_traiter" ou "traitee").
        changerStatut: function (id, statut) {
            // Statut inconnu : on refuse.
            if (STATUTS.indexOf(statut) === -1) { return reponse({ ok: false }); }
            // On parcourt les demandes et on modifie celle qui porte ce numéro.
            var demandes = lire().map(function (d) {
                if (d.id === id) { d.statut = statut; }
                return d;
            });
            // On enregistre.
            ecrire(demandes);
            return reponse({ ok: true });
        },

        // CÔTÉ ADMIN : supprime des demandes, mais SEULEMENT celles déjà traitées.
        // Renvoie { supprimees: nombre supprimé }.
        supprimerDemandes: function (ids) {
            // On lit les demandes.
            var demandes = lire();
            // On garde toutes celles qui ne sont PAS (cochées ET traitées).
            var restantes = demandes.filter(function (d) {
                return !(ids.indexOf(d.id) !== -1 && d.statut === 'traitee');
            });
            // Le nombre supprimé = avant - après.
            var supprimees = demandes.length - restantes.length;
            // On enregistre la nouvelle liste.
            ecrire(restantes);
            return reponse({ supprimees: supprimees });
        }
    };
})();
