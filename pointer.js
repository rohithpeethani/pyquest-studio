// Pico's line pointer follows the lesson example and spoken walkthrough.
let pointerLine=0,pointerCount=0,pointerSpeechLines=[];
function setCodeLine(index){
 const stage=$('pointerStage');if(!stage||!pointerCount)return;
 pointerLine=Math.max(0,Math.min(pointerCount-1,Number(index)||0));
 stage.style.setProperty('--line-index',pointerLine);
 stage.querySelectorAll('[data-code-line]').forEach(b=>{
  const active=+b.dataset.codeLine===pointerLine;
  b.classList.toggle('line-active',active);
  if(active)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
 });
 const label=$('pointerPosition');if(label)label.textContent='Line '+(pointerLine+1)+' of '+pointerCount;
 if($('pointerPrev'))$('pointerPrev').disabled=pointerLine===0;
 if($('pointerNext'))$('pointerNext').disabled=pointerLine===pointerCount-1;
}
function pointerExample(code){
 const lines=code.split('\n');
 const miniArt=art.replace('viewBox="0 0 360 280"','viewBox="75 15 230 255"');
 return `<div class="pointer-example"><div class="pointer-toolbar"><strong>Follow Pico</strong><div><button class="secondary" id="pointerPrev" aria-label="Previous code line">←</button><span id="pointerPosition" aria-live="polite">Line 1 of ${lines.length}</span><button class="secondary" id="pointerNext" aria-label="Next code line">→</button></div></div><div class="pointer-stage" id="pointerStage" style="--line-index:0"><div class="pointer-rail" aria-hidden="true"><div class="pointer-mascot">${miniArt}<svg class="pointer-stick" viewBox="0 0 38 14"><path d="M1 9L34 5" stroke="#5945b4" stroke-width="4" stroke-linecap="round"/><circle cx="34" cy="5" r="3.5" fill="#ffbd80" stroke="#5945b4" stroke-width="1.5"/></svg></div></div><div class="pointer-code"><div class="pointer-code-inner">${lines.map((line,i)=>`<button class="code-line ${i===0?'line-active':''}" data-code-line="${i}" aria-label="Line ${i+1}: ${esc(line.trim()||'blank')}"><span class="line-num" aria-hidden="true">${i+1}</span><span>${esc(line)||' '}</span></button>`).join('')}</div></div></div></div>`;
}
const lessonBeforePointer=lesson;
lesson=function(i,j){
 const html=lessonBeforePointer(i,j),l=modules[i]?.lessons[j];if(!l)return html;
 pointerLine=0;pointerCount=l[2].split('\n').length;
 return html.replace(`<pre class="codebox">${esc(l[2])}</pre>`,pointerExample(l[2]));
};
const oldStopSpeech=stopSpeech;
stopSpeech=function(){oldStopSpeech();setCodeLine(0);};
makeNarration=function(l){
 const chunks=[`Let’s take a look at ${l[0]}.`,l[1],'Now, let’s follow the example together.'];
 pointerSpeechLines=[0,0,0];
 l[2].split('\n').forEach((line,i)=>{
  if(!line.trim()||line.trim().startsWith('#'))return;
  chunks.push(spokenStep(line));pointerSpeechLines.push(i);
 });
 chunks.push(`Before you move on, try this question. ${l[3]}`);pointerSpeechLines.push(null);
 return chunks;
};
const oldSpeakChunk=speakChunk;
speakChunk=function(id){
 if(id===speechId&&speechIndex<speechChunks.length){
  const line=pointerSpeechLines[speechIndex];if(line!==null&&line!==undefined)setCodeLine(line);
 }
 oldSpeakChunk(id);
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.codeLine!==undefined){
  if(speechState!=='idle')stopSpeech();
  setCodeLine(+b.dataset.codeLine);
 }
 if(b.id==='pointerPrev'||b.id==='pointerNext'){
  const nextLine=pointerLine+(b.id==='pointerNext'?1:-1);
  if(speechState!=='idle')stopSpeech();
  setCodeLine(nextLine);
 }
});
render();

