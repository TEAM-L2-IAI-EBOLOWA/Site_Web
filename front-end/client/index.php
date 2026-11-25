<php>

<!DOCTYPE html>
<!-- Déclare un document HTML5 -->
<html lang="fr">
<!-- La page est en français (utile pour les lecteurs d'écran et Google) -->
<head>
    <!-- Encodage des caractères : permet d'afficher les accents -->
    <meta charset="UTF-8">


    <!-- Adapte la page à la largeur des téléphones -->
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <!-- Favicon PNG ou SVG -->
  <link rel="icon" type="image/png" sizes="32x32" href="/front-end/shared/images/logo-st.png" />
  <!--<link rel="icon" type="image/svg+xml" href="/favicon.svg" />-->

    <!-- Titre affiché dans l'onglet du navigateur -->
    <title> Sands Tech – Services numériques et informatiques</title>

    <!-- Description montrée par Google sous le titre -->
    <meta name="description" content="Création de sites web, maintenance, conseil et installation de systèmes d'exploitation.">

    <!-- Styles communs (couleurs, boutons, messages) -->
    <link rel="stylesheet" href="../shared/css/base.css">

    <!-- Styles propres au site client -->
    <link rel="stylesheet" href="css/client.css">
    <link rel="stylesheet" href="css/style.cs">
</head>
<body>

<!-- ================= MENU (en haut, toujours visible) ================= -->
<header class="entete">
    <!-- Barre de navigation en forme de pilule blanche -->
    <nav class="menu" aria-label="Navigation principale">
        <!-- Nom de l'entreprise : clic = retour en haut -->
        <div class="fusion"> <img src="../shared/images/logo-st.png" alt="Logo" width="30" heigth="30">
        <a class="menu__logo" href="#accueil">Sands Tech</a></div>
        <!-- Bouton "burger" (3 traits) visible seulement sur téléphone -->
        <button class="menu__burger" type="button" aria-expanded="false" aria-controls="liens-menu" aria-label="Ouvrir le menu">
            <span></span><span></span><span></span>
        </button>
        <!-- Liste des liens du menu : chaque lien mène à une section grâce à l'ancre (#) -->
        <ul class="menu__liens" id="liens-menu">
            <li><a href="#accueil" class="actif">Accueil</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#equipe">Equipe</a></li>
            <li><a href="#devis">Devis</a></li>
            <li><a href="#partenaires">partenaires</a></li>
        </ul>
    </nav>
</header>

<main>

<!-- ================= ACCUEIL : CARROUSEL ================= -->
<!-- id="accueil" : c'est la cible du lien "#accueil" du menu -->
<section class="hero" id="accueil">
    <!-- Conteneur du carrousel (le JavaScript le fait défiler) -->
    <div class="carrousel" aria-roledescription="carrousel">

        <!-- Diapositive 1 (la classe "diapo--active" la rend visible) -->
        <article class="diapo diapo--active">
            <div class="diapo__contenu">


               

                <!-- Grand titre -->
                <p class="diapo__titre">Vos besoins numériques entre de bonnes mains
                    
                </p>
                <!-- Petit texte -->
                <p class="diapo__texte">Nous vous accompagnons dans vos projets en mettant vos différentes idées sur pied.</p>
                <!-- Les deux boutons -->
                <div class="diapo__boutons">
                    <a class="bouton bouton--vert" href="#devis">Demander un Devis</a>
                    <a class="bouton bouton--blanc" href="#services">Découvrir les services</a>
                </div>
            </div>
        </article>

        <!-- Diapositive 2 (texte d'exemple à adapter) -->
        <article class="diapo">
            <div class="diapo__contenu">
                <p class="diapo__titre">Des sites web clairs, rapides et faciles à utiliser</p>
                <p class="diapo__texte">Nous créons des sites pensés pour transformer vos visiteurs en clients.</p>
                <div class="diapo__boutons">
                    <a class="bouton bouton--vert" href="#devis">Demander un Devis</a>
                    <a class="bouton bouton--blanc" href="#services">Découvrir les services</a>
                </div>
            </div>
        </article>

        <!-- Diapositive 3 (texte d'exemple à adapter) -->
        <article class="diapo">
            <div class="diapo__contenu">
                <p class="diapo__titre">Une assistance à distance, quand vous en avez besoin</p>
                <p class="diapo__texte">Mises à jour, sauvegardes et dépannage sans que vous ayez à vous déplacer.</p>
                <div class="diapo__boutons">
                    <a class="bouton bouton--vert" href="#devis">Demander un Devis</a>
                    <a class="bouton bouton--blanc" href="#services">Découvrir les services</a>
                </div>
            </div>
        </article>

        <!-- Flèche gauche -->
        <button class="carrousel__fleche carrousel__fleche--gauche" type="button" aria-label="Diapositive précédente">&#10094;</button>
        <!-- Flèche droite -->
        <button class="carrousel__fleche carrousel__fleche--droite" type="button" aria-label="Diapositive suivante">&#10095;</button>

        <!-- Les petits points en bas : un par diapositive -->
        <div class="carrousel__points">
            <button class="point point--actif" type="button" aria-label="Aller à la diapositive 1"></button>
            <button class="point" type="button" aria-label="Aller à la diapositive 2"></button>
            <button class="point" type="button" aria-label="Aller à la diapositive 3"></button>
        </div>
    </div>
</section>

<!-- ================= SERVICES ================= -->
<section class="section services" id="services">
    <!-- Titre de la section -->
    <h2 class="section__titre">Ce que nous faisons pour vous</h2>

    <!-- Service 1 : carte verte à gauche, image à droite -->
    <article class="service">
        <div class="service__carte service__carte--vert">
            <h3>Création de sites web</h3>
            <p>Un site clair, rapide et facile à mettre à jour, pensé pour transformer les visiteurs en clients.</p>
            <!-- Étiquettes en forme de pilules -->
            <ul class="etiquettes">
                <li>Adapté à toutes les plateformes</li>
                <li>Rapide</li>
                <li>Facile à utiliser ….</li>
            </ul>
        </div>
        <div class="service__media">
            <img src="../shared/images/service-site-web.jpg" alt="Illustration : création de sites web" loading="lazy">
        </div>
    </article>

    <!-- Service 2 : image à gauche ("service--inverse"), carte blanche à droite -->
    <article class="service service--inverse">
        <div class="service__carte service__carte--blanc">
            <h3>Maintenance et Assistance</h3>
            <p>Mises à jour, Sauvegardes et Dépannage à distance.</p>
        </div>
        <div class="service__media">
            <img src="../shared/images/service-maintenance.jpg" alt="Illustration : maintenance et assistance" loading="lazy">
        </div>
    </article>

    <!-- Service 3 : carte verte à gauche, image à droite -->
    <article class="service">
        <div class="service__carte service__carte--vert">
            <h3>Conseil et formation</h3>
            <p>Bien choisir vos outils et former vos équipes.</p>
        </div>
        <div class="service__media">
            <img src="../shared/images/service-conseil.jpg" alt="Illustration : conseil et formation" loading="lazy">
        </div>
    </article>

    <!-- Service 4 : trois bannières empilées ("service__media--pile") et carte blanche à droite -->
    <article class="service service--inverse">
        <div class="service__carte service__carte_os service__carte--blanc">
            <h3>INSTALLATION DES SYSTEMES D'EXPLOITATION</h3>
            <p>Nous installons vos différents systèmes d'exploitation.</p>
        </div>
        <div class="service__media service__media--pile">
            <img src="../shared/images/os-windows.png" alt="Windows 11, 10, 8 et 7" loading="lazy">
            <img src="../shared/images/os-ubuntu.png" alt="Ubuntu" loading="lazy">
            <img src="../shared/images/os-linux.png" alt="Linux" loading="lazy">
        </div>
    </article>
</section>

<!-- ================= BANDEAU DEVIS ================= -->
<section class="bandeau">
    <!-- Boîte vert clair avec le texte à gauche et le bouton à droite -->
    <div class="bandeau__boite">
        <div>
            <h2>Un devis sous 48 heures</h2>
            <p>Gratuit et sans engagement</p>
        </div>
        <a class="bouton bouton--vert" href="#devis">Demander un Devis</a>
    </div>
</section>

<!-- ================= ÉQUIPE ================= -->
<section class="section equipe" id="equipe">
    <h2 class="section__titre">Les personnes derrière vos projets</h2>
    <!-- Premier texte de présentation -->
    <p class="equipe__texte">Une équipe d'ingénieurs et de développeurs passionnés par la technologie au service de vos projets.</p>
    <!-- Deuxième texte de présentation -->
    <p class="equipe__texte">Notre équipe réunit des profils complémentaires — développeurs, architectes logiciels, administrateurs systèmes et spécialistes de la sécurité — animés par la rigueur technique et le goût du défi. Nous concevons des applications fiables, évolutives et performantes, pensées pour répondre aux besoins concrets des utilisateurs comme aux exigences métier.</p>

    <!-- Grille des 8 membres (4 colonnes sur grand écran). Une carte = photo + nom + poste. -->
    <div class="equipe__grille">
        <article class="membre">
            <img src="../shared/images/equipe-1.jpg" alt="Photo de MBOUALE Ntede" loading="lazy">
            <h3>Mme MBOUALE Jessica</h3>
            <p>Directrice et cheffe de projet</p>
        </article>
        <article class="membre">
            <img src="../shared/images/equipe-2.jpg" alt="Photo de BITEGE Kite" loading="lazy">
            <h3>M BITEGE Kitte</h3>
            <p>Développeur web</p>
        </article>
        <article class="membre">
            <img src="../shared/images/equipe-3.jpg" alt="Photo de NDO'O Marceline" loading="lazy">
            <h3>Mme NDO'O Marcelinne</h3>
            <p>Support client</p>
        </article>
        <article class="membre">
            <img src="../shared/images/equipe-4.jpg" alt="Photo de BILOUNGA Claudia" loading="lazy">
            <h3>Mme BILOUNGA Claudia</h3>
            <p>Administrateur</p>
        </article>
        <article class="membre">
            <img src="../shared/images/equipe-5.jpg" alt="Photo de Effa Henri" loading="lazy">
            <h3>Effa Henri</h3>
            <p>Développeur full stack</p>
        </article>
        <article class="membre">
            <img src="../shared/images/equipe-6.jpg" alt="Photo de NGO Nguidjoi" loading="lazy">
            <h3>NGO Nguidjoi</h3>
            <p>Testeur</p>
        </article>
        <article class="membre">
            <img src="../shared/images/equipe-7.jpg" alt="Photo de MBALLA Junior" loading="lazy">
            <h3>MBALLA Junior</h3>
            <p>Développeur web</p>
        </article>
        <article class="membre">
            <img src="../shared/images/equipe-8.jpg" alt="Photo de MBENE Marie" loading="lazy">
            <h3>MBENE Marie</h3>
            <p>Testeur</p>
        </article>
    </div>

    <!-- Troisième texte de présentation -->
    <p class="equipe__texte">Nous formons une équipe agile d'informaticiens qui aime construire, itérer et résoudre des problèmes concrets. Du prototypage rapide à la mise en production, nous combinons maîtrise technique, sens du design et approche pragmatique pour livrer des outils utiles, fluides et robustes.</p>
</section>

<!-- ================= CONTACT ET DEMANDE DE DEVIS ================= -->
<section class="section contact" id="devis">
    <!-- Panneau vert à gauche -->
    <div class="contact__panneau">
        <h2>Parlons de votre projet.</h2>
        <p class="contact__intro">Décrivez votre besoin en quelques lignes, nous revenons vers vous avec une proposition claire.</p>
        <ul>
            <li>Réponse sous 48 heures ouvrées</li>
            <li>Devis gratuit et sans engagement</li>
            <li>Un seul interlocuteur du début à la fin</li>
        </ul>
    </div>

    <!-- Carte blanche du formulaire à droite -->
    <div class="contact__carte">
        <h2>Demander un devis</h2>

        <!-- Message de succès ou d'erreur après l'envoi (caché tant qu'il n'y a rien à dire) -->
        <p class="alerte" id="message-formulaire" role="status" hidden></p>

        <!-- Formulaire ; "novalidate" laisse notre JavaScript faire les vérifications -->
        <form id="formulaire-devis" novalidate>

            <!-- Ligne avec le nom et le téléphone côte à côte -->
            <div class="formulaire__ligne">
                <div class="champ">
                    <label for="nom">Nom complet</label>
                    <input type="text" id="nom" name="nom" maxlength="100" autocomplete="name" required>
                    <!-- Endroit où le JavaScript écrira l'erreur -->
                    <span class="champ__erreur"></span>
                </div>
                <div class="champ">
                    <label for="telephone">Numéro de téléphone ( WhatsApp )</label>
                    <input type="tel" id="telephone" name="telephone" maxlength="20" autocomplete="tel" required>
                    <span class="champ__erreur"></span>
                </div>
            </div>

            <div class="champ">
                <label for="email">Adresse e-mail</label>
                <input type="email" id="email" name="email" maxlength="150" autocomplete="email" required>
                <span class="champ__erreur"></span>
            </div>

            <div class="champ">
                <label for="service">Service souhaité</label>
                <!-- Liste déroulante -->
                <select id="service" name="service" required>
                    <option value="Création de site web">- Création de site web</option>
                    <option value="Maintenance">- Maintenance</option>
                    <option value="Conseil">- Conseil</option>
                    <option value="Installation des systèmes d'exploitation">- Installation des systèmes d'exploitation</option>
                </select>
                <span class="champ__erreur"></span>
            </div>

            <div class="champ">
                <label for="message">Votre message</label>
                <!-- Grand champ de texte -->
                <textarea id="message" name="message" rows="5" maxlength="2000" required placeholder="Précisez la description de votre service demandé, le délai et votre budget si vous les connaissez."></textarea>
                <span class="champ__erreur"></span>
            </div>

            <!-- Bouton d'envoi -->
            <button class="bouton bouton--olive bouton--large" type="submit">Envoyer ma demande</button>
        </form>
    </div>
</section>

</main>

<!-- ================= PIED DE PAGE ================= -->
<footer class="pied" id="partenaires">
    <div class="pied__colonnes">
        <!-- Colonne de gauche : collaborations -->
        <div class="pied__colonne">
            <h2>Partenaires</h2>
            <!-- Logos des partenaires -->
            <div class="pied__logos">
                <img src="../shared/images/partenaire-1.png" alt="Logo d'une entreprise partenaire">
                <img src="../shared/images/partenaire-2.png" alt="Logo d'une entreprise partenaire">
                <img src="../shared/images/partenaire-3.png" alt="Logo d'une entreprise partenaire">
                <img src="../shared/images/partenaire-4.png" alt="Logo d'une entreprise partenaire">
                <img src="../shared/images/partenaire-5.png" alt="Logo d'une entreprise partenaire">
            </div>
            <br>
            <!-- Drapeaux -->
            <div class="pied__drapeaux">
                <img src="../shared/images/drapeau-cameroun.png" alt="Drapeau : Cameroun">
                <img src="../shared/images/drapeau-gabon.png" alt="Drapeau : Gabon">
                <img src="../shared/images/drapeau-france.png" alt="Drapeau : France">
                <img src="../shared/images/drapeau-usa.png" alt="Drapeau : États-Unis">
            </div>
        </div>

        <!-- Colonne de droite : contact -->
        <div class="pied__colonne">
            <h2>Contactez nous </h2>
            <!-- Téléphones -->
            <p>+237 663826373 / +237 673648882</p>
            <!-- E-mail cliquable -->
            <p><a href="mailto:SandsTech237@gmail.com">SandsTech237@gmail.com</a></p>
            <!-- Boutons des réseaux sociaux (liens d'exemple à remplacer par les vrais) -->
            <div class="pied__reseaux">
                <a href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="X"><img src="../shared/images/reseau-x.png" alt="X"></a>
                <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><img src="../shared/images/reseau-facebook.png" alt="Facebook"></a>
                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><img src="../shared/images/reseau-instagram.png" alt="Instagram"></a>
                <a href="https://wa.me/237663826373" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><img src="../shared/images/reseau-whatsapp.png" alt="WhatsApp"></a>
            </div>
        </div>
    </div>

</footer>
   
<!-- Simulation du backend (à remplacer plus tard par de vrais appels au serveur) -->
<script src="../shared/js/api.js"></script>
<!-- Comportements du site client ; "defer" = chargé après la page -->
<script src="js/client.js" defer></script>
<script src="js/carrousel.js"></script>
</body>
</html>

</php>
