# Bonus IA, option A : risque de rupture de stock sous 7 jours (KAN-78)

**Question posée au modèle :** « Un produit risque-t-il d'être en rupture dans les sept prochains jours ? »
Classe 0 = pas de risque, classe 1 = risque de rupture.

## 1. Données (synthétiques)
Nous n'avons pas d'historique réel de ventes en quantité suffisante. Le jeu de données est donc **synthétique**. Il est généré par `generer_donnees.py` avec une graine fixe (2026), ce qui le rend reproductible. Empreinte SHA-256 de `donnees_synthetiques.csv` : `b2ba6a52…bde929`.

| Variable | Génération |
|---|---|
| `stock_actuel` | loi géométrique de moyenne ≈ 35, bornée à 200 |
| `ventes_moy_jour` | log-normale, bornée entre 0,1 et 15 |
| `delai_reappro_jours` | uniforme de 1 à 14 |
| `commandes_en_cours` | Poisson(1,2 × ventes), bornée à 30 |
| `promotion` | 1 dans 20 % des cas |
| `saison_haute` | 1 dans 30 % des cas |

**Règle de construction de la cible.** On prend un horizon égal à min(7, délai de réapprovisionnement), car après ce délai le réassort arrive. On tire ensuite la demande de chaque jour selon une loi de Poisson de paramètre ventes × 1,5 en promotion × 1,3 en saison haute. On pose `rupture_7j = 1` si la demande totale sur l'horizon dépasse le stock net, c'est-à-dire le stock moins les commandes en cours. Le tirage aléatoire de la demande introduit un vrai bruit : deux produits identiques peuvent avoir deux cibles différentes. Le modèle ne peut donc pas atteindre 100 %.

**Répartition des classes :** 3 000 produits, dont 1 058 en rupture (35,3 %) et 1 942 sans rupture.

**La catégorie n'est pas utilisée.** Les catégories du jeu synthétique ne correspondraient pas à celles de la boutique.

## 2. Protocole
- Séparation **stratifiée 70 % / 30 %** avec la graine 42 : 2 100 produits pour l'entraînement, 900 pour le test. La part de ruptures est de 35,3 % dans l'entraînement et de 35,2 % dans le test.
- La standardisation est apprise sur l'entraînement seulement.
- Le modèle est une **régression logistique** (scikit-learn 1.10), avec un seuil de décision à 0,5. Ses variables sont les 6 colonnes ci-dessus, avec le délai remplacé par l'horizon, plus le log du rapport entre le stock net et la demande attendue.
- Le jeu de test n'est utilisé qu'une seule fois, pour les chiffres ci-dessous (`entrainer.py` → `metriques.json`).

## 3. Résultats sur le jeu de test (900 produits)
![Matrices de confusion](matrices_confusion.png)

| | VN | FP | FN | VP | Précision (rupture) | Rappel (rupture) | F1 (rupture) | Exactitude |
|---|---|---|---|---|---|---|---|---|
| **Régression logistique** | 566 | 17 | 21 | 296 | **0,946** | **0,934** | **0,940** | 0,958 |
| Règle à seuil : stock net < ventes × horizon | 565 | 18 | 28 | 289 | 0,941 | 0,912 | 0,926 | 0,949 |

Sur l'entraînement, le modèle obtient un F1 de 0,934, proche de celui du test. Il n'y a donc pas de sur-apprentissage visible.

**Comparaison avec la règle simple.** Le modèle rate 7 ruptures de moins que la règle (21 faux négatifs contre 28) et donne une fausse alerte de moins (17 contre 18). Le gain vient surtout de la promotion et de la saison haute, que la règle ignore. Leurs coefficients standardisés sont +0,74 et +0,71. Le gain reste modeste, car la règle capte déjà l'essentiel du phénomène. C'est un résultat attendu avec des données construites à partir d'une logique de couverture du stock.

## 4. Analyse des erreurs
- **17 faux positifs.** 82 % sont tout près du seuil, avec |log couverture| < 0,3, c'est-à-dire un stock qui couvre presque exactement la demande attendue. La demande tirée au hasard a simplement été un peu plus faible que prévu. Exemple : stock 13, 1,7 vente par jour, délai 7, 3 en cours, probabilité 0,58.
- **21 faux négatifs.** La médiane de log couverture vaut 0,26 : le stock semblait suffire, mais un pic de demande a provoqué la rupture. Exemple : stock 26, 2,7 ventes par jour, promotion et saison haute, probabilité 0,29.
- **Conséquence pour l'usage.** Un faux négatif coûte plus cher, puisque c'est une rupture non anticipée. Si on veut moins de ruptures manquées, on peut abaisser le seuil, au prix de plus d'alertes. Nous gardons 0,5, qui est le seuil validé ici.

## 5. Intégration dans l'application
- `api/_lib/risque-rupture.js` applique le modèle exporté dans `modele.json` : coefficients, moyennes et écarts-types. Il n'a besoin d'aucune dépendance.
- Le test `node --test api/_lib/risque-rupture.test.js` donne **4/4 PASS**. Il vérifie notamment que le calcul JavaScript reproduit la probabilité de scikit-learn sur une ligne du test, avec un écart inférieur à 0,001.
- `GET /api/stock-risk` est réservé à l'ADMIN. Il calcule les ventes moyennes des 30 derniers jours à partir des commandes non annulées. Hypothèses par défaut : délai de 7 jours (modifiable avec `?delai=`), saison normale (`?saison=1` pour la saison haute), pas de promotion. Les commandes en cours valent 0, car l'application retire déjà le stock au moment de la commande.
- Le back-office affiche une colonne **« Stock-out risk (7 d) »** dans la liste des produits.

**Vérification réelle**, sur une instance locale isolée, le 10/12 :
- Un appel anonyme renvoie 401, un appel USER renvoie 403, un appel ADMIN renvoie 200.
- « Lampe QA » (stock 5, 30 ventes sur 30 jours) est classée **At risk à 64 %**. Avec `saison=1&delai=14`, elle monte à 89 %.
- « Cable QA » (stock 197) est classée No risk à 0 %.
- « Clavier QA » est affiché « Low stock » par l'ancienne règle d'affichage (stock 2). Le modèle le classe No risk à 1 %, car il ne se vend presque pas.
- Les preuves sont dans `preuves/` : capture du back-office et réponse JSON.
- La régression des 15 tests Xray sur la branche donne 15 PASS (`preuves/regression_15_tests.json`), et `ng test` donne 5/5.

## 6. Limites
- Le modèle est entraîné sur des **données synthétiques**. Ses performances sur la vraie boutique ne sont pas mesurées. Il faudra le réentraîner quand l'historique réel sera suffisant.
- Le délai fournisseur, les promotions et la saison ne sont pas enregistrés en base. L'API utilise donc les hypothèses par défaut décrites plus haut.
- Avec peu de ventes réelles, la plupart des produits sortent à 0 %. Le modèle signale surtout les produits qui se vendent vraiment.

## Reproduire
```bash
pip install scikit-learn numpy matplotlib
cd ia/rupture && python3 generer_donnees.py && python3 entrainer.py
node --test api/_lib/risque-rupture.test.js
```
