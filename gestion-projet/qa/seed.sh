#!/bin/bash
# Réinitialise la base de test locale et crée les données des préconditions Xray
set -e
PORT=$1; export DATABASE_URL="${QA_DATABASE_URL:?définir QA_DATABASE_URL (base de test locale, jamais la prod)}" ADMIN_EMAIL=admin.qa@example.test ADMIN_PASSWORD="${QA_ADMIN_PASSWORD:?définir QA_ADMIN_PASSWORD}"; : "${QA_USER_PASSWORD:?définir QA_USER_PASSWORD}"
case "$DATABASE_URL" in *localhost*|*127.0.0.1*|*host=/*) ;; *) echo "Refus : seed.sh ne tourne que sur une base locale." >&2; exit 1;; esac
psql -q "$DATABASE_URL" -c "DROP SCHEMA IF EXISTS sfaxstore CASCADE"
(cd "$(dirname "$0")/../.." && node scripts/init-db.js)
B=localhost:$PORT/api
AT=$(curl -s -XPOST $B/auth/login -H 'content-type: application/json' -d "{\"email\":\"$ADMIN_EMAIL\",\"password\":\"$ADMIN_PASSWORD\"}" | jq -r .token)
CAT=$(curl -s -XPOST $B/categories -H "authorization: Bearer $AT" -H 'content-type: application/json' -d '{"name":"Accessoires QA","description":"Catégorie de test"}' | jq .id)
curl -s -XPOST $B/products -H "authorization: Bearer $AT" -H 'content-type: application/json' -d "{\"name\":\"Clavier QA\",\"description\":\"Produit repère\",\"price\":100,\"stock\":3,\"imageUrl\":\"https://example.test/clavier-qa.png\",\"categoryId\":$CAT}" | jq -c '{id,name,price,stock}'
curl -s -XPOST $B/auth/register -H 'content-type: application/json' -d '{"name":"Test Client","email":"client.qa@example.test","password":"'"$QA_USER_PASSWORD"'"}' | jq -c '.user|{email,role}'
