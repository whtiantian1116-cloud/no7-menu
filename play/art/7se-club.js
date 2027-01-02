'use strict';
const byId=id=>document.getElementById(id);
const notice=byId('notice');
const copy=notice.querySelector('.notice-copy');
function scrollHint(){
 const more=copy.scrollHeight-copy.clientHeight-copy.scrollTop>2;
 copy.parentElement.classList.toggle('more-below',more);
}
copy.addEventListener('scroll',scrollHint,{passive:true});
window.addEventListener('resize',scrollHint);
document.fonts?.ready.then(scrollHint);

function showRules(){
 stopClips();
 notice.showModal();
 copy.scrollTop=0;
 scrollHint();
}
byId('viewRules').onclick=showRules;
byId('dismiss').onclick=()=>notice.close();
notice.addEventListener('close',()=>document.body.classList.add('entered'));
function stopClips(){
 document.querySelectorAll('#cast audio').forEach(a=>a.pause());
}
function restoreOrShow(){
 if(history.state?.fromPick){
   const {fromPick:historyOrigin,...rest}=history.state;
   history.replaceState(rest,'');
   document.body.classList.add('entered');
   const origin=historyOrigin==='pickLink'?'members':'top';
   requestAnimationFrame(()=>byId(origin).scrollIntoView({behavior:'instant'}));
 }else if(!notice.open)showRules();
}
for(const link of [byId('pickLink'),byId('heroPick'),byId('cardPick')])link.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 stopClips();
 history.replaceState({...history.state,fromPick:link.id},'');
});
restoreOrShow();
window.addEventListener('pageshow',e=>{if(e.persisted)restoreOrShow()});
document.querySelector('.listen').addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
 e.preventDefault();
 (byId('playVoice')||byId('pickLink')).focus({preventScroll:true});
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
const {roster,preview}=window.sevenClub;
roster.forEach(member=>{
 const card=byId('profileTemplate').content.firstElementChild.cloneNode(true);
 const $=q=>card.querySelector(q);
 card.dataset.tier=member.tier;
 card.id='member-'+member.id;
 const avatar=$('.portrait');
 avatar.style.backgroundImage='url("'+member.photo+'")';
 if(member.avatar){
  avatar.style.backgroundSize='395% auto';
  avatar.style.backgroundPosition=member.avatar;
 }
 avatar.setAttribute('aria-label',member.name+'的头像');
 $('h3').textContent=member.name;
 if(preview){
   const detail=document.createElement('small');
   detail.textContent='虚构示例';
   $('h3').append(detail);
 }
 $('.bio').textContent=member.bio?'“'+member.bio+'”':'';
 for(const game of member.games||[]){
   const badge=document.createElement('b');
   badge.textContent=game;
   $('.skills').append(badge);
 }
 if(member.voice){
   const audio=$('audio'),button=$('.play-voice');
   audio.src=member.voice;
   if(!byId('playVoice')){audio.id='sample';button.id='playVoice'}
   initVoice(card,member,audio,button);
 }else{
   $('.play-voice').remove();
   $('audio').remove();
 }
 cast.append(card);
});
const slotTiers=['idol','练习生','练习生','练习生','idol','练习生','idol','练习生','idol','练习生'];
slotTiers.slice(roster.length).forEach((tier,index)=>{
 const n=index+1+roster.length;
 const slot=document.createElement('li');
 slot.className='profile awaiting';
 slot.dataset.tier=tier;
 slot.setAttribute('aria-label','第'+n+'位成员，'+tier+'，待公布');
 slot.innerHTML='<span class="portrait" aria-hidden="true">?</span><span class="slot" aria-hidden="true">7SE <i>✦</i> '+String(n).padStart(2,'0')+'</span>';
 cast.append(slot);
});
cast.querySelectorAll('[data-tier]').forEach(profile=>{
 const badge=document.createElement('span');
 const star=profile.dataset.tier==='idol';
 badge.className='rank '+(star?'rose':'silver');
 badge.innerHTML='<svg aria-hidden="true"><use href="'+(star?'#heart':'#glimmer')+'"/></svg>';
 badge.append(profile.dataset.tier);
 profile.prepend(badge);
});

// The voice clip is only fetched on user input.
function initVoice(card,member,sound,player){
 const statusText=card.querySelector('.player-status');
 player.setAttribute('aria-label','试听'+member.name+'的声音');
 const levels=[6,11,7,15,22,11,19,8,14,18,10,6,12,16,8,11,5];
 const bars=levels.map(height=>{
  const bar=document.createElement('i');
  bar.style.height=height+'px';
  card.querySelector('.wave').append(bar);
  return bar;
 });
 function updateWave(){
  const portion=sound.duration?sound.currentTime/sound.duration:0;
  bars.forEach((bar,i)=>bar.classList.toggle('past',portion>i/bars.length));
  const left=sound.duration?Math.max(1,Math.round(sound.duration-sound.currentTime)):member.seconds;
  card.querySelector('.duration').textContent=left?left+'″':'试听';
 }
 function setPlaying(playing){
  player.setAttribute('aria-pressed',String(playing));
  player.setAttribute('aria-label',playing?'暂停' + member.name + '的试听':'试听' + member.name + '的声音');
  statusText.className='vh';
  statusText.textContent=playing?'正在试听' + member.name + '的声音':'';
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
    stopClips();
    await sound.play();
  }catch(error){if(error.name!=='AbortError')unavailable()}
 });
 sound.addEventListener('playing',()=>setPlaying(true));
 sound.addEventListener('pause',()=>setPlaying(false));
 sound.addEventListener('ended',()=>{sound.currentTime=0;setPlaying(false)});
 sound.addEventListener('timeupdate',updateWave);
 sound.addEventListener('error',unavailable);
 updateWave();
}
window.addEventListener('pagehide',stopClips);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopClips()});
