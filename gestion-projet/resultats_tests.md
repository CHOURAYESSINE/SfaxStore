# Résultats réels des tests Xray – SfaxStore

**Exécution du 10/12/2026, 17 h 30 (heure de Tunis)** par le script Playwright `qa/run.js` (navigateur Chromium réel qui clique dans l'interface), sur une **instance locale isolée** :
- code = `master` + fusions KAN-17 et KAN-19 (commit `Fusion KAN-19`), servi par `qa/server.js` (même `api/index.js` que Vercel) ;
- base PostgreSQL locale vide, initialisée par `scripts/init-db.js` puis `qa/seed.sh` (préconditions P1–P3 : « Clavier QA » 100 D stock 3, compte USER et admin de test fictifs) ;
- aucune donnée de production, aucun mot de passe saisi sur la production.

Les captures sont dans `gestion-projet/preuves/` (et dans le dossier du projet `sfaxstore/tests/execution-2026-12-10/`). Les résultats bruts sont dans `results.json`.

## TE1 = KAN-36 (Sprint 1) : 8 PASS / 0 FAIL

| Test | Story | Attendu | Obtenu | PASS/FAIL | Preuve |
|---|---|---|---|---|---|
| KAN-20 T01 | KAN-8 | Seul « Clavier QA » reste visible | « 1 product(s) found », produit affiché : Clavier QA | **PASS** | T01.png |
| KAN-21 T02 | KAN-9 | Même nom et même prix sur la fiche | Carte : Clavier QA, 100.00 D ; fiche : « Clavier QA », 100.00 D | **PASS** | T02.png |
| KAN-22 T03 | KAN-10 | Favori présent après rechargement | Après rechargement de /favorites, « Clavier QA » est présent | **PASS** | T03.png |
| KAN-23 T04 | KAN-11 | Quantité min. 1, total inchangé | Quantité 1, clic « − » : quantité 1, ligne 100.00 D | **PASS** | T04.png |
| KAN-24 T05 | KAN-11 | Max. = stock 3, total 3 × P | 2 → 3, nouveau clic : reste 3, « + » désactivé (« Stock maximum atteint »), ligne 300.00 D (3 × 100.00 D) | **PASS** | T05.png |
| KAN-25 T06 | KAN-12 | Code postal 3000 accepté | 0 champ invalide, « Continue to Payment » actif, étape Paiement affichée | **PASS** | T06.png |
| KAN-26 T07 | KAN-12 | Code postal 300 refusé | « ZIP code must contain exactly 4 digits », reste à la Livraison | **PASS** | T07.png |
| KAN-27 T08 | KAN-13 | Confirmation + commande dans l'historique | /PaymentSuccess, « Order #1 saved. » ; My Orders : « Order #1 PENDING … Clavier QA × 1 » | **PASS** | T08.png, T08_historique.png |

## TE2 = KAN-37 (Sprint 2) : 6 PASS / 1 FAIL

| Test | Story | Attendu | Obtenu | PASS/FAIL | Preuve |
|---|---|---|---|---|---|
| KAN-28 T09 | KAN-14 | Connexion puis accès à My Orders | Redirection vers /, /orders affiche « My Orders » | **PASS** | T09.png |
| KAN-29 T10 | KAN-14 | Message d'erreur, session fermée | « Invalid email or password. Please try again. », /orders redirige vers /sign-in | **PASS** | T10.png |
| KAN-30 T11 | KAN-15 | Même commande et montant après reconnexion | Avant : Order #1, Total 108.00 D ; après : Order #1, Total 108.00 D | **PASS** | T11.png |
| KAN-31 T12 | KAN-16 | Adresse « 10 rue Test, 3000 Sfax » visible | Commande affichée **sans aucune adresse** (n°, statut, article, total seulement) | **FAIL** | T12.png |
| KAN-32 T13 | KAN-17 | USER refusé sur /admin/dashboard | Redirection /unauthorized, « Access denied – Unauthorized area » | **PASS** | T13.png |
| KAN-33 T14 | KAN-18 | Produit listé avec sa catégorie | « Tapis de souris QA … Accessoires QA 25.00 D 10 Available » | **PASS** | T14.png |
| KAN-34 T15 | KAN-19 | Commande et statut visibles | « #1 Test Client … 10 rue Test, Sfax 3000, Tunisia … », statut PENDING ; filtre : PENDING → 1 commande, CANCELLED → « No order with this status. » | **PASS** | T15.png, T15_filtre_KAN-19.png |

**Total : 14 PASS / 1 FAIL / 0 NON EXÉCUTÉ.** Une seconde exécution complète (base réinitialisée, script tel que versionné dans `qa/`) a donné exactement les mêmes 15 statuts.

## Re-test du correctif KAN-16 (branche locale non fusionnée)
Même base, build de la branche `feature/KAN-16-adresse-mes-commandes` (préparée pour Nour, **non poussée**) :

| Test | Obtenu | Résultat | Preuve |
|---|---|---|---|
| KAN-31 T12 | Bloc « Delivery address : Test Client · 20000000 – 10 rue Test, 3000 Sfax, Tunisia » | **PASS** (sur la branche) | T12_apres_KAN-16.png |
| KAN-30 T11 (non-régression) | Order #1, 108.00 D avant et après reconnexion | **PASS** | T11_apres_KAN-16.png |

Dans Xray, KAN-31 doit rester **FAIL** dans KAN-37 tant que Nour n'a pas poussé et fusionné KAN-16 ; ajouter ensuite un nouveau Test Run PASS.

## Tests unitaires
`ng test` (Karma, Chromium headless) sur `master` fusionné : **5 SUCCESS / 0 FAILED** (dont 3 nouveaux tests du guard KAN-17).

## Analyse
1. **Ce qui marche :** 14 tests sur 15 passent ; tout le parcours d'achat du Sprint 1 (recherche, fiche, favoris, bornes de quantité, code postal, confirmation) et les droits d'accès, la création de produit et le suivi admin du Sprint 2 respectent leurs critères Given–When–Then, y compris les deux cas limites corrigés plus tôt (KAN-11 et KAN-12).
2. **Ce qui échoue et pourquoi :** KAN-31 (story KAN-16) échoue car le composant *My Orders* n'affiche pas `shippingInfo`, alors que l'API renvoie bien l'adresse (elle est visible côté admin en T15) : c'est un oubli d'affichage côté frontend, pas une perte de données.
3. **Ce qu'on corrige :** Nour pousse et fusionne `feature/KAN-16-adresse-mes-commandes` (correctif déjà validé en local : T12 PASS, T11 sans régression), puis on rejoue KAN-31 dans KAN-37.

Limites : exécution automatisée sur instance locale (pas sur la production) ; le pays est fixé à « Tunisia » par l'application (la donnée de test « Tunisie » n'est pas saisissable) ; images produits externes bloquées pendant le test (sans effet sur les critères).

### Historique
Exécutions précédentes (9 et 10/12, en partie sur la production sans compte) : 13 PASS / 2 FAIL ; KAN-24 corrigé par la PR #2 puis retesté PASS. Détail : dossier du projet `sfaxstore/tests/resultats-xray.md`.

## Régression complète après fusion KAN-16 (master `5f908fe`, 10/12, 18 h 40)
Après la fusion de la PR #4 de Nour, les 15 tests ont été rejoués par le même script, sur une base locale réinitialisée : **15 PASS / 0 FAIL**. KAN-31 : le bloc « Delivery address » affiche l'adresse de la commande. Preuves : `preuves/regression-5f908fe/` (captures T01–T15 et `results.json`).
