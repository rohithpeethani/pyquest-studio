// Pico follows the current explanation throughout the lesson.
let roamTargets=[],roamTarget=null,roamFollowing=true,roamDrag=null,roamPosition={x:16,y:100},roamFrame=0;
const roamGuide=document.createElement('div');
roamGuide.id='roamGuide';roamGuide.className='roam-guide';roamGuide.hidden=true;
roamGuide.innerHTML=`<button class="roam-grip" id="roamGrip" aria-label="Move Pico with arrow keys or drag"><span class="roam-art">${art.replace('viewBox="0 0 360 280"','viewBox="75 15 230 255"')}</span><span class="roam-wand" aria-hidden="true">➜</span></button><button class="roam-follow" id="roamFollow">Following</button>`;
document.body.appendChild(roamGuide);
const lessonBeforeRoaming=lesson;
const voicePanelBeforeRoaming=voicePanel;
voicePanel=function(){
 return voicePanelBeforeRoaming().replace('</section>','<button class="secondary" id="summonPico">Show moving Pico</button><small class="roam-hint">Pico follows the explanation. Drag him to move freely.</small></section>');
};
lesson=function(i,j){
 let html=lessonBeforeRoaming(i,j);
 if(!modules[i]?.lessons[j])return html;
 html=html.replace('<h1 class="page-title" style="margin:8px 0 20px">','<h1 data-roam="title" class="page-title" style="margin:8px 0 20px">');
 html=html.replace('<h2>What you’ll learn</h2><p>','<h2>What you’ll learn</h2><p data-roam="intro">');
 html=html.replace('<div class="pico-note">','<div data-roam="tip" class="pico-note">');
 html=html.replace('<h2>Example</h2>','<h2 data-roam="example">Example</h2>');
 html=html.replace('<h2>Quick check</h2><p>','<h2>Quick check</h2><p data-roam="quiz">');
 return html;
};
function roamClamp(x,min,max){return Math.max(min,Math.min(max,x));}
function placeRoam(x,y){
 const w=roamGuide.offsetWidth||76,h=roamGuide.offsetHeight||90;
 const mobile=window.matchMedia('(max-width: 900px)').matches&&document.body.classList.contains('mobile-reading');
 const caption=$('wordCaption');
 const reserved=mobile&&!document.body.classList.contains('keyboard-open')?82+(caption&&!caption.hidden?caption.offsetHeight+12:0):0;
 roamPosition={x:roamClamp(x,6,window.innerWidth-w-6),y:roamClamp(y,6,window.innerHeight-h-6-reserved)};
 roamGuide.style.left=roamPosition.x+'px';roamGuide.style.top=roamPosition.y+'px';
}
function positionRoam(){
 roamFrame=0;if(roamGuide.hidden||!roamFollowing||!roamTarget?.isConnected)return;
 const r=roamTarget.getBoundingClientRect(),w=roamGuide.offsetWidth||76,h=roamGuide.offsetHeight||90;
 const vw=window.innerWidth,vh=window.innerHeight;
 let x,y,side;
 if(r.left>w+14){x=r.left-w-8;y=(r.top+r.bottom-h)/2;side='right';}
 else if(r.right+w+14<vw){x=r.right+8;y=(r.top+r.bottom-h)/2;side='left';}
 else if(r.top>h+12){x=r.left+Math.min(32,r.width/2);y=r.top-h-8;side='down';}
 else{x=r.left+Math.min(32,r.width/2);y=r.bottom+8;side='up';}
 roamGuide.dataset.side=side;placeRoam(x,y);
}
function queueRoam(){if(!roamFrame)roamFrame=requestAnimationFrame(positionRoam);}
function movePico(selector,scroll=true){
 if(!selector)return;
 const target=document.querySelector('#content '+selector);if(!target)return;
 if(roamTarget)roamTarget.classList.remove('roam-target');
 roamTarget=target;roamTarget.classList.add('roam-target');
 roamGuide.hidden=false;document.body.classList.add('roam-active');
 if(!roamFollowing)return;
 const r=target.getBoundingClientRect();
 if(scroll&&(r.top<60||r.bottom>window.innerHeight-35))target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});
 positionRoam();
}
function hideRoam(){
 if(roamTarget)roamTarget.classList.remove('roam-target');
 roamTarget=null;roamGuide.hidden=true;roamFollowing=true;
 document.body.classList.remove('roam-active');
 $('roamFollow').textContent='Following';
}
makeNarration=function(l){
 const chunks=[],targets=[];
 const add=(text,target)=>{chunks.push(text);targets.push(target);};
 add(`Let’s take a look at ${l[0]}.`,'[data-roam="title"]');
 add(l[1],'[data-roam="intro"]');
 const m=modules.findIndex(m=>m.lessons.includes(l)),j=m<0?-1:modules[m].lessons.indexOf(l);
 if(lessonNotes[m]?.[j])add(lessonNotes[m][j],'[data-roam="tip"]');
 add('Now, let’s follow the example together.','[data-roam="example"]');
 l[2].split('\n').forEach((line,i)=>{
  if(!line.trim()||line.trim().startsWith('#'))return;
  add(spokenStep(line),`[data-code-line="${i}"]`);
 });
 add(`Before you move on, try this question. ${l[3]}`,'[data-roam="quiz"]');
 roamTargets=targets;
 pointerSpeechLines=targets.map(t=>{const match=t.match(/data-code-line="(\d+)"/);return match?+match[1]:null;});
 return chunks;
};
const speakWithRoaming=speakChunk;
speakChunk=function(id){
 if(id===speechId){
  if(speechIndex>=speechChunks.length)hideRoam();
  else movePico(roamTargets[speechIndex]);
 }
 speakWithRoaming(id);
};
const stopWithRoaming=stopSpeech;
stopSpeech=function(){stopWithRoaming();hideRoam();};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.codeLine!==undefined)movePico(`[data-code-line="${b.dataset.codeLine}"]`,false);
 if(b.id==='pointerPrev'||b.id==='pointerNext')movePico(`[data-code-line="${pointerLine}"]`,false);
 if(b.id==='summonPico'){
  if(!roamGuide.hidden){hideRoam();return;}
  roamFollowing=true;movePico('[data-roam="title"]',false);
 }
 if(b.id==='roamFollow'){
  roamFollowing=!roamFollowing;b.textContent=roamFollowing?'Following':'Free move';
  if(roamFollowing)queueRoam();
 }
});
const grip=$('roamGrip');
grip.addEventListener('pointerdown',e=>{
 if(e.button!==0)return;
 roamDrag={id:e.pointerId,dx:e.clientX-roamPosition.x,dy:e.clientY-roamPosition.y};
 grip.setPointerCapture(e.pointerId);roamGuide.classList.add('dragging');
});
grip.addEventListener('pointermove',e=>{
 if(!roamDrag||roamDrag.id!==e.pointerId)return;
 if(Math.abs(e.clientX-roamPosition.x-roamDrag.dx)+Math.abs(e.clientY-roamPosition.y-roamDrag.dy)<2)return;
 roamFollowing=false;$('roamFollow').textContent='Free move';
 placeRoam(e.clientX-roamDrag.dx,e.clientY-roamDrag.dy);
});
function endRoamDrag(){roamDrag=null;roamGuide.classList.remove('dragging');}
grip.addEventListener('pointerup',endRoamDrag);grip.addEventListener('pointercancel',endRoamDrag);
grip.addEventListener('keydown',e=>{
 const delta={ArrowLeft:[-16,0],ArrowRight:[16,0],ArrowUp:[0,-16],ArrowDown:[0,16]}[e.key];
 if(!delta)return;e.preventDefault();roamFollowing=false;$('roamFollow').textContent='Free move';
 placeRoam(roamPosition.x+delta[0],roamPosition.y+delta[1]);
});
window.addEventListener('scroll',queueRoam,{passive:true});
window.addEventListener('resize',queueRoam);
window.addEventListener('hashchange',hideRoam);
render();

