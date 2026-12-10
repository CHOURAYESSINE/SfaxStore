# Xray – préconditions, Test Plan et Test Executions

Fichier d'import : `xray_tests.csv` (séparateur **point-virgule**, UTF-8, une ligne par étape ; les lignes d'un même test partagent le même `Test ID`).
Les 15 tests existent déjà dans Jira (**KAN-20 à KAN-34**, colonne « Clé Jira existante ») et sont déjà liés à leur story. N'importer le CSV que pour **ajouter les étapes** aux tests existants (ou dans un projet de test vierge) ; sinon, recopier les étapes dans l'onglet *Test details* de chaque test.

## Répartition des scénarios
| Type | Tests |
|---|---|
| Positifs | T01, T02, T03, T06*, T08, T09, T11, T12, T14, T15 |
| Négatifs | T07, T10, T13 |
| Cas limites | T04 (quantité min. 1), T05 (quantité max. = stock), T06 (code postal 4 chiffres, limite acceptée), T07 (3 chiffres, limite rejetée) |

## Préconditions (à créer dans Xray : *Create → Precondition*, puis lier aux tests)
| ID | Précondition | Tests |
|---|---|---|
| **P1** | Catalogue de test chargé : catégorie « Accessoires QA » et produit « Clavier QA » à 100 D, stock 3 ; panier et favoris vides dans le navigateur. | T01–T08 |
| **P2** | Compte USER de test actif (`client.qa@example.test`, données fictives) sur une **instance de test isolée** ; navigateur déconnecté au départ. | T08–T13 |
| **P3** | Session ADMIN sur l'instance de test isolée (identifiant admin de test, mot de passe hors dépôt). | T14, T15 |

## Test Plan KAN-35 — « SfaxStore — Validation des parcours » (responsable Nour)
Contient les **15 tests** KAN-20 à KAN-34. Couverture : 12 stories sur 12 (KAN-11, KAN-12 et KAN-14 ont 2 tests chacune).

| Story | Tests | Story | Tests |
|---|---|---|---|
| KAN-8 | KAN-20 | KAN-14 | KAN-28, KAN-29 |
| KAN-9 | KAN-21 | KAN-15 | KAN-30 |
| KAN-10 | KAN-22 | KAN-16 | KAN-31 |
| KAN-11 | KAN-23, KAN-24 | KAN-17 | KAN-32 |
| KAN-12 | KAN-25, KAN-26 | KAN-18 | KAN-33 |
| KAN-13 | KAN-27 | KAN-19 | KAN-34 |

## Test Executions
| Exécution | Sprint | Tests | Responsable |
|---|---|---|---|
| **TE1 = KAN-36** « Sprint 1 — Parcours d'achat » | 1 | KAN-20 à KAN-27 (T01–T08) | Nour |
| **TE2 = KAN-37** « Sprint 2 — Suivi et administration » | 2 | KAN-28 à KAN-34 (T09–T15) | Yessine |

Dans Jira : ouvrir KAN-35 → *Tests* → *Add Tests* (KAN-20..34) ; puis *Test Executions* → associer KAN-36 et KAN-37 ; dans chaque exécution, *Add Tests* puis régler le statut de chaque Test Run (PASS/FAIL) selon `resultats_tests.md`.
