// Installable mobile experience and offline lessons.
let installPrompt=null;
const installDialog=document.createElement('dialog');
installDialog.id='installDialog';installDialog.setAttribute('aria-labelledby','installTitle');
installDialog.innerHTML='<div class="dialog-head"><strong id="installTitle">Install PyQuest</strong><button id="installClose" aria-label="Close">×</button></div><p>Add PyQuest to your home screen for a full-screen learning experience.</p><p id="installInstructions" class="notice"></p>';
document.body.appendChild(installDialog);
function installAvailable(){
 const hosted=location.protocol==='https:'||(['localhost','127.0.0.1'].includes(location.hostname)&&location.protocol==='http:');
 const standalone=window.matchMedia('(display-mode: standalone)').matches||navigator.standalone;
 return hosted&&!standalone;
}
const dashboardBeforeInstall=dashboard;
dashboard=function(){
 const html=dashboardBeforeInstall();
 if(!installAvailable())return html;
 const banner='<section class="mobile-install"><span class="studio-tile small violet">'+studioIcon('grid')+'</span><div><strong>PyQuest on your home screen</strong><small>Install for a focused study space.</small></div><button class="studio-link" id="installApp">Install '+studioIcon('arrow')+'</button></section>';
 return html.replace('<div class="studio-dashboard-grid">',banner+'<div class="studio-dashboard-grid">');
};
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;});
window.addEventListener('appinstalled',()=>{installPrompt=null;if((location.hash||'#home')==='#home')render();});
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='installClose'){installDialog.close();return;}
 if(b.id!=='installApp')return;
 if(installPrompt){
  const prompt=installPrompt;installPrompt=null;
  try{await prompt.prompt();await prompt.userChoice;}catch{}
 }else{
  const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  $('installInstructions').textContent=ios?'In Safari, tap Share, then Add to Home Screen.':'Open your browser menu and choose Install app or Add to Home Screen, if available.';
  installDialog.showModal();
 }
});
const offlineNotice=document.createElement('div');
offlineNotice.className='offline-notice';offlineNotice.setAttribute('role','status');
offlineNotice.textContent='Offline · Saved lessons are available. Python execution needs internet.';
document.querySelector('header').after(offlineNotice);
function syncOffline(){offlineNotice.hidden=navigator.onLine;}
window.addEventListener('online',syncOffline);window.addEventListener('offline',syncOffline);syncOffline();
if('serviceWorker' in navigator&&(location.protocol==='https:'||(['localhost','127.0.0.1'].includes(location.hostname)&&location.protocol==='http:'))){
 window.addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js').catch(()=>{});});
}
render();

