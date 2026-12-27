'use strict';
const byId=id=>document.getElementById(id);
const notice=byId('notice');
const sound=byId('sample');
const player=byId('playVoice');
const statusText=byId('playerStatus');
const copy=notice.querySelector('.notice-copy');
function scrollHint(){
 const more=copy.scrollHeight-copy.clientHeight-copy.scrollTop>2;
 copy.parentElement.classList.toggle('more-below',more);
}
copy.addEventListener('scroll',scrollHint,{passive:true});
window.addEventListener('resize',scrollHint);
document.fonts?.ready.then(scrollHint);

function showRules(){
 sound.pause();
 notice.showModal();
 copy.scrollTop=0;
 scrollHint();
}
byId('viewRules').onclick=showRules;
byId('dismiss').onclick=()=>notice.close();
notice.addEventListener('close',()=>document.body.classList.add('entered'));
showRules();
window.addEventListener('pageshow',e=>{if(e.persisted&&!notice.open)showRules()});
document.querySelector('.listen').addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 e.preventDefault();
 byId('playVoice').focus({preventScroll:true});
 byId('members').scrollIntoView({block:'start'});
});

// A link also works when the page was shared directly.
const back=byId('return');
if(document.referrer && history.length>1){
 const ref=new URL(document.referrer);
 const root=new URL(back.href);
 if(ref.origin===root.origin && [root.pathname,root.pathname+'index.html'].includes(ref.pathname)){
   back.addEventListener('click',e=>{
     if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
     e.preventDefault();
     history.back();
   });
 }
}

document.querySelectorAll('.flip').forEach(card=>{
 card.addEventListener('click',()=>{
   const flipped=card.getAttribute('aria-pressed')!=='true';
   card.setAttribute('aria-pressed',String(flipped));
   card.querySelector('.front').setAttribute('aria-hidden',String(flipped));
   card.querySelector('.reverse').setAttribute('aria-hidden',String(!flipped));
 });
});

const cast=byId('cast');
// Preview tiers for the nine vacant spots, in display order.
const pendingTiers=['SR','SR','SR','SSR','SR','SSR','SR','SSR','SR'];
pendingTiers.forEach((tier,index)=>{
 const n=index+2;
 const slot=document.createElement('li');
 slot.className='profile awaiting';
 slot.dataset.tier=tier;
 slot.setAttribute('aria-label','第'+n+'位成员，'+tier+'，待公布');
 slot.innerHTML='<span class="portrait" aria-hidden="true">?</span><span class="slot" aria-hidden="true">7SE <i>✦</i> '+String(n).padStart(2,'0')+'</span>';
 cast.append(slot);
});
cast.querySelectorAll('[data-tier]').forEach(profile=>{
 const badge=document.createElement('span');
 const star=profile.dataset.tier==='SSR';
 badge.className='rank '+(star?'rose':'silver');
 badge.innerHTML='<svg aria-hidden="true"><use href="'+(star?'#heart':'#glimmer')+'"/></svg>';
 badge.append(profile.dataset.tier);
 profile.prepend(badge);
});

// The voice clip is only fetched on user input.
const levels=[6,11,7,15,22,11,19,8,14,18,10,6,12,16,8,11,5];
const bars=levels.map(height=>{
 const bar=document.createElement('i');
 bar.style.height=height+'px';
 byId('wave').append(bar);
 return bar;
});
function updateWave(){
 const portion=sound.duration?sound.currentTime/sound.duration:0;
 bars.forEach((bar,i)=>bar.classList.toggle('past',portion>i/bars.length));
 const left=sound.duration?Math.max(1,Math.round(sound.duration-sound.currentTime)):11;
 byId('duration').textContent=left+'″';
}
function setPlaying(playing){
 player.setAttribute('aria-pressed',String(playing));
 player.setAttribute('aria-label',playing?'暂停桃桃的试听':'试听桃桃的声音');
 statusText.className='vh';
 statusText.textContent=playing?'正在试听桃桃的声音':'';
 updateWave();
}
function unavailable(){
 setPlaying(false);
 statusText.className='problem';
 statusText.textContent='语音暂时无法播放，点一下再试。';
}
player.addEventListener('click',async()=>{
 if(!sound.paused){sound.pause();return}
 try{
   if(sound.error)sound.load();
   await sound.play();
 }catch(error){if(error.name!=='AbortError')unavailable()}
});
sound.addEventListener('playing',()=>setPlaying(true));
sound.addEventListener('pause',()=>setPlaying(false));
sound.addEventListener('ended',()=>{sound.currentTime=0;setPlaying(false)});
sound.addEventListener('timeupdate',updateWave);
sound.addEventListener('error',unavailable);
window.addEventListener('pagehide',()=>sound.pause());
document.addEventListener('visibilitychange',()=>{if(document.hidden)sound.pause()});
