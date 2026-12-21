// Browser speech controls for Pico.
const speechAvailable='speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
let speechId=0, speechState='idle', speechChunks=[], speechIndex=0, activeUtterance=null;
let voiceSettings={rate:0.95,voice:'',auto:false};
try{voiceSettings={...voiceSettings,...JSON.parse(localStorage.getItem('pyquest-voice')||'{}')};}catch{}
function saveVoice(){try{localStorage.setItem('pyquest-voice',JSON.stringify(voiceSettings));}catch{}}
function voiceRank(v){
 const name=v.name.toLowerCase();
 let score=0;
 if(/natural|neural|premium|enhanced|online/.test(name))score+=50;
 if(/google|aria|jenny|samantha|ava|allison|zira|guy/.test(name))score+=12;
 if(/^en[-_]us/i.test(v.lang))score+=5;
 if(v.default)score+=2;
 return score;
}
function preferredVoice(){
 const voices=window.speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith('en'));
 return voices.find(v=>v.voiceURI===voiceSettings.voice) || voices.sort((a,b)=>voiceRank(b)-voiceRank(a))[0];
}
function voiceList(){
 const select=$('picoVoice');if(!select||!speechAvailable)return;
 const voices=window.speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith('en')).sort((a,b)=>voiceRank(b)-voiceRank(a));
 select.innerHTML='<option value="">Automatic · best available</option>'+voices.map(v=>`<option value="${esc(v.voiceURI)}">${esc(v.name)} · ${esc(v.lang)}</option>`).join('');
 select.value=voiceSettings.voice;
}
function voiceUI(message){
 const status=$('voiceStatus');if(status)status.textContent=message;
 const play=$('picoPlay'),pause=$('picoPause'),stop=$('picoStop');
 if(play)play.disabled=speechState!=='idle'||!speechAvailable;
 if(pause){pause.disabled=speechState==='idle';pause.textContent=speechState==='paused'?'Resume':'Pause';}
 if(stop)stop.disabled=speechState==='idle';
 document.querySelectorAll('.mentor-art').forEach(el=>el.classList.toggle('speaking',speechState==='playing'));
}
function stopSpeech(){
 speechId++;speechState='idle';activeUtterance=null;speechChunks=[];speechIndex=0;
 if(speechAvailable)window.speechSynthesis.cancel();
 voiceUI('Ready to listen.');
}
function speakChunk(id){
 if(id!==speechId)return;
 if(speechIndex>=speechChunks.length){speechState='idle';activeUtterance=null;voiceUI('Finished.');return;}
 const utterance=new SpeechSynthesisUtterance(speechChunks[speechIndex++]);
 const voice=preferredVoice();
 utterance.lang=voice?.lang||'en-US';utterance.rate=Number(voiceSettings.rate)||1;
 utterance.pitch=1;
 if(voice)utterance.voice=voice;
 activeUtterance=utterance;
 utterance.onend=()=>{if(id===speechId&&speechState==='playing')speakChunk(id);};
 utterance.onerror=e=>{if(id!==speechId)return;speechState='idle';activeUtterance=null;voiceUI('Voice unavailable. Try another browser voice.');};
 if(typeof bindWordLight==='function')bindWordLight(utterance,speechChunks[speechIndex-1]);
 window.speechSynthesis.speak(utterance);
}
function spokenStep(line){
 const s=line.trim();
 if(!s||s.startsWith('#'))return '';
 if(s.startsWith('print('))return 'Here, print shows the result on the screen.';
 if(s.startsWith('def '))return 'First, we define a function. The indented lines underneath belong to it.';
 if(s.startsWith('async def '))return 'Here we define an asynchronous function, which can pause while it waits.';
 if(s.startsWith('class '))return 'This line defines a class, which we can use to create objects.';
 if(s.startsWith('elif '))return 'If the first condition was false, Python checks this one next.';
 if(s.startsWith('if '))return 'Next, Python checks this condition. If it is true, the indented code runs.';
 if(s.startsWith('else:'))return 'Otherwise, Python runs this next block.';
 if(s.startsWith('for '))return 'This loop goes through the items one at a time.';
 if(s.startsWith('while '))return 'This loop keeps going as long as the condition is true.';
 if(s.startsWith('return '))return 'This sends the result back to whoever called the function.';
 if(s.startsWith('import ')||s.startsWith('from '))return 'We bring in a tool from a Python module here.';
 if(s.startsWith('await '))return 'This waits for the operation to finish before continuing.';
 if(s.startsWith('yield '))return 'This gives back one value and remembers where the generator paused.';
 if(s.includes(' += ')||s.includes(' -= '))return 'This updates the value using the amount on the right.';
 if(s.includes(' = '))return 'Here we calculate or create the value on the right, then give it the name on the left.';
 return explainLine(line);
}
function makeNarration(l){
 const steps=l[2].split('\n').filter(x=>x.trim()&&!x.trim().startsWith('#')).map(spokenStep).filter(Boolean);
 const sentences=[`Let’s take a look at ${l[0]}.`,l[1],
 'Now, let’s look at the example.',...steps,`Before you move on, try this question. ${l[3]}`];
 const chunks=[];let buffer='';
 for(const sentence of sentences){
  if(buffer&&buffer.length+sentence.length>230){chunks.push(buffer);buffer='';}
  buffer+=(buffer?' ':'')+sentence;
 }
 if(buffer)chunks.push(buffer);
 return chunks;
}
function startSpeech(i,j){
 if(!speechAvailable)return;
 stopSpeech();const l=modules[i]?.lessons[j];if(!l)return;
 speechChunks=makeNarration(l);
 speechState='playing';voiceUI('Pico is speaking…');speakChunk(speechId);
}
function voicePanel(){
 return `<section class="voice-panel" aria-label="Pico voice controls"><div class="voice-head"><span class="voice-symbol">◖))</span><div><strong>Listen to Pico</strong><small id="voiceStatus" aria-live="polite">${speechAvailable?'Ready to listen.':'Speech is unavailable in this browser.'}</small></div></div><div class="voice-actions"><button class="primary" id="picoPlay" ${speechAvailable?'':'disabled'}>▶ Listen</button><button class="secondary" id="picoPause" disabled>Pause</button><button class="secondary" id="picoStop" disabled>Stop</button></div><details><summary>Voice settings</summary><p>Automatic selects a natural-sounding English voice when your browser provides one.</p><label>Voice<select id="picoVoice"><option value="">Browser default</option></select></label><label>Speed<select id="picoRate">${[0.75,0.9,0.95,1,1.1,1.25,1.5].map(r=>`<option value="${r}" ${Number(voiceSettings.rate)===r?'selected':''}>${r}×</option>`).join('')}</select></label><label class="auto-label"><input type="checkbox" id="picoAuto" ${voiceSettings.auto?'checked':''}> Read new lessons automatically</label></details></section>`;
}
const lessonWithWalkthrough=lesson;
lesson=function(i,j){
 const html=lessonWithWalkthrough(i,j);
 if(!modules[i]?.lessons[j])return html;
 return html.replace('<div class="lesson-layout">',voicePanel()+'<div class="lesson-layout">');
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='picoPlay'){const [,i,j]=location.hash.slice(1).split('/');startSpeech(+i,+j);}
 if(b.id==='picoPause'&&speechAvailable){
  if(speechState==='playing'){speechState='paused';window.speechSynthesis.pause();voiceUI('Paused.');}
  else if(speechState==='paused'){speechState='playing';window.speechSynthesis.resume();voiceUI('Pico is speaking…');}
 }
 if(b.id==='picoStop')stopSpeech();
});
document.addEventListener('change',e=>{
 if(e.target.id==='picoRate'){voiceSettings.rate=Number(e.target.value);saveVoice();}
 if(e.target.id==='picoVoice'){voiceSettings.voice=e.target.value;saveVoice();}
 if(e.target.id==='picoAuto'){voiceSettings.auto=e.target.checked;saveVoice();if(voiceSettings.auto){const [,i,j]=location.hash.slice(1).split('/');startSpeech(+i,+j);}}
});
function prepareVoice(){
 stopSpeech();voiceList();
 if(location.hash.startsWith('#lesson/')&&voiceSettings.auto&&speechAvailable){
  const hash=location.hash;setTimeout(()=>{if(location.hash===hash&&speechState==='idle'){const [,i,j]=hash.slice(1).split('/');startSpeech(+i,+j);}},180);
 }
}
if(speechAvailable)window.speechSynthesis.addEventListener('voiceschanged',voiceList);
window.addEventListener('hashchange',prepareVoice);
window.addEventListener('pagehide',stopSpeech);
if(location.hash.startsWith('#lesson/')){render();prepareVoice();}


