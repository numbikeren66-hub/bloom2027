/* BLOOM 2027: one file, two languages */
let LANG='fr';try{LANG=localStorage.getItem('bloomLang')==='en'?'en':'fr'}catch(e){}
document.documentElement.lang=LANG;
const S=(f,e)=>LANG==='en'?e:f;
const ICONS={"home": "<path d=\"M3 11l9-8 9 8\"/><path d=\"M5 10v10h14V10\"/><path d=\"M10 20v-6h4v6\"/>", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2\"/>", "target": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>", "chart": "<path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/>", "book": "<path d=\"M12 6C9 4 5 4 3 5v14c2-1 6-1 9 1 3-2 7-2 9-1V5c-2-1-6-1-9 1z\"/><path d=\"M12 6v14\"/>", "gear": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><circle cx=\"12\" cy=\"12\" r=\"7.5\"/><path d=\"M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M19.4 4.6l-2.1 2.1M6.7 17.3l-2.1 2.1\"/>", "back": "<path d=\"M19 12H5M11 5l-7 7 7 7\"/>", "chev": "<path d=\"M9 5l7 7-7 7\"/>", "palette": "<path d=\"M12 3a9 9 0 100 18c2 0 2-2 1-3s0-3 2-3h3a3 3 0 003-3c0-5-4-9-9-9z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"11\" cy=\"7.5\" r=\"1\"/><circle cx=\"16\" cy=\"9\" r=\"1\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18\"/>", "download": "<path d=\"M12 3v12M7 11l5 5 5-5M4 21h16\"/>", "upload": "<path d=\"M12 16V4M7 8l5-5 5 5M4 21h16\"/>", "share": "<circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><path d=\"M8.6 10.5l6.8-4M8.6 13.5l6.8 4\"/>", "undo": "<path d=\"M9 7L4 12l5 5\"/><path d=\"M4 12h11a5 5 0 010 10\"/>", "trash": "<path d=\"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6\"/>", "phone": "<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"3\"/><path d=\"M11 18h2\"/>", "shield": "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.500-1-8-4-8-9V6z\"/><path d=\"M8.500 12l2.5 2.500 4.500-5\"/>", "info": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v6M12 7.500v.1\"/>", "bell": "<path d=\"M6 16v-5a6 6 0 0112 0v5l2 2H4z\"/><path d=\"M10 21h4\"/>", "flame": "<path d=\"M12 3c1 5 6 6 6 11a6 6 0 01-12 0c0-3 2-4 3-6 1 2 2 2 2 2s0-4 1-7z\"/>", "edit": "<path d=\"M4 20l1-4L16 5l3 3L8 19z\"/><path d=\"M14 7l3 3\"/>", "x": "<path d=\"M6 6l12 12M18 6L6 18\"/>", "check": "<path d=\"M4 13l5 5L20 7\"/>", "flower": "<circle cx=\"12\" cy=\"12\" r=\"2.500\"/><path d=\"M12 9.500C8 7 9 2 12 2s4 5 0 7.500zM14.400 11.200c1-4.600 6-5 7-2.200s-2.500 6-7 2.200zM13.500 14c4.700.400 6 5.300 3.600 7s-6-1.500-3.600-7zM10.500 14c2.400 5.500-1.200 8.700-3.600 7s-1.100-6.600 3.600-7zM9.600 11.200c-4.500 3.800-8 .600-7-2.200s6-2.400 7 2.200z\"/>", "cross": "<path d=\"M12 3v18M6 8h12\"/>", "heart": "<path d=\"M12 20S3 15 3 9a4.500 4.500 0 019-2 4.500 4.500 0 019 2c0 6-9 11-9 11z\"/>", "brush": "<path d=\"M20 4c-5 2-9 6-11 10l2 2c4-2 8-6 9-12z\"/><path d=\"M9 14c-3 0-3 4-6 5 3 2 8 1 8-3\"/>", "cap": "<path d=\"M2 9l10-5 10 5-10 5z\"/><path d=\"M6 11v5c3 3 9 3 12 0v-5M22 9v6\"/>", "bulb": "<path d=\"M9 18h6M10 22h4M8 14a6 6 0 118 0c-1 1-1 2-1 4H9c0-2 0-3-1-4z\"/>", "leaf": "<path d=\"M5 19C4 9 11 4 20 4c0 10-5 16-15 15z\"/><path d=\"M5 19l8-8\"/>"};
const I=(n,size=24,attr='')=>`<svg ${attr} width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||''}</svg>`;
if(LANG==='en'){
const OTHER=[["Passer du temps avec Dieu chaque jour", "Prier chaque jour", "Lire et méditer la Bible", "Approfondir ma relation avec Dieu", "Grandir en discipline spirituelle", "Participer à la vie de l’église et de la communauté chrétienne"], ["Faire au moins 30 minutes d’exercice chaque jour", "Pratiquer le Pilates, la course, la marche ou les étirements", "Améliorer mon endurance", "Prendre soin de mon corps", "Préférer la régularité à la perfection"], ["Lire au moins 10 pages par jour", "Explorer la littérature, l’économie, la philosophie, le développement personnel et les livres chrétiens", "Tenir un journal de lecture", "Apprendre du vocabulaire", "Développer ma culture générale"], ["Faire une activité créative chaque jour", "Écrire, chanter, dessiner, tricoter, photographier, designer ou coder", "Développer mon écriture", "Essayer de nouvelles activités artistiques", "Faire de la créativité une partie de mon quotidien"], ["Progresser régulièrement en économie et gestion", "Avancer chaque jour sur un projet académique ou personnel", "Approfondir l’économie, la finance, les statistiques et la gestion", "Développer mes compétences numériques", "Améliorer mon anglais", "Préparer mes opportunités académiques et professionnelles"], ["Développer des sources de revenus durables", "Explorer les services numériques et les opportunités d’affaires", "Travailler sur mes projets d’entreprise et réfléchir à leur avenir", "Améliorer ma communication, mon marketing et mes compétences en affaires", "Apprendre à budgétiser, épargner et gérer l’argent", "Construire progressivement mon indépendance financière"], ["Passer des moments précieux avec ma famille et mes amis", "Découvrir de nouvelles expériences", "Protéger mon espace mental et ma paix", "Réduire les réseaux sociaux inutiles", "Éviter le défilement compulsif", "Prendre du temps pour le repos, le plein air et les relations"]];

const P=[
{n:'Faith & Spiritual Growth',s:'Faith',e:'cross',c:'var(--baby)',g:['Spend time with God every day','Pray daily','Read and meditate on the Bible','Develop a deeper relationship with God','Grow in spiritual discipline','Participate in church and Christian community activities']},
{n:'Health & Fitness',s:'Health',e:'heart',c:'var(--sun)',g:['Exercise for at least 30 minutes every day','Practice Pilates, running, walking or stretching','Improve my physical endurance','Take care of my body','Choose consistency over perfection']},
{n:'Reading & Intellectual Growth',s:'Reading',e:'book',c:'var(--blush)',g:['Read at least 10 pages every day','Explore literature, economics, philosophy, personal development and Christian books','Keep a reading journal','Learn new vocabulary','Develop my general knowledge']},
{n:'Creativity & Personal Expression',s:'Creativity',e:'brush',c:'var(--coral)',g:['Complete one creative activity every day','Write, sing, draw, knit, photograph, design or code','Develop my writing skills','Experiment with new artistic activities','Make creativity part of everyday life']},
{n:'Academic Excellence & Skills',s:'Studies',e:'cap',c:'var(--butter)',g:['Make steady progress in economics and management','Work on one academic or personal project every day','Improve economics, finance, statistics and management knowledge','Develop digital skills','Improve my English','Prepare for academic and professional opportunities']},
{n:'Entrepreneurship & Financial Independence',s:'Business',e:'bulb',c:'var(--sun)',g:['Develop sustainable sources of income','Explore digital services and business opportunities','Work on my business projects and reflect on their future','Improve communication, marketing and business skills','Learn to budget, save and manage money','Build financial independence progressively']},
{n:'Personal Life, Relationships & Peace',s:'Peace',e:'leaf',c:'var(--baby)',g:['Spend meaningful time with family and friends','Discover new experiences','Protect my mental space and peace','Reduce unnecessary social media','Avoid compulsive scrolling','Make time for rest, outdoors and relationships']}];
const L={};
const fr=x=>L[x]||x,opt=(x,sel)=>`<option value="${x}" ${sel?'selected':''}>${fr(x)}</option>`;
const H=[['Spend time with God',0],['Exercise for 30 minutes',1],['Read at least 10 pages',2],['Complete one creative activity',3],['Work on an academic or personal project',4],['Learn something new or practice English',4],['Reduce unnecessary screen time',6]];
const QUOTES=['Small steps still make a garden grow.','Consistency matters more than perfection.','Begin gently, begin again if you need to.','Your pace is allowed. Keep showing up.','One page, one prayer, one step.','You can bloom and still be a work in progress.','Rest is part of the growth too.'];
const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d||1)};
const add=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return iso(d)};
const monday=s=>add(s,-((pd(s).getDay()+6)%7));
const nice=(s,o)=>pd(s).toLocaleDateString('en-GB',o||{weekday:'long',day:'numeric',month:'long',year:'numeric'});
let today=iso(new Date()),sel=today,week=monday(today),month=today.slice(0,7),view='home',gtab='pillars',jtab='reflect',sheet=null;

/* storage: IndexedDB, one record per key. Database name and version must never change destructively. */
let docs={},db=null,safety=null;
const openDB=()=>new Promise((ok,ko)=>{const r=indexedDB.open('bloom2027',1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('docs'))r.result.createObjectStore('docs')};r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)});
const readAll=()=>new Promise((ok,ko)=>{const t=db.transaction('docs'),o={},c=t.objectStore('docs').openCursor();c.onsuccess=()=>{const x=c.result;if(x){o[x.key]=x.value;x.continue()}};t.oncomplete=()=>ok(o);t.onerror=()=>ko(t.error)});
function idbPut(k,v){const fail=()=>toast(' Could not save. Export a backup.');try{const t=db.transaction('docs','readwrite');t.objectStore('docs').put(v,k);t.onabort=t.onerror=fail}catch(e){fail()}}
async function load(){const all=await readAll();safety=all._safety||null;delete all._safety;docs=all}
const get=k=>docs[k]?.v||{};
function edit(k,fn){const v=JSON.parse(JSON.stringify(get(k)));fn(v);docs[k]={t:Date.now(),v};store(k)}
function store(k){idbPut(k,docs[k])}
const day=d=>get('m-'+d.slice(0,7)).days?.[d]||{};
function editDay(d,fn){edit('m-'+d.slice(0,7),m=>{m.days??={};const x=m.days[d]??={};x.h??=[0,0,0,0,0,0,0];x.top??=[{t:''},{t:''},{t:''}];x.sched??=[];x.reading??=[];x.creative??=[];fn(x)})}
const allDays=()=>Object.keys(docs).filter(k=>k.startsWith('m-')).flatMap(k=>Object.entries(get(k).days||{}));
const yearDays=()=>allDays().filter(([d])=>d.startsWith('2027'));
const count=x=>(x.h||[]).filter(Boolean).length;
const goals=i=>(get('core').goals?.[i]||P[i].g.map((t,j)=>({id:i+'-'+j,text:t,done:false}))).map(g=>{const j=OTHER[i].indexOf(g.text);return j<0?{...g}:{...g,text:P[i].g[j]}});
const editGoals=(i,fn)=>edit('core',c=>{c.goals??={};c.goals[i]??=goals(i);fn(c.goals[i])});
function streak(test){let d=today,n=0;if(!test(day(d)))d=add(d,-1);while(test(day(d))){n++;d=add(d,-1)}return n}
const hs=i=>streak(x=>x.h?.[i]);
const overall=()=>yearDays().reduce((a,[,x])=>a+count(x),0);

function ring(pct,label,size=96){const r=40,c=2*Math.PI*r;return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" role="img" aria-label="${label} ${pct}%" style="flex:none"><circle cx="50" cy="50" r="${r}" fill="var(--cream)" stroke="var(--baby)" stroke-width="12"/><circle class="arc" cx="50" cy="50" r="${r}" fill="none" stroke="var(--coral)" stroke-width="12" stroke-linecap="${pct?'round':'butt'}" stroke-dasharray="${c*pct/100} ${c}" transform="rotate(-90 50 50)"/><text x="50" y="57" text-anchor="middle" style="font:700 ${pct%1?17:21}px Fraunces,serif;fill:var(--ink)">${pct}%</text></svg>`}
const bar=p=>`<div class="bar"><i style="width:${Math.min(100,p)}%"></i></div>`;
function chart(vals,labels,fmt=v=>v){const max=Math.max(1,...vals),w=320/vals.length;return `<svg class="chart" viewBox="0 0 320 130" role="img" aria-label="${labels.map((l,i)=>l+' '+vals[i]).join(', ')}">${vals.map((v,i)=>{const h=v/max*88,x=i*w+w*.14;return `<rect x="${x}" y="${108-Math.max(h,3)}" width="${w*.72}" height="${Math.max(h,3)}" rx="4" fill="${v?(i%2?'var(--sun)':'var(--coral)'):'var(--blush)'}"/>${v?`<text x="${x+w*.36}" y="${103-h}" text-anchor="middle">${fmt(v)}</text>`:''}<text x="${x+w*.36}" y="124" text-anchor="middle">${labels[i]}</text>`}).join('')}</svg>`}
function pillarPct(i){const g=goals(i);return g.length?Math.round(g.filter(x=>x.done).length/g.length*100):0}

function wheel(){const pt=(a,r)=>[(180+r*Math.cos(a)).toFixed(1),(180+r*Math.sin(a)).toFixed(1)].join(' ');
 return `<svg class="wheel" viewBox="0 0 360 360" role="group" aria-label="Vision wheel">${P.map((p,i)=>{const a=-Math.PI/2+i*2*Math.PI/7-Math.PI/7,b=a+2*Math.PI/7,m=(a+b)/2;const[x,y]=pt(m,112).split(' ').map(Number);
 return `<g data-a="pillar" data-i="${i}" role="button" tabindex="0" aria-label="${p.n}" style="color:var(--${/sun|coral/.test(p.c)?'on':'ink'})"><path d="M${pt(a,58)}L${pt(a,150)}Q${pt(m,195)} ${pt(b,150)}L${pt(b,58)}A58 58 0 0 0 ${pt(a,58)}Z" fill="${p.c}" stroke="var(--cream)" stroke-width="6" stroke-linejoin="round"/>${I(p.e,26,`x="${x-13}" y="${y-32}"`)}<text x="${x}" y="${y+15}" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">${p.s}</text><text x="${x}" y="${y+29}" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${pillarPct(i)}%</text></g>`}).join('')}<circle cx="180" cy="180" r="50" fill="var(--sun)" stroke="var(--card)" stroke-width="6"/><text x="180" y="177" text-anchor="middle" style="font:700 17px Fraunces,serif;fill:var(--on)">My 2027</text><text x="180" y="197" text-anchor="middle" style="font:600 17px Caveat,cursive;fill:var(--on)">bloom</text></svg>`}

const hero=(t,s,d='')=>`<div class="hero"><span class="deco" aria-hidden="true">${I('flower',78)}</span><h1>${t}</h1>${s.startsWith('<div')?s:`<p>${s}</p>`}</div>`;
const tabs=(cur,list,a)=>`<div class="tabs">${list.map(([k,l])=>`<button data-a="${a}" data-k="${k}" class="${cur===k?'on':''}">${l}</button>`).join('')}</div>`;
const field=(k,path,label,val,ph='')=>`<label for="${path}">${label}</label><textarea id="${path}" data-k="${k}" data-p="${path}" placeholder="${ph}">${esc(val)}</textarea>`;

const NEWYEAR=new Date(2027,0,1).getTime();
function timeLeft(){const s=Math.max(0,Math.floor((NEWYEAR-Date.now())/1000));return[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60]}
function countdown(){return `<div id="count" role="timer" aria-label="Time left until 2027"><div class="cd-t">Only…</div><div class="cd">${timeLeft().map((v,i)=>`<div><b id="cd${i}">${String(v).padStart(2,'0')}</b><span>${['days','hours','minutes','seconds'][i]}</span></div>`).join('')}</div><div class="cd-t">until 2027</div></div>`}
setInterval(()=>{if(!$('#count'))return;if(Date.now()>=NEWYEAR){newDay();refresh();return}
 timeLeft().forEach((v,i)=>{const e=$('#cd'+i),t=String(v).padStart(2,'0');if(e&&e.textContent!==t){e.textContent=t;e.classList.remove('tic');void e.offsetWidth;e.classList.add('tic')}})},1000);
function calLink(d,item){const[h,m]=item.time.split(':').map(Number),a=pd(d);a.setHours(h,m,0,0);const b=new Date(a.getTime()+18e5),p=n=>String(n).padStart(2,'0'),f=x=>iso(x).replace(/-/g,'')+'T'+p(x.getHours())+p(x.getMinutes())+'00';
 return 'https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:item.text,dates:f(a)+'/'+f(b),ctz:Intl.DateTimeFormat().resolvedOptions().timeZone,details:'Reminder from BLOOM 2027'})}
const THEMES={rose:{n:S('Rose Soleil','Sunny Rose'),l:['#F7C6D9','#FCE4EC','#F9E7A0','#FFD34E','#F27F91','#FFF9F2','#49383D','#C9485F'],d:['#5A3546','#3A2731','#4A3F22','#FFD34E','#F27F91','#1C1619','#FBEFF2','#FFC1CC']},
vert:{n:S('Vert Pastel & Pêche','Sage & Peach'),l:['#C7E3C2','#E7F3E3','#FFE0C4','#FFB877','#74B383','#FFF8F1','#2F3E33','#3F7A52'],d:['#2F4A35','#233328','#4D3624','#FFB877','#74B383','#141A15','#EDF6EC','#BFE5C6']},
brun:{n:S('Brun & Beige','Brown & Beige'),l:['#E4CFB6','#F3E8DA','#EBDABD','#D9B37C','#B98460','#FBF6EF','#3B2A20','#754A32'],d:['#4E3B2C','#35281E','#4A3B24','#D9B37C','#B98460','#19130F','#F6EBDD','#F0D2B4']}};
const CARD={rose:'#291F24',vert:'#1E2720',brun:'#251C16'},KEYS=['baby','blush','butter','sun','coral','cream','ink','deep'];
const pref=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}},keep=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let theme=pref('bloomTheme','rose'),mode=pref('bloomMode','system');
const darkQuery=matchMedia('(prefers-color-scheme: dark)');
function applyTheme(){if(!THEMES[theme])theme='rose';const t=THEMES[theme],dark=mode==='dark'||(mode==='system'&&darkQuery.matches),r=document.documentElement;
 (dark?t.d:t.l).forEach((v,i)=>r.style.setProperty('--'+KEYS[i],v));r.style.setProperty('--card',dark?CARD[theme]:'#ffffff');r.style.setProperty('--on',t.l[6]);r.style.colorScheme=dark?'dark':'light';
 document.querySelector('meta[name=theme-color]').content=dark?t.d[5]:t.l[0]}
applyTheme();darkQuery.addEventListener('change',applyTheme);
const V={};
V.home=()=>{const total=overall(),pct=Math.round(total/2555*1000)/10,active=P.reduce((a,_,i)=>a+goals(i).filter(g=>!g.done).length,0),left=Math.round((pd('2027-01-01')-pd(today))/864e5);
return hero('Your 2027 — Bloom with purpose',left>0?countdown():'Aujourd’hui est une page blanche.','')+
`<div class="card tape sunbg"><label for="statement">My statement</label><textarea id="statement" class="hand" rows="5" data-k="core" data-p="statement">${esc(get('core').statement??'I am growing with faith, courage and joy. I will show up for my dreams, one gentle day at a time.')}</textarea></div>
<div class="card"><h2>My vision wheel</h2>${wheel()}<p class="muted" style="text-align:center;margin:6px 0 0">Tap a petal to open that pillar.</p></div>
<div class="card pinkbg ring">${ring(pct,'Annual progress')}<div><h3 style="margin:0">Annual progress</h3><div class="muted">${total} of 2,555 habit check-ins for 2027</div></div></div>
<div class="stats"><div class="stat"><b>${total}</b>habits in 2027</div><div class="stat"><b>${active}</b>active goals</div><div class="stat"><b>${streak(x=>count(x)>0)}</b>day streak</div></div>
<div class="card tape"><h2>Vision notes</h2>${P.map((p,i)=>`<button class="pill" data-a="pillar" data-i="${i}" style="border-left:10px solid ${p.c}"><span class="ic">${I(p.e)}</span><span class="grow">${p.s}<br><span class="hand">${esc(get('core').visions?.[i]||'Write your dream…')}</span></span></button>`).join('')}</div>
<p class="hand" style="text-align:center">✿ Consistency matters more than perfection</p>`};

function habitRows(d){const x=day(d),future=d>today;return H.map(([n],i)=>{const on=x.h?.[i];return `<div class="check ${on?'on':''}"><button class="box" data-a="habit" data-i="${i}" role="checkbox" aria-checked="${!!on}" aria-label="${n}" ${future?'disabled':''}>${on?I('check'):''}</button><div class="grow" style="flex:1;min-width:0"><b>${n}</b><div class="dots" aria-label="Last 7 days">${[6,5,4,3,2,1,0].map(k=>`<i class="${day(add(d,-k)).h?.[i]?'on':''}"></i>`).join('')}</div></div><button class="streak" data-a="history" data-i="${i}" aria-label="History of ${n}">${I('flame',16)} ${hs(i)}</button></div>`}).join('')}

V.today=()=>{const x=day(sel),n=count(x),top=x.top||[{},{},{}];
return hero(sel===today?'Today':nice(sel,{day:'numeric',month:'long'}),nice(sel),'')+
`<div class="row"><button data-a="day" data-k="-1">‹ Before</button><button class="grow" data-a="day" data-k="0">Today</button><button data-a="day" data-k="1">After ›</button></div>
${sel<'2027-01-01'?'<p class="muted">Warm-up day: it counts for streaks, not for your 2027 totals.</p>':''}
<div class="card sunbg ring">${ring(Math.round(n/7*100),'Daily completion')}<div><b>${n} habit${n===1?'':'s'} of 7</b><div class="hand">${QUOTES[pd(sel).getDate()%7]}</div></div></div>
<div class="card tape"><h2>Daily habits</h2>${sel>today?'<p class="muted">You can tick these when the day arrives.</p>':''}${habitRows(sel)}</div>
<div class="card pinkbg"><h2>Top 3 priorities</h2>${[0,1,2].map(i=>`<div class="row ${top[i]?.done?'done':''}"><button class="box ${top[i]?.done?'on':''}" data-a="top" data-i="${i}" aria-label="Priority ${i+1} done">${top[i]?.done?I('check'):''}</button><input type="text" id="top${i}" data-top="${i}" value="${esc(top[i]?.t)}" placeholder="Priority ${i+1}"></div>`).join('')}</div>
<div class="card tape"><h2>Schedule</h2>${(x.sched||[]).map(s=>`<div class="row item"><b>${esc(s.time)||'—'}</b><span class="grow">${esc(s.text)}</span><button class="ico" data-a="delDay" data-k="sched" data-id="${s.id}" aria-label="Delete">${I('x',18)}</button></div>${s.time?`<a class="remind" href="${esc(calLink(sel,s))}" target="_blank" rel="noopener">${I('bell',18)}&nbsp; Remind me</a>`:'<p class="muted" style="margin:0">Add a time to enable the reminder.</p>'}`).join('')}
<form data-f="sched"><div class="row"><input type="time" name="time" style="width:128px" aria-label="Time"><input name="text" class="grow" placeholder="What's planned?" required aria-label="Plan"></div><button class="pri">+ Add to schedule</button></form></div>
<div class="card sunbg"><h2>Reading tracker</h2>${(x.reading||[]).map(s=>`<div class="row item"><span class="grow">${esc(s.book)}<br><b>${s.pages} pages</b></span><button class="ico" data-a="delDay" data-k="reading" data-id="${s.id}" aria-label="Delete">${I('x',18)}</button></div>`).join('')}
<form data-f="reading"><div class="row"><input name="book" class="grow" placeholder="Book title" required aria-label="Book title"><input name="pages" type="number" min="1" inputmode="numeric" placeholder="Pages" style="width:96px" required aria-label="Pages"></div><button class="pri">+ Log reading</button></form></div>
<div class="card pinkbg"><h2>I created…</h2>${(x.creative||[]).map(s=>`<div class="row item"><span class="grow"><b>${esc(s.type)}</b> · ${esc(s.text)}</span><button class="ico" data-a="delDay" data-k="creative" data-id="${s.id}" aria-label="Delete">${I('x',18)}</button></div>`).join('')}
<form data-f="creative"><select name="type" aria-label="Activity type">${['Writing','Singing','Drawing','Knitting','Photography','Design','Coding','Other'].map(t=>`<option>${t}</option>`).join('')}</select><div class="row"><input name="text" class="grow" placeholder="What did you make?" required aria-label="What you made"></div><button class="pri">+ Save creation</button></form></div>
<div class="card tape">${field('day','notes','Notes & reflections',x.notes,'How was your heart today?')}</div>`};

V.goals=()=>{let h=hero('My goals','Plan softly, act boldly.','')+tabs(gtab,[['pillars','Pillars'],['week','Week'],['projects','Projects'],['money','Money']],'gtab');
if(gtab==='pillars')h+=P.map((p,i)=>`<button class="pill" data-a="pillar" data-i="${i}" style="border-left:10px solid ${p.c};padding:12px"><span class="ic">${I(p.e)}</span><span style="flex:1">${p.n}${bar(pillarPct(i))}<span class="muted">${goals(i).filter(g=>g.done).length}/${goals(i).length} achieved</span></span></button>`).join('');
if(gtab==='week'){const k='w-'+week.slice(0,4),w=get(k)[week]||{},tasks=w.tasks||[],done=tasks.filter(t=>t.done).length;
h+=`<div class="row"><button class="ico" data-a="week" data-k="-7" aria-label="Previous week">‹</button><b class="grow" style="text-align:center">${nice(week,{day:'numeric',month:'short'})} – ${nice(add(week,6),{day:'numeric',month:'short',year:'numeric'})}</b><button class="ico" data-a="week" data-k="7" aria-label="Next week">›</button></div>
<div class="card tape sunbg">${field('week','priorities','My priorities this week',w.priorities)}</div>
<div class="card"><h2>Tasks</h2>${bar(tasks.length?done/tasks.length*100:0)}<div class="muted">${done} of ${tasks.length} done</div>${[0,1,2,3,4,5,6].map(n=>{const l=tasks.filter(t=>t.day==n);return l.length?`<h3>${nice(add(week,n),{weekday:'long',day:'numeric'})}</h3>`+l.map(t=>`<div class="row"><button class="box ${t.done?'on':''}" data-a="task" data-id="${t.id}" aria-label="Done">${t.done?I('check'):''}</button><span class="grow">${esc(t.text)}<br><span class="muted">${t.cat}</span></span><button class="ico" data-a="editTask" data-id="${t.id}" aria-label="Edit">${I('edit',18)}</button><button class="ico" data-a="delTask" data-id="${t.id}" aria-label="Delete">${I('x',18)}</button></div>`).join(''):''}).join('')}
<form data-f="task"><label>New task</label><input name="text" required placeholder="What needs doing?" aria-label="Task"><div class="row"><select name="cat" aria-label="Category"><option>Task</option><option>Academic work</option><option>Personal project</option><option>Creative activity</option></select><select name="day" aria-label="Day">${[0,1,2,3,4,5,6].map(n=>`<option value="${n}" ${add(week,n)===today?'selected':''}>${nice(add(week,n),{weekday:'short',day:'numeric'})}</option>`).join('')}</select></div><button class="pri">+ Add task</button></form></div>
<div class="card pinkbg">${field('week','achievements','Achievements',w.achievements)}${field('week','improve','What to improve',w.improve)}</div>`}
if(gtab==='projects'){const l=get('core').projects||[];h+=(l.length?'':'<p class="muted">No projects yet. Add your first one below.</p>')+l.map(p=>`<div class="card tape"><h2>${esc(p.name)}</h2><p style="margin:0">${esc(p.desc)}</p><p class="muted">${p.priority} priority${p.deadline?' · due '+nice(p.deadline,{day:'numeric',month:'short',year:'numeric'}):''}</p>${bar(p.pct)}<label>Progress: <span id="pl${p.id}">${p.pct}</span>%</label><input type="range" min="0" max="100" step="5" value="${p.pct}" data-proj="${p.id}" style="padding:0;accent-color:var(--coral);border:0;height:40px"><div class="row"><button data-a="editProj" data-id="${p.id}">Edit</button><button data-a="delProj" data-id="${p.id}">Delete</button></div></div>`).join('')+`<button class="pri" data-a="editProj" style="width:100%">+ New project</button>`}
if(gtab==='money'){const l=get('core').money||[],curs=[...new Set(l.map(m=>m.cur))];
h+=curs.map(c=>{const s=t=>l.filter(m=>m.cur===c&&m.type===t).reduce((a,m)=>a+m.amount,0);return `<h3>${c}</h3><div class="stats"><div class="stat"><b style="font-size:18px">${s('Income').toLocaleString('en-GB')}</b>income</div><div class="stat"><b style="font-size:18px">${s('Expense').toLocaleString('en-GB')}</b>expenses</div><div class="stat"><b style="font-size:18px">${s('Savings').toLocaleString('en-GB')}</b>saved</div></div><p><b>Income − expenses:</b> ${(s('Income')-s('Expense')).toLocaleString('en-GB')} ${c}</p>`}).join('')+
`<div class="card sunbg"><h2>New entry</h2><form data-f="money"><div class="row"><select name="type" aria-label="Type"><option>Income</option><option>Expense</option><option>Savings</option></select><select name="cur" aria-label="Currency">${['USD','CDF'].map(c=>`<option ${get('core').cur===c?'selected':''}>${c}</option>`).join('')}</select></div><div class="row"><input name="amount" type="number" step="any" min="0.01" inputmode="decimal" placeholder="Amount" required aria-label="Amount"><input name="date" type="date" value="${today}" required aria-label="Date"></div><div class="row"><input name="note" placeholder="Note (optional)" aria-label="Note"></div><button class="pri">+ Save creation</button></form></div>
<div class="card"><h2>History</h2>${l.length?[...l].sort((a,b)=>b.date.localeCompare(a.date)).map(m=>`<div class="row item"><span class="grow"><b>${m.type}: ${m.amount.toLocaleString('en-GB')} ${m.cur}</b><br><span class="muted">${m.date} ${esc(m.note)}</span></span><button class="ico" data-a="delMoney" data-id="${m.id}" aria-label="Delete">${I('x',18)}</button></div>`).join(''):'<p class="muted">Nothing recorded yet.</p>'}</div>`}
return h};

function heatmap(){return `<div class="months">${MN.map((m,i)=>{const first=(new Date(2027,i,1).getDay()+6)%7,n=new Date(2027,i+1,0).getDate();return `<div><b>${m}</b><div class="heat">${'<i class="x"></i>'.repeat(first)}${Array.from({length:n},(_,d)=>{const c=count(day(iso(new Date(2027,i,d+1))));return `<i class="${c?'l'+(c<3?1:c<5?2:c<7?3:4):''}"></i>`}).join('')}</div></div>`}).join('')}</div>`}
V.progress=()=>{const ys=yearDays(),total=overall(),elapsed=today<'2027-01-01'?0:today>'2027-12-31'?365:Math.round((pd(today)-pd('2027-01-01'))/864e5)+1;
const wk=[0,1,2,3,4,5,6].map(n=>add(monday(today),n)),wkn=wk.reduce((a,d)=>a+count(day(d)),0),wkd=wk.filter(d=>d<=today).length;
const active=ys.filter(([,x])=>count(x)).length,reads=ys.flatMap(([d,x])=>(x.reading||[]).map(r=>({...r,d}))),cre=ys.reduce((a,[,x])=>a+(x.creative||[]).length,0),proj=get('core').projects||[],money=(get('core').money||[]).filter(m=>m.date.startsWith('2027'));
const perM=f=>MN.map((_,i)=>{const p='2027-'+String(i+1).padStart(2,'0');return f(p)});
const sum=(p,f)=>ys.filter(([d])=>d.startsWith(p)).reduce((a,[,x])=>a+f(x),0),ml=MN.map(m=>m[0]);
return hero('My growth','Look how far you bloom in 2027.','')+
`<div class="stats"><div class="stat"><b>${total}</b>habits done</div><div class="stat"><b>${ys.filter(([,x])=>x.h?.[1]).length}</b>exercise sessions</div><div class="stat"><b>${cre}</b>creations</div><div class="stat"><b>${reads.reduce((a,r)=>a+r.pages,0)}</b>pages read</div><div class="stat"><b>${new Set(reads.map(r=>r.book.trim().toLowerCase())).size}</b>books logged</div><div class="stat"><b>${active}</b>active days</div></div>
<div class="card sunbg"><h2>Consistency</h2><div class="ring">${ring(elapsed?Math.round(active/elapsed*100):0,'Daily consistency',86)}<span><b>Daily</b><br>days in 2027 with at least one habit</span></div><div class="ring" style="margin-top:12px">${ring(wkd?Math.round(wkn/(wkd*7)*100):0,'Weekly consistency',86)}<span><b>This week</b><br>Habit check-ins: ${wkn}</span></div></div>
<div class="card tape"><h2>2027 heatmap</h2>${heatmap()}<p class="muted">The brighter and darker the square, the more habits you completed.</p></div>
<div class="card"><h2>Habits by month</h2>${chart(perM(p=>sum(p,count)),ml)}<h3>Each habit</h3>${H.map(([n],i)=>{const c=ys.filter(([,x])=>x.h?.[i]).length;return `<button class="pill" data-a="history" data-i="${i}" style="display:block">${n}<br><span class="muted">${c} days · streak ${hs(i)}</span>${bar(elapsed?c/elapsed*100:0)}</button>`}).join('')}</div>
<div class="card pinkbg"><h2>Reading</h2>${chart(perM(p=>sum(p,x=>(x.reading||[]).reduce((a,r)=>a+r.pages,0))),ml)}<h3>Exercise sessions</h3>${chart(perM(p=>sum(p,x=>x.h?.[1]?1:0)),ml)}<h3>Creative activities</h3>${chart(perM(p=>sum(p,x=>(x.creative||[]).length)),ml)}</div>
<div class="card sunbg"><h2>Projects</h2>${proj.length?proj.map(p=>`<p style="margin:10px 0 4px">${esc(p.name)} <b>${p.pct}%</b></p>${bar(p.pct)}`).join(''):'<p class="muted">Add projects in Goals.</p>'}</div>
<div class="card"><h2>Money</h2>${money.length?[...new Set(money.map(m=>m.cur))].map(c=>['Income','Expense','Savings'].map(t=>`<h3>${t} (${c})</h3>${chart(perM(p=>money.filter(m=>m.cur===c&&m.type===t&&m.date.startsWith(p)).reduce((a,m)=>a+m.amount,0)),ml,v=>v>=1000?Math.round(v/100)/10+'k':Math.round(v))}`).join('')).join(''):'<p class="muted">Your 2027 entries will appear here.</p>'}</div>
<div class="card tape pinkbg"><h2>Monthly achievements</h2>${perM(p=>[p,get('m-'+p).review?.achieved]).filter(a=>a[1]).map(([p,t])=>`<div class="item"><b>${nice(p+'-01',{month:'long'})}</b><br>${esc(t)}</div>`).join('')||'<p class="muted">Fill in your monthly review in Journal.</p>'}</div>`};

V.journal=()=>{let h=hero('My journal','Your words, your story.','')+tabs(jtab,[['reflect','Reflections'],['month','Month'],['books','Books'],['create','Creations'],['words','Words']],'jtab');
const days=allDays().sort((a,b)=>b[0].localeCompare(a[0]));
if(jtab==='reflect')h+=`<div class="card tape sunbg">${field('tday','notes',"Today's reflection",day(today).notes,'Dear diary…')}</div>`+days.filter(([d,x])=>x.notes&&d!==today).map(([d,x])=>`<div class="card"><b>${nice(d)}</b><p style="white-space:pre-wrap">${esc(x.notes)}</p><button data-a="open" data-k="${d}">Open or edit</button></div>`).join('');
if(jtab==='month'){const r=get('m-'+month).review||{};h+=`<div class="row"><button class="ico" data-a="month" data-k="-1" aria-label="Previous month">‹</button><b class="grow" style="text-align:center">${nice(month+'-01',{month:'long',year:'numeric'})}</b><button class="ico" data-a="month" data-k="1" aria-label="Next month">›</button></div><div class="card tape">${[['achieved','Goals achieved'],['missed','Goals not achieved'],['best','Best moments'],['lessons','Lessons learned'],['challenges','Challenges'],['next','Priorities for next month']].map(([k,l])=>field('review',k,l,r[k])).join('')}</div>`}
if(jtab==='books'||jtab==='create'){const key=jtab==='books'?'reading':'creative',l=days.flatMap(([d,x])=>(x[key]||[]).map(r=>({...r,d})));h+=`<button class="pri" data-a="open" data-k="${today}" style="width:100%">+ Log ${jtab==='books'?'reading':'a creation'} on Today</button>`;
if(jtab==='books'){const t={};l.forEach(r=>t[r.book.trim()]=(t[r.book.trim()]||0)+r.pages);h+=Object.entries(t).map(([b,n])=>`<div class="card sunbg"><b> ${esc(b)}</b><br>${n} pages in total</div>`).join('')}
h+=`<div class="card">${l.map(r=>`<div class="item"><b>${nice(r.d,{day:'numeric',month:'short',year:'numeric'})}</b><br>${jtab==='books'?esc(r.book)+' · '+r.pages+' pages':esc(r.type)+' · '+esc(r.text)}</div>`).join('')||'<p class="muted">Nothing yet.</p>'}</div>`}
if(jtab==='words')h+=`<div class="card tape pinkbg"><h2>New vocabulary</h2><form data-f="word"><input name="word" required placeholder="Word" aria-label="Word"><div class="row"><input name="meaning" placeholder="Meaning or example" aria-label="Meaning"></div><button class="pri">+ Add word</button></form>${(get('core').words||[]).map(w=>`<div class="row item"><span class="grow"><b>${esc(w.word)}</b><br>${esc(w.meaning)}</span><button class="ico" data-a="delWord" data-id="${w.id}" aria-label="Delete">${I('x',18)}</button></div>`).join('')}</div>`;
return h};

/* sheets */
function showSheet(fn){sheet=fn;drawSheet()}
function drawSheet(){const m=$('#modal');if(!sheet){m.innerHTML='';return}const was=m.querySelector('.sheet>div'),s=was?.scrollTop||0;m.innerHTML=`<div class="sheet ${was?'':'new'}" data-a="backdrop"><div role="dialog" aria-modal="true">${sheet()}<button data-a="close" style="width:100%;margin-top:12px">Close</button></div></div>`;m.querySelector('.sheet>div').scrollTop=s}
function pillarSheet(i){return()=>{const p=P[i],hab=H.map((h,j)=>[h,j]).filter(([h])=>h[1]===i);return `<h2 class="ih">${I(p.e)} ${p.n}</h2><div class="ring">${ring(pillarPct(i),'Goals achieved',82)}<span>of your goals achieved</span></div>
${field('core','visions.'+i,'My vision note',get('core').visions?.[i],'When I picture this area at the end of 2027…')}
<h3>Objectives</h3>${goals(i).map(g=>`<div class="row"><button class="box ${g.done?'on':''}" data-a="goal" data-i="${i}" data-id="${g.id}" aria-label="Achieved">${g.done?I('check'):''}</button><span style="flex:1">${esc(g.text)}</span><button class="ico" data-a="editGoal" data-i="${i}" data-id="${g.id}" aria-label="Edit">${I('edit',18)}</button><button class="ico" data-a="delGoal" data-i="${i}" data-id="${g.id}" aria-label="Delete">${I('x',18)}</button></div>`).join('')}
<form data-f="goal" data-i="${i}"><div class="row"><input name="text" class="grow" placeholder="New goal" required aria-label="New goal"><button class="pri">Add</button></div></form>
<h3>Habits</h3>${hab.length?hab.map(([h,j])=>`<button class="pill" data-a="history" data-i="${j}">${h[0]} · ${I('flame',16)} ${hs(j)}</button>`).join(''):'<p class="muted">No daily habit here. Your goals track this pillar.</p>'}
${i===5?'<button data-a="jump" data-k="money">Open money tracker</button>':''}${i===4?'<button data-a="jump" data-k="projects">Open projects</button>':''}`}}
let calM=null;
function historySheet(i){calM=today.slice(0,7);return()=>{const first=(pd(calM+'-01').getDay()+6)%7,n=new Date(+calM.slice(0,4),+calM.slice(5),0).getDate(),done=allDays().filter(([,x])=>x.h?.[i]).map(a=>a[0]).sort();
let best=0,run=0,prev='';done.forEach(d=>{run=prev&&add(prev,1)===d?run+1:1;prev=d;best=Math.max(best,run)});
return `<h2>${H[i][0]}</h2><div class="stats"><div class="stat"><b>${hs(i)}</b>current streak</div><div class="stat"><b>${best}</b>best streak</div><div class="stat"><b>${done.length}</b>days done</div></div><div class="row"><button class="ico" data-a="cal" data-k="-1" aria-label="Previous month">‹</button><b class="grow" style="text-align:center">${nice(calM+'-01',{month:'long',year:'numeric'})}</b><button class="ico" data-a="cal" data-k="1" aria-label="Next month">›</button></div><div class="cal">${['M','T','W','T','F','S','S'].map(d=>`<b>${d}</b>`).join('')}${'<span class="x"></span>'.repeat(first)}${Array.from({length:n},(_,d)=>`<span class="${day(calM+'-'+String(d+1).padStart(2,'0')).h?.[i]?'on':''}">${d+1}</span>`).join('')}</div>`}}
let persisted=false,offlineReady=false,installEvt=null,reg=null,page='';
const standalone=()=>matchMedia('(display-mode: standalone)').matches;
const lastBackup=()=>{try{return localStorage.getItem('bloomLastBackup')}catch(e){return null}};
const last=()=>lastBackup()?nice(lastBackup(),{day:'numeric',month:'long',year:'numeric'}):S('Jamais','Never');
const modeName=m=>({system:S('Système','System'),light:S('Clair','Light'),dark:S('Sombre','Dark')})[m];
const row=(p,icon,title,sub)=>`<button class="srow" data-a="page" data-k="${p}"><span class="sic">${I(icon,20)}</span><span class="st"><b>${title}</b><small>${sub}</small></span>${I('chev',18)}</button>`;
const group=(t,rows)=>`<h3 class="sh">${t}</h3><div class="sgroup">${rows}</div>`;
const act=(a,icon,title,sub)=>`<button class="srow" data-a="${a}"><span class="sic">${I(icon,20)}</span><span class="st"><b>${title}</b><small>${sub}</small></span></button>`;
const pick=(a,k,on,label,extra='')=>`<button class="srow" data-a="${a}" data-k="${k}" role="radio" aria-checked="${on}"><span class="radio ${on?'on':''}"></span><span class="st"><b>${label}</b>${extra}</span></button>`;
const PAGES={
'':()=>group(S('Préférences','Preferences'),row('look','palette',S('Apparence','Appearance'),THEMES[theme].n+' · '+modeName(mode))+row('language','globe',S('Langue','Language'),S('Français','English')))
 +group(S('Mes données','My data'),row('backup','download',S('Sauvegarde','Backup'),S('Dernière : ','Last: ')+last())+row('restore','upload',S('Restauration','Restore'),S('Importer une sauvegarde','Import a backup'))+row('reset','trash',S('Réinitialisation','Reset'),S('Effacer le planificateur','Erase the planner')))
 +group('Application',row('install','phone','Installation',standalone()?S('Installée','Installed'):S('Ajouter au téléphone','Add to your phone'))+row('storage','shield',S('Hors connexion et stockage','Offline and storage'),offlineReady?S('Prête hors connexion','Ready offline'):S('Préparation…','Preparing…'))+row('about','info',S('À propos','About'),'BLOOM 2027')),
look:()=>group(S('Affichage','Display'),['system','light','dark'].map(m=>pick('mode',m,m===mode,modeName(m),m==='system'?`<small>${S('Suit le réglage du téléphone','Follows your phone setting')}</small>`:'')).join(''))
 +group(S('Couleurs','Colours'),Object.entries(THEMES).map(([k,t])=>pick('theme',k,k===theme,t.n,`<span class="sw">${[0,2,3,4].map(i=>`<i style="background:${t.l[i]}"></i>`).join('')}</span>`)).join('')),
language:()=>group(S('Langue de l’application','App language'),pick('lang','fr',LANG==='fr','Français')+pick('lang','en',LANG==='en','English'))+`<p class="muted">${S('Tes textes restent tels que tu les as écrits.','Your own text stays exactly as you wrote it.')}</p>`,
backup:()=>group(S('Dernière sauvegarde : ','Last backup: ')+last(),act('share','share',S('Partager la sauvegarde','Share the backup'),S('Vers Drive, e-mail ou WhatsApp','To Drive, email or WhatsApp'))+act('export','download',S('Télécharger','Download'),S('Dans les Téléchargements du téléphone','To your phone’s Downloads')))+`<p class="muted">${S('Tes données sont enregistrées automatiquement sur ce téléphone. La sauvegarde est une copie de secours.','Your data is saved automatically on this phone. A backup is a safety copy.')}</p>`,
restore:()=>`<div class="sgroup pad"><label for="imp">${S('Choisir un fichier de sauvegarde','Choose a backup file')}</label><input type="file" id="imp" accept=".json,.txt,application/json,text/plain"><label for="paste">${S('Ou coller son texte','Or paste its text')}</label><textarea id="paste"></textarea><button data-a="importText" style="width:100%">${S('Importer le texte','Import the text')}</button></div>`+(safety?group(S('Annuler','Undo'),act('undo','undo',S('Revenir en arrière','Go back'),S('Avant le dernier import ou effacement','Before the last import or reset'))):''),
reset:()=>group(S('Attention','Careful'),act('askReset','trash',S('Tout effacer','Erase everything'),S('Une confirmation sera demandée','You will be asked to confirm'))),
install:()=>`<div class="sgroup pad">${standalone()?S('BLOOM est installée sur ce téléphone.','BLOOM is installed on this phone.'):installEvt?`<button class="pri" data-a="install" style="width:100%">${S('Installer BLOOM','Install BLOOM')}</button>`:S('Dans le menu de Chrome, choisis « Installer l’application » ou « Ajouter à l’écran d’accueil ».','In the Chrome menu, choose “Install app” or “Add to Home screen”.')}</div>`,
storage:()=>`<div class="sgroup pad"><p><b>${S('Hors connexion','Offline')}</b><br>${offlineReady?S('Prête à fonctionner sans Internet.','Ready to work without internet.'):S('Préparation en cours…','Still preparing…')}</p><p><b>${S('Stockage','Storage')}</b><br>${persisted?S('Protégé contre le nettoyage automatique.','Protected from automatic clean-up.'):S('Non garanti : sauvegarde régulièrement.','Not guaranteed: back up regularly.')}</p></div>`,
about:()=>`<div class="sgroup pad"><p><b>BLOOM 2027</b><br>${S('Mon année, ma croissance.','My year, my growth.')}</p><p class="muted">${S('Version bêta. Aucune donnée n’est envoyée sans ton action.','Beta version. No data is sent without your action.')}</p></div>`};
const TITLES={'':S('Paramètres','Settings'),look:S('Apparence','Appearance'),language:S('Langue','Language'),backup:S('Sauvegarde','Backup'),restore:S('Restauration','Restore'),reset:S('Réinitialisation','Reset'),install:'Installation',storage:S('Stockage','Storage'),about:S('À propos','About')};
let backTo='home';
function openPage(p){if(view!=='settings')backTo=view;view='settings';page=p;sheet=null;history.pushState({s:p},'');render();drawSheet();scrollTo(0,0);enter()}
addEventListener('popstate',e=>{if(e.state&&e.state.s!==undefined){view='settings';page=e.state.s}else if(view==='settings')view=backTo;sheet=null;render();drawSheet();scrollTo(0,0)});
const weeklySheet=()=>`<h2>Time to back up</h2><p>Tap the button, choose <b>Drive</b>, then confirm.</p><p class="muted">Last backup: ${lastBackup()?nice(lastBackup()):'never'}</p><button class="pri" data-a="share" style="width:100%"> Back up to Drive</button><button data-a="export" style="width:100%;margin-top:8px"> Download instead</button><button data-a="later" style="width:100%;margin-top:8px">Later</button>`;
function weeklyCheck(){let later=null;try{later=localStorage.getItem('bloomLater')}catch(e){}
 if(sheet||later===today||!Object.keys(docs).length)return;const l=lastBackup();if(!l||add(l,7)<=today)showSheet(weeklySheet)}
function snooze(){try{localStorage.setItem('bloomLater',today)}catch(e){}}
function ask(title,fields,done){showSheet(()=>`<h2>${title}</h2><form data-f="ask">${fields}<button class="pri" style="width:100%;margin-top:12px">Save</button></form>`);ask.done=done}
function confirmBox(text,yes){showSheet(()=>`<h2>Are you sure?</h2><p>${text}</p><button class="pri" data-a="yes" style="width:100%">Yes, continue</button>`);confirmBox.yes=yes}

function render(){$('#app').innerHTML=view==='settings'?`<header class="shead"><button class="ico" data-a="back" aria-label="${S('Retour','Back')}">${I('back')}</button><h2>${TITLES[page]}</h2></header><div>${PAGES[page]()}</div>`
:`<header><div class="logo"><span class="mark">${I('flower',22)}</span> BLOOM 2027<small>${S('Mon année, ma croissance.','My year, my growth.')}</small></div><button class="ico" data-a="settings" aria-label="${S('Paramètres','Settings')}">${I('gear')}</button></header>`+V[view]();
$('#nav').innerHTML=[['home','home',S('ACCUEIL','HOME')],['today','sun',S('AUJOURD’HUI','TODAY')],['goals','target',S('OBJECTIFS','GOALS')],['progress','chart',S('PROGRÈS','PROGRESS')],['journal','book','JOURNAL']].map(([k,e,l])=>`<button data-a="nav" data-k="${k}" class="${view===k?'on':''}"><span aria-hidden="true">${I(e,22)}</span>${l}</button>`).join('')}
function enter(){const a=$('#app');a.classList.remove('enter');void a.offsetWidth;a.classList.add('enter');clearTimeout(enter.t);enter.t=setTimeout(()=>a.classList.remove('enter'),1600)}
function refresh(){const y=scrollY;render();drawSheet();scrollTo(0,y)}
function toast(t){const e=$('#toast');e.innerHTML=`<div>${esc(t)}</div>`;clearTimeout(toast.t);toast.t=setTimeout(()=>e.innerHTML='',2800)}
function sparkle(x,y,n){for(let i=0;i<n;i++){const s=document.createElement('span');s.className='spark';s.textContent=['✿','★','✦','❀'][i%4];s.style.cssText=`left:${x}px;top:${y}px;color:${i%2?'var(--coral)':'var(--sun)'};--x:${(Math.random()-.5)*220}px;--y:${(Math.random()-.8)*200}px`;document.body.append(s);setTimeout(()=>s.remove(),1000)}}

const backupText=()=>JSON.stringify({app:'BLOOM2027',version:1,exported:new Date().toISOString(),docs},null,1);
function backedUp(){try{localStorage.setItem('bloomLastBackup',today)}catch(e){}if(sheet===weeklySheet)sheet=null}
function exportData(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([backupText()],{type:'application/json'}));a.download='bloom2027-backup-'+today+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),10000);backedUp();toast('Saved to Downloads');refresh()}
async function shareData(){const file=new File([backupText()],'bloom2027-backup-'+today+'.txt',{type:'text/plain'});
 if(!navigator.canShare?.({files:[file]})){toast('Sharing unavailable: use Download');return}
 try{await navigator.share({files:[file],title:'BLOOM 2027 backup'});backedUp();refresh()}catch(e){}}
function importData(text){let b;try{b=JSON.parse(text);if(b.app!=='BLOOM2027'||!b.docs||!Object.values(b.docs).every(d=>d&&typeof d.v==='object'))throw 0}catch(e){toast('That is not a BLOOM 2027 backup.');return}
 confirmBox('This replaces everything in your planner with the backup.',()=>{replaceAll(b.docs);toast('Backup restored')})}
function replaceAll(n){const t=Date.now();safety=JSON.parse(JSON.stringify(docs));idbPut('_safety',safety);new Set([...Object.keys(docs),...Object.keys(n)]).forEach(k=>{if(!/^(core|[mw]-[\d-]+)$/.test(k))return;docs[k]={t,v:n[k]?.v||{}};store(k)})}

const editWeek=fn=>edit('w-'+week.slice(0,4),y=>{const w=y[week]??={};w.tasks??=[];fn(w)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const{a,k,id}=b.dataset,i=+b.dataset.i;
if(a==='backdrop'){if(e.target===b){if(sheet===weeklySheet)snooze();sheet=null;drawSheet()}return}
if(a==='nav'){view=k;sheet=null;if(k==='today')sel=today;render();drawSheet();scrollTo(0,0);enter();return}
if(a==='close'){if(sheet===weeklySheet)snooze();sheet=null;refresh();return}
if(a==='pillar'){showSheet(pillarSheet(i));return}
if(a==='history'){showSheet(historySheet(i));return}
if(a==='cal'){const d=pd(calM+'-01');d.setMonth(d.getMonth()+ +k);calM=iso(d).slice(0,7);drawSheet();return}
if(a==='settings'){openPage('');return}
if(a==='page'){openPage(k);return}
if(a==='back'){history.back();return}
if(a==='theme'){theme=k;keep('bloomTheme',k);applyTheme();refresh();return}
if(a==='mode'){mode=k;keep('bloomMode',k);applyTheme();refresh();return}
if(a==='lang'){if(k!==LANG){keep('bloomLang',k);try{sessionStorage.setItem('bloomOpen','language')}catch(e){}location.reload()}return}
if(a==='export'){exportData();return}
if(a==='share'){shareData();return}
if(a==='later'){snooze();sheet=null;refresh();return}
if(a==='undo'){const old=safety;confirmBox('Go back to how things were before the last import or reset?',()=>{replaceAll(old);toast('Data restored')});return}
if(a==='install'){installEvt.prompt();installEvt=null;refresh();return}
if(a==='update'){updating=true;reg.waiting?.postMessage('skip');return}
if(a==='importText'){importData($('#paste').value);return}
if(a==='askReset'){confirmBox('All your habits, notes, goals, projects and money entries will be erased. Export a backup first if you may want them.',()=>{replaceAll({});toast('Fresh page')});return}
if(a==='yes'){sheet=null;confirmBox.yes();refresh();return}
const r=b.getBoundingClientRect(),cx=r.x+r.width/2,cy=r.y;
if(a==='habit'){let on,n;editDay(sel,x=>{on=x.h[i]=x.h[i]?0:1;n=count(x)});refresh();if(on){sparkle(cx,cy,n===7?26:8);const s=hs(i);toast(n===7?'All 7 done! You bloomed today':[3,7,14,30,60,100,200,365].includes(s)&&sel===today?`${s}-day streak!`:'Lovely, one more petal')}return}
if(a==='top')editDay(sel,x=>{if(x.top[i].t){x.top[i].done=!x.top[i].done;if(x.top[i].done)sparkle(cx,cy,8)}else toast('Write the priority first')});
else if(a==='day'){sel=+k?add(sel,+k):today}
else if(a==='delDay')editDay(sel,x=>x[k]=x[k].filter(s=>s.id!==id));
else if(a==='gtab')gtab=k; else if(a==='jtab')jtab=k;
else if(a==='week')week=add(week,+k);
else if(a==='month'){const d=pd(month+'-01');d.setMonth(d.getMonth()+ +k);month=iso(d).slice(0,7)}
else if(a==='task')editWeek(w=>{const t=w.tasks.find(t=>t.id===id);t.done=!t.done;if(t.done)sparkle(cx,cy,8)});
else if(a==='delTask')editWeek(w=>w.tasks=w.tasks.filter(t=>t.id!==id));
else if(a==='editTask'){const t=get('w-'+week.slice(0,4))[week].tasks.find(t=>t.id===id);ask('Edit task',`<input name="text" required value="${esc(t.text)}" aria-label="Task">`,f=>editWeek(w=>w.tasks.find(t=>t.id===id).text=f.text));return}
else if(a==='goal')editGoals(i,l=>{const g=l.find(g=>g.id===id);g.done=!g.done;if(g.done){sparkle(cx,cy,14);toast('Goal achieved!')}});
else if(a==='delGoal'){const back=pillarSheet(i);confirmBox('Delete this goal?',()=>{editGoals(i,l=>l.splice(l.findIndex(g=>g.id===id),1));sheet=back});return}
else if(a==='editGoal'){const g=goals(i).find(g=>g.id===id);ask('Edit goal',`<textarea name="text" required aria-label="Goal">${esc(g.text)}</textarea>`,f=>{editGoals(i,l=>l.find(g=>g.id===id).text=f.text);sheet=pillarSheet(i)});return}
else if(a==='editProj'){const p=(get('core').projects||[]).find(p=>p.id===id)||{};ask(id?'Edit project':'New project',`<label>Name</label><input name="name" required value="${esc(p.name)}"><label>Description</label><textarea name="desc">${esc(p.desc)}</textarea><label>Deadline</label><input type="date" name="deadline" value="${p.deadline||''}"><label>Priority</label><select name="priority">${['High','Medium','Low'].map(x=>`<option ${(p.priority||'Medium')===x?'selected':''}>${x}</option>`).join('')}</select>`,f=>edit('core',c=>{c.projects??=[];const o=c.projects.find(p=>p.id===id);o?Object.assign(o,f):c.projects.push({id:uid(),pct:0,...f})}));return}
else if(a==='delProj'){confirmBox('Delete this project?',()=>edit('core',c=>c.projects=c.projects.filter(p=>p.id!==id)));return}
else if(a==='delMoney'){confirmBox('Delete this entry?',()=>edit('core',c=>c.money=c.money.filter(p=>p.id!==id)));return}
else if(a==='delWord')edit('core',c=>c.words=c.words.filter(p=>p.id!==id));
else if(a==='open'){sel=k;view='today';scrollTo(0,0)}
else if(a==='jump'){gtab=k;view='goals';sheet=null;scrollTo(0,0)}
refresh();if(['gtab','jtab','day','week','month','open','jump'].includes(a))enter()});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('g[data-a]')){e.preventDefault();showSheet(pillarSheet(+e.target.dataset.i))}});

document.addEventListener('submit',e=>{e.preventDefault();const form=e.target,t=form.dataset.f,f=Object.fromEntries(new FormData(form));for(const k in f)f[k]=f[k].trim();
if(Object.entries(f).some(([k,v])=>['text','name','book','word'].includes(k)&&!v)){toast('Please write something first');return}
if(t==='ask'){sheet=null;ask.done(f)}
if(t==='sched')editDay(sel,x=>{x.sched.push({id:uid(),...f});x.sched.sort((a,b)=>a.time.localeCompare(b.time))});
if(t==='reading'){const pages=Math.round(+f.pages);if(!(pages>0))return;editDay(sel,x=>x.reading.push({id:uid(),book:f.book,pages}));toast('Pages logged')}
if(t==='creative'){editDay(sel,x=>x.creative.push({id:uid(),...f}));toast('Beautiful creation')}
if(t==='task')editWeek(w=>w.tasks.push({id:uid(),...f,day:+f.day,done:false}));
if(t==='money'){const amount=+f.amount;if(!(amount>0))return;edit('core',c=>{c.cur=f.cur;(c.money??=[]).push({id:uid(),...f,amount})});toast('Recorded')}
if(t==='goal')editGoals(+form.dataset.i,l=>l.push({id:uid(),text:f.text,done:false}));
if(t==='word')edit('core',c=>(c.words??=[]).unshift({id:uid(),...f}));
refresh()});

document.addEventListener('input',e=>{const el=e.target,{k,p,top,proj}=el.dataset,v=el.value;
if(top!==undefined)editDay(sel,x=>x.top[top].t=v);
else if(proj){edit('core',c=>c.projects.find(x=>x.id===proj).pct=+v);$('#pl'+proj).textContent=v;el.closest('.card').querySelector('.bar i').style.width=v+'%'}
else if(k==='day')editDay(sel,x=>x[p]=v);else if(k==='tday')editDay(today,x=>x[p]=v);
else if(k==='week')editWeek(w=>w[p]=v);
else if(k==='review')edit('m-'+month,m=>(m.review??={})[p]=v);
else if(k==='core'){const[a,b]=p.split('.');edit('core',c=>{if(b===undefined)c[a]=v;else(c[a]??={})[b]=v})}});
document.addEventListener('change',e=>{if(e.target.dataset.proj&&+e.target.value===100){toast('Project complete!');const r=e.target.getBoundingClientRect();sparkle(r.right-20,r.y,24)}
if(e.target.id==='imp'&&e.target.files[0])e.target.files[0].text().then(importData)});
function newDay(){const n=iso(new Date());if(n!==today){if(sel===today)sel=n;today=n;week=monday(n);month=n.slice(0,7);refresh()}}
document.addEventListener('visibilitychange',async()=>{if(!document.hidden&&db){await load();newDay();weeklyCheck();if(!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))refresh()}});setInterval(newDay,60000);
$('#petals').innerHTML=Array.from({length:10},(_,i)=>`<span style="left:${i*10+3}%;font-size:${12+i%3*5}px;color:${i%2?'var(--coral)':'var(--sun)'};animation-duration:${9+i%4*3}s;animation-delay:${i*1.3}s">${['✿','★','❀','✦'][i%4]}</span>`).join('');
let updating=false;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;if(view==='settings')refresh()});
addEventListener('appinstalled',()=>toast('BLOOM is installed'));
function offerUpdate(){if($('#upd'))return;const b=document.createElement('button');b.id='upd';b.className='pri';b.dataset.a='update';b.textContent=' New version — update';b.style.cssText='position:fixed;left:16px;right:16px;bottom:96px;z-index:25';document.body.append(b)}
async function startSW(){if(!('serviceWorker' in navigator))return;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(updating)location.reload()});
 reg=await navigator.serviceWorker.register('sw.js');
 const watch=w=>w&&w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)offerUpdate()});
 if(reg.waiting&&navigator.serviceWorker.controller)offerUpdate();watch(reg.installing);reg.addEventListener('updatefound',()=>watch(reg.installing));
 await navigator.serviceWorker.ready;offlineReady=true;if(view==='settings')refresh()}
(async()=>{try{db=await openDB();await load()}catch(e){$('#app').innerHTML='<div class="hero"><h1>Storage unavailable</h1><p>Open BLOOM in Chrome, not in incognito, and try again.</p></div>';return}
 render();enter();weeklyCheck();try{if(sessionStorage.getItem('bloomOpen')){sessionStorage.removeItem('bloomOpen');openPage('language')}}catch(e){}
 startSW().catch(()=>{});
 try{persisted=await navigator.storage.persisted()||await navigator.storage.persist()}catch(e){}})();

document.head.insertAdjacentHTML('beforeend',`<style>
a.remind{display:flex;align-items:center;justify-content:center;min-height:44px;margin:0 0 10px;border-radius:99px;background:var(--butter);border:2px solid var(--sun);color:var(--ink);font-weight:800;text-decoration:none}
#count{margin-top:12px;position:relative}.cd-t{font:600 21px Caveat,cursive}
.cd{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:6px 0}
.cd div{background:var(--cream);border:2px solid var(--card);border-bottom:5px solid var(--coral);border-radius:18px;padding:9px 2px;text-align:center;box-shadow:0 5px 12px color-mix(in srgb,var(--coral) 21%,transparent)}
.cd div:nth-child(even){background:var(--butter);border-bottom-color:var(--sun)}
.cd b{display:block;font:700 27px Fraunces,serif;font-variant-numeric:tabular-nums}.cd span{font-size:11px;font-weight:800}
.cd b.tic{animation:tic .4s}@keyframes tic{from{transform:translateY(-6px);opacity:.3}}
</style>`);

}else{
const OTHER=[["Spend time with God every day", "Pray daily", "Read and meditate on the Bible", "Develop a deeper relationship with God", "Grow in spiritual discipline", "Participate in church and Christian community activities"], ["Exercise for at least 30 minutes every day", "Practice Pilates, running, walking or stretching", "Improve my physical endurance", "Take care of my body", "Choose consistency over perfection"], ["Read at least 10 pages every day", "Explore literature, economics, philosophy, personal development and Christian books", "Keep a reading journal", "Learn new vocabulary", "Develop my general knowledge"], ["Complete one creative activity every day", "Write, sing, draw, knit, photograph, design or code", "Develop my writing skills", "Experiment with new artistic activities", "Make creativity part of everyday life"], ["Make steady progress in economics and management", "Work on one academic or personal project every day", "Improve economics, finance, statistics and management knowledge", "Develop digital skills", "Improve my English", "Prepare for academic and professional opportunities"], ["Develop sustainable sources of income", "Explore digital services and business opportunities", "Work on my business projects and reflect on their future", "Improve communication, marketing and business skills", "Learn to budget, save and manage money", "Build financial independence progressively"], ["Spend meaningful time with family and friends", "Discover new experiences", "Protect my mental space and peace", "Reduce unnecessary social media", "Avoid compulsive scrolling", "Make time for rest, outdoors and relationships"]];

const P=[
{n:'Foi & croissance spirituelle',s:'Foi',e:'cross',c:'var(--baby)',g:['Passer du temps avec Dieu chaque jour','Prier chaque jour','Lire et méditer la Bible','Approfondir ma relation avec Dieu','Grandir en discipline spirituelle','Participer à la vie de l’église et de la communauté chrétienne']},
{n:'Santé & forme',s:'Santé',e:'heart',c:'var(--sun)',g:['Faire au moins 30 minutes d’exercice chaque jour','Pratiquer le Pilates, la course, la marche ou les étirements','Améliorer mon endurance','Prendre soin de mon corps','Préférer la régularité à la perfection']},
{n:'Lecture & croissance intellectuelle',s:'Lecture',e:'book',c:'var(--blush)',g:['Lire au moins 10 pages par jour','Explorer la littérature, l’économie, la philosophie, le développement personnel et les livres chrétiens','Tenir un journal de lecture','Apprendre du vocabulaire','Développer ma culture générale']},
{n:'Créativité & expression personnelle',s:'Créativité',e:'brush',c:'var(--coral)',g:['Faire une activité créative chaque jour','Écrire, chanter, dessiner, tricoter, photographier, designer ou coder','Développer mon écriture','Essayer de nouvelles activités artistiques','Faire de la créativité une partie de mon quotidien']},
{n:'Excellence académique & compétences',s:'Études',e:'cap',c:'var(--butter)',g:['Progresser régulièrement en économie et gestion','Avancer chaque jour sur un projet académique ou personnel','Approfondir l’économie, la finance, les statistiques et la gestion','Développer mes compétences numériques','Améliorer mon anglais','Préparer mes opportunités académiques et professionnelles']},
{n:'Entrepreneuriat & indépendance financière',s:'Affaires',e:'bulb',c:'var(--sun)',g:['Développer des sources de revenus durables','Explorer les services numériques et les opportunités d’affaires','Travailler sur mes projets d’entreprise et réfléchir à leur avenir','Améliorer ma communication, mon marketing et mes compétences en affaires','Apprendre à budgétiser, épargner et gérer l’argent','Construire progressivement mon indépendance financière']},
{n:'Vie personnelle, relations & paix',s:'Paix',e:'leaf',c:'var(--baby)',g:['Passer des moments précieux avec ma famille et mes amis','Découvrir de nouvelles expériences','Protéger mon espace mental et ma paix','Réduire les réseaux sociaux inutiles','Éviter le défilement compulsif','Prendre du temps pour le repos, le plein air et les relations']}];
const L={Income:'Revenu',Expense:'Dépense',Savings:'Épargne',High:'haute',Medium:'moyenne',Low:'basse',Task:'Tâche','Academic work':'Travail académique','Personal project':'Projet personnel','Creative activity':'Activité créative',Writing:'Écriture',Singing:'Chant',Drawing:'Dessin',Knitting:'Tricot',Photography:'Photographie',Design:'Design',Coding:'Code',Other:'Autre'};
const fr=x=>L[x]||x,opt=(x,sel)=>`<option value="${x}" ${sel?'selected':''}>${fr(x)}</option>`;
const H=[['Passer du temps avec Dieu',0],['Faire 30 minutes d’exercice',1],['Lire au moins 10 pages',2],['Faire une activité créative',3],['Avancer un projet académique ou personnel',4],['Apprendre quelque chose ou pratiquer l’anglais',4],['Réduire le temps d’écran inutile',6]];
const QUOTES=['Les petits pas font aussi fleurir un jardin.','La régularité compte plus que la perfection.','Commence en douceur, recommence s’il le faut.','Ton rythme est permis. Continue d’avancer.','Une page, une prière, un pas.','Tu peux fleurir tout en étant en construction.','Le repos fait aussi partie de la croissance.'];
const MN=['Janv','Févr','Mars','Avr','Mai','Juin','Juil','Août','Sept','Oct','Nov','Déc'];
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d||1)};
const add=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return iso(d)};
const monday=s=>add(s,-((pd(s).getDay()+6)%7));
const nice=(s,o)=>pd(s).toLocaleDateString('fr-FR',o||{weekday:'long',day:'numeric',month:'long',year:'numeric'});
let today=iso(new Date()),sel=today,week=monday(today),month=today.slice(0,7),view='home',gtab='pillars',jtab='reflect',sheet=null;

/* storage: IndexedDB, one record per key. Database name and version must never change destructively. */
let docs={},db=null,safety=null;
const openDB=()=>new Promise((ok,ko)=>{const r=indexedDB.open('bloom2027',1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('docs'))r.result.createObjectStore('docs')};r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)});
const readAll=()=>new Promise((ok,ko)=>{const t=db.transaction('docs'),o={},c=t.objectStore('docs').openCursor();c.onsuccess=()=>{const x=c.result;if(x){o[x.key]=x.value;x.continue()}};t.oncomplete=()=>ok(o);t.onerror=()=>ko(t.error)});
function idbPut(k,v){const fail=()=>toast(' Enregistrement impossible. Exporte une sauvegarde.');try{const t=db.transaction('docs','readwrite');t.objectStore('docs').put(v,k);t.onabort=t.onerror=fail}catch(e){fail()}}
async function load(){const all=await readAll();safety=all._safety||null;delete all._safety;docs=all}
const get=k=>docs[k]?.v||{};
function edit(k,fn){const v=JSON.parse(JSON.stringify(get(k)));fn(v);docs[k]={t:Date.now(),v};store(k)}
function store(k){idbPut(k,docs[k])}
const day=d=>get('m-'+d.slice(0,7)).days?.[d]||{};
function editDay(d,fn){edit('m-'+d.slice(0,7),m=>{m.days??={};const x=m.days[d]??={};x.h??=[0,0,0,0,0,0,0];x.top??=[{t:''},{t:''},{t:''}];x.sched??=[];x.reading??=[];x.creative??=[];fn(x)})}
const allDays=()=>Object.keys(docs).filter(k=>k.startsWith('m-')).flatMap(k=>Object.entries(get(k).days||{}));
const yearDays=()=>allDays().filter(([d])=>d.startsWith('2027'));
const count=x=>(x.h||[]).filter(Boolean).length;
const goals=i=>(get('core').goals?.[i]||P[i].g.map((t,j)=>({id:i+'-'+j,text:t,done:false}))).map(g=>{const j=OTHER[i].indexOf(g.text);return j<0?{...g}:{...g,text:P[i].g[j]}});
const editGoals=(i,fn)=>edit('core',c=>{c.goals??={};c.goals[i]??=goals(i);fn(c.goals[i])});
function streak(test){let d=today,n=0;if(!test(day(d)))d=add(d,-1);while(test(day(d))){n++;d=add(d,-1)}return n}
const hs=i=>streak(x=>x.h?.[i]);
const overall=()=>yearDays().reduce((a,[,x])=>a+count(x),0);

function ring(pct,label,size=96){const r=40,c=2*Math.PI*r;return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" role="img" aria-label="${label} ${pct} %" style="flex:none"><circle cx="50" cy="50" r="${r}" fill="var(--cream)" stroke="var(--baby)" stroke-width="12"/><circle class="arc" cx="50" cy="50" r="${r}" fill="none" stroke="var(--coral)" stroke-width="12" stroke-linecap="${pct?'round':'butt'}" stroke-dasharray="${c*pct/100} ${c}" transform="rotate(-90 50 50)"/><text x="50" y="57" text-anchor="middle" style="font:700 ${pct%1?17:21}px Fraunces,serif;fill:var(--ink)">${pct}%</text></svg>`}
const bar=p=>`<div class="bar"><i style="width:${Math.min(100,p)}%"></i></div>`;
function chart(vals,labels,fmt=v=>v){const max=Math.max(1,...vals),w=320/vals.length;return `<svg class="chart" viewBox="0 0 320 130" role="img" aria-label="${labels.map((l,i)=>l+' '+vals[i]).join(', ')}">${vals.map((v,i)=>{const h=v/max*88,x=i*w+w*.14;return `<rect x="${x}" y="${108-Math.max(h,3)}" width="${w*.72}" height="${Math.max(h,3)}" rx="4" fill="${v?(i%2?'var(--sun)':'var(--coral)'):'var(--blush)'}"/>${v?`<text x="${x+w*.36}" y="${103-h}" text-anchor="middle">${fmt(v)}</text>`:''}<text x="${x+w*.36}" y="124" text-anchor="middle">${labels[i]}</text>`}).join('')}</svg>`}
function pillarPct(i){const g=goals(i);return g.length?Math.round(g.filter(x=>x.done).length/g.length*100):0}

function wheel(){const pt=(a,r)=>[(180+r*Math.cos(a)).toFixed(1),(180+r*Math.sin(a)).toFixed(1)].join(' ');
 return `<svg class="wheel" viewBox="0 0 360 360" role="group" aria-label="Roue de vision">${P.map((p,i)=>{const a=-Math.PI/2+i*2*Math.PI/7-Math.PI/7,b=a+2*Math.PI/7,m=(a+b)/2;const[x,y]=pt(m,112).split(' ').map(Number);
 return `<g data-a="pillar" data-i="${i}" role="button" tabindex="0" aria-label="${p.n}" style="color:var(--${/sun|coral/.test(p.c)?'on':'ink'})"><path d="M${pt(a,58)}L${pt(a,150)}Q${pt(m,195)} ${pt(b,150)}L${pt(b,58)}A58 58 0 0 0 ${pt(a,58)}Z" fill="${p.c}" stroke="var(--cream)" stroke-width="6" stroke-linejoin="round"/>${I(p.e,26,`x="${x-13}" y="${y-32}"`)}<text x="${x}" y="${y+15}" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">${p.s}</text><text x="${x}" y="${y+29}" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${pillarPct(i)}%</text></g>`}).join('')}<circle cx="180" cy="180" r="50" fill="var(--sun)" stroke="var(--card)" stroke-width="6"/><text x="180" y="177" text-anchor="middle" style="font:700 17px Fraunces,serif;fill:var(--on)">Mon 2027</text><text x="180" y="197" text-anchor="middle" style="font:600 17px Caveat,cursive;fill:var(--on)">fleurir</text></svg>`}

const hero=(t,s,d='')=>`<div class="hero"><span class="deco" aria-hidden="true">${I('flower',78)}</span><h1>${t}</h1>${s.startsWith('<div')?s:`<p>${s}</p>`}</div>`;
const tabs=(cur,list,a)=>`<div class="tabs">${list.map(([k,l])=>`<button data-a="${a}" data-k="${k}" class="${cur===k?'on':''}">${l}</button>`).join('')}</div>`;
const field=(k,path,label,val,ph='')=>`<label for="${path}">${label}</label><textarea id="${path}" data-k="${k}" data-p="${path}" placeholder="${ph}">${esc(val)}</textarea>`;

const NEWYEAR=new Date(2027,0,1).getTime();
function timeLeft(){const s=Math.max(0,Math.floor((NEWYEAR-Date.now())/1000));return[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60]}
function countdown(){return `<div id="count" role="timer" aria-label="Temps restant avant 2027"><div class="cd-t">Plus que…</div><div class="cd">${timeLeft().map((v,i)=>`<div><b id="cd${i}">${String(v).padStart(2,'0')}</b><span>${['jours','heures','minutes','secondes'][i]}</span></div>`).join('')}</div><div class="cd-t">avant 2027</div></div>`}
setInterval(()=>{if(!$('#count'))return;if(Date.now()>=NEWYEAR){newDay();refresh();return}
 timeLeft().forEach((v,i)=>{const e=$('#cd'+i),t=String(v).padStart(2,'0');if(e&&e.textContent!==t){e.textContent=t;e.classList.remove('tic');void e.offsetWidth;e.classList.add('tic')}})},1000);
function calLink(d,item){const[h,m]=item.time.split(':').map(Number),a=pd(d);a.setHours(h,m,0,0);const b=new Date(a.getTime()+18e5),p=n=>String(n).padStart(2,'0'),f=x=>iso(x).replace(/-/g,'')+'T'+p(x.getHours())+p(x.getMinutes())+'00';
 return 'https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:item.text,dates:f(a)+'/'+f(b),ctz:Intl.DateTimeFormat().resolvedOptions().timeZone,details:'Rappel depuis BLOOM 2027'})}
const THEMES={rose:{n:S('Rose Soleil','Sunny Rose'),l:['#F7C6D9','#FCE4EC','#F9E7A0','#FFD34E','#F27F91','#FFF9F2','#49383D','#C9485F'],d:['#5A3546','#3A2731','#4A3F22','#FFD34E','#F27F91','#1C1619','#FBEFF2','#FFC1CC']},
vert:{n:S('Vert Pastel & Pêche','Sage & Peach'),l:['#C7E3C2','#E7F3E3','#FFE0C4','#FFB877','#74B383','#FFF8F1','#2F3E33','#3F7A52'],d:['#2F4A35','#233328','#4D3624','#FFB877','#74B383','#141A15','#EDF6EC','#BFE5C6']},
brun:{n:S('Brun & Beige','Brown & Beige'),l:['#E4CFB6','#F3E8DA','#EBDABD','#D9B37C','#B98460','#FBF6EF','#3B2A20','#754A32'],d:['#4E3B2C','#35281E','#4A3B24','#D9B37C','#B98460','#19130F','#F6EBDD','#F0D2B4']}};
const CARD={rose:'#291F24',vert:'#1E2720',brun:'#251C16'},KEYS=['baby','blush','butter','sun','coral','cream','ink','deep'];
const pref=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}},keep=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let theme=pref('bloomTheme','rose'),mode=pref('bloomMode','system');
const darkQuery=matchMedia('(prefers-color-scheme: dark)');
function applyTheme(){if(!THEMES[theme])theme='rose';const t=THEMES[theme],dark=mode==='dark'||(mode==='system'&&darkQuery.matches),r=document.documentElement;
 (dark?t.d:t.l).forEach((v,i)=>r.style.setProperty('--'+KEYS[i],v));r.style.setProperty('--card',dark?CARD[theme]:'#ffffff');r.style.setProperty('--on',t.l[6]);r.style.colorScheme=dark?'dark':'light';
 document.querySelector('meta[name=theme-color]').content=dark?t.d[5]:t.l[0]}
applyTheme();darkQuery.addEventListener('change',applyTheme);
const V={};
V.home=()=>{const total=overall(),pct=Math.round(total/2555*1000)/10,active=P.reduce((a,_,i)=>a+goals(i).filter(g=>!g.done).length,0),left=Math.round((pd('2027-01-01')-pd(today))/864e5);
return hero('Ton 2027 — Fleuris avec intention',left>0?countdown():'Aujourd’hui est une page blanche.','')+
`<div class="card tape sunbg"><label for="statement">Ma déclaration</label><textarea id="statement" class="hand" rows="5" data-k="core" data-p="statement">${esc(get('core').statement??'Je grandis avec foi, courage et joie. Je prends soin de mes rêves, un jour à la fois, avec douceur.')}</textarea></div>
<div class="card"><h2>Ma roue de vision</h2>${wheel()}<p class="muted" style="text-align:center;margin:6px 0 0">Touche un pétale pour ouvrir ce pilier.</p></div>
<div class="card pinkbg ring">${ring(pct,'Progrès annuel')}<div><h3 style="margin:0">Progrès annuel</h3><div class="muted">${total} sur 2 555 habitudes cochées en 2027</div></div></div>
<div class="stats"><div class="stat"><b>${total}</b>habitudes en 2027</div><div class="stat"><b>${active}</b>objectifs actifs</div><div class="stat"><b>${streak(x=>count(x)>0)}</b>jours de suite</div></div>
<div class="card tape"><h2>Notes de vision</h2>${P.map((p,i)=>`<button class="pill" data-a="pillar" data-i="${i}" style="border-left:10px solid ${p.c}"><span class="ic">${I(p.e)}</span><span class="grow">${p.s}<br><span class="hand">${esc(get('core').visions?.[i]||'Écris ton rêve…')}</span></span></button>`).join('')}</div>
<p class="hand" style="text-align:center">La régularité compte plus que la perfection</p>`};

function habitRows(d){const x=day(d),future=d>today;return H.map(([n],i)=>{const on=x.h?.[i];return `<div class="check ${on?'on':''}"><button class="box" data-a="habit" data-i="${i}" role="checkbox" aria-checked="${!!on}" aria-label="${n}" ${future?'disabled':''}>${on?I('check'):''}</button><div class="grow" style="flex:1;min-width:0"><b>${n}</b><div class="dots" aria-label="7 derniers jours">${[6,5,4,3,2,1,0].map(k=>`<i class="${day(add(d,-k)).h?.[i]?'on':''}"></i>`).join('')}</div></div><button class="streak" data-a="history" data-i="${i}" aria-label="Historique : ${n}">${I('flame',16)} ${hs(i)}</button></div>`}).join('')}

V.today=()=>{const x=day(sel),n=count(x),top=x.top||[{},{},{}];
return hero(sel===today?'Aujourd’hui':nice(sel,{day:'numeric',month:'long'}),nice(sel),'')+
`<div class="row"><button data-a="day" data-k="-1">‹ Avant</button><button class="grow" data-a="day" data-k="0">Ce jour</button><button data-a="day" data-k="1">Après ›</button></div>
${sel<'2027-01-01'?'<p class="muted">Jour d’échauffement : il compte pour les séries, pas pour tes totaux 2027.</p>':''}
<div class="card sunbg ring">${ring(Math.round(n/7*100),'Complétion du jour')}<div><b>${n} habitude${n>1?'s':''} sur 7</b><div class="hand">${QUOTES[pd(sel).getDate()%7]}</div></div></div>
<div class="card tape"><h2>Habitudes du jour</h2>${sel>today?'<p class="muted">Tu pourras les cocher le jour venu.</p>':''}${habitRows(sel)}</div>
<div class="card pinkbg"><h2>Mes 3 priorités</h2>${[0,1,2].map(i=>`<div class="row ${top[i]?.done?'done':''}"><button class="box ${top[i]?.done?'on':''}" data-a="top" data-i="${i}" aria-label="Priorité ${i+1} terminée">${top[i]?.done?I('check'):''}</button><input type="text" id="top${i}" data-top="${i}" value="${esc(top[i]?.t)}" placeholder="Priorité ${i+1}"></div>`).join('')}</div>
<div class="card tape"><h2>Emploi du temps</h2>${(x.sched||[]).map(s=>`<div class="row item"><b>${esc(s.time)||'—'}</b><span class="grow">${esc(s.text)}</span><button class="ico" data-a="delDay" data-k="sched" data-id="${s.id}" aria-label="Supprimer">${I('x',18)}</button></div>${s.time?`<a class="remind" href="${esc(calLink(sel,s))}" target="_blank" rel="noopener">${I('bell',18)}&nbsp; Me rappeler</a>`:'<p class="muted" style="margin:0">Ajoute une heure pour activer le rappel.</p>'}`).join('')}
<form data-f="sched"><div class="row"><input type="time" name="time" style="width:128px" aria-label="Heure"><input name="text" class="grow" placeholder="Qu’as-tu prévu ?" required aria-label="Activité prévue"></div><button class="pri">+ Ajouter au programme</button></form></div>
<div class="card sunbg"><h2>Suivi de lecture</h2>${(x.reading||[]).map(s=>`<div class="row item"><span class="grow">${esc(s.book)}<br><b>${s.pages} pages</b></span><button class="ico" data-a="delDay" data-k="reading" data-id="${s.id}" aria-label="Supprimer">${I('x',18)}</button></div>`).join('')}
<form data-f="reading"><div class="row"><input name="book" class="grow" placeholder="Titre du livre" required aria-label="Titre du livre"><input name="pages" type="number" min="1" inputmode="numeric" placeholder="Pages" style="width:96px" required aria-label="Pages"></div><button class="pri">+ Noter la lecture</button></form></div>
<div class="card pinkbg"><h2>J’ai créé…</h2>${(x.creative||[]).map(s=>`<div class="row item"><span class="grow"><b>${esc(fr(s.type))}</b> · ${esc(s.text)}</span><button class="ico" data-a="delDay" data-k="creative" data-id="${s.id}" aria-label="Supprimer">${I('x',18)}</button></div>`).join('')}
<form data-f="creative"><select name="type" aria-label="Type d’activité">${['Writing','Singing','Drawing','Knitting','Photography','Design','Coding','Other'].map(t=>opt(t)).join('')}</select><div class="row"><input name="text" class="grow" placeholder="Qu’as-tu fait ?" required aria-label="Ma création"></div><button class="pri">+ Enregistrer</button></form></div>
<div class="card tape">${field('day','notes','Notes & réflexions',x.notes,'Comment va ton cœur aujourd’hui ?')}</div>`};

V.goals=()=>{let h=hero('Mes objectifs','Planifie en douceur, agis avec audace.','')+tabs(gtab,[['pillars','Piliers'],['week','Semaine'],['projects','Projets'],['money','Argent']],'gtab');
if(gtab==='pillars')h+=P.map((p,i)=>`<button class="pill" data-a="pillar" data-i="${i}" style="border-left:10px solid ${p.c};padding:12px"><span class="ic">${I(p.e)}</span><span style="flex:1">${p.n}${bar(pillarPct(i))}<span class="muted">${goals(i).filter(g=>g.done).length}/${goals(i).length} atteints</span></span></button>`).join('');
if(gtab==='week'){const k='w-'+week.slice(0,4),w=get(k)[week]||{},tasks=w.tasks||[],done=tasks.filter(t=>t.done).length;
h+=`<div class="row"><button class="ico" data-a="week" data-k="-7" aria-label="Semaine précédente">‹</button><b class="grow" style="text-align:center">${nice(week,{day:'numeric',month:'short'})} – ${nice(add(week,6),{day:'numeric',month:'short',year:'numeric'})}</b><button class="ico" data-a="week" data-k="7" aria-label="Semaine suivante">›</button></div>
<div class="card tape sunbg">${field('week','priorities','Mes priorités de la semaine',w.priorities)}</div>
<div class="card"><h2>Tâches</h2>${bar(tasks.length?done/tasks.length*100:0)}<div class="muted">${done} sur ${tasks.length} terminées</div>${[0,1,2,3,4,5,6].map(n=>{const l=tasks.filter(t=>t.day==n);return l.length?`<h3>${nice(add(week,n),{weekday:'long',day:'numeric'})}</h3>`+l.map(t=>`<div class="row"><button class="box ${t.done?'on':''}" data-a="task" data-id="${t.id}" aria-label="Terminé">${t.done?I('check'):''}</button><span class="grow">${esc(t.text)}<br><span class="muted">${fr(t.cat)}</span></span><button class="ico" data-a="editTask" data-id="${t.id}" aria-label="Modifier">${I('edit',18)}</button><button class="ico" data-a="delTask" data-id="${t.id}" aria-label="Supprimer">${I('x',18)}</button></div>`).join(''):''}).join('')}
<form data-f="task"><label>Nouvelle tâche</label><input name="text" required placeholder="Que faut-il faire ?" aria-label="Tâche"><div class="row"><select name="cat" aria-label="Catégorie">${['Task','Academic work','Personal project','Creative activity'].map(t=>opt(t)).join('')}</select><select name="day" aria-label="Jour">${[0,1,2,3,4,5,6].map(n=>`<option value="${n}" ${add(week,n)===today?'selected':''}>${nice(add(week,n),{weekday:'short',day:'numeric'})}</option>`).join('')}</select></div><button class="pri">+ Ajouter la tâche</button></form></div>
<div class="card pinkbg">${field('week','achievements','Réussites',w.achievements)}${field('week','improve','À améliorer',w.improve)}</div>`}
if(gtab==='projects'){const l=get('core').projects||[];h+=(l.length?'':'<p class="muted">Aucun projet pour l’instant. Ajoute le premier ci-dessous.</p>')+l.map(p=>`<div class="card tape"><h2>${esc(p.name)}</h2><p style="margin:0">${esc(p.desc)}</p><p class="muted">Priorité ${fr(p.priority)}${p.deadline?' · échéance '+nice(p.deadline,{day:'numeric',month:'short',year:'numeric'}):''}</p>${bar(p.pct)}<label>Progression : <span id="pl${p.id}">${p.pct}</span>%</label><input type="range" min="0" max="100" step="5" value="${p.pct}" data-proj="${p.id}" style="padding:0;accent-color:var(--coral);border:0;height:40px"><div class="row"><button data-a="editProj" data-id="${p.id}">Modifier</button><button data-a="delProj" data-id="${p.id}">Supprimer</button></div></div>`).join('')+`<button class="pri" data-a="editProj" style="width:100%">+ Nouveau projet</button>`}
if(gtab==='money'){const l=get('core').money||[],curs=[...new Set(l.map(m=>m.cur))];
h+=curs.map(c=>{const s=t=>l.filter(m=>m.cur===c&&m.type===t).reduce((a,m)=>a+m.amount,0);return `<h3>${c}</h3><div class="stats"><div class="stat"><b style="font-size:18px">${s('Income').toLocaleString('fr-FR')}</b>revenus</div><div class="stat"><b style="font-size:18px">${s('Expense').toLocaleString('fr-FR')}</b>dépenses</div><div class="stat"><b style="font-size:18px">${s('Savings').toLocaleString('fr-FR')}</b>épargne</div></div><p><b>Revenus − dépenses :</b> ${(s('Income')-s('Expense')).toLocaleString('fr-FR')} ${c}</p>`}).join('')+
`<div class="card sunbg"><h2>Nouvelle entrée</h2><form data-f="money"><div class="row"><select name="type" aria-label="Type">${['Income','Expense','Savings'].map(t=>opt(t)).join('')}</select><select name="cur" aria-label="Devise">${['USD','CDF'].map(c=>`<option ${get('core').cur===c?'selected':''}>${c}</option>`).join('')}</select></div><div class="row"><input name="amount" type="number" step="any" min="0.01" inputmode="decimal" placeholder="Montant" required aria-label="Montant"><input name="date" type="date" value="${today}" required aria-label="Date"></div><div class="row"><input name="note" placeholder="Note (facultatif)" aria-label="Note"></div><button class="pri">+ Enregistrer</button></form></div>
<div class="card"><h2>Historique</h2>${l.length?[...l].sort((a,b)=>b.date.localeCompare(a.date)).map(m=>`<div class="row item"><span class="grow"><b>${fr(m.type)} : ${m.amount.toLocaleString('fr-FR')} ${m.cur}</b><br><span class="muted">${m.date} ${esc(m.note)}</span></span><button class="ico" data-a="delMoney" data-id="${m.id}" aria-label="Supprimer">${I('x',18)}</button></div>`).join(''):'<p class="muted">Rien d’enregistré pour l’instant.</p>'}</div>`}
return h};

function heatmap(){return `<div class="months">${MN.map((m,i)=>{const first=(new Date(2027,i,1).getDay()+6)%7,n=new Date(2027,i+1,0).getDate();return `<div><b>${m}</b><div class="heat">${'<i class="x"></i>'.repeat(first)}${Array.from({length:n},(_,d)=>{const c=count(day(iso(new Date(2027,i,d+1))));return `<i class="${c?'l'+(c<3?1:c<5?2:c<7?3:4):''}"></i>`}).join('')}</div></div>`}).join('')}</div>`}
V.progress=()=>{const ys=yearDays(),total=overall(),elapsed=today<'2027-01-01'?0:today>'2027-12-31'?365:Math.round((pd(today)-pd('2027-01-01'))/864e5)+1;
const wk=[0,1,2,3,4,5,6].map(n=>add(monday(today),n)),wkn=wk.reduce((a,d)=>a+count(day(d)),0),wkd=wk.filter(d=>d<=today).length;
const active=ys.filter(([,x])=>count(x)).length,reads=ys.flatMap(([d,x])=>(x.reading||[]).map(r=>({...r,d}))),cre=ys.reduce((a,[,x])=>a+(x.creative||[]).length,0),proj=get('core').projects||[],money=(get('core').money||[]).filter(m=>m.date.startsWith('2027'));
const perM=f=>MN.map((_,i)=>{const p='2027-'+String(i+1).padStart(2,'0');return f(p)});
const sum=(p,f)=>ys.filter(([d])=>d.startsWith(p)).reduce((a,[,x])=>a+f(x),0),ml=MN.map(m=>m[0]);
return hero('Ma croissance','Regarde comme tu fleuris en 2027.','')+
`<div class="stats"><div class="stat"><b>${total}</b>habitudes faites</div><div class="stat"><b>${ys.filter(([,x])=>x.h?.[1]).length}</b>séances de sport</div><div class="stat"><b>${cre}</b>créations</div><div class="stat"><b>${reads.reduce((a,r)=>a+r.pages,0)}</b>pages lues</div><div class="stat"><b>${new Set(reads.map(r=>r.book.trim().toLowerCase())).size}</b>livres notés</div><div class="stat"><b>${active}</b>jours actifs</div></div>
<div class="card sunbg"><h2>Régularité</h2><div class="ring">${ring(elapsed?Math.round(active/elapsed*100):0,'Régularité quotidienne',86)}<span><b>Par jour</b><br>jours de 2027 avec au moins une habitude</span></div><div class="ring" style="margin-top:12px">${ring(wkd?Math.round(wkn/(wkd*7)*100):0,'Régularité hebdomadaire',86)}<span><b>Cette semaine</b><br>Habitudes cochées : ${wkn}</span></div></div>
<div class="card tape"><h2>Calendrier 2027</h2>${heatmap()}<p class="muted">Plus la case est vive et foncée, plus tu as coché d’habitudes.</p></div>
<div class="card"><h2>Habitudes par mois</h2>${chart(perM(p=>sum(p,count)),ml)}<h3>Chaque habitude</h3>${H.map(([n],i)=>{const c=ys.filter(([,x])=>x.h?.[i]).length;return `<button class="pill" data-a="history" data-i="${i}" style="display:block">${n}<br><span class="muted">${c} jours · série ${hs(i)}</span>${bar(elapsed?c/elapsed*100:0)}</button>`}).join('')}</div>
<div class="card pinkbg"><h2>Lecture</h2>${chart(perM(p=>sum(p,x=>(x.reading||[]).reduce((a,r)=>a+r.pages,0))),ml)}<h3>Séances de sport</h3>${chart(perM(p=>sum(p,x=>x.h?.[1]?1:0)),ml)}<h3>Activités créatives</h3>${chart(perM(p=>sum(p,x=>(x.creative||[]).length)),ml)}</div>
<div class="card sunbg"><h2>Projets</h2>${proj.length?proj.map(p=>`<p style="margin:10px 0 4px">${esc(p.name)} <b>${p.pct}%</b></p>${bar(p.pct)}`).join(''):'<p class="muted">Ajoute des projets dans Objectifs.</p>'}</div>
<div class="card"><h2>Argent</h2>${money.length?[...new Set(money.map(m=>m.cur))].map(c=>['Income','Expense','Savings'].map(t=>`<h3>${fr(t)} (${c})</h3>${chart(perM(p=>money.filter(m=>m.cur===c&&m.type===t&&m.date.startsWith(p)).reduce((a,m)=>a+m.amount,0)),ml,v=>v>=1000?Math.round(v/100)/10+'k':Math.round(v))}`).join('')).join(''):'<p class="muted">Tes entrées 2027 apparaîtront ici.</p>'}</div>
<div class="card tape pinkbg"><h2>Réussites du mois</h2>${perM(p=>[p,get('m-'+p).review?.achieved]).filter(a=>a[1]).map(([p,t])=>`<div class="item"><b>${nice(p+'-01',{month:'long'})}</b><br>${esc(t)}</div>`).join('')||'<p class="muted">Remplis ton bilan du mois dans Journal.</p>'}</div>`};

V.journal=()=>{let h=hero('Mon journal','Tes mots, ton histoire.','')+tabs(jtab,[['reflect','Réflexions'],['month','Bilan'],['books','Livres'],['create','Créations'],['words','Mots']],'jtab');
const days=allDays().sort((a,b)=>b[0].localeCompare(a[0]));
if(jtab==='reflect')h+=`<div class="card tape sunbg">${field('tday','notes','Réflexion du jour',day(today).notes,'Cher journal…')}</div>`+days.filter(([d,x])=>x.notes&&d!==today).map(([d,x])=>`<div class="card"><b>${nice(d)}</b><p style="white-space:pre-wrap">${esc(x.notes)}</p><button data-a="open" data-k="${d}">Ouvrir ou modifier</button></div>`).join('');
if(jtab==='month'){const r=get('m-'+month).review||{};h+=`<div class="row"><button class="ico" data-a="month" data-k="-1" aria-label="Mois précédent">‹</button><b class="grow" style="text-align:center">${nice(month+'-01',{month:'long',year:'numeric'})}</b><button class="ico" data-a="month" data-k="1" aria-label="Mois suivant">›</button></div><div class="card tape">${[['achieved','Objectifs atteints'],['missed','Objectifs non atteints'],['best','Meilleurs moments'],['lessons','Leçons apprises'],['challenges','Défis'],['next','Priorités du mois prochain']].map(([k,l])=>field('review',k,l,r[k])).join('')}</div>`}
if(jtab==='books'||jtab==='create'){const key=jtab==='books'?'reading':'creative',l=days.flatMap(([d,x])=>(x[key]||[]).map(r=>({...r,d})));h+=`<button class="pri" data-a="open" data-k="${today}" style="width:100%">+ Noter ${jtab==='books'?'une lecture':'une création'} aujourd’hui</button>`;
if(jtab==='books'){const t={};l.forEach(r=>t[r.book.trim()]=(t[r.book.trim()]||0)+r.pages);h+=Object.entries(t).map(([b,n])=>`<div class="card sunbg"><b> ${esc(b)}</b><br>${n} pages au total</div>`).join('')}
h+=`<div class="card">${l.map(r=>`<div class="item"><b>${nice(r.d,{day:'numeric',month:'short',year:'numeric'})}</b><br>${jtab==='books'?esc(r.book)+' · '+r.pages+' pages':esc(fr(r.type))+' · '+esc(r.text)}</div>`).join('')||'<p class="muted">Rien pour l’instant.</p>'}</div>`}
if(jtab==='words')h+=`<div class="card tape pinkbg"><h2>Nouveau vocabulaire</h2><form data-f="word"><input name="word" required placeholder="Mot" aria-label="Mot"><div class="row"><input name="meaning" placeholder="Sens ou exemple" aria-label="Sens"></div><button class="pri">+ Ajouter le mot</button></form>${(get('core').words||[]).map(w=>`<div class="row item"><span class="grow"><b>${esc(w.word)}</b><br>${esc(w.meaning)}</span><button class="ico" data-a="delWord" data-id="${w.id}" aria-label="Supprimer">${I('x',18)}</button></div>`).join('')}</div>`;
return h};

/* sheets */
function showSheet(fn){sheet=fn;drawSheet()}
function drawSheet(){const m=$('#modal');if(!sheet){m.innerHTML='';return}const was=m.querySelector('.sheet>div'),s=was?.scrollTop||0;m.innerHTML=`<div class="sheet ${was?'':'new'}" data-a="backdrop"><div role="dialog" aria-modal="true">${sheet()}<button data-a="close" style="width:100%;margin-top:12px">Fermer</button></div></div>`;m.querySelector('.sheet>div').scrollTop=s}
function pillarSheet(i){return()=>{const p=P[i],hab=H.map((h,j)=>[h,j]).filter(([h])=>h[1]===i);return `<h2 class="ih">${I(p.e)} ${p.n}</h2><div class="ring">${ring(pillarPct(i),'Objectifs atteints',82)}<span>de tes objectifs atteints</span></div>
${field('core','visions.'+i,'Ma note de vision',get('core').visions?.[i],'Quand j’imagine ce domaine à la fin de 2027…')}
<h3>Objectifs</h3>${goals(i).map(g=>`<div class="row"><button class="box ${g.done?'on':''}" data-a="goal" data-i="${i}" data-id="${g.id}" aria-label="Atteint">${g.done?I('check'):''}</button><span style="flex:1">${esc(g.text)}</span><button class="ico" data-a="editGoal" data-i="${i}" data-id="${g.id}" aria-label="Modifier">${I('edit',18)}</button><button class="ico" data-a="delGoal" data-i="${i}" data-id="${g.id}" aria-label="Supprimer">${I('x',18)}</button></div>`).join('')}
<form data-f="goal" data-i="${i}"><div class="row"><input name="text" class="grow" placeholder="Nouvel objectif" required aria-label="Nouvel objectif"><button class="pri">Ajouter</button></div></form>
<h3>Habitudes</h3>${hab.length?hab.map(([h,j])=>`<button class="pill" data-a="history" data-i="${j}">${h[0]} · ${I('flame',16)} ${hs(j)}</button>`).join(''):'<p class="muted">Pas d’habitude quotidienne ici. Tes objectifs suivent ce pilier.</p>'}
${i===5?'<button data-a="jump" data-k="money">Ouvrir le suivi d’argent</button>':''}${i===4?'<button data-a="jump" data-k="projects">Ouvrir les projets</button>':''}`}}
let calM=null;
function historySheet(i){calM=today.slice(0,7);return()=>{const first=(pd(calM+'-01').getDay()+6)%7,n=new Date(+calM.slice(0,4),+calM.slice(5),0).getDate(),done=allDays().filter(([,x])=>x.h?.[i]).map(a=>a[0]).sort();
let best=0,run=0,prev='';done.forEach(d=>{run=prev&&add(prev,1)===d?run+1:1;prev=d;best=Math.max(best,run)});
return `<h2>${H[i][0]}</h2><div class="stats"><div class="stat"><b>${hs(i)}</b>série actuelle</div><div class="stat"><b>${best}</b>meilleure série</div><div class="stat"><b>${done.length}</b>jours réussis</div></div><div class="row"><button class="ico" data-a="cal" data-k="-1" aria-label="Mois précédent">‹</button><b class="grow" style="text-align:center">${nice(calM+'-01',{month:'long',year:'numeric'})}</b><button class="ico" data-a="cal" data-k="1" aria-label="Mois suivant">›</button></div><div class="cal">${['L','M','M','J','V','S','D'].map(d=>`<b>${d}</b>`).join('')}${'<span class="x"></span>'.repeat(first)}${Array.from({length:n},(_,d)=>`<span class="${day(calM+'-'+String(d+1).padStart(2,'0')).h?.[i]?'on':''}">${d+1}</span>`).join('')}</div>`}}
let persisted=false,offlineReady=false,installEvt=null,reg=null,page='';
const standalone=()=>matchMedia('(display-mode: standalone)').matches;
const lastBackup=()=>{try{return localStorage.getItem('bloomLastBackup')}catch(e){return null}};
const last=()=>lastBackup()?nice(lastBackup(),{day:'numeric',month:'long',year:'numeric'}):S('Jamais','Never');
const modeName=m=>({system:S('Système','System'),light:S('Clair','Light'),dark:S('Sombre','Dark')})[m];
const row=(p,icon,title,sub)=>`<button class="srow" data-a="page" data-k="${p}"><span class="sic">${I(icon,20)}</span><span class="st"><b>${title}</b><small>${sub}</small></span>${I('chev',18)}</button>`;
const group=(t,rows)=>`<h3 class="sh">${t}</h3><div class="sgroup">${rows}</div>`;
const act=(a,icon,title,sub)=>`<button class="srow" data-a="${a}"><span class="sic">${I(icon,20)}</span><span class="st"><b>${title}</b><small>${sub}</small></span></button>`;
const pick=(a,k,on,label,extra='')=>`<button class="srow" data-a="${a}" data-k="${k}" role="radio" aria-checked="${on}"><span class="radio ${on?'on':''}"></span><span class="st"><b>${label}</b>${extra}</span></button>`;
const PAGES={
'':()=>group(S('Préférences','Preferences'),row('look','palette',S('Apparence','Appearance'),THEMES[theme].n+' · '+modeName(mode))+row('language','globe',S('Langue','Language'),S('Français','English')))
 +group(S('Mes données','My data'),row('backup','download',S('Sauvegarde','Backup'),S('Dernière : ','Last: ')+last())+row('restore','upload',S('Restauration','Restore'),S('Importer une sauvegarde','Import a backup'))+row('reset','trash',S('Réinitialisation','Reset'),S('Effacer le planificateur','Erase the planner')))
 +group('Application',row('install','phone','Installation',standalone()?S('Installée','Installed'):S('Ajouter au téléphone','Add to your phone'))+row('storage','shield',S('Hors connexion et stockage','Offline and storage'),offlineReady?S('Prête hors connexion','Ready offline'):S('Préparation…','Preparing…'))+row('about','info',S('À propos','About'),'BLOOM 2027')),
look:()=>group(S('Affichage','Display'),['system','light','dark'].map(m=>pick('mode',m,m===mode,modeName(m),m==='system'?`<small>${S('Suit le réglage du téléphone','Follows your phone setting')}</small>`:'')).join(''))
 +group(S('Couleurs','Colours'),Object.entries(THEMES).map(([k,t])=>pick('theme',k,k===theme,t.n,`<span class="sw">${[0,2,3,4].map(i=>`<i style="background:${t.l[i]}"></i>`).join('')}</span>`)).join('')),
language:()=>group(S('Langue de l’application','App language'),pick('lang','fr',LANG==='fr','Français')+pick('lang','en',LANG==='en','English'))+`<p class="muted">${S('Tes textes restent tels que tu les as écrits.','Your own text stays exactly as you wrote it.')}</p>`,
backup:()=>group(S('Dernière sauvegarde : ','Last backup: ')+last(),act('share','share',S('Partager la sauvegarde','Share the backup'),S('Vers Drive, e-mail ou WhatsApp','To Drive, email or WhatsApp'))+act('export','download',S('Télécharger','Download'),S('Dans les Téléchargements du téléphone','To your phone’s Downloads')))+`<p class="muted">${S('Tes données sont enregistrées automatiquement sur ce téléphone. La sauvegarde est une copie de secours.','Your data is saved automatically on this phone. A backup is a safety copy.')}</p>`,
restore:()=>`<div class="sgroup pad"><label for="imp">${S('Choisir un fichier de sauvegarde','Choose a backup file')}</label><input type="file" id="imp" accept=".json,.txt,application/json,text/plain"><label for="paste">${S('Ou coller son texte','Or paste its text')}</label><textarea id="paste"></textarea><button data-a="importText" style="width:100%">${S('Importer le texte','Import the text')}</button></div>`+(safety?group(S('Annuler','Undo'),act('undo','undo',S('Revenir en arrière','Go back'),S('Avant le dernier import ou effacement','Before the last import or reset'))):''),
reset:()=>group(S('Attention','Careful'),act('askReset','trash',S('Tout effacer','Erase everything'),S('Une confirmation sera demandée','You will be asked to confirm'))),
install:()=>`<div class="sgroup pad">${standalone()?S('BLOOM est installée sur ce téléphone.','BLOOM is installed on this phone.'):installEvt?`<button class="pri" data-a="install" style="width:100%">${S('Installer BLOOM','Install BLOOM')}</button>`:S('Dans le menu de Chrome, choisis « Installer l’application » ou « Ajouter à l’écran d’accueil ».','In the Chrome menu, choose “Install app” or “Add to Home screen”.')}</div>`,
storage:()=>`<div class="sgroup pad"><p><b>${S('Hors connexion','Offline')}</b><br>${offlineReady?S('Prête à fonctionner sans Internet.','Ready to work without internet.'):S('Préparation en cours…','Still preparing…')}</p><p><b>${S('Stockage','Storage')}</b><br>${persisted?S('Protégé contre le nettoyage automatique.','Protected from automatic clean-up.'):S('Non garanti : sauvegarde régulièrement.','Not guaranteed: back up regularly.')}</p></div>`,
about:()=>`<div class="sgroup pad"><p><b>BLOOM 2027</b><br>${S('Mon année, ma croissance.','My year, my growth.')}</p><p class="muted">${S('Version bêta. Aucune donnée n’est envoyée sans ton action.','Beta version. No data is sent without your action.')}</p></div>`};
const TITLES={'':S('Paramètres','Settings'),look:S('Apparence','Appearance'),language:S('Langue','Language'),backup:S('Sauvegarde','Backup'),restore:S('Restauration','Restore'),reset:S('Réinitialisation','Reset'),install:'Installation',storage:S('Stockage','Storage'),about:S('À propos','About')};
let backTo='home';
function openPage(p){if(view!=='settings')backTo=view;view='settings';page=p;sheet=null;history.pushState({s:p},'');render();drawSheet();scrollTo(0,0);enter()}
addEventListener('popstate',e=>{if(e.state&&e.state.s!==undefined){view='settings';page=e.state.s}else if(view==='settings')view=backTo;sheet=null;render();drawSheet();scrollTo(0,0)});
const weeklySheet=()=>`<h2>C’est le moment de sauvegarder</h2><p>Touche le bouton, choisis <b>Drive</b>, puis confirme.</p><p class="muted">Dernière sauvegarde : ${lastBackup()?nice(lastBackup()):'jamais'}</p><button class="pri" data-a="share" style="width:100%"> Sauvegarder dans Drive</button><button data-a="export" style="width:100%;margin-top:8px"> Télécharger à la place</button><button data-a="later" style="width:100%;margin-top:8px">Plus tard</button>`;
function weeklyCheck(){let later=null;try{later=localStorage.getItem('bloomLater')}catch(e){}
 if(sheet||later===today||!Object.keys(docs).length)return;const l=lastBackup();if(!l||add(l,7)<=today)showSheet(weeklySheet)}
function snooze(){try{localStorage.setItem('bloomLater',today)}catch(e){}}
function ask(title,fields,done){showSheet(()=>`<h2>${title}</h2><form data-f="ask">${fields}<button class="pri" style="width:100%;margin-top:12px">Enregistrer</button></form>`);ask.done=done}
function confirmBox(text,yes){showSheet(()=>`<h2>Tu confirmes ?</h2><p>${text}</p><button class="pri" data-a="yes" style="width:100%">Oui, continuer</button>`);confirmBox.yes=yes}

function render(){$('#app').innerHTML=view==='settings'?`<header class="shead"><button class="ico" data-a="back" aria-label="${S('Retour','Back')}">${I('back')}</button><h2>${TITLES[page]}</h2></header><div>${PAGES[page]()}</div>`
:`<header><div class="logo"><span class="mark">${I('flower',22)}</span> BLOOM 2027<small>${S('Mon année, ma croissance.','My year, my growth.')}</small></div><button class="ico" data-a="settings" aria-label="${S('Paramètres','Settings')}">${I('gear')}</button></header>`+V[view]();
$('#nav').innerHTML=[['home','home',S('ACCUEIL','HOME')],['today','sun',S('AUJOURD’HUI','TODAY')],['goals','target',S('OBJECTIFS','GOALS')],['progress','chart',S('PROGRÈS','PROGRESS')],['journal','book','JOURNAL']].map(([k,e,l])=>`<button data-a="nav" data-k="${k}" class="${view===k?'on':''}"><span aria-hidden="true">${I(e,22)}</span>${l}</button>`).join('')}
function enter(){const a=$('#app');a.classList.remove('enter');void a.offsetWidth;a.classList.add('enter');clearTimeout(enter.t);enter.t=setTimeout(()=>a.classList.remove('enter'),1600)}
function refresh(){const y=scrollY;render();drawSheet();scrollTo(0,y)}
function toast(t){const e=$('#toast');e.innerHTML=`<div>${esc(t)}</div>`;clearTimeout(toast.t);toast.t=setTimeout(()=>e.innerHTML='',2800)}
function sparkle(x,y,n){for(let i=0;i<n;i++){const s=document.createElement('span');s.className='spark';s.textContent=['✿','★','✦','❀'][i%4];s.style.cssText=`left:${x}px;top:${y}px;color:${i%2?'var(--coral)':'var(--sun)'};--x:${(Math.random()-.5)*220}px;--y:${(Math.random()-.8)*200}px`;document.body.append(s);setTimeout(()=>s.remove(),1000)}}

const backupText=()=>JSON.stringify({app:'BLOOM2027',version:1,exported:new Date().toISOString(),docs},null,1);
function backedUp(){try{localStorage.setItem('bloomLastBackup',today)}catch(e){}if(sheet===weeklySheet)sheet=null}
function exportData(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([backupText()],{type:'application/json'}));a.download='bloom2027-backup-'+today+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),10000);backedUp();toast('Sauvegarde dans Téléchargements');refresh()}
async function shareData(){const file=new File([backupText()],'bloom2027-backup-'+today+'.txt',{type:'text/plain'});
 if(!navigator.canShare?.({files:[file]})){toast('Partage indisponible : utilise Télécharger');return}
 try{await navigator.share({files:[file],title:'Sauvegarde BLOOM 2027'});backedUp();refresh()}catch(e){}}
function importData(text){let b;try{b=JSON.parse(text);if(b.app!=='BLOOM2027'||!b.docs||!Object.values(b.docs).every(d=>d&&typeof d.v==='object'))throw 0}catch(e){toast('Ce n’est pas une sauvegarde BLOOM 2027.');return}
 confirmBox('Tout le contenu du planificateur sera remplacé par la sauvegarde.',()=>{replaceAll(b.docs);toast('Sauvegarde restaurée')})}
function replaceAll(n){const t=Date.now();safety=JSON.parse(JSON.stringify(docs));idbPut('_safety',safety);new Set([...Object.keys(docs),...Object.keys(n)]).forEach(k=>{if(!/^(core|[mw]-[\d-]+)$/.test(k))return;docs[k]={t,v:n[k]?.v||{}};store(k)})}

const editWeek=fn=>edit('w-'+week.slice(0,4),y=>{const w=y[week]??={};w.tasks??=[];fn(w)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const{a,k,id}=b.dataset,i=+b.dataset.i;
if(a==='backdrop'){if(e.target===b){if(sheet===weeklySheet)snooze();sheet=null;drawSheet()}return}
if(a==='nav'){view=k;sheet=null;if(k==='today')sel=today;render();drawSheet();scrollTo(0,0);enter();return}
if(a==='close'){if(sheet===weeklySheet)snooze();sheet=null;refresh();return}
if(a==='pillar'){showSheet(pillarSheet(i));return}
if(a==='history'){showSheet(historySheet(i));return}
if(a==='cal'){const d=pd(calM+'-01');d.setMonth(d.getMonth()+ +k);calM=iso(d).slice(0,7);drawSheet();return}
if(a==='settings'){openPage('');return}
if(a==='page'){openPage(k);return}
if(a==='back'){history.back();return}
if(a==='theme'){theme=k;keep('bloomTheme',k);applyTheme();refresh();return}
if(a==='mode'){mode=k;keep('bloomMode',k);applyTheme();refresh();return}
if(a==='lang'){if(k!==LANG){keep('bloomLang',k);try{sessionStorage.setItem('bloomOpen','language')}catch(e){}location.reload()}return}
if(a==='export'){exportData();return}
if(a==='share'){shareData();return}
if(a==='later'){snooze();sheet=null;refresh();return}
if(a==='undo'){const old=safety;confirmBox('Revenir à l’état d’avant le dernier import ou effacement ?',()=>{replaceAll(old);toast('Données rétablies')});return}
if(a==='install'){installEvt.prompt();installEvt=null;refresh();return}
if(a==='update'){updating=true;reg.waiting?.postMessage('skip');return}
if(a==='importText'){importData($('#paste').value);return}
if(a==='askReset'){confirmBox('Toutes tes habitudes, notes, objectifs, projets et entrées d’argent seront effacés. Exporte d’abord une sauvegarde si tu veux les garder.',()=>{replaceAll({});toast('Page blanche')});return}
if(a==='yes'){sheet=null;confirmBox.yes();refresh();return}
const r=b.getBoundingClientRect(),cx=r.x+r.width/2,cy=r.y;
if(a==='habit'){let on,n;editDay(sel,x=>{on=x.h[i]=x.h[i]?0:1;n=count(x)});refresh();if(on){sparkle(cx,cy,n===7?26:8);const s=hs(i);toast(n===7?'Les 7 sont faites ! Tu as fleuri aujourd’hui':[3,7,14,30,60,100,200,365].includes(s)&&sel===today?`${s} jours de suite !`:'Bravo, un pétale de plus')}return}
if(a==='top')editDay(sel,x=>{if(x.top[i].t){x.top[i].done=!x.top[i].done;if(x.top[i].done)sparkle(cx,cy,8)}else toast('Écris d’abord la priorité')});
else if(a==='day'){sel=+k?add(sel,+k):today}
else if(a==='delDay')editDay(sel,x=>x[k]=x[k].filter(s=>s.id!==id));
else if(a==='gtab')gtab=k; else if(a==='jtab')jtab=k;
else if(a==='week')week=add(week,+k);
else if(a==='month'){const d=pd(month+'-01');d.setMonth(d.getMonth()+ +k);month=iso(d).slice(0,7)}
else if(a==='task')editWeek(w=>{const t=w.tasks.find(t=>t.id===id);t.done=!t.done;if(t.done)sparkle(cx,cy,8)});
else if(a==='delTask')editWeek(w=>w.tasks=w.tasks.filter(t=>t.id!==id));
else if(a==='editTask'){const t=get('w-'+week.slice(0,4))[week].tasks.find(t=>t.id===id);ask('Modifier la tâche',`<input name="text" required value="${esc(t.text)}" aria-label="Tâche">`,f=>editWeek(w=>w.tasks.find(t=>t.id===id).text=f.text));return}
else if(a==='goal')editGoals(i,l=>{const g=l.find(g=>g.id===id);g.done=!g.done;if(g.done){sparkle(cx,cy,14);toast('Objectif atteint !')}});
else if(a==='delGoal'){const back=pillarSheet(i);confirmBox('Supprimer cet objectif ?',()=>{editGoals(i,l=>l.splice(l.findIndex(g=>g.id===id),1));sheet=back});return}
else if(a==='editGoal'){const g=goals(i).find(g=>g.id===id);ask('Modifier l’objectif',`<textarea name="text" required aria-label="Objectif">${esc(g.text)}</textarea>`,f=>{editGoals(i,l=>l.find(g=>g.id===id).text=f.text);sheet=pillarSheet(i)});return}
else if(a==='editProj'){const p=(get('core').projects||[]).find(p=>p.id===id)||{};ask(id?'Modifier le projet':'Nouveau projet',`<label>Nom</label><input name="name" required value="${esc(p.name)}"><label>Description</label><textarea name="desc">${esc(p.desc)}</textarea><label>Échéance</label><input type="date" name="deadline" value="${p.deadline||''}"><label>Priorité</label><select name="priority">${['High','Medium','Low'].map(x=>opt(x,(p.priority||'Medium')===x)).join('')}</select>`,f=>edit('core',c=>{c.projects??=[];const o=c.projects.find(p=>p.id===id);o?Object.assign(o,f):c.projects.push({id:uid(),pct:0,...f})}));return}
else if(a==='delProj'){confirmBox('Supprimer ce projet ?',()=>edit('core',c=>c.projects=c.projects.filter(p=>p.id!==id)));return}
else if(a==='delMoney'){confirmBox('Supprimer cette entrée ?',()=>edit('core',c=>c.money=c.money.filter(p=>p.id!==id)));return}
else if(a==='delWord')edit('core',c=>c.words=c.words.filter(p=>p.id!==id));
else if(a==='open'){sel=k;view='today';scrollTo(0,0)}
else if(a==='jump'){gtab=k;view='goals';sheet=null;scrollTo(0,0)}
refresh();if(['gtab','jtab','day','week','month','open','jump'].includes(a))enter()});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('g[data-a]')){e.preventDefault();showSheet(pillarSheet(+e.target.dataset.i))}});

document.addEventListener('submit',e=>{e.preventDefault();const form=e.target,t=form.dataset.f,f=Object.fromEntries(new FormData(form));for(const k in f)f[k]=f[k].trim();
if(Object.entries(f).some(([k,v])=>['text','name','book','word'].includes(k)&&!v)){toast('Écris d’abord quelque chose');return}
if(t==='ask'){sheet=null;ask.done(f)}
if(t==='sched')editDay(sel,x=>{x.sched.push({id:uid(),...f});x.sched.sort((a,b)=>a.time.localeCompare(b.time))});
if(t==='reading'){const pages=Math.round(+f.pages);if(!(pages>0))return;editDay(sel,x=>x.reading.push({id:uid(),book:f.book,pages}));toast('Pages notées')}
if(t==='creative'){editDay(sel,x=>x.creative.push({id:uid(),...f}));toast('Belle création')}
if(t==='task')editWeek(w=>w.tasks.push({id:uid(),...f,day:+f.day,done:false}));
if(t==='money'){const amount=+f.amount;if(!(amount>0))return;edit('core',c=>{c.cur=f.cur;(c.money??=[]).push({id:uid(),...f,amount})});toast('Enregistré')}
if(t==='goal')editGoals(+form.dataset.i,l=>l.push({id:uid(),text:f.text,done:false}));
if(t==='word')edit('core',c=>(c.words??=[]).unshift({id:uid(),...f}));
refresh()});

document.addEventListener('input',e=>{const el=e.target,{k,p,top,proj}=el.dataset,v=el.value;
if(top!==undefined)editDay(sel,x=>x.top[top].t=v);
else if(proj){edit('core',c=>c.projects.find(x=>x.id===proj).pct=+v);$('#pl'+proj).textContent=v;el.closest('.card').querySelector('.bar i').style.width=v+'%'}
else if(k==='day')editDay(sel,x=>x[p]=v);else if(k==='tday')editDay(today,x=>x[p]=v);
else if(k==='week')editWeek(w=>w[p]=v);
else if(k==='review')edit('m-'+month,m=>(m.review??={})[p]=v);
else if(k==='core'){const[a,b]=p.split('.');edit('core',c=>{if(b===undefined)c[a]=v;else(c[a]??={})[b]=v})}});
document.addEventListener('change',e=>{if(e.target.dataset.proj&&+e.target.value===100){toast('Projet terminé !');const r=e.target.getBoundingClientRect();sparkle(r.right-20,r.y,24)}
if(e.target.id==='imp'&&e.target.files[0])e.target.files[0].text().then(importData)});
function newDay(){const n=iso(new Date());if(n!==today){if(sel===today)sel=n;today=n;week=monday(n);month=n.slice(0,7);refresh()}}
document.addEventListener('visibilitychange',async()=>{if(!document.hidden&&db){await load();newDay();weeklyCheck();if(!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))refresh()}});setInterval(newDay,60000);
$('#petals').innerHTML=Array.from({length:10},(_,i)=>`<span style="left:${i*10+3}%;font-size:${12+i%3*5}px;color:${i%2?'var(--coral)':'var(--sun)'};animation-duration:${9+i%4*3}s;animation-delay:${i*1.3}s">${['✿','★','❀','✦'][i%4]}</span>`).join('');
let updating=false;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;if(view==='settings')refresh()});
addEventListener('appinstalled',()=>toast('BLOOM est installée'));
function offerUpdate(){if($('#upd'))return;const b=document.createElement('button');b.id='upd';b.className='pri';b.dataset.a='update';b.textContent=' Nouvelle version — mettre à jour';b.style.cssText='position:fixed;left:16px;right:16px;bottom:96px;z-index:25';document.body.append(b)}
async function startSW(){if(!('serviceWorker' in navigator))return;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(updating)location.reload()});
 reg=await navigator.serviceWorker.register('sw.js');
 const watch=w=>w&&w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)offerUpdate()});
 if(reg.waiting&&navigator.serviceWorker.controller)offerUpdate();watch(reg.installing);reg.addEventListener('updatefound',()=>watch(reg.installing));
 await navigator.serviceWorker.ready;offlineReady=true;if(view==='settings')refresh()}
(async()=>{try{db=await openDB();await load()}catch(e){$('#app').innerHTML='<div class="hero"><h1>Stockage indisponible</h1><p>Ouvre BLOOM dans Chrome, hors navigation privée, puis réessaie.</p></div>';return}
 render();enter();weeklyCheck();try{if(sessionStorage.getItem('bloomOpen')){sessionStorage.removeItem('bloomOpen');openPage('language')}}catch(e){}
 startSW().catch(()=>{});
 try{persisted=await navigator.storage.persisted()||await navigator.storage.persist()}catch(e){}})();

document.head.insertAdjacentHTML('beforeend',`<style>
a.remind{display:flex;align-items:center;justify-content:center;min-height:44px;margin:0 0 10px;border-radius:99px;background:var(--butter);border:2px solid var(--sun);color:var(--ink);font-weight:800;text-decoration:none}
#count{margin-top:12px;position:relative}.cd-t{font:600 21px Caveat,cursive}
.cd{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:6px 0}
.cd div{background:var(--cream);border:2px solid var(--card);border-bottom:5px solid var(--coral);border-radius:18px;padding:9px 2px;text-align:center;box-shadow:0 5px 12px color-mix(in srgb,var(--coral) 21%,transparent)}
.cd div:nth-child(even){background:var(--butter);border-bottom-color:var(--sun)}
.cd b{display:block;font:700 27px Fraunces,serif;font-variant-numeric:tabular-nums}.cd span{font-size:11px;font-weight:800}
.cd b.tic{animation:tic .4s}@keyframes tic{from{transform:translateY(-6px);opacity:.3}}
</style>`);

}
