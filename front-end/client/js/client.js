/* =====================================================================
   client.js : le comportement du site client (ce qui bouge ou réagit).
   Il utilise l'objet "Api" défini dans ../shared/js/api.js.
   ===================================================================== */

// "DOMContentLoaded" : le code démarre quand toute la page HTML est chargée.
document.addEventListener('DOMContentLoaded', function () {

    /* ---------- 1. Carrousel de l'accueil ---------- */

    // On cherche le carrousel dans la page.
    var carrousel = document.querySelector('.carrousel');
    // On récupère toutes les diapositives (une liste).
    var diapos = carrousel.querySelectorAll('.diapo');
    // On récupère tous les petits points.
    var points = carrousel.querySelectorAll('.point');
    // Numéro de la diapositive affichée (0 = la première).
    var courante = 0;
    // Variable qui contiendra le minuteur du défilement automatique.
    var minuteur = null;

    // Fonction qui affiche la diapositive numéro "numero".
    function afficherDiapo(numero) {
        // On calcule le numéro réel : si on dépasse la fin, on revient au début (et inversement).
        courante = (numero + diapos.length) % diapos.length;
        // On parcourt toutes les diapositives...
        diapos.forEach(function (diapo, i) {
            // ... et on n'active que celle qui porte le bon numéro.
            diapo.classList.toggle('diapo--active', i === courante);
        });
        // On fait pareil pour les points.
        points.forEach(function (point, i) {
            // Le point de la diapositive affichée devient clair.
            point.classList.toggle('point--actif', i === courante);
        });
    }

    // Fonction qui lance le défilement automatique toutes les 5 secondes.
    function demarrerAuto() {
        // On arrête un éventuel ancien minuteur pour ne pas en avoir deux.
        clearInterval(minuteur);
        // setInterval répète une action à intervalle régulier (5000 millisecondes).
        minuteur = setInterval(function () {
            // Diapositive suivante.
            afficherDiapo(courante + 1);
        }, 5000);
    }

    // Clic sur la flèche gauche : diapositive précédente.
    carrousel.querySelector('.carrousel__fleche--gauche').addEventListener('click', function () {
        afficherDiapo(courante - 1);   // recule d'une diapositive
        demarrerAuto();                // relance le minuteur
    });

    // Clic sur la flèche droite : diapositive suivante.
    carrousel.querySelector('.carrousel__fleche--droite').addEventListener('click', function () {
        afficherDiapo(courante + 1);   // avance d'une diapositive
        demarrerAuto();                // relance le minuteur
    });

    // Clic sur un point : on va directement à la diapositive correspondante.
    points.forEach(function (point, i) {
        point.addEventListener('click', function () {
            afficherDiapo(i);          // affiche la diapositive numéro i
            demarrerAuto();            // relance le minuteur
        });
    });

    // Quand la souris est sur le carrousel, on met le défilement en pause.
    carrousel.addEventListener('mouseenter', function () {
        clearInterval(minuteur);       // stoppe le minuteur
    });

    // Quand la souris repart, on relance le défilement.
    carrousel.addEventListener('mouseleave', demarrerAuto);

    // On démarre le défilement automatique dès l'arrivée sur la page
    // (sauf si la personne a demandé moins d'animations dans son système).
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        demarrerAuto();
    }

    /* ---------- 2. Menu « burger » sur téléphone ---------- */

    // Le bouton burger (les 3 traits).
    var burger = document.querySelector('.menu__burger');
    // La liste des liens du menu.
    var liensMenu = document.querySelector('.menu__liens');

    // Un clic sur le burger ouvre ou ferme la liste.
    burger.addEventListener('click', function () {
        // toggle ajoute la classe "ouvert" si elle est absente, la retire sinon ; il renvoie true si elle est ajoutée.
        var ouvert = liensMenu.classList.toggle('ouvert');
        // On informe les lecteurs d'écran de l'état du menu.
        burger.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
    });

    // Quand on clique sur un lien du menu, on referme la liste.
    liensMenu.querySelectorAll('a').forEach(function (lien) {
        lien.addEventListener('click', function () {
            liensMenu.classList.remove('ouvert');           // referme la liste
            burger.setAttribute('aria-expanded', 'false');   // met à jour l'état pour les lecteurs d'écran
        });
    });

    /* ---------- 3. Lien actif du menu pendant le défilement ---------- */

    // Tous les liens du menu qui pointent vers une section (ancres).
    var liensAncres = document.querySelectorAll('.menu__liens a[href^="#"]');

    // On vérifie que le navigateur sait observer les éléments.
    if ('IntersectionObserver' in window) {
        // L'observateur est prévenu quand une section entre dans la zone centrale de l'écran.
        var observateur = new IntersectionObserver(function (entrees) {
            // Pour chaque section dont l'état a changé...
            entrees.forEach(function (entree) {
                // ... si elle est visible dans la zone observée...
                if (entree.isIntersecting) {
                    // ... on retire la classe "actif" de tous les liens...
                    liensAncres.forEach(function (lien) {
                        lien.classList.remove('actif');
                    });
                    // ... puis on l'ajoute au lien qui correspond à cette section (href="#id").
                    var lienActif = document.querySelector('.menu__liens a[href="#' + entree.target.id + '"]');
                    // Si ce lien existe, on le met en évidence.
                    if (lienActif) {
                        lienActif.classList.add('actif');
                    }
                }
            });
        }, {
            // La zone observée est une bande au milieu de l'écran (35 % du haut et 55 % du bas ignorés).
            rootMargin: '-35% 0px -55% 0px'
        });

        // On observe chaque section vers laquelle un lien du menu pointe.
        liensAncres.forEach(function (lien) {
            // On retrouve la section grâce à l'identifiant contenu dans le lien.
            var section = document.querySelector(lien.getAttribute('href'));
            // Si la section existe, on commence à l'observer.
            if (section) {
                observateur.observe(section);
            }
        });
    }

    /* ---------- 4. Formulaire de devis : vérification puis envoi ---------- */

    // Le formulaire de devis.
    var formulaire = document.getElementById('formulaire-devis');
    // Le paragraphe où l'on affiche le message de succès ou d'erreur.
    var messageForm = document.getElementById('message-formulaire');

    // Fonction qui affiche (ou efface) le message d'erreur sous un champ.
    function afficherErreur(champ, texte) {
        // Le bloc .champ qui entoure le champ.
        var bloc = champ.closest('.champ');
        // Le petit texte d'erreur situé dans ce bloc.
        var zone = bloc.querySelector('.champ__erreur');
        // On écrit le texte d'erreur (ou rien si tout va bien).
        zone.textContent = texte;
        // On ajoute la classe rouge s'il y a une erreur, on la retire sinon.
        bloc.classList.toggle('champ--erreur', texte !== '');
    }

    // Fonction qui affiche le message général au-dessus du formulaire.
    function afficherMessage(type, texte) {
        // On écrit le texte.
        messageForm.textContent = texte;
        // On règle la couleur : "alerte--succes" (vert) ou "alerte--erreur" (rouge).
        messageForm.className = 'alerte alerte--' + type;
        // On rend le message visible.
        messageForm.hidden = false;
    }

    // On surveille l'envoi du formulaire.
    formulaire.addEventListener('submit', function (evenement) {
        // On empêche l'envoi classique : c'est notre code qui s'en occupe.
        evenement.preventDefault();

        // On récupère les champs.
        var nom = formulaire.elements['nom'];
        var telephone = formulaire.elements['telephone'];
        var email = formulaire.elements['email'];
        var service = formulaire.elements['service'];
        var message = formulaire.elements['message'];
        // Variable qui retient s'il y a au moins une erreur.
        var valide = true;

        // Nom : au moins 2 caractères.
        if (nom.value.trim().length < 2) {
            afficherErreur(nom, 'Indiquez votre nom complet.');
            valide = false;
        } else {
            afficherErreur(nom, '');
        }

        // Téléphone : chiffres, +, espaces, points, tirets, parenthèses (8 à 20 signes).
        if (!/^[0-9 +().-]{8,20}$/.test(telephone.value.trim())) {
            afficherErreur(telephone, 'Indiquez un numéro valide (ex. +237 6XX XXX XXX).');
            valide = false;
        } else {
            afficherErreur(telephone, '');
        }

        // E-mail : forme simple "texte@texte.texte".
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
            afficherErreur(email, 'Indiquez une adresse e-mail valide.');
            valide = false;
        } else {
            afficherErreur(email, '');
        }

        // Message : au moins 10 caractères.
        if (message.value.trim().length < 10) {
            afficherErreur(message, 'Décrivez votre besoin en quelques mots (10 caractères minimum).');
            valide = false;
        } else {
            afficherErreur(message, '');
        }

        // S'il y a une erreur, on s'arrête ici : rien n'est envoyé.
        if (!valide) {
            afficherMessage('erreur', 'Merci de corriger les champs indiqués en rouge.');
            return;
        }

        // Tout est correct : on envoie la demande (ici vers la simulation, plus tard vers le vrai backend).
        Api.envoyerDemande({
            nom: nom.value.trim(),
            telephone: telephone.value.trim(),
            email: email.value.trim(),
            service: service.value,
            message: message.value.trim()
        }).then(function () {
            // Succès : on vide le formulaire et on confirme au visiteur.
            formulaire.reset();
            afficherMessage('succes', 'Merci ! Votre demande a bien été envoyée. Nous vous répondons sous 48 heures ouvrées.');
        }).catch(function () {
            // Problème inattendu (serveur indisponible, etc.).
            afficherMessage('erreur', 'Une erreur est survenue. Veuillez réessayer dans un instant.');
        });
    });
});
