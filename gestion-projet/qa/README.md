# Exécution automatisée des tests Xray (instance locale)

À n'utiliser **que sur une base de test locale**, jamais sur la production.

```bash
npm ci && npx ng build                       # build Angular
export QA_DATABASE_URL="postgresql://postgres@localhost:5433/sfaxqa"   # base locale vide
export DATABASE_URL="$QA_DATABASE_URL" QA_ADMIN_PASSWORD="<admin de test, choisi localement>" QA_USER_PASSWORD="<client de test, 8 caractères min.>"
node gestion-projet/qa/server.js "$PWD" 4300 &   # sert dist/ + api/index.js comme Vercel
gestion-projet/qa/seed.sh 4300                    # préconditions P1–P3 (Clavier QA, comptes de test)
npm i -g playwright && npx playwright install chromium
node gestion-projet/qa/run.js http://localhost:4300 ./preuves        # 15 tests, captures + results.json
node gestion-projet/qa/run.js http://localhost:4300 ./preuves T12    # un seul test
```
Chaque test écrit PASS ou FAIL selon ce qui est réellement lu à l'écran, et une capture dans le dossier de preuves.
