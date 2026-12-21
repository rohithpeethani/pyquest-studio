// PyQuest Studio visual system and learning dashboard.
const studioIcons={
 search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 path:'<path d="M5 19V6a3 3 0 0 1 3-3h11v15H8a3 3 0 0 0-3 3m0-2a3 3 0 0 1 3-3h11"/><path d="M9 7h6m-6 4h5"/>',
 terminal:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/>',
 chart:'<path d="M4 20h16M7 16v-5m5 5V5m5 11V8"/>',
 users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m1-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v1"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 code:'<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/>',
 branch:'<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M6 7v10m12-10c0 6-12 3-12 10"/>',
 layers:'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>',
 function:'<path d="M17 4h-2c-3 0-4 3-5 8l-1 5c-.5 3-2 4-5 3m3-10h10"/>',
 spark:'<path d="m12 2 2.3 7.7L22 12l-7.7 2.3L12 22l-2.3-7.7L2 12l7.7-2.3L12 2Z"/>',
 cube:'<path d="m12 3 9 5v9l-9 5-9-5V8l9-5Zm0 9 9-4m-9 4L3 8m9 4v10"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 award:'<circle cx="12" cy="9" r="6"/><path d="m8 14-1 7 5-3 5 3-1-7"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
 focus:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
 bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z"/>'
};
function studioIcon(name){return '<svg class="studio-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(studioIcons[name]||studioIcons.spark)+'</svg>';}
const moduleIcons=['code','branch','layers','function','spark','path','cube','layers','target','clock','bolt','award'];
const moduleTones=['violet','teal','amber','blue','rose','teal','violet','blue','amber','violet','teal','rose'];
function studioScene(){
 const robot=art.replace('viewBox="0 0 360 280"','x="116" y="12" width="222" height="242" viewBox="75 15 230 255"');
 return '<svg class="studio-scene" viewBox="0 0 390 280" role="img" aria-label="Pico in a glowing Python learning studio"><defs><radialGradient id="sceneGlow"><stop stop-color="#927aff" stop-opacity=".62"/><stop offset="1" stop-color="#7054de" stop-opacity="0"/></radialGradient><linearGradient id="terminalGlass" x2="1" y2="1"><stop stop-color="#49427d"/><stop offset="1" stop-color="#292449"/></linearGradient><pattern id="sceneDots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#b3a5ff" opacity=".3"/></pattern></defs><rect width="390" height="280" fill="url(#sceneDots)"/><ellipse cx="232" cy="134" rx="155" ry="132" fill="url(#sceneGlow)"/><g fill="none" stroke="#b7a6ff" opacity=".26"><ellipse cx="226" cy="137" rx="139" ry="104" transform="rotate(-17 226 137)"/><ellipse cx="226" cy="137" rx="162" ry="122" transform="rotate(-17 226 137)"/><circle cx="228" cy="134" r="91" stroke-dasharray="3 7"/></g><g fill="#dfd4ff"><path d="m72 50 2 7 7 2-7 2-2 7-2-7-7-2 7-2Z"/><path d="m345 72 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/><circle cx="101" cy="108" r="3"/><circle cx="361" cy="135" r="3"/><circle cx="141" cy="37" r="2"/></g>'+robot+'<g transform="translate(18 154) rotate(-6 55 37)"><rect width="111" height="73" rx="12" fill="url(#terminalGlass)" stroke="#9b8be8"/><circle cx="14" cy="13" r="3" fill="#ffab95"/><circle cx="25" cy="13" r="3" fill="#f7cf80"/><circle cx="36" cy="13" r="3" fill="#83ddbb"/><path d="M9 23h93" stroke="#71659f"/><text x="12" y="42" fill="#c4b4ff" font-family="Consolas,monospace" font-size="10">&gt;&gt;&gt; print(</text><text x="19" y="57" fill="#a8f0ce" font-family="Consolas,monospace" font-size="10">"Hello!")</text></g><g transform="translate(318 199) rotate(9)"><rect width="57" height="31" rx="10" fill="#54448f" stroke="#a99af3"/><path d="m19 10-5 5 5 5m18-10 5 5-5 5m-7-12-4 14" fill="none" stroke="#e5dfff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g></svg>';
}
function studioModuleCard(m,i){
 const completed=m.lessons.filter((_,j)=>done.has(key(i,j))).length;
 const pct=Math.round(completed/m.lessons.length*100);
 const current=done.size<total&&next().m===i;
 return '<button class="studio-module '+(current?'current-module':'')+'" data-module="'+i+'"><div class="studio-module-top"><span class="studio-tile '+moduleTones[i]+'">'+studioIcon(moduleIcons[i])+'</span><span class="studio-index">'+(current?'UP NEXT · ':'MODULE ')+String(i+1).padStart(2,'0')+'</span></div><h3>'+esc(m.title.trim())+'</h3><p>'+esc(m.desc)+'</p><div class="studio-meter"><span style="width:'+pct+'%"></span></div><div class="studio-module-foot"><span>'+completed+' / '+m.lessons.length+' lessons</span><span class="studio-arrow">'+studioIcon('arrow')+'</span></div></button>';
}
card=function(m,i){return studioModuleCard(m,i);};
function studioWeek(){
 const now=new Date(),start=new Date(now);start.setDate(now.getDate()-((now.getDay()+6)%7));
 const days=new Set(learner.days),labels=['M','T','W','T','F','S','S'];
 let goal=3;try{goal=Number(localStorage.getItem('pyquest-week-goal'))||3;}catch{}
 if(![3,5,7].includes(goal))goal=3;
 let count=0;
 const cells=labels.map((label,i)=>{
  const d=new Date(start);d.setDate(start.getDate()+i);
  const k=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  const active=days.has(k);if(active)count++;
  return '<div class="studio-day '+(active?'studied ':'')+(k===todayKey()?'today':'')+'" aria-label="'+k+(active?', studied':'')+'"><span>'+label+'</span><i>'+(active?'✓':'')+'</i></div>';
 }).join('');
 return '<section class="studio-panel"><div class="studio-panel-heading"><span class="studio-tile small violet">'+studioIcon('chart')+'</span><div><h3>Weekly rhythm</h3><small>Your study days</small></div></div><div class="studio-week">'+cells+'</div><div class="studio-goal"><span><strong>'+count+' / '+goal+'</strong> days</span><label>Goal <select id="weeklyGoal" aria-label="Weekly study goal">'+[3,5,7].map(n=>'<option '+(n===goal?'selected':'')+' value="'+n+'">'+n+'</option>').join('')+'</select></label></div></section>';
}
function dailyIndex(){const d=new Date();return (d.getFullYear()*372+d.getMonth()*31+d.getDate())%challenges.length;}
dashboard=function(){
 const n=next(),m=modules[n.m],idx=all.findIndex(x=>x.m===n.m&&x.l===n.l),d=dailyIndex(),complete=done.size===total;
 const order=Array.from({length:modules.length},(_,i)=>(n.m+i)%modules.length).slice(0,4);
 return '<div class="studio-dashboard"><div class="studio-welcome"><div><div class="studio-kicker"><span></span> LEARNING STUDIO</div><h1>Welcome, '+esc(learner.name||'Learner')+'</h1><p>Your Python learning space is ready.</p></div><div class="studio-pill">'+studioIcon('spark')+' '+xp()+' XP</div></div><section class="studio-hero"><div class="studio-hero-copy"><div class="studio-hero-tag"><i></i> PICO’S GUIDED PATH</div><h2>'+(complete?'Your Python journey continues':'Learn Python with Pico')+'</h2><p>'+(complete?'You’ve completed the course. Revisit a lesson or take on a coding challenge.':'Build real Python skills with friendly explanations, spoken walkthroughs and hands-on practice.')+'</p><button class="studio-cta" data-lesson="'+key(n.m,n.l)+'">'+(complete?'Review a lesson':done.size?'Continue lesson':'Start first lesson')+' '+studioIcon('arrow')+'</button><div class="studio-hero-meta"><span>'+studioIcon('path')+' '+esc(m.title.trim())+'</span><span>Lesson '+(idx+1)+' of '+total+'</span></div></div><div class="studio-art">'+studioScene()+'</div></section><div class="studio-dashboard-grid"><section><div class="studio-section-head"><div><div class="studio-kicker"><span></span> COURSE MAP</div><h2>Learning path</h2><p>Explore the next modules in your journey.</p></div><button class="studio-link" data-route="curriculum">View all '+studioIcon('arrow')+'</button></div><div class="studio-modules">'+order.map(i=>studioModuleCard(modules[i],i)).join('')+'</div></section><aside class="studio-rail"><div class="studio-section-head"><div><div class="studio-kicker"><span></span> YOUR ACTIVITY</div><h2>Study space</h2><p>Small steps add up.</p></div></div>'+studioWeek()+'<section class="studio-panel studio-daily"><div class="studio-panel-heading"><span class="studio-tile small amber">'+studioIcon('bolt')+'</span><div><h3>Daily challenge</h3><small>Hands-on practice</small></div></div><h4>'+esc(challenges[d].title)+'</h4><p>Put your Python knowledge to work with an automatically checked exercise.</p><button class="studio-link" data-related="'+d+'">'+(learner.challenges.includes(d)?'Practice again':'Try challenge')+' '+studioIcon('arrow')+'</button></section></aside></div></div>';
};
const studioLessonBase=lesson;
lesson=function(i,j){
 const html=studioLessonBase(i,j);if(!modules[i]?.lessons[j])return html;
 const pos=all.findIndex(x=>x.m===i&&x.l===j)+1;
 const related=[0,1,2,4,4,7,6,8,9,10,11,11][i];
 const bar='<div class="studio-lessonbar"><span>'+studioIcon('path')+' Lesson '+pos+' of '+total+'</span><button class="studio-link" id="focusToggle">'+studioIcon('focus')+' '+(document.body.classList.contains('focus-reading')?'Exit focus':'Focus mode')+'</button></div>';
 const practice='<div class="studio-related"><div><strong>Put it into practice</strong><small>Related challenge · '+esc(challenges[related].title)+'</small></div><button class="studio-link" data-related="'+related+'">Open '+studioIcon('arrow')+'</button></div>';
 return bar+html.replace('</section><section class="panel"><h2>Quick check','</section>'+practice+'<section class="panel"><h2>Quick check');
};
let pendingStudioChallenge=null;
function openStudioChallenge(i){
 if(!challenges[i])return;
 if(location.hash==='#practice'){challengePage(i);return;}
 pendingStudioChallenge=i;go('practice');
}
window.addEventListener('hashchange',()=>{
 if(pendingStudioChallenge!==null&&location.hash==='#practice'){const i=pendingStudioChallenge;pendingStudioChallenge=null;challengePage(i);}
 else pendingStudioChallenge=null;
 if(!location.hash.startsWith('#lesson/'))document.body.classList.remove('focus-reading');
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.related!==undefined)openStudioChallenge(+b.dataset.related);
 if(b.id==='focusToggle'){
  document.body.classList.toggle('focus-reading');
  b.innerHTML=studioIcon('focus')+' '+(document.body.classList.contains('focus-reading')?'Exit focus':'Focus mode');
 }
});
document.addEventListener('change',e=>{
 if(e.target.id==='weeklyGoal'){try{localStorage.setItem('pyquest-week-goal',e.target.value);}catch{}render();}
});
const navVisuals=[['home','grid','Dashboard'],['curriculum','path','Learning path'],['practice','terminal','Practice lab'],['progress','chart','My progress']];
navVisuals.forEach(([page,icon,label])=>{
 const b=document.querySelector('#nav [data-page="'+page+'"]');if(b)b.innerHTML=studioIcon(icon)+'<span class="nav-text">'+label+'</span>';
});
const accountNav=$('accountNav');if(accountNav)accountNav.innerHTML=studioIcon('users')+'<span class="nav-text">Learner accounts</span>';
const brandIcon=document.querySelector('.brand-icon');if(brandIcon)brandIcon.innerHTML=studioIcon('code');
const searchButton=$('searchOpen');if(searchButton){searchButton.innerHTML=studioIcon('search')+'<span>Search lessons</span><kbd>Ctrl K</kbd>';searchButton.setAttribute('aria-label','Search lessons');}
const mini=document.querySelector('.guide-mini');
if(mini)mini.innerHTML='<div class="sidebar-pico">'+art.replace('viewBox="0 0 360 280"','viewBox="75 15 230 255"')+'</div><div><strong>Pico</strong><small>Your learning guide</small></div><i></i>';
const sideBottom=document.querySelector('.side-bottom');
if(sideBottom){const p=document.createElement('div');p.className='sidebar-progress';p.id='sidebarProgress';sideBottom.prepend(p);}
function refreshStudioSidebar(){
 const p=$('sidebarProgress');if(p)p.innerHTML='<div><strong>Course progress</strong><span>'+percent()+'%</span></div><div class="studio-meter"><span style="width:'+percent()+'%"></span></div><small>'+done.size+' of '+total+' lessons</small>';
}
const studioRenderBase=render;
render=function(){studioRenderBase();refreshStudioSidebar();const crumb=$('crumb');if(crumb)crumb.innerHTML=crumb.innerHTML.replace('Workspace','Studio');};
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!$('searchDialog').open){e.preventDefault();openSearch();}
});
render();

