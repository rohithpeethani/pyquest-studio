// Touch navigation and a compact player for smaller screens.
studioIcons.play='<path d="m8 5 11 7-11 7V5Z"/>';
studioIcons.pause='<path d="M8 5v14m8-14v14"/>';
studioIcons.stop='<rect x="6" y="6" width="12" height="12" rx="2"/>';
const mobileNav=document.createElement('nav');
mobileNav.className='mobile-nav';mobileNav.setAttribute('aria-label','Main navigation');
const mobileTabs=[['home','grid','Home'],['curriculum','path','Path'],['practice','terminal','Practice'],['review','target','Review'],['progress','chart','Progress']];
mobileNav.innerHTML=mobileTabs.map(([page,icon,label])=>'<button data-page="'+page+'">'+studioIcon(icon)+'<span>'+label+'</span></button>').join('');
document.body.appendChild(mobileNav);
const mobileBrand=document.createElement('a');
mobileBrand.className='mobile-brand';mobileBrand.href='#home';mobileBrand.setAttribute('aria-label','PyQuest home');
mobileBrand.innerHTML='<span>'+studioIcon('code')+'</span>PyQuest';
document.querySelector('header').prepend(mobileBrand);
const mobileBack=document.createElement('button');
mobileBack.className='mobile-back';mobileBack.setAttribute('aria-label','Back to module');
mobileBack.innerHTML='<span aria-hidden="true">←</span>';
mobileBrand.before(mobileBack);
const mobilePlayer=document.createElement('div');
mobilePlayer.className='mobile-player';
mobilePlayer.innerHTML='<div class="mobile-player-pico">'+art.replace('viewBox="0 0 360 280"','viewBox="75 15 230 255"')+'</div><div class="mobile-player-info"><strong>Pico</strong><small id="mobileVoiceStatus">Ready to listen</small></div><button id="mobilePlay" aria-label="Listen to Pico">'+studioIcon('play')+'</button><button id="mobileStop" aria-label="Stop narration" disabled>'+studioIcon('stop')+'</button>';
document.body.appendChild(mobilePlayer);
function syncMobile(){
 const route=(location.hash.slice(1)||'home').split('/')[0];
 const page=['module','lesson'].includes(route)?'curriculum':route;
 document.body.classList.toggle('mobile-reading',route==='lesson');
 mobileNav.querySelectorAll('button').forEach(b=>{
  const active=b.dataset.page===page;b.classList.toggle('active',active);
  if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
 });
 syncMobileVoice();
}
function syncMobileVoice(){
 const play=$('mobilePlay'),stop=$('mobileStop'),status=$('mobileVoiceStatus');
 if(!play||!stop||!status)return;
 const playing=speechState==='playing',paused=speechState==='paused';
 play.innerHTML=studioIcon(playing?'pause':'play');
 play.setAttribute('aria-label',playing?'Pause narration':paused?'Resume narration':'Listen to Pico');
 play.disabled=!speechAvailable;stop.disabled=!playing&&!paused;
 status.textContent=!speechAvailable?'Voice unavailable':playing?'Speaking':paused?'Paused':'Ready to listen';
}
const voiceUIBeforeMobile=voiceUI;
voiceUI=function(message){voiceUIBeforeMobile(message);syncMobileVoice();};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='mobilePlay'){
  if(speechState==='idle'){
   const [,m,l]=location.hash.slice(1).split('/');startSpeech(+m,+l);
  }else if($('picoPause'))$('picoPause').click();
  syncMobileVoice();
 }
 if(b.id==='mobileStop'){stopSpeech();syncMobileVoice();}
 if(b===mobileBack){
  const [,m]=location.hash.slice(1).split('/');go('module/'+(Number(m)||0));
 }
});
const renderBeforeMobile=render;
render=function(){renderBeforeMobile();syncMobile();};
function updateKeyboardLayout(){
 const v=window.visualViewport;
 const editing=['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName);
 const open=!!v&&editing&&window.innerHeight-v.height>130;
 document.body.classList.toggle('keyboard-open',open);
}
if(window.visualViewport)window.visualViewport.addEventListener('resize',updateKeyboardLayout);
document.addEventListener('focusin',updateKeyboardLayout);
document.addEventListener('focusout',()=>requestAnimationFrame(updateKeyboardLayout));
window.addEventListener('resize',updateKeyboardLayout);
window.addEventListener('hashchange',syncMobile);
syncMobile();

function addMobileCodeTools(){
 document.querySelectorAll('textarea.editor').forEach(editor=>{
  if(editor.nextElementSibling?.classList.contains('mobile-code-tools'))return;
  const tools=document.createElement('div');tools.className='mobile-code-tools';
  tools.innerHTML='<span>Code tools</span><button class="secondary" data-code-tool="indent">Indent</button><button class="secondary" data-code-tool="outdent">Outdent</button>';
  editor.insertAdjacentElement('afterend',tools);
  tools.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
   const start=editor.selectionStart,end=editor.selectionEnd,code=editor.value;
   if(b.dataset.codeTool==='indent'&&start===end){
    editor.setRangeText('    ',start,end,'end');
   }else{
    const lineStart=start===0?0:code.lastIndexOf('\n',start-1)+1;
    const block=code.slice(lineStart,end);
    const changed=block.split('\n').map(line=>b.dataset.codeTool==='indent'?'    '+line:line.replace(/^ {1,4}/,'')).join('\n');
    editor.setRangeText(changed,lineStart,end,start===end?'end':'select');
   }
   editor.dispatchEvent(new Event('input',{bubbles:true}));editor.focus();
  }));
  editor.addEventListener('beforeinput',e=>{
   if(!['insertLineBreak','insertParagraph'].includes(e.inputType)||e.isComposing||!window.matchMedia('(max-width: 900px)').matches)return;
   const start=editor.selectionStart,end=editor.selectionEnd;
   const prefix=editor.value.slice(0,start).split('\n').pop();
   const indent=(prefix.match(/^ */)||[''])[0]+(prefix.trimEnd().endsWith(':')?'    ':'');
   e.preventDefault();editor.setRangeText('\n'+indent,start,end,'end');
   editor.dispatchEvent(new Event('input',{bubbles:true}));
  });
 });
}
const mobileRenderWithTools=render;
render=function(){mobileRenderWithTools();addMobileCodeTools();};
const challengeBeforeMobile=challengePage;
challengePage=function(i){challengeBeforeMobile(i);addMobileCodeTools();};
addMobileCodeTools();

