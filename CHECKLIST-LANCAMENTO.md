# Checklist de lançamento

Lista do que tem de estar feito antes de o site passar da prévia para o domínio do André.
Cada ponto diz onde se muda e como se confirma.

## 1. Indexação (robots, sitemap, canonical)

A prévia corre com `NOINDEX` ligado: o `robots.txt` diz `Disallow: /` e cada página leva `noindex`.

- Construir com `NOINDEX=0` e `SITE_URL=<domínio final>`. O `src/app/robots.ts` passa a `Allow: /` e junta o sitemap.
- Confirmar no ar: `/robots.txt` sem `Disallow`, `/sitemap.xml` com as rotas todas, e o canonical de cada página no domínio final.
- No Search Console: propriedade do domínio, sitemap enviado e indexação pedida para a home, `/imoveis/` e `/vender/`.

## 2. Número de AMI

O rodapé mostra «AMI a confirmar». O valor vive numa só constante: `agencia.ami` em `src/content/site.ts`.

- Pedir o número ao André (o remax.pt mostra 9204; os rodapés das artes dele mostram 15460).
- Trocar a constante. O rodapé e a página de privacidade leem dela.

## 3. Redes e livro de reclamações

- TikTok: o link é `@andr.alves.remax` e o Instagram é `andre_alves_remax`. Confirmar com o André qual é o TikTok real (`pessoa.tiktok`).
- Livro de Reclamações: hoje liga à página inicial do livroreclamacoes.pt. Trocar pelo endereço da entidade (RE/MAX Inn) quando o tivermos (`src/components/rodape.tsx`).

## 4. Dados dos imóveis por confirmar

- Fichas 58 e 59: o título diz um concelho e a localização diz outro.
- Ficha 68: área útil de 40 m² com 3 quartos e 2 casas de banho.
- Fichas 63 e 65: o mesmo título e a mesma área. Se forem frações diferentes, distinguir no título.
- Fichas 67 e 74 (à venda) e 69 (vendido) já não abrem no remax.pt: as fotos ficaram a 400 px. Confirmar se saíram do mercado.

## 5. Tabelas fiscais

- IMT: escalões de 2026 em `src/content/imt-2026.json`, com as fontes. Em janeiro de cada ano, trocar pelo ficheiro do ano novo.
- IRS (mais-valias): `ESCALOES_IRS` em `src/lib/calculadoras-nucleo.ts` ainda tem as taxas de 2025. Confirmar a tabela de 2026 numa fonte oficial antes de mudar.
- Euribor e spread de referência: `src/content/i18n.ts` (`prestacaoNota`). Pôr o mês e o ano dos valores.

## 6. Partilha e cartões

- Cada página tem o seu cartão 1200×630. Depois de mudar de domínio, subir `OG_VERSAO` em `src/lib/seo.tsx` para o WhatsApp não mostrar o cartão antigo.
- Testar o link da home e de uma ficha no WhatsApp antes de o André o partilhar.
