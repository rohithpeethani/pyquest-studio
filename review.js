// Review the questions that needed another try.
function reviewKeys(){
 const valid=new Set(all.map(x=>key(x.m,x.l)));
 return [...new Set((learner.review||[]).filter(k=>valid.has(k)))];
}
function setReview(keys){learner.review=[...new Set(keys)];saveLearner();}
function rememberReview(k,correct){
 const keys=reviewKeys();
 setReview(correct?keys.filter(x=>x!==k):[...keys,k]);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.dataset.answer===undefined)return;
 const match=location.hash.match(/^#lesson\/(\d+)\/(\d+)$/);if(!match)return;
 const m=+match[1],l=+match[2],question=modules[m]?.lessons[l];
 if(question&&b.dataset.answer!==question[4])rememberReview(key(m,l),false);
},true);
function reviewTeaser(){
 const n=reviewKeys().length;
 return '<section class="studio-panel"><div class="studio-panel-heading"><span class="studio-tile small teal">'+studioIcon('target')+'</span><div><h3>Review practice</h3><small>Build recall</small></div></div><p class="review-teaser-text">'+(n?n+' question'+(n===1?' needs':'s need')+' another look.':'Revisit recent lessons to strengthen your recall.')+'</p><button class="studio-link" data-route="review">Start review '+studioIcon('arrow')+'</button></section>';
}
const dashboardBeforeReview=dashboard;
dashboard=function(){return dashboardBeforeReview().replace('</aside></div></div>',reviewTeaser()+'</aside></div></div>');};
let reviewSession=null,reviewIndex=0,reviewChoice=null,reviewScore=0;
function startReviewSession(){
 const queued=reviewKeys(),completed=[...done];
 const pool=queued.length?queued:completed.length?completed.slice(-5):all.slice(0,3).map(x=>key(x.m,x.l));
 reviewSession=pool.slice(0,8);reviewIndex=0;reviewChoice=null;reviewScore=0;
}
function drawReview(){
 if(!reviewSession)startReviewSession();
 const k=reviewSession[reviewIndex];
 let html='<div class="studio-kicker"><span></span> RECALL PRACTICE</div><h1 class="page-title review-title">Review practice</h1>';
 if(!k){
  html+='<section class="panel review-panel"><span class="studio-tile violet">'+studioIcon('award')+'</span><h2>Review complete</h2><p>You answered '+reviewScore+' of '+reviewSession.length+' correctly.</p><div class="actions"><button class="primary" id="reviewAgain">Review again</button><button class="secondary" data-route="home">Dashboard</button></div></section>';
 }else{
  const [m,l]=k.split('-').map(Number),q=modules[m].lessons[l];
  const opts=[q[4],q[5],q[6]],shift=(m+l+1)%3,ordered=opts.slice(shift).concat(opts.slice(0,shift));
  html+='<section class="panel review-panel"><div class="review-progress">Question '+(reviewIndex+1)+' of '+reviewSession.length+' · '+esc(q[0])+'</div><div class="studio-meter"><span style="width:'+Math.round(reviewIndex/reviewSession.length*100)+'%"></span></div><h2>'+esc(q[3])+'</h2>'+ordered.map((a,i)=>'<button class="quiz-option '+(reviewChoice!==null?(a===q[4]?'correct':a===reviewChoice?'wrong':''):'')+'" data-review-choice="'+i+'" '+(reviewChoice!==null?'disabled':'')+'>'+esc(a)+'</button>').join('');
  if(reviewChoice!==null)html+='<p class="review-feedback" aria-live="polite">'+(reviewChoice===q[4]?'Correct. ':'The answer is '+esc(q[4])+'. ')+esc(q[1])+'</p><div class="actions"><button class="primary" id="reviewNext">Next →</button><button class="secondary" data-lesson="'+k+'">Open lesson</button></div>';
  html+='</section>';
 }
 $('content').innerHTML=html;$('crumb').innerHTML='Studio <b>/</b> <strong>Review practice</strong>';
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('active',b.dataset.page==='review'));
 refreshStudioSidebar();
}
const renderBeforeReview=render;
render=function(){
 if(location.hash==='#review'){stopWorker();stopSpeech();drawReview();return;}
 reviewSession=null;renderBeforeReview();
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.reviewChoice!==undefined&&reviewChoice===null&&reviewSession){
  const k=reviewSession[reviewIndex];if(!k)return;
  const [m,l]=k.split('-').map(Number),q=modules[m].lessons[l],opts=[q[4],q[5],q[6]],shift=(m+l+1)%3;
  reviewChoice=opts.slice(shift).concat(opts.slice(0,shift))[+b.dataset.reviewChoice];
  if(reviewChoice===q[4])reviewScore++;
  rememberReview(k,reviewChoice===q[4]);drawReview();
 }
 if(b.id==='reviewNext'&&reviewSession){reviewIndex++;reviewChoice=null;drawReview();}
 if(b.id==='reviewAgain'){startReviewSession();drawReview();}
});
const reviewNav=document.createElement('button');reviewNav.dataset.page='review';reviewNav.innerHTML=studioIcon('target')+'<span class="nav-text">Review practice</span>';
const accountButton=$('accountNav');if(accountButton)accountButton.before(reviewNav);
render();

