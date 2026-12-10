# Préparation de la validation – questions probables et où cliquer

Jira : `https://yessine1choura.atlassian.net` → projet **KAN** (tableau Scrum). GitHub : `https://github.com/CHOURAYESSINE/SfaxStore`.
Équipe : **Yessine Choura** et **Nour Maazoun** (binôme).

| # | Question probable | Réponse courte | Où cliquer pour le montrer |
|---|---|---|---|
| 1 | Combien de sprints ? | **2 sprints** de 2 semaines. | Jira → KAN → **Backlog** (menu de gauche) : les deux blocs « Sprint 1 — Parcours d'achat » et « Sprint 2 — Suivi et administration ». |
| 2 | Quel est l'objectif de chaque sprint ? | S1 : valider le parcours recherche → confirmation de commande (panier et livraison compris). S2 : valider la consultation des commandes, la gestion du catalogue et les droits d'accès admin. | Backlog → crayon/⋯ à côté du nom du sprint → **Modifier le sprint** → champ *Sprint goal*. Aussi en haut du **Tableau** pendant le sprint actif. |
| 3 | Que contient chaque sprint ? | S1 : KAN-8, 9, 10, 11, 12, 13 (21 SP). S2 : KAN-14 à 19 (22 SP). | Backlog → déplier chaque sprint ; colonne SP à droite. |
| 4 | Combien de tâches par sprint ? | 18 sous-tâches par sprint (Backend, Frontend, Test pour chacune des 6 stories), soit 36 au total, 55 h (S1) et 57 h (S2). | Ouvrir une story (ex. **KAN-11**) → section *Sous-tâches* ; ou Filtres → JQL `project = KAN AND issuetype = Subtask AND sprint = "Sprint 1 — Parcours d’achat"`. |
| 5 | À quelle story appartient chaque tâche ? | Le parent est dans le nom (« KAN-11 Frontend – … ») et dans le champ *Parent*. | Ouvrir la sous-tâche → fil d'Ariane en haut (« KAN-5 / KAN-11 / KAN-xx »). |
| 6 | Qui fait quoi ? | Yessine : Epics KAN-5 et KAN-7, stories 11-13 et 17-19, Exec KAN-37. Nour : Epics KAN-4 et KAN-6, stories 8-10 et 14-16, Test Plan KAN-35, Exec KAN-36. 56 h chacun. | Tableau → filtre rapide par avatar en haut ; ou colonne *Responsable* dans Backlog. |
| 7 | Comment sont priorisées les stories ? Points ? | High = nécessaire au parcours ou à la sécurité, Medium = confort/consultation. Fibonacci, total 43 SP. | Ouvrir une story → champs *Priorité* et *Story point estimate* ; la justification est dans la description. |
| 8 | Où est la Definition of Done ? | Ticket **KAN-38** (6 critères : GWT vérifiés, test Xray PASS, branche + commits KAN, build OK, données fictives, carte en Terminé). | Rechercher « KAN-38 » dans la barre Jira. |
| 9 | Où voir les tests ? | 15 tests **KAN-20 à KAN-34**, chacun lié à sa story (lien « Test »). | Ouvrir une story (ex. KAN-11) → section *Tests* / *Liens* ; ou KAN-35 → onglet **Tests**. Couverture : menu Xray → **Test Coverage** / *Traceability report*. |
| 10 | Comment lance-t-on un test ? | Ouvrir l'exécution (KAN-36 ou KAN-37) → ligne du test → **Run** (▶) → suivre les étapes → statut PASS/FAIL par étape → *Save*. Automatisé : `node gestion-projet/qa/run.js` (voir `qa/README.md`). | KAN-37 → *Test Runs* → ▶ sur KAN-31. |
| 11 | Montrez un FAIL et son analyse. | **KAN-31** (KAN-16) : l'adresse n'apparaît pas dans My Orders ; cause : composant frontend n'affiche pas `shippingInfo` ; correctif sur `feature/KAN-16-…` (Nour), retest PASS en local. Avant : KAN-24 FAIL corrigé par PR #2. | KAN-37 → Test Run de KAN-31 → commentaire / preuve `T12.png` ; GitHub → PR #2. |
| 12 | Rapport Burndown ? | Pente réelle vs idéale du Sprint 1 ; les 6 stories passées en Terminé le 10/12. | Tableau KAN → **Rapports** → *Burndown Chart* → choisir Sprint 1. |
| 13 | Rapport Vélocité ? | Sprint 1 : 21 SP engagés, 21 SP terminés (le graphique n'apparaît qu'après **fermeture** du sprint). | Rapports → *Velocity Chart*. |
| 14 | Rapport Xray ? | Test Plan KAN-35 : 15 tests, 14 PASS, 1 FAIL (dernier statut). | KAN-35 → barre de progression du plan ; menu Xray → *Test Plan Report* / *Test Execution Report*. |
| 15 | Export ? | Backlog exportable en CSV ; rapports Xray en CSV/PDF. | Filtres → *Recherche avancée* → `project = KAN` → **Exporter** → CSV (tous les champs). Xray : rapport → *Export*. |
| 16 | Lien GitHub et branches ? | Branches `feature/KAN-11-limite-stock-panier`, `feature/KAN-12-code-postal-tunisien`, `feature/KAN-18-validation-produit`, `feature/KAN-17-tests-acces-admin`, `feature/KAN-19-filtre-statut-commandes`, `feature/KAN-38-dossier-evaluation` ; `feature/KAN-16-adresse-mes-commandes` (Nour). | GitHub → **Branches** (`/branches/all`) ; **Insights → Network** pour le graphe ; **Pull requests → Closed** (PR #1-3). |
| 17 | Comment relie-t-on Git à Jira ? | Clé KAN dans la branche et au début de chaque commit (`KAN-17 : …`), fusion `--no-ff` « Fusion KAN-xx : … ». | GitHub → *Commits* de `master` ; Jira → ouvrir KAN-17 → panneau **Développement** (si l'app *GitHub for Jira* est installée) ; sinon montrer `git log --oneline --graph`. |
| 18 | Où est le code de chaque story ? | Ex. KAN-17 : `src/app/core/guards/role.guard.spec.ts` ; KAN-19 : `src/app/admin/orders/` ; KAN-11 : `cart-product` ; KAN-12 : `checkout`. | GitHub → commit `KAN-17 : …` → *Files changed*. |
| 19 | Pourquoi ne pas avoir testé sur la prod ? | Les tests qui créent des commandes ou des produits tournent sur une instance isolée pour ne pas polluer la prod ni utiliser de vrais mots de passe. | `gestion-projet/resultats_tests.md`, section en-tête. |
| 20 | Utilisation de l'IA ? | Assistant IA (Claude) utilisé pour rédiger les fichiers de planification, scripts de test et correctifs ; tout a été relu, exécuté et vérifié par l'équipe ; aucun résultat inventé. | `gestion-projet/RAPPORT.md`, section IA. |

## Plan des 6 diapos (5 minutes, ~50 s chacune)

Version finale : `SfaxStore-Evaluation-2-final-6diapos.pptx`. Yessine présente les diapos 1 à 3, Nour les diapos 4 à 6. Le tableau ci-dessous donne le contenu de référence de chaque sujet.

| # | Diapo | Contenu | Présente | Démo / capture |
|---|---|---|---|---|
| 1 | SfaxStore : de l'application à Jira, Git et Xray | App Angular + API + PostgreSQL sur Vercel ; fil rouge KAN-11, KAN-12, KAN-18 | Yessine | Page d'accueil |
| 2 | Backlog : 4 Epics, 12 Stories, 43 SP | Format « En tant que… », un GWT (KAN-12), priorités, DoD KAN-38 | Nour | Backlog Jira |
| 3 | 2 sprints avec objectif | Sprint Goals, sous-tâches Backend/Frontend/Test, 56 h chacun, Burndown et Vélocité | Nour | Burndown Sprint 1 |
| 4 | Lien Jira–Git | Branches `feature/KAN-xx`, commits `KAN-xx :`, fusions `--no-ff`, graphe git log | Yessine | `git log --oneline --graph` |
| 5 | Xray : 15 tests, 1 plan, 2 exécutions | Positifs/négatifs/limites, couverture 12/12 ; 1er passage 14 PASS, 1 FAIL (KAN-31) ; après KAN-16 : **15/15 PASS** | Nour | KAN-35, Test Run KAN-31 |
| 6 | Bilan, limites et IA responsable | Acquis, limites (tests sur instance locale, historique ancien sans clés), bonus IA KAN-78 (F1 rupture 0,940 contre 0,926 pour la règle à seuil), déclaration d'usage de l'IA | Yessine | — |

> La répartition 3-3 diapos garantit que chacun parle autant.
