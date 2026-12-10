# RAPPORT – dossier d'évaluation SfaxStore (10/12/2026)

## Ce qui a été fait
- **Tâche 1 – Planification** alignée sur le Jira existant (aucun nouveau backlog inventé) : 4 Epics KAN-4..7, 12 Stories KAN-8..19 (43 SP), DoD KAN-38, 2 sprints avec objectif, **36 sous-tâches** Backend/Frontend/Test avec responsable et heures (Nour 56 h, Yessine 56 h).
- **Tâche 2 – Xray** : 15 tests (10 positifs, 3 négatifs, 4 cas limites) en 35 étapes avec données et résultat attendu, 3 préconditions, Test Plan KAN-35, TE1 = KAN-36 (Sprint 1), TE2 = KAN-37 (Sprint 2).
- **Tâche 3 – Code et Git** (sprint 2, stories de Yessine sans commit KAN) : KAN-17 (tests unitaires du guard admin) et KAN-19 (filtre par statut, date lisible) sur branches `feature/KAN-xx`, commits `KAN-xx : …`, fusions `--no-ff` « Fusion KAN-xx : … » dans `master`. KAN-18 était déjà fusionnée (PR #3). **KAN-16 (Nour)** : correctif préparé sans être poussé, puis poussé et fusionné par Nour elle-même (PR #4, `5f908fe`).
- **Tâche 4 – Exécution réelle** des 15 tests (Playwright, instance locale isolée) : premier passage **14 PASS, 1 FAIL** (KAN-31) ; après la fusion de KAN-16, régression complète **15 PASS / 0 FAIL**. `ng test` : 5/5.
- **Tâche 5** : `validation.md` (20 questions avec l'endroit où cliquer) et plan des 6 diapos.
- **Tâche 6 – Bonus IA, option A (KAN-78)** : classification du risque de rupture sous 7 jours. Données synthétiques documentées, test séparé de l'entraînement (900 produits) : précision 0,946, rappel 0,934, F1 0,940 pour la classe rupture, contre un F1 de 0,926 pour la règle à seuil. Le modèle est intégré dans `GET /api/stock-risk` (ADMIN) et dans le back-office. Détails : `ia/rupture/RAPPORT_IA.md`.

## Fichiers créés (`gestion-projet/`)
| Fichier | Rôle |
|---|---|
| `backlog.md` | Epics, stories GWT, priorités justifiées, SP, DoD, sprints, tableaux des tâches |
| `jira_stories.csv` | Trace des epics/stories (déjà dans Jira : **ne pas réimporter**) |
| `jira_taches.csv` | 36 sous-tâches à importer (Parent = clé de la story) |
| `xray_tests.csv`, `xray_plan.md` | Tests pas à pas (séparateur `;`), préconditions, Test Plan, TE1/TE2 |
| `resultats_tests.md`, `preuves/` | Résultats réels, captures, `results.json` |
| `validation.md` | Réponses aux questions du professeur + plan des diapos |
| `qa/` | Serveur local, données de test, script d'exécution (aucun mot de passe dans le dépôt) |

Dans le dossier du projet : `sfaxstore/kan16-nour.bundle` et `sfaxstore/KAN-16-adresse-mes-commandes.patch` pour Nour, captures dans `sfaxstore/tests/execution-2026-12-10/`.

## Branches et commits
| Branche | Commit | Fusion dans master |
|---|---|---|
| `feature/KAN-17-tests-acces-admin` | `KAN-17 : tests unitaires du guard d'accès au back-office` | `Fusion KAN-17 : …` (--no-ff) |
| `feature/KAN-19-filtre-statut-commandes` | `KAN-19 : filtre par statut et date lisible dans les commandes admin` | `Fusion KAN-19 : …` (--no-ff) |
| `feature/KAN-38-dossier-evaluation` | `KAN-38 : dossier d'évaluation …` | `Fusion KAN-38 : …` (--no-ff) |
| `feature/KAN-38-maj-resultats-ia` | `KAN-38 : résultats finaux 15/15, état Jira et déclaration d'usage de l'IA dans le README` | `Fusion KAN-38 : …` (--no-ff, `8bc0e11`) |
| `feature/KAN-78-risque-rupture` | `KAN-78 : classification du risque de rupture sous 7 jours …` | `Fusion KAN-78 : risque de rupture de stock (bonus IA)` (--no-ff, `de58eae`) |
| `feature/KAN-16-adresse-mes-commandes` | `KAN-16 : afficher l'adresse de livraison dans Mes commandes` | `Fusion KAN-16 : adresse de livraison dans Mes commandes` (PR #4 de Nour, `5f908fe`) |

Aucun rebase, aucun force push, aucun `.env` ni secret commité (`.gitignore` contient `.env*`).

## Résultats réels
14 PASS / 1 FAIL au premier passage (KAN-31) ; après la fusion de KAN-16 par Nour (PR #4, `5f908fe`), régression complète : **15 PASS / 0 FAIL**. Les 15 tests ont été rejoués sur la branche KAN-78 : 15 PASS, `ng test` 5/5, test du modèle 4/4.

## Usage de l'IA (IA responsable)
Un assistant IA (Claude, Anthropic) a aidé à rédiger les fichiers de planification, le script de test et les correctifs. Toutes les sorties ont été exécutées et vérifiées : les statuts PASS/FAIL proviennent d'exécutions réelles observées (captures à l'appui), aucune donnée personnelle réelle n'a été utilisée, et aucun mot de passe n'a été saisi sur la production.

## État final de Jira et Xray (10/12, 20 h 30)
- 36 sous-tâches KAN-39..74 avec parent, responsable et estimation : Yessine 17 / 56 h, Nour 19 / 56 h. Toutes sont en Terminé.
- **Sprint 1** (KAN-8..13, 21 SP) et **Sprint 2** (KAN-14..19, 22 SP) sont fermés avec toutes leurs cartes en Terminé. Les rapports Vélocité et Burndown sont disponibles et les captures ont été faites par l'équipe. Jira compte 19 SP pour le Sprint 2, parce que KAN-16 (3 SP) a été terminée avant le démarrage du sprint ; le total est bien de 43 SP.
- Xray : préconditions P1–P3 créées (KAN-75, KAN-76, KAN-77). Test Plan KAN-35 avec 15 tests, exécutions KAN-36 (Sprint 1) et KAN-37 (Sprint 2), 15/15 PASS saisis par l'équipe (KAN-31 : FAIL puis PASS après KAN-16). KAN-35, 36 et 37 sont en Terminé.
- La DoD KAN-38 est en Terminé. La sous-tâche d'exemple KAN-3 est supprimée.
- Le bonus IA est suivi par la story **KAN-78** (Epic Administration KAN-7).
- L'équipe est un **binôme** : Yessine Choura et Nour Maazoun. Toutes les tâches ont été réparties entre les deux.

## À faire À LA MAIN
1. Répéter l'oral de 5 minutes avec la version finale en 6 diapos : Yessine présente les diapos 1 à 3, Nour les diapos 4 à 6. Ajouter si possible la figure `ia/rupture/matrices_confusion.png` à la diapo des résultats pour le bonus.

## git log --oneline --graph -20 (master, 10/12 20 h 30)
```
*   de58eae Fusion KAN-78 : risque de rupture de stock (bonus IA)
|\  
| * 02b2b86 KAN-78 : classification du risque de rupture sous 7 jours (données synthétiques, validation, API et back-office)
|/  
*   8bc0e11 Fusion KAN-38 : résultats finaux 15/15 et déclaration d'usage de l'IA
|\  
| * db3e835 KAN-38 : résultats finaux 15/15, état Jira et déclaration d'usage de l'IA dans le README
|/  
*   5f908fe Fusion KAN-16 : adresse de livraison dans Mes commandes
|\  
| * e90b65a KAN-16 : afficher l’adresse de livraison dans Mes commandes
|/  
*   5388950 Fusion KAN-38 : dossier d'évaluation Jira, Git et Xray
|\  
| * c5b80fd KAN-38 : dossier d'évaluation (backlog, CSV Jira, tests Xray, résultats réels, validation)
|/  
*   1bea988 Fusion KAN-19 : filtre par statut dans les commandes admin
|\  
| * 8a2983b KAN-19 : filtre par statut et date lisible dans les commandes admin
* |   4b48cd6 Fusion KAN-17 : tests du guard d'accès au back-office
|\ \  
| |/  
|/|   
| * f95896a KAN-17 : tests unitaires du guard d'accès au back-office
|/  
*   0634a75 Merge pull request #3 from CHOURAYESSINE/feature/KAN-18-validation-produit
|\  
| * 7647357 KAN-18 Ajouter un build CI de l'API .NET
| * e4684fb KAN-18 Valider nom, prix et stock à la création d'un produit
* |   b19b4a7 Merge pull request #2 from CHOURAYESSINE/feature/KAN-11-limite-stock-panier
|\ \  
| * | ab446cd KAN-11 Afficher le total de ligne (quantité × prix) dans le panier
| * | 395d976 KAN-11 Signaler la limite de stock sur le bouton + du panier
| |/  
* |   5356ce5 Merge pull request #1 from CHOURAYESSINE/feature/KAN-12-code-postal-tunisien
|\ \  
| |/  
|/|   
| * 7495a51 KAN-12 Restreindre le code postal à 4 chiffres (format tunisien)
|/  
```
