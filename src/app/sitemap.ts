import type { MetadataRoute } from 'next';
import { SITE_URL, zonas } from '@/content/site';
import { imoveis } from '@/content/imoveis';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const agora = new Date('2026-11-29');
  const par = (pt: string, en?: string, prioridade = 0.7): MetadataRoute.Sitemap => {
    const alternates = en ? { languages: { 'pt-PT': SITE_URL + pt, en: SITE_URL + en } } : undefined;
    const linhas: MetadataRoute.Sitemap = [{ url: SITE_URL + pt, lastModified: agora, priority: prioridade, alternates }];
    if (en) linhas.push({ url: SITE_URL + en, lastModified: agora, priority: prioridade - 0.2, alternates });
    return linhas;
  };
  return [
    ...par('/', '/en/', 1),
    ...par('/vender/', '/en/sell/', 0.9),
    ...par('/imoveis/', '/en/properties/', 0.9),
    ...par('/sobre/', '/en/about/', 0.7),
    ...par('/simuladores/', undefined, 0.6),
    ...par('/simuladores/credito-habitacao/', undefined, 0.6),
    ...par('/simuladores/imt/', undefined, 0.6),
    ...par('/simuladores/mais-valias/', undefined, 0.6),
    ...zonas.flatMap((z) => par(`/zonas/${z.slug}/`, undefined, 0.7)),
    // os exemplos não entram no mapa do site: só a carteira real
    ...imoveis.filter((i) => !i.exemplo).flatMap((i) => par(`/imoveis/${i.slug}/`, `/en/properties/${i.slug}/`, 0.8)),
    ...par('/privacidade/', '/en/privacy/', 0.2),
  ];
}
