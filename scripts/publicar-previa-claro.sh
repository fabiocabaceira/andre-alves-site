#!/bin/bash
# Publica a prévia v10 clara do site André Alves em https://tomas476.github.io/andre-alves-claro/
# (só o build estático, sem o código-fonte). Correr a partir de qualquer pasta, dentro do ramo v10-claro.
# Build com BASE_PATH, cópia, prefixo dos caminhos, cartão de partilha «capa de revista» clara e envio.
set -e
SRC="$(cd "$(dirname "$0")/.." && pwd)"
OUT=${OUT:-/private/tmp/claude-501/s/767343893258/scratchpad/andre-gh-claro}
REPO=tomas476/andre-alves-claro
URL=https://tomas476.github.io/andre-alves-claro/
cd "$SRC"
BASE_PATH=/andre-alves-claro npm run build >/dev/null
TMP=$(mktemp -d); cp -R out/. "$TMP/"
node scripts/prefixar-previa.mjs "$TMP" /andre-alves-claro "$URL"
cp previa-partilha/capa-clara-v11.jpg "$TMP/og/capa-clara-v11.jpg"
grep -rl "og/home-v1.jpg" --include='*.html' --include='*.txt' "$TMP" | xargs sed -i "" "s#og/home-v1.jpg#og/capa-clara-v11.jpg#g"
touch "$TMP/.nojekyll"
npm run build >/dev/null # repõe o out/ normal (sem base) para o servidor local
if [ ! -d "$OUT/.git" ]; then git clone -q "https://github.com/$REPO.git" "$OUT"; fi
find "$OUT" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -R "$TMP/." "$OUT/"; rm -rf "$TMP"
cd "$OUT" && git add -A && git commit -qm "${1:-Prévia v10 clara}" && git push -q
echo "Pronto: $URL (1 a 2 minutos a aparecer)"
