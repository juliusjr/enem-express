(()=>{
const $=i=>document.getElementById(i),AREAS={l:'Linguagens',h:'Humanas',n:'Natureza',m:'Matemática'};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fold=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const rico=s=>esc(s).replace(/(\d) (?=\d{3}\b)/g,'$1\u00a0').replace(/R\$ /g,'R$\u00a0').replace(/\^(.+?)\^/g,'<sup>$1</sup>').replace(/~(.+?)~/g,'<sub>$1</sub>').replace(/\{(\d+)\}/g,'<span class="ln" title="Linha $1">$1</span>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<em>$1</em>');
const limpo=s=>s.replace(/\{\d+\}|[*^~]/g,'');
const txt=p=>typeof p==='string'?p:p.v||p.fig||(p.tab?p.tab.flat().join(' '):'');
const sel=(id,rot,ops,v)=>`<select id="${id}" aria-label="${rot}">${ops.map(([k,t])=>`<option value="${esc(k)}"${String(k)===String(v)?' selected':''}>${esc(t)}</option>`).join('')}</select>`;

/* ---------- questões ---------- */
const QS=[...QUESTOES].sort((a,b)=>b.prova.localeCompare(a.prova)||a.n-b.n);
QS.forEach(q=>{q.id=q.prova+'-'+q.n+(q.lingua?'-'+fold(q.lingua):'');q.onde=AREAS[q.area]+(q.lingua?' · '+q.lingua:'');q.busca=fold(limpo([q.n,q.lingua||'',...q.texto.map(txt),q.comando,q.resposta].join(' ')))});
const PROVAS=[...new Set(QS.map(q=>q.prova))];
let F={area:'',prova:''},BQ='',lista=QS,atual=null;
function questoes(){
  $('fq').innerHTML=sel('f-area','Área',[['','Todas as áreas'],...Object.entries(AREAS)],F.area)+(PROVAS.length>1?sel('f-prova','Prova',[['','Todas as provas'],...PROVAS.map(p=>[p,'Enem '+p])],F.prova):'');
  const b=fold(BQ.trim()),num=/^\d+$/.test(b);
  lista=QS.filter(q=>(!F.area||q.area===F.area)&&(!F.prova||q.prova===F.prova)&&(!b||(num?String(q.n)===b:q.busca.includes(b))));
  $('conta').textContent=lista.length===1?'1 questão':lista.length+' questões';
  $('grid').innerHTML=lista.map(q=>`<button type="button" class="pol a-${q.area}" data-q="${q.id}"><span class="pic" aria-hidden="true"><span>${esc(limpo((q.texto.filter(p=>typeof p==='string'||p.v).map(txt).join(' ')+' '+q.comando)).slice(0,420))}</span></span><b>Questão ${q.n}</b><small>${q.onde}</small></button>`).join('')||'<p class="vazio">Nenhuma questão encontrada. Tente outra palavra ou outra área.</p>';
}
function bloco(p){
  if(typeof p==='string')return`<p${/^\*\*[^*]+\*\*$/.test(p)?' class="tit"':''}>${rico(p)}</p>`;
  if(p.v)return`<p class="verso">${rico(p.v)}</p>`;
  if(p.s)return`<p class="fonte">${rico(p.s)}</p>`;
  if(p.fig)return`<p class="fig"><small>Descrição da figura</small>${rico(p.fig)}</p>`;
  if(p.tab)return`<div class="tab" tabindex="0" role="group" aria-label="Quadro"><table><thead><tr>${p.tab[0].map(c=>`<th scope="col">${rico(c)}</th>`).join('')}</tr></thead><tbody>${p.tab.slice(1).map(l=>`<tr>${l.map(c=>`<td>${rico(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  return`<details class="comum" open><summary>Texto para as questões 6 a 10</summary>${corpo(TEXTOS[p.t])}</details>`;
}
function corpo(l){let h='',ul=false;for(const p of l){const it=typeof p==='string'&&p.startsWith('• ');if(it!==ul){h+=it?'<ul>':'</ul>';ul=it}h+=it?`<li>${rico(p.slice(2))}</li>`:bloco(p)}return h+(ul?'</ul>':'')}
function abre(q){
  const novo=!atual;atual=q;
  $('folha').innerHTML=`<article class="a-${q.area}"><h2 id="qt" tabindex="-1">Questão ${q.n}</h2><p class="onde">${q.onde} · Enem ${q.prova}</p>${corpo(q.texto)}<p class="cmd">${rico(q.comando)}</p><p class="certa"><small>Resposta certa: ${q.letra}</small>${rico(q.resposta)}</p><h3>Como se chega nesse resultado?</h3></article>`;
  if(!lista.includes(q))lista=QS;
  const i=lista.indexOf(q);$('ant').disabled=i<1;$('prox').disabled=i>=lista.length-1;
  $('afull').hidden=false;document.body.classList.add('preso');$('folha').scrollTop=0;
  if(novo)$('qt').focus({preventScroll:true});
}
function some(){if(!atual)return;const id=atual.id;atual=null;$('afull').hidden=true;document.body.classList.remove('preso');questoes();document.querySelector(`[data-q="${id}"]`)?.focus({preventScroll:true})}
let abriuAqui=false;
const fecha=()=>{if(abriuAqui){abriuAqui=false;history.back()}else location.replace('#questoes')};
const pula=d=>{const q=lista[lista.indexOf(atual)+d];if(q)location.replace('#q'+q.id)};

/* ---------- árvore ---------- */
let CAM=[],BA='';
const pinta=(n,a)=>{n.a=n.a||a;(n.f||[]).forEach(f=>pinta(f,n.a))};pinta(ARVORE);
const conta=n=>n.f?n.f.reduce((s,f)=>s+conta(f),0):1;
const qtd=n=>{const c=conta(n);return c+(c===1?' assunto':' assuntos')};
const alvo=(cam,extra='')=>`data-cam="${cam.join('.')}"${extra}`;
function no(n,cam,simples){
  const bola=n===ARVORE||cam.length===1||n.disc,cl=`no a-${n.a||''}${bola||simples?'':' cx'}`;
  const dentro=bola&&!simples?`<i aria-hidden="true">${esc(n.t[0])}</i><b>${esc(n.t)}</b>`:esc(n.t);
  return n.f?`<button type="button" class="${cl}" ${alvo(cam)}>${dentro}${simples||n===ARVORE?'':`<small>${qtd(n)}</small>`}</button>`:`<span class="${cl}">${dentro}</span>`;
}
const pega=cam=>cam.reduce((n,i)=>n?.f?.[i],ARVORE);
function filtros(){
  const area=ARVORE.f[CAM[0]],disc=area?.f[0].disc?area.f[CAM[1]]:null,pai=area?.f[0].disc?disc:area,k=area?.f[0].disc?2:1;
  const ops=(r,l)=>[['',r],...l.map((x,i)=>[i,x.t])];
  $('fa').innerHTML=sel('n0','Área',ops('Todas as áreas',ARVORE.f),CAM[0]??'')+(area?.f[0].disc?sel('n1','Disciplina',ops('Todas as disciplinas',area.f),CAM[1]??''):'')+(pai?sel('n'+k,'Tema',ops('Todos os temas',pai.f),CAM[k]??''):'');
}
function arvore(){
  filtros();
  const b=fold(BA.trim()),largo=innerWidth>=900;let av,filhos,netos=largo;
  if(b){
    av=[[ARVORE,[]]];filhos=[];netos=true;
    (function anda(n,cam){if(!n.f)return;const m=n.f.map((f,i)=>[f,cam.concat(i)]).filter(([f])=>!f.f&&fold(f.t+' '+n.t).includes(b));if(m.length)filhos.push([n,cam,m]);n.f.forEach((f,i)=>anda(f,cam.concat(i)))})(pega(CAM),CAM);
  }else{
    av=[[ARVORE,[]],...CAM.map((_,i)=>[pega(CAM.slice(0,i+1)),CAM.slice(0,i+1)])];
    filhos=pega(CAM).f.map((f,i)=>[f,CAM.concat(i),(f.f||[]).map((g,j)=>[g,CAM.concat(i,j)])]);
  }
  if(!filhos.length){$('arv').innerHTML=`<p class="vazio">Nenhum assunto encontrado para “${esc(BA)}”.</p>`;return}
  const bolas=!b&&(CAM.length===0||filhos[0][0].disc),L=$('arv').clientWidth-12;
  const k=Math.min(filhos.length,bolas?4:Math.max(2,Math.floor(L/(largo?250:200))));
  $('arv').innerHTML=`<svg aria-hidden="true"><path/></svg><div class="av${av.length>2?' fina':''}">${av.map(([n,c])=>no(n,c)).join('')}</div><div class="filhos${bolas?' larg':''}" style="--k:${b&&!largo?1:k}">${filhos.map(([n,c,g])=>`<div>${no(n,c)}${netos&&g.length?`<ul class="netos">${g.map(([x,cx])=>`<li>${no(x,cx,true)}</li>`).join('')}</ul>`:''}</div>`).join('')}</div>`;
  fios();
}
function fios(){
  const o=$('arv').getBoundingClientRect(),r=e=>{const x=e.getBoundingClientRect();return{x:x.left-o.left+x.width/2,t:x.top-o.top,b:x.bottom-o.top}};
  const av=[...document.querySelectorAll('.av>.no')].map(r),fs=[...document.querySelectorAll('.filhos>div>.no')].map(r);let d='';
  if(!av.length||!fs.length)return;
  for(let i=1;i<av.length;i++)d+=`M${av[i-1].x} ${av[i-1].b+4}V${av[i].t}`;
  const p=av[av.length-1],linhas=[];fs.forEach(f=>{const l=linhas.find(l=>Math.abs(l[0].t-f.t)<3);l?l.push(f):linhas.push([f])});
  linhas.forEach((l,i)=>{const y=l[0].t-16,xs=l.map(f=>f.x);if(!i){xs.push(p.x);d+=`M${p.x} ${p.b+4}V${y}`}if(linhas.length>1)xs.push(2);d+=`M${Math.min(...xs)} ${y}H${Math.max(...xs)}`;l.forEach(f=>{d+=`M${f.x} ${y}V${f.t}`})});
  if(linhas.length>1)d+=`M2 ${linhas[0][0].t-16}V${linhas[linhas.length-1][0].t-16}`;
  document.querySelector('.arv path').setAttribute('d',d);
}
const vai=cam=>{BA='';location.hash='assuntos'+(cam.length?'/'+cam.join('.'):'')};

/* ---------- navegação ---------- */
let ABA='questoes';
function rota(){
  const h=decodeURIComponent(location.hash.slice(1)),q=QS.find(q=>'q'+q.id===h);
  if(q)ABA='questoes';else if(h.startsWith('assuntos')){ABA='assuntos';CAM=(h.split('/')[1]||'').split('.').filter(Boolean).map(Number);if(!pega(CAM)?.f)CAM=[]}else ABA='questoes';
  for(const a of['questoes','assuntos']){$('v-'+a).hidden=a!==ABA;$('t-'+a).setAttribute('aria-pressed',String(a===ABA))}
  const rot=ABA==='questoes'?'Buscar questão ou número…':'Buscar assunto…';$('q').placeholder=rot;$('q').setAttribute('aria-label',rot);$('q').value=ABA==='questoes'?BQ:BA;
  if(q)abre(q);else if(atual)some();
  if(ABA==='assuntos')arvore();
}
$('t-questoes').onclick=()=>location.hash='questoes';$('t-assuntos').onclick=()=>vai([]);
$('q').addEventListener('input',e=>{if(ABA==='questoes'){BQ=e.target.value;questoes()}else{BA=e.target.value;arvore()}});
$('q').addEventListener('keydown',e=>{if(e.key==='Enter')e.target.blur()});
$('fq').onchange=e=>{F[e.target.id.slice(2)]=e.target.value;const id=e.target.id;questoes();$(id).focus()};
$('fa').onchange=e=>{const k=+e.target.id[1],id=e.target.id,v=e.target.value;vai(CAM.slice(0,k).concat(v===''?[]:+v));setTimeout(()=>$(id)?.focus())};
$('grid').onclick=e=>{const b=e.target.closest('[data-q]');if(b){abriuAqui=true;location.hash='q'+b.dataset.q}};
$('arv').onclick=e=>{const b=e.target.closest('button[data-cam]');if(!b)return;const c=b.dataset.cam?b.dataset.cam.split('.').map(Number):[];
  /* tocar em quem já está aberto volta uma geração */
  const dest=!BA&&c.length&&c.join('.')===CAM.join('.')?c.slice(0,-1):c;
  if(dest.join('.')===CAM.join('.')){BA='';rota()}else vai(dest);
  setTimeout(()=>{const a=document.querySelector('.av>.no:last-child');if(a){a.focus({preventScroll:true});const t=$('fa').getBoundingClientRect().top;if(t<0)scrollBy({top:t-12})}},30)};
$('fecha').onclick=fecha;$('ant').onclick=()=>pula(-1);$('prox').onclick=()=>pula(1);
$('afull').onclick=e=>{if(e.target===$('folha'))fecha()};
addEventListener('keydown',e=>{if(!atual)return;if(e.key==='Escape')fecha();else if(e.key==='ArrowLeft')pula(-1);else if(e.key==='ArrowRight')pula(1);
  else if(e.key==='Tab'){const f=[...$('afull').querySelectorAll('button:not(:disabled)')],p=f[0],u=f[f.length-1],a=document.activeElement;if(e.shiftKey&&(a===p||!f.includes(a))){e.preventDefault();u.focus()}else if(!e.shiftKey&&(a===u||!f.includes(a))){e.preventDefault();p.focus()}}});
let rt,lw=innerWidth;addEventListener('resize',()=>{if(innerWidth===lw)return;lw=innerWidth;clearTimeout(rt);rt=setTimeout(()=>{if(ABA==='assuntos')arvore()},120)});
document.fonts?.ready.then(()=>{if(ABA==='assuntos')fios()});
addEventListener('hashchange',rota);questoes();rota();
})();
