"""KAN-78 : entraînement et validation du classifieur « risque de rupture sous 7 jours ».

Protocole : séparation stratifiée 70 % entraînement / 30 % test (graine 42), standardisation apprise
sur l'entraînement seul, régression logistique, seuil 0,5. Le jeu de test n'est utilisé qu'une fois,
pour les métriques finales. Référence : règle simple à seuil « stock net < ventes moyennes × horizon ».
Sorties : modele.json (utilisé par l'API), metriques.json, matrices_confusion.png.
"""
import csv, json, math
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score, accuracy_score

NOMS = ['stock_actuel', 'ventes_moy_jour', 'horizon_jours', 'commandes_en_cours', 'promotion', 'saison_haute', 'log_couverture']

def variables(l):
    """Même calcul que api/stock-risk.js (à garder synchronisés)."""
    stock, ventes, en_cours = float(l['stock_actuel']), float(l['ventes_moy_jour']), float(l['commandes_en_cours'])
    horizon = min(7.0, float(l['delai_reappro_jours']))
    net = max(stock - en_cours, 0.0)
    return [stock, ventes, horizon, en_cours, float(l['promotion']), float(l['saison_haute']),
            math.log1p(net) - math.log(ventes * horizon + 0.01)]

def regle_seuil(l):
    return int(float(l['stock_actuel']) - float(l['commandes_en_cours']) < float(l['ventes_moy_jour']) * min(7, int(l['delai_reappro_jours'])))

def mesures(y, p):
    tn, fp, fn, tp = confusion_matrix(y, p, labels=[0, 1]).ravel()
    return dict(matrice={'VN': int(tn), 'FP': int(fp), 'FN': int(fn), 'VP': int(tp)},
                precision_rupture=round(precision_score(y, p), 3), rappel_rupture=round(recall_score(y, p), 3),
                f1_rupture=round(f1_score(y, p), 3), exactitude=round(accuracy_score(y, p), 3))

lignes = list(csv.DictReader(open('donnees_synthetiques.csv')))
X = np.array([variables(l) for l in lignes]); y = np.array([int(l['rupture_7j']) for l in lignes])
idx = np.arange(len(lignes))
i_train, i_test = train_test_split(idx, test_size=0.30, stratify=y, random_state=42)
assert not set(i_train) & set(i_test)

scaler = StandardScaler().fit(X[i_train])
modele = LogisticRegression(max_iter=1000).fit(scaler.transform(X[i_train]), y[i_train])
proba = modele.predict_proba(scaler.transform(X[i_test]))[:, 1]
pred = (proba >= 0.5).astype(int)
base = np.array([regle_seuil(lignes[i]) for i in i_test])

res = {'jeu': {'total': len(y), 'entrainement': len(i_train), 'test': len(i_test),
               'part_rupture_entrainement': round(y[i_train].mean(), 3), 'part_rupture_test': round(y[i_test].mean(), 3)},
       'modele_test': mesures(y[i_test], pred), 'regle_seuil_test': mesures(y[i_test], base),
       'modele_entrainement': mesures(y[i_train], modele.predict(scaler.transform(X[i_train])))}

# Analyse des erreurs du modèle sur le test
def profil(masque):
    sel = [lignes[i] for i in i_test[masque]]
    if not sel: return {'nombre': 0}
    cov = [variables(l)[6] for l in sel]
    return {'nombre': len(sel), 'part_promotion': round(np.mean([int(l['promotion']) for l in sel]), 2),
            'part_saison_haute': round(np.mean([int(l['saison_haute']) for l in sel]), 2),
            'log_couverture_mediane': round(float(np.median(cov)), 2),
            'part_proche_seuil(|log_couverture|<0.3)': round(float(np.mean(np.abs(cov) < 0.3)), 2),
            'exemples': [{k: sel[j][k] for k in ['stock_actuel', 'ventes_moy_jour', 'delai_reappro_jours', 'commandes_en_cours', 'promotion', 'saison_haute']}
                         | {'proba': round(float(proba[np.where(masque)[0][j]]), 2)} for j in range(min(3, len(sel)))]}
res['faux_positifs'] = profil((pred == 1) & (y[i_test] == 0))
res['faux_negatifs'] = profil((pred == 0) & (y[i_test] == 1))
res['coefficients_standardises'] = {n: round(float(c), 3) for n, c in zip(NOMS, modele.coef_[0])}

json.dump({'version': 'KAN-78-1', 'variables': NOMS, 'moyennes': scaler.mean_.round(6).tolist(), 'ecarts_types': scaler.scale_.round(6).tolist(),
           'coefficients': modele.coef_[0].round(6).tolist(), 'ordonnee': round(float(modele.intercept_[0]), 6), 'seuil': 0.5,
           'controle': {'entree': lignes[int(i_test[0])], 'proba_attendue': round(float(proba[0]), 6)}},
          open('modele.json', 'w'), indent=1, ensure_ascii=False)
json.dump(res, open('metriques.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps(res, indent=1, ensure_ascii=False))

try:
    import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
    fig, axes = plt.subplots(1, 2, figsize=(9, 4))
    for ax, (titre, m) in zip(axes, [('Régression logistique', res['modele_test']), ('Règle à seuil', res['regle_seuil_test'])]):
        mat = np.array([[m['matrice']['VN'], m['matrice']['FP']], [m['matrice']['FN'], m['matrice']['VP']]])
        ax.imshow(mat, cmap='Blues')
        for (r, c), v in np.ndenumerate(mat): ax.text(c, r, v, ha='center', va='center', fontsize=14, color='black' if v < mat.max() * 0.6 else 'white')
        ax.set_xticks([0, 1], ['Prédit 0', 'Prédit 1']); ax.set_yticks([0, 1], ['Réel 0', 'Réel 1'])
        ax.set_title(f"{titre}\nP={m['precision_rupture']} R={m['rappel_rupture']} F1={m['f1_rupture']}")
    fig.suptitle(f"Test : {len(i_test)} produits synthétiques (classe 1 = rupture sous 7 jours)"); fig.tight_layout()
    fig.savefig('matrices_confusion.png', dpi=150)
except ImportError:
    print('matplotlib absent : pas de figure')
