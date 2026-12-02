#!/bin/bash
# Publica a prévia do site André Alves em https://tomas476.github.io/andre-alves/
# (só o build estático, sem o código-fonte). Correr a partir de qualquer pasta.
set -e
SRC=~/Desktop/Imogrow/andre-alves-site
OUT=/private/tmp/claude-501/-Users-tomasferreira/03e51a03-f331-4bd7-942b-a60b31e963b3/scratchpad/andre-gh
cd "$OUT"
touch .nojekyll
# o cartão do WhatsApp tem de apontar para a prévia, não para o domínio que ainda não existe
grep -rl "https://andrealves.imogrow.pt/" --include="*.html" . | xargs sed -i "" "s#https://andrealves.imogrow.pt/#https://tomas476.github.io/andre-alves/#g" || true
git init -q -b main 2>/dev/null || true
git add -A && git commit -qm "Prévia do site André Alves (build estático)" || true
if ! gh repo view tomas476/andre-alves >/dev/null 2>&1; then
  gh repo create tomas476/andre-alves --public --description "Prévia do site (build estático)" --source . --push
  gh api -X POST repos/tomas476/andre-alves/pages -f "source[branch]=main" -f "source[path]=/" >/dev/null
else
  git push -f "https://github.com/tomas476/andre-alves.git" main
fi
echo "Pronto: https://tomas476.github.io/andre-alves/ (demora 1 a 2 minutos a aparecer)"
