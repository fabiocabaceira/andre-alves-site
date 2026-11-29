'use client';
import { useEffect, useRef, useState } from 'react';
import { Marca } from './marca';
import { IconeWhatsApp } from './icones';
import { dicionarios, rotas, type Lang } from '@/content/i18n';
import { pessoa } from '@/content/site';
import { waHref } from '@/lib/origem';

type Props = { lang: Lang; abrir?: boolean; atual?: string; alternativa?: string };

export function SiteNav({ lang, abrir = false, atual, alternativa }: Props) {
  const t = dicionarios[lang];
  const r = rotas[lang];
  const nav = useRef<HTMLElement>(null);
  const marca = useRef<HTMLAnchorElement>(null);
  const [aberto, setAberto] = useState(false);

  // a abertura corre só em CSS (o --dx vem do CSS); aqui só se salta com um toque ou uma tecla
  useEffect(() => {
    if (!abrir || !nav.current) return;
    const el = nav.current;
    const saltar = () => el.classList.remove('abrir');
    const fim = window.setTimeout(saltar, 1800);
    window.addEventListener('pointerdown', saltar, { once: true });
    window.addEventListener('keydown', saltar, { once: true });
    return () => {
      window.clearTimeout(fim);
      window.removeEventListener('pointerdown', saltar);
      window.removeEventListener('keydown', saltar);
    };
  }, [abrir]);

  useEffect(() => {
    document.documentElement.style.overflow = aberto ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [aberto]);

  const links = [
    { href: r.imoveis, txt: t.nav.imoveis },
    { href: r.vender, txt: t.nav.vender },
    { href: r.simuladores, txt: t.nav.simuladores },
    { href: r.sobre, txt: t.nav.sobre },
  ];
  const cur = (h: string) => (atual === h ? 'page' : undefined);

  return (
    <>
      <nav ref={nav} className={`nav${abrir ? ' abrir' : ''}`} aria-label={lang === 'pt' ? 'Principal' : 'Main'}>
        <div className="nav__pilula">
          <a ref={marca} href={r.home} className="nav__marca" aria-label={`${pessoa.nome}, ${t.nav.inicio}`}>
            <Marca />
            <span className="nav__nome">
              {pessoa.nome}
              <span>{t.rodape.linha}</span>
            </span>
          </a>
          <div className="nav__links">
            {links.map((l) => (
              <a key={l.href} href={l.href} aria-current={cur(l.href)}>
                {l.txt}
              </a>
            ))}
            {alternativa && (
              <a href={alternativa} className="nav__lingua" hrefLang={lang === 'pt' ? 'en' : 'pt-PT'} lang={lang === 'pt' ? 'en' : 'pt-PT'} aria-label={t.nav.outraLingua}>
                {t.nav.outraLinguaCurta}
              </a>
            )}
          </div>
          <a href={`${r.vender}#avaliar`} className="btn nav__cta" data-cta="nav-avaliar">
            {t.nav.avaliarCurto}
          </a>
          <button className="nav__menu" type="button" aria-expanded={aberto} aria-controls="menu" onClick={() => setAberto(true)}>
            <span />
            <b className="so-leitor">{t.nav.menu}</b>
          </button>
        </div>
      </nav>

      <div id="menu" className="menu" data-aberto={aberto} aria-hidden={!aberto} {...(!aberto ? { inert: true } : {})}>
        <div className="menu__topo">
          <a href={r.home} className="nav__marca" aria-label={pessoa.nome}>
            <Marca />
          </a>
          <button className="menu__fechar" type="button" onClick={() => setAberto(false)} aria-label={t.nav.fechar}>
            ×
          </button>
        </div>
        <ul className="menu__links">
          <li><a href={r.home}>{t.nav.inicio}</a></li>
          {links.map((l) => (
            <li key={l.href}><a href={l.href} aria-current={cur(l.href)}>{l.txt}</a></li>
          ))}
          {alternativa && (
            <li><a href={alternativa} hrefLang={lang === 'pt' ? 'en' : 'pt-PT'} lang={lang === 'pt' ? 'en' : 'pt-PT'}>{t.nav.outraLingua}</a></li>
          )}
        </ul>
        <div className="menu__base">
          <a className="btn" href={`${r.vender}#avaliar`} data-cta="menu-avaliar">{t.nav.avaliar}</a>
          <a className="btn btn--branco" style={{ boxShadow: 'inset 0 0 0 1.5px var(--linha)' }} href={waHref(t.wa.geral)} target="_blank" rel="noopener" data-cta="menu-whatsapp">
            <IconeWhatsApp className="wa-ico" /> WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
