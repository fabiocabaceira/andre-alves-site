import { Foto } from '@/components/foto';

type Props = {
  migalhas: { nome: string; href?: string }[];
  titulo: string;
  tituloEm?: string;
  lead?: string;
  acoes?: React.ReactNode;
  foto?: { nome: string; alt: string; recorte?: boolean; soComputador?: boolean };
  claro?: boolean;
};

/** Topo das páginas internas: banda azul-noite com o título em Bodoni, como o «quem sou» da home. */
export function Topo({ migalhas, titulo, tituloEm, lead, acoes, foto }: Props) {
  return (
    <header className={`topo${foto ? (foto.soComputador ? ' topo--foto-pc' : ' topo--foto') : ''}`}>
      <div className="contentor topo__grelha">
        <div className="topo__texto">
          <nav className="topo__migalhas" aria-label="Migalhas">
            {migalhas.map((m, i) => (
              <span key={m.nome}>
                {i > 0 && <span aria-hidden="true"> / </span>}
                {m.href ? <a href={m.href}>{m.nome}</a> : <span aria-current="page">{m.nome}</span>}
              </span>
            ))}
          </nav>
          <h1 className="t1">
            {titulo} {tituloEm && <em>{tituloEm}</em>}
          </h1>
          {lead && <p className="lead">{lead}</p>}
          {acoes && <div className="topo__acoes">{acoes}</div>}
        </div>
        {foto && (
          <div className={`topo__foto${foto.recorte ? ' topo__foto--recorte' : ''}`}>
            <Foto nome={foto.nome} alt={foto.alt} sizes="(min-width: 900px) 440px, 80vw" prioridade />
          </div>
        )}
      </div>
    </header>
  );
}
