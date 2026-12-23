/* Questões do Enem — dados originais2026; nenhum envio automático a uma IA. */
(function(){
'use strict';
const root=document.getElementById('ed-questoes-v1');
if(!root||root.dataset.initialized==='true')return;
const DATA=window.EE_QUESTOES,Q=DATA.q,KEY='enemdinamico-quiz2026-v1';
const IMG=window.EE_CONFIG.questoes,SITE=root.dataset.img,LETTERS=['A','B','C','D','E'];
const AREAS=[{k:'linguagens',nome:'Linguagens',max:45,cor:'#64c3ee',ink:'#0d1b36'},{k:'humanas',nome:'Humanas',max:90,cor:'#ffe14d',ink:'#0d1b36'},{k:'natureza',nome:'Natureza',max:135,cor:'#7dcb6f',ink:'#1d1a16'},{k:'matematica',nome:'Matemática',max:180,cor:'#f2665a',ink:'#1d1a16'}];
const byId=Object.create(null);Q.forEach(q=>{byId[q.id]=q;});
const area=q=>AREAS.find(a=>q.n<=a.max);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
const defaults=()=>({day:1,lang:'en',idx:{1:0,2:0},ans:{},why:{},rev:{},daily:{d:'',n:0}});
const reasons=['sabia','desatencao','pegadinha','naosabia','chute'];
let raw=null,locked=false,issue='',toastTimer,S;
const UI={open:false,day:'',sort:'num',num:'',area:'all',status:'all',current:null,pin:null,attempts:{},loaded:new Set(),failed:new Set(),aiMode:'completa',aiPreview:false,map:false};
function localDate(offset=0){const d=new Date();d.setDate(d.getDate()+offset);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function validDate(v){if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;const [y,m,d]=v.split('-').map(Number),n=new Date(Date.UTC(y,m-1,d));return n.getUTCFullYear()===y&&n.getUTCMonth()===m-1&&n.getUTCDate()===d;}
function problem(message){locked=true;issue=message;}
function read(){
 try{raw=localStorage.getItem(KEY);if(raw===null)return null;const v=JSON.parse(raw);if(!plain(v))throw Error('Formato inválido');return v;}
 catch(e){problem('Não foi possível ler seu progresso: os dados estão inválidos ou o navegador bloqueou o armazenamento.');return null;}
}
function normalize(v){
 const d=defaults();if(!v)return d;const o={...d,...v};
 const bad=()=>problem('Há campos inválidos no progresso antigo. Os dados originais serão preservados.');
 if(![1,2].includes(o.day)){bad();o.day=1;}if(!['en','es'].includes(o.lang)){bad();o.lang='en';}
 if(!plain(o.idx)){bad();o.idx={...d.idx};}else{o.idx={...d.idx,...o.idx};[1,2].forEach(k=>{if(!Number.isInteger(o.idx[k])||o.idx[k]<0||o.idx[k]>89){bad();o.idx[k]=0;}});}
 ['ans','why','rev'].forEach(k=>{
  const original=o[k];o[k]={};if(!plain(original)){bad();return;}
  Object.entries(original).forEach(([id,value])=>{
   if(!byId[id]){bad();return;}
   if(k==='ans'){if(LETTERS.includes(value))o[k][id]=value;else bad();}
   if(k==='why'){if(reasons.includes(value))o[k][id]=value;else bad();}
   if(k==='rev'){
    const valid=byId[id].a!=='X'&&plain(value)&&reasons.includes(value.m)&&Array.isArray(value.p)&&value.p.length>0&&value.p.every((n,i)=>Number.isInteger(n)&&n>0&&n<=366&&(i===0||n>value.p[i-1]))&&Number.isInteger(value.k)&&value.k>=0&&value.k<=value.p.length&&validDate(value.due)&&typeof value.ok==='boolean'&&value.ok===(value.k===value.p.length);
    if(valid)o[k][id]={...value,p:value.p.slice()};else bad();
   }
  });
 });
 if(!plain(o.daily)||!(o.daily.d===''||validDate(o.daily.d))||!Number.isInteger(o.daily.n)||o.daily.n<0){bad();o.daily={...d.daily};}else o.daily={...o.daily};
 return o;
}
S=normalize(read());
function dayList(day,lang=S.lang){return Q.filter(q=>day===1?q.n<=90&&(q.n>5||q.id.endsWith(lang)):q.n>90);}
if(['all',...AREAS.map(a=>a.k)].includes(S.edArea))UI.area=S.edArea;
UI.current=byId[S.edCurrent]?S.edCurrent:(dayList(S.day)[S.idx[S.day]]||Q[0]).id;
function base(){return Q.filter(q=>(q.n>5||q.id.endsWith(S.lang))&&(UI.area==='all'||area(q).k===UI.area)&&(!UI.day||(q.n<=90?'1':'2')===UI.day));}
const reviewing=q=>!!(S.rev[q.id]&&!S.rev[q.id].ok);
const dueNow=q=>q.a!=='X'&&reviewing(q)&&S.rev[q.id].k<S.rev[q.id].p.length&&S.rev[q.id].due<=localDate();
const inStatus=(q,s)=>s==='all'||s==='pending'&&!S.ans[q.id]||s==='wrong'&&q.a!=='X'&&!!S.ans[q.id]&&S.ans[q.id]!==q.a||s==='review'&&reviewing(q)||s==='due'&&dueNow(q);
function list(){
 const l=base().filter(q=>inStatus(q,UI.status)&&(!UI.num||String(q.n).startsWith(UI.num)));
 const rank=UI.sort==='pending'?q=>S.ans[q.id]?1:0:UI.sort==='wrong'?q=>inStatus(q,'wrong')?0:1:null;
 return rank?l.sort((x,y)=>rank(x)-rank(y)||x.n-y.n):l;
}
function current(){const l=list();if(UI.pin&&byId[UI.pin])return byId[UI.pin];return l.find(q=>q.id===UI.current)||l[0]||null;}
function save(){
 if(locked)return false;
 try{if(localStorage.getItem(KEY)!==raw){problem('Outra aba alterou seu progresso. O salvamento foi suspenso para evitar sobrescrever dados.');return false;}const value=JSON.stringify(S);localStorage.setItem(KEY,value);raw=value;return true;}
 catch(e){problem('O navegador não conseguiu salvar: armazenamento bloqueado ou limite de espaço.');return false;}
}
function latest(){if(!locked)S=normalize(read());}
function navState(q){if(!q)return;S.day=q.n<=90?1:2;S.idx={...S.idx,[S.day]:dayList(S.day).findIndex(x=>x.id===q.id)};S.edCurrent=q.id;S.edArea=UI.area;}
function notify(message){const e=root.querySelector('#eq-toast');clearTimeout(toastTimer);e.hidden=false;e.textContent=message;toastTimer=setTimeout(()=>{e.hidden=true;},5500);}
function countToday(){const d=localDate();if(S.daily.d!==d)S.daily={...S.daily,d,n:0};S.daily.n++;}
function schedule(q){S.why[q.id]='naosabia';S.rev[q.id]={m:'naosabia',p:[1,3,7],k:0,due:localDate(1),ok:false};}
function reviewAnswer(q,letter){
 const r=S.rev[q.id];if(!r||r.ok||r.k>=r.p.length||!dueNow(q))return '';
 if(letter!==q.a){r.k=0;r.due=localDate(1);return 'Ainda não fixou. Ela volta amanhã.';}
 r.k++;if(r.k>=r.p.length){r.ok=true;return 'Boa! Você completou esta sequência de revisão.';}
 const gap=r.p[r.k]-r.p[r.k-1];r.due=localDate(gap);return 'Você lembrou! A próxima revisão será em '+gap+' dia'+(gap===1?'':'s')+'.';
}
function ready(q){return UI.loaded.has(q.f)&&!UI.failed.has(q.f)&&(!q.t||UI.loaded.has(q.t.f)&&!UI.failed.has(q.t.f));}
function answer(letter){
 const q=current();if(!q||!LETTERS.includes(letter))return;
 if(!ready(q)){notify('Aguarde as imagens da questão carregarem antes de responder.');return;}
 const due=UI.status==='due';if(due?UI.attempts[q.id]:S.ans[q.id])return;
 latest();
 if(due&&!dueNow(q)){UI.pin=null;render();notify('Esta revisão já foi feita ou ainda não venceu. O progresso foi preservado.');return;}
 if(due){if(UI.attempts[q.id])return;UI.attempts[q.id]={letter,message:q.a==='X'?'Questão anulada: não entra na contagem de acertos.':reviewAnswer(q,letter)};}
 else{if(S.ans[q.id]){render();return;}S.ans[q.id]=letter;delete S.why[q.id];if(q.a!=='X'&&letter!==q.a&&!reviewing(q))schedule(q);}
 countToday();UI.current=q.id;UI.pin=q.id;navState(q);const saved=save();render();focusFeedback();if(!saved)notify('Resposta registrada só nesta sessão. Confira o aviso de armazenamento.');
}
function focusFeedback(){const e=root.querySelector('#eq-feedback');if(e)e.focus({preventScroll:true});}
function remember(){latest();navState(current());const saved=save();render();if(!saved)notify('Navegação temporária: não foi possível salvar seu progresso.');}
function changeFilter(kind,value){
 latest();UI.pin=null;UI.attempts={};UI.aiPreview=false;
 if(kind==='area')UI.area=value;
 if(kind==='status')UI.status=value;
 if(kind==='lang'){S.lang=value;const q=byId[UI.current];if(q&&q.n<=5)UI.current=Q.find(x=>x.n===q.n&&x.id.endsWith(value)).id;}
 const q=current();UI.current=q?q.id:null;navState(q);S.edArea=UI.area;const saved=save();render();if(!saved)notify('Preferência aplicada só nesta sessão.');
}
function go(q){if(!q)return;latest();UI.pin=null;UI.aiPreview=false;UI.current=q.id;navState(q);const saved=save();render();root.querySelector('#eq-sheet').scrollTop=0;const e=root.querySelector('.eq-question');if(e)e.focus({preventScroll:true});if(!saved)notify('Navegação aplicada só nesta sessão.');}
function neighbor(step){const q=current(),l=list();if(!q||!l.length)return null;const i=l.findIndex(x=>x.id===q.id);if(i>=0)return l[i+step]||null;return step>0?l.find(x=>x.n>q.n)||l[0]:l.slice().reverse().find(x=>x.n<q.n)||l[l.length-1];}
function jump(n){UI.day='';UI.num='';const q=Q.find(x=>x.n===n&&(n>5||x.id.endsWith(S.lang)));if(!q){notify('Escolha uma questão de 1 a 180.');return;}UI.status='all';UI.area=area(q).k;openQuestion(q.id);}
function retry(){const q=current();if(!q)return;latest();if(UI.status==='due'&&!dueNow(q)){notify('Esta revisão já foi feita ou ainda não venceu. Para treinar sem avançar a revisão, use o filtro “Todas as questões”.');return;}if(UI.status==='due')delete UI.attempts[q.id];else{delete S.ans[q.id];delete S.why[q.id];}UI.pin=q.id;const saved=save();render();if(!saved)notify('Tentativa reiniciada só nesta sessão.');}
function toggleReview(){const q=current();if(!q||q.a==='X')return;latest();const active=reviewing(q);if(active){delete S.rev[q.id];delete S.why[q.id];}else schedule(q);UI.pin=q.id;const saved=save();render();notify((saved?'':'Só nesta sessão: ')+(active?'Questão removida da revisão.':'Revisões marcadas para 1, 3 e 7 dias.'));
}
const AI_MODES={
 completa:{title:'Completa',description:'Passo a passo: gabarito, resolução, alternativas e um exercício novo para treinar.'},
 facil:{title:'Mais fácil',description:'Uma explicação curta, com linguagem simples e um exemplo do dia a dia.'},
 guia:{title:'Me guia',description:'Uma pergunta por vez, sem entregar a solução antes de você tentar.'}
};
const downloadsInProgress=new Set();
function prompt(q){
 const marked=UI.status==='due'?(UI.attempts[q.id]||{}).letter:S.ans[q.id];
 const old='O card traz uma questão oficial do Enem e, no rodapé, o gabarito oficial ("Gabarito: X"). O gabarito é a referência.';
 let text=DATA.p[area(q).k]||'';
 text=text.replace(old,'O gabarito fornecido para esta questão está no contexto abaixo. Use-o como referência e não force uma resolução se sua análise divergir.');
 text=text.replace(/^DÍNAMO EXPLICA[^\n]*\nAnexe a imagem do card e envie junto com este texto\.\n\n/,'');
 text=text.replace(/do card/g,'da questão').replace(/no card/g,'nas imagens anexadas').replace(/card anexado/g,'enunciado anexado').replace(/card estiver/g,'enunciado estiver');
 const context='APRENDA COM IA · '+area(q).nome.toUpperCase()+'\nEnem 2026 · Questão '+q.n+(q.n<=5?(q.id.endsWith('en')?' · Inglês':' · Espanhol'):'')+'\nModo: '+AI_MODES[UI.aiMode].title+'\nGabarito da base fornecida: '+(q.a==='X'?'anulada':q.a)+(marked?'\nMinha alternativa nesta tentativa: '+marked:'\nAinda não informei uma alternativa nesta tentativa.')+'\n\nAnexe a imagem da questão'+(q.t?' e o texto de apoio (o download completo reúne os dois)':'')+'. Os links são referências: não presuma ler a imagem somente pela URL. Se faltar o anexo ou ele estiver ilegível, peça uma imagem melhor e espere.\nImagem da questão: '+SITE+q.f+(q.t?'\n'+q.t.label+': '+SITE+q.t.f:'')+'\n\n';
 const reliability='Use só os dados do enunciado e conhecimento consolidado. Não invente valores, fontes, datas nem citações. Respeite o comando e suas condições (NÃO, EXCETO, MÍNIMO, MÁXIMO). Fórmulas em texto simples, sem LaTeX. Se divergir do gabarito da base, não force uma justificativa: mostre a divergência e sugira conferir com professores. Se a questão estiver anulada, explique que não há alternativa válida exigida na base e não invente um novo gabarito. Não exponha dados pessoais.';
 if(UI.aiMode==='facil')text='Estou estudando para o Enem e quero entender esta questão em linguagem simples. Use frases curtas e explique termos técnicos quando aparecerem. Comece com um exemplo do cotidiano que tenha a mesma lógica, indicando o limite da comparação. Depois ligue-o ao enunciado em até três passos; mostre só a conta essencial, se necessária. Apresente uma explicação de até 200 palavras, sem infantilizar. Ao final, faça uma pergunta curta para eu testar se entendi e espere minha resposta, sem dar o gabarito dessa nova pergunta.\n\n'+reliability;
 if(UI.aiMode==='guia')text='Quero descobrir o raciocínio com a sua ajuda. Não entregue a resolução pronta nem revele o gabarito acima antes da minha tentativa. Se não enviei tentativa, peça que eu identifique o comando ou uma informação importante e espere. Faça uma pergunta curta de cada vez e espere minha resposta antes de seguir. Se eu errar, dê uma pista pequena, sem julgar minha capacidade. Se eu acertar, diga o que funciona no raciocínio e avance. Só mostre a resolução completa se eu pedir explicitamente. Ao final, peça que eu resuma com minhas palavras o caminho construído.\n\n'+reliability;
 if(UI.aiMode==='completa'&&q.a==='X')text='Esta questão foi anulada na base fornecida. Não invente uma alternativa correta. Explique o que o enunciado pede e os conceitos envolvidos. Não atribua um motivo oficial à anulação sem uma fonte confiável.\n\n'+reliability;
 return context+text+'\n\nEsta explicação é apoio ao estudo e pode conter erros. Vou conferir o gabarito da base e meu material. Qualquer exercício novo deve ser identificado como treino gerado por IA, não como questão oficial do Enem.';
}
function copyPrompt(){
 const field=root.querySelector('#eq-prompt');if(!field)return;const text=field.value;
 const fallback=()=>{const detail=root.querySelector('#eq-ai-preview');if(detail)detail.open=true;field.focus();field.select();field.setSelectionRange(0,text.length);let copied=false;try{copied=document.execCommand('copy');}catch(e){}notify(copied?'Prompt copiado. Anexe a questão na sua IA e cole o texto.':'O navegador bloqueou a cópia. O texto está selecionado: use Copiar ou Ctrl/Cmd+C.');};
 if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(text).then(()=>notify('Prompt copiado. Anexe a questão na sua IA e cole o texto.'),fallback);else fallback();
}
const RES_BASE=window.EE_CONFIG.resolucoes;
const RES_SLUGS=(()=>{const o={linguagens:['linguagens-codigos','linguagens'],humanas:['ciencias-humanas','humanas'],natureza:['ciencias-da-natureza','natureza'],matematica:['matematica','matematica-e-suas-tecnologias']};
 String(root.dataset.resolucaoAreas||'').split(';').forEach(part=>{const m=part.split('=');if(m.length!==2)return;const k=m[0].trim(),v=m[1].split(',').map(s=>s.trim()).filter(s=>/^[a-z0-9-]+$/.test(s));if(o[k]&&v.length)o[k]=[...new Set(v.concat(o[k]))];});return o;})();
const RES_SUFFIXES=['resolucao','infografico'];
const RES={open:{},found:{},pattern:{},missing:{}};
function resLabel(q){return 'questão '+q.n+(q.n<=5?(q.id.endsWith('en')?' · Inglês':' · Espanhol'):'');}
function resUrls(q){
 if(RES.found[q.id])return [RES.found[q.id]];
 const k=area(q).k,p=RES.pattern[k]||{},slugs=p.slug?[p.slug].concat(RES_SLUGS[k].filter(s=>s!==p.slug)):RES_SLUGS[k],suffixes=p.suffix?[p.suffix].concat(RES_SUFFIXES.filter(s=>s!==p.suffix)):RES_SUFFIXES;
 const nums=q.n<10?[String(q.n).padStart(2,'0'),String(q.n)]:[String(q.n)],langs=q.n<=5?[q.id.endsWith('en')?'-ingles':'-espanhol','']:[''],urls=[];
 suffixes.forEach(x=>slugs.forEach(s=>nums.forEach(n=>langs.forEach(l=>urls.push(RES_BASE+'enem-2026-'+s+'-questao-'+n+l+'-'+x+'.webp')))));
 return [...new Set(urls)];
}
function resolution(q){
 const marked=UI.status==='due'?(UI.attempts[q.id]||{}).letter:S.ans[q.id],open=!!RES.open[q.id],label=resLabel(q);
 let body;
 if(!open)body='<p class="eq-res-note">'+(marked?'Confira o passo a passo da '+esc(label)+': o que se pede, o raciocínio e a resposta.':'A imagem mostra o gabarito. Se ainda não respondeu, tente primeiro: assim a resolução rende mais.')+'</p><button type="button" class="eq-btn eq-btn-yellow eq-res-toggle" data-action="res-open" aria-expanded="false" aria-controls="eq-res-content">Ver a resolução</button>';
 else if(RES.missing[q.id])body='<div id="eq-res-content" class="eq-res-frame" tabindex="-1"><p class="eq-res-missing">A resolução da '+esc(label)+' ainda não está disponível. Use o Aprenda com IA, logo abaixo, para entender o raciocínio.</p></div><div class="eq-res-actions"><button type="button" class="eq-btn" data-action="res-close" aria-expanded="true" aria-controls="eq-res-content">Fechar</button></div>';
 else{const urls=resUrls(q),found=RES.found[q.id];body='<div id="eq-res-content" class="eq-res-frame" tabindex="-1"><p id="eq-res-loading" class="eq-res-missing"'+(found?' hidden':'')+' role="status">Carregando a resolução…</p><img id="eq-res-img" data-q="'+esc(q.id)+'" data-i="0" src="'+esc(urls[0])+'" alt="Resolução passo a passo da '+esc(label)+' do Enem 2026, '+esc(area(q).nome)+'" decoding="async"'+(found?'':' hidden')+'></div><div class="eq-res-actions"><a id="eq-res-link" class="eq-btn" href="'+esc(found||urls[0])+'" target="_blank" rel="noopener"'+(found?'':' hidden')+'>Abrir em tamanho real</a><button type="button" class="eq-btn" data-action="res-close" aria-expanded="true" aria-controls="eq-res-content">Esconder a resolução</button></div>';}
 return '<section class="eq-res" id="eq-res" aria-labelledby="eq-res-title"><h2 id="eq-res-title">Resolução <span>passo a passo</span></h2><p class="eq-res-lead">O que a questão pede, o raciocínio e a resposta, em uma imagem.</p><div class="eq-res-box">'+body+'</div></section>';
}
function toggleResolution(open){
 const q=current();if(!q)return;RES.open[q.id]=open;render();
 const target=root.querySelector(open?'#eq-res-content':'.eq-res-toggle');if(target)target.focus({preventScroll:true});
}
root.addEventListener('load',event=>{const img=event.target;if(!img||img.id!=='eq-res-img')return;const q=byId[img.dataset.q];if(!q)return;const url=img.currentSrc||img.src;RES.found[q.id]=url;const m=url.match(/enem-2026-([a-z0-9-]+?)-questao-\d+(?:-ingles|-espanhol)?-([a-z]+)\.webp$/);if(m)RES.pattern[area(q).k]={slug:m[1],suffix:m[2]};img.hidden=false;const loading=root.querySelector('#eq-res-loading');if(loading)loading.hidden=true;const link=root.querySelector('#eq-res-link');if(link){link.href=url;link.hidden=false;}},true);
root.addEventListener('error',event=>{const img=event.target;if(!img||img.id!=='eq-res-img')return;const q=byId[img.dataset.q];if(!q)return;const urls=resUrls(q),next=Number(img.dataset.i||0)+1;if(next<urls.length){img.dataset.i=String(next);img.src=urls[next];return;}delete RES.found[q.id];RES.missing[q.id]=true;if(current()===q)render();},true);
function explainer(q){
 const busy=downloadsInProgress.has(q.id);
 return '<section class="eq-ai" id="eq-ai-help" aria-labelledby="eq-ai-title"><h2 id="eq-ai-title">Aprenda com <span>IA</span></h2><p class="eq-ai-lead">Baixe a questão, copie o prompt e use a IA para entender o raciocínio. A área é reconhecida automaticamente pela questão acima.</p><div class="eq-ai-box"><div class="eq-ai-step"><h3><b aria-hidden="true">1</b> Baixar a questão</h3><p id="eq-ai-current" class="eq-ai-context">'+esc(area(q).nome)+' · Questão '+q.n+(q.n<=5?(q.id.endsWith('en')?' · Inglês':' · Espanhol'):'')+'</p><button id="eq-download-question" type="button" class="eq-btn eq-ai-download" data-action="download-question"'+(busy?' disabled':'')+'>'+(busy?'Preparando download…':'Baixar a questão')+'</button>'+(q.t?'<p class="eq-ai-hint">O download completo inclui o texto de apoio e a questão em uma única imagem, sem as marcações da correção.</p>':'')+'<p id="eq-download-status" class="eq-ai-hint" role="status"></p><div id="eq-download-fallback" class="eq-ai-fallback" hidden><p>O navegador não permitiu baixar automaticamente. Abra e salve a imagem original; no celular, mantenha a imagem pressionada e escolha salvar. No computador, use “Salvar imagem como”.</p><a href="'+esc(IMG+q.f)+'" target="_blank" rel="noopener noreferrer">Abrir imagem da questão ↗</a>'+(q.t?'<a href="'+esc(IMG+q.t.f)+'" target="_blank" rel="noopener noreferrer">Abrir texto de apoio ↗</a>':'')+'</div><p class="eq-ai-label">Como você quer a explicação?</p><div class="eq-ai-modes" role="group" aria-label="Modo de explicação">'+Object.entries(AI_MODES).map(([key,m])=>'<button type="button" data-action="ai-mode" data-value="'+key+'" aria-pressed="'+(UI.aiMode===key)+'">'+m.title+'</button>').join('')+'</div><p id="eq-ai-mode-description" class="eq-ai-mode-description">'+AI_MODES[UI.aiMode].description+'</p></div><div class="eq-ai-step"><h3><b aria-hidden="true">2</b> Copie o prompt</h3><button id="eq-copy" type="button" class="eq-btn eq-ai-copy" data-action="copy">Copiar prompt de '+esc(area(q).nome)+'</button><details id="eq-ai-preview" class="eq-ai-preview"'+(UI.aiPreview?' open':'')+'><summary>Ver o texto do prompt</summary><label class="eq-ai-sr" for="eq-prompt">Prompt da questão atual</label><textarea class="eq-prompt" id="eq-prompt" readonly rows="9">'+esc(prompt(q))+'</textarea></details></div><div class="eq-ai-step"><h3><b aria-hidden="true">3</b> Cole na IA e anexe a imagem</h3><div class="eq-ai-links"><a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">ChatGPT ↗</a><a href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer">Gemini ↗</a><a href="https://claude.ai/" target="_blank" rel="noopener noreferrer">Claude ↗ <small>18+</small></a></div><p class="eq-ai-hint">Os links apenas abrem outra aba. Cole o prompt e anexe a imagem que baixou. Se salvou o texto de apoio separadamente, anexe os dois arquivos.</p><p class="eq-privacy">Nada é enviado automaticamente a uma IA. Os serviços podem exigir conta, ter limites ou cobrar. Claude exige 18 anos ou mais. A explicação pode conter erros e não substitui professores nem seu estudo individual.</p></div></div></section>';
}
function changeAIMode(mode){
 if(!AI_MODES[mode])return;UI.aiMode=mode;
 root.querySelectorAll('.eq-ai-modes button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.value===mode)));
 const q=current(),field=root.querySelector('#eq-prompt'),description=root.querySelector('#eq-ai-mode-description');
 if(q&&field)field.value=prompt(q);if(description)description.textContent=AI_MODES[mode].description;
}
async function fetchQuestionImage(file){
 const original=new URL(IMG+file,location.href),candidates=[];
 if(original.origin!==location.origin)candidates.push(new URL(original.pathname,location.origin).href);
 candidates.push(original.href);
 for(const url of [...new Set(candidates)]){
  const control=typeof AbortController==='function'?new AbortController():null;
  const timer=control?setTimeout(()=>control.abort(),12000):null;
  try{
   const response=await fetch(url,{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',signal:control?control.signal:undefined});
   if(!response.ok||!/^image\/(png|jpeg|webp|gif)/i.test(response.headers.get('Content-Type')||''))throw Error('Imagem indisponível');
   const blob=await response.blob();if(!blob.size)throw Error('Arquivo vazio');return blob;
  }catch(e){/* Tentar a imagem original se o domínio de teste não tiver o arquivo. */}
  finally{if(timer)clearTimeout(timer);}
 }
 throw Error('O servidor da imagem não liberou o download neste domínio.');
}
function imageFromBlob(blob){
 return new Promise((resolve,reject)=>{const url=URL.createObjectURL(blob),image=new Image();image.onload=()=>{URL.revokeObjectURL(url);resolve(image);};image.onerror=()=>{URL.revokeObjectURL(url);reject(Error('Não foi possível preparar a imagem.'));};image.src=url;});
}
async function combineQuestionImages(blobs){
 const images=await Promise.all(blobs.map(imageFromBlob)),width=Math.max(...images.map(img=>img.naturalWidth)),gap=16,height=images.reduce((sum,img)=>sum+img.naturalHeight,0)+gap*(images.length-1);
 if(width*height>24000000)throw Error('Imagem muito grande para reunir neste navegador.');
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;const ctx=canvas.getContext('2d');if(!ctx)throw Error('Este navegador não permite preparar a imagem completa.');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,width,height);
 let y=0;images.forEach(img=>{ctx.drawImage(img,Math.floor((width-img.naturalWidth)/2),y);y+=img.naturalHeight+gap;});
 return new Promise((resolve,reject)=>{canvas.toBlob(blob=>blob?resolve(blob):reject(Error('Não foi possível criar o arquivo completo.')),'image/png');});
}
function downloadImageBlob(blob,name){const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=name;root.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}
async function downloadQuestion(){
 const q=current();if(!q||downloadsInProgress.has(q.id))return;downloadsInProgress.add(q.id);
 const id=q.id,button=root.querySelector('#eq-download-question'),status=root.querySelector('#eq-download-status'),fallback=root.querySelector('#eq-download-fallback');if(button){button.disabled=true;button.textContent='Preparando download…';}if(status)status.textContent='Preparando a imagem da questão '+q.n+'…';if(fallback)fallback.hidden=true;
 try{
  const files=q.t?[q.t.f,q.f]:[q.f],blobs=await Promise.all(files.map(fetchQuestionImage));
  const blob=q.t?await combineQuestionImages(blobs):blobs[0];const extension=q.t?'png':blob.type.includes('png')?'png':blob.type.includes('jpeg')?'jpg':blob.type.includes('gif')?'gif':'webp';
  downloadImageBlob(blob,'enem-2026-questao-'+String(q.n).padStart(3,'0')+(q.n<=5?(q.id.endsWith('en')?'-ingles':'-espanhol'):'')+'.'+extension);
  const active=current();if(active&&active.id===id){const s=root.querySelector('#eq-download-status');if(s)s.textContent='Imagem pronta. Verifique se o navegador iniciou o download e autorize salvar se ele pedir confirmação.';}
  notify('Imagem da questão '+q.n+' pronta'+(q.t?' com o texto de apoio.':'.')+' Verifique o download no navegador.');
 }catch(e){
  const active=current();if(active&&active.id===id){const s=root.querySelector('#eq-download-status'),f=root.querySelector('#eq-download-fallback');if(s)s.textContent='O download automático foi bloqueado ou uma imagem não ficou disponível.';if(f)f.hidden=false;}
  notify('Questão '+q.n+': não foi possível baixar automaticamente. '+(active&&active.id===id?'Abra e salve as imagens originais abaixo.':'Volte a essa questão e use a opção de salvar as imagens originais.'));
 }finally{
  downloadsInProgress.delete(id);const active=current();if(active&&active.id===id){const b=root.querySelector('#eq-download-question');if(b){b.disabled=false;b.textContent='Baixar a questão';}}
 }
}

function backup(){const data={origem:location.origin,data:new Date().toISOString(),chave:KEY,armazenamentoOriginal:raw,estadoEmUso:S,aviso:issue};const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='backup-quiz-2026.json';root.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);notify('Cópia dos dados baixada. Não há importação automática nesta versão.');}
function image(q,file,label,w,h,shared=false){return '<div class="eq-image-wrap'+(shared?' eq-shared':'')+'">'+(shared?'<p><strong>'+esc(label)+'</strong></p>':'')+'<img '+(!shared?'id="eq-question-image" ':'')+'data-required="'+esc(file)+'" src="'+esc(IMG+file)+'" alt="'+esc(label)+'"'+(w?' width="'+w+'" height="'+h+'"':'')+' decoding="async"><div class="eq-image-error" data-error="'+esc(file)+'" hidden><p>Não foi possível carregar esta imagem. Recarregue a página ou abra o arquivo original.</p><a href="'+esc(IMG+file)+'" target="_blank" rel="noopener">Abrir a imagem original</a></div></div>';}
function work(){
 const q=current(),l=list();if(!q)return '<div class="eq-empty"><h2>Nenhuma questão com estes filtros.</h2><p>Experimente outra área ou veja todas as questões. Seu progresso foi preservado.</p><button class="eq-btn eq-btn-yellow" type="button" data-action="reset">Ver todas as questões</button></div>';
 UI.current=q.id;const ar=area(q),attempt=UI.status==='due'?UI.attempts[q.id]:null,marked=UI.status==='due'?(attempt&&attempt.letter):S.ans[q.id],done=!!marked,voided=q.a==='X',correct=marked===q.a,idx=l.findIndex(x=>x.id===q.id),rv=reviewing(q),prev=neighbor(-1),next=neighbor(1);
 const highlights=done&&!voided?q.o.filter(o=>o[0]===q.a||o[0]===marked).map(o=>'<i class="eq-highlight '+(o[0]===q.a?'is-correct':'is-wrong')+'" aria-hidden="true" style="left:'+o[1]+'%;top:'+o[2]+'%;width:'+o[3]+'%;height:'+o[4]+'%"></i>').join(''):'';
 let feedback='';if(done){let msg=voided?'Questão anulada na base: não conta como acerto ou erro.':correct?'Você acertou! Gabarito: '+q.a+'.':'Você marcou '+marked+'. O gabarito é '+q.a+'.';if(attempt&&attempt.message)msg+=' '+attempt.message;
 feedback='<div id="eq-feedback" tabindex="-1" role="status" class="eq-feedback '+(voided?'':correct?'is-correct':'is-wrong')+'"><strong>'+esc(msg)+'</strong>'+(!voided&&!correct&&!attempt?'<p>Errar dá uma pista do que estudar. Esta questão está na sua lista de revisão.</p>':'')+'<div class="eq-result-actions"><button type="button" class="eq-btn" data-action="retry">Tentar de novo</button>'+(!voided?'<button id="eq-review" type="button" class="eq-btn" data-action="review" aria-pressed="'+rv+'">'+(rv?'Na revisão · remover':'Revisar depois')+'</button>':'')+'</div>'+(rv?'<p class="eq-review-note">Próxima revisão: '+esc(S.rev[q.id].due.split('-').reverse().join('/'))+'. Use o filtro “Revisar hoje” na data indicada.</p>':'')+'</div>';}
 const statusLabel=x=>{const a=S.ans[x.id];return !a?'não respondida':x.a==='X'?'anulada':a===x.a?'acerto':'erro';};
 return '<div class="eq-layout"><div class="eq-study-column"><section class="eq-question" tabindex="0" aria-labelledby="eq-question-title"><div class="eq-question-head"><span class="eq-tag" style="--area:'+ar.cor+';--area-ink:'+ar.ink+'">'+ar.nome+'</span><h2 id="eq-question-title">Questão '+q.n+(q.n<=5?(q.id.endsWith('en')?' · Inglês':' · Espanhol'):'')+'</h2><span class="eq-position">'+(idx>=0?(idx+1)+' de '+l.length+' neste filtro':'Resposta desta questão')+'</span></div><div class="eq-paper"><div class="eq-caderno"><span>'+esc(q.n<=90?root.dataset.caderno1:root.dataset.caderno2)+'</span><button class="eq-btn" type="button" data-action="zoom">Ampliar</button></div>'+(q.t?image(q,q.t.f,q.t.label,null,null,true):'')+image(q,q.f,'Imagem do enunciado e das alternativas da questão '+q.n+' do Enem 2026',q.w,q.h).replace('</div></div>','</div>'+highlights+'</div>')+'</div><div class="eq-options" role="group" aria-label="Escolha sua resposta">'+LETTERS.map(letter=>'<button id="eq-answer-'+letter+'" type="button" class="eq-option '+(done&&!voided?(letter===q.a?'is-correct':letter===marked?'is-wrong':''):'')+'" data-action="answer" data-value="'+letter+'"'+(done||!ready(q)?' disabled':'')+' aria-label="Alternativa '+letter+(done&&!voided?(letter===q.a?': gabarito':letter===marked?': sua resposta':''):'')+'">'+letter+'</button>').join('')+'</div><p class="eq-option-hint">'+(done?'Gabarito: '+(voided?'anulada':q.a)+'. A correção segue a base do Quiz 2026.':ready(q)?'Toque em A, B, C, D ou E para responder.':'Carregando as imagens da questão…')+'</p>'+feedback+'<nav class="eq-question-nav" aria-label="Navegar pelas questões"><button id="eq-prev" type="button" class="eq-btn" data-action="prev"'+(!prev?' disabled':'')+'>Anterior</button><button id="eq-next" type="button" class="eq-btn eq-btn-yellow" data-action="next"'+(!next?' disabled':'')+'>Próxima questão</button></nav></section>'+resolution(q)+explainer(q)+'</div><aside class="eq-side"><details class="eq-map" id="eq-map"'+(UI.map?' open':'')+'><summary>Mapa deste filtro · '+l.length+'</summary><div class="eq-map-grid">'+l.map(x=>'<button type="button" data-action="go" data-value="'+x.id+'" class="'+(x.id===q.id?'is-current ':'')+(S.ans[x.id]?(x.a==='X'?'is-void':S.ans[x.id]===x.a?'is-correct':'is-wrong'):'')+(reviewing(x)?' has-review':'')+'" aria-label="Questão '+x.n+', '+statusLabel(x)+(reviewing(x)?', para revisar':'')+'"'+(x.id===q.id?' aria-current="true"':'')+'>'+x.n+'</button>').join('')+'</div><p class="eq-legend">Verde: acerto · Vermelho: erro · Cinza: anulada. O ponto marca uma revisão pendente.</p></details><p class="eq-source">Questões e gabaritos da base 2026 fornecida ao projeto. A questão 159 está marcada como anulada. Acertos simples não equivalem à nota TRI do Enem.</p></aside></div>';
}
/* ---- álbum de questões: cards quadrados mostrando só o topo da imagem ---- */
const situation=q=>{const a=S.ans[q.id];return !a?['','Não respondida']:q.a==='X'?['nul','Anulada']:a===q.a?['ok','Acertou']:['no','Errou'];};
const langOf=q=>q.n>5?'':q.id.endsWith('en')?' · Inglês':' · Espanhol';
let gridHTML='';
function card(q){
 const ar=area(q),[c,t]=situation(q),r=reviewing(q);
 return '<button type="button" class="pol a-'+ar.k+'" data-open="'+q.id+'" aria-label="Questão '+q.n+', '+ar.nome+langOf(q)+', '+t.toLowerCase()+(r?', para revisar':'')+'. Abrir"><span class="pic"><i>'+q.n+'</i><img src="'+esc(IMG+q.f)+'" alt="" loading="lazy" decoding="async" width="'+q.w+'" height="'+q.h+'"></span><b>Questão '+q.n+'</b><small>'+ar.nome+langOf(q)+'</small><em class="'+c+'">'+t+(r?' · revisar':'')+'</em></button>';
}
function drawAlbum(){
 const all=Q.filter(q=>(q.n>5||q.id.endsWith(S.lang))&&(!UI.day||(q.n<=90?'1':'2')===UI.day)),xs=base(),l=list();
 const seg=(id,key,cur,opts)=>{const box=root.querySelector(id),f=document.activeElement,had=box.contains(f)&&f.dataset[key];
  box.innerHTML=opts.map(([v,t,n])=>'<button type="button" data-'+key+'="'+v+'" aria-pressed="'+(cur===v)+'">'+t+'<span>'+n+'</span></button>').join('');
  if(had)box.querySelector('[data-'+key+'="'+had+'"]').focus({preventScroll:true});};
 seg('#eq-areas','area',UI.area,[['all','Todas',all.length],...AREAS.map(a=>[a.k,a.nome,all.filter(q=>area(q)===a).length])]);
 seg('#eq-status','status',UI.status,[['all','Todas'],['pending','Não respondidas'],['wrong','Erros'],['review','Para revisar'],['due','Revisar hoje']].map(([v,t])=>[v,t,xs.filter(q=>inStatus(q,v)).length]));
 root.querySelector('#eq-lang').value=S.lang;
 root.querySelector('.eq-language').hidden=UI.area!=='all'&&UI.area!=='linguagens'||UI.day==='2';
 root.querySelector('#eq-count').textContent=l.length===1?'1 questão':l.length+' questões';
 const html=l.length?l.map(card).join(''):'<div class="vazio"><p>Nenhuma questão com esses filtros.</p><button type="button" class="btn" data-action="reset">Ver todas as questões</button></div>';
 if(html!==gridHTML){gridHTML=html;root.querySelector('#eq-grid').innerHTML=html;}
}
function drawBar(){const q=UI.open&&current();if(!q)return;const l=list(),i=l.findIndex(x=>x.id===q.id);
 root.querySelector('#eq-bar-prev').disabled=!neighbor(-1);root.querySelector('#eq-bar-next').disabled=!neighbor(1);
 root.querySelector('#eq-bar-pos').textContent=i>=0?(i+1)+' de '+l.length:'Questão '+q.n;}
function openQuestion(id){
 UI.open=true;root.querySelector('#eq-full').hidden=false;document.body.classList.add('noscroll');go(byId[id]);
}
function closeQuestion(){
 const id=UI.current;UI.open=false;UI.pin=null;root.querySelector('#eq-full').hidden=true;document.body.classList.remove('noscroll');render();
 const c=root.querySelector('[data-open="'+id+'"]');if(c){c.focus({preventScroll:true});c.scrollIntoView({block:'nearest'});}
 if(/^#q\d+$/.test(location.hash))history.replaceState(null,'','#questoes');
}

function render(){
 const expanded=root.querySelector('#eq-ai-preview');if(expanded)UI.aiPreview=expanded.open;const map=root.querySelector('#eq-map');if(map)UI.map=map.open;
 drawAlbum();
 const xs=base(),answered=xs.filter(q=>S.ans[q.id]),right=answered.filter(q=>q.a!=='X'&&S.ans[q.id]===q.a).length,wrong=answered.filter(q=>q.a!=='X'&&S.ans[q.id]!==q.a).length;
 root.querySelector('#eq-answered').textContent=answered.length;root.querySelector('#eq-right').textContent=right;root.querySelector('#eq-wrong').textContent=wrong;root.querySelector('#eq-reviews').textContent=xs.filter(reviewing).length;
 root.querySelector('#eq-progress').max=xs.length;root.querySelector('#eq-progress').value=answered.length;root.querySelector('#eq-progress-note').textContent=answered.length+' de '+xs.length+' respondidas nesta seleção';
 const warning=root.querySelector('#eq-storage');warning.hidden=!locked;if(locked)warning.querySelector('p').textContent=issue+' Você pode continuar só nesta sessão. Os dados com problema não serão sobrescritos. Baixe uma cópia antes de corrigir. Recarregar perde as alterações temporárias.';
 root.querySelector('#eq-work').innerHTML=UI.open?work():'';drawBar();const q=current();if(q){root.querySelectorAll('img[data-required]').forEach(img=>{if(img.complete){if(img.naturalWidth>0){UI.loaded.add(img.dataset.required);UI.failed.delete(img.dataset.required);}else{UI.loaded.delete(img.dataset.required);UI.failed.add(img.dataset.required);}}});root.querySelectorAll('.eq-image-error').forEach(e=>{e.hidden=!UI.failed.has(e.dataset.error);});updateReady();}
}
function updateReady(){const q=current();if(!q)return;const done=UI.status==='due'?UI.attempts[q.id]:S.ans[q.id];root.querySelectorAll('.eq-option').forEach(b=>{b.disabled=!!done||!ready(q);});if(!done){const hint=root.querySelector('.eq-option-hint');if(hint)hint.textContent=ready(q)?'Toque em A, B, C, D ou E para responder.':UI.failed.has(q.f)||(q.t&&UI.failed.has(q.t.f))?'Uma imagem não carregou. Abra o arquivo original ou recarregue a página.':'Carregando as imagens da questão…';}}
function zoom(){const q=current();if(!q)return;const modal=root.querySelector('#eq-zoom');modal.querySelector('.eq-zoom-scroll').innerHTML=(q.t?'<p>'+esc(q.t.label)+'</p><img src="'+esc(IMG+q.t.f)+'" alt="'+esc(q.t.label)+'">':'')+'<img src="'+esc(IMG+q.f)+'" alt="Questão '+q.n+' ampliada" style="width:'+Math.max(q.w,620)+'px">';if(typeof modal.showModal==='function')modal.showModal();else{window.open(IMG+q.f,'_blank','noopener');}}
root.innerHTML=`<div class="pad">
<input id="eq-num" class="fname" type="search" inputmode="numeric" placeholder="Número da questão" aria-label="Filtrar pelo número da questão; Enter abre" autocomplete="off">
<div class="fil"><label class="sel">Prova<select id="eq-day"><option value="">Os dois dias</option><option value="1">1º dia</option><option value="2">2º dia</option></select></label>
<label class="sel eq-language">Língua estrangeira<select id="eq-lang"><option value="en">Inglês</option><option value="es">Espanhol</option></select></label>
<label class="sel">Ordenar<select id="eq-sort"><option value="num">Por número</option><option value="pending">Não respondidas primeiro</option><option value="wrong">Erros primeiro</option></select></label></div>
<div class="fil fil2"><div><p class="flab">Área</p><div class="seg" id="eq-areas"></div></div><div><p class="flab">Situação</p><div class="seg" id="eq-status"></div></div></div>
<div class="linha"><p class="cnt" id="eq-count"></p><p class="placar"><span id="eq-progress-note"></span> · <b id="eq-right">0</b> acertos · <b id="eq-wrong">0</b> erros · <b id="eq-reviews">0</b> para revisar<span id="eq-answered" hidden></span></p></div>
<progress id="eq-progress" max="180" value="0" aria-label="Progresso nesta seleção"></progress>
<div id="eq-storage" class="eq-storage" role="alert" hidden><p></p><button class="eq-btn" data-action="backup" type="button">Baixar cópia dos meus dados</button></div>
<div class="grid" id="eq-grid"></div>
<footer class="rodape"><p>Seu progresso fica só neste navegador e endereço do site. Limpar os dados do navegador pode apagar suas respostas.</p><p>Projeto independente, sem vínculo com o Inep ou o MEC.</p></footer></div>
<div class="afull" id="eq-full" role="dialog" aria-modal="true" aria-label="Questão ampliada" hidden><div class="barra"><button type="button" class="btn" id="eq-bar-prev" data-action="prev" aria-label="Questão anterior">‹</button><span id="eq-bar-pos"></span><button type="button" class="btn" id="eq-bar-next" data-action="next" aria-label="Próxima questão">›</button><button type="button" class="btn fecha" data-action="close-card">Fechar</button></div><div class="folha" id="eq-sheet"><div id="eq-work"></div></div></div>
<div id="eq-toast" class="eq-toast" role="status" aria-live="polite" hidden></div>
<dialog id="eq-zoom" class="eq-zoom" aria-label="Imagens ampliadas da questão"><button class="eq-btn" type="button" data-action="close-zoom">Fechar ampliação</button><div class="eq-zoom-scroll"></div></dialog>`;

root.addEventListener('load',event=>{const e=event.target;if(e.dataset&&e.dataset.required){UI.loaded.add(e.dataset.required);UI.failed.delete(e.dataset.required);updateReady();}},true);
root.addEventListener('error',event=>{const e=event.target;if(e.dataset&&e.dataset.required){UI.loaded.delete(e.dataset.required);UI.failed.add(e.dataset.required);const box=e.parentElement.querySelector('.eq-image-error');if(box)box.hidden=false;updateReady();}},true);
root.addEventListener('click',event=>{const b=event.target.closest('[data-action],[data-area],[data-status],[data-open]');if(!b||!root.contains(b))return;if(b.dataset.open){openQuestion(b.dataset.open,b);return;}if(b.dataset.area){changeFilter('area',b.dataset.area);return;}if(b.dataset.status){changeFilter('status',b.dataset.status);return;}const a=b.dataset.action,v=b.dataset.value;if(a==='answer')answer(v);if(a==='prev')go(neighbor(-1));if(a==='next')go(neighbor(1));if(a==='go')go(byId[v]);if(a==='retry')retry();if(a==='review')toggleReview();if(a==='copy')copyPrompt();if(a==='ai-mode')changeAIMode(v);if(a==='download-question')downloadQuestion();if(a==='backup')backup();if(a==='zoom')zoom();if(a==='res-open')toggleResolution(true);if(a==='res-close')toggleResolution(false);if(a==='close-zoom')root.querySelector('#eq-zoom').close();if(a==='close-card')closeQuestion();if(a==='reset'){UI.day='';UI.num='';root.querySelector('#eq-day').value='';root.querySelector('#eq-num').value='';UI.area='all';UI.status='all';UI.pin=null;UI.attempts={};UI.current=null;remember();}});
root.addEventListener('change',event=>{if(event.target.id==='eq-day'){UI.day=event.target.value;UI.pin=null;render();}if(event.target.id==='eq-sort'){UI.sort=event.target.value;render();}if(event.target.id==='eq-lang')changeFilter('lang',event.target.value);});
root.querySelector('#eq-num').addEventListener('input',e=>{UI.num=e.target.value.replace(/\D/g,'').replace(/^0+/,'');render();});
root.querySelector('#eq-num').addEventListener('keydown',e=>{if(e.key==='Enter'&&UI.num){e.preventDefault();const q=list().find(x=>x.n===Number(UI.num));if(q)openQuestion(q.id);else notify('Escolha uma questão de 1 a 180.');}});
root.querySelector('#eq-sheet').addEventListener('click',e=>{if(e.target===e.currentTarget)closeQuestion();});
document.addEventListener('keydown',e=>{if(!UI.open||root.querySelector('#eq-zoom').open)return;if(e.key==='Escape'){e.preventDefault();closeQuestion();}
 if(e.key==='Tab'){const f=[...root.querySelectorAll('#eq-full :is(button,a,summary,textarea,[tabindex="0"])')].filter(x=>!x.disabled&&x.offsetParent);if(!f.length)return;const a=document.activeElement,first=f[0],last=f[f.length-1],inside=root.querySelector('#eq-full').contains(a);if(e.shiftKey&&(a===first||!inside)){e.preventDefault();last.focus();}else if(!e.shiftKey&&(a===last||!inside)){e.preventDefault();first.focus();}}});
/* imagem que não carrega: o card mostra o número sobre a cor da área */
root.addEventListener('error',e=>{if(e.target.matches&&e.target.matches('.pic img'))e.target.remove();},true);
root.addEventListener('keydown',event=>{if(event.ctrlKey||event.metaKey||event.altKey||!event.target.closest('.eq-question')||event.target.closest('input,textarea,select,[contenteditable]'))return;const k=event.key.toUpperCase();if(LETTERS.includes(k)){event.preventDefault();answer(k);}else if(event.key==='ArrowRight'){event.preventDefault();go(neighbor(1));}else if(event.key==='ArrowLeft'){event.preventDefault();go(neighbor(-1));}});
root.addEventListener('toggle',event=>{if(event.target.id==='eq-ai-preview')UI.aiPreview=event.target.open;if(event.target.id==='eq-map')UI.map=event.target.open;},true);
root.querySelector('#eq-zoom').addEventListener('click',event=>{if(event.target===root.querySelector('#eq-zoom'))event.target.close();});
function refresh(){latest();render();}
window.addEventListener('storage',event=>{if(event.key===KEY||event.key===null){refresh();notify('Seu progresso foi atualizado a partir de outra aba.');}});
window.addEventListener('pageshow',event=>{if(event.persisted)refresh();});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refresh();});
render();root.dataset.initialized='true';
window.EE_ABRIR_QUESTAO=n=>jump(n);window.EE_FECHAR_QUESTAO=()=>{if(UI.open)closeQuestion();};window.EE_REVISAR=()=>changeFilter('status','due');
})();
