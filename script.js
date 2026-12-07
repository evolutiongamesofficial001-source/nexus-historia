/* ================= CONFIGURAÇÃO ================= */
// Gere o ROT13 da sua chave Groq (gsk_...) e cole abaixo.
// AVISO: ROT13 só ofusca, NÃO protege. Use chave com limite de gasto.
const GROQ_ROT13 = "tfx_NqU8Nr8ZPYHM9W4zy4ZgJTqlo3SL2Qmbj7BSPvYMet4cwZwKmxqU";
const GROQ_MODEL = "openai/gpt-oss-20b";
// Config do Firebase (Realtime Database)
const FB_CONFIG = {apiKey:"", authDomain:"", databaseURL:"https://SEU-PROJETO-default-rtdb.firebaseio.com", projectId:"", appId:""};
/* ================================================= */

const $=s=>document.querySelector(s);
addEventListener('error',e=>{try{toast('Erro: '+(e.message||'desconhecido'))}catch(_){}});
addEventListener('unhandledrejection',e=>{try{toast('Erro: '+((e.reason&&e.reason.message)||e.reason))}catch(_){}});
const rot13=s=>s.replace(/[a-z]/gi,c=>{const b=c<='Z'?65:97;return String.fromCharCode((c.charCodeAt(0)-b+13)%26+b)});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clamp=n=>Math.max(0,Math.min(100,Math.round(n)));
const MONTHS=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const U='United States of America',R='Russia',GB='United Kingdom';
// [id(nome no mapa), nome na época, economia, militar, estabilidade]
const ERAS=[
{id:'modern',n:'Era Moderna',y:2025,m:0,sub:'Mundo multipolar, IA, guerras por procuração e disputa por chips e energia.',ctx:'Mundo atual de 2025: OTAN, BRICS, guerra na Ucrânia, rivalidade EUA-China, armas nucleares, economia globalizada.',
 list:[[U,'Estados Unidos',92,95,58],['China','China',88,85,66],[R,'Rússia',58,88,50],['Brazil','Brasil',62,48,55],['India','Índia',70,72,57],['Germany','Alemanha',80,50,72],['France','França',74,70,60],[GB,'Reino Unido',76,68,64],['Japan','Japão',82,52,78],['Turkey','Turquia',55,66,50],['Iran','Irã',40,60,38],['Israel','Israel',60,78,52],['Ukraine','Ucrânia',32,66,42],['Saudi Arabia','Arábia Saudita',66,58,60],['South Africa','África do Sul',44,40,46],['Mexico','México',58,44,48],['Argentina','Argentina',45,36,40],['Australia','Austrália',68,45,80],['Canada','Canadá',78,42,82],['Egypt','Egito',46,52,45],['Nigeria','Nigéria',38,34,40],['South Korea','Coreia do Sul',72,70,66],['Indonesia','Indonésia',56,46,58],['Pakistan','Paquistão',36,64,38]]},
{id:'cold',n:'Guerra Fria',y:1962,m:9,sub:'Outubro de 1962: mísseis em Cuba e o mundo à beira da guerra nuclear.',ctx:'Outubro de 1962, Guerra Fria, crise dos mísseis de Cuba, EUA vs URSS, OTAN vs Pacto de Varsóvia, descolonização, corrida espacial e nuclear.',
 list:[[U,'Estados Unidos',95,95,62],[R,'União Soviética',70,95,58],['China','China',40,60,55],[GB,'Reino Unido',62,62,66],['France','França',58,60,50],['Germany','Alemanha Ocidental',66,36,60],['Cuba','Cuba',22,38,46],['India','Índia',36,46,54],['Japan','Japão',60,20,70],['Brazil','Brasil',40,32,44],['Egypt','Egito',28,42,44],['Israel','Israel',36,58,56],['Turkey','Turquia',30,50,48],['Mexico','México',36,26,54],['Canada','Canadá',56,30,78],['Australia','Austrália',50,28,76],['Poland','Polônia',30,46,50],['Italy','Itália',52,34,52],['Spain','Espanha',32,26,55],['Argentina','Argentina',40,28,38],['South Africa','África do Sul',36,32,50],['Vietnam','Vietnã',14,36,34],['Iran','Irã',24,28,44],['Indonesia','Indonésia',20,34,42]]},
{id:'ww2',n:'2ª Guerra Mundial',y:1939,m:8,sub:'Setembro de 1939: a Alemanha invade a Polônia e o Eixo e os Aliados se formam.',ctx:'Setembro de 1939, início da Segunda Guerra Mundial: Eixo (Alemanha, Itália, Japão) vs Aliados, Pacto Molotov-Ribbentrop, tecnologia da época (sem armas nucleares ainda).',
 list:[['Germany','Alemanha Nazista',82,92,66],[R,'União Soviética',66,88,52],[GB,'Reino Unido',80,72,62],['France','França',68,70,48],[U,'Estados Unidos',90,46,64],['Italy','Itália',52,58,50],['Japan','Império do Japão',66,78,60],['China','China',28,46,30],['Poland','Polônia',28,42,46],['Canada','Canadá',54,24,70],['Australia','Austrália',46,22,72],['India','Índia Britânica',30,28,40],['Brazil','Brasil',34,22,46],['Turkey','Turquia',24,30,52],['Spain','Espanha',18,24,20],['Argentina','Argentina',38,22,48],['Egypt','Egito',20,16,40],['Mexico','México',26,18,46],['South Africa','África do Sul',34,20,54],['Ethiopia','Etiópia',8,10,28]]},
{id:'ww1',n:'1ª Guerra Mundial',y:1914,m:6,sub:'Julho de 1914: um assassinato em Sarajevo acende os impérios da Europa.',ctx:'Julho de 1914, Europa de impérios: Tríplice Entente vs Tríplice Aliança, assassinato do arquiduque Francisco Ferdinando, alianças em cadeia, tecnologia da época (trincheiras, telégrafo, sem aviação pesada).',
 list:[['Germany','Império Alemão',86,90,62],[R,'Império Russo',56,78,40],[GB,'Império Britânico',88,76,60],['France','França',66,70,54],[U,'Estados Unidos',92,38,66],['Austria','Áustria-Hungria',54,60,38],['Italy','Itália',46,50,48],['Japan','Japão',48,56,60],['Turkey','Império Otomano',24,40,30],['Serbia','Sérvia',14,30,38],['Belgium','Bélgica',44,22,58],['Romania','Romênia',22,30,48],['Brazil','Brasil',28,16,48],['China','China (Qing)',18,24,22],['Canada','Canadá',40,14,64],['Australia','Austrália',34,12,64],['India','Índia Britânica',24,20,42],['Spain','Espanha',26,20,46]]}];
ERAS.push({id:'custom',n:'Cenário personalizado',y:2025,m:0,sub:'Escolha o ano e descreva o contexto histórico que a IA deve seguir.',ctx:'',list:[]});
const CC={'United States of America':'US','China':'CN','Russia':'RU','Brazil':'BR','India':'IN','Germany':'DE','France':'FR','United Kingdom':'GB','Japan':'JP','Turkey':'TR','Iran':'IR','Israel':'IL','Ukraine':'UA','Saudi Arabia':'SA','South Africa':'ZA','Mexico':'MX','Argentina':'AR','Australia':'AU','Canada':'CA','Egypt':'EG','Nigeria':'NG','South Korea':'KR','Indonesia':'ID','Pakistan':'PK','Cuba':'CU','Poland':'PL','Vietnam':'VN','Italy':'IT','Spain':'ES','Austria':'AT','Serbia':'RS','Belgium':'BE','Romania':'RO','Ethiopia':'ET'};
// código numérico ISO do mapa -> ISO alpha-2
const N2C=Object.fromEntries("004AF008AL012DZ024AO031AZ032AR036AU040AT044BS050BD051AM056BE064BT068BO070BA072BW076BR084BZ090SB096BN100BG104MM108BI112BY116KH120CM124CA140CF144LK148TD152CL156CN158TW170CO178CG180CD188CR191HR192CU196CY203CZ204BJ208DK214DO218EC222SV226GQ231ET232ER233EE238FK242FJ246FI250FR258PF260TF262DJ266GA268GE270GM275PS276DE288GH300GR304GL320GT324GN328GY332HT340HN348HU352IS356IN360ID364IR368IQ372IE376IL380IT384CI388JM392JP398KZ400JO404KE408KP410KR414KW417KG418LA422LB426LS428LV430LR434LY440LT442LU450MG454MW458MY466ML478MR484MX496MN498MD499ME504MA508MZ512OM516NA524NP528NL540NC554NZ558NI562NE566NG578NO586PK591PA598PG600PY604PE608PH616PL620PT624GW626TL630PR634QA642RO643RU646RW682SA686SN688RS694SL703SK704VN705SI706SO710ZA716ZW724ES728SS729SD732EH740SR748SZ752SE756CH760SY762TJ764TH768TG780TT784AE788TN792TR795TM800UG804UA807MK818EG826GB834TZ840US854BF858UY860UZ862VE887YE894ZM".match(/\d{3}[A-Z]{2}/g).map(x=>[x.slice(0,3),x.slice(3)]));
const NOPLAY=new Set(['PF','TF','FK','GL','NC','PR','EH','AQ']);
const DN=(()=>{try{return new Intl.DisplayNames(['pt-BR'],{type:'region'})}catch(e){return null}})();
const nameOf=cc=>{if(cc==='XK')return 'Kosovo';try{return DN?DN.of(cc):cc}catch(e){return cc}};
const flag=cc=>cc==='XK'?'🇽🇰':String.fromCodePoint(...[...cc].map(c=>127397+c.charCodeAt(0)));
const ccOf=f=>(f.id!=null&&N2C[String(f.id).padStart(3,'0')])||(f.properties.name==='Kosovo'?'XK':null);
 
let ERA,LIST=[],MAP={},mode,S,slot,code,ref,isHost=false,chatRef=null,busy=false,selEra='modern',selC=null,gMap=null,feats=[],path,proj,zoomB,Q=[],mapMode='normal',pickCb=null,pickTaken=[];
const uid=localStorage.getItem('nx_uid')||('u'+Math.random().toString(36).slice(2,10));localStorage.setItem('nx_uid',uid);
const eraOf=id=>ERAS.find(e=>e.id===id);
const byId=id=>MAP[id];
const getEc=()=>selEra==='custom'?{y:+$('#cYear').value||2025,ctx:$('#cCtx').value.trim()}:null;
const W=id=>S.world[id]||(S.world[id]={eco:MAP[id].eco,mil:MAP[id].mil,stb:MAP[id].stb});
const pw=w=>w.eco*.4+w.mil*.4+w.stb*.2;
const addM=(d,n)=>{const t=d.y*12+d.m+n;return{y:Math.floor(t/12),m:t%12}};
function setEra(id,ec){
  ERA=eraOf(id)||eraOf('modern');
  if(ERA.id==='custom'&&ec){ERA.y=+ec.y||2025;ERA.ctx=ec.ctx||'';ERA.n='Cenário '+ERA.y}
  buildList();
}
function buildList(){
  const ov={};ERA.list.forEach(a=>ov[CC[a[0]]]=a);
  const k=(ERA.id==='modern'||ERA.id==='custom')?1:.7,seen={};LIST=[];
  const mk=(cc,name)=>{if(!cc||seen[cc]||NOPLAY.has(cc))return;seen[cc]=1;const o=ov[cc],h=[...cc].reduce((a,c)=>a*31+c.charCodeAt(0),7);
    LIST.push(o?{id:cc,n:o[1],eco:o[2],mil:o[3],stb:o[4],minor:0}:{id:cc,n:name,eco:Math.round(k*(14+h%30)),mil:Math.round(k*(10+(h>>3)%32)),stb:30+(h>>5)%40,minor:1})};
  feats.forEach(f=>mk(f.cc,nameOf(f.cc)));
  ERA.list.forEach(a=>mk(CC[a[0]],a[1]));
  LIST.forEach(x=>x.f=flag(x.id));MAP=Object.fromEntries(LIST.map(x=>[x.id,x]));
  const dl=$('#cl');if(dl)dl.innerHTML=LIST.map(x=>`<option value="${esc(x.n)}">`).join('');
}
const sortedList=()=>[...LIST].sort((a,b)=>a.minor-b.minor||a.n.localeCompare(b.n,'pt'));
function toast(t){const e=$('#toast');if(!e)return;e.textContent=t;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',3600)}
 
/* ---------- MAPA ---------- */
async function initMap(){
  if(!window.d3||!window.topojson)return toast('Bibliotecas do mapa não carregaram. O jogo funciona sem o mapa.');
  try{
    const w=await (await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json')).json();
    feats=topojson.feature(w,w.objects.countries).features;feats.forEach(f=>f.cc=ccOf(f));
  }catch(e){return toast('Não foi possível carregar o mapa (verifique a internet).')}
  const svg=d3.select('#map');gMap=svg.append('g');
  gMap.selectAll('path').data(feats).join('path').attr('class','co').on('click',(e,d)=>onCountry(d.cc));if(!matchMedia('(hover:none)').matches)gMap.selectAll('path').append('title').text(d=>d.cc?nameOf(d.cc):d.properties.name);
  zoomB=d3.zoom().scaleExtent([1,40]).on('zoom',e=>{gMap.attr('transform',e.transform);svg.node().style.setProperty('--sw',(.6/e.transform.k).toFixed(3))});
  svg.call(zoomB);fit();buildList();if(S)render();else paint();$('#map').classList.add('on');
  addEventListener('resize',()=>{clearTimeout(fit.t);fit.t=setTimeout(fit,150)});
}
function fit(){
  if(!gMap)return;const W_=innerWidth,H=innerHeight;proj=d3.geoNaturalEarth1().fitExtent([[10,60],[W_-10,H-10]],{type:'Sphere'});
  path=d3.geoPath(proj);gMap.selectAll('path').attr('d',path);
}
function paint(mine,owners,sel){
  if(!gMap)return;
  gMap.selectAll('path').attr('class',d=>{const n=d.cc;if(!n||!MAP[n])return 'co';let c='co act';if(S&&S.wars&&S.wars.some&&S.wars.some(w=>w.a===n||w.b===n))c+=' war';
    if(n===mine)c+=' mine';else if(owners&&owners[n])c+=' oth';
    else if(mapMode==='rel'&&S&&S.rel&&S.rel[n]){const s=S.rel[n].s;c+=s==='aliado'?' ali':s==='hostil'?' hos':s==='guerra'?' gue':''}
    if(n===sel)c+=' sel';return c});
}
function onCountry(cc){if(!S||!document.body.classList.contains('ingame')||!cc||!MAP[cc])return;pickC(cc,false)}
function pickC(id,zoom){selC=id;tab('pais');$('#side').classList.remove('min');render();if(zoom)focusOn(id)}
function focusOn(id){
  if(!gMap)return;const f=feats.find(x=>x.cc===id);if(!f||!zoomB)return;
  const [[x0,y0],[x1,y1]]=path.bounds(f),Wd=innerWidth,H=innerHeight,k=Math.min(12,.45/Math.max((x1-x0)/Wd,(y1-y0)/H));
  d3.select('#map').transition().duration(1200).call(zoomB.transform,d3.zoomIdentity.translate(Wd*.4,H/2).scale(Math.max(1,k)).translate(-(x0+x1)/2,-(y0+y1)/2));
}
function toggleMap(){mapMode=mapMode==='normal'?'rel':'normal';render()}
 
/* ---------- PÁGINAS ---------- */
function show(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('on'));$('#'+id).classList.add('on');
  document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.p===id||(id!=='menu'&&id!=='eras'&&id!=='how'&&id!=='cfg'&&b.dataset.p==='play')));
  if(id==='slots'){try{drawSlots()}catch(e){toast('Erro nos slots: '+e.message)}}
  if(id==='cfg')drawCfg();
  if(id==='play'){try{drawCont()}catch(e){}}
  if(!document.body.classList.contains('ingame')){setEra(selEra,getEc());paint()}
  if(id==='play'||id==='friends'){$('#curEra').textContent=ERA.n+' · '+ERA.y;$('#fEra').textContent=ERA.n}
  if(window.d3&&zoomB&&!document.body.classList.contains('ingame'))d3.select('#map').transition().duration(800).call(zoomB.transform,d3.zoomIdentity);
  $('#'+id).scrollTop=0;
}
document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>show(b.dataset.p));
const TABS=['dec','pais','rank','log','adv'];
function tab(n){document.querySelectorAll('.tabs button[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===n));TABS.forEach(t=>$('#t-'+t).style.display=t===n?'':'none')}
document.querySelectorAll('.tabs button[data-t]').forEach(b=>b.onclick=()=>tab(b.dataset.t));
function drawEras(){
  $('#eraList').innerHTML=ERAS.map(e=>`<div class="box card ${e.id===selEra?'sel':''}" data-e="${e.id}"><div class="yr">${e.id==='custom'?'✦':e.y}</div><h3>${e.id==='custom'?'Cenário personalizado':e.n}</h3><p class="sub" style="margin:4px 0 0;font-size:13px">${e.sub}</p></div>`).join('');
  document.querySelectorAll('#eraList .card').forEach(c=>c.onclick=()=>{selEra=c.dataset.e;setEra(selEra,getEc());drawEras();paint()});
  $('#customBox').style.display=selEra==='custom'?'':'none';
}
 
/* ---------- IA (Groq) ---------- */
async function ai(messages,json){
  if(GROQ_ROT13.startsWith('COLE')) throw new Error('Configure a chave Groq (ROT13) no código.');
  const call=useJson=>fetch('https://api.groq.com/openai/v1/chat/completions',{method:'POST',
    headers:{'Content-Type':'application/json','Authorization':'Bearer '+rot13(GROQ_ROT13)},
    body:JSON.stringify({model:GROQ_MODEL,messages,temperature:.8,max_tokens:1500,...(useJson?{response_format:{type:'json_object'}}:{})})});
  let r=await call(json);
  if(!r.ok&&json&&r.status===400)r=await call(false); // o modo JSON da Groq falha às vezes; tenta sem ele
  if(!r.ok){let m='';try{m=(await r.json()).error.message}catch(e){}throw new Error('Erro Groq '+r.status+(m?': '+m.slice(0,160):''))}
  return (await r.json()).choices[0].message.content;
}
/* ---------- PERFIS, GUERRAS E MENSAGENS ---------- */
const TRAITS=[['militarista','prioriza força militar e prestígio; ataca vizinhos fracos quando se sente forte'],['expansionista','quer território e influência; busca guerras oportunistas'],['comerciante','prioriza lucro e rotas; prefere acordos e embargos a guerras'],['isolacionista','evita alianças e conflitos; reage mal a pressão'],['ideológico','promove sua ideologia; aliado de afins e hostil aos rivais'],['defensivo','busca segurança e alianças de proteção; só entra em guerra se atacado'],['oportunista','muda de lado conforme o vento e explora crises'],['diplomata','busca mediar, firmar tratados e evitar guerras']];
const hash=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const profile=cc=>TRAITS[hash(cc)%8];
function rivalOf(cc){const top=[...LIST].sort((a,b)=>(b.eco+b.mil)-(a.eco+a.mil)).slice(0,14).filter(x=>x.id!==cc);return top[hash(cc+'r')%top.length]}
const LAB={alianca:'Proposta de aliança',paz:'Proposta de paz',comercio:'Proposta comercial',ultimato:'Ultimato',ameaca:'Ameaça',aviso:'Aviso'};
const typeOf=t=>{t=String(t).toLowerCase();return t.includes('alian')?'alianca':t.includes('paz')?'paz':t.includes('comer')?'comercio':t.includes('ultim')?'ultimato':t.includes('amea')?'ameaca':'aviso'};
const atWar=(a,b)=>(S.wars||[]).some(w=>(w.a===a&&w.b===b)||(w.a===b&&w.b===a));
const warsOf=id=>(S.wars||[]).filter(w=>w.a===id||w.b===id).map(w=>w.a===id?w.b:w.a);
function addWar(a,b,why){S.wars=S.wars||[];if(a&&b&&a!==b&&MAP[a]&&MAP[b]&&!atWar(a,b)){S.wars.push({a,b,why:why||'',d:`${MONTHS[S.date.m]} ${S.date.y}`});S.pacts=(S.pacts||[]).filter(p=>!((p.a===a&&p.b===b)||(p.a===b&&p.b===a)))}}
function endWar(a,b){S.wars=(S.wars||[]).filter(w=>!((w.a===a&&w.b===b)||(w.a===b&&w.b===a)))}
function summary(acts){
  const txt=acts.map(a=>a.t||'').join(' ').toLowerCase(),pl=new Set(acts.map(a=>a.c));
  const top=[...LIST].sort((a,b)=>pw(W(b.id))-pw(W(a.id))).slice(0,20).map(x=>x.id);
  const extra=LIST.filter(x=>pl.has(x.id)||txt.includes(x.n.toLowerCase())||(S.rel&&S.rel[x.id]&&S.rel[x.id].s!=='neutro')||warsOf(x.id).length).map(x=>x.id);
  return [...new Set([...top,...extra])].slice(0,45).map(id=>{const w=W(id),r=S.rel&&S.rel[id];return `${id}(${MAP[id].n})[${profile(id)[0]}]: eco${w.eco} mil${w.mil} stb${w.stb}${r?' rel:'+r.s+' '+r.v:''}`}).join('; ');
}
async function resolveTurn(actions,n){
  const d=S.date,lim=n>3?25:15,label=`${MONTHS[d.m]} ${d.y}`,w0=(S.wars||[]).map(w=>[w.a,w.b].sort().join('|'));
  const wl=(S.wars||[]).map(w=>`${w.a}x${w.b}`).join(', ')||'nenhuma';
  const acts=actions.map(a=>`- ${MAP[a.c].n} (${a.c}): ${a.t||'(sem ação, segue a política atual)'}`).join('\n');
  const out=await ai([
   {role:'system',content:`Você é o motor de um jogo de história alternativa. Época: ${ERA.n}. Contexto: ${ERA.ctx||'livre'} Respeite tecnologia, política e nomes da época; ações anacrônicas ou impossíveis falham. Cada país age pelo seu perfil (entre colchetes): ambiciosos e fortes podem declarar guerra a rivais mais fracos, firmar ou romper tratados, apoiar aliados, sofrer golpes e crises. Faça 1 a 3 países sem jogador tomarem iniciativas a cada período. Responda SOMENTE JSON: {"news":"2 a 5 frases em português","headlines":["3 manchetes"],"changes":{"CC":{"eco":n,"mil":n,"stb":n}},"relations":{"CC":delta},"status":{"CC":"aliado|neutro|hostil|guerra"},"wars":[{"a":"CC","b":"CC","why":"motivo curto"}],"peace":[{"a":"CC","b":"CC"}],"diplo":[{"a":"CC","b":"CC","type":"alianca|ruptura|comercio|ameaca|embargo|ajuda","text":"frase curta"}],"msgs":[{"from":"CC","type":"alianca|paz|comercio|ultimato|ameaca|aviso","text":"mensagem em primeira pessoa ao primeiro jogador, 1 a 2 frases"}]}. CC é o código ISO de 2 letras antes do nome. changes são deltas inteiros entre -${lim} e +${lim}, só dos países afetados. relations (-30 a 30) e status valem para a relação de cada país com o primeiro jogador. wars: novas guerras (inclua se um jogador declarar guerra). peace: guerras que terminam. diplo: de 2 a 5 interações entre OUTROS países (alianças, rupturas, acordos, ameaças, embargos, ajuda), cada uma com frase curta em português. msgs: no máximo 3, só de países com motivo real (interesse, medo, oportunidade), coerentes com o perfil.`},
   {role:'user',content:`Data: ${label}. Período: ${n} mês(es).\nGuerras em curso: ${wl}\nMundo: ${summary(actions)}\nOrdens dos jogadores:\n${acts}`}],true);
  let j;try{const mm=out.match(/\{[\s\S]*\}/);j=JSON.parse(mm?mm[0]:out)}catch(e){j={news:out}}
  for(const [id,ch] of Object.entries(j.changes||{})) if(MAP[id]){const w=W(id);for(const k of ['eco','mil','stb'])w[k]=clamp(w[k]+(+(ch||{})[k]||0))}
  for(const w of (j.wars||[])) if(w)addWar(w.a,w.b,w.why);
  for(const p of (j.peace||[])) if(p)endWar(p.a,p.b);
  (S.wars||[]).forEach(w=>{const k=Math.min(n,6);for(const id of [w.a,w.b]){const x=W(id);x.mil=clamp(x.mil-k);x.eco=clamp(x.eco-.6*k);x.stb=clamp(x.stb-.5*k)}});
  let nm=0;
  if(mode==='classic'){
    S.rel=S.rel||{};const get=id=>S.rel[id]=S.rel[id]||{v:0,s:'neutro'};
    for(const [id,dv] of Object.entries(j.relations||{})) if(MAP[id]&&id!==S.country){const r=get(id);r.v=Math.max(-100,Math.min(100,Math.round(r.v+(+dv||0))))}
    for(const [id,st] of Object.entries(j.status||{})) if(MAP[id]&&id!==S.country&&['aliado','neutro','hostil','guerra'].includes(st))get(id).s=st;
    for(const id of Object.keys(S.rel)){if(atWar(S.country,id))S.rel[id].s='guerra';else if(S.rel[id].s==='guerra')S.rel[id].s='hostil'}
    S.inbox=S.inbox||[];
    (j.msgs||[]).slice(0,3).forEach(m=>{if(m&&MAP[m.from]&&m.from!==S.country&&m.text){S.inbox.unshift({from:m.from,type:typeOf(m.type),text:String(m.text).slice(0,260),d:label,done:0});nm++}});
    S.inbox=S.inbox.slice(0,25);
  }
  S.pacts=S.pacts?Object.values(S.pacts):[];S.feed=S.feed?Object.values(S.feed):[];
  const ev=[],pk=w=>[w.a,w.b].sort().join('|');
  (S.wars||[]).forEach(w=>{if(!w0.includes(pk(w))&&MAP[w.a]&&MAP[w.b])ev.push(`⚔ ${MAP[w.a].n} × ${MAP[w.b].n}${w.why?': '+w.why:''}`)});
  w0.forEach(k=>{if(!(S.wars||[]).some(w=>pk(w)===k)){const [a,b]=k.split('|');if(MAP[a]&&MAP[b])ev.push(`🕊 Fim da guerra: ${MAP[a].n} e ${MAP[b].n}`)}});
  (j.diplo||[]).slice(0,6).forEach(x=>{
    if(!x||!MAP[x.a]||!MAP[x.b]||x.a===x.b)return;const t=String(x.type||'').toLowerCase(),ty=TL[t]?t:'ameaca';
    if(ty==='alianca'&&!hasPact(x.a,x.b)&&!atWar(x.a,x.b))S.pacts.push({a:x.a,b:x.b});
    if(ty==='ruptura')S.pacts=S.pacts.filter(p=>!((p.a===x.a&&p.b===x.b)||(p.a===x.b&&p.b===x.a)));
    const tx=String(x.text||'').slice(0,160);S.feed.unshift({d:label,a:x.a,b:x.b,ty,text:tx});
    ev.push(`${EM[ty]} ${MAP[x.a].n} → ${MAP[x.b].n}: ${tx||TL[ty]}`);
  });
  S.feed=S.feed.slice(0,40);
  S.log=[{d:label+(n>1?` (+${n} meses)`:''),t:String(j.news||''),h:Array.isArray(j.headlines)?j.headlines.slice(0,3).map(String):[],ev:ev.slice(0,8)},...(S.log||[])].slice(0,30);
  S.date=addM(d,n);
  return {nm};
}
function inboxAct(i,a){
  const m=(S.inbox||[])[i];if(!m||m.done)return;
  const t=m.type,id=m.from,c=MAP[id];S.rel=S.rel||{};const r=S.rel[id]=S.rel[id]||{v:0,s:'neutro'},mw=W(S.country),ow=W(id),up=v=>Math.min(100,r.v+v),dn=v=>Math.max(-100,r.v-v);
  m.done=a;
  if(a===1){
    if(t==='alianca'){r.s='aliado';r.v=up(25)}
    else if(t==='paz'){endWar(S.country,id);r.s='neutro';r.v=up(20)}
    else if(t==='comercio'){mw.eco=clamp(mw.eco+3);ow.eco=clamp(ow.eco+3);r.v=up(10)}
    else if(t==='ultimato'){mw.stb=clamp(mw.stb-4);r.v=up(5)}
  }else if(a===2){
    if(t==='ultimato'){r.s=atWar(S.country,id)?'guerra':'hostil';r.v=dn(25)}else r.v=dn(6);
  }
  if(a!==3)Q.push(`${a===1?'Aceitei':'Recusei'}: ${LAB[t]} de ${c.n}`);
  save();render();renderQ();
}
async function advise(){
  const out=$('#advOut');out.innerHTML='<span class="load"></span> Consultando conselheiros...';
  try{
    const id=me(),w=W(id),r=await ai([{role:'system',content:`Você é o conselho de governo de ${MAP[id].n} em ${MONTHS[S.date.m]} de ${S.date.y} (${ERA.n}). Contexto: ${ERA.ctx||'livre'} Dê 3 conselhos em português, um de cada conselheiro (Economia, Militar, Diplomacia), com 1 a 2 frases cada, coerentes com a época e com a situação do país.`},
      {role:'user',content:`Meu país: eco ${w.eco}, mil ${w.mil}, estab ${w.stb}. Maiores potências: ${[...LIST].sort((a,b)=>pw(W(b.id))-pw(W(a.id))).slice(0,8).map(x=>x.n).join(', ')}.`}]);
    out.textContent=r;
  }catch(e){out.textContent='';toast(e.message)}
}
 
/* ---------- CLÁSSICO ---------- */
const slotKey=n=>'nx_slot'+n;
function drawSlots(){
  $('#slotList').innerHTML=[1,2].map(n=>{
    let s=null,h='';
    try{s=JSON.parse(localStorage.getItem(slotKey(n))||'null')}catch(e){}
    const ok=s&&eraOf(s.era)&&s.date&&s.world;
    if(ok)setEra(s.era,s.ec);
    const c=ok?byId(s.country):null;
    if(c)h=`<p>${c.f} ${c.n} — ${eraOf(s.era).n}, ${MONTHS[s.date.m]} ${s.date.y}</p><div class="row"><button onclick="loadSlot(${n})">Continuar</button><button class="red" onclick="delSlot(${n})">Apagar</button></div>`;
    else if(s)h=`<p style="color:var(--d)">Save de uma versão antiga, incompatível com esta.</p><button class="red" onclick="delSlot(${n})">Apagar e começar de novo</button>`;
    else{setEra(selEra,getEc());h=`<p style="color:var(--d)">Vazio</p><button onclick="newSlot(${n})">Novo jogo: ${eraOf(selEra).n}</button>`}
    return `<div class="box"><h3>Slot ${n}</h3>${h}</div>`}).join('');
  setEra(selEra,getEc());
}
function delSlot(n){if(confirm('Apagar slot '+n+'?')){localStorage.removeItem(slotKey(n));drawSlots()}}
function newSlot(n){mode='classic';slot=n;setEra(selEra,getEc());const ec=getEc();
  pickScreen(id=>{S={era:selEra,ec,country:id,date:{y:ERA.y,m:ERA.m},world:newWorld(),log:[],chats:{},rel:{},wars:[],inbox:[]};save();start()},[])}
const newWorld=()=>Object.fromEntries(LIST.map(c=>[c.id,{eco:c.eco,mil:c.mil,stb:c.stb}]));
function loadSlot(n){mode='classic';slot=n;S=JSON.parse(localStorage.getItem(slotKey(n)));S.wars=S.wars||[];S.inbox=S.inbox||[];start()}
function save(){if(mode==='classic'){localStorage.setItem(slotKey(slot),JSON.stringify(S));localStorage.setItem('nx_last',slot)}}
function pickScreen(cb,taken){pickCb=cb;pickTaken=taken;$('#pickQ').value='';filterPick();show('pick');paint()}
function filterPick(){
  const q=($('#pickQ').value||'').toLowerCase();
  $('#pickList').innerHTML=sortedList().filter(c=>c.n.toLowerCase().includes(q)).map(c=>`<div class="box card ${pickTaken.includes(c.id)?'taken':''}" data-i="${c.id}"><div class="flag">${c.f}</div><b>${c.n}</b>${c.minor?'':'<br><small style="color:var(--m)">destaque</small>'}</div>`).join('')||'<p class="sub">Nenhum país encontrado.</p>';
  document.querySelectorAll('#pickList .card').forEach(el=>{el.onclick=()=>pickCb(el.dataset.i);el.onmouseenter=()=>paint(el.dataset.i)});
}
 
/* ---------- AMIGOS (Firebase) ---------- */
function fb(){
  if(!FB_CONFIG.apiKey){toast('Configure o Firebase no código.');return null}
  if(!firebase.apps.length)firebase.initializeApp(FB_CONFIG);
  return firebase.database();
}
async function createServer(){
  const name=$('#srvName').value.trim(),pn=$('#hostName').value.trim();
  if(!name||!pn)return toast('Preencha o nome do servidor e o seu nome.');
  const db=fb();if(!db)return;
  let c;do{c=String(Math.floor(1e7+Math.random()*9e7))}while((await db.ref('servers/'+c).get()).exists());
  mode='friends';code=c;isHost=true;ref=db.ref('servers/'+c);setEra(selEra,getEc());
  await ref.set({name,era:selEra,ec:getEc(),host:uid,hostOnline:true,date:{y:ERA.y,m:ERA.m},world:newWorld(),log:[],players:{[uid]:{name:pn,country:''}}});
  pickScreen(id=>claim(id),[]);
}
async function joinServer(){
  const c=$('#joinCode').value.trim(),pn=$('#joinName').value.trim();
  if(c.length!==8||!pn)return toast('Informe o código de 8 dígitos e o seu nome.');
  const db=fb();if(!db)return;
  const snap=await db.ref('servers/'+c).get();
  if(!snap.exists())return toast('Servidor não encontrado.');
  const v=snap.val();mode='friends';code=c;ref=db.ref('servers/'+c);isHost=v.host===uid;setEra(v.era,v.ec);
  if(!isHost&&!v.hostOnline)return toast('O host está offline. Tente quando ele estiver jogando.');
  const mePl=(v.players||{})[uid];
  if(mePl&&mePl.country)return start();
  if(!mePl)await ref.child('players/'+uid).set({name:pn,country:''});
  pickScreen(id=>claim(id),Object.values(v.players||{}).map(p=>p.country).filter(Boolean));
}
async function claim(id){
  if(Object.values((await ref.child('players').get()).val()||{}).some(p=>p.country===id))return toast('Esse país já foi escolhido.');
  await ref.child('players/'+uid+'/country').set(id);
  const dup=Object.values((await ref.child('players').get()).val()).filter(p=>p.country===id);
  if(dup.length>1){await ref.child('players/'+uid+'/country').set('');return toast('Outro jogador pegou primeiro. Escolha outro país.')}
  start();
}
 
/* ---------- JOGO ---------- */
function start(){
  document.body.classList.add('ingame');selC=null;Q=[];mapMode='normal';show('menu');document.querySelectorAll('.screen').forEach(s=>s.classList.remove('on'));tab('dec');renderQ();
  if(mode==='friends'){
    if(isHost){ref.child('hostOnline').set(true);ref.child('hostOnline').onDisconnect().set(false)}
    chatRef=ref.child('chat');
    ref.on('value',s=>{if(!s.exists())return;const first=!S;S=s.val();S.log=S.log||[];setEra(S.era,S.ec);render();if(first){lastLogKey=logKey(S.log[0]);focusOn(me())}else if(logKey(S.log[0])!==lastLogKey){lastLogKey=logKey(S.log[0]);showReport(S.log[0],null,0)}});
  }else{setEra(S.era,S.ec);if(!S.goals)S.goals=makeGoals();render();focusOn(S.country)}
}
function leave(){
  if(ref){ref.off();if(isHost)ref.child('hostOnline').set(false)}
  ref=null;chatRef=null;S=null;document.body.classList.remove('ingame');setEra(selEra,getEc());show('menu');
}
function me(){return mode==='classic'?S.country:S.players[uid].country}
function bars(w){return [['Economia','eco','var(--ok)'],['Militar','mil','var(--bad)'],['Estabilidade','stb','var(--c)']].map(([l,k,c])=>`<small>${l} ${w[k]}</small><div class="bar"><i style="width:${w[k]}%;background:${c}"></i></div>`).join('')}
function renderQ(){$('#queue').innerHTML=Q.map((t,i)=>`<div class="q"><span>${esc(t)}</span><button class="ghost" onclick="Q.splice(${i},1);renderQ()">×</button></div>`).join('')}
function addOrder(){const t=$('#act').value.trim();if(t){Q.push(t);$('#act').value='';renderQ()}}
function quick(v,id){Q.push(`${v} — ${MAP[id].n}`);renderQ();tab('dec');toast('Ordem adicionada à fila.')}
function render(){
  if(!S)return;S.wars=S.wars?Object.values(S.wars):[];S.inbox=S.inbox?Object.values(S.inbox):[];S.pacts=S.pacts?Object.values(S.pacts):[];S.feed=S.feed?Object.values(S.feed):[];
  const id=me(),c=byId(id),owners={};
  if(!c)return;
  if(mode==='classic')checkGoals();
  if(mode==='friends')Object.values(S.players||{}).forEach(p=>{if(p.country)owners[p.country]=p.name});
  $('#gDate').textContent=`${c.f} ${MONTHS[S.date.m]} ${S.date.y}`;
  $('#gInfo').textContent=ERA.n+(mode==='friends'?' · '+S.name:' · slot '+slot);
  $('#gCode').textContent=mode==='friends'?code:'';
  $('#gMe').textContent=`${c.f} ${c.n}`;$('#gStats').innerHTML=bars(W(id));
  $('#goals').innerHTML=mode==='classic'&&S.goals?'<small style="color:var(--d)">🎯 Metas</small>'+S.goals.map(g=>`<div class="goal ${g.done?'ok':''}">${g.done?'✔':'○'} ${GL[g.k](g.t)}</div>`).join(''):'';
  $('#span').style.display=(mode==='classic'||isHost)?'':'none';
  const sc=selC&&byId(selC)?selC:id,x=byId(sc),r=mode==='classic'&&S.rel&&S.rel[sc],pf=profile(sc),rv=rivalOf(sc),wr=warsOf(sc),al=pactsOf(sc);
  $('#cInfo').innerHTML=`<h3>${x.f} ${x.n}</h3>${x.minor?'<small style="color:var(--d)">Nação menor nesta época</small><br>':''}${owners[sc]?`<small style="color:var(--m)">Governado por ${esc(owners[sc])}</small><br>`:''}`+
    (owners[sc]?'':`<small>Perfil: <b>${pf[0]}</b> — ${pf[1]}.<br>Rival: ${rv?rv.n:'—'}</small>`)+
    (al.length?`<br><small style="color:var(--ok)">🤝 Aliados: ${al.map(i=>MAP[i]?MAP[i].n:i).join(', ')}</small>`:'')+
    (wr.length?`<br><small style="color:var(--bad)">⚔ Em guerra com: ${wr.map(i=>MAP[i]?MAP[i].n:i).join(', ')}</small>`:'')+
    (r?`<div style="margin-top:6px"><small>Relação com você: <b>${r.s}</b> (${r.v})</small><div class="bar"><i style="width:${(r.v+100)/2}%;background:var(--m)"></i></div></div>`:'')+
    `<div style="margin-top:6px">${bars(W(sc))}</div>`+
    (sc!==id?`<div class="qk">${['Propor aliança','Propor paz','Impor embargo','Enviar ajuda','Espionar','Declarar guerra'].map(v=>`<button class="ghost" onclick="quick('${v}','${sc}')">${v}</button>`).join('')}</div>`:'')+
    (sc!==id&&mode==='classic'?`<button style="width:100%;margin-top:8px" onclick="openChat('${sc}')">💬 Falar com o presidente</button>`:'');
  const wl=S.wars.filter(w=>MAP[w.a]&&MAP[w.b]);
  $('#t-rank').innerHTML=`<h3>Guerras (${wl.length})</h3>`+(wl.map(w=>`<div class="rk" onclick="pickC('${w.a}',true)"><span>⚔ ${MAP[w.a].f} ${MAP[w.a].n} × ${MAP[w.b].f} ${MAP[w.b].n}</span><small>${esc(w.d||'')}</small></div>`).join('')||'<small>O mundo está em paz.</small>')+
    `<h3 style="margin-top:12px">Maiores potências</h3>`+[...LIST].sort((a,b)=>pw(W(b.id))-pw(W(a.id))).slice(0,15).map((o,i)=>`<div class="rk" onclick="pickC('${o.id}',true)"><span>${i+1}. ${o.f} ${o.n}${owners[o.id]?' ('+esc(owners[o.id])+')':''}</span><b class="num" style="font-size:16px">${Math.round(pw(W(o.id)))}</b></div>`).join('');
  const pend=S.inbox.filter(m=>!m.done).length;$('#msgBadge').textContent=mode==='classic'&&pend?pend:'';
  if($('#inboxM').classList.contains('on'))renderInboxM();
  $('#t-log').innerHTML=(S.log||[]).map(l=>`<p><small>${esc(l.d)}</small><br>${esc(l.t)}${(l.h||[]).map(x=>`<br><small>• ${esc(x)}</small>`).join('')}${(l.ev||[]).map(x=>`<br><small>${esc(x)}</small>`).join('')}</p>`).join('')||'<small>Nada ainda. Dê suas primeiras ordens.</small>';
  if(mode==='friends'){
    const ps=Object.values(S.players||{}).filter(p=>p.country),ready=ps.filter(p=>p.action!=null).length;
    $('#pend').textContent=`Ordens enviadas: ${ready}/${ps.length}`;
    $('#btnAct').textContent=isHost?'Resolver turno (host)':'Enviar ordens';
  }else{$('#pend').textContent='';$('#btnAct').textContent='Avançar tempo'}
  paint(id,owners,sc);
}
$('#find').onchange=e=>{const q=e.target.value.toLowerCase(),o=LIST.find(x=>x.n.toLowerCase()===q)||LIST.find(x=>x.n.toLowerCase().includes(q));if(o&&S){pickC(o.id,true);e.target.value=''}};
function declareFrom(orders){
  orders.forEach(q=>{const m=q.match(/^Declarar guerra — (.+)$/);if(m){const t=LIST.find(x=>x.n===m[1]);if(t)addWar(me(),t.id,'Declaração do jogador')}});
}
const logKey=e=>e?e.d+'|'+String(e.t).slice(0,40):'';
async function doAction(){
  if(busy)return;
  const cur=$('#act').value.trim();if(cur)Q.push(cur);
  const t=Q.join('; ');
  if(mode==='friends'&&!isHost){await ref.child('players/'+uid+'/action').set(t||'(nenhuma)');Q=[];$('#act').value='';renderQ();return toast('Ordens enviadas ao host.')}
  const n=+$('#span').value||1;
  busy=true;const b=$('#btnAct'),old=b.textContent;b.innerHTML='<span class="load"></span> A IA está simulando...';
  try{
    let res,before,after;
    if(mode==='classic'){declareFrom(Q);before={...W(S.country)};res=await resolveTurn([{c:S.country,t}],n);after=W(S.country);save();render()}
    else{
      S=(await ref.get()).val();S.log=S.log||[];S.wars=S.wars?Object.values(S.wars):[];setEra(S.era,S.ec);declareFrom(Q);before={...W(me())};
      const acts=Object.entries(S.players).filter(([k,p])=>p.country).map(([k,p])=>({c:p.country,t:k===uid?t:(p.action||'')}));
      res=await resolveTurn(acts,n);after=W(me());
      const pl={};Object.entries(S.players).forEach(([k,p])=>pl[k]={name:p.name,country:p.country});
      lastLogKey=logKey(S.log[0]);
      await ref.update({date:S.date,world:S.world,log:S.log,wars:S.wars,pacts:S.pacts||[],feed:S.feed||[],players:pl});
    }
    Q=[];$('#act').value='';renderQ();
    showReport(S.log[0],{eco:after.eco-before.eco,mil:after.mil-before.mil,stb:after.stb-before.stb},res.nm);
  }catch(e){toast(e.message)}
  busy=false;b.textContent=old;
}
 
/* ---------- CHAT ---------- */
function openChat(id){
  const w=$('#chatWho');
  if(mode==='classic'){w.style.display='';$('#chips').style.display='';
    w.innerHTML=sortedList().filter(c=>c.id!==S.country).map(c=>`<option value="${c.id}">${c.f} Presidente — ${c.n}</option>`).join('');
    const v=id||(selC&&selC!==S.country?selC:null);w.value=v||w.options[0].value;$('#chatT').textContent='Linha direta (IA)';loadChat()}
  else{w.style.display='none';$('#chips').style.display='none';$('#chatT').textContent='Chat da sala';$('#msgs').innerHTML='';chatRef.off();chatRef.limitToLast(60).on('child_added',s=>addMsg(s.val()))}
  $('#chat').classList.add('on');
}
function addMsg(m){const d=document.createElement('div');d.className='m'+(m.u===uid||m.r==='user'?' me':'');d.innerHTML=(m.n?`<b>${esc(m.n)}</b>`:'')+esc(m.t);const box=$('#msgs');box.appendChild(d);box.scrollTop=box.scrollHeight}
function loadChat(){const id=$('#chatWho').value;$('#msgs').innerHTML='';((S.chats||{})[id]||[]).forEach(m=>addMsg({r:m.role,t:m.content}))}
function chip(t){$('#chatIn').value=t;sendChat()}
async function sendChat(){
  const inp=$('#chatIn'),t=inp.value.trim();if(!t)return;inp.value='';
  if(mode==='friends')return chatRef.push({u:uid,n:S.players[uid].name+' ('+byId(me()).n+')',t,ts:Date.now()});
  const id=$('#chatWho').value;S.chats=S.chats||{};const h=S.chats[id]=S.chats[id]||[];
  h.push({role:'user',content:t});addMsg({r:'user',t});
  const w=W(id),c=byId(id),mine=byId(S.country),r=S.rel&&S.rel[id],p=profile(id),rv=rivalOf(id),wr=warsOf(id).map(i=>MAP[i]?MAP[i].n:i).join(', ');
  try{
    const raw=await ai([{role:'system',content:`Você é o chefe de governo de ${c.n} em ${MONTHS[S.date.m]} de ${S.date.y} (${ERA.n}). Contexto: ${ERA.ctx||'livre'} Seu perfil: ${p[0]} (${p[1]}). Rival: ${rv?rv.n:'nenhum'}. Em guerra com: ${wr||'ninguém'}. Seu país: economia ${w.eco}, militar ${w.mil}, estabilidade ${w.stb} (0-100). Relação com ${mine.n}: ${r?r.s+' ('+r.v+')':'neutra'}; estão ${atWar(S.country,id)?'EM GUERRA':'sem guerra'}. Fale em português, em personagem, com a linguagem e a tecnologia da época. Defenda seus interesses: só aceite aliança, paz ou comércio se lhe convier e a relação permitir; pode exigir algo, ameaçar ou declarar guerra. Responda SOMENTE JSON: {"reply":"sua fala, 1 a 4 frases","rel":delta de -15 a 15,"status":"aliado|neutro|hostil|guerra|null"}.`},...h.slice(-10)],true);
    let j;try{j=JSON.parse(raw.match(/\{[\s\S]*\}/)[0])}catch(e){j={reply:raw}}
    const reply=String(j.reply||raw);
    S.rel=S.rel||{};const rr=S.rel[id]=S.rel[id]||{v:0,s:'neutro'};rr.v=Math.max(-100,Math.min(100,Math.round(rr.v+(+j.rel||0))));
    if(['aliado','neutro','hostil','guerra'].includes(j.status)){
      rr.s=j.status;
      if(j.status==='guerra'){addWar(S.country,id,'Quebra de negociações');toast(`⚔ ${c.n} declarou guerra!`)}
      else if((j.status==='neutro'||j.status==='aliado')&&atWar(S.country,id)){endWar(S.country,id);toast('🕊 Paz firmada com '+c.n)}
      else if(j.status==='aliado')toast('🤝 Aliança com '+c.n);
    }
    h.push({role:'assistant',content:reply});addMsg({r:'assistant',t:reply,n:c.n});save();render();
  }catch(e){toast(e.message)}
}
 
/* ---------- MODAIS, RELATÓRIO, MENSAGENS, MENU, AJUSTES ---------- */
let lastLogKey=null,msgTab='you';
function modal(id,on){const m=$('#'+id);m.classList.toggle('on',on);if(on){const b=m.querySelector('[data-close]');if(b)b.focus()}}
document.querySelectorAll('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('on')}));
addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.modal.on').forEach(m=>m.classList.remove('on'))});
function showReport(e,delta,nm){
  if(!e)return;
  const NM={eco:'Economia',mil:'Militar',stb:'Estabilidade'};
  $('#rep').innerHTML=`<h2>📜 ${esc(e.d)}</h2><p style="margin:8px 0">${esc(e.t)}</p>`+
    ((e.h||[]).length?`<h3>Manchetes</h3><ul>${e.h.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'')+
    ((e.ev||[]).length?`<h3>Acontecimentos</h3><ul>${e.ev.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'')+
    (delta?`<h3>Seu país</h3><div class="dls">${['eco','mil','stb'].map(k=>`<span class="dl ${delta[k]>0?'up':delta[k]<0?'dn':''}">${NM[k]} ${delta[k]>0?'+':''}${delta[k]}</span>`).join('')}</div>`:'');
  $('#repFoot').innerHTML=(nm?`<button onclick="modal('report',false);openInbox('you')">📨 Ver mensagens (${nm})</button>`:'')+`<button data-close onclick="modal('report',false)">Continuar</button>`;
  modal('report',true);
}
const EM={alianca:'🤝',ruptura:'💔',comercio:'💰',ameaca:'⚠',embargo:'⛔',ajuda:'🎁'},TL={alianca:'Aliança',ruptura:'Ruptura',comercio:'Acordo comercial',ameaca:'Ameaça',embargo:'Embargo',ajuda:'Ajuda'};
const hasPact=(a,b)=>(S.pacts||[]).some(p=>(p.a===a&&p.b===b)||(p.a===b&&p.b===a));
const pactsOf=id=>(S.pacts||[]).filter(p=>p.a===id||p.b===id).map(p=>p.a===id?p.b:p.a);
function openInbox(t){msgTab=t||'you';renderInboxM();modal('inboxM',true)}
function msgTabSet(t){msgTab=t;renderInboxM()}
function renderInboxM(){
  $('#mt-you').classList.toggle('on',msgTab==='you');$('#mt-world').classList.toggle('on',msgTab==='world');
  if(msgTab==='world'){
    $('#inboxC').innerHTML=(S.feed||[]).map(f=>{const a=MAP[f.a],b=MAP[f.b];if(!a||!b)return '';return `<div class="msg"><b>${a.f} ${a.n} → ${b.f} ${b.n}</b> <small>${esc(f.d)} · ${EM[f.ty]||''} ${TL[f.ty]||''}</small><p>${esc(f.text)}</p></div>`}).join('')||'<small>Ainda não há movimentos diplomáticos. Avance o tempo para ver os países interagindo entre si.</small>';
    return;
  }
  if(mode!=='classic'){$('#inboxC').innerHTML='<small>Mensagens diretas existem no modo clássico. Aqui use o chat da sala e veja a aba Mundo.</small>';return}
  $('#inboxC').innerHTML=(S.inbox||[]).map((m,i)=>{const o=MAP[m.from],t=m.type;
    const acts=m.done?`<small style="color:var(--d)">${m.done===1?'Aceito':m.done===2?'Recusado':'Ignorado'}</small>`:
      (['alianca','paz','comercio','ultimato'].includes(t)?`<button onclick="inboxAct(${i},1)">${t==='ultimato'?'Ceder':'Aceitar'}</button><button class="red" onclick="inboxAct(${i},2)">Recusar</button>`:`<button class="ghost" onclick="inboxAct(${i},3)">Ignorar</button>`);
    return `<div class="msg"><b>${o?o.f+' '+o.n:esc(m.from)}</b> <small>${esc(m.d)} · ${LAB[t]||'Aviso'}</small><p>${esc(m.text)}</p><div class="row">${acts}<button class="ghost" onclick="replyTo(${i})">Responder</button></div></div>`}).join('')||'<small>Nenhuma mensagem ainda. Os países vão contatar você conforme seus interesses.</small>';
}
function replyTo(i){
  const m=S.inbox[i];if(!m)return;S.chats=S.chats||{};const h=S.chats[m.from]=S.chats[m.from]||[];
  if(!m.inChat){h.push({role:'assistant',content:m.text});m.inChat=1;save()}
  modal('inboxM',false);openChat(m.from);
}
const PREF=JSON.parse(localStorage.getItem('nx_pref')||'{}');
function applyPref(){document.body.classList.toggle('big',!!PREF.big);document.body.classList.toggle('calm',!!PREF.calm)}
function togglePref(k){PREF[k]=!PREF[k];localStorage.setItem('nx_pref',JSON.stringify(PREF));applyPref()}
function drawCfg(){
  $('#cfgBody').innerHTML=`<button class="wide" onclick="togglePref('big');drawCfg()">🔠 Texto grande: ${PREF.big?'ligado':'desligado'}</button>
  <button class="wide" onclick="togglePref('calm');drawCfg()">🐢 Reduzir animações: ${PREF.calm?'ligado':'desligado'}</button>
  <p class="sub" style="margin-top:12px;font-size:13px">IA (Groq): ${GROQ_ROT13.startsWith('COLE')?'⚠ não configurada':'configurada'}<br>Multijogador (Firebase): ${FB_CONFIG.apiKey?'configurado':'⚠ não configurado'}</p>`;
}
function drawCont(){
  const n=+localStorage.getItem('nx_last');let h='';
  if(n){try{const s=JSON.parse(localStorage.getItem(slotKey(n))||'null');
    if(s&&eraOf(s.era)&&s.date&&s.world){setEra(s.era,s.ec);if(byId(s.country))h=`<button style="width:100%;margin-bottom:12px" onclick="loadSlot(${n})">▶ Continuar slot ${n} — ${eraOf(s.era).n}, ${MONTHS[s.date.m]} ${s.date.y}</button>`;setEra(selEra,getEc())}}catch(e){}}
  $('#contBox').innerHTML=h;
}
function openMenu(){
  const fr=mode==='friends';
  $('#menuC').innerHTML=`<button class="wide" onclick="togglePref('big');openMenu()">🔠 Texto grande: ${PREF.big?'ligado':'desligado'}</button>
   <button class="wide" onclick="togglePref('calm');openMenu()">🐢 Reduzir animações: ${PREF.calm?'ligado':'desligado'}</button>
   ${fr?`<div class="msg"><small>Código da sala (passe para seus amigos)</small><div class="code">${code}</div></div>`:`<button class="wide" onclick="toggleMap();openMenu()">🗺 Mapa: ${mapMode==='normal'?'normal':'relações'} (trocar)</button>`}
   <button class="wide ghost" onclick="$('#help').hidden=!$('#help').hidden">📖 Como jogar</button>
   <div id="help" hidden class="msg"><small>Escreva ordens e adicione à fila. Avance o tempo e leia o relatório. Toque nos países do mapa para ver perfil, relações e diplomacia. 📨 mostra mensagens dos países e o que eles fazem entre si. 💬 abre conversas com presidentes.</small></div>
   <button class="wide red" onclick="modal('menuM',false);leave()">🚪 Sair para o início</button>`;
  modal('menuM',true);
}
const GL={eco:t=>`Elevar a economia para ${t}`,stb:t=>`Estabilidade acima de ${t}`,rank:t=>`Chegar ao top ${t} das potências`};
const rankOf=id=>[...LIST].sort((a,b)=>pw(W(b.id))-pw(W(a.id))).findIndex(x=>x.id===id)+1;
function makeGoals(){const id=S.country,w=W(id),r=rankOf(id);return[{k:'eco',t:Math.min(100,w.eco+12),done:0},{k:'stb',t:Math.min(100,Math.max(60,w.stb+8)),done:0},{k:'rank',t:Math.max(1,r-5),done:0}]}
function checkGoals(){if(!S.goals)return;const id=S.country,w=W(id);S.goals.forEach(g=>{if(g.done)return;if(g.k==='eco'?w.eco>=g.t:g.k==='stb'?w.stb>=g.t:rankOf(id)<=g.t){g.done=1;toast('🎯 Meta cumprida: '+GL[g.k](g.t))}})}
 
applyPref();
 
setEra(selEra);drawEras();initMap();