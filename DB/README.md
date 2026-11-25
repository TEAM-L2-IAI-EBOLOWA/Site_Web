# DB
Creation de la base de donnée notre projet :

* Nom de notre base de donnée : Site_vitrine 

Cette base de donnée comporte trois (3)tables qui sont :

        ***TABLE DEMANDES***
    cette table comporte huit (8) champs  qui sont:
            -id: identifie le client de maniere unique ;
            -Nom;
            -Numero: permet de recontacter le client;
            -Email: permet de recontacter le client;
            -Service-id: clé primaire de la table service qui lie les deux table;
            -Statut: permet de voir l etat de la requette du client;
            -Date: permet de voir quand le client a emis sa requette ;

        ***TABLE ADMINISTRATEURS***
    Le contenu de cette table vas permettre aux employés et à l administrateur de se connecter dans le site , ces elements sont:
            -id : identifie l'employé de maniere unique ; 
            -Nom;
            -Mot de passe: permet aux employés de se connecter dans le site;
            - Crée_le: identifie la date de creation du compte de l admis ;

        ***TABLE SERVICE***
    Cette table comporte trois(3) champs qui sont :
            -service_id: identifie les serices des clients de maniere unique;
            -titre: titre du service;
            -description: le client decrit de maniere detaillé le service dont il a besion ;  

le projet est encore en cours