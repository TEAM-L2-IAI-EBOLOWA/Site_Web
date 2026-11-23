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
    <title>Inscription – Espace administrateur</title>
    <!-- Styles communs (couleurs, boutons, messages) -->
    <link rel="stylesheet" href="../shared/css/base.css">
    <!-- Styles propres à l'administration -->
    <link rel="stylesheet" href="css/admin.css">
</head>
<!-- La classe "page-connexion" applique le fond beige de la maquette -->
<body class="page-connexion">

<!-- "connexion--inverse" : même page que la connexion, mais la partie verte est à gauche et le formulaire à droite -->
<main class="connexion connexion--inverse">

    <!-- ===== Partie gauche : la forme verte, le nom et le logo (dessinés en SVG, en miroir de la connexion) ===== -->
    <!-- aria-hidden : décoratif, les lecteurs d'écran l'ignorent -->
    <div class="connexion__art" aria-hidden="true">
        <!-- Zone de dessin de 1920 x 1080 ; "xMinYMid" colle le dessin au bord gauche -->
        <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMinYMid slice" xmlns="http://www.w3.org/2000/svg">
            <!-- La forme verte : c'est celle de la connexion, avec chaque point retourné de gauche à droite (x devient 1920 - x) -->
            <path fill="#1a9216" d="M589,0 L0,0 L0,1080 L1052,1080 Q850,995 665,765 L705,675 L898,770 L580,313 L822,533 L1052,548 Z"/>
            <!-- Nom de l'entreprise en vert très foncé -->
            <text x="175" y="252" font-family="'Times New Roman', Times, serif" font-size="108" font-weight="bold" fill="#0e280d">Sands tech</text>
            <!-- Logo ST (image ronde) -->
            <image href="../shared/images/logo-st.png" x="131" y="302" width="584" height="584"/>
        </svg>
    </div>

    <!-- ===== Partie droite : le formulaire d'inscription ===== -->
    <section class="connexion__formulaire">
        <!-- Titre vert -->
        <h1>Inscription</h1>
        <!-- Phrase d'explication -->
        <p class="connexion__intro">Créez votre compte administrateur.</p>

        <!-- Logo visible seulement sur téléphone (la partie verte y est cachée) -->
        <div class="connexion__logo-mobile">
            <img src="../shared/images/logo-st.png" alt="Logo Sands Tech">
            <span>Sands tech</span>
        </div>

        <!-- Message d'erreur (caché tant qu'il n'y a pas d'erreur) -->
        <p class="alerte alerte--erreur" id="message-erreur" role="alert" hidden></p>

        <!-- Formulaire d'inscription ; "novalidate" laisse notre JavaScript faire les vérifications -->
        <form id="formulaire-inscription" novalidate>
            <!-- Première ligne : nom et matricule côte à côte -->
            <div class="champ-admin__ligne">
                <div class="champ-admin">
                    <label for="nom">Nom complet</label>
                    <input type="text" id="nom" name="nom" maxlength="100" autocomplete="name" required>
                </div>
                <div class="champ-admin">
                    <label for="matricule">Matricule</label>
                    <input type="text" id="matricule" name="matricule" maxlength="20" autocomplete="username" required>
                </div>
            </div>
            <!-- Deuxième ligne : mot de passe et confirmation côte à côte -->
            <div class="champ-admin__ligne">
                <div class="champ-admin">
                    <label for="mot-de-passe">Mot de passe</label>
                    <input type="password" id="mot-de-passe" name="mot-de-passe" autocomplete="new-password" required>
                </div>
                <div class="champ-admin">
                    <label for="confirmation">Confirmer</label>
                    <input type="password" id="confirmation" name="confirmation" autocomplete="new-password" required>
                </div>
            </div>
            <!-- Code d'invitation : évite que n'importe qui devienne administrateur -->
            <div class="champ-admin">
                <label for="code">Code d'invitation</label>
                <input type="text" id="code" name="code" autocomplete="off" required>
            </div>
            <!-- Bouton d'envoi -->
            <button class="bouton bouton--vert bouton--connexion" type="submit" id="bouton-inscription">Créer mon compte</button>
        </form>

        <!-- Liens : retour à la connexion, retour au site -->
        <p class="connexion__retour">Déjà un compte ? <a href="connexion.php">Se connecter</a></p>
        <p class="connexion__retour"><a href="../client/index.php">Retour au site</a></p>
    </section>
</main>

<!-- Simulation du backend (à remplacer plus tard par de vrais appels au serveur) -->
<script src="../shared/js/api.js"></script>
<!-- Comportement de la page d'inscription -->
<script src="js/inscription.js" defer></script>
</body>
</html>
