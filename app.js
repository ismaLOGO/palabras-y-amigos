/* =====================================================================
   MOTOR DE LA APP (interfaz, actividades, panel). Contenido en content.js,
   pictogramas en lexicon.js.
   ===================================================================== */
{
'use strict';
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];

/* ---------- 1. PICTOGRAFIADO (pictograma + palabra + color Fitzgerald) ---------- */
const FW=new Set('el la los las un una unos unas de del al a en con por para mi tu su sus mis se me te le lo les nos'.split(' '));
const norm=w=>w.toLowerCase().replace(/[¿?¡!.,;:«»"…]/g,'').trim();
function cards(text,lg){lg=lg||lang();const {toks,G}=groups(T(text,lg),lg);
 return G.map(g=>({label:g.ix.map(i=>toks[i]).join(' ').replace(/_/g,' '),key:g.key}))}
const FZ={p:'Personas',n:'Nombres',v:'Verbos',d:'Descriptivos',s:'Social',m:'Miscelánea'};
function card(c,sz=''){if(c.key==='___')return`<span class="pc gapc ${sz}"><span class="im">?</span><b>&nbsp;</b></span>`;
 const L=LEX[c.key],ph=photo(c.key),src=ph||(L&&!(c.key==='y'&&lang()!=='es')?(L[2]||`p/${L[0]}.png`):'');
 const ln=Math.max(4,...String(c.label).split(/\s+/).map(w=>w.length));
 return`<span class="pc f-${L?L[1]:'m'} ${sz}" style="--L:${ln}"><span class="im">${src?`<img src="${src}" alt="">`:''}</span><b>${esc(c.label)}</b></span>`}
const strip=(t,sz='md')=>`<span class="strip">${cards(t).map(c=>card(c,sz)).join('')}</span>`;
const say=t=>String(T(t)||'').replace(/_/g,' ');
const lang=()=>{const p=prof();return p&&LANGS[p.set.lang]?p.set.lang:(LANGS[DB.lang]?DB.lang:'es')};
/* ---------- 1b. IDIOMAS (castellano, inglés, catalán, euskera) ---------- */
const LANGS={es:'Castellano',en:'English',ca:'Català',eu:'Euskara'},LI={en:0,ca:1,eu:2};
const VOX={es:[/^es[-_]ES/i,/^es/i],en:[/^en[-_]GB/i,/^en[-_]US/i,/^en/i],ca:[/^ca/i],eu:[/^eu/i]};
const TAG={es:'es-ES',en:'en-GB',ca:'ca-ES',eu:'eu-ES'};
const FWL={es:FW,
 en:new Set('the a an of to in on at with for by from my your his her its their our do does did'.split(' ')),
 ca:new Set("el la els les un una uns unes de del dels a al als en amb per pel pels es em et li ens us hi ho n' l' d' s' m' t'".split(' ')),
 eu:new Set('bat batek bati batekin dira dute ditu dugu dituzu naiz zara gara zait zaizu zaio zaie zaizkit dio diot dizut didazu dizute diote zen nintzen ari dabil'.split(' '))};
const EUAUX=new Set('da du dut duzu ditut dago daude dauka daukat dator'.split(' '));
const DICT={en:{},ca:{},eu:{}},REV={en:{},ca:{},eu:{}},PL={};
for(const lg in I18N.O||{})Object.assign(REV[lg],I18N.O[lg]);
{const CO='pndvsm',ks=Object.keys(I18N.L).sort((a,b)=>CO.indexOf((LEX[a]||'')[1])-CO.indexOf((LEX[b]||'')[1]));
 for(const pass of [0,1])for(const k of ks)I18N.L[k].forEach((v,i)=>{const lg=['en','ca','eu'][i],al=String(v).split('|');DICT[lg][k]=al[0];
  (pass?al.slice(1):al.slice(0,1)).forEach(a=>{a=a.toLowerCase();if(a&&!(a in REV[lg]))REV[lg][a]=k})})}
for(const k in I18N.P)PL[k.toLowerCase()]=I18N.P[k];
const EUS=['arekin','rekin','ekin','etatik','tatik','etan','aren','ren','rik','ean','tik','ari','ri','era','ra','ko','ak','ek','an','ik','a','k','n'];
function revKey(k,lg){if(lg==='es')return LEX[k]?k:null;const R=REV[lg];if(R[k])return R[k];
 if(lg==='ca'){const m=k.match(/^(?:l|d|s|m|t|n)['’](.+)$/);if(m&&R[m[1]])return R[m[1]];const h=k.replace(/-(se|s|la|les|lo|los|me|te|hi|ho|ne|n)$/,'');if(R[h])return R[h]}
 if(lg==='en'){if(k.endsWith("'s")&&R[k.slice(0,-2)])return R[k.slice(0,-2)];if(k.endsWith('s')&&R[k.slice(0,-1)])return R[k.slice(0,-1)];if(k.endsWith('es')&&R[k.slice(0,-2)])return R[k.slice(0,-2)]}
 if(lg==='eu'){if(R[k+'a'])return R[k+'a'];if(/r$/.test(k)&&R[k+'ra'])return R[k+'ra'];for(const s of EUS)if(k.length>s.length+2&&k.endsWith(s)){const b=k.slice(0,-s.length);if(R[b])return R[b];if(R[b+'a'])return R[b+'a']}}
 return null}
/* Agrupa las palabras de un texto en tarjetas: cada palabra con pictograma es una tarjeta; artículos, auxiliares y
   palabras sin pictograma se unen a la tarjeta vecina (delante en castellano, inglés y catalán; detrás en euskera). */
function groups(text,lg){const toks=String(text).split(/\s+/).filter(Boolean),G=[];let pre=[];
 toks.forEach((raw,i)=>{const k=norm(raw);if(!k)return;
  if(lg==='es'){if(FW.has(k)){pre.push(i);return}G.push({ix:[...pre,i],key:k});pre=[];return}
  const prevV=G.length&&!pre.length&&(LEX[G[G.length-1].key]||[])[1]==='v';
  const key=FWL[lg].has(k)||(lg==='eu'&&EUAUX.has(k)&&prevV)?null:revKey(k,lg);
  if(key===null){if(lg==='eu'&&G.length&&!pre.length){G[G.length-1].ix.push(i);return}pre.push(i);return}
  G.push({ix:[...pre,i],key});pre=[]});
 if(pre.length){if(lg==='es')pre.forEach(i=>G.push({ix:[i],key:norm(toks[i])}));else if(G.length)G[G.length-1].ix.push(...pre);else G.push({ix:pre,key:norm(toks[pre[0]])})}
 return{toks,G}}
const RAW='\u0001';/* texto ya traducido: no se vuelve a traducir */
const SHP={en:{círculo:'circle',cuadrado:'square',triángulo:'triangle',estrella:'star'},ca:{círculo:'cercle',cuadrado:'quadrat',triángulo:'triangle',estrella:'estrella'},eu:{círculo:'zirkulu',cuadrado:'karratu',triángulo:'triangelu',estrella:'izar'}};
const COL={en:{rojo:'red',azul:'blue',amarillo:'yellow',verde:'green',naranja:'orange',morado:'purple'},ca:{rojo:'vermell',azul:'blau',amarillo:'groc',verde:'verd',naranja:'taronja',morado:'lila'},caf:{rojo:'vermella',azul:'blava',amarillo:'groga',verde:'verda',naranja:'taronja',morado:'lila'},eu:{rojo:'gorri',azul:'urdin',amarillo:'hori',verde:'berde',naranja:'laranja',morado:'more'}};
const UNF={roja:'rojo',amarilla:'amarillo',morada:'morado'};
function shapeT(sh,c,sz,lg){c=UNF[c]||c;const big=sz==='grande',f=sh==='estrella';
 if(lg==='en')return(sz?(big?'big ':'small '):'')+COL.en[c]+' '+SHP.en[sh];
 if(lg==='ca')return SHP.ca[sh]+' '+COL[f?'caf':'ca'][c]+(sz?(big?' gran':f?' petita':' petit'):'');
 return SHP.eu[sh]+' '+COL.eu[c]+(sz?(big?' handia':' txikia'):'a')}
function T(s,lg){if(s==null||s==='')return s;s=String(s);if(s.includes(RAW))return s.replace(/\u0001/g,'');lg=lg||lang();if(lg==='es')return s;const i=LI[lg];
 const P=I18N.P[s]||PL[s.toLowerCase()];if(P)return P[i];let m;
 if((m=s.match(/^(círculo|cuadrado|triángulo|estrella) (rojo|roja|azul|amarillo|amarilla|verde|naranja|morado|morada)(?: (grande|pequeño|pequeña))?$/)))return shapeT(m[1],m[2],m[3],lg);
 if((m=s.match(/^Hola, (.+)\. Elige un juego\.$/)))return[`Hello, ${m[1]}. Choose a game.`,`Hola, ${m[1]}. Tria un joc.`,`Kaixo, ${m[1]}. Aukeratu joko bat.`][i];
 if((m=s.match(/^(.+)\. Elige\.$/)))return T(m[1],lg)+['. Choose.','. Tria.','. Aukeratu.'][i];
 if((m=s.match(/^toca (.+)$/)))return['touch ','toca ','ukitu '][i]+T(m[1],lg);
 if((m=s.match(/^¿qué usas para (.+)\?$/)))return[`what do you use to ${T(m[1],lg)}?`,`què fas servir per ${T(m[1],lg)}?`,`${T(m[1],lg)}: zer erabiltzen duzu?`][i];
 if((m=s.match(/^ordena (.+)$/)))return['put in order: ','ordena: ','ordenatu: '][i]+T(m[1],lg);
 return s.split(/(\s+)/).map(w=>{const mm=w.match(/^([¿¡«"]*)(.*?)([?!.,;:»"…]*)$/);if(!mm||!mm[2])return w;const k=mm[2].toLowerCase();
  const t=k in DICT[lg]?DICT[lg][k]:null;return t==null?w:mm[1]+(mm[2][0]!==k[0]?t.charAt(0).toUpperCase()+t.slice(1):t)+mm[3]}).join('')}

/* ---------- 2. PERSONAJES ---------- */
function ch(id,mood='calm',cls=''){
 const ink='#1b2130';let body;
 if(id==='bobo')body=`<circle cx="30" cy="32" r="14" fill="#4D96FF" stroke="${ink}" stroke-width="3"/><circle cx="90" cy="32" r="14" fill="#4D96FF" stroke="${ink}" stroke-width="3"/><rect x="16" y="26" width="88" height="86" rx="40" fill="#4D96FF" stroke="${ink}" stroke-width="3"/><ellipse cx="60" cy="94" rx="26" ry="14" fill="#B5D2FF"/>`;
 else if(id==='kiri')body=`<path d="M52 18q-6-12 2-14M60 16q0-12 8-12M68 18q8-10 14-6" stroke="#E8590C" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M60 14C95 14 106 60 102 80C98 104 80 112 60 112S22 104 18 80C14 60 25 14 60 14Z" fill="#FF8A7A" stroke="${ink}" stroke-width="3"/><ellipse cx="16" cy="76" rx="8" ry="16" fill="#F0644F" stroke="${ink}" stroke-width="3"/><ellipse cx="104" cy="76" rx="8" ry="16" fill="#F0644F" stroke="${ink}" stroke-width="3"/>`;
 else body=`<path d="M60 24V12" stroke="#2F9E44" stroke-width="4" stroke-linecap="round"/><ellipse cx="51" cy="12" rx="9" ry="5" fill="#40C057" stroke="${ink}" stroke-width="2" transform="rotate(-20 51 12)"/><ellipse cx="69" cy="10" rx="9" ry="5" fill="#40C057" stroke="${ink}" stroke-width="2" transform="rotate(20 69 10)"/><circle cx="60" cy="66" r="44" fill="#FFC93C" stroke="${ink}" stroke-width="3"/>`;
 let eyes,mouth;
 if(mood==='happy'){eyes=`<path d="M40 62q6-9 12 0M68 62q6-9 12 0" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`;mouth=`<path d="M44 73q16 20 32 0z" fill="#7a1f2b" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`}
 else if(mood==='wow'){eyes=`<circle cx="46" cy="60" r="7" fill="${ink}"/><circle cx="74" cy="60" r="7" fill="${ink}"/><circle cx="48" cy="58" r="2.4" fill="#fff"/><circle cx="76" cy="58" r="2.4" fill="#fff"/>`;mouth=`<ellipse cx="60" cy="81" rx="6" ry="8" fill="#7a1f2b" stroke="${ink}" stroke-width="3"/>`}
 else{eyes=`<ellipse cx="46" cy="60" rx="4.5" ry="6" fill="${ink}"/><ellipse cx="74" cy="60" rx="4.5" ry="6" fill="${ink}"/><circle cx="47.5" cy="58" r="1.8" fill="#fff"/><circle cx="75.5" cy="58" r="1.8" fill="#fff"/>`;mouth=`<path d="M49 76q11 8 22 0" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`}
 return`<svg class="ch ${mood} ${cls}" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="114" rx="34" ry="5" fill="rgba(0,0,0,.12)"/>${body}<ellipse cx="42" cy="${id==='bobo'?44:40}" rx="11" ry="6" fill="#fff" opacity=".4" transform="rotate(-30 42 42)"/><circle cx="36" cy="74" r="6" fill="#FF8FA3" opacity=".55"/><circle cx="84" cy="74" r="6" fill="#FF8FA3" opacity=".55"/>${eyes}${mouth}</svg>`}
const starSVG=(f='#F5B700')=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.2 1.3-6.6L2.5 9.3l6.6-.8z" fill="${f}" stroke="#1b2130" stroke-width="1.4" stroke-linejoin="round"/></svg>`;



/* ---------- 3. ALMACENAMIENTO LOCAL ---------- */
const KEY='palabras-amigos-v1',PKEY='palabras-amigos-fotos-v1';
const newProfile=(name,chid='lumi')=>({id:'p'+Date.now().toString(36)+(Math.random()*1e4|0),name,ch:chid,bg:'cielo',
 lv:{voc:1,inf:1,fra:1,con:1,pra:1,com:1,son:1},mundo:[],set:{auto:true,sfx:true,music:false,calm:false,adapt:true,acc:'tactil',scan:false,scanMs:2500,dwellMs:1500,n:5,rate:.9,img:'foto'},
 st:{},stars:0,stk:[],log:[],strk:{}});
let DB={profiles:[],active:null},PH={};
try{DB=JSON.parse(localStorage.getItem(KEY))||DB}catch(e){}
let legacyPH={};try{legacyPH=JSON.parse(localStorage.getItem(PKEY))||{}}catch(e){}
if(!DB||!Array.isArray(DB.profiles))DB={profiles:[],active:null};
if(!DB.profiles.length){const p=newProfile('Alumno 1');DB.profiles.push(p);DB.active=p.id}
DB.profiles.forEach(p=>{for(const a of ['com','son'])if(!p.lv[a])p.lv[a]=1;if(!Array.isArray(p.mundo))p.mundo=[];if(!p.set.acc)p.set.acc=p.set.scan?'barrido':'tactil';if(!p.set.dwellMs)p.set.dwellMs=1500});
let saveMsg='';
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB));saveMsg=''}catch(e){saveMsg='No se ha podido guardar en este navegador.'}}
const IDB={db:null,
 open(){return new Promise(r=>{try{const q=indexedDB.open('palabras-amigos-fotos',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>{this.db=q.result;r(true)};q.onerror=()=>r(false)}catch(e){r(false)}})},
 all(){return new Promise(r=>{const o={};try{const c=this.db.transaction('f').objectStore('f').openCursor();c.onsuccess=()=>{const k=c.result;if(k){o[k.key]=k.value;k.continue()}else r(o)};c.onerror=()=>r(o)}catch(e){r(o)}})},
 run(fn){return new Promise(r=>{try{const tx=this.db.transaction('f','readwrite');fn(tx.objectStore('f'));tx.oncomplete=()=>r(true);tx.onerror=tx.onabort=()=>r(false)}catch(e){r(false)}})}};
async function loadPhotos(){if(await IDB.open()){PH=await IDB.all();for(const k of Object.keys(legacyPH))if(!PH[k]){PH[k]=legacyPH[k];await IDB.run(st=>st.put(legacyPH[k],k))}try{localStorage.removeItem(PKEY)}catch(e){}}else PH=legacyPH}
async function setPhoto(k,v){const old=PH[k];if(v)PH[k]=v;else delete PH[k];let ok;
 if(IDB.db)ok=await IDB.run(st=>v?st.put(v,k):st.delete(k));else{try{localStorage.setItem(PKEY,JSON.stringify(PH));ok=true}catch(e){ok=false}}
 if(!ok){if(old)PH[k]=old;else delete PH[k]}return ok}
const prof=()=>DB.profiles.find(p=>p.id===DB.active)||null;
const stA=(p,a)=>p.st[a]||(p.st[a]={n:0,ok:0,r:0,last:''});
const today=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
function photo(k){if(!k||!PH[k])return null;const p=prof();return p&&p.set.img==='dibujo'?null:PH[k]}

/* ---------- 4. VOZ Y SONIDO ---------- */
const hasTTS='speechSynthesis' in window;let voice=null;
const VC={};function pickVoice(){if(!hasTTS)return;const vs=speechSynthesis.getVoices();for(const lg in VOX){VC[lg]=null;for(const re of VOX[lg]){const v=vs.find(x=>re.test(x.lang));if(v){VC[lg]=v;break}}}voice=VC.es}
const hasVoice=lg=>!!VC[lg];
if(hasTTS){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
const clean=t=>say(t).replace(/\p{Extended_Pictographic}|️|‍/gu,'').replace(/_{2,}|…/g,' … ').replace(/[«»]/g,'').replace(/\s+/g,' ').trim();
/* Voz sincronizada con los pictogramas: cada tarjeta se resalta mientras se dice.
   parts: texto, o lista de [texto, elemento|null]. El elemento contiene las tarjetas .pc de ese texto, en orden. */
let hlT=[],hlOn=null;
function hlClear(){hlT.forEach(clearTimeout);hlT=[];if(hlOn){hlOn.classList.remove('talk');hlOn=null}document.querySelectorAll('.pc.talk').forEach(x=>x.classList.remove('talk'))}
function hlSet(el){if(hlOn===el)return;if(hlOn)hlOn.classList.remove('talk');hlOn=el;if(el)el.classList.add('talk')}
function speakPlan(parts){let txt='';const marks=[];
 for(const [t0,el,nc] of parts){if(!t0)continue;const pcs=el?[...el.querySelectorAll('.pc')]:[];let ci=0,pend=null,fws=[];
  const lg=lang(),{toks,G}=groups(T(t0,lg),lg),st=[];
  toks.forEach((raw,i)=>{const sp=raw==='___'||/^_{2,}/.test(raw)?'…':raw.replace(/_/g,' ').replace(/\p{Extended_Pictographic}|️|‍|[«»]/gu,'');
   if(txt&&!txt.endsWith(' '))txt+=' ';st[i]=txt.length;txt+=sp});
  G.forEach(g=>marks.push({at:st[g.ix[0]],el:pcs[ci++]||null}));
  if(!nc&&t0!=='o'&&!/[.?!,]$/.test(txt))txt+=',';}
 return{txt,marks}}
/* Dos entonaciones: la instrucción con voz normal; las opciones y lo que elige el alumno, más agudas y tras una pausa. */
let spTok=0;const OPTSEL='.opt,.tile,.frasefin,.bslot,.slot,#line';
function speak(parts){hlClear();if(!parts)return;if(typeof parts==='string')parts=[[parts,null]];if(modelNext){modelNext=false;const m=modelParts();if(m.length){parts=[...parts,...m];markModel(m)}}
 if(window.__spy)window.__spy(parts,speakPlan,hlSet);
 const segs=[];for(const pt of parts){if(!pt||!pt[0])continue;const st=pt[1]&&pt[1].closest&&pt[1].closest(OPTSEL)?'o':'i',L=segs[segs.length-1];if(L&&L.st===st)L.parts.push(pt);else segs.push({st,parts:[pt]})}
 if(!segs.length||!hasTTS)return;const tok=++spTok;try{speechSynthesis.cancel()}catch(e){}
 const run=k=>{if(tok!==spTok||k>=segs.length)return;const sg=segs[k],P=speakPlan(sg.parts);if(!P.txt.trim())return run(k+1);
  try{const u=new SpeechSynthesisUtterance(P.txt.replace(/,$/,''));const lg=lang();u.lang=TAG[lg];const vv=VC[lg]||(lg==='es'?voice:null);if(vv)u.voice=vv;
   const rate=(prof()?.set.rate||.9)*(sg.st==='o'?.95:1);u.rate=rate;u.pitch=sg.st==='o'?1.35:1;
   const M=P.marks.filter(m=>m.el);let gotB=false;
   const at=i=>{let el=null;for(const m of M){if(m.at<=i)el=m.el;else break}return el};
   u.onboundary=e=>{if(tok!==spTok||(e.name&&e.name!=='word'))return;if(!gotB){gotB=true;hlT.forEach(clearTimeout);hlT=[]}hlSet(at(e.charIndex))};
   u.onstart=()=>{if(tok!==spTok)return;const cps=13*rate; // respaldo por tiempo si la voz no informa de cada palabra
    M.forEach(m=>{const stops=(P.txt.slice(0,m.at).match(/[.?!,…]/g)||[]).length;hlT.push(setTimeout(()=>{if(!gotB)hlSet(m.el)},m.at/cps*1000+stops*250))})};
   u.onend=u.onerror=()=>{if(tok!==spTok)return;hlT.forEach(clearTimeout);hlT=[];hlSet(null);if(k+1<segs.length)hlT.push(setTimeout(()=>run(k+1),prof()?.set.pause??450))};
   speechSynthesis.speak(u)}catch(e){}};
 run(0)}
let AC=null;const ac=()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){AC=null}return AC};
function tone(f,t0,d,g=.07,type='sine'){const a=ac();if(!a)return;const o=a.createOscillator(),v=a.createGain();o.type=type;o.frequency.value=f;v.gain.setValueAtTime(0,a.currentTime+t0);v.gain.linearRampToValueAtTime(g,a.currentTime+t0+.03);v.gain.exponentialRampToValueAtTime(.0001,a.currentTime+t0+d);o.connect(v).connect(a.destination);o.start(a.currentTime+t0);o.stop(a.currentTime+t0+d+.05)}
function sfx(ok){const p=prof();if(!p||!p.set.sfx)return;const g=p.set.calm?.04:.07;if(ok){tone(660,0,.35,g);tone(880,.12,.45,g)}else tone(392,0,.35,g*.5,'triangle')}
let musT=null;function music(){clearInterval(musT);musT=null;const p=prof();if(!p||!p.set.music)return;const N=[262,294,330,392,440,523];let k=0;musT=setInterval(()=>{tone(N[(k*3+(Math.random()*2|0))%N.length],0,1.8,p.set.calm?.012:.02);k++},1400)}

/* ---------- 5. GENERADORES DE ÍTEMS ---------- */
const nOpts=l=>l===1?2:l===2?3:4;
function genQueEs(l){const o=pick(OB),other=shuf(OB.filter(x=>x.cat!==o.cat)).map(x=>x.w),same=shuf(OB.filter(x=>x.cat===o.cat&&x!==o)).map(x=>x.w);
 return{key:o.w,q:`toca ${o.w}`,ord:1,opts:[o.w,...(l===3?same.concat(other):other)]}}
function genFun(l){const f=pick(FUN),o=f.o,ex=FUN.filter(x=>x!==f).map(x=>x.o);
 if(l===2)return{key:f.fn,q:'¿para qué sirve?',scene:{k:o.w},ord:1,opts:[f.fn,...shuf(FUN.filter(x=>x!==f)).map(x=>x.fn)]};
 const pool=l===1?shuf(ex.filter(x=>x.cat!==o.cat)):shuf(ex.filter(x=>x.cat===o.cat)).concat(shuf(ex.filter(x=>x.cat!==o.cat)));
 return{key:f.fn,q:`¿qué usas para ${f.fn}?`,ord:1,opts:[o.w,...pool.map(x=>x.w)]}}
function genCat(l){const o=pick(OB),cs=Object.keys(CATS);
 return{key:o.w,q:'¿dónde lo encontramos?',scene:{k:o.w},ord:1,opts:[o.cat,...shuf(cs.filter(c=>c!==o.cat))].map(c=>CATS[c])}}
function shapeSVG(sh,col,big){const s=big?1:.55,c=50,r=40*s;let d;
 if(sh==='círculo')d=`<circle cx="50" cy="50" r="${r}"/>`;
 else if(sh==='cuadrado')d=`<rect x="${c-r*.88}" y="${c-r*.88}" width="${r*1.76}" height="${r*1.76}" rx="4"/>`;
 else if(sh==='triángulo')d=`<polygon points="50,${c-r} ${c+r*1.05},${c+r*.8} ${c-r*1.05},${c+r*.8}"/>`;
 else{let p=[];for(let i=0;i<10;i++){const a=Math.PI/5*i-Math.PI/2,rr=i%2?r*.45:r*1.05;p.push((c+rr*Math.cos(a)).toFixed(1)+','+(c+rr*Math.sin(a)).toFixed(1))}d=`<polygon points="${p.join(' ')}"/>`}
 return`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="${col}" stroke="#1b2130" stroke-width="3" stroke-linejoin="round">${d}</g></svg>`}
const FEM={rojo:'roja',amarillo:'amarilla',morado:'morada'};
const col=(c,sh)=>sh==='estrella'?(FEM[c.n]||c.n):c.n;
/* Colores y formas por separado: en «Colores» todas las figuras son círculos; en «Formas» todas son del mismo color */
function genColor(l){const cs=shuf(COLORS).slice(0,nOpts(l));return{key:cs[0].n,q:`toca ${cs[0].n}`,ord:1,opts:cs.map(c=>({h:shapeSVG('círculo',c.h,1),t:c.n}))}}
function genForma(l){const ss=shuf(SHAPES).slice(0,nOpts(l));return{key:ss[0],q:`toca ${ss[0]}`,ord:1,opts:ss.map(x=>({h:shapeSVG(x,'#868E96',1),t:x}))}}
function genShape(l){
 if(l===1){const cs=shuf(COLORS);return{key:cs[0].n,q:`toca ${cs[0].n}`,ord:1,opts:cs.map(c=>({h:shapeSVG('círculo',c.h,1),t:c.n}))}}
 const sh=pick(SHAPES),co=pick(COLORS),big=l===3?Math.random()<.5:true;
 const lab=(s,c,b)=>`${s} ${col(c,s)}${l===3?' '+(b?'grande':(s==='estrella'?'pequeña':'pequeño')):''}`;
 const mk=(s,c,b)=>({h:shapeSVG(s,c.h,b),t:lab(s,c,b),id:s+c.n+b});
 const tgt=mk(sh,co,big),seen=new Set([tgt.id]),d=[],add=o=>{if(!seen.has(o.id)){seen.add(o.id);d.push(o)}};
 if(l===3)add(mk(sh,co,!big));add(mk(pick(SHAPES.filter(s=>s!==sh)),co,big));add(mk(sh,pick(COLORS.filter(c=>c!==co)),big));
 for(let i=0;i<20&&d.length<3;i++)add(mk(pick(SHAPES),pick(COLORS),l===3?Math.random()<.5:true));
 return{key:tgt.id,q:'toca '+tgt.t,ord:1,opts:[tgt,...d]}}
function genOpp(l){const pr=pick(PAIRS),k=Math.random()<.5?0:1,a=pr[k],b=pr[1-k];
 return{key:a,q:'¿qué es lo contrario?',scene:{k:a},ord:1,opts:[b,...shuf(PAIRS.filter(x=>x!==pr)).map(x=>x[Math.random()<.5?0:1])]}}
const plate=(n,e)=>`<span class="plate">${Array(n).fill(`<img src="p/${LEX[e][0]}.png" alt="">`).join('')}</span>`;
function glasses(full){return`<svg viewBox="0 0 168 70" aria-hidden="true">${[0,1,2,3].map(i=>{const x=6+i*41;return`<rect x="${x}" y="8" width="34" height="56" rx="5" fill="#fff" stroke="#1b2130" stroke-width="3"/>${i<full?`<rect x="${x+3}" y="22" width="28" height="39" rx="3" fill="#4DABF7"/>`:''}`}).join('')}</svg>`}
function genQty(l){const e=pick(['manzana','galleta','pelota'].filter(w=>LEX[w]));
 if(l===1){const a=1+(Math.random()*2|0),b=5+(Math.random()*2|0),more=Math.random()<.5;
  return{key:'q1'+more+a+b,q:more?'¿dónde hay más?':'¿dónde hay menos?',ord:1,opts:[{h:plate(more?b:a,e),t:more?'más':'menos'},{h:plate(more?a:b,e),t:more?'menos':'más'}]}}
 if(l===2){const m=Math.random()*3|0,P3=[{h:plate(6,e),t:'muchas'},{h:plate(2,e),t:'pocas'},{h:plate(0,e),t:'ninguna'}];
  return{key:'q2'+m+e,q:'toca '+P3[m].t,ord:1,opts:[P3[m],...P3.filter((_,i)=>i!==m)]}}
 const m=Math.random()*3|0,G=[{h:glasses(4),t:'todos'},{h:glasses(0),t:'ninguno'},{h:glasses(2),t:'algunos'}];
 return{key:'q3'+m,q:'toca '+G[m].t,n:3,ord:1,opts:[G[m],...G.filter((_,i)=>i!==m)]}}
function posSVG(ref,pos){const ball=(cx,cy,r)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#E03131" stroke="#1b2130" stroke-width="3"/><path d="M${cx-r*.5} ${cy-r*.3}a${r*.6} ${r*.6} 0 0 1 ${r*.5} -${r*.35}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 const gr='<line x1="4" y1="106" x2="156" y2="106" stroke="#9aa5b8" stroke-width="3"/>';let s='';
 if(ref==='caja'){const back='<polygon points="52,62 108,62 116,54 60,54" fill="#C8955B" stroke="#1b2130" stroke-width="3"/>',front='<rect x="44" y="62" width="64" height="44" fill="#E0AE73" stroke="#1b2130" stroke-width="3"/><polygon points="108,62 116,54 116,98 108,106" fill="#B98048" stroke="#1b2130" stroke-width="3"/>';
  s=pos==='dentro'?back+ball(80,58,14)+front:back+front+ball(24,92,14)}
 else if(ref==='mesa'){const t='<rect x="34" y="52" width="92" height="9" rx="2" fill="#8D5B33" stroke="#1b2130" stroke-width="3"/><rect x="42" y="61" width="7" height="45" fill="#8D5B33" stroke="#1b2130" stroke-width="2.5"/><rect x="111" y="61" width="7" height="45" fill="#8D5B33" stroke="#1b2130" stroke-width="2.5"/>';
  s=pos==='encima'?t+ball(80,38,13):pos==='debajo'?t+ball(80,92,13):t+ball(145,92,12)}
 else{const bx='<rect x="56" y="42" width="56" height="64" rx="3" fill="#E0AE73" stroke="#1b2130" stroke-width="3"/><line x1="56" y1="58" x2="112" y2="58" stroke="#1b2130" stroke-width="2"/>';
  s=pos==='encima'?bx+ball(84,28,13):pos==='delante'?bx+ball(84,90,17):pos==='detrás'?ball(114,44,14)+bx:bx+ball(140,92,13)}
 return`<svg viewBox="0 0 160 112" aria-hidden="true" style="background:#fff;border-radius:10px">${gr}${s}</svg>`}
function genPos(l){let ref,set;
 if(l===1){if(Math.random()<.5){ref='caja';set=['dentro','fuera']}else{ref='mesa';set=['encima','debajo']}}
 else if(l===2){ref='mesa';set=['encima','debajo','al_lado']}else{ref='cajaC';set=['encima','delante','detrás','al_lado']}
 const p=pick(set),obj=ref==='mesa'?'mesa':'caja';
 return{key:ref+p,q:`toca pelota ${p} ${obj}`,ord:1,opts:[p,...shuf(set.filter(x=>x!==p))].map(x=>({h:posSVG(ref,x),t:x}))}}
function genTime(l){if(l<3)return null;
 if(Math.random()<.25){const w=DAYS[5+(Math.random()*2|0)];return{key:'fin'+w,q:'¿qué día no hay colegio?',ord:1,opts:[w,...shuf(DAYS.slice(0,5))]}}
 const i=1+(Math.random()*5|0),af=Math.random()<.5,t=af?i+1:i-1;
 return{key:'d'+i+af,q:`¿qué día va ${af?'después':'antes'}?`,scene:{k:DAYS[i]},ord:1,opts:[DAYS[t],...shuf(DAYS.filter((_,x)=>x!==t&&x!==i))]}}
function genFrase(l){const it=pick(FR_BUILD),ph=x=>[x.qui,x.que,l===3&&x.don?x.don:''].filter(Boolean).join(' ');
 const others=shuf(FR_BUILD.filter(x=>x!==it&&x.que!==it.que));const d=[];
 d.push(ph({...it,que:others[0].que}));d.push(ph({...it,qui:pick(QUI.filter(q=>q!==it.qui))}));d.push(ph(others[1]));
 return{key:it.img,q:'¿qué frase es?',scene:{i:it.img},ord:1,opts:[ph(it),...d]}}

/* --- Conciencia fonológica (castellano) --- */
const deacc=w=>w.normalize('NFD').replace(/[̀-ͯ]/g,'');
function sylls(w){w=w.toLowerCase();const t=[];for(let i=0;i<w.length;i++){const d=w.slice(i,i+2);if(d==='ch'||d==='ll'||d==='rr'){t.push(d);i++}else t.push(w[i])}
 const isV=c=>/^[aeiouáéíóúü]$/.test(c),weak=c=>/^[iuü]$/.test(c),seq=[];
 for(const c of t){const L=seq[seq.length-1],v=isV(c);
  if(v&&L&&L.v&&(weak(c)||weak(L.s.slice(-1))))L.s+=c;else if(!v&&L&&!L.v)L.c.push(c);else seq.push(v?{v:1,s:c}:{v:0,c:[c]})}
 const INS=/^(pr|br|tr|dr|cr|gr|fr|pl|bl|cl|gl|fl|kr|kl)$/,out=[];let on='';
 seq.forEach((x,i)=>{if(x.v){on+=x.s;return}const cs=x.c;if(i===0){on=cs.join('');return}
  if(i===seq.length-1){out.push(on+cs.join(''));on='';return}
  let k;if(cs.length===1)k=0;else if(cs.length===2)k=INS.test(cs.join(''))?0:1;else if(cs.length===3)k=INS.test(cs.slice(1).join(''))?1:2;else k=2;
  out.push(on+cs.slice(0,k).join(''));on=cs.slice(k).join('')});
 if(on)out.push(on);return out.filter(Boolean)}
const CONC='gato perro pato vaca caballo cerdo oveja pájaro pez ratón león elefante jirafa mariposa cocodrilo tortuga conejo rana mono oso gallina pelota globo muñeca tren avión barco camión moto helado tarta fresa melón naranja sopa uva pera sol luna estrella flor nube casa mano pie boca nariz ojo dedo pelo oreja niño niña bebé mamá papá abuelo abuela vaso botella cama caramelo ventana maleta pijama bota noche cuna'.split(' ');
let WPOOL=null;function wpool(){if(WPOOL)return WPOOL;const ok=new Set([...OB.map(o=>o.w),...CONC,...RIMAS.flat()]);
 WPOOL=[...ok].filter(w=>LEX[w]&&/^[a-zñáéíóúü]+$/.test(w)).map(w=>({w,s:sylls(w)}));return WPOOL}
function genRima(l){const G=RIMAS.map(g=>g.filter(w=>LEX[w])).filter(g=>g.length>=2);if(!G.length)return null;
 const g=pick(G),[a,b]=shuf(g),ot=shuf(G.filter(x=>x!==g).flat());return{key:a+b,q:`¿qué rima con ${a}?`,scene:{k:a},ord:1,opts:[b,...ot.slice(0,3)]}}
function genSil(l){const P=wpool().filter(x=>x.s.length>=2),by={};P.forEach(x=>{const f=deacc(x.s[0]);(by[f]=by[f]||[]).push(x)});
 const ks=Object.keys(by).filter(k=>by[k].length>=2);if(!ks.length)return null;const f=pick(ks),[a,b]=shuf(by[f]);if(deacc(a.w).slice(0,4)===deacc(b.w).slice(0,4))return null;
 const ds=shuf(P.filter(x=>deacc(x.s[0])!==f&&(l===3||deacc(x.w[0])!==deacc(a.w[0]))));
 return{key:a.w+b.w,q:`¿cuál empieza como ${a.w}?`,x:RAW+a.s[0]+'…',scene:{k:a.w},ord:1,opts:[b.w,...ds.slice(0,3).map(x=>x.w)]}}
function genLarga(l){const P=wpool(),n=nOpts(l),larga=l===1||Math.random()<.5,gap=l===1?2:1;
 for(let t=0;t<40;t++){const o=shuf(P).slice(0,n),ns=o.map(x=>x.s.length),best=larga?Math.max(...ns):Math.min(...ns),bi=ns.indexOf(best);
  if(ns.filter(v=>v===best).length>1)continue;if(ns.some((v,i)=>i!==bi&&Math.abs(v-best)<gap))continue;
  const dots=x=>l===1?`<span class="syl" aria-hidden="true">${x.s.map(()=>'<i></i>').join('')}</span>`:'';
  const op=x=>l===1?{h:dots(x),t:x.w,below:1}:x.w;
  return{key:o.map(x=>x.w).join(),q:larga?'¿cuál es más larga?':'¿cuál es más corta?',ord:1,opts:[op(o[bi]),...o.filter((_,i)=>i!==bi).map(op)]}}
 return null}
/* --- Mi mundo: fotos propias del alumno (casa, clase, familia) --- */
const mKey=x=>'m:'+x.id;
const mCard=(x,sz='lg')=>`<span class="pc f-${x.c||'n'} ${sz}" style="--L:${Math.max(4,x.w.length)}"><span class="im"><img src="${PH[mKey(x)]||''}" alt=""></span><b>${esc(x.w)}</b></span>`;
function genMundo(l){const p=prof(),M=(p&&p.mundo||[]).filter(x=>PH[mKey(x)]);if(M.length<2)return null;
 const o=shuf(M).slice(0,Math.min(M.length,nOpts(l)));return{key:o[0].id,q:'toca',x:RAW+o[0].w,qw:`<span class="qw"><span class="pc f-${o[0].c||'n'} sm noim"><b>${esc(o[0].w)}</b></span></span>`,ord:1,opts:o.map(x=>({c:mCard(x,'lg'),t:RAW+x.w}))}}

/* ---------- 6. CATÁLOGO DE ACTIVIDADES ---------- */
const ACTS={
 voc:[{id:'queEs',t:'¿Qué es?',k:'mirar',gen:genQueEs},{id:'paraQue',t:'¿Para qué sirve?',k:'cuchara',gen:genFun},
  {id:'grupos',t:'¿Dónde lo encontramos?',k:'comida',gen:genCat},{id:'rutinas',t:'Rutinas',k:'cepillo_de_dientes',type:'order',items:RUT},{id:'banco',t:'Mis cosas',k:'caja',type:'bank'}],
 inf:[{id:'lam',t:'Láminas',k:'pensar',items:INF_LAM},{id:'ce',t:'¿Qué pasa?',k:'explotar',items:INF_CE},{id:'need',t:'¿Qué necesita?',k:'necesita',items:INF_NEED},
  {id:'emo',t:'¿Cómo se siente?',k:'contento',items:INF_EMO},{id:'por',t:'¿Por_qué?',k:'por_qué',items:INF_POR},{id:'men',t:'¿Qué piensa?',k:'pensar',items:INF_MEN},{id:'hist',t:'Historias',k:'cuento',items:INF_HIST}],
 fra:[{id:'build',t:'Construye la frase',k:'frase',type:'build',items:FR_BUILD},{id:'frase',t:'¿Qué frase es?',k:'mirar',gen:genFrase},
  {id:'ord',t:'Ordena la frase',k:'ordena',type:'order',items:FR_ORD},{id:'sec',t:'Secuencias',k:'primero',type:'order',items:FR_SEC},{id:'comp',t:'¿Qué falta?',k:'falta',items:FR_COMP},
  {id:'trans',t:'NO y preguntas',k:'no',items:FR_TRANS},{id:'con',t:'Une frases',k:'y',items:FR_CON}],
 con:[{id:'colores',t:'Colores',k:'rojo',gen:genColor},{id:'formas',t:'Formas',k:'formas',gen:genForma},{id:'contr',t:'Contrarios',k:'contrario',gen:genOpp},
  {id:'cant',t:'Cantidad',k:'más',gen:genQty},{id:'pos',t:'¿Dónde está?',k:'dentro',gen:genPos},
  {id:'odd',t:'¿Cuál no es del grupo?',k:'cuál',items:CON_ODD},{id:'tiempo',t:'El tiempo',k:'cuándo',items:CON_TIME,gen:genTime}],
 pra:[{id:'sit',t:'¿Qué hago?',k:'pensar',items:PRA_SIT},{id:'turn',t:'¿Qué dices?',k:'conversar',items:PRA_TURN},
  {id:'int',t:'¿Para qué habla?',k:'hablar',items:PRA_INT},{id:'pol',t:'Palabras amables',k:'gracias',items:PRA_POL}],
 com:[{id:'fun',t:'Pido y digo',k:'pedir',items:COM_FUN},{id:'mundo',t:'Mi mundo',k:'casa',gen:genMundo}],
 son:[{id:'rima',t:'Rimas',k:'rima',gen:genRima},{id:'sil',t:'¿Cómo empieza?',k:'empezar',gen:genSil},{id:'larga',t:'¿Larga o corta?',k:'largo',gen:genLarga}]};
const FONDOS=[['auto','Automático','linear-gradient(135deg,#F4F8FC 50%,#13171f 50%)'],['blanco','Blanco','#ffffff'],['crema','Crema','#FFF4DC'],['azul','Azul suave','#E3F0FF'],['verde','Verde suave','#E2F5E6'],['rosa','Rosa suave','#FDE8EF'],['gris','Gris','#E6E8EC'],['oscuro','Oscuro','#13171f']];
const BGS=[{id:'cielo',t:'Cielo',sw:'#EAF4FF',at:0},{id:'jardin',t:'Jardín',sw:'#d9f0db',at:3},{id:'mar',t:'Mar',sw:'#d3eef1',at:8},{id:'arena',t:'Arena',sw:'#f6e6c8',at:12}];
const CHARS=[{id:'lumi',t:'Lumi',at:0},{id:'bobo',t:'Bobo',at:0},{id:'kiri',t:'Kiri',at:5}];

/* ---------- 7. INTERFAZ Y NAVEGACIÓN ---------- */
let NAV={},S=null,view='profiles',curArea=null,sessStars=0,repText='';
function nav(o){const r=o.keep?NAV.rep:null;NAV=o;if(r)NAV.rep=r;$('#bBack').disabled=!o.back;$('#bNext').disabled=!o.next;$('#bNext').classList.toggle('go',!!o.go);$('#bNext span').textContent=o.nextLabel||'Siguiente'}
const menu=$('#nav'),menuT=$('#navT');const menuClose=()=>{menu.classList.remove('open');menuT.setAttribute('aria-expanded','false')};
menuT.onclick=e=>{e.stopPropagation();const o=!menu.classList.contains('open');menu.classList.toggle('open',o);menuT.setAttribute('aria-expanded',String(o))};
document.addEventListener('pointerdown',e=>{if(menu.classList.contains('open')&&!e.target.closest('#nav,#navT'))menuClose()},true);
$('#bHome').onclick=()=>{menuClose();if(hasTTS)speechSynthesis.cancel();go(prof()?'home':'profiles')};
$('#bBack').onclick=()=>{menuClose();NAV.back&&NAV.back()};$('#bNext').onclick=()=>{menuClose();NAV.next&&NAV.next()};$('#bRep').onclick=()=>{menuClose();NAV.rep?NAV.rep():speak(repText)};
$('#bMod').onclick=()=>{menuClose();showModel()};
/* Pantalla completa: oculta la cabecera y deja todo el espacio a los pictogramas (si el navegador no la permite, solo compacta) */
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
function fsSync(){const on=!!fsEl()||document.body.classList.contains('fsx');document.body.classList.toggle('fs',on);$('#bFs span').textContent=on?'Salir de pantalla completa':'Pantalla completa'}
$('#bFs').onclick=async()=>{menuClose();const d=document.documentElement;
 if(fsEl()||document.body.classList.contains('fsx')){document.body.classList.remove('fsx');try{await (document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}}
 else{try{await (d.requestFullscreen||d.webkitRequestFullscreen).call(d)}catch(e){document.body.classList.add('fsx')}if(!fsEl())document.body.classList.add('fsx')}
 fsSync()};
document.addEventListener('fullscreenchange',()=>{if(!fsEl())document.body.classList.remove('fsx');fsSync()});document.addEventListener('webkitfullscreenchange',fsSync);
function setAccent(c){document.documentElement.style.setProperty('--ac',c||'#1C7ED6');document.documentElement.style.setProperty('--acs',`color-mix(in srgb,${c||'#1C7ED6'} 14%,var(--card))`)}
function header(){const p=prof();$('#who').innerHTML=p?`${ch(p.ch,'calm')}<span>${esc(p.name)}</span>`:'';$('#today').innerHTML=`${starSVG()}<span>${sessStars}</span>`;
 document.body.classList.toggle('calm',!!p?.set.calm);document.body.classList.toggle('hc',!!p?.set.hc);if(p?.set.fondo&&p.set.fondo!=='auto')document.body.dataset.fondo=p.set.fondo;else delete document.body.dataset.fondo;document.body.dataset.bg=p?.bg||'cielo'}
/* Todo en una pantalla: si la actividad no cabe, se reduce de forma proporcional (nunca por debajo del 55 %). */
function fit(){const st=app.style;st.removeProperty('--k');if(view!=='play'&&view!=='end')return;
 const need=()=>document.documentElement.scrollHeight-innerHeight;let k=1;
 for(let i=0;i<12&&need()>1&&k>.5;i++){k=Math.max(.5,k-.05);st.setProperty('--k',k)}}
let fitT=null;const fitSoon=()=>{clearTimeout(fitT);fitT=setTimeout(fit,30)};
addEventListener('resize',fitSoon);app.addEventListener('load',fitSoon,true);
function render(){scanReset();header();({profiles:vProfiles,home:vHome,area:vArea,album:vAlbum,bank:vBank,play:vPlay,end:vEnd})[view]();fit();window.scrollTo(0,0)}
function go(v,a){view=v;if(a!==undefined)curArea=a;if(v!=='play'&&v!=='end')S=null;render()}
const CREDITS=`<details class="credits"><summary>Créditos y licencias</summary><ul>
<li>Pictogramas: Sergio Palao. Procedencia: ARASAAC (arasaac.org). Gobierno de Aragón. Licencia CC BY-NC-SA.</li>
<li>Láminas: Soyvisual.org, Fundación Orange (José Manuel Marcos, David Romero). Licencia CC BY-NC-SA.</li>
<li>Fichas de base: «Construcción de frases. Estructura 1», Sonia Villanueva Garnica (Ejercitea); «Inferencias. Fichas 1», Belinda Haro Castilla.</li>
<li>Uso educativo sin fines comerciales.</li></ul></details>`;
function vProfiles(){setAccent();repText='¿Quién va a jugar? Toca tu nombre.';
 const cl=lang();
 app.innerHTML=`<div id="langSel" class="langsel" role="group" aria-label="Idioma / Language / Llengua / Hizkuntza"><span class="lsl" aria-hidden="true">🌐</span>${Object.entries(LANGS).map(([v,t])=>`<button class="pb ${cl===v?'sel':''}" data-l="${v}" aria-pressed="${cl===v}">${t}</button>`).join('')}</div>
 <div class="hello">${ch('lumi','happy')}<div>${strip('¿quién juega?','md')}</div></div>
 <div class="grid">${DB.profiles.map(p=>`<button class="card scan" data-p="${p.id}">${ch(p.ch,'calm').replace('<svg','<svg style="width:96px;height:96px"')}<b>${esc(p.name)}</b><small>${starSVG().replace('<svg','<svg style="width:18px;vertical-align:-3px"')} ${p.stars}</small></button>`).join('')}</div>${CREDITS}`;
 app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{DB.active=b.dataset.p;save();ac();music();go('home')});
 app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{DB.lang=b.dataset.l;DB.profiles.forEach(p=>p.set.lang=DB.lang);save();render();speak(RAW+({es:'Castellano',en:'English',ca:'Català',eu:'Euskara'})[DB.lang])});
 nav({back:null,next:null})}
function vHome(){const p=prof();if(!p)return go('profiles');setAccent();repText=`Hola, ${p.name}. Elige un juego.`;
 app.innerHTML=`<div class="hello">${ch(p.ch,'happy')}<div><h1>${esc(p.name)}</h1></div></div>
 <div class="grid">${AREAS.filter(a=>!a.es||lang()==='es').map(a=>`<button class="card area scan" style="--c:${a.c}" data-a="${a.id}" aria-label="${a.t}">${card({key:a.k,label:T(a.t)},'lg')}<span class="dots" aria-label="Nivel ${p.lv[a.id]}">${[1,2,3].map(i=>`<i class="${i<=p.lv[a.id]?'on':''}"></i>`).join('')}</span></button>`).join('')}
 <button class="card scan" data-al="1" aria-label="Mis pegatinas"><span class="emo" style="font-size:64px">🌟</span><b>${p.stk.length}</b></button></div>`;
 app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{speak([[AREAS.find(a=>a.id===b.dataset.a).t,null]]);go('area',b.dataset.a)});$('[data-al]').onclick=()=>go('album');
 nav({back:()=>go('profiles'),next:null})}
function vArea(){const a=AREAS.find(x=>x.id===curArea),p=prof();setAccent(a.c);repText=`${a.t}. Elige.`;
 app.innerHTML=`<div class="hello">${ch(a.ch,'calm')}<div>${card({key:a.k,label:T(a.t)},'md')}</div></div>
 <div class="grid">${ACTS[a.id].map(x=>`<button class="card scan" data-x="${x.id}" style="--c:${a.c}" aria-label="${esc(x.t)}">${card({key:x.k,label:T(x.t)},'lg')}</button>`).join('')}</div>`;
 app.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{speak([[ACTS[a.id].find(x=>x.id===b.dataset.x).t,null]]);start(a.id,b.dataset.x)});
 nav({back:()=>go('home'),next:null})}
function vAlbum(){const p=prof();setAccent('#E8771A');const n=p.stk.length;repText='Tus pegatinas.';
 app.innerHTML=`<div class="hello">${ch(p.ch,'happy')}<div><h1>🌟 ${n}</h1></div></div>
 <div class="album">${STK.map((s,i)=>i<n?`<div class="emo">${p.stk[i]}</div>`:`<div class="no">?</div>`).join('')}</div>
 <div class="pick" style="margin-top:24px">${CHARS.map(c=>`<button class="scan ${p.ch===c.id?'sel':''}" data-c="${c.id}" ${n<c.at?'disabled':''}>${ch(c.id,'happy')}${c.t}${n<c.at?`<small>🔒 ${c.at}</small>`:''}</button>`).join('')}</div>
 <div class="pick" style="margin-top:18px">${BGS.map(b=>`<button class="scan ${p.bg===b.id?'sel':''}" data-b="${b.id}" ${n<b.at?'disabled':''}><span class="sw" style="background:${b.sw}"></span>${n<b.at?`<small>🔒 ${b.at}</small>`:''}</button>`).join('')}</div>`;
 app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{p.ch=b.dataset.c;save();render()});
 app.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{p.bg=b.dataset.b;save();render()});
 nav({back:()=>go('home'),next:null})}
let bankCat='comida';
function vBank(){setAccent(AREAS[0].c);repText='Toca y escucha.';
 app.innerHTML=`<div class="tabs">${Object.keys(CATS).map(c=>`<button class="scan ${c===bankCat?'sel':''}" data-k="${c}" aria-label="${CATS[c]}">${card({key:CATS[c],label:T(CATS[c])},'sm')}</button>`).join('')}</div>
 <div class="objs">${OB.filter(o=>o.cat===bankCat).map(o=>`<button class="opt scan" data-w="${esc(o.w)}">${strip(o.w,'lg')}</button>`).join('')}</div>`;
 app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{bankCat=b.dataset.k;speak(CATS[bankCat]);render()});
 app.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{app.querySelectorAll('.objs .on').forEach(x=>x.classList.remove('on'));b.classList.add('on');speak(b.dataset.w)});
 nav({back:()=>go('area','voc'),next:null})}

/* ---------- 8. MOTOR DE ACTIVIDADES ---------- */
function buildItems(act,lvl,n){let out=[];
 if(act.gen&&!act.items){const keys=new Set();for(let i=0;i<n*6&&out.length<n;i++){const it=act.gen(lvl);if(it&&!keys.has(it.key)){keys.add(it.key);out.push(it)}}return out}
 if(act.gen&&act.gen(lvl)){const keys=new Set();for(let i=0;i<n*6&&out.length<n;i++){const it=act.gen(lvl);if(it&&!keys.has(it.key)){keys.add(it.key);out.push(it)}}return out}
 let pool=act.items;if(act.type!=='build'){pool=[];for(let l=lvl;l>=1&&!pool.length;l--)pool=act.items.filter(x=>x.lvl===l)}
 return shuf(pool).slice(0,n)}
function start(a,x){const act=ACTS[a].find(z=>z.id===x),p=prof();
 if(act.type==='bank')return go('bank');
 S={a,act,lvl:p.lv[a],items:buildItems(act,p.lv[a],p.set.n),i:0,res:[],boost:0,levelUp:false};view='play';render()}
const strk=(p,a)=>p.strk[a]||(p.strk[a]={ok:0,bad:0});
function record(ok){const p=prof(),st=stA(p,S.a),k=strk(p,S.a);st.n++;if(ok)st.ok++;st.last=today();S.res.push(ok);
 if(ok){k.ok++;k.bad=0}else{k.bad++;k.ok=0}
 if(p.set.adapt){if(k.ok>=5&&p.lv[S.a]<3&&!S.levelUp){S.levelUp=true;k.ok=0}if(k.bad>=2){S.boost=2;k.bad=0}}save()}
const lab=o=>typeof o==='string'?o:(o.t||'');
function optHTML(o,n){if(typeof o==='string'){const c=cards(o).length;return strip(o,c===1?(n<=2?'xl':'lg'):c===2?'md':c<=4?'sm':'xs')}
 if(o.c)return o.c;if(o.below)return`${strip(o.t,n<=2?'xl':'lg')}<span class="ph">${o.h}</span>`;return`<span class="ph">${o.h}</span>${o.t?strip(o.t,'sm'):''}`}
function vPlay(){const it=S.items[S.i],a=AREAS.find(z=>z.id===S.a),p=prof();setAccent(a.c);
 if(!it){app.innerHTML=S.act.id==='mundo'?`<div class="hello">${ch(a.ch,'calm')}<div>${strip('mi mundo','md')}</div></div><p class="note big">Para jugar hacen falta al menos dos fotos. El adulto las añade en Ajustes (mantén pulsado el engranaje) › Mi mundo.</p>`:'<p>No hay ítems en este nivel.</p>';return nav({back:()=>go('area',S.a)})}
 S.sup=S.boost>0?1:S.lvl;S.tries=0;S.solved=false;S.first=true;
 const head=`<div class="prog"><span class="t">${card({key:S.act.k,label:T(S.act.t)},'xs')}<span class="lvl" aria-label="Nivel ${S.lvl}">${[1,2,3].map(i=>`<i class="${i<=S.lvl?'on':''}"></i>`).join('')}</span></span><span class="pd" aria-label="${S.i+1} de ${S.items.length}">${S.items.map((_,i)=>`<i class="${i<S.i?'done':i===S.i?'cur':''}"></i>`).join('')}</span></div>`;
 ({order:playOrder,build:playBuild}[S.act.type]||playChoice)(it,head,a,p);
 const bb=app.querySelector('.bub');if(bb){bb.classList.add('tap');bb.onclick=()=>NAV.rep&&NAV.rep()}
 nav({back:()=>go('area',S.a),next:null,keep:1});
 if(p.set.modelo&&S.act.type!=='build'){const r0=NAV.rep;NAV.rep=()=>{modelNext=true;r0&&r0()}}
 if(S.sup===1||p.set.auto||p.set.modelo)setTimeout(()=>NAV.rep&&NAV.rep(),250)}
/* Modelado aumentativo: el adulto (la voz) señala la respuesta en los pictogramas antes de que responda el alumno */
let modelNext=false;
function modelParts(){if(view!=='play'||!S||S.solved)return[];
 if(S.opts&&S.act.type!=='order'&&S.act.type!=='build'){const k=S.opts.findIndex(x=>x.ok),el=app.querySelector(`[data-o="${k}"]`);if(!el)return[];return[['mira',null],[lab(S.opts[k].o),el]]}
 if(S.ord){const O=S.ord,used=new Set(),bt=[...app.querySelectorAll('#bank .tile')],out=[['mira',null]];
  O.ref.forEach((t,i)=>{if(O.slots[i]!==null)return;const j=O.bank.findIndex((v,jj)=>!used.has(jj)&&O.toks[v]===t);if(j<0)return;used.add(j);out.push([t,bt[j]])});return out.length>1?out:[]}
 return[]}
function markModel(parts){app.querySelectorAll('.model').forEach(x=>x.classList.remove('model'));parts.forEach(p=>{if(p[1])p[1].classList.add('model')});setTimeout(()=>app.querySelectorAll('.model').forEach(x=>x.classList.remove('model')),parts.length*1600+1500)}
function showModel(){const m=modelParts();if(!m.length)return;markModel(m);speak(m)}
const LS=src=>(typeof LAM2!=='undefined'&&LAM2[src])||src;
const pan=x=>typeof x==='string'?x:(x.c||'');
function sceneHTML(sc){if(!sc)return'';
 const im=sc.i?`<img class="lam" src="${LS(sc.i)}" alt="">`:'';
 if(sc.i&&!sc.d)return`<div class="scn">${im}${sc.c?strip(sc.c,'sm'):''}</div>`;
 if(sc.k)return`<div class="scn">${strip(sc.k,'xl')}</div>`;
 if(sc.c)return`<div class="scn">${strip(sc.c,'md')}</div>`;
 if(sc.p)return`<div class="scn"><div class="pan">${sc.p.map((x,i)=>`<figure><span class="n">${i+1}</span>${typeof x==='object'&&x.i?`<img class="pimg" src="${LS(x.i)}" alt="">`:''}${pan(x)?strip(pan(x),'sm'):''}</figure>`).join('<span class="arr" aria-hidden="true">➜</span>')}</div></div>`;
 if(sc.d)return`<div class="scn">${im}<div class="dlg">${sc.d.map((x,i)=>`<div class="say ${i%2?'r':'l'}">${card({key:x[0],label:T(x[0])},'sm')}<div class="sb">${x[1]==='…'?'<span class="dots3">…</span>':strip(x[1],'sm')}</div></div>`).join('')}</div></div>`;
 if(sc.s)return`<div class="scn">${strip(sc.s,'md')}</div>`;
 return''}
function sceneParts(sc){const r=app.querySelector('.scn');if(!sc||!r)return[];
 if(sc.p)return sc.p.map((x,i)=>[pan(x),r.querySelectorAll('.pan figure')[i]]);
 if(sc.d){const sb=r.querySelectorAll('.say .sb');return sc.d.map((x,i)=>x[1]==='…'?null:[x[1],sb[i]]).filter(Boolean)}
 const t=sc.k||sc.c||sc.s;return t?[[t,r]]:[]}
function sceneSay(sc){if(!sc)return'';if(sc.k)return sc.k;if(sc.c)return sc.c;if(sc.p)return sc.p.map(pan).join('. ');if(sc.d)return sc.d.filter(x=>x[1]!=='…').map(x=>x[1]).join('. ');if(sc.s)return sc.s.replace('___','…');return''}
const qEl=()=>app.querySelector('.bub .q .strip')||app.querySelector('.bub .q');
function optParts(list,sel){const bs=app.querySelectorAll(sel);const out=[];list.forEach((t,i)=>out.push([t,bs[i]]));return out}
function bubble(q,qw){return`<div class="bub"><div class="q">${strip(q,'sm')}${qw||''}</div><p class="fb" id="fb" aria-live="polite"></p></div>`}
function playChoice(it,head,a,p){
 const sup=S.sup,n=Math.min(it.opts.length,it.n||nOpts(sup));
 const ds=it.ord?it.opts.slice(1):shuf(it.opts.slice(1));const opts=shuf([{o:it.opts[0],ok:1},...ds.slice(0,n-1).map(o=>({o}))]);S.opts=opts;
 const readOpts=(sup===1||p.set.auto)?' ¿'+opts.map(x=>say(lab(x.o))).join(', o ')+'?':'';
 const sayQ=[sceneSay(it.scene),it.q].filter(Boolean).join('. ');
 const multi=opts.some(x=>typeof x.o==='string'&&cards(x.o).length>2);
 app.innerHTML=`${head}<div class="stage${it.scene?' two':''}"><div class="prompt">${ch(a.ch,'calm')}${bubble(it.q,it.qw)}</div>${sceneHTML(it.scene)}
 <div class="tray"><div class="opts n${opts.length} ${multi?'wide':''}">${opts.map((x,i)=>`<button class="opt scan" data-o="${i}" aria-label="${esc(say(lab(x.o)))}">${optHTML(x.o,opts.length)}</button>`).join('')}</div></div></div>`;
 NAV.rep=()=>speak([...sceneParts(it.scene),[it.q,qEl()],...(it.x?[[it.x,null]]:[]),...(readOpts?optParts(opts.map(x=>lab(x.o)),'#app .opts [data-o]'):[])]);
 app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>answer(+b.dataset.o,b,it,a))}
function answer(i,b,it,a){if(S.solved||b.disabled)return;const x=S.opts[i];
 if(x.ok){b.classList.add('ok');app.querySelectorAll('.opt').forEach(y=>{if(y!==b)y.disabled=true});win(it,a,lab(x.o),b)}
 else{b.classList.add('no');b.disabled=true;miss(a,lab(x.o),b);if(S.tries>=2)hint()}}
function hint(){const k=S.opts.findIndex(x=>x.ok),c=app.querySelector(`[data-o="${k}"]`);c.classList.add('hint');$('#fb').textContent=T('Es esta. Tócala.');speak([['Mira.',null],[lab(S.opts[k].o),c],['Tócala.',null]])}
function face(mood,a){const s=app.querySelector('.prompt svg.ch');if(s)s.outerHTML=ch(a.ch,mood)}
function goBtn(label,key,fn,id){const b=document.createElement('button');b.className='opt scan gobtn';b.id=id||'bGo';b.setAttribute('aria-label',label);b.innerHTML=card({key,label:T(label)},'lg');b.onclick=fn;return b}
function win(it,a,said,el){S.solved=true;if(S.first)record(true);S.first=false;if(S.boost>0)S.boost--;
 face('happy',a);sfx(true);const ph=pick(OKP),fb=$('#fb');fb.className='fb';fb.textContent=T(ph);
 speak(Array.isArray(said)?[...said,[ph,null]]:[[said,el||null],[ph,null]]);
 nav({back:()=>go('area',S.a),next:nextItem,go:true,keep:1});
 const row=document.createElement('div');row.className='gorow';row.appendChild(goBtn('siguiente','siguiente',nextItem));const pr=app.querySelector('.prompt');if(pr)row.classList.add('inp');(pr||app).appendChild(row);fit();
 setTimeout(()=>{scanFocus($('#bGo'))},80)}
function miss(a,said,el){if(S.first){record(false);S.first=false}S.tries++;face('calm',a);sfx(false);const t=pick(NOP),fb=$('#fb');fb.className='fb calm';fb.textContent=T(t);speak([[said,el||null],[t,null]])}
function nextItem(){S.i++;if(S.i>=S.items.length)return finish();render()}

/* --- Construye la frase: ¿quién? ¿qué? ¿dónde? ¿cuándo? --- */
const QW=(s,pl)=>({qui:pl?'¿quiénes están?':'¿quién está?',que:pl?'¿qué hacen?':'¿qué hace?',don:pl?'¿dónde están?':'¿dónde está?',cua:pl?'¿cuándo lo hacen?':'¿cuándo lo hace?'})[s];
const GI={qui:0,que:1,don:2,cua:3};
/* frase completa, bien dicha, con los huecos que se usan en el nivel */
/* frase completa en el idioma del alumno: orden de las partes (en euskera el verbo va al final) y piezas bien dichas */
const FORD={eu:['qui','cua','don','que']};
function fraseG(it,slots){const lg=lang(),ord=(FORD[lg]||['qui','que','don','cua']).filter(k=>slots.includes(k)),F=lg==='es'?null:I18N.F[it.img.replace(/^l\/|\.jpg$/g,'')];
 return{ord,pieces:ord.map(k=>F&&F[LI[lg]][GI[k]]?RAW+F[LI[lg]][GI[k]]:lg==='es'&&it.g&&it.g[GI[k]]?it.g[GI[k]]:it[k])}}
const buildSay=(it,slots)=>{const {ord,pieces}=fraseG(it,slots),fl=app.querySelectorAll('.bslot .fill'),ff=app.querySelectorAll('.frasefin .ffp'),el=(k,i)=>ff.length?ff[i]:fl[slots.indexOf(k)];return ord.map((k,i)=>i===ord.length-1?[pieces[i]+'.',el(k,i)]:[pieces[i],el(k,i),1])};
function playBuild(it,head,a,p){const l=S.sup;
 const slots=['qui','que'];if(l>=2&&it.don)slots.push('don');if(l>=3&&it.cua)slots.push('cua');
 const pools={qui:QUI,que:[...new Set(FR_BUILD.map(x=>x.que))],don:DON,cua:CUA};
 S.b={slots,idx:0,opts:slots.map(s=>shuf([it[s],...shuf(pools[s].filter(x=>x!==it[s])).slice(0,nOpts(l)-1)]))};
 app.innerHTML=`${head}<div class="stage build"><div class="prompt">${ch(a.ch,'calm')}${bubble(QW(slots[0],it.pl))}</div>
 <div class="bmid"><div class="scn"><img class="lam" src="${LS(it.img)}" alt=""></div><div class="board"><div class="bslots" id="bs"></div></div></div>
 <div class="tray" id="bt"><div class="opts" id="bo"></div></div></div>`;
 NAV.rep=()=>{const s=S.b.slots[S.b.idx];speak(s?[[QW(s,it.pl),qEl()],...optParts(S.b.opts[S.b.idx],'#bo [data-bo]')]:buildSay(it,S.b.slots))};
 drawBuild(it,a)}
function drawBuild(it,a){const B=S.b;
 $('#bs').innerHTML=B.slots.map((s,i)=>`<div class="bslot ${i===B.idx?'cur':''}">${strip({qui:'¿quién?',que:'¿qué?',don:'¿dónde?',cua:'¿cuándo?'}[s],'xs')}<div class="fill">${i<B.idx?strip(it[s],'sm'):'<span class="empty"></span>'}</div></div>`).join('');
 const s=B.slots[B.idx],bo=$('#bo');
 if(!s){bo.innerHTML='';return}
 qEl().innerHTML=strip(QW(s,it.pl),'sm');
 bo.className='opts n'+B.opts[B.idx].length;
 bo.innerHTML=B.opts[B.idx].map((o,i)=>`<button class="opt scan" data-bo="${i}" aria-label="${esc(say(o))}">${optHTML(o,B.opts[B.idx].length)}</button>`).join('');
 bo.querySelectorAll('[data-bo]').forEach(b=>b.onclick=()=>{const o=B.opts[B.idx][+b.dataset.bo];
  if(o===it[s]){speak([[o,b]]);B.idx++;S.tries=0;if(B.idx>=B.slots.length){drawBuild(it,a);const {ord,pieces}=fraseG(it,B.slots),g=say(pieces.join(' '));
   const fin=document.createElement('div');fin.className='frasefin';fin.innerHTML=`<div class="ff">${ord.map((k,i)=>`<span class="ffp">${strip(lang()==='es'?it[k]:pieces[i],'lg')}</span>`).join('')}</div><p class="fft">${esc(g.charAt(0).toUpperCase()+g.slice(1))}.</p>`;
   const bt=$('#bt'),bd=app.querySelector('.board');bt.innerHTML='';bt.classList.add('done');bd.innerHTML='';bd.classList.add('done');bd.appendChild(fin);qEl().innerHTML=strip('mira la frase','sm');win(it,a,pieces.map((x,i)=>i===pieces.length-1?[x+'.',fin.querySelectorAll('.ffp')[i]]:[x,fin.querySelectorAll('.ffp')[i],1]));fit()}else{drawBuild(it,a);setTimeout(()=>NAV.rep&&NAV.rep(),900)}}
  else{b.classList.add('no');b.disabled=true;miss(a,o,b);if(S.tries>=2){const k=B.opts[B.idx].indexOf(it[s]);bo.querySelector(`[data-bo="${k}"]`).classList.add('hint')}}});
 scanReset()}

/* --- Ordenar (arrastrar y soltar o tocar) --- */
function playOrder(it,head,a,p){const lg=lang(),trT=t=>lg==='es'?t.split(' / '):T(t,lg).split(' / ').map(x=>RAW+x);
 const ref=trT(it.toks.join(' / ')),alts=it.alt.map(x=>trT(x).join(' / ')),n=ref.length;let bank=shuf([...Array(n).keys()]);
 if(n>1&&bank.every((v,i)=>v===i))bank.push(bank.shift());
  S.ord={im:it.im||null,seq:!!it.seq,toks:ref,ref,alts,bank,slots:Array(n).fill(null),fix:Array(n).fill(false),ghost:S.sup===1,guide:(p.set.guia||'nivel1')==='siempre'||((p.set.guia||'nivel1')==='nivel1'&&S.sup===1)};
 if(S.sup===2&&n>3){S.ord.slots[0]=0;S.ord.fix[0]=true;S.ord.bank=bank.filter(x=>x!==0)}
 const q=it.seq?'ordena la historia':it.q?'ordena '+it.q:'ordena la frase';
 app.innerHTML=`${head}<div class="stage"><div class="prompt">${ch(a.ch,'calm')}${bubble(q)}</div><div><div class="line" id="line"></div><div class="tray"><div class="bank" id="bank"></div></div></div></div>`;
 NAV.rep=()=>speak([[q,qEl()],...(S.sup===1?S.ord.ref.map((t,i)=>{const sl=app.querySelectorAll('#line .slot')[i];return[t,sl&&(sl.querySelector('.tile,.ghost')||sl)]}):[])]);drawOrder(it,a)}
const SEQL=n=>n===3?['primero','después','al final']:['primero','después','después','al final'];
const tileH=(t,v)=>{const O=S&&S.ord,im=O&&O.im&&v!=null?O.im[v]:'';return(im?`<img class="timg" src="${LS(im)}" alt="">`:'')+strip(t,im?'xs':'sm')};
const seqLab=i=>{const O=S.ord;return O.seq?`<span class="sql">${strip(SEQL(O.ref.length)[i],'xs')}</span>`:`<span class="num">${i+1}</span>`};
function drawOrder(it,a){const O=S.ord,line=$('#line'),bank=$('#bank');
 line.classList.toggle('seq',O.seq);line.innerHTML=O.slots.map((v,i)=>v===null?`<div class="slot" data-s="${i}">${seqLab(i)}${O.ghost?`<span class="ghost">${tileH(O.toks[i],i)}</span>`:''}</div>`:`<div class="slot" data-s="${i}">${O.seq?seqLab(i):''}<button class="tile scan ${O.fix[i]?'fix':''}" data-from="s" data-i="${i}" ${O.fix[i]||S.solved?'disabled':''}>${tileH(O.toks[v],v)}</button></div>`).join('');
 /* autoguiado: solo se puede tocar la pieza que va en el siguiente hueco; las demás quedan apagadas */
 const G=O.guide&&!S.solved,nx=O.slots.indexOf(null),okJ=G?O.bank.findIndex(v=>O.toks[v]===O.ref[nx]):-1;
 if(G){line.querySelectorAll('.tile').forEach(t=>t.disabled=true);const ns=line.querySelector(`[data-s="${nx}"]`);if(ns)ns.classList.add('next')}
 bank.innerHTML=O.bank.map((v,j)=>`<button class="tile scan ${G?(j===okJ?'hint':'off'):''}" data-from="b" data-i="${j}" ${S.solved||(G&&j!==okJ)?'disabled':''}>${tileH(O.toks[v],v)}</button>`).join('');
 [...app.querySelectorAll('.tile:not(:disabled)')].forEach(t=>bindTile(t,it,a));scanReset()}
function place(fromBank,idx,slot){const O=S.ord;
 if(fromBank){const v=O.bank[idx];if(slot==null||O.guide)slot=O.slots.indexOf(null);if(slot<0||O.fix[slot])return;if(O.slots[slot]!==null)O.bank.push(O.slots[slot]);O.slots[slot]=v;O.bank.splice(idx,1);speak(say(O.toks[v]))}
 else{if(O.fix[idx])return;if(slot!=null&&slot!==idx&&!O.fix[slot]){const t=O.slots[slot];O.slots[slot]=O.slots[idx];O.slots[idx]=t}else if(slot==null){O.bank.push(O.slots[idx]);O.slots[idx]=null}}}
function bindTile(t,it,a){let sx,sy,drag=null,moved=false;const fromBank=t.dataset.from==='b',idx=+t.dataset.i;
 t.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;moved=false;try{t.setPointerCapture(e.pointerId)}catch(_){}});
 t.addEventListener('pointermove',e=>{if(sx==null)return;if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)>10){moved=true;drag=t.cloneNode(true);drag.classList.add('drag');document.body.appendChild(drag);t.style.opacity=.3}
  if(drag){drag.style.left=e.clientX-drag.offsetWidth/2+'px';drag.style.top=e.clientY-drag.offsetHeight/2+'px';app.querySelectorAll('.slot.over').forEach(s=>s.classList.remove('over'));const s=slotAt(e);if(s)s.classList.add('over')}});
 t.addEventListener('pointerup',e=>{if(sx==null)return;sx=null;if(drag){drag.remove();drag=null;const s=slotAt(e);place(fromBank,idx,s?+s.dataset.s:(fromBank?undefined:null));after(it,a);t._skip=true}});
 t.addEventListener('pointercancel',()=>{sx=null;if(drag){drag.remove();drag=null;t.style.opacity=1}});
 t.addEventListener('click',()=>{if(t._skip){t._skip=false;return}place(fromBank,idx,fromBank?undefined:null);after(it,a)})}
function slotAt(e){const el=document.elementFromPoint(e.clientX,e.clientY);return el&&el.closest('.slot')}
function after(it,a){const O=S.ord;drawOrder(it,a);if(O.slots.includes(null))return;
 const txt=O.slots.map(v=>O.toks[v]).join(' / '),ok=[O.ref.join(' / '),...O.alts];
 if(ok.includes(txt)){S.solved=true;O.fix=O.fix.map(()=>true);drawOrder(it,a);
  if(O.seq){const L=SEQL(O.ref.length),sl=app.querySelectorAll('#line .slot'),lg=lang();win(it,a,O.slots.flatMap((v,i)=>[[L[i],sl[i].querySelector('.sql')],[O.toks[v],sl[i].querySelector('.tile')||sl[i]]]));return}
  win(it,a,O.slots.map(v=>O.toks[v]).join(' '),$('#line'));return}
 miss(a);O.slots=O.slots.map((v,i)=>{if(O.toks[v]===O.ref[i]){O.fix[i]=true;return v}O.bank.push(v);return null});
 if(S.tries>=2)O.ghost=true;drawOrder(it,a)}

/* --- Fin de ronda y recompensas --- */
function finish(){const p=prof(),st=stA(p,S.a),n=S.items.length,ok=S.res.filter(Boolean).length;
 st.r++;p.stars+=n;sessStars+=n;const before=p.stk.length,free=STK.filter(s=>!p.stk.includes(s));const sk=free.length?pick(free):pick(STK);p.stk.push(sk);
 const unl=[...BGS,...CHARS].filter(x=>x.at>before&&x.at<=p.stk.length);
 let up='';if(S.levelUp&&p.lv[S.a]<3){p.lv[S.a]++;up=`Subes al nivel ${p.lv[S.a]}.`}
 p.log.unshift({d:today(),a:S.a,x:S.act.id,l:S.lvl,n,ok});p.log=p.log.slice(0,60);save();
 S.end={n,sk,unl,up};view='end';render()}
function vEnd(){const a=AREAS.find(z=>z.id===S.a),p=prof(),E=S.end;setAccent(a.c);
 const lv=E.up?p.lv[S.a]:0,u=E.unl.length,msg=RAW+({es:`¡Has terminado! Ganas ${E.n} estrellas y una pegatina.`+(u?' Tienes algo nuevo.':'')+(lv?` Subes al nivel ${lv}.`:''),
  en:`You have finished! You win ${E.n} stars and a sticker.`+(u?' You have something new.':'')+(lv?` You go up to level ${lv}.`:''),
  ca:`Has acabat! Guanyes ${E.n} estrelles i un adhesiu.`+(u?' Tens una cosa nova.':'')+(lv?` Puges al nivell ${lv}.`:''),
  eu:`Amaitu duzu! ${E.n} izar eta pegatina bat irabazi dituzu.`+(u?' Zerbait berria duzu.':'')+(lv?` ${lv}. mailara igo zara.`:'')})[lang()];repText=msg;
 app.innerHTML=`<div class="end">${ch(p.ch,'happy')}${strip('terminar','lg')}<div class="stars">${Array(E.n).fill(starSVG()).join('')}</div><div class="sticker emo">${E.sk}</div>${E.unl.length?'<p style="font-size:30px;margin:0">🔓</p>':''}${E.up?`<div class="dots big">${[1,2,3].map(i=>`<i class="${i<=p.lv[S.a]?'on':''}"></i>`).join('')}</div>`:''}</div>`;
 sfx(true);speak(msg);nav({back:()=>go('area',S.a),next:()=>start(S.a,S.act.id),nextLabel:'Otra vez',go:true});
 const row=document.createElement('div');row.className='gorow';row.appendChild(goBtn('otra vez','otra_vez',()=>start(S.a,S.act.id)));row.appendChild(goBtn('terminar','terminar',()=>go('area',S.a),'bEnd'));app.appendChild(row);scanReset()}

/* ---------- 9. MODOS DE ACCESO: táctil · mirada · barrido con pulsador ---------- */
const acc=()=>{const p=prof();return(p&&$('#panel').hidden&&$('#modal').hidden)?p.set.acc:'tactil'};
const outside=t=>!t||!t.closest||!!t.closest('#gear,#panel,#modal,#nav,#navT,#langSel');
/* Barrido: el resaltado recorre las casillas solo; cualquier clic, toque o tecla (Espacio/Intro) elige la resaltada. */
let scanT=null,scanIdx=-1,scanCur=null,synth=false,lastAct=0;
const scanEls=()=>[...document.querySelectorAll('#app .scan:not(:disabled)')].filter(e=>e.offsetParent);
function scanMark(el){document.querySelectorAll('.scanning').forEach(x=>x.classList.remove('scanning'));scanCur=el||null;if(el){el.classList.add('scanning');el.focus({preventScroll:true});el.scrollIntoView({block:'nearest',behavior:'smooth'})}}
function scanReset(){scanIdx=-1;clearInterval(scanT);scanT=null;scanMark(null);dwellStop();if(acc()!=='barrido')return;
 const p=prof();setTimeout(()=>{if(acc()==='barrido'&&!scanCur&&scanIdx===-1)scanTick()},500);scanT=setInterval(scanTick,p.set.scanMs)}
function scanTick(){const els=scanEls();if(!els.length)return;scanIdx=(scanIdx+1)%els.length;scanMark(els[scanIdx])}
function scanFocus(el){if(acc()!=='barrido'||!el)return;clearInterval(scanT);scanIdx=scanEls().indexOf(el);scanMark(el);scanT=setInterval(scanTick,prof().set.scanMs)}
function scanSelect(){const now=Date.now();if(now-lastAct<350)return;lastAct=now;const el=scanCur;if(!el||!el.isConnected||el.disabled)return;
 synth=true;try{el.click()}finally{synth=false}
 if(el.isConnected&&acc()==='barrido'){scanIdx=-1;clearInterval(scanT);scanMark(null);scanT=setInterval(scanTick,prof().set.scanMs);setTimeout(()=>{if(!scanCur)scanTick()},400)}}
const block=e=>{e.preventDefault();e.stopPropagation();e.stopImmediatePropagation()};
['pointerdown','mousedown','mouseup','touchstart','touchend','dblclick','click'].forEach(ev=>window.addEventListener(ev,e=>{if(synth||acc()!=='barrido'||outside(e.target))return;block(e)},{capture:true,passive:false}));
window.addEventListener('pointerup',e=>{if(synth||acc()!=='barrido'||outside(e.target))return;block(e);if(e.button>0&&e.pointerType==='mouse'&&e.button!==2)return;scanSelect()},{capture:true,passive:false});
document.addEventListener('contextmenu',e=>{if(acc()!=='barrido'||outside(e.target))return;block(e)},true);
document.addEventListener('keydown',e=>{if(acc()!=='barrido'||outside(e.target))return;if(e.key===' '||e.key==='Enter'){block(e);if(!e.repeat)scanSelect()}},true);
/* Mirada: fijar el puntero (ratón ocular) sobre una casilla el tiempo indicado la selecciona; una barra muestra el avance. */
let dwEl=null,dwT=null,dwLock=0;
function dwellStop(){clearTimeout(dwT);dwT=null;if(dwEl){dwEl.classList.remove('dwell');dwEl.style.removeProperty('--dw')}dwEl=null}
let dwX=-1,dwY=-1,dwRe=null,dwFrom=null;
function dwellAt(x,y){if(acc()!=='mirada')return;
 const t=document.elementFromPoint(x,y),b=t&&t.closest&&!outside(t)?t.closest('#app button:not(:disabled)'):null;
 if(dwFrom){const left=dwFrom[2]-Date.now();if(Math.hypot(x-dwFrom[0],y-dwFrom[1])<40&&left>0){clearTimeout(dwRe);dwRe=setTimeout(()=>dwellAt(dwX,dwY),left+20);return}dwFrom=null}
 if(b&&b===dwEl)return;dwellStop();if(!b)return;
 const wait=dwLock-Date.now();if(wait>0){clearTimeout(dwRe);dwRe=setTimeout(()=>dwellAt(dwX,dwY),wait+20);return}
 const ms=prof().set.dwellMs;dwEl=b;b.style.setProperty('--dw',ms+'ms');void b.offsetWidth;b.classList.add('dwell');
 dwT=setTimeout(()=>{const el=dwEl;dwellStop();if(!el||!el.isConnected||el.disabled)return;dwLock=Date.now()+600;dwFrom=[dwX,dwY,Date.now()+1200];el.click()},ms)}
document.addEventListener('pointermove',e=>{dwX=e.clientX;dwY=e.clientY;dwellAt(dwX,dwY)},true);
document.addEventListener('pointerleave',dwellStop);

/* ---------- 10. PANEL DEL PROFESIONAL (mantener pulsado el engranaje) ---------- */
const gear=$('#gear');let holdT=null;
const hold=()=>{if(holdT)return;gear.classList.add('hold');holdT=setTimeout(()=>{stopHold();openPanel()},1600)};
const stopHold=()=>{clearTimeout(holdT);holdT=null;gear.classList.remove('hold')};
gear.addEventListener('pointerdown',e=>{e.preventDefault();hold()});['pointerup','pointerleave','pointercancel'].forEach(ev=>gear.addEventListener(ev,stopHold));
gear.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();hold()}});gear.addEventListener('keyup',stopHold);
gear.addEventListener('contextmenu',e=>e.preventDefault());
const panel=$('#panel');let pTab='alumno',copyMsg='',fArea='inf',fAct='lam',fKey=null;
function ask(msg){return new Promise(r=>{$('#mMsg').textContent=msg;$('#modal').hidden=false;$('#mYes').focus();$('#mYes').onclick=()=>{$('#modal').hidden=true;r(true)};$('#mNo').onclick=()=>{$('#modal').hidden=true;r(false)}})}
function openPanel(){setAccent();panel.hidden=false;scanReset();if(hasTTS)speechSynthesis.cancel();drawPanel()}
function closePanel(){panel.hidden=true;header();music();render()}
const pct=(a,b)=>b?Math.round(a/b*100)+' %':'—';
function textsOf(act){const T=[],w=v=>{if(typeof v==='string')T.push(v);else if(Array.isArray(v))v.forEach(w);else if(v&&typeof v==='object')for(const k in v)if(!['img','i','h','lvl','id','cat'].includes(k))w(v[k])};
 if(['queEs','grupos','banco'].includes(act.id))OB.forEach(o=>T.push(o.w));
 if(act.id==='grupos')T.push(...Object.values(CATS));if(act.id==='paraQue')FUN.forEach(f=>T.push(f.o.w,f.fn));
 if(act.id==='contr')PAIRS.flat().forEach(x=>T.push(x));if(act.id==='tiempo')T.push(...DAYS);
 if(act.id==='build'||act.id==='frase')T.push(...QUI,...DON,...CUA);
 w(act.items||[]);return T}
function keysOf(act){const m=new Map();for(const t of textsOf(act))for(const c of cards(t,'es'))if(c.key!=='___'&&!m.has(c.key))m.set(c.key,c.label);return[...m.entries()]}
function drawPanel(){const p=prof(),S2=p?.set||{};
 const tb=[['alumno','Alumnos'],['niveles','Niveles'],['ajustes','Ajustes'],['progreso','Progreso'],['fotos','Fotos'],['mundo','Mi mundo'],['copia','Copia de seguridad']];
 let body='';
 if(pTab==='alumno')body=`<section><h2>Alumno activo</h2><div class="row"><select id="pSel" aria-label="Alumno activo">${DB.profiles.map(x=>`<option value="${x.id}" ${x.id===DB.active?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div>
  ${p?`<div class="row"><label>Nombre o código <input type="text" id="pName" value="${esc(p.name)}" maxlength="30"></label><button class="pb" id="pRen">Guardar nombre</button></div>
  <div class="row"><button class="pb dan" id="pReset">Reiniciar progreso</button><button class="pb dan" id="pDel">Borrar alumno</button></div><p class="note">Reiniciar pone las 5 áreas en nivel 1 y borra estrellas, pegatinas y registro. No cambia los ajustes.</p>`:''}</section>
  <section><h2>Nuevo alumno</h2><div class="row"><input type="text" id="nName" placeholder="Nombre o código (p. ej. A.M.)" maxlength="30" aria-label="Nombre del nuevo alumno"><button class="pb pri" id="nAdd">Crear</button></div><p class="note">Basta un código o iniciales. Todo se guarda solo en este navegador.</p></section>
  <section><h2>Clave de colores Fitzgerald</h2><div class="legend">${Object.entries(FZ).map(([k,t])=>`<span class="pc f-${k} xs"><span class="im"></span><b>${t}</b></span>`).join('')}</div><p class="note">Cada pictograma lleva su palabra escrita y el marco del color de su categoría. El alumno elige siempre tocando pictogramas; la voz lee la pregunta y, en nivel inicial, también las opciones.</p></section>`;
 if(pTab==='niveles'&&p)body=`<section><h2>Nivel de partida por área · ${esc(p.name)}</h2><div class="lvls">${AREAS.map(a=>`<div class="r"><b>${a.t}</b><div class="seg">${[1,2,3].map(l=>`<button class="pb ${p.lv[a.id]===l?'sel':''}" data-lv="${a.id}:${l}">${['Inicial','Intermedio','Avanzado'][l-1]}</button>`).join('')}</div></div>`).join('')}</div>
  <p class="note">Inicial: 2 opciones, voz siempre activa (también lee las opciones), frases de 1–2 pictogramas e inferencia literal; en «Construye la frase», ¿quién? + ¿qué?. Intermedio: 3 opciones, frases más largas, inferencia sencilla; añade ¿dónde?. Avanzado: 4 opciones, conectores, inferencia social y emocional; añade ¿cuándo?.</p>
  <div class="row"><label><input type="checkbox" id="sAdapt" ${S2.adapt?'checked':''}> Ajuste semiautomático</label></div><p class="note">Sube un nivel al terminar la ronda tras 5 aciertos seguidos a la primera. Tras 2 errores seguidos, los 2 ítems siguientes salen con 2 opciones y lectura en voz alta de las opciones.</p></section>`;
 if(pTab==='ajustes'&&p)body=`<section><h2>Ajustes sensoriales y de acceso · ${esc(p.name)}</h2>
  <div class="row"><label><input type="checkbox" id="sAuto" ${S2.auto?'checked':''}> Leer en voz alta pregunta y opciones (en nivel inicial siempre)</label></div>
  <div class="row"><label><input type="checkbox" id="sSfx" ${S2.sfx?'checked':''}> Sonidos de acierto</label></div>
  <div class="row"><label><input type="checkbox" id="sMus" ${S2.music?'checked':''}> Música de fondo suave</label></div>
  <div class="row"><label><input type="checkbox" id="sCalm" ${S2.calm?'checked':''}> Modo baja estimulación (sin animaciones, colores suaves)</label></div>
  <div class="row"><label for="sRate">Velocidad de la voz</label><input type="range" id="sRate" min="0.4" max="1.6" step="0.05" value="${S2.rate||.9}" aria-describedby="vRate"><output id="vRate">${Math.round((S2.rate||.9)*100)} %</output><button class="pb" id="tVoz">Probar voz</button></div>
  <p class="note">100 % es la velocidad normal de la voz del dispositivo; 50 % va al doble de lento. Se guarda para este alumno.</p>
  <div class="row"><label for="sPause">Pausa entre la pregunta y las opciones</label><input type="range" id="sPause" min="0" max="3000" step="250" value="${S2.pause??450}"><output id="vPause">${((S2.pause??450)/1000).toLocaleString('es',{maximumFractionDigits:2})} s</output></div>
  ${hasTTS?'':'<p class="note">Este navegador no ofrece voz sintetizada.</p>'}
  <div class="row">Ítems por ronda <span class="seg">${[4,5,6,8].map(v=>`<button class="pb ${S2.n===v?'sel':''}" data-n="${v}">${v}</button>`).join('')}</span></div>
  <div class="row"><label><input type="checkbox" id="sMod" ${S2.modelo?'checked':''}> Modelado: antes de cada respuesta, la voz dice la respuesta y se señala en los pictogramas</label></div>
  <p class="note">También se puede pedir el modelo en un ítem concreto desde el menú ⋯ › Modelo.</p>
  <div class="row">Ordena la frase · modo autoguiado <span class="seg">${[['nunca','Nunca'],['nivel1','Solo en nivel 1'],['siempre','Siempre']].map(([v,t])=>`<button class="pb ${(S2.guia||'nivel1')===v?'sel':''}" data-guia="${v}">${t}</button>`).join('')}</span></div>
  <p class="note">En modo autoguiado solo se enciende la pieza que va en el siguiente hueco; las demás no se pueden tocar, así no se acierta por azar.</p>
  </section><section><h2>Pantalla · ${esc(p.name)}</h2>
  <div class="row">Color de fondo <span class="seg sw-row">${FONDOS.map(([v,t,c])=>`<button class="pb sw-b ${(S2.fondo||'auto')===v?'sel':''}" data-fondo="${v}" aria-pressed="${(S2.fondo||'auto')===v}"><span class="sw" style="background:${c}"></span>${t}</button>`).join('')}</span></div>
  <div class="row"><label><input type="checkbox" id="sHc" ${S2.hc?'checked':''}> Alto contraste (fondo negro, bordes blancos gruesos y resaltado amarillo) para baja visión</label></div>
  </section><section><h2>Idioma del alumno · ${esc(p.name)}</h2>
  <div class="row"><span class="seg">${Object.entries(LANGS).map(([v,t])=>`<button class="pb ${lang()===v?'sel':''}" data-lang="${v}">${t}</button>`).join('')}</span></div>
  <p class="note">Cambia los pictogramas escritos, las preguntas y la voz de las actividades. Este panel sigue en castellano.${hasTTS&&lang()!=='es'&&!hasVoice(lang())?' <b>Este dispositivo no tiene voz instalada para este idioma</b>: se leerá con otra voz. Se puede añadir en los ajustes de voz/texto a voz del sistema.':''} Las traducciones al catalán y al euskera conviene revisarlas con un hablante nativo.</p>
  </section><section><h2>Acceso · ${esc(p.name)}</h2>
  <div class="row"><span class="seg">${[['tactil','Táctil'],['mirada','Mirada'],['barrido','Barrido con pulsador']].map(([v,t])=>`<button class="pb ${S2.acc===v?'sel':''}" data-acc="${v}">${t}</button>`).join('')}</span></div>
  ${S2.acc==='tactil'?'<p class="note">El alumno toca directamente el pictograma que elige.</p>':''}
  ${S2.acc==='mirada'?`<div class="row">Tiempo de fijación <span class="seg">${[[1000,'1 s'],[1500,'1,5 s'],[2000,'2 s'],[3000,'3 s']].map(([v,t])=>`<button class="pb ${S2.dwellMs===v?'sel':''}" data-dw="${v}">${t}</button>`).join('')}</span></div><p class="note">Para lector ocular o ratón de cabeza que mueve el puntero. Al mantener la mirada sobre una casilla, una barra se llena y la casilla se selecciona sola. Sin clic.</p>`:''}
  ${S2.acc==='barrido'?`<div class="row">Velocidad del barrido <span class="seg">${[[1500,'1,5 s'],[2500,'2,5 s'],[4000,'4 s'],[6000,'6 s']].map(([v,t])=>`<button class="pb ${S2.scanMs===v?'sel':''}" data-sm="${v}">${t}</button>`).join('')}</span></div><p class="note">El resaltado naranja recorre las casillas solo. Cualquier clic del pulsador (como clic de ratón), toque en la pantalla o tecla Espacio/Intro selecciona la casilla resaltada, esté donde esté el puntero. Para salir al panel, mantén pulsado el engranaje.</p>`:''}
  </section>`;
 if(pTab==='progreso'&&p){const L=p.log;body=`<section><h2>Progreso de ${esc(p.name)}</h2><div class="scroll"><table><thead><tr><th>Área</th><th class="n">Nivel</th><th class="n">Ítems</th><th class="n">Acierto 1.er intento</th><th class="n">Rondas</th><th>Último día</th></tr></thead><tbody>
  ${AREAS.map(a=>{const s=stA(p,a.id);return`<tr><td>${a.t}</td><td class="n">${p.lv[a.id]}</td><td class="n">${s.n}</td><td class="n">${pct(s.ok,s.n)}</td><td class="n">${s.r}</td><td>${s.last||'—'}</td></tr>`}).join('')}</tbody></table></div></section>
  <section><h2>Últimas rondas</h2>${L.length?`<div class="scroll"><table><thead><tr><th>Día</th><th>Área</th><th>Actividad</th><th class="n">Nivel</th><th class="n">Aciertos 1.er intento</th></tr></thead><tbody>${L.slice(0,20).map(r=>`<tr><td>${esc(r.d)}</td><td>${esc(AREAS.find(a=>a.id===r.a)?.t||r.a)}</td><td>${esc(ACTS[r.a]?.find(x=>x.id===r.x)?.t||r.x)}</td><td class="n">${r.l}</td><td class="n">${r.ok}/${r.n}</td></tr>`).join('')}</tbody></table></div>`:'<p class="note">Todavía no hay rondas terminadas.</p>'}</section>`}
 if(pTab==='fotos'&&p){const acts=ACTS[fArea],act=acts.find(x=>x.id===fAct)||acts[0],ks=keysOf(act);
  body=`<section><h2>Cambiar pictogramas por fotos</h2>
  <div class="row"><label><input type="checkbox" id="sImg" ${p.set.img!=='dibujo'?'checked':''}> Usar mis fotos donde las haya · ${esc(p.name)}</label></div>
  <div class="row"><select id="fArea" aria-label="Área">${AREAS.map(a=>`<option value="${a.id}" ${a.id===fArea?'selected':''}>${a.t}</option>`).join('')}</select>
  <select id="fAct" aria-label="Actividad">${acts.map(x=>`<option value="${x.id}" ${x.id===act.id?'selected':''}>${esc(x.t)}</option>`).join('')}</select></div>
  <p class="note" id="fMsg">Pulsa «Cambiar» para poner una foto (por ejemplo, del objeto real del alumno). Sustituye al pictograma en todas las actividades; la palabra y el color se mantienen. Fotos guardadas en este navegador: ${Object.keys(PH).length}.</p>
  <div class="slots">${ks.map(([k,l])=>`<div class="slotc">${card({key:k,label:l},'md')}<small>${PH[k]?'Foto propia':LEX[k]?'ARASAAC':'Sin pictograma'}</small><div class="row"><button class="pb" data-fk="${esc(k)}">Cambiar</button>${PH[k]?`<button class="pb dan" data-fd="${esc(k)}">Quitar</button>`:''}</div></div>`).join('')}</div>
  <input type="file" id="fFile" accept="image/*" class="vis" tabindex="-1" aria-hidden="true"></section>`}
 if(pTab==='mundo'&&p){const M=p.mundo||[];
  body=`<section><h2>Mi mundo · ${esc(p.name)}</h2><p class="note">Fotos de su casa, su clase y su familia para la actividad «Mi mundo» (área Comunicar). Escribe la palabra que dirá la voz, elige el color de la clave Fitzgerald y pulsa «Añadir foto». Hacen falta al menos dos fotos.</p>
  <div class="row"><input id="mW" maxlength="30" placeholder="Palabra: mi cama, abuela Rosa…" aria-label="Palabra"><select id="mC" aria-label="Color"><option value="n">Cosa o lugar (naranja)</option><option value="p">Persona (amarillo)</option><option value="v">Acción (verde)</option><option value="d">Cómo es (azul)</option></select><button class="pb" id="mAdd">Añadir foto</button></div>
  <p class="note" id="mMsg">${M.length} fotos.</p><div class="slots">${M.map(x=>`<div class="slotc">${mCard(x,'md')}<div class="row"><button class="pb dan" data-md="${x.id}">Quitar</button></div></div>`).join('')}</div>
  <input type="file" id="mFile" accept="image/*" class="vis" tabindex="-1" aria-hidden="true"></section>`}
 if(pTab==='copia')body=`<section><h2>Copia de seguridad</h2><p class="note">Los datos viven en este navegador. Copia el texto y guárdalo; pégalo aquí para restaurarlo en otro equipo. Las fotos no se incluyen.</p>
  <div class="row"><button class="pb pri" id="cCopy">Copiar datos</button><span id="cMsg">${esc(copyMsg)}</span></div><textarea id="cTxt" aria-label="Datos">${esc(JSON.stringify(DB))}</textarea><div class="row"><button class="pb dan" id="cImp">Restaurar desde el texto</button></div></section>`;
 panel.innerHTML=`<div class="wrap"><header><h1>Panel del profesional</h1><button class="pb pri" id="pClose">Cerrar panel</button></header>${saveMsg?`<p class="note">${esc(saveMsg)}</p>`:''}
 <div class="tabs">${tb.map(([k,t])=>`<button class="${pTab===k?'sel':''}" data-tab="${k}">${t}</button>`).join('')}</div>${body}${CREDITS}</div>`;
 bindPanel()}
function bindPanel(){const p=prof(),on=(id,ev,f)=>{const el=$(id);if(el)el[ev]=f};
 on('#pClose','onclick',closePanel);panel.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{pTab=b.dataset.tab;copyMsg='';drawPanel()});
 on('#pSel','onchange',e=>{DB.active=e.target.value;save();header();drawPanel()});
 on('#pRen','onclick',()=>{const v=$('#pName').value.trim();if(v){p.name=v;save();header();drawPanel()}});
 on('#nAdd','onclick',()=>{const v=$('#nName').value.trim();if(!v)return $('#nName').focus();const n=newProfile(v);DB.profiles.push(n);DB.active=n.id;save();header();drawPanel()});
 on('#pReset','onclick',async()=>{if(await ask(`¿Reiniciar todo el progreso de ${p.name}?`)){Object.assign(p,{lv:{voc:1,inf:1,fra:1,con:1,pra:1,com:1,son:1},st:{},stars:0,stk:[],log:[],strk:{},bg:'cielo'});if(p.ch==='kiri')p.ch='lumi';save();drawPanel()}});
 on('#pDel','onclick',async()=>{if(await ask(`¿Borrar a ${p.name} y todo su progreso?`)){DB.profiles=DB.profiles.filter(x=>x!==p);if(!DB.profiles.length)DB.profiles.push(newProfile('Alumno 1'));DB.active=DB.profiles[0].id;save();header();drawPanel()}});
 panel.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{const [a,l]=b.dataset.lv.split(':');p.lv[a]=+l;strk(p,a).ok=0;save();drawPanel()});
 const chk=(id,k)=>on(id,'onchange',e=>{p.set[k]=e.target.checked;save();header();if(k==='music')music();drawPanel()});
 chk('#sAdapt','adapt');chk('#sMod','modelo');chk('#sAuto','auto');chk('#sSfx','sfx');chk('#sMus','music');chk('#sCalm','calm');
 {const r=$('#sRate'),q=$('#sPause');if(r){r.oninput=()=>{p.set.rate=+r.value;$('#vRate').textContent=Math.round(p.set.rate*100)+' %'};r.onchange=()=>save()}
  if(q){q.oninput=()=>{p.set.pause=+q.value;$('#vPause').textContent=(p.set.pause/1000).toLocaleString('es',{maximumFractionDigits:2})+' s'};q.onchange=()=>save()}}
 panel.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{p.set.n=+b.dataset.n;save();drawPanel()});
 panel.querySelectorAll('[data-sm]').forEach(b=>b.onclick=()=>{p.set.scanMs=+b.dataset.sm;save();drawPanel()});
 panel.querySelectorAll('[data-dw]').forEach(b=>b.onclick=()=>{p.set.dwellMs=+b.dataset.dw;save();drawPanel()});
 panel.querySelectorAll('[data-guia]').forEach(b=>b.onclick=()=>{p.set.guia=b.dataset.guia;save();drawPanel()});
 panel.querySelectorAll('[data-fondo]').forEach(b=>b.onclick=()=>{p.set.fondo=b.dataset.fondo;save();header();drawPanel()});
 {const h=$('#sHc');if(h)h.onchange=()=>{p.set.hc=h.checked;save();header();drawPanel()}}
 panel.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{p.set.lang=b.dataset.lang;save();drawPanel()});
 panel.querySelectorAll('[data-acc]').forEach(b=>b.onclick=()=>{p.set.acc=b.dataset.acc;p.set.scan=b.dataset.acc==='barrido';save();drawPanel()});
 on('#tVoz','onclick',()=>speak(RAW+({es:'Hola. Así suena la voz de las instrucciones.',en:'Hello. This is how the instructions sound.',ca:'Hola. Així sona la veu de les instruccions.',eu:'Kaixo. Horrela entzuten da jarraibideen ahotsa.'})[lang()]));
 on('#sImg','onchange',e=>{p.set.img=e.target.checked?'foto':'dibujo';save();drawPanel()});
 on('#fArea','onchange',e=>{fArea=e.target.value;fAct=ACTS[fArea][0].id;drawPanel()});
 on('#fAct','onchange',e=>{fAct=e.target.value;drawPanel()});
 panel.querySelectorAll('[data-fk]').forEach(b=>b.onclick=()=>{fKey=b.dataset.fk;const fi=$('#fFile');fi.value='';fi.click()});
 panel.querySelectorAll('[data-fd]').forEach(b=>b.onclick=async()=>{await setPhoto(b.dataset.fd,null);drawPanel()});
 on('#mAdd','onclick',()=>{const w=$('#mW').value.trim();if(!w){$('#mMsg').textContent='Escribe primero la palabra.';return $('#mW').focus()}const fi=$('#mFile');fi.value='';fi.click()});
 panel.querySelectorAll('[data-md]').forEach(b=>b.onclick=async()=>{const x=p.mundo.find(y=>y.id===b.dataset.md);if(!x)return;await setPhoto(mKey(x),null);p.mundo=p.mundo.filter(y=>y!==x);save();drawPanel()});
 on('#mFile','onchange',e=>{const f=e.target.files[0],w=$('#mW').value.trim(),c=$('#mC').value;if(!f||!w)return;const img=new Image(),u=URL.createObjectURL(f);
  img.onload=async()=>{const s=Math.min(1,480/Math.max(img.width,img.height)),cv=document.createElement('canvas');cv.width=Math.round(img.width*s);cv.height=Math.round(img.height*s);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);URL.revokeObjectURL(u);
   const x={id:Date.now().toString(36)+(Math.random()*1e4|0),w,c};if(!await setPhoto(mKey(x),cv.toDataURL('image/jpeg',.8))){$('#mMsg').textContent='No queda espacio en este navegador para más fotos.';return}
   p.mundo.push(x);save();drawPanel()};img.src=u});
 on('#fFile','onchange',e=>{const f=e.target.files[0];if(!f||!fKey)return;const k=fKey,img=new Image(),u=URL.createObjectURL(f);
  img.onload=async()=>{const s=Math.min(1,480/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);
   if(!await setPhoto(k,c.toDataURL('image/jpeg',.8))){$('#fMsg').textContent='No queda espacio en este navegador para más fotos.';return}drawPanel()};
  img.onerror=()=>{$('#fMsg').textContent='No se ha podido leer esa imagen.'};img.src=u});
 on('#cCopy','onclick',async()=>{try{await navigator.clipboard.writeText(JSON.stringify(DB));copyMsg='Copiado.'}catch(e){$('#cTxt').select();copyMsg='Texto seleccionado: cópialo con Ctrl+C.'}$('#cMsg').textContent=copyMsg});
 on('#cImp','onclick',async()=>{let d;try{d=JSON.parse($('#cTxt').value)}catch(e){return $('#cMsg').textContent='El texto no es válido.'}
  if(!d||!Array.isArray(d.profiles)||!d.profiles.length)return $('#cMsg').textContent='El texto no contiene alumnos.';
  if(await ask('¿Sustituir todos los datos actuales por los del texto?')){DB=d;if(!prof())DB.active=DB.profiles[0].id;save();copyMsg='Datos restaurados.';header();drawPanel()}})}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden&&$('#modal').hidden)closePanel()});
loadPhotos().then(render,render);
/* App instalable (PWA): solo fuera del visor de Claude, p. ej. en GitHub Pages */
if('serviceWorker' in navigator&&window.top===window&&/^https?:$/.test(location.protocol)&&!/claude\.ai|claudeusercontent/.test(location.hostname)){
 const add=(tag,at)=>{const e=document.createElement(tag);Object.assign(e,at);document.head.appendChild(e)};
 add('link',{rel:'manifest',href:'manifest.webmanifest'});add('link',{rel:'apple-touch-icon',href:'icons/apple-180.png'});
 add('meta',{name:'theme-color',content:'#1C7ED6'});add('meta',{name:'apple-mobile-web-app-capable',content:'yes'});add('meta',{name:'mobile-web-app-capable',content:'yes'});add('meta',{name:'apple-mobile-web-app-title',content:'Palabras'});
 const had=!!navigator.serviceWorker.controller;let rl=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!rl&&view!=='play'){rl=true;location.reload()}});
 window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>r.update()).catch(()=>{}))}
}
