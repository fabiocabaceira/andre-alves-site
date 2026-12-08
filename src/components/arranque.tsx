/**
 * Corre antes da primeira pintura: html.js, movimento reduzido do sistema (html.sem-movimento) e a altura de ecrã fixa (--u).
 * Trava dos robôs (29/11/2026, livro de falhas «Formulário que abre o Mail»): quando navigator.webdriver é
 * verdadeiro (Chrome de testes), mailto:, tel:, sms: e WhatsApp nunca saem para o sistema; ficam registados
 * em window.__bloqueados. Para pessoas não muda nada.
 */
const codigo = `(function(){var d=document.documentElement;d.classList.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('sem-movimento');try{if(localStorage.getItem('movimento')==='reduzido')d.classList.add('sem-movimento')}catch(e){}var w=innerWidth,t=matchMedia('(pointer:coarse)').matches;function u(){d.style.setProperty('--u',innerHeight*0.01+'px')}u();function r(){d.classList.toggle('rolou',scrollY>=24)}r();addEventListener('scroll',r,{passive:true});addEventListener('pageshow',r);addEventListener('resize',function(){if(!t||innerWidth!==w){w=innerWidth;u()}});if(navigator.webdriver){var m=/^(mailto|tel|sms|whatsapp|facetime):|wa\\.me\\/|whatsapp\\.com\\/send/i,b=window.__bloqueados=[],o=window.open;window.open=function(x){if(m.test(String(x))){b.push(String(x));return null}return o.apply(window,arguments)};document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(a&&m.test(a.getAttribute('href'))){e.preventDefault();b.push(a.href)}},true)}})();`;

export function Arranque() {
  return <script dangerouslySetInnerHTML={{ __html: codigo }} />;
}
