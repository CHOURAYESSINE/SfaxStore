# RAPPORT – dossier d'évaluation SfaxStore (10/12/2026)

## Ce qui a été fait
- **Tâche 1 – Planification** alignée sur le Jira existant (aucun nouveau backlog inventé) : 4 Epics KAN-4..7, 12 Stories KAN-8..19 (43 SP), DoD KAN-38, 2 sprints avec objectif, **36 sous-tâches** Backend/Frontend/Test avec responsable et heures (Nour 56 h, Yessine 56 h).
- **Tâche 2 – Xray** : 15 tests (10 positifs, 3 négatifs, 4 cas limites) en 35 étapes avec données et résultat attendu, 3 préconditions, Test Plan KAN-35, TE1 = KAN-36 (Sprint 1), TE2 = KAN-37 (Sprint 2).
- **Tâche 3 – Code et Git** (sprint 2, stories de Yessine sans commit KAN) : KAN-17 (tests unitaires du guard admin) et KAN-19 (filtre par statut, date lisible) sur branches `feature/KAN-xx`, commits `KAN-xx : …`, fusions `--no-ff` « Fusion KAN-xx : … » dans `master`. KAN-18 était déjà fusionnée (PR #3). **KAN-16 (Nour)** : correctif préparé sans être poussé, puis poussé et fusionné par Nour elle-même (PR #4, `5f908fe`).
- **Tâche 4 – Exécution réelle** des 15 tests (Playwright, instance locale isolée) : premier passage **14 PASS, 1 FAIL** (KAN-31) ; après la fusion de KAN-16, régression complète **15 PASS / 0 FAIL**. `ng test` : 5/5.
- **Tâche 5** : `validation.md` (20 questions avec l'endroit où cliquer) et plan des 6 diapos.
- Tâche 6 (bonus IA) : **non faite**, comme demandé.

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
| `feature/KAN-16-adresse-mes-commandes` | `KAN-16 : afficher l'adresse de livraison dans Mes commandes` | `Fusion KAN-16 : adresse de livraison dans Mes commandes` (PR #4 de Nour, `5f908fe`) |

Aucun rebase, aucun force push, aucun `.env` ni secret commité (`.gitignore` contient `.env*`).

## Résultats réels
14 PASS / 1 FAIL au premier passage (KAN-31) ; après la fusion de KAN-16 par Nour (PR #4, `5f908fe`), régression complète : **15 PASS / 0 FAIL**.

## Usage de l'IA (IA responsable)
Un assistant IA (Claude, Anthropic) a aidé à rédiger les fichiers de planification, le script de test et les correctifs. Toutes les sorties ont été exécutées et vérifiées : les statuts PASS/FAIL proviennent d'exécutions réelles observées (captures à l'appui), aucune donnée personnelle réelle n'a été utilisée, et aucun mot de passe n'a été saisi sur la production.

## Déjà fait dans Jira (10/12, 19 h)
- 36 sous-tâches KAN-39..74 créées (parent, responsable, estimation) : Yessine 17 / 56 h, Nour 19 / 56 h.
- Les 18 sous-tâches du Sprint 1 (KAN-39..56) et les 6 stories KAN-8..13 sont en Terminé. KAN-16 est en Terminé.
- Test Plan KAN-35 : 15 tests. KAN-31 rejoué en PASS dans KAN-37.

## À faire À LA MAIN
**Jira**
1. Supprimer la sous-tâche d'exemple **KAN-3** (« Subtask 2.1 », vide) : ⋯ → *Supprimer*.
2. **Fermer le Sprint 1** (Tableau → *Terminer le sprint*), puis capturer **Vélocité** et **Burndown** (Rapports) pour la diapo 3.
3. Démarrer le Sprint 2 ; passer KAN-14, 15, 17, 18, 19 et leurs sous-tâches KAN-57..74 en Terminé ; fermer le Sprint 2 pour une 2e barre de vélocité.
4. Passer KAN-35, KAN-36, KAN-37 et KAN-38 en Terminé une fois Xray à jour.

**Xray**
5. Créer les 3 préconditions (P1–P3, voir `xray_plan.md`) et les lier aux tests ; ajouter les étapes depuis `xray_tests.csv`.
6. Vérifier les 15 statuts : KAN-20..27 dans KAN-36, KAN-28..34 dans KAN-37, tous PASS (KAN-31 : FAIL puis PASS après KAN-16). Capturer la vue de couverture.

**Présentation**
7. Insérer les captures Vélocité et Burndown dans la diapo 3. Répéter les 5 minutes (Yessine : diapos 1, 4, 6 ; Nour : 2, 3, 5).
8. Signaler que l'équipe réelle est un binôme (la grille prévoit 3 membres).

## git log --oneline --graph -20 (master après push, 10/12 17 h 45)
```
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
* bd9dfbe Handle unavailable external product images
* bfe300b Display delivery details alongside stored orders
* 38fc0ae Show persisted customer orders and remove unavailable social sign-in
* 52b85b6 Deploy SfaxStore on Vercel with PostgreSQL API and persistent images
* dd13b08 Persist authentication users in PostgreSQL
* 62ffcc1 Map PostgreSQL date columns explicitly
```
