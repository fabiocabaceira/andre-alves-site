#!/bin/bash
# Publica a prévia v8 «cores» do site André Alves em https://tomas476.github.io/andre-alves-cores/
# (só o build estático, sem o código-fonte), para o Tomás comparar com a branca (tomas476.github.io/andre-alves/).
# Correr a partir de qualquer pasta. Se o build da prévia já não existir (o scratchpad limpa-se), refaz-o a partir do
# ramo v8-cores: build com BASE_PATH, cópia, prefixo dos caminhos da raiz e domínio da prévia no cartão de partilha.
set -e
SRC=~/Desktop/Imogrow/andre-alves-site
OUT=/private/tmp/claude-501/-Users-tomasferreira/03e51a03-f331-4bd7-942b-a60b31e963b3/scratchpad/andre-gh-cores
REPO=tomas476/andre-alves-cores
URL=https://tomas476.github.io/andre-alves-cores/
if [ ! -f "$OUT/index.html" ]; then
  cd "$SRC"
  BASE_PATH=/andre-alves-cores npm run build
  mkdir -p "$(dirname "$OUT")" && rm -rf "$OUT" && cp -R out "$OUT"
  node scripts/prefixar-previa.mjs "$OUT" /andre-alves-cores "$URL"
  npm run build >/dev/null # repõe o out/ normal (sem base) para o servidor local
fi
cd "$OUT"
touch .nojekyll
# o cartão do WhatsApp tem de apontar para a prévia, não para o domínio que ainda não existe
grep -rl "https://andrealves.imogrow.pt/" --include="*.html" . | xargs sed -i "" "s#https://andrealves.imogrow.pt/#${URL}#g" || true
git init -q -b main 2>/dev/null || true
git add -A && git commit -qm "Prévia v8 cores do site André Alves (build estático)" || true
if ! gh repo view "$REPO" >/dev/null 2>&1; then
  gh repo create "$REPO" --public --description "Prévia v8 cores (build estático)" --source . --push
  gh api -X POST "repos/$REPO/pages" -f "source[branch]=main" -f "source[path]=/" >/dev/null
else
  git push -f "https://github.com/$REPO.git" main
fi
echo "Pronto: $URL (demora 1 a 2 minutos a aparecer)"
