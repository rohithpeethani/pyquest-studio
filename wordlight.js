// A moving light follows word boundaries in Pico's narration.
let wordLightEnabled=true;
try{wordLightEnabled=localStorage.getItem('pyquest-word-light')!=='off';}catch{}
let lightWords=[],lightIndex=-1,lightTimer=null,lightRange=null,lightRoot=null,lightText='',lightMap=null,lightBoundary=false,lightUtterance=null,lightFrame=0;
const lightCaption=document.createElement('div');
lightCaption.id='wordCaption';lightCaption.className='word-caption';lightCaption.hidden=true;lightCaption.setAttribute('aria-hidden','true');
lightCaption.innerHTML='<small>✦ Pico is saying</small><div id="wordCaptionText"></div>';
document.body.appendChild(lightCaption);
const lightGlow=document.createElement('div');
lightGlow.className='word-glow';lightGlow.hidden=true;lightGlow.setAttribute('aria-hidden','true');document.body.appendChild(lightGlow);
function clearWordLight(){
 if(lightTimer){clearTimeout(lightTimer);lightTimer=null;}
 if(window.CSS?.highlights)CSS.highlights.delete('pyquest-word');
 lightRange=null;lightRoot=null;lightMap=null;lightUtterance=null;lightIndex=-1;
 lightCaption.hidden=true;lightGlow.hidden=true;
}
function rangeInText(root,start,end){
 if(!root||start<0||end<=start)return null;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let node,offset=0,first=null,last=null,firstOffset=0,lastOffset=0;
 while((node=walker.nextNode())){
  const size=node.textContent.length;
  if(!first&&start<offset+size){first=node;firstOffset=start-offset;}
  if(end<=offset+size){last=node;lastOffset=end-offset;break;}
  offset+=size;
 }
 if(!first||!last)return null;
 const range=document.createRange();range.setStart(first,firstOffset);range.setEnd(last,lastOffset);return range;
}
function findWordMap(root,text){
 if(!root)return null;
 const raw=root.textContent,at=raw.indexOf(text);
 if(at>=0)return {offset:at,from:0,to:text.length};
 const trimmed=raw.trim(),inSpeech=text.indexOf(trimmed);
 if(trimmed&&inSpeech>=0)return {offset:raw.indexOf(trimmed)-inSpeech,from:inSpeech,to:inSpeech+trimmed.length};
 return null;
}
function locateGlow(){
 lightFrame=0;if(!lightRange||!lightRoot?.isConnected){lightGlow.hidden=true;return;}
 const r=lightRange.getBoundingClientRect();
 if(!r.width||r.bottom<0||r.top>window.innerHeight||r.right<0||r.left>window.innerWidth){lightGlow.hidden=true;return;}
 lightGlow.style.left=(r.left-2)+'px';lightGlow.style.top=(r.top-1)+'px';
 lightGlow.style.width=(r.width+4)+'px';lightGlow.style.height=(r.height+2)+'px';lightGlow.hidden=false;
}
function queueWordGlow(){if(!lightFrame)lightFrame=requestAnimationFrame(locateGlow);}
function lightWord(i){
 if(!wordLightEnabled||i<0||i>=lightWords.length)return;
 lightIndex=i;
 const word=lightWords[i];
 const spans=$('wordCaptionText').children;
 for(let n=0;n<spans.length;n++)spans[n].classList.toggle('word-current',n===i);
 if(window.CSS?.highlights)CSS.highlights.delete('pyquest-word');
 lightRange=null;lightGlow.hidden=true;
 if(lightMap){
  const start=Math.max(word.start,lightMap.from),end=Math.min(word.end,lightMap.to);
  if(end>start)lightRange=rangeInText(lightRoot,start+lightMap.offset,end+lightMap.offset);
 }
 const captionWasHidden=lightCaption.hidden;
 lightCaption.hidden=!!lightRange;
 if(!lightCaption.hidden&&window.matchMedia('(max-width: 900px)').matches){
  const word=spans[i];
  if(word.offsetTop+word.offsetHeight>lightCaption.scrollTop+lightCaption.clientHeight)
   lightCaption.scrollTop=word.offsetTop-lightCaption.clientHeight/2;
 }
 if(captionWasHidden!==lightCaption.hidden&&typeof queueRoam==='function')queueRoam();
 if(lightRange){
  if(window.CSS?.highlights&&typeof Highlight!=='undefined')CSS.highlights.set('pyquest-word',new Highlight(lightRange));
  locateGlow();
 }
}
function scheduleWordFallback(){
 if(lightTimer)clearTimeout(lightTimer);
 if(!wordLightEnabled||lightBoundary||speechState!=='playing')return;
 const word=lightWords[lightIndex];
 const delay=Math.min(1000,Math.max(210,160+(word?.text.length||4)*43))/(Number(voiceSettings.rate)||1);
 lightTimer=setTimeout(()=>{
  if(lightIndex+1<lightWords.length){lightWord(lightIndex+1);scheduleWordFallback();}
 },delay);
}
function bindWordLight(utterance,text){
 clearWordLight();if(!wordLightEnabled||!text)return;
 lightUtterance=utterance;lightText=text;lightRoot=roamTarget;
 lightMap=findWordMap(lightRoot,text);lightBoundary=false;
 lightWords=Array.from(text.matchAll(/\S+/gu),m=>({text:m[0],start:m.index,end:m.index+m[0].length}));
 const caption=$('wordCaptionText');caption.replaceChildren();
 lightWords.forEach((word,i)=>{
  if(i)caption.appendChild(document.createTextNode(' '));
  const span=document.createElement('span');span.textContent=word.text;caption.appendChild(span);
 });
 utterance.onstart=()=>{
  if(lightUtterance!==utterance||!wordLightEnabled)return;
  lightCaption.hidden=!!lightMap;lightWord(0);
  lightTimer=setTimeout(()=>{if(!lightBoundary)scheduleWordFallback();},350);
 };
 utterance.onboundary=e=>{
  if(lightUtterance!==utterance||!wordLightEnabled||(e.name&&e.name!=='word'))return;
  lightBoundary=true;if(lightTimer)clearTimeout(lightTimer);
  const i=lightWords.findIndex(w=>e.charIndex>=w.start&&e.charIndex<w.end);
  if(i>=0)lightWord(i);
 };
 utterance.addEventListener('error',()=>{if(lightUtterance===utterance)clearWordLight();});
}
const stopWithWordLight=stopSpeech;
stopSpeech=function(){clearWordLight();stopWithWordLight();};
const speakWithWordLight=speakChunk;
speakChunk=function(id){
 if(id===speechId&&speechIndex>=speechChunks.length)clearWordLight();
 speakWithWordLight(id);
};
const voicePanelBeforeWordLight=voicePanel;
voicePanel=function(){
 return voicePanelBeforeWordLight().replace('</details>','<label><input type="checkbox" id="wordLightToggle" '+(wordLightEnabled?'checked':'')+'> Highlight spoken words</label></details>');
};
document.addEventListener('change',e=>{
 if(e.target.id!=='wordLightToggle')return;
 wordLightEnabled=e.target.checked;
 try{localStorage.setItem('pyquest-word-light',wordLightEnabled?'on':'off');}catch{}
 if(!wordLightEnabled)clearWordLight();
});
document.addEventListener('click',e=>{
 if(e.target.closest('button')?.id!=='picoPause')return;
 if(speechState==='paused'&&lightTimer){clearTimeout(lightTimer);lightTimer=null;}
 if(speechState==='playing'&&!lightBoundary&&lightUtterance)scheduleWordFallback();
});
window.addEventListener('scroll',queueWordGlow,{passive:true});
window.addEventListener('resize',queueWordGlow);

