// KAN-78 : node --test api/_lib/risque-rupture.test.js
const test = require('node:test');
const assert = require('node:assert');
const { predire, modele } = require('./risque-rupture');

test('reproduit la probabilité calculée par scikit-learn sur une ligne du jeu de test', () => {
  const r = predire(modele.controle.entree);
  assert.ok(Math.abs(r.probabilite - modele.controle.proba_attendue) < 0.001, `${r.probabilite} vs ${modele.controle.proba_attendue}`);
});
test('stock vide et ventes soutenues : risque de rupture', () => {
  assert.strictEqual(predire({ stock_actuel: 0, ventes_moy_jour: 3, delai_reappro_jours: 7, commandes_en_cours: 0, promotion: 0, saison_haute: 0 }).risque, 1);
});
test('stock couvrant plusieurs semaines : pas de risque', () => {
  assert.strictEqual(predire({ stock_actuel: 150, ventes_moy_jour: 1, delai_reappro_jours: 7, commandes_en_cours: 0, promotion: 0, saison_haute: 0 }).risque, 0);
});
test('entrée invalide refusée', () => {
  assert.throws(() => predire({ stock_actuel: 'abc', ventes_moy_jour: 1, delai_reappro_jours: 7, commandes_en_cours: 0, promotion: 0, saison_haute: 0 }));
});
