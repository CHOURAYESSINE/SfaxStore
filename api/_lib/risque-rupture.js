// KAN-78 : prédiction du risque de rupture sous 7 jours (régression logistique entraînée dans ia/rupture/).
// Le calcul des variables doit rester identique à variables() dans ia/rupture/entrainer.py.
const modele = require('../../ia/rupture/modele.json');

function variables(e) {
  const stock = Number(e.stock_actuel), ventes = Number(e.ventes_moy_jour), enCours = Number(e.commandes_en_cours);
  const horizon = Math.min(7, Number(e.delai_reappro_jours));
  const net = Math.max(stock - enCours, 0);
  return [stock, ventes, horizon, enCours, Number(e.promotion), Number(e.saison_haute), Math.log1p(net) - Math.log(ventes * horizon + 0.01)];
}

function predire(e) {
  const x = variables(e);
  if (x.some(v => !Number.isFinite(v))) throw Object.assign(new Error('Invalid stock-risk input.'), { status: 400 });
  const z = x.reduce((s, v, i) => s + modele.coefficients[i] * (v - modele.moyennes[i]) / modele.ecarts_types[i], modele.ordonnee);
  const probabilite = 1 / (1 + Math.exp(-z));
  return { probabilite: Math.round(probabilite * 1000) / 1000, risque: probabilite >= modele.seuil ? 1 : 0 };
}

module.exports = { predire, variables, modele };
