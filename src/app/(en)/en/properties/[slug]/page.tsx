import { notFound } from 'next/navigation';
import { PaginaImovel } from '@/components/paginas/pagina-imovel';
import { meta } from '@/lib/seo';
import { imoveis, imovelPorSlug } from '@/content/imoveis';

export const dynamicParams = false;
export function generateStaticParams() {
  return imoveis.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = imovelPorSlug(slug);
  if (!i) return {};
  return meta({
    titulo: `${i.titulo.en}, ${i.local} · André Alves RE/MAX`,
    descricao: `${i.titulo.en} in ${i.local}, Portugal. Book a viewing with RE/MAX consultant André Alves.`,
    caminho: `/en/properties/${i.slug}/`,
    og: `imovel-${i.slug}`,
    lang: 'en',
    alternativo: { pt: `/imoveis/${i.slug}/`, en: `/en/properties/${i.slug}/` },
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = imovelPorSlug(slug);
  if (!i) notFound();
  return <PaginaImovel lang="en" imovel={i} />;
}
