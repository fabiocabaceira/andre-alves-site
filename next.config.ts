import type { NextConfig } from 'next';

/**
 * Site estático (output: export): HTML puro servido pela VPS (caddy_proxy) ou por qualquer servidor.
 * trailingSlash: como o do Tomás Marques, os links partilhados terminam em «/».
 * O painel de imóveis (o do Marques, com servidor) entra numa segunda fase; até lá a carteira vive em src/content.
 */
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
