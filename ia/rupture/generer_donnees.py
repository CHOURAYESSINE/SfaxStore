"""KAN-78 : génération du jeu de données SYNTHÉTIQUE « risque de rupture sous 7 jours ».

Aucune donnée réelle : chaque ligne est un produit fictif tiré au hasard (graine fixe 2026).
Variables (celles proposées par le cahier des charges, catégorie exclue, voir le rapport) :
  stock_actuel          unités en stock            entier 0..200 (loi géométrique, beaucoup de petits stocks)
  ventes_moy_jour       ventes moyennes / jour     réel 0.1..15 (log-normale)
  delai_reappro_jours   délai fournisseur          entier 1..14
  commandes_en_cours    unités réservées non expédiées  entier 0..30
  promotion             produit en promotion       0/1 (20 %)
  saison_haute          période de forte demande   0/1 (30 %)
Construction de la cible (simulation, pas une formule recopiée par le modèle) :
  horizon = min(7, délai)  (au-delà du délai, le réassort arrive et la rupture est évitée)
  demande journalière ~ Poisson(ventes_moy × (1,5 si promotion) × (1,3 si saison haute))
  rupture = 1 si la demande simulée sur l'horizon dépasse stock_actuel − commandes_en_cours.
Le tirage de Poisson ajoute un bruit réel : deux produits identiques peuvent avoir des cibles différentes.
"""
import csv, sys
import numpy as np

def generer(n=3000, graine=2026):
    rng = np.random.default_rng(graine)
    stock = np.minimum(rng.geometric(1/35, n) - 1, 200)
    ventes = np.clip(rng.lognormal(mean=0.6, sigma=0.9, size=n), 0.1, 15).round(2)
    delai = rng.integers(1, 15, n)
    en_cours = np.minimum(rng.poisson(ventes * 1.2), 30)
    promo = (rng.random(n) < 0.20).astype(int)
    saison = (rng.random(n) < 0.30).astype(int)
    horizon = np.minimum(7, delai)
    lam = ventes * np.where(promo == 1, 1.5, 1.0) * np.where(saison == 1, 1.3, 1.0)
    demande = rng.poisson(lam * horizon)
    rupture = (demande > (stock - en_cours)).astype(int)
    return [dict(stock_actuel=int(a), ventes_moy_jour=float(b), delai_reappro_jours=int(c), commandes_en_cours=int(d),
                 promotion=int(e), saison_haute=int(f), rupture_7j=int(g))
            for a, b, c, d, e, f, g in zip(stock, ventes, delai, en_cours, promo, saison, rupture)]

if __name__ == '__main__':
    lignes = generer()
    sortie = sys.argv[1] if len(sys.argv) > 1 else 'donnees_synthetiques.csv'
    with open(sortie, 'w', newline='') as f:
        w = csv.DictWriter(f, fieldnames=list(lignes[0].keys())); w.writeheader(); w.writerows(lignes)
    n1 = sum(l['rupture_7j'] for l in lignes)
    print(f'{len(lignes)} lignes, rupture=1 : {n1} ({n1/len(lignes):.1%}), rupture=0 : {len(lignes)-n1}')
