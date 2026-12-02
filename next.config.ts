import type { NextConfig } from 'next';

/**
 * Site estático (output: export): HTML puro servido pela VPS (caddy_proxy) ou por qualquer servidor.
 * trailingSlash: como o do Tomás Marques, os links partilhados terminam em «/».
 * O painel de imóveis (o do Marques, com servidor) entra numa segunda fase; até lá a carteira vive em src/content.
 */
const nextConfig: NextConfig = {
  output: 'export',
  // prévia no GitHub Pages: BASE_PATH=/andre-alves npm run build
  basePath: process.env.BASE_PATH || '',
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  // duas raízes (PT e EN): a 404 do site inteiro vive em app/global-not-found.tsx
  experimental: { globalNotFound: true },
};

export default nextConfig;
