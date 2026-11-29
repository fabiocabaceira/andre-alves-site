#!/usr/bin/env node
// Servidor local do build estático (out/), com pedidos parciais (o Safari precisa deles para vídeo) e gzip nos
// textos, como o Caddy da VPS: sem compressão, o Lighthouse local dá um LCP de telemóvel falso (6 s em vez de ~2 s).
//   node scripts/servir.ts out 4440
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { createGzip } from 'node:zlib';
const raiz = process.argv[2] || 'out';
const porta = +(process.argv[3] || 4440);
const tipos: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml' };
createServer((req, res) => {
  // /api/lead e /api/evento: na VPS vão para o CRM; aqui respondem 204 e aparecem no terminal, para testar
  if (req.method === 'POST' && req.url?.startsWith('/api/')) {
    let corpo = '';
    req.on('data', (c: Buffer) => (corpo += c));
    req.on('end', () => { console.log(`[${new Date().toISOString()}] ${req.url} ${corpo.slice(0, 600)}`); res.writeHead(204).end(); });
    return;
  }
  const p = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname);
  let f = normalize(join(raiz, p));
  if (!f.startsWith(normalize(raiz))) { res.writeHead(403).end(); return; }
  if (existsSync(f) && statSync(f).isDirectory()) {
    if (!p.endsWith('/')) { res.writeHead(308, { Location: p + '/' }).end(); return; }
    f = join(f, 'index.html');
  } else if (!existsSync(f) && existsSync(f + '.html')) f += '.html';
  if (!existsSync(f)) { const n = join(raiz, '404.html'); res.writeHead(404, { 'Content-Type': tipos['.html'] }); if (existsSync(n)) createReadStream(n).pipe(res); else res.end('404'); return; }
  const st = statSync(f);
  const h: Record<string, string> = { 'Content-Type': tipos[extname(f)] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache' };
  const r = req.headers.range && /bytes=(\d*)-(\d*)/.exec(req.headers.range);
  if (r) {
    const a = r[1] ? +r[1] : 0, b = r[2] ? +r[2] : st.size - 1;
    res.writeHead(206, { ...h, 'Content-Range': `bytes ${a}-${b}/${st.size}`, 'Content-Length': b - a + 1 });
    createReadStream(f, { start: a, end: b }).pipe(res);
  } else if (/^(text|application\/(json|xml)|image\/svg)/.test(h['Content-Type']) && /gzip/.test(req.headers['accept-encoding'] || '')) {
    res.writeHead(200, { ...h, 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' });
    createReadStream(f).pipe(createGzip({ level: 6 })).pipe(res);
  } else { res.writeHead(200, { ...h, 'Content-Length': st.size }); createReadStream(f).pipe(res); }
}).listen(porta, () => console.log(`a servir ${raiz} em http://localhost:${porta}/`));
