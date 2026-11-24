<php>

<!DOCTYPE html>
<!-- Déclare un document HTML5 -->
<html lang="fr">
<head>
    <!-- Encodage des caractères : permet d'afficher les accents -->
    <meta charset="UTF-8">
    <!-- Adapte la page à la largeur des téléphones -->
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <!-- Empêche Google d'indexer l'espace administrateur -->
    <meta name="robots" content="noindex, nofollow">
    <!-- Titre affiché dans l'onglet du navigateur -->
    <title>Devis reçues – Espace administrateur</title>
    <!-- Styles communs (couleurs, boutons, messages) -->
    <link rel="stylesheet" href="../shared/css/base.css">
    <!-- Styles propres à l'administration -->
    <link rel="stylesheet" href="css/admin.css">
</head>
<!-- La classe "page-demandes" applique le fond beige de la maquette -->
<body class="page-demandes">

<!-- Cadre général : barre latérale à gauche, contenu à droite -->
<div class="admin">

    <!-- ===== Barre latérale verte ===== -->
    <aside class="menu-lateral">
        <!-- Nom de l'entreprise et rôle -->
        <div>
            <p class="menu-lateral__marque">TechMorsure</p>
            <p class="menu-lateral__role">Espace administrateur</p>
        </div>
        <!-- Navigation (une seule page pour le moment) -->
        <nav aria-label="Navigation de l'administration">
            <a class="menu-lateral__lien menu-lateral__lien--actif" href="demandes.php" aria-current="page">Devis reçues</a>
        </nav>
        <!-- Bouton de déconnexion, en bas de la barre -->
        <button class="menu-lateral__deconnexion" type="button" id="bouton-deconnexion">Se déconnecter</button>
    </aside>

    <!-- ===== Contenu principal ===== -->
    <main class="contenu">

        <!-- En-tête : titre et recherche -->
        <header class="contenu__entete">
            <h1>TechMorsure</h1>
            <!-- Champ de recherche (filtre la liste pendant qu'on tape) -->
            <input class="recherche" type="search" id="recherche" placeholder="Rechercher" aria-label="Rechercher une demande">
        </header>

        <!-- Trois compteurs ; le JavaScript écrit les nombres -->
        <section class="compteurs" aria-label="Résumé des demandes">
            <div class="compteur"><strong id="compteur-total">0</strong><span>demandes au total</span></div>
            <div class="compteur"><strong id="compteur-a-traiter">0</strong><span>à traiter</span></div>
            <div class="compteur"><strong id="compteur-traitees">0</strong><span>déjà traitées</span></div>
        </section>

        <!-- Tableau des demandes (carte blanche arrondie) -->
        <section class="liste">
            <div class="liste__defilement">
                <table>
                    <!-- Légende pour les lecteurs d'écran (invisible à l'écran) -->
                    <caption class="invisible">Liste des demandes de devis reçues</caption>
                    <thead>
                        <tr>
                            <!-- Case pour tout cocher / décocher -->
                            <th class="col-case"><input type="checkbox" id="tout-cocher" aria-label="Tout sélectionner"></th>
                            <th>Demandeur</th>
                            <th>Numéro</th>
                            <th>Date</th>
                            <th>Statut</th>
                        </tr>
                    </thead>
                    <!-- Les lignes sont créées par le JavaScript (demandes.js) -->
                    <tbody id="lignes"></tbody>
                </table>
            </div>
            <!-- Message affiché quand la liste est vide -->
            <p class="liste__vide" id="liste-vide" hidden>Aucune demande à afficher.</p>
        </section>

        <!-- Message d'information ou d'erreur (par ex. "2 demandes supprimées") -->
        <p class="notice" id="notice" role="status" hidden></p>

        <!-- Barre noire du bas : nombre de demandes sélectionnées et actions -->
        <div class="barre" role="region" aria-label="Actions sur la sélection">
            <span id="barre-info">0 demandes sélectionnées</span>
            <div class="barre__actions">
                <button class="barre__bouton barre__bouton--contour" type="button" id="barre-annuler">Annuler</button>
                <button class="barre__bouton barre__bouton--plein" type="button" id="barre-supprimer">Supprimer</button>
            </div>
        </div>
    </main>
</div>

<!-- Fenêtre de confirmation avant suppression ("dialog" : fenêtre native du navigateur) -->
<dialog class="dialogue" id="dialogue-suppression" aria-labelledby="dialogue-titre">
    <h2 id="dialogue-titre">Supprimer la sélection ?</h2>
    <p id="dialogue-texte"></p>
    <div class="dialogue__actions">
        <button class="bouton bouton--blanc dialogue__annuler" type="button" id="dialogue-annuler">Annuler</button>
        <button class="bouton bouton--vert" type="button" id="dialogue-confirmer">Supprimer</button>
    </div>
</dialog>

<!-- Simulation du backend (à remplacer plus tard par de vrais appels au serveur) -->
<script src="../shared/js/api.js"></script>
<!-- Comportement de la page des demandes -->
<script src="js/demandes.js" defer></script>
</body>
</html>

</php>
