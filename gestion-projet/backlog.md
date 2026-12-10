# Backlog SfaxStore – projet Jira KAN

Site Jira : `yessine1choura.atlassian.net`, projet **KAN**, tableau Scrum n° 1.
Ce backlog **reprend les tickets qui existent déjà dans Jira** (Epics KAN-4 à KAN-7, Stories KAN-8 à KAN-19). Il ne faut donc **pas réimporter** `jira_stories.csv` (il créerait des doublons) : ce fichier sert de trace et de sauvegarde. Seul `jira_taches.csv` (sous-tâches) est à importer.

> **Équipe : 2 membres** (Yessine Choura, Nour Maazoun). La grille parle de 3 membres ; le travail est réparti équitablement entre les deux personnes réelles du binôme (56 h chacun). Si un troisième membre est ajouté, il suffit de lui réattribuer les sous-tâches « Test » de chaque story.

## 1. Epics

| Clé | Epic | Objectif | Responsable |
|---|---|---|---|
| KAN-4 | Catalogue et découverte | Rechercher, consulter et retrouver les produits | Nour |
| KAN-5 | Panier et commande | Passer du panier à la confirmation de commande | Yessine |
| KAN-6 | Compte et suivi | Se connecter et retrouver ses commandes | Nour |
| KAN-7 | Administration | Gérer le catalogue et les commandes avec le rôle autorisé | Yessine |

## 2. User stories

Échelle de priorité : **Highest** = bloque le parcours d'achat ; **High** = nécessaire au parcours ou à la sécurité ; **Medium** = confort ou consultation, le parcours reste possible sans. Story points en suite de Fibonacci (1, 2, 3, 5, 8).

| Clé | Story (En tant que… je veux… afin de…) | Critères d'acceptation (Given–When–Then) | Priorité et justification | SP | Sprint | Resp. |
|---|---|---|---|---|---|---|
| KAN-8 | En tant que **visiteur**, je veux **filtrer le catalogue par mot-clé** afin de **trouver rapidement un article**. | **Given** un catalogue contenant « Clavier QA », **When** je saisis « Clavier QA » dans la recherche et valide, **Then** seuls les produits correspondants restent visibles (« 1 product(s) found »). | High : la recherche ouvre le parcours d'achat. | 3 | 1 | Nour |
| KAN-9 | En tant que **visiteur**, je veux **voir le prix et les détails d'un article** afin de **choisir en connaissance de cause**. | **Given** un produit visible au catalogue, **When** j'ouvre sa fiche, **Then** son nom et son prix sont identiques à ceux du catalogue. | High : ces informations guident l'achat. | 3 | 1 | Nour |
| KAN-10 | En tant que **visiteur**, je veux **retrouver un article marqué comme favori** afin de **comparer mes choix plus tard**. | **Given** une fiche non favorite, **When** je l'ajoute aux favoris puis recharge la page Favoris, **Then** l'article est toujours présent. | Medium : l'achat reste possible sans favoris. | 2 | 1 | Nour |
| KAN-11 | En tant que **client**, je veux **modifier la quantité et voir le total de ligne** afin de **contrôler ma dépense**. | **Given** un article de prix P et de stock S ≥ 2, **When** je modifie sa quantité, **Then** elle reste entre 1 et S **and** le total de ligne vaut quantité × P. | High : la quantité fixe le montant et le stock réservé. | 5 | 1 | Yessine |
| KAN-12 | En tant que **client**, je veux **être averti des erreurs de saisie de livraison** afin de **donner une adresse exploitable**. | **Given** un panier rempli et des champs valides, **When** je saisis un code postal de 4 chiffres, **Then** je peux continuer. **Given** le même état, **When** je saisis 3 chiffres, **Then** le champ est signalé et je reste à l'étape Livraison. | High : une adresse invalide compromet la livraison. | 3 | 1 | Yessine |
| KAN-13 | En tant que **client**, je veux **une confirmation après validation** afin de **savoir que ma commande est enregistrée**. | **Given** un compte de test, un panier et une adresse valides, **When** je confirme la commande, **Then** un écran de confirmation affiche son numéro **and** la commande figure dans mon historique. | High : le client doit connaître l'issue de sa commande. | 5 | 1 | Yessine |
| KAN-14 | En tant que **client**, je veux **ouvrir ma session** afin de **retrouver mes commandes**. | **Given** un compte actif, **When** je saisis des identifiants valides, **Then** j'accède à « Mes commandes ». **Given** le même compte, **When** le mot de passe est erroné, **Then** un message d'erreur s'affiche et la session reste fermée. | High : l'accès à l'historique en dépend. | 3 | 2 | Nour |
| KAN-15 | En tant que **client**, je veux **revoir mes commandes** afin de **vérifier leurs montants**. | **Given** une commande enregistrée, **When** j'ouvre « Mes commandes » après reconnexion, **Then** la commande et son montant sont visibles. | High : prouve la persistance des achats. | 5 | 2 | Nour |
| KAN-16 | En tant que **client**, je veux **voir l'adresse associée à une commande** afin de **repérer une erreur de destination**. | **Given** une commande avec adresse enregistrée, **When** je l'affiche dans l'historique, **Then** les coordonnées visibles sont celles de la commande. | Medium : complète l'historique. | 3 | 2 | Nour |
| KAN-17 | En tant que **responsable**, je veux **réserver le back-office aux administrateurs** afin de **protéger la gestion du magasin**. | **Given** une session USER, **When** j'ouvre /admin/dashboard, **Then** la page « Access denied » s'affiche. **Given** une session ADMIN, **When** j'ouvre ce tableau, **Then** son contenu s'affiche. | High : sécurité ; les opérations de gestion exigent le bon rôle. | 3 | 2 | Yessine |
| KAN-18 | En tant que **gestionnaire du catalogue**, je veux **créer un produit dans une catégorie** afin de **proposer un nouvel article**. | **Given** une session ADMIN et une catégorie existante, **When** j'enregistre un produit valide, **Then** il apparaît dans la liste avec la catégorie choisie. | High : il faut pouvoir alimenter le catalogue. | 5 | 2 | Yessine |
| KAN-19 | En tant que **gestionnaire**, je veux **retrouver les commandes et leur statut** afin de **préparer le suivi des livraisons**. | **Given** une session ADMIN et une commande enregistrée, **When** j'ouvre la liste des commandes (et filtre par statut), **Then** la commande et son statut sont visibles. | Medium : intervient après la prise de commande. | 3 | 2 | Yessine |

Total : **43 SP** (Sprint 1 : 21 SP, Sprint 2 : 22 SP).

## 3. Definition of Done (ticket KAN-38)

Une story est **Terminée** quand :
1. tous ses critères Given–When–Then sont vérifiés ;
2. au moins un test Xray est lié à la story et son dernier résultat est PASS (ou un FAIL est documenté, analysé et un correctif planifié) ;
3. le code est sur une branche `feature/KAN-xx-...`, chaque commit commence par `KAN-xx :`, et la branche est fusionnée dans `master` avec `git merge --no-ff` (« Fusion KAN-xx : ... ») ;
4. `ng build` réussit (et `ng test` pour le code testé), aucun secret n'est commité ;
5. les tests utilisent uniquement des données fictives ;
6. ses sous-tâches Backend, Frontend et Test sont terminées et la carte est dans la colonne Terminé pendant le sprint prévu.

## 4. Sprints

### Sprint 1 — Parcours d'achat (9 → 23 déc. 2026)
**Sprint Goal :** valider le parcours de la recherche d'un produit jusqu'à la confirmation de commande, y compris les règles du panier et du formulaire de livraison.
Stories : KAN-8, 9, 10, 11, 12, 13 (21 SP). Test Execution : **KAN-36**.

| Story | Tâche | Responsable | Estimation (h) |
|---|---|---|---|
| KAN-8 | Backend – Recherche par nom/description (paramètre `search` de l'API produits) | Nour | 3 |
| KAN-8 | Frontend – Barre de recherche et compteur « product(s) found » | Nour | 3 |
| KAN-8 | Test – Exécuter T01 (KAN-20) et consigner le résultat | Nour | 2 |
| KAN-9 | Backend – Endpoint détail produit `GET /api/products/:id` | Nour | 2 |
| KAN-9 | Frontend – Page fiche produit (nom, prix, description, stock) | Nour | 4 |
| KAN-9 | Test – Exécuter T02 (KAN-21) | Nour | 2 |
| KAN-10 | Backend – Vérifier l'identifiant produit utilisé par les favoris | Nour | 1 |
| KAN-10 | Frontend – Service favoris persistant (localStorage) et page Favoris | Nour | 3 |
| KAN-10 | Test – Exécuter T03 (KAN-22) | Nour | 2 |
| KAN-11 | Backend – Exposer le stock produit et le contrôler à la commande | Yessine | 3 |
| KAN-11 | Frontend – Boutons − / + bornés (1..stock) et total de ligne quantité × prix | Yessine | 6 |
| KAN-11 | Test – Exécuter T04 et T05 (KAN-23, KAN-24) | Yessine | 3 |
| KAN-12 | Backend – Contrôle serveur des champs de livraison | Yessine | 3 |
| KAN-12 | Frontend – Validation réactive du code postal (4 chiffres) et messages | Yessine | 3 |
| KAN-12 | Test – Exécuter T06 et T07 (KAN-25, KAN-26) | Yessine | 2 |
| KAN-13 | Backend – Enregistrement transactionnel de la commande (stock, total, adresse) | Nour | 6 |
| KAN-13 | Frontend – Étape paiement et écran de confirmation « Order #n saved » | Yessine | 4 |
| KAN-13 | Test – Exécuter T08 (KAN-27) sur l'instance de test | Yessine | 3 |
| | **Total Sprint 1** | **Nour 28 h · Yessine 27 h** | **55** |

### Sprint 2 — Suivi et administration
**Sprint Goal :** valider la consultation des commandes, la gestion du catalogue et les droits d'accès à l'administration.
Stories : KAN-14, 15, 16, 17, 18, 19 (22 SP). Test Execution : **KAN-37**.

| Story | Tâche | Responsable | Estimation (h) |
|---|---|---|---|
| KAN-14 | Backend – Connexion (scrypt, session 7 jours, limitation des essais) | Nour | 3 |
| KAN-14 | Frontend – Formulaire de connexion et message d'erreur | Nour | 3 |
| KAN-14 | Test – Exécuter T09 et T10 (KAN-28, KAN-29) | Nour | 2 |
| KAN-15 | Backend – `GET /api/orders` filtré sur l'utilisateur connecté | Nour | 5 |
| KAN-15 | Frontend – Page « My Orders » (numéro, statut, articles, total) | Nour | 5 |
| KAN-15 | Test – Exécuter T11 (KAN-30) | Nour | 3 |
| KAN-16 | Backend – Renvoyer `shippingInfo` avec chaque commande | Nour | 2 |
| KAN-16 | Frontend – Bloc « Delivery address » dans My Orders | Nour | 3 |
| KAN-16 | Test – Exécuter T12 (KAN-31) avant et après correctif | Nour | 2 |
| KAN-17 | Backend – Contrôle du rôle ADMIN sur les routes d'administration (403) | Yessine | 3 |
| KAN-17 | Frontend – `roleGuard`, page /unauthorized et tests unitaires du guard | Yessine | 3 |
| KAN-17 | Test – Exécuter T13 (KAN-32) | Yessine | 2 |
| KAN-18 | Backend – Validation nom/prix/stock à la création d'un produit | Yessine | 5 |
| KAN-18 | Frontend – Formulaire produit avec choix de catégorie | Yessine | 5 |
| KAN-18 | Test – Exécuter T14 (KAN-33) | Yessine | 3 |
| KAN-19 | Backend – Liste des commandes admin et changement de statut | Yessine | 3 |
| KAN-19 | Frontend – Tableau des commandes, filtre par statut, date lisible | Yessine | 3 |
| KAN-19 | Test – Exécuter T15 (KAN-34) | Yessine | 2 |
| | **Total Sprint 2** | **Nour 28 h · Yessine 29 h** | **57** |

**Total projet : Nour 56 h, Yessine 56 h.** Vélocité constatée Sprint 1 : 21 SP terminés (6 stories passées en Terminé le 10/12).

## 5. Rapports Jira attendus
- **Burndown** : Tableau KAN → Rapports → Burndown Chart → Sprint 1 (puis Sprint 2).
- **Vélocité** : Rapports → Velocity Chart (s'affiche dès qu'un sprint est **fermé** : fermer le Sprint 1 d'abord).
