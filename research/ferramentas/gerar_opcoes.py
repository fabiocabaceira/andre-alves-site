"""Gera research/opcoes-fotos.html a partir das pastas fotos/originais, recortes e vetores.
Uso: python3 -I gerar_opcoes.py <pasta research>
Tudo local. As previas (webp) ficam em fotos/previas para a pagina abrir depressa no telemovel.
"""
import sys, os, re, json, html, glob
from PIL import Image

R = sys.argv[1]
F = os.path.join(R, "fotos")
os.makedirs(os.path.join(F, "previas"), exist_ok=True)

posts = json.load(open(os.path.join(R, "dados", "posts_index.json")))
MESES = {"January": "jan", "February": "fev", "March": "mar", "April": "abr", "May": "mai", "June": "jun",
         "July": "jul", "August": "ago", "September": "set", "October": "out", "November": "nov", "December": "dez"}


def data_post(i):
    m = re.search(r"on ([A-Z][a-z]+) (\d{1,2}), (\d{4})", posts[i]["alt"]) if i < len(posts) else None
    return f"{int(m.group(2))} {MESES[m.group(1)]} {m.group(3)}" if m else ""


def achar(pasta, n, suf=""):
    r = sorted(glob.glob(os.path.join(F, pasta, f"{n}_*{suf}")))
    return r[0] if r else None


def previa(path, h=760):
    """webp leve para mostrar; o ficheiro inteiro fica no link."""
    base = os.path.splitext(os.path.basename(path))[0]
    pasta = os.path.basename(os.path.dirname(path))  # originais / recortes: nomes iguais, previas separadas
    out = os.path.join(F, "previas", f"{pasta}-{base}-{h}.webp")
    if not os.path.exists(out):
        im = Image.open(path)
        im = im.convert("RGBA") if im.mode in ("RGBA", "LA", "P") else im.convert("RGB")
        if im.height > h:
            im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
        im.save(out, "WEBP", quality=82, method=6)
    return os.path.relpath(out, R)


def res(path):
    w, h = Image.open(path).size
    return f"{w} x {h}"


def kb(path):
    return f"{os.path.getsize(path) / 1024:.0f} KB" if os.path.getsize(path) < 1024 * 1024 else f"{os.path.getsize(path) / 1048576:.1f} MB"


# (numero do post, titulo, nota curta, etiqueta)
OPCOES = [
    ("220", "Fato preto, sorriso, escritório RE/MAX INN", "Recorte mais limpo de todos: sem texto por cima, olhar direto, cintura para cima como o do Tomás Marques. Fato escuro destaca em fundo claro.", "Recomendada para o hero"),
    ("068", "Com troféu num evento RE/MAX", "Prova na mão: «consultor premiado». Fato cinza claro. Ideal para a secção de prémios. Limpei o verde da relva nas arestas.", "Prémios"),
    ("088", "Fato azul com pin RE/MAX, mãos juntas", "Mesma sessão da foto oficial do remax.pt. Azul certo para a paleta RE/MAX, mas vem de uma arte: tem brilho dourado junto às mãos. Pedir o original.", "Paleta RE/MAX"),
    ("007", "Estúdio, fato claro, sentado", "Sessão de estúdio mais recente (out 2026), a maior resolução de recorte. Pose descontraída, pernas cortadas pela própria foto.", "Mais recente"),
    ("017", "Estúdio, corpo inteiro no banco", "Mesma sessão de out 2026. Corpo inteiro com banco: bom para a página Sobre.", "Sobre mim"),
    ("025", "Estúdio, casaco escuro no sofá branco", "Sessão de ago 2026. Sentado, sofá sai no recorte.", ""),
    ("001", "Estúdio a preto e branco, casaco xadrez", "A publicação mais recente (19 nov 2026). Original já vem a P&B.", ""),
    ("019", "Golden Club 2026, Casino do Estoril", "Foto real do evento, troféu na mão. Recorte com 652 px de largura: bom para cartão de prémio, curto para o hero.", "Prémios"),
    ("177", "Letras RE/MAX, corpo inteiro", "Braços cruzados, corpo inteiro. Recorte estreito.", ""),
    ("514", "Fato azul e gravata vermelha", "As cores exatas da RE/MAX, mas é de dez 2022: ele está mais novo.", "Cores RE/MAX"),
    ("319", "Fato azul e gravata vermelha (arte 2024)", "Recorte que ele usava nas artes de 2024.", ""),
    ("241", "Fato preto, olhar para cima", "Pose editorial, sem contacto visual.", ""),
    ("053", "Braços cruzados frente à montra RE/MAX", "A arte tem uma frase por cima do peito: o recorte leva parte do texto.", ""),
    ("059", "Sorriso aberto dentro da loja RE/MAX", "Muito expressivo, mas a frase da arte entra no recorte.", ""),
    ("091", "Placa «RE/MAX INN, obrigado pelo melhor ano de sempre»", "Boa para a linha do tempo ou prémios.", ""),
    ("237", "Estúdio, fato cinza, sentado num cubo branco", "O cubo branco desaparece no recorte e ele fica a flutuar: só serve cortado à cintura.", ""),
    ("101", "Arte de feedback, fato azul", "Rosto muito nítido, mas a arte corta o braço direito e tem o nome por cima.", ""),
    ("331", "Fato azul e gravata vermelha, grande sorriso", "Arte de 2024; o painel de texto corta-lhe o lado direito.", ""),
    ("508", "Exterior, camisa clara, a rir", "Foto pessoal de 2023, luz natural.", ""),
    ("513", "Fato azul, gravata vermelha, plantas", "2022.", ""),
]
VETORES = {"220", "088", "007"}


def card(num, n, titulo, nota, tag):
    o = achar("originais", n, ".jpg")
    rc = achar("recortes", n, ".png")
    if not o or not rc:
        return ""
    i = int(n)
    code = os.path.splitext(os.path.basename(o))[0].split("_")[-1]
    data = data_post(i) if i < 900 else ""
    fonte = (f'<a href="https://www.instagram.com/p/{code}/" target="_blank" rel="noopener">Instagram @andre_alves_remax</a>'
             if i < 900 else '<a href="https://remax.pt/pt/agente/andre-alves/123532000" target="_blank" rel="noopener">remax.pt</a>')
    panes = [f'''<figure class="pane"><a href="{html.escape(os.path.relpath(o, R))}" target="_blank"><img loading="lazy" src="{previa(o)}" alt="Original {num}"></a>
<figcaption><b>Original</b><span>{res(o)} px · JPG · {kb(o)}</span></figcaption></figure>''',
             f'''<figure class="pane cut"><a href="{html.escape(os.path.relpath(rc, R))}" target="_blank"><img loading="lazy" src="{previa(rc)}" alt="Recorte {num}"></a>
<figcaption><b>Recorte</b><span>{res(rc)} px · PNG transparente · {kb(rc)}</span></figcaption></figure>''']
    if n in VETORES:
        for suf, nome in (("-ilustrado.svg", "Vetor ilustrado"), ("-azul-remax.svg", "Vetor azul RE/MAX")):
            v = achar("vetores", n, suf)
            if v:
                npaths = open(v).read().count("<path")
                panes.append(f'''<figure class="pane cut"><a href="{html.escape(os.path.relpath(v, R))}" target="_blank"><img loading="lazy" src="{html.escape(os.path.relpath(v, R))}" alt="{nome} {num}"></a>
<figcaption><b>{nome}</b><span>SVG · {npaths} formas · {kb(v)}</span></figcaption></figure>''')
    tag_html = f'<span class="tag{" rec" if "Recomendada" in tag else ""}">{tag}</span>' if tag else ""
    return f'''<article class="op" id="op{num:02d}">
<header><span class="num">{num:02d}</span><div><h3>{html.escape(titulo)} {tag_html}</h3>
<p class="meta">Post #{n} · {data} · {fonte}</p></div>
<button class="pick" data-op="{num:02d}" data-post="{code}">Escolher</button></header>
<p class="nota">{html.escape(nota)}</p>
<div class="panes">{"".join(panes)}</div></article>'''


cards = "\n".join(card(k + 1, *op) for k, op in enumerate(OPCOES))

# Galeria com os restantes recortes
usados = {op[0] for op in OPCOES}
resto = []
for rc in sorted(glob.glob(os.path.join(F, "recortes", "*.png"))):
    n = os.path.basename(rc)[:3]
    if n in usados:
        continue
    o = achar("originais", n, ".jpg")
    nome = os.path.basename(rc)[4:].rsplit("_", 1)[0].replace("-", " ")
    resto.append(f'''<figure class="mini cut"><a href="{html.escape(os.path.relpath(rc, R))}" target="_blank"><img loading="lazy" src="{previa(rc, 520)}" alt="{html.escape(nome)}"></a>
<figcaption>#{n} · {html.escape(nome)}<span>{res(rc)} px{(" · original " + res(o)) if o else ""}</span></figcaption></figure>''')

rec = achar("recortes", "220", ".png")
rec2 = achar("recortes", "068", ".png")

page = f'''<!doctype html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>André Alves · Fotos para o site</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root {{
  --azul:#003DA5; --azul-noite:#0A1A3A; --vermelho:#DC1C2E; --papel:#F6F7FB; --tinta:#0B1B33; --cinza:#5B6782;
  --linha:#DDE3EF; --cartao:#FFFFFF; --fundo-recorte:#E6ECF7;
  --raio:14px;
}}
* {{ box-sizing:border-box; }}
html {{ -webkit-text-size-adjust:100%; }}
body {{ margin:0; background:var(--papel); color:var(--tinta); font:16px/1.5 Inter, system-ui, sans-serif; overflow-x:clip; }}
a {{ color:var(--azul); }}
.wrap {{ max-width:1180px; margin:0 auto; padding:0 16px; }}
.top {{ background:var(--azul-noite); color:#fff; padding:28px 0 32px; }}
.top .kick {{ font-size:12px; letter-spacing:.14em; text-transform:uppercase; color:#AFC3EA; }}
.top h1 {{ font:700 clamp(28px,7vw,46px)/1.05 Fraunces, Georgia, serif; margin:8px 0 10px; }}
.top p {{ margin:0; color:#D6E0F5; max-width:62ch; }}
.bar {{ position:sticky; top:0; z-index:5; background:rgba(246,247,251,.92); backdrop-filter:blur(8px); border-bottom:1px solid var(--linha); }}
.bar .wrap {{ display:flex; gap:8px; align-items:center; padding-top:10px; padding-bottom:10px; flex-wrap:wrap; }}
.bar span {{ font-size:13px; color:var(--cinza); margin-right:4px; }}
.bg {{ border:1px solid var(--linha); background:#fff; border-radius:999px; padding:6px 12px; font:500 13px Inter, sans-serif; cursor:pointer; color:var(--tinta); }}
.bg[aria-pressed=true] {{ background:var(--azul); color:#fff; border-color:var(--azul); }}
.rec {{ margin:24px 0 8px; display:grid; gap:16px; grid-template-columns:1fr; }}
.hero {{ position:relative; overflow:hidden; border-radius:20px; background:linear-gradient(160deg,#FFFFFF 0%,#E9EFFA 55%,#D3DFF5 100%); display:flex; flex-direction:column; }}
.hero img {{ display:block; height:340px; width:auto; max-width:100%; margin:18px auto 0; object-fit:contain; filter:drop-shadow(0 18px 30px rgba(10,26,58,.18)); }}
.hero .txt {{ border-top:1px solid rgba(0,61,165,.12); background:rgba(255,255,255,.7); }}
.hero .txt {{ position:relative; padding:20px 22px 22px; }}
.hero .txt small {{ display:block; color:var(--vermelho); font-weight:600; letter-spacing:.08em; text-transform:uppercase; font-size:11px; }}
.hero .txt b {{ display:block; font:700 clamp(26px,6.4vw,40px)/1.02 Fraunces, Georgia, serif; color:var(--azul-noite); margin:6px 0 8px; }}
.hero .txt span {{ display:block; font-size:14px; color:var(--cinza); }}
.hero .cta {{ display:inline-block; margin-top:14px; background:var(--vermelho); color:#fff; text-decoration:none; padding:10px 16px; border-radius:999px; font-weight:600; font-size:14px; }}
.why {{ background:var(--cartao); border:1px solid var(--linha); border-radius:20px; padding:20px; }}
.why h2 {{ font:700 22px/1.15 Fraunces, Georgia, serif; margin:0 0 10px; }}
.why ol {{ margin:0; padding-left:20px; }} .why li {{ margin:6px 0; }}
.why .ask {{ margin-top:14px; padding:12px 14px; border-radius:12px; background:#FFF4F5; border:1px solid #F6C9CF; font-size:14px; }}
h2.sec {{ font:700 clamp(22px,5vw,30px)/1.1 Fraunces, Georgia, serif; margin:36px 0 6px; }}
p.sub {{ margin:0 0 16px; color:var(--cinza); }}
.op {{ background:var(--cartao); border:1px solid var(--linha); border-radius:var(--raio); padding:14px; margin:0 0 16px; }}
.op header {{ display:flex; gap:12px; align-items:flex-start; }}
.op header > div {{ flex:1; min-width:0; }}
.num {{ flex:none; width:42px; height:42px; border-radius:12px; background:var(--azul); color:#fff; font:700 18px/42px Fraunces, serif; text-align:center; }}
.op h3 {{ margin:0; font:600 16px/1.3 Inter, sans-serif; }}
.tag {{ display:inline-block; font:600 11px/1 Inter, sans-serif; letter-spacing:.04em; padding:5px 8px; border-radius:999px; background:#E8EEFA; color:var(--azul); vertical-align:2px; margin-left:4px; }}
.tag.rec {{ background:var(--vermelho); color:#fff; }}
.meta {{ margin:4px 0 0; font-size:13px; color:var(--cinza); }}
.nota {{ margin:10px 0 12px; font-size:14px; }}
.pick {{ flex:none; border:1.5px solid var(--azul); background:#fff; color:var(--azul); border-radius:999px; padding:8px 14px; font:600 13px Inter, sans-serif; cursor:pointer; }}
.pick.on {{ background:var(--azul); color:#fff; }}
.panes {{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }}
@media (min-width:720px) {{ .panes {{ grid-template-columns:repeat(4,minmax(0,1fr)); }} .rec {{ grid-template-columns:1.25fr 1fr; align-items:stretch; }} .hero {{ min-height:540px; justify-content:flex-end; }} .hero img {{ position:absolute; right:-2%; bottom:0; height:94%; margin:0; }} .hero .txt {{ max-width:58%; background:none; border:0; }} }}
.pane {{ margin:0; }}
.pane a {{ display:flex; align-items:flex-end; justify-content:center; aspect-ratio:4/5; border-radius:10px; overflow:hidden; background:#EEF1F7; }}
.cut a {{ background:var(--fundo-recorte); }}
.pane img {{ width:100%; height:100%; object-fit:contain; display:block; }}
.pane:first-child img {{ object-fit:cover; }}
figcaption {{ font-size:12px; margin-top:6px; line-height:1.35; }}
figcaption b {{ display:block; font-size:13px; }}
figcaption span {{ color:var(--cinza); display:block; }}
.gal {{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; }}
@media (min-width:720px) {{ .gal {{ grid-template-columns:repeat(6,minmax(0,1fr)); }} }}
.mini {{ margin:0; }}
.mini a {{ display:flex; align-items:flex-end; justify-content:center; aspect-ratio:3/4; border-radius:10px; overflow:hidden; background:var(--fundo-recorte); }}
.mini img {{ width:100%; height:100%; object-fit:contain; }}
.mini figcaption {{ font-size:11px; text-transform:capitalize; }}
.fim {{ margin:36px 0 48px; background:var(--azul-noite); color:#fff; border-radius:20px; padding:22px; }}
.fim h2 {{ font:700 24px/1.1 Fraunces, Georgia, serif; margin:0 0 8px; }}
.fim p {{ margin:0 0 12px; color:#D6E0F5; }}
.fim .esc {{ font:600 15px Inter, sans-serif; background:#fff; color:var(--azul-noite); border-radius:12px; padding:12px 14px; }}
.toast {{ position:fixed; left:50%; bottom:20px; transform:translateX(-50%) translateY(120%); background:var(--tinta); color:#fff; padding:10px 16px; border-radius:999px; font-size:14px; transition:transform .25s; z-index:9; }}
.toast.show {{ transform:translateX(-50%) translateY(0); }}
</style>
</head>
<body>
<section class="top"><div class="wrap">
<div class="kick">Site do André Alves · RE/MAX INN · pesquisa de 29 nov 2026</div>
<h1>Fotos para o site</h1>
<p>{len(OPCOES)} opções numeradas, todas tiradas do Instagram público dele. Para cada uma: o original, o recorte sem fundo (feito no Mac, sem custos) e, nas três melhores, uma versão em vetor. Carrega em qualquer imagem para abrir o ficheiro inteiro.</p>
</div></section>
<div class="bar"><div class="wrap"><span>Fundo dos recortes:</span>
<button class="bg" data-bg="#E6ECF7" aria-pressed="true">Azul claro</button>
<button class="bg" data-bg="#FFFFFF" aria-pressed="false">Branco</button>
<button class="bg" data-bg="#003DA5" aria-pressed="false">Azul RE/MAX</button>
<button class="bg" data-bg="#0A1A3A" aria-pressed="false">Noite</button>
</div></div>
<main class="wrap">
<section class="rec">
<div class="hero" aria-label="Simulação do topo do site com a opção 01">
<img src="{previa(rec, 1100)}" alt="André Alves recortado, opção 01">
<div class="txt"><small>Consultor premiado RE/MAX</small><b>Respiro imobiliário.</b><span>Benedita, Alcobaça, Batalha, Porto de Mós e Nazaré.</span><a class="cta" href="#fim">Falar com o André</a></div>
</div>
<div class="why">
<h2>A minha recomendação: opção 01</h2>
<ol>
<li><b>Hero:</b> opção 01, fato preto e sorriso no escritório RE/MAX INN. É o recorte mais limpo (803 x 1511 px, mais do que o do Tomás Marques, que tem 627 x 947), sem texto por cima e a olhar para a câmara. O fato escuro dá contraste num site claro, o que nos afasta do site escuro do Diogo Silva.</li>
<li><b>Prémios:</b> opção 02 (troféu na mão) e opção 08 (Golden Club 2026).</li>
<li><b>Sobre mim:</b> opção 05, corpo inteiro no estúdio, sessão de out 2026.</li>
<li><b>Detalhe de marca:</b> o vetor azul RE/MAX da opção 01 serve para o cartão de partilha, o rodapé ou o favicon grande.</li>
</ol>
<div class="ask"><b>Pedir ao André (sobe tudo de nível):</b> os ficheiros originais das duas sessões de estúdio. A do fato azul com o pin RE/MAX (usada no remax.pt e nas artes de feedback) e a de out 2026 com o fato claro. No Instagram só temos versões comprimidas ou com arte por cima.</div>
</div>
</section>

<h2 class="sec">As {len(OPCOES)} opções</h2>
<p class="sub">Ordenadas da mais forte para a mais fraca. Carrega em «Escolher» e o número fica copiado para mandares no grupo.</p>
{cards}

<h2 class="sec">Outros recortes</h2>
<p class="sub">Artes dele com texto ou fundo desenhado. Servem de referência, não de foto principal.</p>
<div class="gal">{"".join(resto)}</div>

<section class="fim" id="fim">
<h2>Escolhe e manda o número</h2>
<p>Responde no grupo «SITE ANDRÉ ALVES» com o número do hero e, se quiseres, o dos prémios. A escolha copiada aparece aqui:</p>
<div class="esc" id="escolha">Ainda nada escolhido. Sugestão: hero 01, prémios 02.</div>
</section>
</main>
<div class="toast" id="toast">Copiado</div>
<script>
(function(){{
  var root=document.documentElement, toast=document.getElementById('toast'), esc=document.getElementById('escolha');
  function salvar(k,v){{ try{{ localStorage.setItem(k,v); }}catch(e){{}} }}
  function ler(k){{ try{{ return localStorage.getItem(k); }}catch(e){{ return null; }} }}
  document.querySelectorAll('.bg').forEach(function(b){{
    b.addEventListener('click',function(){{
      root.style.setProperty('--fundo-recorte',b.dataset.bg);
      document.querySelectorAll('.bg').forEach(function(x){{ x.setAttribute('aria-pressed', x===b?'true':'false'); }});
      salvar('aa-fundo',b.dataset.bg);
    }});
  }});
  var f=ler('aa-fundo'); if(f){{ var bt=document.querySelector('.bg[data-bg="'+f+'"]'); if(bt) bt.click(); }}
  document.querySelectorAll('.pick').forEach(function(p){{
    p.addEventListener('click',function(){{
      document.querySelectorAll('.pick').forEach(function(x){{ x.classList.remove('on'); x.textContent='Escolher'; }});
      p.classList.add('on'); p.textContent='Escolhida';
      var t='Site André Alves: foto do hero = opção '+p.dataset.op+' (instagram.com/p/'+p.dataset.post+')';
      esc.textContent=t; salvar('aa-escolha',p.dataset.op);
      if(navigator.clipboard){{ navigator.clipboard.writeText(t).then(function(){{ toast.classList.add('show'); setTimeout(function(){{ toast.classList.remove('show'); }},1600); }},function(){{}}); }}
    }});
  }});
  var e=ler('aa-escolha'); if(e){{ var b2=document.querySelector('.pick[data-op="'+e+'"]'); if(b2){{ b2.classList.add('on'); b2.textContent='Escolhida'; }} }}
}})();
</script>
</body>
</html>
'''
open(os.path.join(R, "opcoes-fotos.html"), "w").write(page)
print("ok", len(page) // 1024, "KB,", len(OPCOES), "opções,", len(resto), "outros recortes")
