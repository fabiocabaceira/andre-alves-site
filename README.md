# Site do André Alves (RE/MAX) · Imogrow

Ler primeiro `docs/CONTEXTO.md`.

```bash
npm install
npm run build          # gera out/ (noindex enquanto é prévia)
npm run servir         # http://localhost:4440  (gzip como a VPS; /api/* responde 204 e mostra a lead no terminal)
npm run og             # cartões de partilha (precisa do servir a correr)
npm run fotos          # fotos de research/ → public/fotos + src/content/fotos.json
node scripts/importar-remax.mjs   # carteira real do remax.pt (fichas + fotos)
npm run testar         # confere os simuladores contra os valores de referência do kit
```

Capturas de prova: `node scripts/capturas.mjs <pasta> / /vender/ --ecras` (Chrome headless próprio, fecha no fim).
Portas do kit (websitepromax/scripts): porta-cta, porta-pagespeed (telemóvel e computador), porta-anti-template,
porta-sobras-do-molde, porta-conversao.
