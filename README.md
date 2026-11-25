# SiteVitrine_0126 : site vitrine Sands Tech

Le projet est organisé en trois dossiers :

```
SiteVitrine_0126/
├── front-end/        FAIT : côté client + côté administrateur
│   ├── client/       Site vitrine en une page (HTML, CSS, JS)
│   ├── admin/        Connexion + liste des demandes (HTML, CSS, JS)
│   └── shared/       Éléments communs : base.css, api.js, images
├── backend/          À FAIRE (vide pour le moment)
└── DB/    
       ├── BD_SiteVitrine   À FAIRE (vide pour le moment)
```

## Ouvrir le front-end

1. Ouvrir le dossier `SiteVitrine_0126` dans **VS Code**.
2. Installer l'extension **Live Server**, puis clic droit sur `front-end/client/index.php` > **Open with Live Server**.
3. Pour l'administration : ouvrir `front-end/admin/connexion.php` de la même façon, ou cliquer sur « Espace administrateur » en bas du site.

> Il faut passer par Live Server (ou un autre petit serveur) pour que le côté client et le côté administrateur partagent les mêmes données de démonstration.

## Compte de démonstration (administrateur)

- Matricule : `ADMIN001`
- Mot de passe : `admin123`

Ce compte et les données d'exemple viennent de `front-end/shared/js/api.js`.
**Ce fichier simule le backend** (les données sont gardées dans le navigateur). Une demande envoyée depuis le site client apparaît dans la liste de l'administrateur : c'est la simulation de la base de données commune.

## Brancher le backend plus tard

Les pages n'utilisent que les fonctions de l'objet `Api` (`envoyerDemande`, `connecterAdmin`, `listerDemandes`, `changerStatut`, `supprimerDemandes`...).
Quand le backend et la base de données seront prêts, il suffira de remplacer le contenu de ces fonctions dans `api.js` par des appels `fetch()` vers le backend : les pages HTML, CSS et les autres scripts ne changeront pas.

## Règles prévues par le sujet

- Côté client : présentation des services et du personnel, formulaire de demande de devis, boutons réseaux sociaux.
- Côté administrateur : connexion, liste des demandes, suppression d'une ou plusieurs demandes **déjà traitées** seulement.
- Architecture : logique MVC, physique 3-tiers (front-end / backend / base de données).
