# RAPPORT – dossier d'évaluation SfaxStore (10/12/2026)

## Ce qui a été fait
- **Tâche 1 – Planification** alignée sur le Jira existant (aucun nouveau backlog inventé) : 4 Epics KAN-4..7, 12 Stories KAN-8..19 (43 SP), DoD KAN-38, 2 sprints avec objectif, **36 sous-tâches** Backend/Frontend/Test avec responsable et heures (Nour 56 h, Yessine 56 h).
- **Tâche 2 – Xray** : 15 tests (10 positifs, 3 négatifs, 4 cas limites) en 35 étapes avec données et résultat attendu, 3 préconditions, Test Plan KAN-35, TE1 = KAN-36 (Sprint 1), TE2 = KAN-37 (Sprint 2).
- **Tâche 3 – Code et Git** (sprint 2, stories de Yessine sans commit KAN) : KAN-17 (tests unitaires du guard admin) et KAN-19 (filtre par statut, date lisible) sur branches `feature/KAN-xx`, commits `KAN-xx : …`, fusions `--no-ff` « Fusion KAN-xx : … » dans `master`. KAN-18 était déjà fusionnée (PR #3). **KAN-16 (Nour)** : correctif préparé, **non poussé** (bundle + patch).
- **Tâche 4 – Exécution réelle** des 15 tests (Playwright, instance locale isolée) : **14 PASS, 1 FAIL** (KAN-31). Correctif KAN-16 retesté en local : PASS. `ng test` : 5/5.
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
| `feature/KAN-16-adresse-mes-commandes` | `KAN-16 : afficher l'adresse de livraison dans Mes commandes` | **À faire par Nour** |

Aucun rebase, aucun force push, aucun `.env` ni secret commité (`.gitignore` contient `.env*`).

## Résultats réels
14 PASS / 1 FAIL / 0 non exécuté. FAIL : **KAN-31** (story KAN-16), l'historique client n'affiche pas l'adresse ; correctif prêt, PASS en local sur la branche de Nour.

## Usage de l'IA (IA responsable)
Un assistant IA (Claude, Anthropic) a aidé à rédiger les fichiers de planification, le script de test et les correctifs. Toutes les sorties ont été exécutées et vérifiées : les statuts PASS/FAIL proviennent d'exécutions réelles observées (captures à l'appui), aucune donnée personnelle réelle n'a été utilisée, et aucun mot de passe n'a été saisi sur la production.

## À faire À LA MAIN
**Nour**
1. Récupérer KAN-16 : `git fetch <chemin>/kan16-nour.bundle feature/KAN-16-adresse-mes-commandes:feature/KAN-16-adresse-mes-commandes` (ou `git am KAN-16-adresse-mes-commandes.patch` sur une branche `feature/KAN-16-adresse-mes-commandes` créée depuis `master`), puis `git commit --amend --reset-author --no-edit` pour en être l'autrice, `git push -u origin feature/KAN-16-adresse-mes-commandes`, puis `git checkout master && git pull && git merge --no-ff feature/KAN-16-adresse-mes-commandes -m "Fusion KAN-16 : adresse de livraison dans Mes commandes" && git push`.
2. Rejouer KAN-31 dans KAN-37 (nouveau Test Run PASS), passer KAN-16 en Terminé.

**Yessine ou Nour, dans Jira**
3. Importer `jira_taches.csv` : ⚙ → *Système* → *Importation externe* → **CSV** (ou Board → ⋯ → *Importer des tickets*). Mapper Summary, Issue Type, **Parent** (clé existante), Assignee (cocher « Mapper la valeur » : « Yessine Choura » / « nour maazoun »), **Original Estimate** : utiliser la colonne `Original Estimate (secondes)` (l'importeur Jira attend des secondes) ; vérifier sur une sous-tâche que 4 h s'affiche bien.
4. Supprimer la sous-tâche d'exemple **KAN-3** (« Subtask 2.1 »), sans contenu.
5. **Ne pas** importer `jira_stories.csv` (stories déjà présentes).
6. Xray : ajouter les 3 préconditions, ajouter KAN-20..34 au Test Plan KAN-35, rattacher KAN-36/KAN-37, ajouter les étapes depuis `xray_tests.csv`, puis saisir les statuts de `resultats_tests.md` (14 PASS, KAN-31 FAIL).
7. Déplacer les sous-tâches et les stories KAN-17, 18, 19, 14, 15 en Terminé sur le tableau.
8. **Fermer le Sprint 1** (Tableau → *Terminer le sprint*), démarrer le Sprint 2, puis capturer **Vélocité** et **Burndown** (Rapports) pour la diapo 3.
9. Mettre à jour la diapo 5 du deck (14 PASS / 1 FAIL, correctif KAN-16).
10. Si le professeur exige 3 membres : signaler que l'équipe réelle est un binôme.
