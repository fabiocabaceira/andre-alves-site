/** Corre antes da primeira pintura: html.js, «reduzir movimento» guardado e a altura de ecrã fixa (--u). */
const codigo = `(function(){var d=document.documentElement;d.classList.add('js');try{if(localStorage.getItem('aa-sem-movimento')==='1')d.classList.add('sem-movimento')}catch(e){}var w=innerWidth,t=matchMedia('(pointer:coarse)').matches;function u(){d.style.setProperty('--u',innerHeight*0.01+'px')}u();addEventListener('resize',function(){if(!t||innerWidth!==w){w=innerWidth;u()}})})();`;

export function Arranque() {
  return <script dangerouslySetInnerHTML={{ __html: codigo }} />;
}
