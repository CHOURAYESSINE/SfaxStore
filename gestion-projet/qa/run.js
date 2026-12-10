// Exécution réelle des 15 tests Xray (KAN-20..34) sur l'instance locale.
const { chromium } = require('playwright');
const fs = require('fs');
const BASE = process.argv[2] || 'http://localhost:4300';
const OUT = process.argv[3] || '/tmp/qa/ev';
const only = process.argv[4] ? process.argv[4].split(',') : null;
const ADMIN = { email: 'admin.qa@example.test', password: process.env.QA_ADMIN_PASSWORD };
const USER = { email: 'client.qa@example.test', password: process.env.QA_USER_PASSWORD };
const SHIP = { fullName: 'Test Client', email: 'client@example.test', phone: '20000000', address: '10 rue Test', city: 'Sfax', country: 'Tunisie' };
const results = [];
const rec = (id, story, obtained, pass, shot) => { results.push({ id, story, obtained, status: pass ? 'PASS' : 'FAIL', shot }); console.log(id, pass ? 'PASS' : 'FAIL', '|', obtained); };
const productId = async (page, name) => (await (await page.request.get(BASE + '/api/products?search=' + encodeURIComponent(name))).json())[0];

async function signIn(page, u) {
  await page.goto(BASE + '/sign-in');
  await page.fill('input[type=email]', u.email);
  await page.fill('input[type=password]', u.password);
  await page.locator('button[type=submit], button:has-text("Sign in")').last().click();
  await page.waitForTimeout(1500);
}
async function signOut(page) { await page.evaluate(() => localStorage.clear()); }
async function addToCart(page, name, qty = 1) {
  const p = await productId(page, name);
  await page.goto(BASE + '/products/' + p.id); await page.waitForTimeout(800);
  for (let i = 0; i < qty; i++) { await page.locator('button:has-text("Add to cart"), button:has-text("Add To Cart")').first().click(); await page.waitForTimeout(300); }
  return p;
}
async function fillShipping(page, zip) {
  await page.goto(BASE + '/checkout'); await page.waitForTimeout(800);
  for (const [k, v] of Object.entries({ ...SHIP, zipCode: zip })) {
    const el = page.locator(`[formControlName=${k}]`);
    if (await el.evaluate(e => e.tagName) === 'SELECT') await el.selectOption({ label: v });
    else if (await el.evaluate(e => e.readOnly)) continue; // Pays fixé à « Tunisia » par l'application
    else await el.fill(v);
  }
  await page.locator('[formControlName=zipCode]').blur();
  await page.waitForTimeout(300);
}

const tests = {
  T01: async (page) => {
    await page.goto(BASE + '/'); await page.waitForTimeout(1000);
    await page.fill('#search-navbar', 'Clavier QA'); await page.press('#search-navbar', 'Enter'); await page.waitForTimeout(1000);
    const found = await page.locator('text=/product\\(s\\) found/').innerText();
    const names = (await page.locator('a[href^="/products/"]').allInnerTexts()).map(t => t.split('\n')[0].trim());
    const shot = `${OUT}/T01.png`; await page.screenshot({ path: shot });
    rec('KAN-20 T01', 'KAN-8', `« ${found} », produits affichés : ${names.join(', ') || '(aucun titre lu)'}`, /^1 product/.test(found) && names.length === 1 && /Clavier QA/.test(names[0]), shot);
  },
  T02: async (page) => {
    await page.goto(BASE + '/'); await page.waitForTimeout(1000);
    await page.fill('#search-navbar', 'Clavier QA'); await page.press('#search-navbar', 'Enter'); await page.waitForTimeout(1000);
    const card = await page.locator('a[href^="/products/"]').first().innerText();
    await page.locator('a[href^="/products/"]').first().click(); await page.waitForTimeout(1000);
    const h = await page.locator('h1').first().innerText(); const body = await page.locator('main, body').first().innerText();
    const price = (body.match(/[\d.,]+\s*(D|TND)/) || [''])[0];
    const shot = `${OUT}/T02.png`; await page.screenshot({ path: shot });
    rec('KAN-21 T02', 'KAN-9', `Catalogue : « ${card.replace(/\s+/g, ' ').trim()} » ; fiche : « ${h} », prix ${price}`, /Clavier QA/.test(h) && /100/.test(price) && card.includes(price.replace(/\s+/g, ' ').trim().split(' ')[0]), shot);
  },
  T03: async (page) => {
    const p = await productId(page, 'Clavier QA');
    await page.goto(BASE + '/products/' + p.id); await page.waitForTimeout(800);
    await page.locator('button[title="Add to favorites"]').first().click(); await page.waitForTimeout(500);
    await page.goto(BASE + '/favorites'); await page.reload(); await page.waitForTimeout(1000);
    const txt = await page.locator('body').innerText();
    const shot = `${OUT}/T03.png`; await page.screenshot({ path: shot });
    rec('KAN-22 T03', 'KAN-10', /Clavier QA/.test(txt) ? 'Après rechargement de /favorites, « Clavier QA » est présent.' : 'Après rechargement, « Clavier QA » absent des favoris.', /Clavier QA/.test(txt), shot);
  },
  T04: async (page) => {
    await addToCart(page, 'Clavier QA', 1);
    await page.goto(BASE + '/cart'); await page.waitForTimeout(1000);
    const row = page.locator('div.rounded-lg.border:has(button[title])').first();
    const before = await row.locator('input').inputValue();
    await row.locator('button').first().click(); await page.waitForTimeout(500);
    const after = await row.locator('input').inputValue();
    const line = (await row.innerText()).replace(/\s+/g, ' ');
    const shot = `${OUT}/T04.png`; await page.screenshot({ path: shot });
    rec('KAN-23 T04', 'KAN-11', `Quantité ${before}, clic sur « − » : quantité ${after}. Ligne : ${line.match(/[\d.]+ D/g)?.join(' / ')}`, before === '1' && after === '1' && /100\.00 D/.test(line), shot);
  },
  T05: async (page) => {
    await addToCart(page, 'Clavier QA', 1);
    await page.goto(BASE + '/cart'); await page.waitForTimeout(1000);
    const row = page.locator('div.rounded-lg.border:has(input[disabled])').first();
    const plus = row.locator('input[disabled] + button');
    await plus.click(); await page.waitForTimeout(400); // précondition : passer de 1 à 2
    await plus.click(); await page.waitForTimeout(400);
    const q3 = await row.locator('input').inputValue();
    if (await plus.isEnabled()) { await plus.click(); await page.waitForTimeout(400); }
    const q = await row.locator('input').inputValue();
    const disabled = await plus.isDisabled(); const title = await plus.getAttribute('title');
    const line = (await row.innerText()).replace(/\s+/g, ' ');
    const shot = `${OUT}/T05.png`; await page.screenshot({ path: shot });
    rec('KAN-24 T05', 'KAN-11', `Panier à 2, clic + : quantité ${q3} ; nouveau clic : quantité ${q}, bouton + ${disabled ? 'désactivé' : 'actif'} (« ${title} »), montants ligne : ${line.match(/[\d.]+ D|\d+ × [\d.]+ D/g)?.join(' / ')}`, q === '3' && disabled && /300\.00 D/.test(line), shot);
  },
  T06: async (page) => {
    await addToCart(page, 'Clavier QA', 1); await fillShipping(page, '3000');
    const invalid = await page.locator('.border-red-500').count();
    const btn = page.locator('button:has-text("Continue to Payment")');
    const enabled = await btn.isEnabled();
    const shot = `${OUT}/T06.png`; await page.screenshot({ path: shot, fullPage: true });
    await btn.click(); await page.waitForTimeout(600);
    const step2 = await page.locator('button:has-text("Complete Order")').count();
    rec('KAN-25 T06', 'KAN-12', `Code postal 3000 : ${invalid} champ invalide, « Continue to Payment » ${enabled ? 'actif' : 'inactif'}, étape paiement ${step2 ? 'affichée' : 'non affichée'}`, invalid === 0 && enabled && step2 > 0, shot);
  },
  T07: async (page) => {
    await addToCart(page, 'Clavier QA', 1); await fillShipping(page, '300');
    const msg = await page.locator('#zipCode ~ p, p.text-red-500').allInnerTexts();
    await page.locator('button:has-text("Continue to Payment")').click({ trial: false }).catch(() => {}); await page.waitForTimeout(500);
    const step2 = await page.locator('button:has-text("Complete Order")').count();
    const shot = `${OUT}/T07.png`; await page.screenshot({ path: shot, fullPage: true });
    rec('KAN-26 T07', 'KAN-12', `Code postal 300 : message « ${msg.join(' | ')} », ${step2 ? 'passage au paiement' : 'reste à la livraison'}`, msg.length > 0 && step2 === 0, shot);
  },
  T08: async (page) => {
    await signIn(page, USER); await addToCart(page, 'Clavier QA', 1); await fillShipping(page, '3000');
    await page.locator('button:has-text("Continue to Payment")').click(); await page.waitForTimeout(500);
    await page.locator('button:has-text("Complete Order")').click(); await page.waitForTimeout(2500);
    const url = page.url(); const txt = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
    const m = txt.match(/Order #\d+[^.]*\./); const shot = `${OUT}/T08.png`; await page.screenshot({ path: shot });
    await page.goto(BASE + '/orders'); await page.waitForTimeout(1200);
    const hist = (await page.locator('article').first().innerText().catch(() => '')).replace(/\s+/g, ' ');
    const shot2 = `${OUT}/T08_historique.png`; await page.screenshot({ path: shot2 });
    rec('KAN-27 T08', 'KAN-13', `URL ${url.replace(BASE, '')}, « ${m ? m[0] : '?'} » ; historique : « ${hist.slice(0, 90)} »`, /PaymentSuccess/.test(url) && !!m && /Order #/.test(hist), shot + ' ; ' + shot2);
  },
  T09: async (page) => {
    await signIn(page, USER);
    const url = page.url(); await page.goto(BASE + '/orders'); await page.waitForTimeout(1000);
    const h = await page.locator('h1').first().innerText(); const shot = `${OUT}/T09.png`; await page.screenshot({ path: shot });
    rec('KAN-28 T09', 'KAN-14', `Après connexion : URL ${url.replace(BASE, '') || '/'} ; /orders affiche « ${h} »`, !/sign-in/.test(url) && /My Orders/.test(h) && !/sign-in/.test(page.url()), shot);
  },
  T10: async (page) => {
    await signIn(page, { email: USER.email, password: 'Erreur-QA-2026!' });
    const err = (await page.locator('p.text-red-700').allInnerTexts()).join(' | ');
    const shot = `${OUT}/T10.png`; await page.screenshot({ path: shot });
    await page.goto(BASE + '/orders'); await page.waitForTimeout(800);
    rec('KAN-29 T10', 'KAN-14', `Message « ${err} » ; /orders redirige vers ${page.url().replace(BASE, '')}`, err.length > 0 && /sign-in/.test(page.url()), shot);
  },
  T11: async (page) => {
    await signIn(page, USER); await page.goto(BASE + '/orders'); await page.waitForTimeout(1000);
    const before = (await page.locator('article').first().innerText()).replace(/\s+/g, ' ');
    await signOut(page); await signIn(page, USER); await page.goto(BASE + '/orders'); await page.waitForTimeout(1000);
    const after = (await page.locator('article').first().innerText()).replace(/\s+/g, ' ');
    const id = before.match(/Order #\d+/)?.[0], tot = before.match(/Total: [\d.]+ D/)?.[0];
    const shot = `${OUT}/T11.png`; await page.screenshot({ path: shot });
    rec('KAN-30 T11', 'KAN-15', `Avant : ${id}, ${tot} ; après reconnexion : ${after.match(/Order #\d+/)?.[0]}, ${after.match(/Total: [\d.]+ D/)?.[0]}`, !!id && after.includes(id) && after.includes(tot), shot);
  },
  T12: async (page) => {
    await signIn(page, USER); await page.goto(BASE + '/orders'); await page.waitForTimeout(1000);
    const art = (await page.locator('article').first().innerText()).replace(/\s+/g, ' ');
    const shot = `${OUT}/T12.png`; await page.screenshot({ path: shot });
    const ok = /10 rue Test/.test(art) && /3000/.test(art) && /Sfax/.test(art);
    rec('KAN-31 T12', 'KAN-16', ok ? `Adresse visible : « ${art.match(/Delivery address.*Tunisie/)?.[0] || art.slice(0, 120)} »` : `Commande affichée sans adresse : « ${art.slice(0, 120)} »`, ok, shot);
  },
  T13: async (page) => {
    await signIn(page, USER); await page.goto(BASE + '/admin/dashboard'); await page.waitForTimeout(1200);
    const txt = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
    const shot = `${OUT}/T13.png`; await page.screenshot({ path: shot });
    rec('KAN-32 T13', 'KAN-17', `Session USER sur /admin/dashboard : URL ${page.url().replace(BASE, '')}, « ${txt.match(/Access denied/i)?.[0] || ''} ${txt.match(/Unauthorized area/)?.[0] || ''} »`, /unauthorized/.test(page.url()), shot);
  },
  T14: async (page) => {
    await signIn(page, ADMIN); await page.goto(BASE + '/admin/products'); await page.waitForTimeout(1200);
    const name = 'Tapis de souris QA ' + Date.now().toString().slice(-4);
    await page.locator('button:has-text("Add"), button:has-text("New")').first().click(); await page.waitForTimeout(400);
    await page.fill('[formControlName=name]', name);
    await page.selectOption('[formControlName=categoryId]', { label: 'Accessoires QA' });
    await page.fill('[formControlName=price]', '25'); await page.fill('[formControlName=stock]', '10');
    await page.fill('[formControlName=imageUrl]', 'https://example.test/tapis.png');
    await page.fill('[formControlName=description]', 'Produit créé par le test T14');
    await page.locator('form button[type=submit]').click(); await page.waitForTimeout(1500);
    const row = (await page.locator(`tr:has-text("${name}")`).first().innerText().catch(() => '')).replace(/\s+/g, ' ');
    const shot = `${OUT}/T14.png`; await page.screenshot({ path: shot, fullPage: true });
    rec('KAN-33 T14', 'KAN-18', row ? `Ligne créée : « ${row} »` : 'Produit absent de la liste après enregistrement', /Accessoires QA/.test(row) && /25/.test(row), shot);
  },
  T15: async (page) => {
    await signIn(page, ADMIN); await page.goto(BASE + '/admin/orders'); await page.waitForTimeout(1500);
    const row = (await page.locator('tbody tr').first().innerText()).replace(/\s+/g, ' ');
    const status = await page.locator('tbody tr select').first().evaluate(e => e.options[e.selectedIndex]?.text);
    const shot = `${OUT}/T15.png`; await page.screenshot({ path: shot, fullPage: true });
    rec('KAN-34 T15', 'KAN-19', `Ligne : « ${row.slice(0, 110)} », statut sélectionné ${status}`, /#\d+/.test(row) && !!status, shot);
  },
};
(async () => {
  const browser = await chromium.launch();
  for (const [k, fn] of Object.entries(tests)) {
    if (only && !only.includes(k)) continue;
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    await ctx.route(u => !u.href.startsWith(BASE), r => r.abort());
    const page = await ctx.newPage(); page.setDefaultTimeout(8000);
    try { await fn(page); } catch (e) { console.log(k, 'ERREUR SCRIPT', e.message.split('\n')[0]); await page.screenshot({ path: `${OUT}/${k}_err.png` }); }
    await ctx.close();
  }
  await browser.close();
  fs.writeFileSync(`${OUT}/results.json`, JSON.stringify(results, null, 1));
})();
