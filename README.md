# Site do André Alves (RE/MAX) · Imogrow

Ler primeiro `docs/CONTEXTO.md`.

```bash
npm install
npm run build          # gera out/ (noindex enquanto é prévia)
npm run servir         # http://localhost:4440  (gzip como a VPS; /api/* responde 204 e mostra a lead no terminal)
npm run og             # cartões de partilha (precisa do servir a correr)
npm run fotos          # fotos de research/ → public/fotos + src/content/fotos.json
node scripts/importar-remax.ts   # carteira real do remax.pt (fichas + fotos)
npm run testar         # confere os simuladores contra os valores de referência do kit
npm run tipos          # confere os tipos dos scripts (tsconfig.scripts.json)
```

Tudo em TypeScript: os scripts são `.ts` e correm direto no Node 25 (sem enum, namespace nem parameter properties;
entre scripts importa-se com a extensão `.ts`). Só o `postcss.config.mjs` fica em `.mjs`, porque o Next o pede assim.

Capturas de prova: `node scripts/capturas.ts <pasta> / /vender/ --ecras` (Chrome headless próprio, fecha no fim).
Portas do kit (websitepromax/scripts): porta-cta, porta-pagespeed (telemóvel e computador), porta-anti-template,
porta-sobras-do-molde, porta-conversao.
