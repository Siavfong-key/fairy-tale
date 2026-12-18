// Page templates and reader/audio controls
const isFav=id=>favs.includes(id);
const heart=s=>`<button class="chip absolute top-2 right-2" aria-label="${t('fav')}" aria-pressed="${isFav(s.id)}" onclick="fav(event,'${s.id}')">${isFav(s.id)?'❤️':'🤍'}</button>`;
const card=s=>`<article class="card story overflow-hidden flex flex-col"><a href="#read-${s.id}" class="story-art cover relative" style="--bg:url(${s.img});--pos:${s.ipos||'center'}" aria-label="${pick(s.title)}"><img src="${s.img}" alt="" loading="lazy">${doneTag(s)}</a><div class="story-body flex flex-col grow"><div class="flex items-center justify-between text-sm"><b style="color:var(--pri)">${CAT[s.cat][lang]}</b><span class="mut">${s.min} ${t('min')}${lang==='en'?' read':''}</span></div><h3 class="display text-2xl font-bold mt-2"><a href="#read-${s.id}">${pick(s.title)}</a></h3><p class="mut mt-2">${s.d?pick(s.d):''}</p><div class="flex flex-wrap gap-2 mt-3"><span class="chip" style="background:var(--acc);color:#17332f;font-weight:600">${t('age')} ${s.age}</span>${s.tg?`<span class="chip">${pick(s.tg)}</span>`:''}</div><div class="flex items-center justify-between gap-3 mt-auto pt-4"><a href="#read-${s.id}" class="rd-btn">${t('rd')} →</a><button class="fav-sq" aria-label="${t('fav')}" aria-pressed="${isFav(s.id)}" onclick="fav(event,'${s.id}')">${isFav(s.id)?'❤️':'🤍'}</button></div></div></article>`;
const list=a=>a.length?`<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">${a.map(card).join('')}</div>`:`<p class="mut py-8 text-center">${t('none')}</p>`;
function fav(e,id){e.preventDefault();e.stopPropagation();favs=isFav(id)?favs.filter(x=>x!==id):[...favs,id];LS.s('lt_favs',favs);render()}
function grid(){const k=q.trim().toLowerCase();const a=ST.filter(s=>(cat==='all'||s.cat===cat)&&(age==='all'||(+s.age.split('–')[0]<=+age&&+age<=+s.age.split('–')[1]))&&(!k||Object.values(s.title).concat(CAT[s.cat][lang]).join(' ').toLowerCase().includes(k)));return `<p class="mut text-sm">${a.length} ${t('cnt')}</p>`+list(a)}
function chips(){return `<button class="chip ${cat==='all'?'on':''}" onclick="setCat('all')">${t('all')}</button> `+Object.keys(CAT).map(c=>`<button class="chip ${cat===c?'on':''}" onclick="setCat('${c}')">${CAT[c].e} ${CAT[c][lang]}</button>`).join(' ')}
function setCat(c){cat=c;$('#chips').innerHTML=chips();$('#grid').innerHTML=grid()}
function goCat(c){cat=c;if(location.hash==='#stories')render();else location.hash='stories'}
const searchBox=(h)=>`<input id="sq" type="search" value="${q}" placeholder="${t('search')}" aria-label="${t('search')}" class="w-full px-4 py-3" ${h}>`;
function home(){
 const l=last&&ST.find(s=>s.id===last.id);
 return `<section class="hero card overflow-hidden"><div class="grid md:grid-cols-2 gap-6 items-center p-6 sm:p-10"><div><p class="text-xs font-bold uppercase tracking-widest" style="color:var(--pri)">${t('heroE')}</p><h1 class="display text-4xl sm:text-5xl font-bold mt-3">${t('heroH')}</h1><p class="mut mt-4 max-w-md">${t('heroP')}</p><a href="#stories" class="btn inline-block mt-6">${t('heroB')} →</a></div><img src="assets/images/hero.jpg" alt="${t('heroA')}" class="w-full rounded-2xl object-cover" style="aspect-ratio:5/4"></div></section>
 ${sotd()}${l?`<a href="#read-${l.id}" class="card flex items-center gap-4 p-4 mt-6"><span class="text-4xl">${l.e}</span><span class="mr-auto"><b>${t('cont')}</b><br><span class="mut text-sm">${pick(l.title)} · ${t('pg')} ${last.page+1}</span></span><span class="btn">▶</span></a>`:''}
 ${catSection()}
 ${featHead()}${list(ST.slice(0,3))}
 ${secHead('popular')}${list(ST.filter(s=>s.pop).slice(0,6))}
 ${parentBanner()}`}
function browse(){return `<h1 class="text-2xl font-bold mb-4">${t('stories')}</h1>${searchBox('oninput="q=this.value;$(\'#grid\').innerHTML=grid()"')}<div id="chips" class="flex flex-wrap gap-2 mt-4">${chips()}</div><div id="achips" class="flex flex-wrap gap-2 my-3">${achips()}</div><div id="grid">${grid()}</div>`}
function favView(){const a=ST.filter(s=>isFav(s.id));return `<h1 class="text-2xl font-bold mb-4">❤️ ${t('favs')}</h1>${a.length?list(a):`<p class="mut py-8 text-center">${t('nofav')}</p>`}`}
function about(){return `<div class="card p-6 max-w-2xl"><h1 class="text-2xl font-bold">🛡️ ${t('abT')}</h1><p class="mt-3 leading-7">${t('abB')}</p><p class="mt-4"><span class="chip">${t('foot')}</span></p></div>`}
function contact(){return `<div class="card p-6 max-w-2xl"><h1 class="text-2xl font-bold">💌 ${t('ctT')}</h1><p class="mut mt-2">${t('ctP')}</p><textarea id="fb" rows="5" class="w-full p-3 mt-4" aria-label="${t('ctT')}"></textarea><button class="btn mt-3" onclick="$('#fb').value='';$('#fbR').textContent='💚 '+t('thanks')">${t('send')}</button><p id="fbR" class="mt-3 font-semibold" role="status"></p></div>`}
function nf(){return `<p class="py-16 text-center text-lg">🔎 ${t('nf')}<br><a class="btn inline-block mt-4" href="#home">${t('home')}</a></p>`}
function reader(id){
 const s=ST.find(x=>x.id===id);if(!s)return nf();
 const has=!!(s.text[lang]);const pages=s.text[lang]||s.text.en,n=pages.length;
 if(cur!==id){cur=id;p=(last&&last.id===id&&last.page<n)?last.page:0;stopAudio()}
 p=Math.min(p,n-1);last={id,page:p};LS.s('lt_last',last);
 const end=p===n-1,m=pick(s.m),qz=(s.ql&&s.ql[lang])||s.qz,vv=(s.vl&&s.vl[lang])||s.v;
 if(end&&!done.includes(id)){done.push(id);LS.s('lt_done',done)}
 return `<a href="#stories" class="mut font-semibold">${t('back')}</a>
 <div class="flex items-start gap-3 mt-3"><h1 class="serif text-2xl sm:text-3xl font-bold mr-auto">${pick(s.title)}</h1><button class="chip" aria-pressed="${isFav(id)}" onclick="fav(event,'${id}')">${isFav(id)?'❤️':'🤍'} ${t('fav')}</button><button class="chip noprint" onclick="copyLink()">🔗 ${t('share')}</button><button class="chip noprint" onclick="window.print()">🖨️ ${t('print')}</button></div><p id="shr" class="text-sm mut" role="status"></p>
 <p class="mt-2 flex flex-wrap gap-2"><span class="chip">${CAT[s.cat][lang]}</span><span class="chip">${t('age')} ${s.age}</span><span class="chip">${s.min} ${t('min')}</span></p>
 ${(!has&&lang!=='en')?`<p class="card p-3 mt-3 text-sm" role="status">ℹ️ ${t('nolang')}</p>`:''}
 <article class="card mt-4 overflow-hidden"><div class="story-art hero-art" style="--bg:url(${s.img})"><img src="${s.img}" alt="${pick(s.title)}"></div>
 <div class="p-5 sm:p-8"><div class="h-2 rounded-full mb-5" style="background:var(--sec)"><div class="h-2 rounded-full" style="width:${(p+1)/n*100}%;background:var(--pri)"></div></div>
 <p style="font-size:${SZ[size]};line-height:1.7">${pages[p]}</p>
 <div class="flex items-center gap-3 mt-6"><button class="btn" ${p?'':'disabled style="opacity:.4"'} onclick="go(-1)">← ${t('prev')}</button><span class="mut mx-auto text-sm">${t('pg')} ${p+1} ${t('of')} ${n}</span><button class="btn" ${end?'disabled style="opacity:.4"':''} onclick="go(1)">${t('next')} →</button></div></div></article>
 <div class="card p-4 mt-4 flex flex-wrap items-center gap-3 noprint">${window.speechSynthesis?`<button class="btn" onclick="playAudio()">🔊 ${t('listen')}</button><button class="chip" onclick="pauseAudio()">⏯ ${t('pause')}</button><button class="chip" onclick="stopAudio()">⏹ ${t('stop')}</button><label class="text-sm flex items-center gap-2">${t('vol')}<input id="vol" type="range" min="0" max="1" step="0.1" value="1" onchange="playAudio()"></label>`:`<span class="mut text-sm">${t('noaudio')}</span>`}<span id="vst" class="text-sm mut w-full" role="status"></span><span class="ml-auto flex items-center gap-2 text-sm">${t('size')}<button class="chip" aria-label="A−" onclick="sz(-1)">A−</button><button class="chip" aria-label="A+" onclick="sz(1)">A+</button></span></div>
 ${end?`<div class="card p-5 mt-4"><p class="text-lg font-bold">🎉 ${t('done')}</p><h2 class="font-bold mt-4">💡 ${t('moral')}</h2><p>${m}</p><h2 class="font-bold mt-4">📚 ${t('vocab')}</h2><ul class="list-disc ml-6">${vv.map(w=>`<li><b>${w[0]}</b>: ${w[1]}</li>`).join('')}</ul><h2 class="font-bold mt-4">❓ ${t('quiz')}</h2><p>${qz.q}</p>${qz.o.map((o,i)=>`<button class="opt" onclick="ans(${i})">${o}</button>`).join('')}<p id="qr" class="mt-3 font-bold" role="status"></p></div><h2 class="text-xl font-bold mt-8 mb-3">${t('more')}</h2>${list(ST.filter(x=>x.id!==id&&x.cat===s.cat).concat(ST.filter(x=>x.id!==id&&x.cat!==s.cat)).slice(0,3))}`:''}`}
function go(d){stopAudio();p=Math.max(0,p+d);render()}
function sz(d){size=Math.max(0,Math.min(3,size+d));LS.s('lt_size',size);render()}
function ans(i){const s=ST.find(x=>x.id===cur);const ok=i===s.qz.a;if(ok&&!qok.includes(cur)){qok.push(cur);LS.s('lt_qok',qok)}$('#qr').textContent=ok?'✅ '+t('good'):'🔁 '+t('again')}
function voiceFor(l){const c=VOICE[l].toLowerCase(),p2=c.slice(0,2),vs=speechSynthesis.getVoices();return vs.find(v=>v.lang.toLowerCase().replace('_','-')===c)||vs.find(v=>v.lang.toLowerCase().startsWith(p2))||null}
function playAudio(){
 if(!window.speechSynthesis)return;
 audTok++;const tok=audTok;speechSynthesis.cancel();
 const s=ST.find(x=>x.id===cur),has=!!s.text[lang],L=has?lang:'en',v=voiceFor(L),st=$('#vst');
 if(!v&&L!=='en'){if(st)st.textContent='⚠️ '+t('novoice');return}
 if(st)st.textContent=v?'🔊 '+v.name:'';
 const u=new SpeechSynthesisUtterance((s.text[L]||s.text.en)[p]);u.lang=VOICE[L];if(v)u.voice=v;u.rate=opt.speed;
 const vol=$('#vol');u.volume=vol?+vol.value:1;
 u.onend=()=>{if(tok!==audTok||!opt.auto)return;const n=(s.text[L]||s.text.en).length;if(p<n-1){p++;render();playAudio()}};
 setTimeout(()=>{if(tok===audTok)speechSynthesis.speak(u)},80)}
function pauseAudio(){if(!window.speechSynthesis)return;speechSynthesis.paused?speechSynthesis.resume():speechSynthesis.pause()}
function stopAudio(){audTok++;if(window.speechSynthesis)speechSynthesis.cancel()}

// ---- extra features ----
let audTok=0;
const doneTag=s=>done.includes(s.id)?`<span class="chip absolute top-2 left-2">✅ ${t('fin')}</span>`:'';
function achips(){return ['all','4','6','8'].map(a=>`<button class="chip ${age===a?'on':''}" onclick="setAge('${a}')">${a==='all'?t('ages'):t('age')+' '+a}</button>`).join(' ')}
function setAge(a){age=a;$('#achips').innerHTML=achips();$('#grid').innerHTML=grid()}
function sotd(){const d=new Date(),s=ST[(d.getFullYear()*372+d.getMonth()*31+d.getDate())%ST.length];return `<div class="card p-4 mt-6 flex flex-wrap items-center gap-4"><span class="text-4xl">${s.e}</span><span class="mr-auto"><span class="chip">⭐ ${t('sotd')}</span><br><a class="font-bold" href="#read-${s.id}">${pick(s.title)}</a></span><button class="btn" onclick="randomStory()">🎲 ${t('random')}</button></div>`}
function randomStory(){location.hash='read-'+ST[Math.floor(Math.random()*ST.length)].id}
function copyLink(){const el=$('#shr');try{navigator.clipboard.writeText(location.href).then(()=>{el.textContent='✅ '+t('copied')}).catch(()=>{el.textContent=location.href})}catch(e){el.textContent=location.href}}
function setOpt(k,v){opt[k]=v;LS.s('lt_opt',opt);applyOpt();render()}
function resetAll(){if(!confirm(t('resetQ')))return;['lt_done','lt_qok','lt_favs','lt_last','lt_opt'].forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});done=[];qok=[];favs=[];last=null;opt={auto:0,easy:0,speed:.9,rest:20};applyOpt();render()}
function progress(){
 const n=done.length,B=[[n>=1,'🌟',t('b1')],[n>=3,'🏅',t('b2')],[n>=ST.length,'🏆',t('b3')],[qok.length>=3,'🧠',t('b4')]];
 const S=(v,l,e)=>`<div class="card p-4 text-center"><div class="text-3xl">${e}</div><div class="text-2xl font-bold">${v}</div><div class="mut text-sm">${l}</div></div>`;
 const sel=(k,vals)=>`<select class="px-2 py-1" onchange="setOpt('${k}',+this.value)">${vals.map(v=>`<option value="${v[0]}" ${opt[k]==v[0]?'selected':''}>${v[1]}</option>`).join('')}</select>`;
 const tog=(k,l)=>`<label class="flex items-center gap-3 py-2"><input type="checkbox" class="w-5 h-5" ${opt[k]?'checked':''} onchange="setOpt('${k}',this.checked?1:0)"> ${l}</label>`;
 return `<h1 class="text-2xl font-bold mb-4">🏆 ${t('prg')}</h1><div class="grid grid-cols-3 gap-3">${S(n+'/'+ST.length,t('stat1'),'📗')}${S(favs.length,t('stat2'),'❤️')}${S(qok.length,t('stat3'),'⭐')}</div>
 <h2 class="font-bold mt-6 mb-2">${t('badges')}</h2><div class="grid grid-cols-2 sm:grid-cols-4 gap-3">${B.map(b=>`<div class="card p-4 text-center" style="opacity:${b[0]?1:.35}"><div class="text-3xl">${b[1]}</div><div class="text-sm font-semibold">${b[2]}</div></div>`).join('')}</div>
 <h2 class="font-bold mt-6 mb-2">⚙️ ${t('set')}</h2><div class="card p-4">${tog('auto',t('auto'))}${tog('easy',t('easy'))}<div class="flex items-center gap-3 py-2">${t('speed')} ${sel('speed',[[.7,t('slow')],[.9,t('normal')],[1.1,t('fast')]])}</div><div class="flex items-center gap-3 py-2">${t('screen')} ${sel('rest',[[0,t('off')],[10,'10 '+t('min')],[20,'20 '+t('min')],[30,'30 '+t('min')]])}</div></div>
 <button class="chip mt-6" onclick="resetAll()">🗑️ ${t('reset')}</button>`}

function pickPlan(k){const n={m:t('pm'),f:t('pf'),y:t('py')}[k];$('#planMsg').textContent='💚 '+t('planOk').replace('{p}',n)}
function subs(){
 const L=a=>a.map(x=>`<li class="flex gap-2 py-1"><span style="color:var(--pri);font-weight:700" aria-hidden="true">✓</span><span>${t(x)}</span></li>`).join('');
 const P=(k,badge,name,desc,price,per,feats,pop)=>`<div class="card plan flex flex-col ${pop?'pop':''}"><span class="plan-badge ${pop?'on':''}">${t(badge)}</span><h2 class="display text-2xl font-bold mt-3">${t(name)}</h2><p class="mut text-sm mt-1">${t(desc)}</p><p class="mt-3"><b class="display text-4xl">${price}</b> <span class="mut">${t(per)}</span></p><ul class="plan-list">${L(feats)}</ul><button class="btn mt-auto self-start" onclick="pickPlan('${k}')">${t('c'+k.toUpperCase())} →</button></div>`;
 return `<div class="plans-head"><p class="eyebrow">${t('fy')}</p><h1 class="display text-3xl sm:text-4xl font-bold mt-2">${t('subT2')}</h1><p class="mut mt-2">${t('subP2')}</p></div>
 <div class="grid md:grid-cols-3 items-stretch">${P('m','bFlex','pm','dM','$4.99','per',['fe1','fe2','fe3'])}${P('f','bPop','pf','dF','$7.99','per',['fe1','fe4','fe5','fe6'],1)}${P('y','bAnn','py','dY','$49.99','peryr',['fe7','fe8'])}</div>
 <div id="planMsg" class="font-semibold" role="status"></div>
 <div class="guide card grid md:grid-cols-[auto_1fr] items-center"><div><p class="eyebrow">${t('qg')}</p><h2 class="display text-2xl font-bold">${t('qgT')}</h2></div><p class="mut">${t('qgP')}</p></div>`}

function matches(s,k){return Object.values(s.title).concat(CAT[s.cat][lang]).join(' ').toLowerCase().includes(k)}
function hres(v){const k=v.trim().toLowerCase();return `<h2 class="text-xl font-bold mb-3">🔍 ${t('search').replace('…','')}</h2>`+list(ST.filter(x=>matches(x,k)))}
function homeSearch(v){q=v;$('#hres').innerHTML=v.trim()?hres(v):''}

function setLang(l){lang=l;LS.s('lt_lang',lang);render()}
function guide(){return `<div class="card p-6 max-w-2xl"><h1 class="text-2xl font-bold">📚 ${t('guideT')}</h1><ol class="list-decimal ml-6 mt-4 leading-8">${['g1','g2','g3','g4'].map(k=>`<li>${t(k)}</li>`).join('')}</ol></div>`}
function footerHTML(){
 const A=(h,l)=>`<a href="${h}" class="ftl">${l}</a>`;
 const cats=['bedtime','adventure','animals','fairy','learning'].map(c=>`<a href="#stories" class="ftl" onclick="event.preventDefault();goCat('${c}')">${CAT[c][lang]}</a>`).join('');
 const svg=p=>`<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
 const soc=[['Facebook','<path fill="currentColor" d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v6h3v-6h3l.5-3H13v-2c0-.6.4-1 1-1z"/>'],['Instagram','<rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17" cy="7" r="1" fill="currentColor"/>'],['YouTube','<rect x="3" y="6" width="18" height="12" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/>']].map(s=>`<a class="soc" href="${SOCIAL[s[0]]}" target="_blank" rel="noopener noreferrer" aria-label="${s[0]}" title="${t('joinUs')} ${s[0]}">${svg(s[1])}</a>`).join('');
 const pill=[['en','EN'],['km','ខ្មែរ'],['zh','中文']].map(l=>`<button class="${lang===l[0]?'on':''}" onclick="setLang('${l[0]}')">${l[1]}</button>`).join('');
 return `<div class="max-w-6xl mx-auto px-6 pt-10"><div class="grid gap-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
 <div><div class="flex items-center gap-3"><span class="logo-mark foot">${LOGO}</span><b class="display text-2xl" style="color:var(--pri)">Little Tales</b></div>
 <p class="mt-4 font-semibold">${t('tag')}</p><p class="mt-2 text-sm max-w-xs mut">${t('fdesc')}</p><div class="flex gap-3 mt-5">${soc}</div></div>
 <div><p class="ft-h">${t('fx')}</p>${A('#home',t('home'))}${A('#stories',t('explore'))}${A('#favorites', t('favs'))}${A('#subscription',t('subs'))}${A('#progress',t('prg'))}</div>
 <div><p class="ft-h">${t('fc')}</p>${cats}</div>
 <div><p class="ft-h">${t('fp')}</p>${A('#guide',t('guideT'))}${A('#about',t('about'))}${A('#contact',t('contact'))}${A('#about',t('privacy'))}</div></div>
 <div class="flex flex-wrap items-center gap-4 mt-10 py-5 text-sm" style="border-top:1px solid var(--line);color:var(--mut)"><span class="mr-auto">${t('copy')}</span><span class="lp">${pill}</span><button class="top" aria-label="${t('top')}" onclick="window.scrollTo({top:0,behavior:'smooth'})">${svg('<path d="M12 19V6M6 11l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>')}</button></div></div>`}

function secHead(k){return `<h2 class="text-xl font-bold">${t(k)}</h2>`}

function featHead(){return `<div class="feat-head flex flex-wrap items-end justify-between gap-3"><div><h2 class="display text-3xl sm:text-4xl font-bold">${t('featured')}</h2><p class="mut mt-2">${t('featSub')}</p></div><a href="#stories" class="btn see">${t('seeall')} →</a></div>`}

if(window.speechSynthesis){speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{}}

// Put your real page addresses here (these are placeholders that open each site's home page)
const SOCIAL={Facebook:'https://www.facebook.com/',Instagram:'https://www.instagram.com/',YouTube:'https://www.youtube.com/'};

// ---- story pictures: each story's picture comes from its "img" path in data/stories.json ----
// .svg = drawn scene; .jpg/.png/.webp = your photo. Pictures are shown in full (object-fit: contain) on a blurred copy of themselves.
const isPhoto = s => !/svg/i.test(s.img || '');
const artBg = s => `background:url(${s.img}) ${s.ipos || 'center'}/cover no-repeat,linear-gradient(135deg,${s.c[0]},${s.c[1]})`;


// Logo mark (moon over an open book). Other ideas: assets/logo/logo-concept-b.svg and -c.svg - paste their contents here to switch.
const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Little Tales logo"><rect width="64" height="64" rx="16" fill="#1C645D"/><circle cx="31" cy="21" r="10.5" fill="#E6B856"/><circle cx="36.5" cy="17.5" r="9" fill="#1C645D"/><path d="M50 22.8Q50 27 54.2 27Q50 27 50 31.2Q50 27 45.8 27Q50 27 50 22.8Z" fill="#F4FAF7"/><path d="M16 12Q16 15 19 15Q16 15 16 18Q16 15 13 15Q16 15 16 12Z" fill="#DEF0E9"/><circle cx="44" cy="12" r="1.3" fill="#F4FAF7" opacity=".85"/><path d="M32 52V38C26 35 18 35 11 38v14c7-3 15-3 21 0z" fill="#F4FAF7"/><path d="M32 52V38c6-3 14-3 21 0v14c-7-3-15-3-21 0z" fill="#DEF0E9"/><path d="M32 38v14" stroke="#E6B856" stroke-width="2" stroke-linecap="round"/></svg>`;

// Category pills (outline icons). Order = order shown on the Home page.
const CATICON = {
  bedtime: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  fairy: '<path d="M9 4l1.6 4.4L15 10l-4.4 1.6L9 16l-1.6-4.4L3 10l4.4-1.6z"/><path d="M18 3l.8 2.2L21 6l-2.2.8L18 9l-.8-2.2L15 6l2.2-.8z"/><path d="M17 14l.7 1.8 1.8.7-1.8.7L17 19l-.7-1.8-1.8-.7 1.8-.7z"/>',
  adventure: '<circle cx="12" cy="12" r="9"/><path d="M15.8 8.2l-2.2 5.4-5.4 2.2 2.2-5.4z"/>',
  animals: '<circle cx="6.5" cy="11" r="1.8"/><circle cx="10" cy="6.8" r="1.8"/><circle cx="14" cy="6.8" r="1.8"/><circle cx="17.5" cy="11" r="1.8"/><path d="M12 12c-2.6 0-5 2.7-5 5 0 1.6 1.4 2.3 2.8 1.8.7-.3 1.4-.4 2.2-.4s1.5.1 2.2.4c1.4.5 2.8-.2 2.8-1.8 0-2.3-2.4-5-5-5z"/>',
  learning: '<path d="M12 4L2.5 9 12 14l9.5-5z"/><path d="M6.5 11.8v3.9c0 1.4 2.5 2.8 5.5 2.8s5.5-1.4 5.5-2.8v-3.9"/><path d="M21.5 9v5.5"/>'
};
function catSection() {
  const pills = ['bedtime', 'fairy', 'adventure', 'animals', 'learning'].map(c => `<button class="cat-pill" onclick="goCat('${c}')"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CATICON[c]}</svg>${CAT[c][lang]}</button>`).join('');
  return `<div class="cat-head"><p class="eyebrow-s">${t('findTale')}</p><h2 class="display text-3xl sm:text-4xl font-bold">${t('cats')}</h2></div><div class="cat-pills">${pills}</div>`
}

// "A little help for grown-ups" banner (end of Home page)
function parentBanner() { return `<section class="parent-banner"><div><h2 class="display text-2xl font-bold">${t('pbT')}</h2><p class="mt-1">${t('pbP')}</p></div><a href="#about" class="pb-btn">${t('abT')} →</a></section>` }
// Navbar icons
const NAVICON = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  stories: '<circle cx="12" cy="12" r="9"/><path d="M15.8 8.2l-2.2 5.4-5.4 2.2 2.2-5.4z"/>',
  subscription: '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>'
};
const navIcon = k => NAVICON[k] ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${NAVICON[k]}</svg>` : '';
