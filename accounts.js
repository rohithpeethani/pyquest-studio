// Local learner accounts. Progress is stored in this browser.
let accountStore={active:'',profiles:{}};
try{
 const saved=JSON.parse(localStorage.getItem('pyquest-accounts-v1')||'null');
 if(saved&&saved.profiles&&saved.active&&saved.profiles[saved.active])accountStore=saved;
}catch{}
function profileId(){return 'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,9);}
function storeAccounts(){try{localStorage.setItem('pyquest-accounts-v1',JSON.stringify(accountStore));}catch{}}
function snapshotAccount(){
 if(!accountStore.active)return;
 accountStore.profiles[accountStore.active]={name:learner.name||'Learner',done:[...done],challenges:[...learner.challenges],days:[...learner.days],review:[...(learner.review||[])]};
 storeAccounts();
}
if(!accountStore.active){
 accountStore.active=profileId();snapshotAccount();
}
function accountAvatar(){
 const b=$('accountOpen');if(!b)return;
 b.textContent=(learner.name||'L').trim().charAt(0).toUpperCase()||'L';
 b.title='Learner account · '+(learner.name||'Learner');
}
function showAccounts(){
 snapshotAccount();
 const list=$('accountList');
 list.innerHTML=Object.entries(accountStore.profiles).map(([id,p])=>`<div class="account-row"><div class="avatar">${esc((p.name||'L').charAt(0).toUpperCase())}</div><div><strong>${esc(p.name||'Learner')}</strong><small>${p.done.length} lessons · ${p.challenges.length} challenges</small></div>${id===accountStore.active?'<span class="account-current">Current</span>':`<button class="secondary" data-switch="${esc(id)}">Switch</button>`}</div>`).join('');
 $('accountMessage').textContent='';
 $('accountName').value='';
 $('accountDialog').showModal();
}
function activateAccount(id){
 const p=accountStore.profiles[id];if(!p)return;
 snapshotAccount();
 accountStore.active=id;
 done=new Set(p.done||[]);
 learner={name:p.name||'Learner',challenges:[...(p.challenges||[])],days:[...(p.days||[])],review:[...(p.review||[])]};
 save();saveLearner();storeAccounts();accountAvatar();
 $('accountDialog').close();stopSpeech();stopCheck();
 go('home');
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='accountOpen'||b.id==='accountNav')showAccounts();
 if(b.id==='accountClose')$('accountDialog').close();
 if(b.dataset.switch&&Object.prototype.hasOwnProperty.call(accountStore.profiles,b.dataset.switch))activateAccount(b.dataset.switch);
 if(b.id==='saveName'){snapshotAccount();accountAvatar();}
});
$('accountForm').addEventListener('submit',e=>{
 e.preventDefault();
 const name=$('accountName').value.trim().slice(0,60);
 if(!name){$('accountMessage').textContent='Enter a name for the new account.';return;}
 snapshotAccount();
 const id=profileId();accountStore.profiles[id]={name,done:[],challenges:[],days:[]};
 activateAccount(id);
});
window.addEventListener('pagehide',snapshotAccount);
const renderWithAccount=render;
render=function(){renderWithAccount();accountAvatar();};
accountAvatar();

// Ask for a name once when a browser first opens PyQuest.
function finishWelcome(name){
 learner.name=name;
 saveLearner();snapshotAccount();accountAvatar();
 try{localStorage.setItem('pyquest-welcome-complete','yes');}catch{}
 $('welcomeDialog').close();
 render();
}
$('welcomeForm').addEventListener('submit',e=>{
 e.preventDefault();
 const name=$('welcomeName').value.trim().slice(0,60);
 if(!name){$('welcomeError').textContent='Please enter your name.';$('welcomeName').focus();return;}
 finishWelcome(name);
});
$('welcomeDialog').addEventListener('cancel',e=>e.preventDefault());
let welcomeComplete=false;
try{welcomeComplete=localStorage.getItem('pyquest-welcome-complete')==='yes';}catch{}
if(!welcomeComplete&&learner.name&&learner.name!=='Learner'){
 try{localStorage.setItem('pyquest-welcome-complete','yes');}catch{}
 welcomeComplete=true;
}
if(!welcomeComplete){
 $('welcomePico').innerHTML=art;
 $('welcomeDialog').showModal();
 $('welcomeName').focus();
}

