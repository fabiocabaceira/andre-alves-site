import { notFound } from 'next/navigation';
import { PaginaZona } from '@/components/paginas/pagina-zona';
import { meta } from '@/lib/seo';
import { zonas } from '@/content/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return zonas.map((z) => ({ zona: z.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ zona: string }> }) {
  const { zona } = await params;
  const z = zonas.find((x) => x.slug === zona);
  if (!z) return {};
  return meta({
    titulo: `Vender casa em ${z.nome} · André Alves RE/MAX`,
    descricao: `Consultor RE/MAX em ${z.nome}. Peça a avaliação da sua casa ao André Alves e veja os imóveis à venda na zona.`,
    caminho: `/zonas/${z.slug}/`,
    og: `zona-${z.slug}`,
  });
}

export default async function Page({ params }: { params: Promise<{ zona: string }> }) {
  const { zona } = await params;
  const z = zonas.find((x) => x.slug === zona);
  if (!z) notFound();
  return <PaginaZona zona={z} />;
}
