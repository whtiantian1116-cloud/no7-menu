'use strict';
const $=id=>document.getElementById(id);
const {pool,preview}=window.sevenClub;
const pick=$('pick'), deck=$('deck'), result=$('result'), audio=$('sound'), hear=$('hear');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const cards=[...deck.querySelectorAll('button')];
const prices={SR:'娱乐女陪 · 49.9R / 小时',SSR:'明星女陪 · 59.9R / 小时'};
const back=$('goBack');
if(document.referrer&&history.length>1){
 const ref=new URL(document.referrer), club=new URL(back.href);
 if(ref.origin===club.origin&&ref.pathname===club.pathname){
  back.onclick=e=>{
   if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;
   e.preventDefault();
   history.back();
  };
 }
}
$('mode').textContent=preview?'体验版 · 仅展示虚构成员，不可下单':'随机推荐 · 翻牌不会自动下单';

// Keep a shuffled bag for the tab. A fresh round never starts with the last pick.
const key='7se-picks:'+pool.map(m=>m.id).join(',');
let remaining=[],last='';
try{
 const saved=JSON.parse(sessionStorage.getItem(key));
 if(saved&&Array.isArray(saved.remaining)){
  remaining=pool.filter(m=>saved.remaining.includes(m.id));
  last=saved.last;
 }
}catch{}
const random=list=>list[Math.floor(Math.random()*list.length)];
function choose(){
 if(!remaining.length)remaining=pool.slice();
 const eligible=remaining.filter(m=>m.id!==last);
 const chosen=random(eligible.length?eligible:remaining);
 last=chosen.id;
 remaining=remaining.filter(m=>m.id!==last);
 try{sessionStorage.setItem(key,JSON.stringify({last,remaining:remaining.map(m=>m.id)}))}catch{}
 return chosen;
}
function spark(x,y,size){
 const star=document.createElementNS('http://www.w3.org/2000/svg','svg');
 star.innerHTML='<use href="#spark"/>';
 Object.assign(star.style,{left:x+'%',top:y+'%',width:size+'px',height:size+'px'});
 document.querySelector('.stars').append(star);
 return star;
}
for(const [i,[x,y,size]] of [[-52,5,18],[-59,74,9],[112,-4,12],[158,52,17],[149,90,9],[-17,91,16]].entries()){
 spark(x,y,size).style.animationDelay=(-i*.85)+'s';
}
function scatter(){
 if(motion.matches)return;
 for(let i=0;i<18;i++){
  const angle=i*Math.PI/9;
  const star=spark(50,47,7+Math.random()*14);
  star.style.setProperty('--tx',Math.cos(angle)*(1+Math.random()*.65)*result.offsetWidth+'px');
  star.style.setProperty('--ty',Math.sin(angle)*.71*result.offsetHeight+'px');
  star.classList.add('burst');
  setTimeout(()=>star.remove(),1000);
 }
}
function playback(){
 const active=!audio.paused;
 hear.setAttribute('aria-pressed',String(active));
 hear.querySelector('span').textContent=active?'暂停试听':'试听声音';
}
audio.onplaying=audio.onpause=audio.onended=playback;
hear.onclick=async()=>{
 if(!audio.paused){audio.pause();return}
 try{await audio.play()}catch(e){
  if(e.name!=='AbortError')hear.querySelector('span').textContent='点击重试';
 }
};
window.addEventListener('pagehide',()=>audio.pause());
document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause()});
function reveal(m){
 result.dataset.tier=m.tier;
 result.dataset.member=m.id;
 $('alias').textContent=m.name;
 $('headline').innerHTML='今晚，<span>就她啦</span>！';
 $('tier').textContent=m.tier;
 $('fee').textContent=prices[m.tier];
 $('games').textContent=(m.games||[]).join(' · ');
 const photo=result.querySelector('.picture');
 photo.style.backgroundImage='url("'+m.photo+'")';
 photo.style.backgroundPosition=m.position||'center 15%';
 photo.style.backgroundSize=m.position?'auto 195%':'cover';
 photo.setAttribute('aria-label',m.name+'的头像');
 hear.hidden=!m.voice;
 if(m.voice){audio.src=m.voice;playback()}
 $('hint').textContent=m.bio?'“'+m.bio+'”':'翻到了'+m.name+'！';
 $('announce').textContent='你抽到了'+m.name+'，'+prices[m.tier]+'，擅长'+$('games').textContent;
 result.classList.remove('hide');
 result.hidden=false;
 scatter();
}

let busy=false;
const wait=ms=>motion.matches?Promise.resolve():new Promise(done=>setTimeout(done,ms));
async function draw(card){
 if(busy)return;
 busy=true;
 pick.setAttribute('aria-disabled','true');
 pick.querySelector('span').textContent='翻牌中…';
 if(deck.contains(document.activeElement))pick.focus({preventScroll:true});
 if(!result.hidden){
  audio.pause();
  audio.removeAttribute('src');
  audio.load();
  result.classList.add('hide');
  await wait(220);
  result.hidden=true;
  cards.forEach(c=>c.classList.remove('chosen'));
  deck.classList.remove('busy');
  deck.hidden=false;
  await wait(220);
 }
 deck.setAttribute('inert','');
 card.classList.add('chosen');
 deck.classList.add('busy');
 await wait(595);
 deck.hidden=true;
 reveal(choose());
 await wait(490);
 pick.querySelector('span').textContent=pool.length===1?'返回女团':'再抽一位';
 pick.setAttribute('aria-disabled','false');
 busy=false;
}
cards.forEach(card=>card.onclick=()=>draw(card));
pick.onclick=()=>{
 if(busy)return;
 if(pool.length===1&&!result.hidden){back.click();return}
 draw(random(cards));
};
