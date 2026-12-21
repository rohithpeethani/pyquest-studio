let learner={name:'Learner',challenges:[],days:[]};
try{learner={...learner,...JSON.parse(localStorage.getItem('pyquest-learner')||'{}')};}catch{}
function saveLearner(){try{localStorage.setItem('pyquest-learner',JSON.stringify(learner));}catch{}}
function todayKey(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');}
function activity(){const day=todayKey();if(!learner.days.includes(day)){learner.days.push(day);saveLearner();}}
function streak(){let n=0,d=new Date();const days=new Set(learner.days);if(!days.has(todayKey()))d.setDate(d.getDate()-1);while(days.has([d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'))){n++;d.setDate(d.getDate()-1);}return n;}
function hasThreeDays(){
 const days=new Set(learner.days);
 return learner.days.some(day=>{
  const d=new Date(day+'T12:00:00');if(Number.isNaN(d.getTime()))return false;
  for(let n=0;n<2;n++){d.setDate(d.getDate()+1);const k=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');if(!days.has(k))return false;}
  return true;
 });
}
function xp(){return done.size*10+learner.challenges.length*30;}
function badges(){return [
 ['First steps',done.size>=1,'Complete one lesson'],
 ['On a roll',hasThreeDays(),'Learn three days in a row'],
 ['Problem solver',learner.challenges.length>=1,'Pass a coding challenge'],
 ['Python explorer',done.size>=Math.ceil(total/2),'Complete half the lessons'],
 ['Course graduate',done.size===total,'Complete every lesson']
];}
function rewardStrip(){return `<section class="rewards-strip"><div><span>✦</span><strong>${xp()} XP</strong><small>Experience</small></div><div><span>◷</span><strong>${streak()} day${streak()===1?'':'s'}</strong><small>Current streak</small></div><div><span>★</span><strong>${badges().filter(b=>b[1]).length} / 5</strong><small>Badges earned</small></div></section>`;}
const baseDashboard=dashboard;
dashboard=function(){return baseDashboard().replace('<div class="section-head">',rewardStrip()+'<div class="section-head">');};
const baseLessonNotes=lesson;
lesson=function(i,j){
 const html=baseLessonNotes(i,j),note=lessonNotes[i]?.[j];
 if(!note)return html;
 return html.replace('<h2>Example</h2>',`<div class="pico-note"><strong>Pico’s extra tip</strong><p>${esc(note)}</p></div><h2>Example</h2>`);
};
const baseLab=lab;
lab=function(code){return baseLab(code)+`<div class="section-head"><div><h2>Coding challenges</h2><p>Write a solution and run automatic checks. Earn 30 XP for each challenge you pass.</p></div></div><div class="challenge-grid">${challenges.map((c,i)=>`<button class="lesson-row" data-challenge="${i}"><span class="number">${learner.challenges.includes(i)?'✓':i+1}</span><span><strong>${esc(c.title)}</strong><small>${learner.challenges.includes(i)?'Passed':'Coding challenge'}</small></span><span class="arrow">→</span></button>`).join('')}</div>`;};
let checker=null,checkTimer=null;
function stopCheck(){if(checker){checker.terminate();checker=null;}if(checkTimer){clearTimeout(checkTimer);checkTimer=null;}}
window.addEventListener('hashchange',stopCheck);
function challengePage(i){
 const c=challenges[i];if(!c)return;
 stopCheck();$('content').innerHTML=`<button class="back" id="challengeBack">← Practice lab</button><div class="eyebrow">CODING CHALLENGE · 30 XP</div><h1 class="page-title">${esc(c.title)}</h1><p class="subtext">${esc(c.task)}</p><div class="panel"><label for="challengeEditor"><strong>Your solution</strong></label><textarea class="editor" id="challengeEditor" spellcheck="false">${esc(c.starter)}</textarea><div class="actions"><button class="primary" id="checkCode" data-check="${i}">▶ Check solution</button><button class="secondary" id="stopCheck" disabled>Stop</button></div><p class="notice">The first check loads Python from the internet.</p><pre id="checkOutput" class="codebox output" aria-live="polite">Ready.</pre></div>`;
 window.scrollTo(0,0);
}
function challengeWorker(){
 onmessage=async e=>{try{
  importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js');
  const py=await loadPyodide({indexURL:'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/'});
  py.globals.set('user_code',e.data.code);py.globals.set('case_data',JSON.stringify(e.data.challenge));
  const result=await py.runPythonAsync(`
import json, io, contextlib
data = json.loads(case_data)
scope = {"__name__": "__main__"}
capture = io.StringIO()
results = []
with contextlib.redirect_stdout(capture), contextlib.redirect_stderr(capture):
    exec(user_code, scope)
    for args, expected in zip(data["cases"], data["expected"]):
        try:
            if data.get("kind") == "rectangle":
                actual = scope["Rectangle"](*args).area()
            else:
                actual = scope["solve"](*args)
            results.append(actual == expected)
        except Exception:
            results.append(False)
json.dumps({"results": results, "output": capture.getvalue()[:2000]})
`);
  postMessage({ok:true,result:JSON.parse(result)});
 }catch(err){postMessage({ok:false,error:String(err)});}};
}
function checkSolution(i){
 stopCheck();const c=challenges[i],out=$('checkOutput');if(!c||!out)return;
 out.textContent='Loading Python and checking your solution…';$('checkCode').disabled=true;$('stopCheck').disabled=false;
 const finish=()=>{stopCheck();if($('checkCode'))$('checkCode').disabled=false;if($('stopCheck'))$('stopCheck').disabled=true;};
 try{
  const url=URL.createObjectURL(new Blob(['('+challengeWorker.toString()+')()'],{type:'text/javascript'}));
  checker=new Worker(url);URL.revokeObjectURL(url);
  checker.onmessage=e=>{const d=e.data;if(!d.ok){out.textContent=d.error;finish();return;}
   const r=d.result.results,passed=r.filter(Boolean).length;
   out.textContent=r.map((ok,n)=>'Test '+(n+1)+': '+(ok?'Passed':'Try again')).join('\n')+'\n'+passed+' / '+r.length+' passed.'+(d.result.output?'\n\nYour output:\n'+d.result.output:'');
   if(passed===r.length){if(!learner.challenges.includes(i)){learner.challenges.push(i);activity();saveLearner();out.textContent+='\nChallenge complete! +30 XP';}else out.textContent+='\nChallenge complete!';}
   finish();
  };
  checker.onerror=()=>{out.textContent='Could not load Python. Check your connection.';finish();};
  checker.postMessage({code:$('challengeEditor').value,challenge:c});
  checkTimer=setTimeout(()=>{out.textContent='Time limit reached. Check for an endless loop.';finish();},90000);
 }catch(err){out.textContent=String(err);finish();}
}
function downloadFile(name,content,type){const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
const baseProgress=progress;
progress=function(){return baseProgress().replace('<div class="panel">',rewardStrip()+'<div class="panel">')+`<section class="panel"><h2>Badges</h2><div class="badge-grid">${badges().map(b=>`<div class="badge-item ${b[1]?'earned':''}"><strong>${b[1]?'★':'☆'} ${esc(b[0])}</strong><small>${esc(b[2])}</small></div>`).join('')}</div></section><section class="panel"><h2>Learner profile</h2><p class="notice">Your profile stays in this browser. Export it to move your progress to another device.</p><label for="learnerName">Name on certificate</label><input id="learnerName" maxlength="60" value="${esc(learner.name)}"><div class="actions"><button class="secondary" id="saveName">Save name</button><button class="secondary" id="exportProfile">Export progress</button><button class="secondary" id="importProfile">Import progress</button><input type="file" id="profileFile" accept=".json,application/json" hidden></div><p id="profileStatus" class="notice" aria-live="polite"></p></section><section class="panel"><h2>Course certificate</h2><p class="notice">Complete all lessons and at least six coding challenges to earn your certificate.</p><button class="primary" id="certificate" ${done.size===total&&learner.challenges.length>=6?'':'disabled'}>View certificate</button></section>`;};
function showCertificate(){
 if(done.size!==total||learner.challenges.length<6)return;
 const dialog=document.createElement('dialog');dialog.id='certificateDialog';
 dialog.innerHTML=`<div class="certificate-sheet"><div class="eyebrow">PYQUEST LEARNING STUDIO</div><h1>Certificate of completion</h1><p>Presented to</p><h2>${esc(learner.name||'Learner')}</h2><p>For completing the Python learning path and coding challenges.</p><strong>${total} lessons · ${learner.challenges.length} challenges</strong><p>${esc(todayKey())}</p></div><div class="actions certificate-actions"><button class="primary" id="printCertificate">Print / Save PDF</button><button class="secondary" id="closeCertificate">Close</button></div>`;
 document.body.appendChild(dialog);dialog.addEventListener('close',()=>dialog.remove());dialog.showModal();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.challenge!==undefined)challengePage(+b.dataset.challenge);
 if(b.id==='challengeBack'){stopCheck();render();}
 if(b.dataset.check!==undefined)checkSolution(+b.dataset.check);
 if(b.id==='stopCheck'){stopCheck();$('checkOutput').textContent+='\nStopped.';$('checkCode').disabled=false;b.disabled=true;}
 if(b.id==='saveName'){learner.name=$('learnerName').value.trim().slice(0,60)||'Learner';saveLearner();$('profileStatus').textContent='Name saved.';}
 if(b.id==='exportProfile')downloadFile('pyquest-progress.json',JSON.stringify({version:1,done:[...done],learner},null,2),'application/json');
 if(b.id==='importProfile')$('profileFile').click();
 if(b.id==='certificate')showCertificate();
 if(b.id==='closeCertificate')$('certificateDialog').close();
 if(b.id==='printCertificate')window.print();
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(b?.dataset.complete&&!done.has(b.dataset.complete))activity();
},true);
document.addEventListener('change',async e=>{
 if(e.target.id!=='profileFile'||!e.target.files[0])return;
 try{
  const data=JSON.parse(await e.target.files[0].text());
  if(data.version!==1||!Array.isArray(data.done)||!data.learner||!Array.isArray(data.learner.challenges)||!Array.isArray(data.learner.days))throw Error('Invalid profile');
  const valid=new Set(all.map(x=>key(x.m,x.l)));
  data.done.filter(k=>valid.has(k)).forEach(k=>done.add(k));
  learner.challenges=[...new Set([...learner.challenges,...data.learner.challenges.filter(i=>Number.isInteger(i)&&i>=0&&i<challenges.length)])];
  learner.days=[...new Set([...learner.days,...data.learner.days.filter(d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d))])];
  if(Array.isArray(data.learner.review)){
   learner.review=[...new Set([...(learner.review||[]),...data.learner.review.filter(k=>valid.has(k))])];
  }
  if(typeof data.learner.name==='string')learner.name=data.learner.name.trim().slice(0,60)||'Learner';
  save();saveLearner();render();$('profileStatus').textContent='Progress imported and merged.';
 }catch{$('profileStatus').textContent='This file could not be imported. Choose a PyQuest progress export.';}
});
render();

