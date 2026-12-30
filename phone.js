// Home for iPhone, iPad and Mac. One design with the TV: the same glass, colors and pages, laid out for each screen.
// It draws its own pages from the same data as every other device. The TV draws its own.
(()=>{
const root=document.documentElement,el=document.createElement('div');el.id='ph';el.innerHTML='<div class="ph-page"></div><nav class="ph-tabs" aria-label="Pages"></nav>';
document.querySelector('.shell').after(el);
const wd=document.createElement('div');wd.id='wd';wd.innerHTML='<div class="wd-page"></div><nav class="wd-nav" aria-label="Pages"></nav><button class="ph-ic wd-add" aria-label="Add" data-phadd></button>';el.after(wd);
const wpage=wd.children[0],wnav=wd.children[1],wide=()=>!phoneFace()&&!window.TV&&!root.classList.contains('tv'),mac=()=>!root.classList.contains('tablet-device'); // mac: a computer, not an iPad
const page=el.firstChild,tabs=el.lastChild,add=document.createElement('dialog');add.id='phAdd';add.setAttribute('aria-label','Add');
add.innerHTML='<button data-phnew="task">New task</button><button data-phnew="event">New event</button><button data-phnew="">Cancel</button>';document.body.append(add);
const P={home:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',cal:'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4',task:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M8 12l3 3 5-6',light:'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.900V16h7v-2.100A6 6 0 0 0 12 3',plus:'M12 5v14M5 12h14',gear:'M4 7h10M18 7h2M4 17h2M10 17h10M16 4.500v5M8 14.500v5',power:'M12 3v8M6.500 6.500a8 8 0 1 0 11 0',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7'};
const ic=(n,s=24,w=1.8)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const TABS=[['Overview','Home','home'],['Calendar','Calendar','cal'],['Tasks','Tasks','task'],['Lighting','Lights','light']];
let month='',doneOpen=false,allScenes=false,fullLights=false,drag=null,shown='';
const fmt=(k,o)=>asDate(k).toLocaleDateString('en-US',o);
const dayName=k=>{const t=dayKey();return k===t?'Today':k===shift(t,1)?'Tomorrow':k===shift(t,-1)?'Yesterday':k>t&&k<shift(t,7)?fmt(k,{weekday:'long'}):fmt(k,{month:'short',day:'numeric'})};
const head=(title,...btns)=>`<header class="ph-top"><h1>${title}</h1>${btns.join('')}</header>`;
const btn=(i,label,attrs)=>`<button class="ph-ic" aria-label="${label}" ${attrs}>${ic(i,21,2.1)}</button>`;
const evRow=e=>`<button class="ph-ev" data-edit="event:${esc(e.id)}" data-occurrence091="${esc(e.date)}"><i style="background:${eventColors[e.color]||'#49a8ff'}"></i><b>${esc(e.title)}</b><span>${esc(fmtTime(e.time))}</span></button>`;
const evCard=(name,list,empty)=>list.length||empty?`<section class="ph-c"><h2>${name}</h2>${list.map(evRow).join('')||`<p class="ph-none">${empty}</p>`}</section>`:'';
const tkRow=(t,when)=>`<div class="ph-tk ${t.done?'done':''}" data-task-row092="${esc(t.id)}"><label><input type="checkbox" data-task="${esc(t.id)}" ${t.done?'checked':''} aria-label="Complete ${esc(t.title)}"><i></i></label><button data-edit="task:${esc(t.id)}" data-occurrence091="${esc(t.occurrence091||t.due||'')}"><b>${esc(t.title)}</b>${when&&t.due?`<span class="${!t.done&&t.due<dayKey()?'late':''}">${dayName(t.due)}</span>`:''}</button></div>`;
const rank=t=>({High:0,Low:2})[t.priority]??1;
const open=()=>visibleTasks090().filter(t=>!t.habit&&!t.done).sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999')||rank(a)-rank(b));
const lit=()=>roomLights102().some(l=>l.power==='on');
const why=()=>{const t=lightStatusText098();return /connecting/i.test(t)?'Connecting…':/unlock|sign in/i.test(t)?t:navigator.onLine?"Can't reach your lights":'No internet connection'};
const mood=()=>scenes102.find(s=>s.id===lightScene098)?.name||'Custom';

function nextEvents(){const t=dayKey(),n=new Date(),now=String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0');
 const today=eventsOn(t).filter(e=>!e.time||(e.end&&e.end>e.time?e.end:e.time)>=now);if(today.length)return ['Today',today];
 for(let i=1;i<8;i++){const l=eventsOn(shift(t,i));if(l.length)return [dayName(shift(t,i)),l]}return ['Coming up',[]]}
const lost=()=>{const l=lights098.filter(x=>!x.connected).map(x=>esc(x.label||'A light'));return l.length?`<p class="ph-warn">${l.join(' and ')} ${l.length>1?"aren't":"isn't"} responding. Check the switch.</p>`:''};
const views={
Overview(){const ok=liveReady098()&&roomLights102().length,on=ok&&lit(),[when,ev]=nextEvents(),tk=open();
 return head(fmt(dayKey(),{weekday:'long',month:'short',day:'numeric'}),btn('gear','Settings','data-tab="Settings"'),btn('plus','Add','data-phadd'))
 +`<section class="ph-lt ${on?'on':''}"><button data-tab="Lighting">${ic('light',28)}<span><b>${ok?on?'Lights on':'Lights off':'Lights'}</b><small>${ok?on?`${esc(mood())}, ${groupLevel104()}%`:'Bedroom':esc(why())}</small></span></button>${ok?`<button class="ph-sw" role="switch" aria-checked="${!!on}" aria-label="Bedroom lights" data-phpower><i></i></button>`:''}</section>`
 +evCard(when,ev.slice(0,4),'Nothing on your calendar this week')
 +`<section class="ph-c"><h2>To do</h2>${tk.slice(0,5).map(t=>tkRow(t,true)).join('')||'<p class="ph-none">All done</p>'}${tk.length>5?`<button class="ph-more" data-tab="Tasks">${tk.length-5} more</button>`:''}</section>`},
Calendar(){if(!month)month=selectedDay.slice(0,7);const [y,m]=month.split('-').map(Number),first=dayKey(new Date(y,m-1,1)),start=shift(first,-new Date(y,m-1,1).getDay()),rows=Math.ceil((new Date(y,m-1,1).getDay()+new Date(y,m,0).getDate())/7),t=dayKey();let g='';
 for(let i=0;i<rows*7;i++){const k=shift(start,i),ev=eventsOn(k);g+=`<button data-phday="${k}" class="${k.slice(0,7)!==month?'out':''} ${k===t?'now':''} ${k===selectedDay?'sel':''}" aria-label="${fmt(k,{weekday:'long',month:'long',day:'numeric'})}${ev.length?', '+ev.length+' event'+(ev.length>1?'s':''):''}"><b>${+k.slice(8)}</b><u>${[...new Set(ev.map(e=>eventColors[e.color]||'#49a8ff'))].slice(0,3).map(c=>`<i style="background:${c}"></i>`).join('')}</u></button>`}
 const next=shift(selectedDay,1);
 return head(`<button data-phtoday>${new Date(y,m-1,1).toLocaleDateString('en-US',y===new Date().getFullYear()?{month:'long'}:{month:'short',year:'numeric'})}</button>`,btn('prev','Previous month','data-phmonth="-1"'),btn('next','Next month','data-phmonth="1"'),btn('plus','New event','data-new="event"'))
 +`<section class="ph-c ph-cal"><div class="ph-wd">${'SMTWTFS'.split('').map(d=>`<span>${d}</span>`).join('')}</div><div class="ph-days">${g}</div></section>`
 +evCard(dayName(selectedDay)===fmt(selectedDay,{month:'short',day:'numeric'})?fmt(selectedDay,{weekday:'long',month:'short',day:'numeric'}):dayName(selectedDay),eventsOn(selectedDay),'Nothing planned')+(selectedDay===t?evCard('Tomorrow',eventsOn(next)):'')},
Tasks(){const t=dayKey(),l=open(),done=visibleTasks090().filter(x=>!x.habit&&x.done),card=(n,a,w)=>a.length?`<section class="ph-c"><h2>${n}</h2>${a.map(x=>tkRow(x,w)).join('')}</section>`:'';
 return head('Tasks',btn('plus','New task','data-new="task"'))+(l.length?'':'<section class="ph-c"><p class="ph-none">All done. Tap + to add something.</p></section>')
 +card('Overdue',l.filter(x=>x.due&&x.due<t),true)+card('Today',l.filter(x=>x.due===t))+card('Coming up',l.filter(x=>x.due>t),true)+card('Anytime',l.filter(x=>!x.due))
 +(done.length?`<section class="ph-c ph-done"><button class="ph-line" data-phdone aria-expanded="${doneOpen}">Done<span>${done.length}</span></button>${doneOpen?done.slice(-30).reverse().map(x=>tkRow(x)).join(''):''}</section>`:'')},
Lighting(){if(!liveReady098()||!roomLights102().length)return head('Lights')+(liveReady098()?lost():'')+`<section class="ph-c"><p class="ph-none">${liveReady098()?'No lights are reachable right now.':esc(why())}</p><button class="ph-more" data-lifx-refresh>Try again</button></section>`;
 const on=lit(),lv=groupLevel104(),fav=scenes102.filter(s=>s.favorite),few=(fav.length>=4?fav:scenes102).slice(0,8),list=allScenes?scenes102:few;
 return head('Lights')+lost()+`<section class="ph-c ph-main ${on?'on':''}"><button class="ph-pw" data-phpower aria-label="Turn lights ${on?'off':'on'}">${ic('power',34,2)}<span><b>${on?'On':'Off'}</b><small>${on?esc(mood()):'Tap to turn on'}</small></span></button><div class="ph-bar" role="slider" tabindex="0" aria-label="Brightness" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${on?lv:0}" style="--v:${on?lv:0}%"><i></i><b>${on?lv:0}%</b></div></section>`
 +`<div class="ph-sc">${list.map(s=>`<button data-scene="${esc(s.id)}" class="${on&&lightScene098===s.id?'sel':''}" style="--t:${tint103(s)}">${icon(s.i)}<span>${esc(s.name)}</span></button>`).join('')}</div>`
 +(scenes102.length>few.length?`<button class="ph-c ph-line" data-phall>${allScenes?'Fewer presets':'All presets'}<span>${allScenes?'':scenes102.length}</span></button>`:'')
 +`<button class="ph-c ph-line" data-phfull>Edit presets, colors and schedules${ic('next',18,2)}</button>`}};

// ---------- iPad and Mac ----------
const WTABS=[['Overview','Home'],['Calendar','Calendar'],['Tasks','Tasks'],['Lighting','Lights'],['Weather','Weather'],['Settings','Settings']];
const wx=()=>display.city&&weatherMatches107()&&weather?.data?.current?weather.data:null,hr=t=>{const h=+t.slice(11,13);return (h%12||12)+(h<12?' AM':' PM')},R=Math.round;
const TILE={netflix:'#0b0b0d',hulu:'#0d1512',youtube:'#f4f5fa',appletv:'#16171c',disney:'#0a2036',prime:'#10202e',peacock:'#0e0e12',music:'#f4f5fa'};
const scTile=s=>`<button data-scene="${esc(s.id)}" class="${lit()&&lightScene098===s.id?'sel':''}" style="--t:${tint103(s)}">${icon(s.i)}<span>${esc(s.name)}</span></button>`;
const tapWord=navigator.maxTouchPoints>1?'Tap':'Click';
const lightsUp=()=>liveReady098()&&roomLights102().length;
function favs(n){const f=scenes102.filter(s=>s.favorite);return (f.length>=4?f:scenes102).slice(0,n)}
const wviews={
Overview(){const c=wx(),t=dayKey(),now=new Date(),[when,ev]=nextEvents(),tk=open(),h=c?.hourly,at=c?Math.max(0,h?.time?.findIndex(x=>x>=c.current.time.slice(0,13)+':00')??0):0,i=c&&wxInfo(c.current.weather_code);
 return `<div class="wd-home ${mac()?'wd-mac':''}"><section class="wd-side"><div><p class="wd-date">${fmt(t,{weekday:'long',month:'long',day:'numeric'})}</p><p class="wd-time">${now.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}).replace(/\s*[AP]M$/i,'')}</p>${c?`<p class="wd-wx">${icon(i[1])}<b>${R(c.current.temperature_2m)}°</b>${esc(i[0])}</p>`:''}</div>
 <div><h2>${when==='Today'?'Up next':when}</h2>${ev.slice(0,3).map(evRow).join('')||'<p class="ph-none">Nothing in the next week</p>'}</div><div><h2>Tasks</h2>${tk.slice(0,4).map(x=>tkRow(x,true)).join('')||'<p class="ph-none">All done</p>'}${tk.length>4?`<button class="ph-more" data-phtab="Tasks">${tk.length-4} more</button>`:''}</div></section>
 <section class="wd-main">${mac()?'':`<div class="wd-apps">${dockApps.map(a=>`<a href="${appleMobile?a.scheme:a.web}" ${appleMobile?'':'target="_blank" rel="noopener noreferrer"'} aria-label="Open ${esc(a.name)}" style="background:${TILE[a.id]||'#16171c'}">${appArtwork(a)}</a>`).join('')}</div>`}
 <div class="wd-gl"><button class="ph-c wd-strip" data-phtab="Calendar" aria-label="This week">${Array.from({length:7},(_,j)=>{const d=shift(t,j),x=asDate(d);return `<span class="${j?'':'td'}"><small>${x.toLocaleDateString('en-US',{weekday:'short'})}</small><b>${x.getDate()}</b><em>${eventsOn(d).filter(e=>e.repeat!=='Daily'||e.repeatInterval>1).slice(0,3).map(e=>`<i style="background:${eventColors[e.color]||'#49a8ff'}"></i>`).join('')}</em></span>`}).join('')}</button>
 <button class="ph-c wd-strip" data-phtab="Weather" aria-label="Next hours">${h?.time?(mac()?[1,3,5,7,9,11,13]:[1,3,5,7,9]).filter(j=>h.time[at+j]).map(j=>`<span><small>${hr(h.time[at+j])}</small>${icon(wxInfo(h.weather_code?.[at+j])[1])}<b>${R(h.temperature_2m[at+j])}°</b></span>`).join(''):`<span>${display.city?'Loading weather…':'Set your weather city'}</span>`}</button></div>
 <div class="wd-lt"><h2>Lights</h2>${lightsUp()?`<div class="wd-sc wd-row"><button data-phpower>${ic('power',26,1.9)}<span>Turn ${lit()?'off':'on'}</span></button>${favs(7).map(scTile).join('')}</div>`:`<div class="ph-c"><p class="ph-none">${esc(why())}</p></div>`}</div></section></div>`},
Calendar(){return `<div class="wd-cal"><section>${views.Calendar().split('<section')[0]}<section class="ph-c ph-cal">${/<section class="ph-c ph-cal">([\s\S]*?)<\/section>/.exec(views.Calendar())[1]}</section></section><section>${views.Calendar().split('</section>').slice(1).join('</section>')}</section></div>`},
Tasks(){const [top,...cards]=views.Tasks().split(/(?=<section)/);return top+`<div class="wd-cols">${cards.join('')}</div>`},
Lighting(){if(!lightsUp())return views.Lighting();const on=lit(),lv=groupLevel104();return `<div class="wd-lights"><section><button class="ph-c wd-pw ${on?'on':''}" data-phpower aria-label="Turn lights ${on?'off':'on'}">${ic('power',50,1.8)}<span><b>${on?'On':'Off'}</b><small>${on?esc(mood())+` · ${tapWord} to turn off`:`${tapWord} to turn on`}</small></span></button>
 <div class="ph-c"><p class="wd-line"><b>Brightness</b><b>${on?lv:0}%</b></p><div class="ph-bar" role="slider" tabindex="0" aria-label="Brightness" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${on?lv:0}" style="--v:${on?lv:0}%"><i></i><b>${on?lv:0}%</b></div></div>${lost()}<button class="ph-c ph-line" data-phfull>Edit presets and colors${ic('next',18,2)}</button></section><div class="wd-sc">${scenes102.map(scTile).join('')}</div></div>`},
Weather(){const w=wx();if(!w)return `<div class="wd-weather"><section class="ph-c wd-now">${icon('cloud')}<h3>${display.city?'Loading weather…':'No city set'}</h3>${display.city?'':'<button class="ph-more" data-phtab="Settings">Choose one in Settings</button>'}</section></div>`;const c=w.current,h=w.hourly,d=w.daily,i=wxInfo(c.weather_code),at=Math.max(0,h?.time?.findIndex(x=>x>=c.time.slice(0,13)+':00')??0),line=(n,v)=>`<dt>${n}</dt><dd>${v}</dd>`;
 return `<div class="wd-weather"><section class="ph-c wd-now">${icon(i[1])}<p class="deg">${R(c.temperature_2m)}°</p><h3>${esc(i[0])}</h3><p>${esc(display.city.label)}</p><dl>${c.apparent_temperature!=null?line('Feels like',R(c.apparent_temperature)+'°'):''}${d?.temperature_2m_max?line('High / low',`${R(d.temperature_2m_max[0])}° / ${R(d.temperature_2m_min[0])}°`):''}${c.wind_speed_10m!=null?line('Wind',R(c.wind_speed_10m)+' mph'):''}${c.relative_humidity_2m!=null?line('Humidity',R(c.relative_humidity_2m)+'%'):''}</dl></section>
 <section class="ph-c"><h2>Next hours</h2><div class="wd-strip">${(h?.time||[]).slice(at,at+8).map((t,j)=>{const p=h.precipitation_probability?.[at+j];return `<span><small>${j?hr(t):'Now'}</small>${icon(wxInfo(j?h.weather_code?.[at+j]??c.weather_code:c.weather_code)[1])}<b>${R(j?h.temperature_2m[at+j]:c.temperature_2m)}°</b><small class="pp">${p>=15?p+'%':''}</small></span>`}).join('')}</div></section>
 <section class="ph-c"><h2>This week</h2><div class="wd-strip wk">${(d?.time||[]).slice(0,7).map((t,j)=>`<span><small>${j?asDate(t).toLocaleDateString('en-US',{weekday:'short'}):'Today'}</small>${icon(wxInfo(d.weather_code?.[j]??0)[1])}<b>${R(d.temperature_2m_max[j])}°</b><small>${R(d.temperature_2m_min[j])}°</small></span>`).join('')}</div></section></div>`}};
const wmine=()=>wide()&&!!wviews[tab]&&!(tab==='Lighting'&&fullLights);
let wshown='';
function drawWide(){const on=wide(),m=on&&wmine();root.classList.toggle('wd-on',on);root.classList.toggle('wd-mine',m);if(!on)return;root.classList.toggle('ph-full',tab==='Lighting'&&fullLights);
 put(wd.children[2],ic('plus',22,2.1));put(wnav,WTABS.map(([t,n])=>`<button data-phtab="${t}" ${t===tab?'class="on" aria-current="page"':''}>${n}</button>`).join(''));if(!m){wshown='';return}if(drag)return;
 $('#view').replaceChildren();const same=wshown===tab,top=wpage.scrollTop;put(wpage,wviews[tab]());wpage.scrollTop=same?top:0;if(!same){wshown=tab;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)wpage.animate?.([{opacity:0},{opacity:1}],{duration:180,easing:'ease-out'})}}
setInterval(()=>{if(wmine()&&tab==='Overview'&&!document.hidden){const x=wpage.querySelector('.wd-time'),t=new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}).replace(/\s*[AP]M$/i,'');if(x&&x.textContent!==t)render()}},1000);

const mine=()=>phoneFace()&&!!views[tab]&&!(tab==='Lighting'&&fullLights);
function put(n,h){if(n._h!==h){n._h=h;n.innerHTML=h}}
function draw(){drawWide();const phone=phoneFace();root.classList.toggle('ph-on',phone);if(!phone)return;
 const m=mine();root.classList.toggle('ph-mine',m);root.classList.toggle('ph-full',tab==='Lighting'&&fullLights);if(!m&&fullLights)$('#heading').textContent='Lights';
 put(tabs,TABS.map(([t,n,i])=>`<button data-phtab="${t}" ${t===tab||(t==='Overview'&&tab==='Settings')?'class="on" aria-current="page"':''}>${ic(i,25)}<span>${n}</span></button>`).join(''));
 if(!m){shown='';return}
 if(drag)return;$('#view').replaceChildren();const same=shown===tab,top=page.scrollTop;put(page,views[tab]());page.scrollTop=same?top:0;
 if(!same){shown=tab;if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&page.animate)page.animate([{opacity:.4,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:200,easing:'ease-out'})}}
const before=render;
render=function(){if(wide()){if(!wviews[tab]&&tab!=='Settings')tab='Overview';if(tab!=='Lighting')fullLights=false;if(tab!=='Calendar')month=''}if(phoneFace()){if(!views[tab]&&tab!=='Settings')tab='Overview';if(tab!=='Lighting')fullLights=false;if(tab!=='Calendar')month=''}if(wmine())try{before()}catch(e){console.warn(e)}else before();draw()};

document.addEventListener('click',e=>{if(!phoneFace()&&!wide())return;const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.closest('.shell header')&&d.tab==='Overview'&&fullLights){e.stopPropagation();e.preventDefault();fullLights=false;render();return}
 if(d.phtab){const again=d.phtab===tab&&(mine()||wmine());fullLights=false;if(again){if(tab==='Calendar'){selectedDay=dayKey();month='';render()}(wide()?wpage:page).scrollTo({top:0,behavior:'smooth'})}else navigate(d.phtab)}
 else if('phadd'in d)add.showModal();
 else if('phnew'in d){add.close();if(d.phnew)openAfter(d.phnew)}
 else if('phpower'in d){roomCommand102({power:lit()?'off':'on'});render()}
 else if(d.phday){selectedDay=d.phday;if(d.phday.slice(0,7)!==month)month=d.phday.slice(0,7);render()}
 else if('phtoday'in d){selectedDay=dayKey();month='';render()}
 else if(d.phmonth)turn(+d.phmonth);
 else if('phdone'in d){doneOpen=!doneOpen;render()}
 else if('phall'in d){allScenes=!allScenes;render()}
 else if('phfull'in d){fullLights=true;render();window.scrollTo(0,0)}
},true);
add.addEventListener('click',e=>{if(e.target===add)add.close()});
function openAfter(kind){if(kind==='event')selectedDay=dayKey();openEditor(kind)}
function turn(n){const [y,m]=month.split('-').map(Number),d=new Date(y,m-1+n,1);month=dayKey(d).slice(0,7);selectedDay=month===dayKey().slice(0,7)?dayKey():dayKey(d);render()}
// Swipe across the month to change it.
let sw=null;page.addEventListener('touchstart',e=>{const t=e.touches[0];sw=e.target.closest('.ph-cal')?{x:t.clientX,y:t.clientY}:null},{passive:true});
page.addEventListener('touchend',e=>{if(!sw)return;const t=e.changedTouches[0],x=t.clientX-sw.x,y=t.clientY-sw.y;sw=null;if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.6)turn(x<0?1:-1)},{passive:true});
// Brightness: drag or tap the bar.
const at=e=>{const r=drag.el.getBoundingClientRect();return Math.max(0,Math.min(100,Math.round((e.clientX-r.left)/r.width*100)))},paint=v=>{drag.v=v;drag.el.style.setProperty('--v',v+'%');drag.el.lastChild.textContent=v+'%'};
for(const page of [el.firstChild,wpage]){
page.addEventListener('pointerdown',e=>{const b=e.target.closest('.ph-bar');if(!b||!e.isPrimary)return;drag={el:b};lightDrag098=true;b.setPointerCapture(e.pointerId);paint(at(e))});
page.addEventListener('pointermove',e=>{if(drag)paint(at(e))});
const drop=send=>{if(!drag)return;const v=drag.v;drag=null;lightDrag098=false;if(send)commit104('all',v);page._h='';render()};
page.addEventListener('pointerup',()=>drop(true));page.addEventListener('pointercancel',()=>drop(false));
page.addEventListener('keydown',e=>{if(!e.target.matches('.ph-bar'))return;const s=/Right|Up/.test(e.key)?5:/Left|Down/.test(e.key)?-5:0;if(s){e.preventDefault();commit104('all',Math.max(0,Math.min(100,groupLevel104()+s)));render();page.querySelector('.ph-bar')?.focus()}});
}
window.addEventListener('resize',()=>{if(phoneFace()!==root.classList.contains('ph-on')||wide()!==root.classList.contains('wd-on'))render()});
// Briefings on the phone keep to what the phone shows: no weather, goals, habits or focus.
new MutationObserver(()=>{if(phoneFace())for(const h of briefingEl110.querySelectorAll('h2,h3'))if(/weather|goal|habit|focus/i.test(h.textContent))h.closest('section,article')?.remove()}).observe(briefingEl110,{childList:true,subtree:true});
let day=dayKey();setInterval(()=>{if(document.hidden||!mine()||tab!=='Overview'&&day===dayKey())return;if(day!==dayKey()){if(selectedDay===day)selectedDay=dayKey();day=dayKey()}draw()},30000);
render();
})();
