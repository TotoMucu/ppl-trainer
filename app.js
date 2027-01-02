{
/* ---------- Programm ---------- */
const EX={
 bp:{n:'Bankdrücken',eq:'Langhantel, Flachbank',inc:2.5,rest:150,tip:'Schulterblätter zusammen und nach unten, Stange zur unteren Brust, Füsse fest am Boden.'},
 idb:{n:'Schrägbankdrücken',eq:'Kurzhanteln, Bank 30°',inc:2,rest:120,tip:'Gewicht pro Hand. Ellbogen ca. 45° vom Körper, unten kurz dehnen.'},
 ohp:{n:'Schulterdrücken',eq:'Maschine',inc:5,rest:120,tip:'Sitz so einstellen, dass die Griffe auf Kinnhöhe starten. Rücken an der Lehne.'},
 lr:{n:'Seitheben',eq:'Kabelzug, einarmig',inc:1.25,rest:90,tip:'Leicht nach vorne geneigt, Ellbogen führt, nur bis Schulterhöhe.'},
 fly:{n:'Butterfly',eq:'Maschine',inc:5,rest:90,tip:'Arme leicht gebeugt, vorne 1 Sekunde zusammendrücken.'},
 tp:{n:'Trizepsdrücken',eq:'Kabelzug, Seil',inc:2.5,rest:90,tip:'Ellbogen bleiben am Körper, unten das Seil auseinanderziehen.'},
 lat:{n:'Latziehen',eq:'Kabelzug, breiter Griff',inc:5,rest:120,tip:'Brust raus, Stange zur oberen Brust, Ellbogen nach unten ziehen.'},
 row:{n:'Langhantelrudern',eq:'Langhantel',inc:2.5,rest:150,tip:'Oberkörper ca. 45° vorgebeugt, Rücken gerade, Stange zum Bauchnabel.'},
 crow:{n:'Rudern sitzend',eq:'Kabelzug, enger Griff',inc:5,rest:120,tip:'Aufrecht sitzen, Griff zum Bauch, Schulterblätter zusammen.'},
 fp:{n:'Face Pulls',eq:'Kabelzug, Seil',inc:2.5,rest:90,tip:'Seil auf Augenhöhe zum Gesicht ziehen, Hände enden neben den Ohren.'},
 cu:{n:'SZ-Curls',eq:'SZ-Stange',inc:2.5,rest:90,tip:'Ellbogen fix an der Seite, ohne Schwung, langsam ablassen.'},
 hc:{n:'Hammercurls',eq:'Kurzhanteln',inc:2,rest:90,tip:'Gewicht pro Hand. Daumen zeigt nach oben, abwechselnd oder gleichzeitig.'},
 sq:{n:'Kniebeuge',eq:'Langhantel, Rack',inc:5,rest:180,tip:'Stange auf dem oberen Rücken, bis mindestens parallel, Knie folgen den Zehen.'},
 rdl:{n:'Rumänisches Kreuzheben',eq:'Langhantel',inc:5,rest:150,tip:'Knie leicht gebeugt, Hüfte nach hinten schieben, Stange nah am Bein.'},
 lp:{n:'Beinpresse',eq:'Maschine',inc:10,rest:120,tip:'Füsse schulterbreit mittig, unten nicht den Po abheben, oben Knie nicht durchstrecken.'},
 lc:{n:'Beinbeuger liegend',eq:'Maschine',inc:5,rest:90,tip:'Hüfte bleibt auf dem Polster, oben kurz halten.'},
 le:{n:'Beinstrecker',eq:'Maschine',inc:5,rest:90,tip:'Oben 1 Sekunde halten, langsam ablassen.'},
 cr:{n:'Wadenheben stehend',eq:'Maschine',inc:5,rest:90,tip:'Unten voll dehnen, oben 1 Sekunde auf den Zehenspitzen halten.'}
};
const DAYS=[
 {id:'push',n:'Push',m:'Brust · Schultern · Trizeps',ex:['bp','idb','ohp','lr','fly','tp']},
 {id:'pull',n:'Pull',m:'Rücken · hintere Schulter · Bizeps',ex:['lat','row','crow','fp','cu','hc']},
 {id:'legs',n:'Beine',m:'Oberschenkel · Po · Waden',ex:['sq','rdl','lp','lc','le','cr']}
];
const SETS=3,MIN=6,MAX=10,FAILS=3;
const INCS=[0,1,1.25,2,2.5,5,7.5,10];

/* ---------- Helfer ---------- */
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kg=w=>w==null||w===''?'–':(Math.round(w*100)/100).toLocaleString('de-CH',{maximumFractionDigits:2});
const pad=n=>String(n).padStart(2,'0');
const dstr=t=>{const d=new Date(t);return d.toLocaleDateString('de-CH',{weekday:'short',day:'numeric',month:'short'})};
const dayKey=t=>{const d=new Date(t);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const monday=t=>{const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const XE=id=>EX[id]||S.cx?.[id]||{n:id,eq:'',inc:2.5,rest:90,tip:''};
const P=()=>S.progs.find(p=>p.id===S.pa)||S.progs[0];
const DY=()=>P().days;
const dayOf=s=>{for(const p of S.progs){const d=p.days.find(x=>x.id===s.d);if(d&&(!s.p||s.p===p.id))return d}for(const p of S.progs){const d=p.days.find(x=>x.id===s.d);if(d)return d}return null};
const PC=id=>{const p=P();p.cfg=p.cfg||{};return p.cfg[id]=p.cfg[id]||{}};
const PG=(id,k)=>P().cfg?.[id]?.[k];
const NS=id=>PG(id,'sets')||SETS;
const NOTE=id=>PG(id,'note')||'';
const RLO=id=>PG(id,'rlo')||S.ex[id]?.t||8;
const RHI=id=>Math.max(RLO(id),PG(id,'rhi')||RLO(id));
const TG=id=>MAN(id)?(RHI(id)>RLO(id)?RLO(id)+'–'+RHI(id):String(RLO(id))):String(S.ex[id].t);
const TGS=id=>MAN(id)&&RHI(id)>RLO(id)?RLO(id)+' bis '+RHI(id):(MAN(id)?RLO(id):S.ex[id].t);
const LO=id=>MAN(id)?RLO(id):S.ex[id].t;
const PD=()=>{const n=DY().length;if(pday==null||pday>=n)pday=Math.min(P().next||0,Math.max(0,n-1));return pday};
const MAN=id=>S.ex[id]?.mode==='man';
const ALL=()=>[...Object.keys(EX),...Object.keys(S.cx||{})];
const N=id=>S.ex[id]?.nm||XE(id).n||id;
const D=id=>S.ex[id]?.dsX?'':(S.ex[id]?.ds||XE(id).eq||'');
const T=id=>S.ex[id]?.tpX?'':(S.ex[id]?.tp||XE(id).tip||'');
const R=id=>PG(id,'rest')||XE(id).rest||90;
const mmss=v=>Math.floor(v/60)+':'+pad(v%60);
const RESTS=[30,45,60,75,90,105,120,150,180,210,240,300];
const e1rm=(w,r)=>w*(1+r/30);
const SCORE=(w,r)=>w>0?e1rm(w,r):r/1000;
function bestOf(id,excl){let b=null;for(const h of H){if(h.k==='c'||h.id===excl)continue;for(const x of h.it){if(x.id!==id||!x.r||!x.r.length)continue;for(const r of x.r){const sc=SCORE(x.w,r);if(!b||sc>b.s)b={s:sc,w:x.w,r,t:h.t}}}}return b}
const BKDAYS=14;
function bkDue(){const hs=HS();if(!hs.length)return 0;const ref=S.lb||hs[0].t;if(S.bs&&Date.now()<S.bs)return 0;const d=Math.floor((Date.now()-ref)/864e5);return d>=BKDAYS?d:0}
function bkDone(){S.lb=Date.now();S.bs=0;save()}
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

function fresh(){const ex={};for(const k in EX)ex[k]={w:null,t:MIN,f:0,inc:EX[k].inc};return{v:1,u:0,ex,next:0,act:null,snd:true,vo:true,wk:true,cx:{},progs:[{id:'p1',n:'Push / Pull / Beine',next:0,cfg:{},days:JSON.parse(JSON.stringify(DAYS))}],pa:'p1',cfgv:1}}
function fix(s){const f=fresh();if(!s||typeof s!=='object')return f;s.ex=s.ex||{};for(const k in EX)if(!s.ex[k])s.ex[k]=f.ex[k];s.cx=s.cx&&typeof s.cx==='object'?s.cx:{};for(const k in s.cx)if(!s.ex[k])s.ex[k]={w:null,t:MIN,f:0,inc:s.cx[k].inc||2.5};if(!Array.isArray(s.progs)||!s.progs.length){s.progs=[{id:'p1',n:'Push / Pull / Beine',next:s.next||0,days:Array.isArray(s.days)&&s.days.length?s.days:f.progs[0].days}];s.pa='p1'}delete s.days;
 s.progs.forEach(p=>{if(!Array.isArray(p.days))p.days=[];p.days.forEach(d=>{d.ex=(d.ex||[]).filter(id=>s.ex[id])});if(!(p.next<p.days.length))p.next=0});if(!s.progs.some(p=>p.id===s.pa))s.pa=s.progs[0].id;
 if(!s.cfgv){s.progs.forEach(p=>{p.cfg=p.cfg||{};p.days.forEach(d=>d.ex.forEach(id=>{const e=s.ex[id]||{},c=p.cfg[id]=p.cfg[id]||{};for(const k of ['sets','rest','note'])if(e[k]!=null&&e[k]!==''&&c[k]==null)c[k]=e[k]}))});for(const k in s.ex){delete s.ex[k].sets;delete s.ex[k].rest;delete s.ex[k].note}s.cfgv=1}if(s.next==null)s.next=0;if(s.snd==null)s.snd=true;if(s.wk==null)s.wk=true;if(s.vo==null)s.vo=true;return s}

/* ---------- Eingelesene Daten prüfen (Schutz vor manipulierten Backups) ---------- */
const isO=v=>v&&typeof v==='object'&&!Array.isArray(v);
const sN=(v,lo,hi,d)=>{const n=typeof v==='number'?v:typeof v==='string'&&/^-?\d+([.,]\d+)?$/.test(v.trim())?parseFloat(v.replace(',','.')):NaN;return Number.isFinite(n)?Math.min(hi,Math.max(lo,n)):d};
const sI=(v,lo,hi,d)=>{const n=sN(v,lo,hi,NaN);return Number.isFinite(n)?Math.round(n):d};
const sS=(v,max)=>typeof v==='string'?v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,'').slice(0,max):'';
const sID=v=>typeof v==='string'&&/^[A-Za-z0-9_-]{1,40}$/.test(v)?v:null;
const sB=v=>v===true;
const sTG=v=>typeof v==='number'?sI(v,0,99,6):typeof v==='string'&&/^[0-9–\/ -]{1,60}$/.test(v)?v:'';
const sRes=v=>['up','weight','hold','deload','skip','man'].includes(v)?v:'skip';
const sMap=(o,fn)=>{const r={};if(isO(o))for(const k of Object.keys(o)){const id=sID(k);if(id&&k!=='__proto__'&&k!=='constructor'&&k!=='prototype'){const v=fn(o[k]);if(v)r[id]=v}}return r};
function cleanS(s){if(!isO(s))return null;
 const ex=sMap(s.ex,e=>{if(!isO(e))return null;const o={w:e.w==null||e.w===''?null:sN(e.w,0,2000,null),t:sI(e.t,1,50,6),f:sI(e.f,0,20,0),inc:sN(e.inc,0,100,2.5)};
  if(e.mode==='man')o.mode='man';for(const k of ['nm','ds'])if(e[k])o[k]=sS(e[k],60);if(e.tp)o.tp=sS(e.tp,500);if(sB(e.dsX))o.dsX=true;if(sB(e.tpX))o.tpX=true;
  if(Array.isArray(e.lr))o.lr=e.lr.slice(0,10).map(r=>sI(r,0,99,0));return o});
 const cx=sMap(s.cx,c=>isO(c)?{n:sS(c.n,40)||'Übung',eq:sS(c.eq,60),inc:sN(c.inc,0,100,2.5),rest:sI(c.rest,10,900,90),tip:sS(c.tip,500)}:null);
 const progs=(Array.isArray(s.progs)?s.progs:[]).slice(0,30).map(p=>{if(!isO(p)||!sID(p.id))return null;
  const cfg=sMap(p.cfg,c=>{if(!isO(c))return null;const o={};if(c.sets!=null)o.sets=sI(c.sets,1,10,3);if(c.rest!=null)o.rest=sI(c.rest,10,900,90);if(c.note!=null)o.note=sS(c.note,200);if(c.rlo!=null)o.rlo=sI(c.rlo,1,50,8);if(c.rhi!=null)o.rhi=sI(c.rhi,1,50,12);return o});
  const days=(Array.isArray(p.days)?p.days:[]).slice(0,14).map(d=>isO(d)&&sID(d.id)?{id:d.id,n:sS(d.n,24)||'Tag',m:sS(d.m,60),ex:(Array.isArray(d.ex)?d.ex:[]).map(sID).filter(Boolean).slice(0,40)}:null).filter(Boolean);
  return{id:p.id,n:sS(p.n,40)||'Programm',next:sI(p.next,0,13,0),cfg,days}}).filter(Boolean);
 const o={v:1,u:sN(s.u,0,1e13,0),ex,cx,progs,pa:sID(s.pa)||'p1',next:sI(s.next,0,13,0),snd:s.snd!==false,vo:s.vo!==false,wk:s.wk!==false,cfgv:sI(s.cfgv,0,99,1),act:null};
 if(s.vc)o.vc=sS(s.vc,300);if(s.lb)o.lb=sN(s.lb,0,1e13,0);if(s.bs)o.bs=sN(s.bs,0,1e13,0);if(sID(s.lsp))o.lsp=s.lsp;
 for(const k in o.ex)if(!EX[k]&&!o.cx[k])delete o.ex[k];
 for(const p of o.progs)for(const d of p.days)d.ex=d.ex.filter(id=>EX[id]||o.cx[id]);
 const a=s.act;if(isO(a)&&Array.isArray(a.it))o.act={d:sI(a.d,0,13,0),st:sN(a.st,0,1e13,Date.now()),re:sN(a.re,0,1e13,0),cur:sI(a.cur,0,99,0),open:(Array.isArray(a.open)?a.open:[]).map(x=>sI(x,0,99,0)),
  it:a.it.slice(0,40).map(it=>isO(it)&&sID(it.id)&&(EX[it.id]||o.cx[it.id])?{id:it.id,w:it.w===''||it.w==null?'':sN(it.w,0,2000,''),pr:it.pr?1:0,s:(Array.isArray(it.s)?it.s:[]).slice(0,10).map(x=>({r:sI(x&&x.r,0,99,0),ok:x&&x.ok?1:0}))}:null).filter(Boolean)};
 return o}
function cleanH(h){if(!Array.isArray(h))return[];return h.slice(0,5000).map(x=>{if(!isO(x)||!sID(x.id))return null;const t=sN(x.t,0,1e13,0);if(!t)return null;
 if(x.k==='c')return{id:x.id,k:'c',sp:sID(x.sp)||'oth',t,st:sN(x.st,0,1e13,t),dur:sI(x.dur,1,1440,1),km:sN(x.km,0,1000,0),hr:sI(x.hr,0,260,0),vol:0,it:[]};
 return{id:x.id,p:sID(x.p),pn:sS(x.pn,40),d:sID(x.d)||'?',t,st:sN(x.st,0,1e13,t),dur:sI(x.dur,0,1440,0),vol:sN(x.vol,0,1e8,0),
  it:(Array.isArray(x.it)?x.it:[]).slice(0,40).map(i=>{if(!isO(i)||!sID(i.id))return null;const o={id:i.id,w:i.w==null?null:sN(i.w,0,2000,null),r:(Array.isArray(i.r)?i.r:[]).slice(0,10).map(r=>sI(r,0,99,0)),res:sRes(i.res),t:sTG(i.t),nt:sTG(i.nt),nw:sN(i.nw,0,2000,0),f:sI(i.f,0,20,0)};
   if(i.pr){o.pr=1;o.pw=sN(i.pw,0,2000,0);o.prr=sI(i.prr,0,99,0);o.pow=sN(i.pow,0,2000,0);o.por=sI(i.por,0,99,0)}return o}).filter(Boolean)}}).filter(Boolean)}
let S=fix(cleanS(ls.get('ppl1.s')));if(ls.get('ppl1.s'))ls.set('ppl1.s',S);
let H=cleanH(ls.get('ppl1.h')||[]);
let view=location.hash.slice(1)||'today';
if(!['today','plan','stats','more'].includes(view))view='today';
let pick=null,summary=null,statEx='bp',popen=null,pday=null;

/* ---------- Speichern & Sync ---------- */
const syncState='auf diesem iPhone';
function save(){S.u=Date.now();ls.set('ppl1.s',S)}
function saveH(){ls.set('ppl1.h',H)}
function pushSession(){}
let persisted=false;try{navigator.storage?.persist?.().then(v=>persisted=v).catch(()=>{})}catch(e){}

/* ---------- Ton & Timer ---------- */
let ac=null;
function unlock(){try{if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(A)ac=new A()}if(ac&&ac.state==='suspended')ac.resume()}catch(e){}}
function beep(){if(!S.snd||!ac)return;try{[0,.25,.5].forEach((d,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=i==2?1320:880;o.connect(g);g.connect(ac.destination);const t=ac.currentTime+d;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.5,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.2);o.start(t);o.stop(t+.22)})}catch(e){}try{navigator.vibrate&&navigator.vibrate([300,120,300])}catch(e){}}
/* ---------- Trainerstimme ---------- */
const SY=window.speechSynthesis;let vlist=[],vall=[],vOK=false;
const MALE=/markus|yannick|martin|viktor|helmut|hans|stefan|conrad|killian|daniel|male|mann/i;
function loadV(){const n=vall.length;try{vall=SY?Array.from(SY.getVoices()):[]}catch(e){vall=[]}vlist=vall.filter(v=>/^de/i.test(v.lang||'')).sort((a,b)=>(MALE.test(b.name)-MALE.test(a.name))||a.name.localeCompare(b.name));return vall.length!==n}
if(SY){loadV();try{SY.addEventListener('voiceschanged',()=>{if(loadV()&&view==='more')render()})}catch(e){}try{SY.onvoiceschanged=()=>{if(loadV()&&view==='more')render()}}catch(e){}
 let tries=0;const vp=setInterval(()=>{if(loadV()&&view==='more')render();if(++tries>30)clearInterval(vp)},500)}
const voiceByURI=u=>vall.find(v=>v.voiceURI===u);
function voice(){return voiceByURI(S.vc)||vlist.find(v=>/anna/i.test(v.name))||vlist.find(v=>MALE.test(v.name))||vlist.find(v=>/de-CH|de-DE/i.test(v.lang))||vlist[0]||null}
const keep=[];
function say(txt,cut){if(!SY||!S.vo)return false;
 const go=()=>{try{try{SY.resume()}catch(e){}const u=new SpeechSynthesisUtterance(txt);const v=voice();if(v){u.voice=v;u.lang=v.lang}else u.lang='de-DE';const male=v&&MALE.test(v.name);u.pitch=male?.9:.6;u.rate=1.05;u.volume=1;keep.push(u);if(keep.length>12)keep.shift();SY.speak(u)}catch(e){}};
 try{if(cut&&(SY.speaking||SY.pending)){SY.cancel();setTimeout(go,80)}else go();return true}catch(e){return false}}
function unlockV(){if(vOK||!SY||!S.vo)return;vOK=true;try{const u=new SpeechSynthesisUtterance('Los');u.volume=0.01;u.rate=2;keep.push(u);SY.speak(u)}catch(e){}}
function toEx(el){if(!el)return;const top=Math.max(0,el.getBoundingClientRect().top+scrollY-(($('sat')?.offsetHeight||0)+16));scrollTo({top,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
const PICK=a=>a[Math.floor(Math.random()*a.length)];
const GO=['Los! Gib alles!','Und los! Sauber und kontrolliert!','Jetzt! Zeig, was du drauf hast!','Auf geht\'s! Jede Wiederholung zählt!','Los! Heute wirst du stärker!','Volle Spannung! Los!','Komm schon, los geht\'s!'];
const PRE=['Noch zehn Sekunden. Mach dich bereit.','Zehn Sekunden. Atme tief durch.','Zehn Sekunden. Konzentration!','Gleich geht\'s weiter. Fokus!'];
const PRAISE=['Sauber!','Stark!','Gut gemacht!','Sehr gut!','Weiter so!','Klasse Satz!'];
const restTxt=r=>{const m=Math.floor(r/60),x=r%60,M=m===1?'Eine Minute':m+' Minuten';if(r<60)return r+' Sekunden';if(!x)return M;if(x===30)return (['','Anderthalb','Zweieinhalb','Dreieinhalb','Viereinhalb'][m]||m+'einhalb')+' Minuten';return M+' '+x+' Sekunden'};
const NUM=['','Eins','Zwei','Drei','Vier','Fünf'];
function nextSet(a){for(let i=0;i<a.it.length;i++){const k=(a.cur||0)+i;const it=a.it[k%a.it.length];const j=it.s.findIndex(x=>!x.ok);if(j>-1)return{i:k%a.it.length,j,id:it.id,r:it.s[j].r}}return null}
let said={},saidRe=0;
function tick(){
 const a=S.act,el=$('timer');
 if(!a||!a.re){el.className='timer';return}
 if(saidRe!==a.re){said={};saidRe=a.re}
 const ms=a.re-Date.now(),left=Math.ceil(ms/1000);
 if(ms<=0){
  if(!said.go){said.go=1;if(!say(PICK(GO),false))beep()}
  a.re=0;save();el.className='timer';
  const n=nextSet(a);if(n){const c=$('ex'+n.i);if(c){toEx(c);c.classList.add('flash');setTimeout(()=>c.classList.remove('flash'),1600)}}
  return}
 el.className='timer on'+(left<=5?' end':'');
 $('tt').textContent=Math.floor(left/60)+':'+pad(left%60);
 if(left<=10&&left>6&&!said.pre){said.pre=1;const n=nextSet(a);say(n?'Zehn Sekunden. Nächster Satz: '+N(n.id)+', '+TGS(n.id)+' Wiederholungen.':PICK(PRE),false)}
 if(left<=5&&left>=1&&!said[left]){said[left]=1;say(NUM[left],false)}
}
setInterval(tick,200);
/* ---------- Bildschirm wach halten ---------- */
let wl=null,wakeMode='noch nicht aktiv';
function setWM(t){wakeMode=t;const e=$('wkinfo');if(e)e.textContent='Status: '+t}
function wakeVideo(){setWM(navigator.wakeLock?'vom iPhone blockiert, bitte Automatische Sperre nutzen':'braucht iOS 16.4 oder neuer')}
function keepAwake(){if(!S.wk||document.hidden)return;
 if(navigator.wakeLock){if(wl)return;navigator.wakeLock.request('screen').then(l=>{wl=l;setWM('aktiv');l.addEventListener('release',()=>{wl=null})}).catch(()=>wakeVideo())}else wakeVideo()}
function sleepOK(){try{wl&&wl.release()}catch(e){}wl=null;setWM('aus')}
function wake(){keepAwake()}

/* ---------- Progression ---------- */
function progress(id,w,reps){
 const e=S.ex[id],before={w:e.w,t:e.t};
 if(MAN(id)){e.w=w;e.f=0;e.lr=reps.slice();return{res:'man',t:TG(id),nt:reps.join('/'),nw:e.w,f:0}}
 if(e.w!==w){e.w=w;e.f=0}
 const hit=reps.length===NS(id)&&reps.every(r=>r>=e.t);
 let res;
 const mn=Math.min(...reps);
 if(hit){e.f=0;if(mn<MAX){e.t=Math.max(e.t+1,Math.min(MAX,mn+1));res='up'}else{e.w=Math.round((w+e.inc)*100)/100;e.t=MIN;res='weight'}}
 else{e.f++;if(e.f>=FAILS){e.w=e.inc>0?Math.max(e.inc,Math.round(w*.9/e.inc)*e.inc):w*.9;e.w=Math.round(e.w*100)/100;e.t=MIN;e.f=0;res='deload'}else res='hold'}
 return{res,t:before.t,nt:e.t,nw:e.w,f:e.f};
}
const resTxt=x=>x.res==='up'&&typeof x.nt==='number'&&typeof x.t==='number'&&x.nt-x.t>1?'+'+(x.nt-x.t)+' Wdh.':RES[x.res];
const RES={up:'+1 Wdh.',weight:'Gewicht ↑',hold:'Wiederholen',deload:'Deload −10%',skip:'Ausgelassen',man:'Manuell'};

/* ---------- Training ---------- */
function start(d){unlock();const day=DY()[d];if(!day||!day.ex.length){toast('Dieser Tag hat noch keine Übungen');return}S.act={d,st:Date.now(),re:0,it:day.ex.map(id=>({id,w:S.ex[id].w??'',s:Array.from({length:NS(id)},(_,j)=>({r:MAN(id)&&S.ex[id].lr&&S.ex[id].lr.length?(S.ex[id].lr[j]??S.ex[id].lr[S.ex[id].lr.length-1]):LO(id),ok:0}))}))};pick=null;save();wake(true);render();scrollTo(0,0)}
const HS=()=>H.filter(x=>x.k!=='c');
const SPORTS=[['run','Laufen'],['bike','Velo'],['tread','Laufband'],['ell','Crosstrainer'],['row','Rudergerät'],['swim','Schwimmen'],['hike','Wandern'],['spin','Spinning'],['stair','Treppensteigen'],['oth','Andere']];
const SPN=k=>(SPORTS.find(x=>x[0]===k)||[,'Ausdauer'])[1];
const CCOL='#2dd4bf';
const pace=(min,km)=>{if(!(km>0)||!(min>0))return '';const p=min/km,m=Math.floor(p),sec=Math.round((p-m)*60);return (sec===60?m+1+':00':m+':'+pad(sec))+' min/km'};
const cTxt=x=>[SPN(x.sp),x.dur+' min',x.km>0?kg(x.km)+' km':'',pace(x.dur,x.km),x.hr?'Ø '+x.hr+' bpm':''].filter(Boolean).join(' · ');
function cardioModal(x){const ed=!!x;x=x||{sp:S.lsp||'run',t:Date.now(),dur:'',km:'',hr:''};const d=new Date(x.t);const iso=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
 modal(`<h3>${ed?'Ausdauer bearbeiten':'Ausdauer eintragen'}</h3>
 <div class="pf" style="margin-top:12px"><label for="csp">Sportart</label><select id="csp" class="big">${SPORTS.map(([k,n])=>`<option value="${k}"${k===x.sp?' selected':''}>${n}</option>`).join('')}</select></div>
 <div class="pex" style="border:0;padding:10px 0 0"><div class="pf"><label for="cdt">Datum</label><input id="cdt" type="date" value="${iso}" max="${new Date().toISOString().slice(0,10)}"></div>
 <div class="pf"><label for="cdu">Dauer (min)</label><input id="cdu" inputmode="numeric" value="${x.dur||''}" placeholder="z.B. 45"></div>
 <div class="pf"><label for="ckm">Distanz (km)</label><input id="ckm" inputmode="decimal" value="${x.km?kg(x.km):''}" placeholder="optional"></div>
 <div class="pf"><label for="chr">Ø Puls (bpm)</label><input id="chr" inputmode="numeric" value="${x.hr||''}" placeholder="optional"></div></div>
 <p class="small mute" id="cpace" style="min-height:20px;margin:8px 0 4px"></p>
 <div class="row"><button class="btn ghost sp" id="mno">Abbrechen</button><button class="btn pri sp" id="myes">Speichern</button></div>
 ${ed?'<button class="btn ghost full" style="margin-top:10px" id="cdel">Eintrag löschen</button>':''}`);
 const num=id=>parseFloat(($(id).value||'').replace(',','.'));
 const up=()=>{const pc=pace(num('cdu'),num('ckm'));$('cpace').textContent=pc?'Tempo: '+pc:''};['cdu','ckm'].forEach(i=>$(i).addEventListener('input',up));up();
 $('mno').onclick=closeModal;
 $('myes').onclick=()=>{const dur=Math.round(num('cdu'));if(!(dur>0)){toast('Bitte die Dauer in Minuten eintragen');$('cdu').focus();return}
  const [y,m,dd]=($('cdt').value||iso).split('-').map(Number);const base=new Date(y,m-1,dd);const now=new Date();
  const t=dayKey(base.getTime())===dayKey(now.getTime())?now.getTime():(ed&&dayKey(x.t)===dayKey(base.getTime())?x.t:base.getTime()+18*36e5);
  const km=num('ckm'),hr=Math.round(num('chr'));
  const e={id:ed?x.id:uid(),k:'c',sp:$('csp').value,t,st:t,dur,km:km>0?Math.round(km*100)/100:0,hr:hr>0?hr:0,vol:0,it:[]};
  if(ed){const i=H.findIndex(z=>z.id===x.id);if(i>-1)H[i]=e}else H.push(e);H.sort((a,b)=>a.t-b.t);S.lsp=e.sp;saveH();save();closeModal();render();toast(ed?'Eintrag gespeichert':SPN(e.sp)+' eingetragen')};
 const dl=$('cdel');if(dl)dl.onclick=()=>{H=H.filter(z=>z.id!==x.id);saveH();closeModal();render();toast('Eintrag gelöscht')}}
function lastOf(id){for(let i=H.length-1;i>=0;i--){const x=H[i].it.find(y=>y.id===id&&y.r&&y.r.length);if(x)return{...x,t0:H[i].t}}return null}
function finish(){
 const a=S.act;const out=[];let vol=0;
 for(const it of a.it){
  const w=parseFloat(String(it.w).replace(',','.'));const done=it.s.filter(s=>s.ok).map(s=>s.r);
  if(!done.length||!(w>=0)){out.push({id:it.id,w:isNaN(w)?null:w,r:[],res:'skip'});continue}
  vol+=done.reduce((p,r)=>p+r*w,0);
  const pb=bestOf(it.id),mx=Math.max(...done.map(r=>SCORE(w,r))),br=done.reduce((p,r)=>SCORE(w,r)>SCORE(w,p)?r:p,done[0]);
  out.push({id:it.id,w,r:done,...progress(it.id,w,done),...(pb&&mx>pb.s+1e-9?{pr:1,pw:w,prr:br,pow:pb.w,por:pb.r}:{})});
 }
 const sess={id:uid(),p:P().id,pn:P().n,d:(DY()[a.d]||{id:'?'}).id,t:Date.now(),st:a.st,dur:Math.round((Date.now()-a.st)/60000),vol:Math.round(vol),it:out};
 H.push(sess);saveH();pushSession(sess);
 P().next=(a.d+1)%DY().length;S.act=null;save();wake(false);summary=sess;render();scrollTo(0,0);
}
function cancel(){S.act=null;save();wake(false);closeModal();render()}

/* ---------- Render ---------- */
const plate=`<svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="kA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b3e47"/><stop offset="1" stop-color="#121317"/></linearGradient></defs>
<ellipse cx="108" cy="184" rx="62" ry="9" fill="#0000002e"/>
<path d="M64 86C56 30 144 30 136 86" fill="none" stroke="#24262d" stroke-width="20" stroke-linecap="round"/>
<path d="M68 70C68 40 132 40 132 70" fill="none" stroke="#ffffff30" stroke-width="4" stroke-linecap="round"/>
<circle cx="100" cy="124" r="58" fill="url(#kA)"/>
<path d="M100 182a58 58 0 0 0 52-84a58 58 0 0 1-52 84z" fill="#00000040"/>
<path d="M56 108a48 48 0 0 1 30-34" fill="none" stroke="#ffffff40" stroke-width="5" stroke-linecap="round"/>
<rect x="66" y="170" width="68" height="10" rx="5" fill="#121317"/>
<path d="M78 146l22-20 22 20" fill="none" stroke="#ff5236" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M78 124l22-20 22 20" fill="none" stroke="#ff8a70" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;
const pips=t=>`<span class="pips" aria-label="Stufe ${t} von 10">${[6,7,8,9,10].map(n=>`<i class="${n<=t?'on':''}"></i>`).join('')}</span>`;

function vToday(){
 if(summary)return vSummary(summary);
 if(S.act)return vWorkout();
 if(!DY().length)return `<section class="hero">${plate}<div class="sub">${esc(P().n)}</div><h1>Leer</h1><div class="sub">Dieses Programm hat noch keine Trainingstage.</div></section><button class="btn pri full" style="margin-top:14px" data-go="plan">Im Plan Tage hinzufügen</button>`;
 const d=Math.min(pick??P().next,DY().length-1),day=DY()[d];const totS=day.ex.reduce((p,id)=>p+NS(id),0);
 const cnt=HS().length,wk=HS().filter(s=>s.t>=monday(Date.now()).getTime()).length;
 const last=[...H].reverse().find(s=>s.d===day.id&&(!s.p||s.p===P().id));
 return `<section class="hero">${plate}
  <div class="sub">${esc(P().n)}<br>nächstes Training</div>
  <h1>${esc(day.n)}</h1><div class="sub">${esc(day.m||'')}</div>
  <div class="meta"><div><b>${day.ex.length}</b><span>Übungen</span></div><div><b>${totS}</b><span>Sätze</span></div><div><b>${wk}/3</b><span>diese Woche</span></div><div><b>~60</b><span>Minuten</span></div></div>
 </section>
 ${bkDue()?`<div class="card bkrem"><div class="row"><b class="sp">💾 ${S.lb?'Letztes Backup vor '+bkDue()+' Tagen':'Zeit für ein Backup'}</b></div><p class="small mute" style="margin:4px 0 10px">${S.lb?'':'Du hast noch nie ein Backup gemacht. '}Deine Trainings liegen nur auf diesem iPhone. Ein Backup in «Dateien» oder iCloud schützt sie bei Verlust oder Handywechsel.</p><div class="row"><button class="btn pri sp" id="bknow">Jetzt sichern</button><button class="btn ghost" id="bklater">In 3 Tagen</button></div></div>`:''}
 <div class="daypick" role="group" aria-label="Trainingstag wählen">${DY().map((x,i)=>`<button data-pick="${i}" aria-pressed="${i===d}">${esc(x.n)}</button>`).join('')}</div>
 <div class="card prev"><div class="row"><h3 style="font-size:24px">Heutige Vorgaben</h3><span class="sp"></span><span class="small mute">${last?'zuletzt '+esc(dstr(last.t)):'erstes Mal'}</span></div>
 <ul>${day.ex.map(id=>{const e=S.ex[id];return `<li><div><div style="font-weight:600">${esc(N(id))}</div><div class="small mute">${esc(D(id))}${e.f?` · ${e.f}× verpasst`:''}</div>${NOTE(id)?`<div class="small" style="color:var(--acc2)">${esc(NOTE(id))}</div>`:''}</div><div style="text-align:right"><div class="tgt">${NS(id)}×${TG(id)} · ${e.w==null?'Gewicht wählen':kg(e.w)+' kg'}</div>${MAN(id)?'<span class="small mute">manuell</span>':pips(e.t)}</div></li>`}).join('')}</ul></div>
 ${day.ex.length?`<button class="btn pri full" style="margin-top:14px;min-height:56px;font-size:18px" data-start="${d}">${esc(day.n)}-Training starten</button>`:`<p class="mute">Dieser Tag hat noch keine Übungen. Füge sie im Tab «Plan» hinzu.</p>`}
 ${cnt?'':`<p class="small mute" style="margin-top:14px">Beim ersten Training wählst du pro Übung ein Gewicht, mit dem du etwa 6 bis 8 saubere Wiederholungen schaffst. Ab dann rechnet die App alles selbst.</p>`}`;
}

function vWorkout(){
 const a=S.act,day=DY()[a.d]||{n:'Training'};
 const tot=a.it.reduce((p,it)=>p+it.s.length,0),dn=a.it.reduce((p,it)=>p+it.s.filter(s=>s.ok).length,0);
 const min=Math.round((Date.now()-a.st)/60000),nx=nextSet(a);
 return `<div class="wtop"><h1>${esc(day.n)}</h1><span class="sp"></span><span class="mute small" id="clock">${min} min</span></div>
 <div class="small mute">${dn} von ${tot} Sätzen</div><div class="bar"><i style="width:${tot?dn/tot*100:0}%"></i></div>
 ${a.it.map((it,i)=>{const e=S.ex[it.id],x=XE(it.id),L=lastOf(it.id),all=it.s.every(s=>s.ok);
  if(all&&!(a.open||[]).includes(i))return `<article class="card ex" id="ex${i}" style="padding:0"><button class="exmini" data-exp="${i}" aria-label="${esc(N(it.id))} erledigt, zum Öffnen tippen"><span class="chk">✓</span><b>${esc(N(it.id))}</b><span class="r">${it.w===''?'':kg(it.w)+' kg · '}${it.s.map(x=>x.r).join('/')}</span></button></article>`;
  const lw=L?L.w:null,cw=parseFloat(String(it.w).replace(',','.'));
  return `<article class="card ex" id="ex${i}">
  <div class="row" style="align-items:flex-start"><div class="sp" style="min-width:0"><h3>${esc(N(it.id))}</h3><div class="eq">${esc(D(it.id))}</div>${NOTE(it.id)?`<div class="note" style="white-space:pre-line"><b>Notiz:</b> ${esc(NOTE(it.id))}</div>`:''}</div>${all?`<button class="later" data-exp="${i}">Zuklappen</button>`:(a.it.slice(i+1).some(x=>x.s.some(y=>!y.ok))?`<button class="later" data-later="${i}" aria-label="${esc(N(it.id))} ans Ende verschieben">↓ Später</button>`:'')}</div>
  <div class="goal"><span class="chip">Ziel <b>${it.s.length}×${TG(it.id)}</b> ${MAN(it.id)?'':pips(e.t)}</span>${MAN(it.id)?'<span class="chip">Manuell</span>':''}<span class="chip">Pause <b>${mmss(R(it.id))}</b></span>${e.f?`<span class="chip" style="color:var(--warn)">${e.f}/${FAILS} verpasst</span>`:''}</div>
  <div class="wrow"><span class="mute small" style="width:60px">Gewicht</span>
   <div class="step"><button data-w="${i}" data-dir="-1" aria-label="Gewicht weniger">−</button><input id="w${i}" data-wi="${i}" inputmode="decimal" value="${esc(it.w===''?'':kg(it.w))}" placeholder="kg" aria-label="Gewicht in kg ${esc(x.n)}"><button data-w="${i}" data-dir="1" aria-label="Gewicht mehr">+</button></div><span class="mute">kg</span></div>
  <div class="sets">${it.s.map((s,j)=>`<div class="set${s.ok?' done':''}${s.ok&&s.r<LO(it.id)?' short':''}"><span class="no">${j+1}</span>
   <div class="mid"><div class="reps"><button data-r="${i}.${j}" data-dir="-1" aria-label="Wiederholung weniger">−</button><span>${s.r}</span><small>Wdh.</small><button data-r="${i}.${j}" data-dir="1" aria-label="Wiederholung mehr">+</button></div>${L&&L.r.length?(()=>{const lr=L.r[j]??L.r[L.r.length-1],d=s.r-lr,up=s.ok&&d>0&&!(cw<lw);return `<div class="lt${up?' up':''}">letztes Mal ${kg(lw)} kg × ${lr}${up?' · +'+d:''}</div>`})():''}</div>
   <button class="ok${nx&&nx.i===i&&nx.j===j?' nx':''}" data-ok="${i}.${j}" aria-pressed="${!!s.ok}" aria-label="Satz ${j+1} erledigt">✓</button></div>`).join('')}</div>
  ${!dn&&nx&&nx.i===i?'<div class="hint1">Ziel geschafft? Einfach ✓ tippen. Nur bei mehr oder weniger die Zahl ändern.</div>':''}
  ${L?'':`<div class="last">Erstes Mal: Gewicht für ca. 6–8 saubere Wdh. wählen.</div>`}
  ${T(it.id)?`<details class="tipd"><summary>Technik-Hinweis</summary><div class="tip" style="white-space:pre-line">${esc(T(it.id))}</div></details>`:''}
 </article>`}).join('')}
 <button class="btn pri full" style="margin-top:16px;min-height:56px;font-size:18px" id="finish">Training abschliessen</button>
 <button class="btn ghost full" style="margin-top:10px" id="cancel">Training verwerfen</button>`;
}

function vSummary(s){
 const day=dayOf(s)||{n:'Training'};
 const ups=s.it.filter(x=>x.res==='up'||x.res==='weight').length,prs=s.it.filter(x=>x.pr);
 return `<section class="hero">${plate}<div class="sub">Training abgeschlossen</div><h1>Stark.</h1>
 <div class="meta"><div><b>${s.dur}</b><span>Minuten</span></div><div><b>${kg(s.vol)}</b><span>kg bewegt</span></div><div><b>${ups}/${s.it.length}</b><span>Übungen gesteigert</span></div></div></section>
 ${prs.length?`<div class="card prbox"><h3 style="font-size:24px">🏆 ${prs.length===1?'Neuer Rekord':prs.length+' neue Rekorde'}</h3>${prs.map(x=>`<div class="row" style="margin-top:8px"><b class="sp">${esc(N(x.id))}</b><span class="tgt">${kg(x.pw)} kg × ${x.prr}</span></div><div class="small mute">bisher bestes: ${kg(x.pow)} kg × ${x.por}</div>`).join('')}</div>`:''}
 <div class="card"><h3 style="font-size:24px">Das ändert sich beim nächsten ${esc(day.n)}</h3>
 ${s.it.map(x=>`<div class="res"><div><div style="font-weight:600">${esc(N(x.id))}${x.pr?' <span title="Neuer Rekord">🏆</span>':''}</div><div class="small mute">${x.res==='skip'?'nicht trainiert, Vorgabe bleibt':`heute ${kg(x.w)} kg · ${x.r.join(' / ')} · Ziel war ${x.t}`}</div>
 ${x.res==='skip'?'':`<div class="tgt" style="margin-top:4px">→ ${x.res==='man'?'nächstes Mal '+esc(String(x.nt))+' Wdh.':NS(x.id)+'×'+x.nt} · ${kg(x.nw)} kg</div>`}${x.res==='hold'?`<div class="small" style="color:#ff6b57;font-weight:600">Noch ${FAILS-x.f}× verpasst bis zum Deload</div>`:''}</div>
 <span class="tag ${x.res}">${resTxt(x)}</span></div>`).join('')}</div>
 <button class="btn pri full" style="margin-top:14px" id="sumok">Fertig</button>`;
}

function vPlan(){
 const so=(id,lab,opts,cur,attr)=>`<div class="pf"><label for="${attr}_${id}">${lab}</label><select id="${attr}_${id}" data-${attr}="${id}">${opts.map(([v,t])=>`<option value="${v}"${String(v)===String(cur)?' selected':''}>${t}</option>`).join('')}</select></div>`;
 return `<h1 style="font-size:44px;text-transform:uppercase">Dein Plan</h1>
 <div class="card"><h3 style="font-size:24px">Programm</h3>
 <div class="pf" style="margin-top:8px"><label for="psel">Aktives Programm</label><select id="psel" class="big"${S.act?' disabled':''}>${S.progs.map(p=>`<option value="${p.id}"${p.id===P().id?' selected':''}>${esc(p.n)} · ${p.days.length} ${p.days.length===1?'Tag':'Tage'}</option>`).join('')}</select></div>
 ${S.act?'<p class="small" style="color:var(--warn)">Während eines Trainings kannst du das Programm nicht wechseln.</p>':''}
 <div class="row" style="margin-top:10px"><button class="btn" id="pren">Umbenennen</button><button class="btn" id="pnew">Neues Programm</button>${S.progs.length>1?'<button class="btn ghost" id="pdel">Löschen</button>':''}</div>
 <p class="small mute" style="margin-bottom:0">Jedes Programm hat eigene Trainingstage, Übungen und pro Übung eigene Sätze, Pausen und Notizen. Gewicht, Fortschritt, Name, Beschreibung, Technik-Hinweis, Gewichtssprung und Steigerungsart einer Übung gelten in allen Programmen.</p></div>
 <p class="mute" style="margin:14px 0 0">Stell «${esc(P().n)}» zusammen: Tage und Übungen hinzufügen, entfernen und verschieben, Sätze und Steigerung pro Übung wählen. Alles wird sofort gespeichert.</p>
 ${DY().length?`<div class="tabs" role="group" aria-label="Trainingstag">${DY().map((d,di)=>`<button data-pday="${di}" aria-pressed="${di===PD()}">${esc(d.n)}</button>`).join('')}</div>`:''}
 ${DY().map((d,di)=>di!==PD()?'':`<div class="ptitle" style="margin-top:14px"><h2>${esc(d.n)}</h2><span class="mute small sp">${d.ex.length} ${d.ex.length===1?'Übung':'Übungen'}${d.ex.length?' · ca. '+Math.round(d.ex.reduce((p,id)=>p+NS(id)*(45+R(id)),0)/60)+' min':''}${d.m?' · '+esc(d.m):''}</span><button class="btn" style="min-height:40px;padding:0 12px;font-size:14px" data-dedit="${di}" aria-label="Tag ${esc(d.n)} bearbeiten">Tag bearbeiten</button></div><div class="card" style="padding:4px 10px 12px" id="pday">
  ${d.ex.length?'':'<p class="mute" style="margin:10px 4px">Noch keine Übungen.</p>'}
  ${d.ex.map((id,k)=>{const e=S.ex[id],op=popen===di+':'+id;return `<div class="pl${op?' open':''}" data-pl="${k}"><span class="grip" data-grip="${di}.${k}" aria-hidden="true">⋮⋮</span><button class="pb" data-pop="${di}:${id}" aria-expanded="${op}"><span class="tx"><div class="nm">${esc(N(id))}</div><div class="sub">${esc(D(id))}</div></span><span class="rt"><b>${NS(id)}×${TG(id)} · ${e.w==null?'– kg':kg(e.w)+' kg'}</b><div>${MAN(id)?'Manuell':'Progression Autom.'}</div></span><span class="chev">›</span></button></div>
  ${op?`<div class="popen"><div class="pex">
  <div class="small mute" style="grid-column:1/-1">Nächstes Mal <b style="color:var(--ink)">${NS(id)}×${TG(id)}</b> · ${e.w==null?'Gewicht noch offen':kg(e.w)+' kg'} ${MAN(id)?'· manuell':pips(e.t)}</div>
  ${so(id,'Sätze',[1,2,3,4,5,6].map(n=>[n,n+(n===1?' Satz':' Sätze')]),NS(id),'sets')}
  ${so(id,'Steigerung',[['auto','Progression Autom. 6–10'],['man','Manuell']],MAN(id)?'man':'auto','mode')}
  ${MAN(id)?so(id,'Wdh. von',Array.from({length:50},(_,i)=>[i+1,i+1]),RLO(id),'rlo')+so(id,'Wdh. bis',Array.from({length:50},(_,i)=>[i+1,i+1]),RHI(id),'rhi'):''}
  ${so(id,'Pause',[...new Set([...RESTS,R(id)])].sort((a,b)=>a-b).map(v=>[v,mmss(v)+' min']),R(id),'rest')}
  ${so(id,'Gewichtssprung',[...new Set([...INCS,e.inc])].sort((a,b)=>a-b).map(v=>[v,v?'+'+kg(v)+' kg':'0 kg']),e.inc,'inc')}
  <div class="pf" style="grid-column:1/-1"><label for="no_${id}">Notiz</label><textarea id="no_${id}" data-note="${id}" maxlength="200" rows="2" placeholder="Keine Notiz">${esc(NOTE(id))}</textarea></div>
  <div style="grid-column:1/-1;flex-wrap:wrap" class="row"><button class="small mute sp" style="min-height:44px;padding:0;text-align:left" data-edit="${id}">${MAN(id)?'Gewicht/Wdh. festlegen':'Gewicht/Stufe anpassen'}</button>
   <button class="btn" style="min-height:44px;padding:0 14px" data-mv="${di}.${k}.-1" aria-label="${esc(N(id))} nach oben"${k?'':' disabled'}>↑</button><button class="btn" style="min-height:44px;padding:0 14px" data-mv="${di}.${k}.1" aria-label="${esc(N(id))} nach unten"${k<d.ex.length-1?'':' disabled'}>↓</button><button class="btn ghost" style="min-height:44px;padding:0 12px;font-size:14px" data-del="${di}.${k}">Entfernen</button></div>
  <div class="row" style="margin-top:8px"><button class="btn sp" style="min-height:44px;font-size:14px" data-ren="${id}">Bearbeiten</button></div></div>`:''}`}).join('')}
  <button class="btn ghost full" style="margin-top:12px" data-add="${di}">+ Übung hinzufügen</button></div>`).join('')}
 <button class="btn pri full" style="margin-top:22px" id="dadd"${S.act?' disabled':''}>+ Trainingstag hinzufügen</button>
 <div class="card" style="margin-top:22px"><h3 style="font-size:24px">Progression Autom.</h3>
 <div class="rule">${[6,7,8,9,10].map(n=>`<div>${n}<span>${n===10?'dann +kg':'Wdh.'}</span></div>`).join('')}</div>
 <p class="small mute" style="margin:0">Schaffst du in allen Sätzen das Ziel, steigt es beim nächsten Mal um 1 Wiederholung. Machst du in allen Sätzen mehr, übernimmt die App das: z.B. Ziel 7, geschafft 9/9/10, nächstes Mal 10. Bei 10 geht das Gewicht um deinen Sprung hoch und du startest wieder bei 6. Verpasst du das Ziel, bleibt es gleich. Nach ${FAILS} verpassten Trainings in Folge: Gewicht −10 % und neu aufbauen. Bei «Manuell» übernimmt die App Gewicht und Wiederholungen jedes Satzes vom letzten Mal, den Wiederholungsbereich (z.B. 12–15 oder 8–12) legst du selbst fest.</p></div>`;
}

function vStats(){
 const addC='<button class="btn full" style="margin-top:12px" id="cadd">+ Ausdauer eintragen</button>';
 if(!H.length)return `<h1 style="font-size:44px;text-transform:uppercase">Verlauf</h1>${addC}<div class="card"><p class="mute" style="margin:0">Noch keine Trainings. Nach deinem ersten Training siehst du hier Diagramme, Wochenvolumen, Rekorde und deinen Kalender.</p></div>`;
 const now=Date.now(),wk0=monday(now).getTime();
 const wk=[];for(let i=7;i>=0;i--){const s=wk0-i*7*864e5,e=s+7*864e5;const inW=H.filter(x=>x.t>=s&&x.t<e),st=inW.filter(x=>x.k!=='c'),cd=inW.filter(x=>x.k==='c');wk.push({s,v:st.reduce((p,x)=>p+x.vol,0),n:st.length,cm:cd.reduce((p,x)=>p+x.dur,0),ck:cd.reduce((p,x)=>p+(x.km||0),0)})}
 const cmx=Math.max(1,...wk.map(w=>w.cm)),hasC=H.some(x=>x.k==='c');
 const mx=Math.max(1,...wk.map(w=>w.v));
 const streak=(()=>{let c=0;for(let i=wk.length-1;i>=0;i--){if(wk[i].n>=3)c++;else if(i===wk.length-1)continue;else break}return c})();
 // Kalender 12 Wochen
 const CC=['#ff5236','#4fb3e8','#ffc24a','#3ccf8e','#ff9c6b','#b48cff','#ffb4a6','#f3f0ea'];
 const progOf=s=>S.progs.find(p=>p.id===s.p)||S.progs.find(p=>p.days.some(d=>d.id===s.d))||null;
 const cal0=wk0-11*7*864e5,inWin=HS().filter(x=>x.t>=cal0),cWin=H.filter(x=>x.k==='c'&&x.t>=cal0);
 const keyOf=x=>{const pr=progOf(x);return (pr?pr.id:(x.p||'?'))+'|'+x.d};
 const multi=new Set(inWin.map(x=>(progOf(x)||{id:x.p||'?'}).id)).size>1;
 const legend=[];const col={};
 inWin.forEach(x=>{const k=keyOf(x);if(col[k])return;col[k]=CC[legend.length%CC.length];const pr=progOf(x),d=dayOf(x);legend.push({c:col[k],l:(d?d.n:x.d)+(multi?' · '+(pr?pr.n:(x.pn||'')):'')})});
 const byDay={};inWin.forEach(x=>{const d=dayOf(x);byDay[dayKey(x.t)]={c:col[keyOf(x)],l:d?d.n:x.d}});
 cWin.forEach(x=>{const k=dayKey(x.t),b=byDay[k];byDay[k]=b?{c:b.c,c2:CCOL,l:b.l+', '+SPN(x.sp)}:{c:CCOL,l:SPN(x.sp)}});if(cWin.length)legend.push({c:CCOL,l:'Ausdauer'});
 const isoW=t=>{const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()+3-((d.getDay()+6)%7));const w1=new Date(d.getFullYear(),0,4);return 1+Math.round(((d-w1)/864e5-3+((w1.getDay()+6)%7))/7)};
 const cal=['<span class="wd">KW</span>'+['Mo','Di','Mi','Do','Fr','Sa','So'].map((x,i)=>`<span class="wd${i>4?' we':''}">${x}</span>`).join('')];for(let w=11;w>=0;w--){const t0=wk0-w*7*864e5;const col=[`<span class="kw${w===0?' now':''}">${isoW(t0)}</span>`];for(let d=0;d<7;d++){const t=t0+d*864e5;const k=dayKey(t);col.push(`<button class="${k===dayKey(now)?'today':''}" data-cal="${k}"${byDay[k]?` style="background:${byDay[k].c2?`linear-gradient(135deg,${byDay[k].c} 50%,${byDay[k].c2} 50%)`:byDay[k].c}"`:''} aria-label="${esc(new Date(t).toLocaleDateString('de-CH',{weekday:'long',day:'numeric',month:'long'})+(byDay[k]?', '+byDay[k].l:', kein Training'))}"></button>`)}cal.push(col.join(''))}
 // Rekorde
 const pr={};H.forEach(s=>s.it.forEach(x=>{if(!x.r||!x.r.length)return;const b=Math.max(...x.r.map(r=>e1rm(x.w,r)));if(!pr[x.id]||b>pr[x.id].e)pr[x.id]={e:b,w:x.w,r:Math.max(...x.r),t:s.t}}));
 const opts=ALL().filter(id=>pr[id]);if(!pr[statEx]&&opts.length)statEx=opts[0];
 return `<h1 style="font-size:44px;text-transform:uppercase">Verlauf</h1>
 ${addC}
 <div class="kpis"><div><b>${HS().length}</b><span>Krafttrainings</span></div><div><b>${streak}</b><span>Wochen mit 3×</span></div><div><b>${kg(Math.round(H.reduce((p,x)=>p+x.vol,0)/1000))}</b><span>Tonnen gesamt</span></div></div>
 <div class="card"><div class="row"><h3 style="font-size:24px" class="sp">Entwicklung pro Übung</h3></div>
 <label class="small mute" for="statsel">Übung</label><select class="big" id="statsel">${opts.map(id=>`<option value="${id}"${id===statEx?' selected':''}>${esc(N(id))}</option>`).join('')}</select>
 <svg id="chart" role="img" aria-label="Diagramm Gewicht und geschätztes Maximum"></svg>
 <div class="leg"><span><i style="background:var(--acc)"></i>Arbeitsgewicht</span><span><i style="background:var(--acc2)"></i>geschätztes 1RM</span></div></div>
 <div class="card"><h3 style="font-size:24px">Volumen pro Woche</h3><div class="small mute">Gewicht × Wiederholungen, alle Übungen</div>
 ${wk.map(w=>`<div class="vbar"><span class="mute">${new Date(w.s).toLocaleDateString('de-CH',{day:'numeric',month:'numeric'})}</span><div class="tr"><i style="width:${w.v/mx*100}%"></i></div><span>${w.v?kg(Math.round(w.v/100)/10)+' t':'–'}</span></div>`).join('')}</div>
 ${hasC?`<div class="card"><h3 style="font-size:24px">Ausdauer pro Woche</h3><div class="small mute">Minuten, alle Sportarten · diese Woche ${wk[wk.length-1].cm} min</div>
 ${wk.map(w=>`<div class="vbar"><span class="mute">${new Date(w.s).toLocaleDateString('de-CH',{day:'numeric',month:'numeric'})}</span><div class="tr"><i style="width:${w.cm/cmx*100}%;background:${CCOL}"></i></div><span>${w.cm?w.cm+' min':'–'}</span></div>`).join('')}</div>`:''}
 <div class="card"><h3 style="font-size:24px">Kalender</h3><div class="small mute">Letzte 12 Wochen mit Kalenderwoche (KW), ganz rechts die aktuelle</div><div class="cal">${cal.join('')}</div><div id="calinfo" class="mute" aria-live="polite">Tippe auf ein Feld, um Datum und Training zu sehen.</div>
 <div class="leg">${legend.length?legend.map(g=>`<span><i style="background:${g.c}"></i>${esc(g.l)}</span>`).join(''):'<span>Keine Trainings in diesem Zeitraum</span>'}</div></div>
 <div class="card pr"><h3 style="font-size:24px">Rekorde</h3><div class="small mute">Bester Satz, geschätztes Maximum nach Epley</div><ul>
 ${opts.map(id=>`<li><span>${esc(N(id))}<br><span class="small mute">${kg(pr[id].w)} kg × ${pr[id].r} · ${esc(dstr(pr[id].t))}</span></span><span class="tgt">${Date.now()-pr[id].t<7*864e5&&HS().filter(h=>h.it.some(x=>x.id===id&&x.r&&x.r.length)).length>1?'<span title="neu diese Woche">🏆 </span>':''}${kg(Math.round(pr[id].e*2)/2)} kg</span></li>`).join('')}</ul></div>
 <div class="card hist"><h3 style="font-size:24px">Letzte Einträge</h3><ul>
 ${[...H].reverse().slice(0,12).map(s=>{if(s.k==='c')return `<li><button data-cedit="${s.id}" style="width:100%;text-align:left;padding:0"><div class="row"><b style="color:${CCOL}">${esc(SPN(s.sp))}</b><span class="chip">Ausdauer</span><span class="mute small">${esc(dstr(s.t))} · ${s.dur} min</span></div><div class="small mute" style="margin-top:4px">${esc(cTxt(s))} · antippen zum Bearbeiten</div></button></li>`;const d=dayOf(s);return `<li><div class="row"><b>${esc(d?d.n:s.d)}</b>${s.pn?`<span class="chip">${esc(s.pn)}</span>`:''}<span class="mute small">${esc(dstr(s.t))} · ${s.dur} min · ${kg(s.vol)} kg</span></div>
 <div class="small mute" style="margin-top:4px">${s.it.filter(x=>x.r&&x.r.length).map(x=>`${esc(N(x.id))} ${kg(x.w)}×${x.r.join('/')}`).join(' · ')}</div></li>`}).join('')}</ul></div>`;
}

function drawChart(){
 const svg=$('chart');if(!svg)return;const W=svg.clientWidth,Hh=200;if(!W)return;
 const pts=H.flatMap(s=>s.it.filter(x=>x.id===statEx&&x.r&&x.r.length).map(x=>({t:s.t,w:x.w,e:Math.max(...x.r.map(r=>e1rm(x.w,r)))})));
 if(!pts.length){svg.innerHTML='';return}
 const pl=40,pr=10,pt=12,pb=24;
 const lo=Math.min(...pts.map(p=>p.w))*.9,hi=Math.max(...pts.map(p=>p.e))*1.05;
 const X=i=>pts.length<2?pl+(W-pl-pr)/2:pl+i*(W-pl-pr)/(pts.length-1);
 const Y=v=>pt+(hi-v)/(hi-lo||1)*(Hh-pt-pb);
 const line=k=>pts.map((p,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(p[k]).toFixed(1)).join('');
 const ticks=[lo,(lo+hi)/2,hi];
 svg.setAttribute('viewBox',`0 0 ${W} ${Hh}`);
 svg.innerHTML=ticks.map(v=>`<line x1="${pl}" x2="${W-pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${pl-6}" y="${Y(v)+4}" fill="var(--mute)" font-size="12" text-anchor="end">${Math.round(v)}</text>`).join('')+
 `<path d="${line('e')}" fill="none" stroke="var(--acc2)" stroke-width="2" stroke-dasharray="4 4"/><path d="${line('w')}" fill="none" stroke="var(--acc)" stroke-width="3"/>`+
 pts.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p.w)}" r="4" fill="var(--acc)"/>`).join('')+
 `<text x="${pl}" y="${Hh-6}" fill="var(--mute)" font-size="12">${esc(dstr(pts[0].t))}</text><text x="${W-pr}" y="${Hh-6}" fill="var(--mute)" font-size="12" text-anchor="end">${esc(dstr(pts[pts.length-1].t))}</text>`;
}
const ro=new ResizeObserver(()=>drawChart());

function vMore(){
 return `<p class="small mute" id="appver" style="margin:0 0 2px">${window.__ver?'Version '+window.__ver:''}</p><h1 style="font-size:44px;text-transform:uppercase">Einstellungen</h1>
 <div class="card"><h3 style="font-size:24px">Anleitung</h3><p class="small mute" style="margin:6px 0 10px">Alle Funktionen Schritt für Schritt erklärt, mit Bildern. Passt immer zur aktuellen Version.</p><a class="btn pri full" style="display:flex;align-items:center;justify-content:center;text-decoration:none" href="anleitung.pdf" target="_blank" rel="noopener">Anleitung als PDF öffnen</a></div>
 <div class="card"><h3 style="font-size:24px">Pausentimer & Trainerstimme</h3>
 <div class="row" style="margin-top:10px"><span class="sp">Trainerstimme (Countdown 5 bis 1)</span><button class="btn" id="vo" aria-pressed="${S.vo}">${S.vo?'An':'Aus'}</button></div>
 ${SY?`<div class="pf" style="margin-top:10px"><label for="vsel">Stimme</label><select class="big" id="vsel">${vall.length?`<optgroup label="Deutsch">${vlist.map(v=>`<option value="${esc(v.voiceURI)}"${voice()===v?' selected':''}>${esc(v.name)} (${esc(v.lang)})${MALE.test(v.name)?' · männlich':''}</option>`).join('')}</optgroup><optgroup label="Andere Sprachen">${vall.filter(v=>!vlist.includes(v)).map(v=>`<option value="${esc(v.voiceURI)}"${voice()===v?' selected':''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</optgroup>`:'<option>Standardstimme Deutsch</option>'}</select></div>
 <div class="row" style="margin-top:10px"><button class="btn pri" id="vtest">Stimme testen</button><button class="btn" id="vreload">Stimmen neu laden</button></div>
 <p class="small mute" id="vinfo">Gefunden: ${vlist.length} deutsche von ${vall.length} Stimmen${vlist.length?': '+esc(vlist.map(v=>v.name).join(', ')):''}.</p>
 <p class="small mute">Aktuell gibt Apple für Web-Apps nur die deutsche Stimme «Anna» frei. Wähle sie oben in der Liste und tippe auf «Stimme testen». Stimmen wie «Markus» oder «Yannick» erscheinen zwar in den iPhone-Einstellungen, funktionieren in dieser App aber nicht.</p>`:`<p class="small" style="color:var(--warn)">Dieser Browser kann nicht sprechen.</p>`}
 <div class="row" style="margin-top:10px"><span class="sp">Signalton, wenn die Stimme aus ist</span><button class="btn" id="snd" aria-pressed="${S.snd}">${S.snd?'An':'Aus'}</button></div>
 <p class="small mute">Der Timer startet automatisch, wenn du einen Satz mit ✓ abhakst. Bei 10 Sekunden sagt der Trainer den nächsten Satz an, dann zählt er 5, 4, 3, 2, 1 und gibt dir einen Startspruch. Danach schliesst der Timer von selbst und die nächste Übung wird angezeigt. Bildschirm eingeschaltet lassen und Ton-Schalter am iPhone auf laut.</p></div>
 <div class="card"><h3 style="font-size:24px">Bildschirm</h3>
 <div class="row" style="margin-top:10px"><span class="sp">Bildschirm wach halten, solange die App offen ist</span><button class="btn" id="wk" aria-pressed="${S.wk}">${S.wk?'An':'Aus'}</button></div>
 <p class="small mute" id="wkinfo">Status: ${esc(wakeMode)}</p>
 <p class="small mute">Wird nach dem ersten Antippen aktiv, sofern das iPhone es in diesem Fenster erlaubt. Steht hier «blockiert», hilft: iPhone-Einstellungen › Anzeige & Helligkeit › Automatische Sperre › «Nie» fürs Training, danach wieder zurückstellen.</p></div>
<div class="card"><h3 style="font-size:24px">Backup</h3>
 <p class="small mute" style="margin-top:6px">${H.length} Trainings gespeichert. <span id="sync">Speicherung: ${esc(syncState)}</span></p>
 <p class="small" style="margin:6px 0 10px;color:${bkDue()?'var(--warn)':'var(--mute)'}">Letztes Backup: ${S.lb?esc(dstr(S.lb)):'noch keines'}</p><div class="row"><button class="btn pri" id="exp">Backup speichern</button><button class="btn" id="copy">Kopieren</button><button class="btn" id="imp">Backup einlesen</button></div></div>
 <div class="card"><h3 style="font-size:24px">Auf den Home-Bildschirm</h3>
 <p class="small mute" style="margin:6px 0 0">Öffne diesen Link in Safari, tippe auf Teilen und dann auf «Zum Home-Bildschirm». Die App startet dann mit dem Kettlebell-Symbol im Vollbild und funktioniert auch offline. Deine Daten liegen nur auf diesem iPhone. Mach ab und zu ein Backup und speichere es in «Dateien» oder iCloud.</p></div>
 <div class="card"><h3 style="font-size:24px">Neu starten</h3><p class="small mute" style="margin:6px 0 10px">Löscht alle Trainings und Gewichte auf diesem Gerät. Mach vorher ein Backup.</p><button class="btn ghost" id="reset">Alles zurücksetzen</button></div>`;
}

function render(){
 const app=$('app');
 app.innerHTML=view==='plan'?vPlan():view==='stats'?vStats():view==='more'?vMore():vToday();
 document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',b.dataset.v===view?'page':'false'));
 ro.disconnect();const c=$('chart');if(c){ro.observe(c);drawChart()}
 tick();
}

/* ---------- Modals ---------- */
function modal(h){$('mbox').innerHTML=h;$('modal').classList.add('on')}
function closeModal(){$('modal').classList.remove('on')}
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove('on'),2200)}

function backup(){return JSON.stringify({app:'ppl-trainer',v:1,at:new Date().toISOString(),state:S,sessions:H})}
function restore(txt){
 try{const d=JSON.parse(txt);if(d.app!=='ppl-trainer'||!d.state||!Array.isArray(d.sessions))throw 0;
  const cs=cleanS(d.state);if(!cs||!cs.progs.length)throw 0;S=fix(cs);S.act=null;H=cleanH(d.sessions).sort((a,b)=>a.t-b.t);saveH();save();H.forEach(pushSession);toast('Backup eingelesen: '+H.length+' Trainings');render()}
 catch(e){toast('Diese Datei ist kein gültiges Backup')}
}

/* ---------- Events ---------- */
document.addEventListener('pointerdown',()=>{unlock();unlockV();keepAwake()},{passive:true});
$('nav').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;view=b.dataset.v;if(view==='more')loadV();summary=summary&&view==='today'?summary:null;try{history.replaceState(null,'','#'+view)}catch(err){}render();scrollTo(0,0)});
addEventListener('hashchange',()=>{const v=location.hash.slice(1);if(['today','plan','stats','more'].includes(v)&&v!==view){view=v;render()}});
$('modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
/* Übungen im Plan per Ziehen verschieben */
$('app').addEventListener('pointerdown',e=>{const g=e.target.closest('[data-grip]');if(!g)return;e.preventDefault();
 const [di,k]=g.dataset.grip.split('.').map(Number),box=$('pday'),rows=[...box.querySelectorAll('.pl')],row=rows[k];if(!row)return;
 const mids=rows.map(r=>{const b=r.getBoundingClientRect();return b.top+b.height/2}),y0=e.clientY;let to=k;row.classList.add('drag');
 try{g.setPointerCapture(e.pointerId)}catch(err){}
 const mv=ev=>{const dy=ev.clientY-y0;row.style.transform=`translateY(${dy}px)`;const y=mids[k]+dy;to=0;mids.forEach((m,x)=>{if(x!==k&&y>m)to++});if(to>k)to=Math.min(to,rows.length-1);
  rows.forEach((r,x)=>{if(x===k)return;const h=row.offsetHeight;let sh=0;if(k<to&&x>k&&x<=to)sh=-h;if(k>to&&x<k&&x>=to)sh=h;r.style.transition='transform .15s';r.style.transform=sh?`translateY(${sh}px)`:''})};
 const up=()=>{g.removeEventListener('pointermove',mv);g.removeEventListener('pointerup',up);g.removeEventListener('pointercancel',up);
  if(to!==k){const L=DY()[di].ex;const [id]=L.splice(k,1);L.splice(to,0,id);popen=null;save();toast(N(id)+' verschoben')}render()};
 g.addEventListener('pointermove',mv);g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up)});

$('app').addEventListener('click',async e=>{
 const t=e.target.closest('button');if(!t)return;const a=S.act;
 if(t.dataset.pick!=null){pick=+t.dataset.pick;render();return}
 if(t.dataset.start!=null){start(+t.dataset.start);return}
 if(t.dataset.exp!=null){const i=+t.dataset.exp;a.open=a.open||[];const k=a.open.indexOf(i);if(k>-1)a.open.splice(k,1);else a.open.push(i);save();render();toEx($('ex'+i));return}
 if(t.dataset.later!=null){const i=+t.dataset.later,it=a.it.splice(i,1)[0];a.it.push(it);a.open=[];a.cur=i;save();render();const n=a.it[i];say('Okay, '+N(it.id)+' machen wir später. Jetzt: '+N(n.id)+'.',true);toast(N(it.id)+' ans Ende verschoben');setTimeout(()=>toEx($('ex'+i)),50);return}
 if(t.dataset.w!=null){const it=a.it[+t.dataset.w],inc=S.ex[it.id].inc||1;let w=parseFloat(String(it.w).replace(',','.'))||0;w=Math.max(0,Math.round((w+inc*+t.dataset.dir)*100)/100);it.w=w;save();render();return}
 if(t.dataset.r!=null){const [i,j]=t.dataset.r.split('.').map(Number);const s=a.it[i].s[j];s.r=Math.max(0,Math.min(50,s.r+ +t.dataset.dir));save();render();return}
 if(t.dataset.ok!=null){const [i,j]=t.dataset.ok.split('.').map(Number);const it=a.it[i];
  if(!(parseFloat(String(it.w).replace(',','.'))>=0)){toast('Zuerst Gewicht eintragen (0 für Körpergewicht)');$('w'+i)?.focus();return}
  const s=it.s[j];s.ok=s.ok?0:1;if(s.ok&&it.s.every(x=>x.ok)&&a.open)a.open=a.open.filter(x=>x!==i);
  let prTxt='';if(s.ok&&!it.pr){const w=parseFloat(String(it.w).replace(',','.')),pb=bestOf(it.id);if(pb&&SCORE(w,s.r)>pb.s+1e-9){it.pr=1;prTxt='Neuer Rekord! ';toast('🏆 Neuer Rekord: '+N(it.id)+' '+kg(w)+' kg × '+s.r);if(navigator.vibrate)navigator.vibrate([60,40,60])}}
  if(s.ok){a.cur=i;if(a.it.every(x=>x.s.every(y=>y.ok))){a.re=0;say(prTxt+'Letzter Satz erledigt. Stark gemacht!',true)}else{a.re=Date.now()+R(it.id)*1000;let txt=PICK(PRAISE)+' '+restTxt(R(it.id))+' Pause.';
   if(it.s.every(x=>x.ok)){const n=nextSet(a);if(n&&n.i!==i){const no=NOTE(n.id).trim();txt=PICK(PRAISE)+' '+N(it.id)+' ist erledigt. '+restTxt(R(it.id))+' Pause. Nächste Übung: '+N(n.id)+'.'+(no?' '+no+(/[.!?]$/.test(no)?'':'.'):'')}}
   say(prTxt+txt,true)}}
  save();render();
  if(s.ok&&it.s.every(x=>x.ok)&&a.it[i+1]){const n=nextSet(a);setTimeout(()=>toEx($('ex'+(n?n.i:i+1))),250)}
  return}
 if(t.id==='finish'){const dn=a.it.reduce((p,it)=>p+it.s.filter(s=>s.ok).length,0);
  if(!dn){toast('Noch kein Satz abgehakt');return}
  const open=a.it.reduce((p,it)=>p+it.s.length,0)-dn;
  if(open){modal(`<h3>Training abschliessen?</h3><p class="mute">${open} Sätze sind nicht abgehakt. Übungen mit offenen Sätzen zählen als «Ziel verpasst», Übungen ohne Satz als ausgelassen.</p><div class="row"><button class="btn ghost sp" id="mno">Zurück</button><button class="btn pri sp" id="myes">Abschliessen</button></div>`);
   $('myes').onclick=()=>{closeModal();finish()};$('mno').onclick=closeModal}else finish();return}
 if(t.id==='cancel'){modal(`<h3>Training verwerfen?</h3><p class="mute">Alle Eingaben dieses Trainings gehen verloren. Deine Vorgaben bleiben unverändert.</p><div class="row"><button class="btn ghost sp" id="mno">Zurück</button><button class="btn pri sp" id="myes">Verwerfen</button></div>`);$('myes').onclick=cancel;$('mno').onclick=closeModal;return}
 if(t.id==='sumok'){summary=null;render();scrollTo(0,0);return}
 if(t.dataset.cal){const k=t.dataset.cal;document.querySelectorAll('.cal button.sel').forEach(b=>b.classList.remove('sel'));t.classList.add('sel');
  const [y,m,dd]=k.split('-').map(Number),dt=new Date(y,m-1,dd);const ds=H.filter(x=>dayKey(x.t)===k);const el=$('calinfo');el.classList.toggle('mute',!ds.length);
  el.innerHTML='<b>'+esc(dt.toLocaleDateString('de-CH',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))+'</b><br>'+(ds.length?ds.map(x=>{if(x.k==='c')return esc(cTxt(x));const d=dayOf(x),pr=S.progs.find(p=>p.id===x.p);return esc((d?d.n:x.d)+(pr?' · '+pr.n:x.pn?' · '+x.pn:'')+' · '+x.dur+' min · '+kg(x.vol)+' kg')}).join('<br>'):'Kein Training');return}
 if(t.id==='cadd'){cardioModal();return}
 if(t.dataset.cedit){const x=H.find(z=>z.id===t.dataset.cedit);if(x)cardioModal(x);return}
 if(t.dataset.go){view=t.dataset.go;render();scrollTo(0,0);return}
 if(t.id==='pren'||t.id==='pnew'){const ren=t.id==='pren';
  modal(`<h3>${ren?'Programm umbenennen':'Neues Programm'}</h3><div class="pf" style="margin-top:12px"><label for="pn">Name</label><input id="pn" maxlength="40" autocomplete="off" value="${ren?esc(P().n):''}" placeholder="z.B. Ganzkörper Winter"></div>
  ${ren?'':`<div class="pf" style="margin-top:10px"><label for="pt">Start mit</label><select id="pt" class="big"><option value="copy">Kopie von «${esc(P().n)}»</option><option value="ppl">Vorlage Push / Pull / Beine</option><option value="empty">Leer, nur ein Tag</option></select></div>`}
  <div class="row" style="margin-top:14px"><button class="btn ghost sp" id="mno">Abbrechen</button><button class="btn pri sp" id="myes">Speichern</button></div>`);
  $('mno').onclick=closeModal;$('pn').focus();
  $('myes').onclick=()=>{const n=$('pn').value.trim();if(!n){toast('Bitte einen Namen eingeben');$('pn').focus();return}
   if(ren)P().n=n;else{const k=$('pt').value;const days=k==='copy'?JSON.parse(JSON.stringify(P().days)).map(d=>({...d,id:'d'+uid()})):k==='ppl'?JSON.parse(JSON.stringify(DAYS)).map(d=>({...d,id:'d'+uid()})):[{id:'d'+uid(),n:'Tag 1',m:'',ex:[]}];
    const np={id:'p'+uid(),n,next:0,days,cfg:k==='copy'?JSON.parse(JSON.stringify(P().cfg||{})):{}};S.progs.push(np);S.pa=np.id;pick=null;pday=null}
   save();closeModal();render();toast(ren?'Programm umbenannt':'Programm «'+n+'» erstellt und aktiv')};return}
 if(t.id==='pdel'){const p=P();
  modal(`<h3>Programm löschen?</h3><p class="mute">«${esc(p.n)}» wird gelöscht. Deine Trainings im Verlauf und die Gewichte der Übungen bleiben erhalten.</p><div class="row"><button class="btn ghost sp" id="mno">Abbrechen</button><button class="btn pri sp" id="myes">Löschen</button></div>`);
  $('mno').onclick=closeModal;$('myes').onclick=()=>{S.progs=S.progs.filter(x=>x!==p);S.pa=S.progs[0].id;pick=null;save();closeModal();render();toast('Programm gelöscht')};return}
 if(t.id==='dadd'){const day={id:'d'+uid(),n:'Tag '+(DY().length+1),m:'',ex:[]};DY().push(day);pday=DY().length-1;save();render();toast(day.n+' hinzugefügt');return}
 if(t.dataset.dedit){const di=+t.dataset.dedit,day=DY()[di];
  modal(`<h3>Trainingstag bearbeiten</h3><div class="pf" style="margin-top:12px"><label for="dn">Name</label><input id="dn" maxlength="24" autocomplete="off" value="${esc(day.n)}" placeholder="z.B. Oberkörper"></div>
  <div class="pf" style="margin-top:10px"><label for="dm">Beschreibung</label><input id="dm" maxlength="50" autocomplete="off" value="${esc(day.m||'')}" placeholder="z.B. Brust · Rücken · Arme"></div>
  <div class="row" style="margin-top:14px"><button class="btn ghost sp" id="mno">Abbrechen</button><button class="btn pri sp" id="myes">Speichern</button></div>
  ${S.act?'':`<button class="btn ghost full" style="margin-top:10px" id="ddel">Diesen Tag entfernen</button>`}`);
  $('mno').onclick=closeModal;
  $('myes').onclick=()=>{const n=$('dn').value.trim();if(!n){toast('Bitte einen Namen eingeben');return}day.n=n;day.m=$('dm').value.trim();save();closeModal();render()};
  const dd=$('ddel');if(dd)dd.onclick=()=>{DY().splice(di,1);if(P().next>=DY().length)P().next=0;pday=null;pick=null;save();closeModal();render();toast('Tag entfernt')};return}
 if(t.dataset.pday!=null){pday=+t.dataset.pday;popen=null;render();return}
 if(t.dataset.pop){popen=popen===t.dataset.pop?null:t.dataset.pop;render();return}
 if(t.dataset.mv){const [di,k,dir]=t.dataset.mv.split('.').map(Number);const L=DY()[di].ex,n=k+dir;if(n<0||n>=L.length)return;[L[k],L[n]]=[L[n],L[k]];save();render();$('pday')?.querySelector(`[data-pop="${di}:${L[n]}"]`)?.scrollIntoView({block:'center'});return}
 if(t.dataset.del){const [di,k]=t.dataset.del.split('.').map(Number);const day=DY()[di],id=day.ex[k];
  modal(`<h3>Übung entfernen?</h3><p class="mute">${esc(N(id))} wird aus ${esc(day.n)} entfernt. Verlauf und Rekorde bleiben erhalten. Du kannst sie jederzeit wieder hinzufügen, dann mit den alten Werten.</p><div class="row"><button class="btn ghost sp" id="mno">Abbrechen</button><button class="btn pri sp" id="myes">Entfernen</button></div>`);
  $('mno').onclick=closeModal;$('myes').onclick=()=>{day.ex.splice(k,1);save();closeModal();render();toast(N(id)+' entfernt')};return}
 if(t.dataset.add){const di=+t.dataset.add,day=DY()[di];const free=ALL().filter(id=>!day.ex.includes(id)).sort((a,b)=>N(a).localeCompare(N(b)));
  modal(`<h3>Übung zu ${esc(day.n)} hinzufügen</h3>
  <div class="pf" style="margin-top:12px"><label for="alib">Aus der Liste</label><select id="alib" class="big">${free.map(id=>`<option value="${id}">${esc(N(id))} · ${esc(D(id))}</option>`).join('')}</select></div>
  <button class="btn pri full" style="margin-top:10px" id="aok"${free.length?'':' disabled'}>Hinzufügen</button>
  <h3 style="font-size:22px;margin-top:20px">Oder eigene Übung</h3>
  <div class="pf" style="margin-top:8px"><label for="cn">Name</label><input id="cn" maxlength="40" autocomplete="off" placeholder="z.B. Dips"></div>
  <div class="pf" style="margin-top:8px"><label for="cd">Kurzbeschreibung</label><input id="cd" maxlength="50" autocomplete="off" placeholder="z.B. Dipstation, Körpergewicht + Gurt"></div>
  <div class="pex" style="border:0;padding:8px 0 0"><div class="pf"><label for="cr">Pause</label><select id="cr">${RESTS.map(v=>`<option value="${v}"${v===90?' selected':''}>${mmss(v)} min</option>`).join('')}</select></div>
  <div class="pf"><label for="ci">Gewichtssprung</label><select id="ci">${INCS.map(v=>`<option value="${v}"${v===2.5?' selected':''}>${v?'+'+kg(v)+' kg':'0 kg'}</option>`).join('')}</select></div></div>
  <div class="row" style="margin-top:12px"><button class="btn ghost sp" id="mno">Abbrechen</button><button class="btn sp" id="cok">Eigene erstellen</button></div>`);
  $('mno').onclick=closeModal;
  $('aok').onclick=()=>{const id=$('alib').value;if(!id)return;if(!S.ex[id])S.ex[id]={w:null,t:MIN,f:0,inc:XE(id).inc};day.ex.push(id);save();closeModal();render();toast(N(id)+' hinzugefügt')};
  $('cok').onclick=()=>{const n=$('cn').value.trim();if(!n){toast('Bitte einen Namen eingeben');$('cn').focus();return}const id='c'+uid(),inc=+$('ci').value;S.cx[id]={n,eq:$('cd').value.trim(),inc,rest:+$('cr').value,tip:''};S.ex[id]={w:null,t:MIN,f:0,inc};day.ex.push(id);save();closeModal();render();toast(n+' erstellt')};return}
 if(t.dataset.ren){const id=t.dataset.ren,ex=S.ex[id];
  modal(`<h3>Übung bearbeiten</h3><div class="pf" style="margin-top:12px"><label for="rn">Übungsname</label><input id="rn" maxlength="40" autocomplete="off" value="${esc(N(id))}" placeholder="${esc(XE(id).n)}"></div>
  <div class="pf" style="margin-top:10px"><label for="rd">Kurzbeschreibung</label><input id="rd" maxlength="50" autocomplete="off" value="${esc(D(id))}" placeholder="Keine Beschreibung"></div>
  <div class="pf" style="margin-top:10px"><label for="rt">Technik-Hinweis</label><textarea id="rt" maxlength="400" style="font:16px/1.4 Inter,system-ui,sans-serif;min-height:110px" placeholder="Kein Technik-Hinweis"></textarea></div>
  <p class="small mute">Leere Felder bleiben leer. Nur der Übungsname muss ausgefüllt sein. Verlauf und Fortschritt bleiben erhalten.</p>
  <button class="small mute" style="min-height:44px;padding:0;margin-bottom:6px" id="rorig">Originaltexte wiederherstellen</button>
  <div class="row"><button class="btn ghost sp" id="mno">Abbrechen</button><button class="btn pri sp" id="myes">Speichern</button></div>`);
  $('rt').value=T(id);$('mno').onclick=closeModal;$('rorig').onclick=()=>{$('rn').value=XE(id).n;$('rd').value=XE(id).eq||'';$('rt').value=XE(id).tip||''};$('myes').onclick=()=>{const n=$('rn').value.trim(),d=$('rd').value.trim(),tp=$('rt').value.trim();if(!n){toast('Bitte einen Übungsnamen eingeben');$('rn').focus();return}ex.nm=n!==XE(id).n?n:'';ex.ds=d&&d!==XE(id).eq?d:'';ex.dsX=!d;ex.tp=tp&&tp!==XE(id).tip?tp:'';ex.tpX=!tp;save();closeModal();render();toast('Übung gespeichert')};$('rn').focus();return}
 if(t.dataset.edit){const id=t.dataset.edit,ex=S.ex[id];
  modal(`<h3>${esc(N(id))}</h3><p class="small mute">${MAN(id)?'Manuelle Übung: Hier legst du Gewicht und Wiederholungsbereich fürs nächste Training fest.':'Nur ändern, wenn die Vorgabe nicht mehr passt, z.B. nach einer Pause oder Verletzung.'}</p>
  <label class="small mute" for="ew">Gewicht (kg)</label><input id="ew" class="big" style="width:100%;height:48px;background:var(--card2);border:0;border-radius:12px;padding:0 12px;font-size:16px;margin-bottom:10px" inputmode="decimal" value="${ex.w==null?'':esc(kg(ex.w))}">
  ${MAN(id)?`<div class="pex" style="border:0;padding:0 0 14px"><div class="pf"><label for="elo">Wdh. von</label><select id="elo">${Array.from({length:50},(_,i)=>i+1).map(n=>`<option${n===RLO(id)?' selected':''}>${n}</option>`).join('')}</select></div><div class="pf"><label for="ehi">Wdh. bis</label><select id="ehi">${Array.from({length:50},(_,i)=>i+1).map(n=>`<option${n===RHI(id)?' selected':''}>${n}</option>`).join('')}</select></div></div>`:`<label class="small mute" for="et">Ziel-Wiederholungen</label><select id="et" class="big" style="margin-bottom:14px">${[6,7,8,9,10].map(n=>`<option${n===ex.t?' selected':''}>${n}</option>`).join('')}</select>`}
  <div class="row"><button class="btn ghost sp" id="mno">Abbrechen</button><button class="btn pri sp" id="myes">Speichern</button></div>`);
  $('mno').onclick=closeModal;$('myes').onclick=()=>{const w=parseFloat($('ew').value.replace(',','.'));ex.w=w>=0?w:null;if(MAN(id)){const lo=+$('elo').value,hi=+$('ehi').value,c=PC(id);delete ex.lr;c.rlo=Math.min(lo,hi);c.rhi=Math.max(lo,hi)}else ex.t=+$('et').value;ex.f=0;save();closeModal();render()};return}
 if(t.id==='vo'){S.vo=!S.vo;save();if(S.vo){unlockV();say('Trainer ist bereit. Lass uns arbeiten!',true)}render();return}
 if(t.id==='wk'){S.wk=!S.wk;save();if(S.wk)keepAwake();else sleepOK();render();return}
 if(t.id==='vreload'){loadV();render();toast(vlist.length+' deutsche Stimmen gefunden');return}
 if(t.id==='vtest'){unlockV();say('Fünf. Vier. Drei. Zwei. Eins. '+PICK(GO),true);return}
 if(t.id==='snd'){S.snd=!S.snd;save();if(S.snd){unlock();beep()}render();return}
 if(t.id==='bklater'){S.bs=Date.now()+3*864e5;save();render();toast('Erinnerung in 3 Tagen');return}
 if(t.id==='bknow'){view='more';try{history.replaceState(null,'','#more')}catch(err){}render();scrollTo(0,0);$('exp')?.click();return}
 if(t.id==='exp'){const n='ppl-backup-'+dayKey(Date.now())+'.json';const blob=new Blob([backup()],{type:'application/json'});
  try{const f=new File([blob],n,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'PPL Backup'});bkDone();render();toast('Backup bereit');return}}catch(err){if(err&&err.name==='AbortError')return}
  try{const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);bkDone();render();toast('Backup gespeichert')}catch(err){showText()}return}
 if(t.id==='copy'){try{await navigator.clipboard.writeText(backup());bkDone();render();toast('Backup kopiert. In Notizen einfügen.')}catch(err){showText()}return}
 if(t.id==='imp'){modal(`<h3>Backup einlesen</h3><p class="small mute">Ersetzt alle Daten auf diesem Gerät.</p><div class="row" style="margin-bottom:10px"><button class="btn pri" id="mfile">Datei wählen</button></div><label class="small mute" for="mtxt">oder Text einfügen</label><textarea id="mtxt"></textarea><div class="row" style="margin-top:10px"><button class="btn ghost sp" id="mno">Abbrechen</button><button class="btn sp" id="myes">Text einlesen</button></div>`);
  $('mno').onclick=closeModal;$('mfile').onclick=()=>$('file').click();$('myes').onclick=()=>{closeModal();restore($('mtxt').value)};return}
 if(t.id==='reset'){modal(`<h3>Alles zurücksetzen?</h3><p class="mute">${H.length} Trainings und alle Gewichte werden gelöscht. Das lässt sich nicht rückgängig machen.</p><div class="row"><button class="btn ghost sp" id="mno">Abbrechen</button><button class="btn pri sp" id="myes">Löschen</button></div>`);
  $('mno').onclick=closeModal;$('myes').onclick=async()=>{const ids=H.map(s=>s.id);S=fresh();H=[];saveH();save();closeModal();render();};return}
});
function showText(){bkDone();modal(`<h3>Backup</h3><p class="small mute">Text markieren, kopieren und z.B. in Notizen sichern.</p><textarea id="btxt" readonly></textarea><div class="row" style="margin-top:10px"><button class="btn pri sp" id="mno">Schliessen</button></div>`);$('btxt').value=backup();$('mno').onclick=closeModal}
$('file').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;closeModal();f.text().then(restore);e.target.value=''});
$('app').addEventListener('input',e=>{
 const t=e.target;
 if(t.dataset.nm){const v=t.value.trim();S.ex[t.dataset.nm].nm=v&&v!==XE(t.dataset.nm).n?v:'';save();return}
 if(t.dataset.note){PC(t.dataset.note).note=t.value.trim();save();return}
});
$('app').addEventListener('change',e=>{
 const t=e.target;
 if(t.dataset.nm){if(!t.value.trim())t.value=XE(t.dataset.nm).n;toast('Name gespeichert');return}
 if(t.dataset.note){PC(t.dataset.note).note=t.value.trim();save();toast(t.value.trim()?'Notiz gespeichert':'Notiz gelöscht');return}
 if(t.id==='psel'){if(S.act)return;S.pa=t.value;pick=null;save();render();toast('Aktives Programm: '+P().n);return}
 if(t.dataset.rlo||t.dataset.rhi){const id=t.dataset.rlo||t.dataset.rhi,c=PC(id),v=+t.value;delete S.ex[id].lr;if(t.dataset.rlo){c.rlo=v;if(RHI(id)<v)c.rhi=v}else{c.rhi=v;if(RLO(id)>v)c.rlo=v}save();render();toast(N(id)+': '+TG(id)+' Wiederholungen');return}
 if(t.dataset.sets){PC(t.dataset.sets).sets=+t.value;save();render();toast(N(t.dataset.sets)+': '+t.value+' Sätze');return}
 if(t.dataset.mode){const e=S.ex[t.dataset.mode];e.mode=t.value;if(t.value==='auto'){e.t=Math.min(MAX,Math.max(MIN,e.t));e.f=0}save();render();toast(N(t.dataset.mode)+': '+(t.value==='man'?'manuell':'automatische Steigerung'));return}
 if(t.dataset.rest){PC(t.dataset.rest).rest=+t.value;save();toast('Pause für '+N(t.dataset.rest)+': '+mmss(+t.value)+' min');return}
 if(t.dataset.wi!=null){const it=S.act.it[+t.dataset.wi];const w=parseFloat(t.value.replace(',','.'));it.w=w>=0?Math.round(w*100)/100:'';save();render();return}
 if(t.dataset.inc){S.ex[t.dataset.inc].inc=+t.value;save();toast('Sprung für '+N(t.dataset.inc)+': +'+kg(+t.value)+' kg');return}
 if(t.id==='vsel'){S.vc=t.value;save();unlockV();say('So klinge ich. '+PICK(GO),true);return}
 if(t.id==='statsel'){statEx=t.value;drawChart();return}
});
$('tminus').onclick=()=>{if(S.act){S.act.re-=15000;save();tick()}};
$('tplus').onclick=()=>{if(S.act){S.act.re+=15000;save();tick()}};
$('tskip').onclick=()=>{if(S.act){S.act.re=0;save();tick()}};
setInterval(()=>{const c=$('clock');if(c&&S.act)c.textContent=Math.round((Date.now()-S.act.st)/60000)+' min'},15000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)keepAwake()});

/* ---------- Start ---------- */
render();if(S.act)wake(true);try{screen.orientation?.lock?.('portrait').catch(()=>{})}catch(e){}
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){
 navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(reg=>{
  reg.update().catch(()=>{});
  const offer=w=>{const e=$('upd');e.classList.add('on');e.onclick=()=>{e.textContent='Wird aktualisiert …';w.postMessage('skip')}};
  if(reg.waiting&&navigator.serviceWorker.controller)offer(reg.waiting);
  reg.addEventListener('updatefound',()=>{const w=reg.installing;w&&w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)offer(w)})});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)reg.update().catch(()=>{})});
 }).catch(()=>{});
 navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.ver){window.__ver=e.data.ver.replace('ppl-v','');const el=$('appver');if(el)el.textContent='Version '+window.__ver}});
 navigator.serviceWorker.ready.then(r=>r.active&&r.active.postMessage('ver')).catch(()=>{});
 let reloaded=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(reloaded)return;reloaded=true;location.reload()});
}
}
