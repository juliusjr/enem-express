/* Abas, busca do topo, links internos e downloads. */
{
const $=i=>document.getElementById(i);
const VIEWS={questoes:'Questões',assuntos:'Assuntos do Enem',oficina:'Oficina de estudo','como-estudar':'Como estudar',plano:'Plano de estudo'};
const BASE_TITLE=document.title;
function view(v){
  if(v!=='questoes')window.EE_FECHAR_QUESTAO?.();
  for(const k in VIEWS){$('v-'+k).hidden=k!==v;const t=$('t-'+k);if(t){t.setAttribute('aria-pressed',String(k===v));if(k===v)t.parentNode.scrollLeft=t.offsetLeft-60;}}
  document.title=v==='questoes'?BASE_TITLE:VIEWS[v]+' · '+BASE_TITLE;
  dispatchEvent(new Event('resize'));
}
/* cada âncora dos módulos originais abre a aba certa */
function route(first){
  const h=decodeURIComponent(location.hash.slice(1));
  const q=/^q(\d{1,3})$/.exec(h);
  if(q){view('questoes');window.EE_ABRIR_QUESTAO?.(Number(q[1]));return;}
  if(VIEWS[h]){view(h);if(!first)scrollTo(0,0);return;}
  if(/^leitura-\d+$/.test(h)||h==='ec-library'){view('como-estudar');requestAnimationFrame(()=>$(h)?.scrollIntoView());return;}
  if(/^(postit|cornell|quadrinho|cards|etiquetas)$/.test(h)){view('oficina');return;}
  if(h==='cronograma'||/^edp-/.test(h)||h==='edd-app'){view('plano');requestAnimationFrame(()=>$(h)?.scrollIntoView());return;}
  if(/^area-|^[lhnm]\d+-\d+$|^roleta$|^eda-/.test(h)){view('assuntos');requestAnimationFrame(()=>(h==='roleta'?$('eda-roleta-mount'):$(h))?.scrollIntoView());return;}
  if(first)view('questoes');
}
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{const v=b.id.slice(2);if(location.hash==='#'+v)view(v);else location.hash=v;});
addEventListener('hashchange',()=>route(false));

const PAGES={'questoes-do-enem':'questoes','assuntos-do-enem':'assuntos','oficina-de-estudo':'oficina','como-estudar':'como-estudar','plano-de-estudo':'plano'};
document.addEventListener('click',e=>{
  const a=e.target.closest?.('a[href]');if(!a)return;
  const m=/^(?:https:\/\/enemdinamico\.com\.br)?\/([\w-]+)\/(?:\?[^#]*)?(?:#(.*))?$/.exec(a.getAttribute('href'));
  if(!m)return;
  e.preventDefault();
  if(PAGES[m[1]]){const h=m[2]||PAGES[m[1]];if(location.hash==='#'+h)route(false);else location.hash=h;}
  else{const x=document.createElement('a');x.href='https://enemdinamico.com.br/'+m[1]+'/'+(m[2]?'#'+m[2]:'');x.target='_blank';x.rel='noopener';x.click();}
});

/* busca do topo: leva ao assunto, de qualquer aba */
const buscar=v=>{const s=$('eda-search');s.value=v;s.dispatchEvent(new Event('input',{bubbles:true}));};
$('q').addEventListener('change',e=>{
  const v=e.target.value.trim();if(!v)return;
  e.target.blur();
  if(location.hash!=='#assuntos')location.hash='assuntos';
  setTimeout(()=>buscar(v),60);
});
$('q').addEventListener('input',e=>{if(!e.target.value)buscar('');});
$('v-assuntos').addEventListener('click',e=>{if(e.target.closest('[data-action="reset"]'))$('q').value='';});

/* Na prévia do Claude os downloads passam pela API do visualizador; em um site comum, nada muda. */
const dl=(window.claude?.use?window.claude.use('downloads'):Promise.resolve(null)).catch(()=>null);
let api=null;dl.then(d=>{api=d;});
const nativeClick=HTMLAnchorElement.prototype.click;
HTMLAnchorElement.prototype.click=function(){
  if(!api||!this.download||!/^(blob|data):/.test(this.href))return nativeClick.call(this);
  const name=this.download;
  fetch(this.href).then(r=>r.blob()).then(b=>api.save({filename:name,data:b})).catch(()=>{});
};
route(true);
}
