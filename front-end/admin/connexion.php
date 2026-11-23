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
    <title>Connexion – Espace administrateur</title>
    <!-- Styles communs (couleurs, boutons, messages) -->
    <link rel="stylesheet" href="../shared/css/base.css">
    <!-- Styles propres à l'administration -->
    <link rel="stylesheet" href="css/admin.css">
</head>
<!-- La classe "page-connexion" applique le fond beige de la maquette -->
<body class="page-connexion">

<main class="connexion">

    <!-- ===== Partie gauche : le formulaire ===== -->
    <section class="connexion__formulaire">
        <!-- Titre vert -->
        <h1>Connexion</h1>
        <!-- Phrase d'explication -->
        <p class="connexion__intro">Accédez à l'espace administrateur.</p>

        <!-- Logo visible seulement sur téléphone (la partie verte de droite y est cachée) -->
        <div class="connexion__logo-mobile">
            <img src="../shared/images/logo-st.png" alt="Logo Sands Tech">
            <span>Sands tech</span>
        </div>

        <!-- Message de succès (affiché après la création d'un compte) -->
        <p class="alerte alerte--succes" id="message-succes" role="status" hidden>Compte créé. Vous pouvez maintenant vous connecter.</p>

        <!-- Message d'erreur (caché tant qu'il n'y a pas d'erreur) -->
        <p class="alerte alerte--erreur" id="message-erreur" role="alert" hidden></p>

        <!-- Formulaire de connexion ; "novalidate" laisse notre JavaScript faire les vérifications -->
        <form id="formulaire-connexion" novalidate>
            <!-- Champ Matricule -->
            <div class="champ-admin">
                <label for="matricule">Matricule</label>
                <input type="text" id="matricule" name="matricule" autocomplete="username" required>
            </div>
            <!-- Champ Mot de passe -->
            <div class="champ-admin">
                <label for="mot-de-passe">Mot de passe</label>
                <input type="password" id="mot-de-passe" name="mot-de-passe" autocomplete="current-password" required>
            </div>
            <!-- Bouton d'envoi -->
            <button class="bouton bouton--vert bouton--connexion" type="submit" id="bouton-connexion">Se connecter</button>
        </form>

        <!-- Liens : créer un compte, revenir au site public -->
        <p class="connexion__retour">Pas encore de compte ? <a href="inscription.php">Créer un compte</a></p>
        <p class="connexion__retour"><a href="../client/index.php">Retour au site</a></p>
    </section>

    <!-- ===== Partie droite : la forme verte, le nom et le logo (dessinés en SVG) ===== -->
    <!-- aria-hidden : décoratif, les lecteurs d'écran l'ignorent -->
    <div class="connexion__art" aria-hidden="true">
        <!-- Zone de dessin de 1920 x 1080 (comme la maquette) ; elle s'adapte à l'écran -->
        <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMaxYMid slice" xmlns="http://www.w3.org/2000/svg">
            <!-- La forme verte : M = point de départ, L = ligne droite, Q = courbe, Z = fermer la forme -->
            <path fill="#1a9216" d="M1331,0 L1920,0 L1920,1080 L868,1080 Q1070,995 1255,765 L1215,675 L1022,770 L1340,313 L1098,533 L868,548 Z"/>
            <!-- Nom de l'entreprise en vert très foncé -->
            <text x="1233" y="252" font-family="'Times New Roman', Times, serif" font-size="108" font-weight="bold" fill="#0e280d">Sands tech</text>
            <!-- Logo ST (image ronde) -->
            <image href="../shared/images/logo-st.png" x="1205" y="302" width="584" height="584"/>
        </svg>
    </div>
</main>

<!-- Simulation du backend (à remplacer plus tard par de vrais appels au serveur) -->
<script src="../shared/js/api.js"></script>
<!-- Comportement de la page de connexion -->
<script src="js/connexion.js" defer></script>
</body>
</html>
