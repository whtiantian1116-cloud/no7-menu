const menus=[
['限时·夺取大红砖','限时单','limited-redbrick.webp',"带出大红砖 · 1／2／3 块任选"],
['柒号社·小时陪玩单','护航猛攻单','hourly.webp',"按小时约陪 · 娱乐或技术陪"],
['试营业·超值体验单','护航猛攻单','limited-experience.webp',"127R 起 · 每个版本每天限一单"],
['机密护航单','护航猛攻单','classified-escort.webp',"117R 保1077W · 包过点卡和金红卡"],
['重生之满级大佬重回新手村','护航猛攻单','max-level.webp',"普坝三局取最高击杀 · 每人头加200W"],
['绝对清图单','护航猛攻单','clear-map.webp',"277R 起 · 清完图再撤"],
['唐王骰子','趣味单','dice.webp',"288R 摇一次 · 点数决定任务"],
['左轮一响，黄金万两','趣味单','revolver.webp',"327R 起 · 带出左轮攒分"],
['百格红大挑战','趣味单','hundred-red.webp',"367R 起 · 带出50格或100格红"],
['神偷沙色','趣味单','sand.webp',"377R 起 · 巴别塔带出沙色保险"],
['百亿补贴','趣味单','billion.webp',"477R 起 · 出红加保底，出金减保底"],
['黄金矿工','趣味单','gold-miner.webp',"477R 起 · 红金凑格，达标算保底"],
['板板步步高升','趣味单','step.webp',"577R 起 · 每次计入都得比上局高"],
['千万以上','趣味单','ten-million.webp',"377R 起 · 单局只算超千万的部分"],
['航天黑洞','趣味单','blackhole.webp',"677R 起 · 不走黑洞撤离"],
['逃学威龙（经典环太平洋）','趣味单','escape.webp',"777R 起 · 航天从不同点撤离"],
['超级·小小巨人','趣味单','giant.webp',"887R 起 · 出红掉血，撤离收益回血"],
['真·一命通关','趣味单','one-life.webp',"1377R 起 · 按路线闯关，失败可能回起点"],
['S12赛季·微光 3×3价目表','3×3专区','s12-3x3.webp',"3×3 代做或陪做 · 可选陪玩等级"],
['救死扶伤','趣味单','rescue.webp',"247R 起 · 击杀减保底，救人加保底"],
['我爱盲盒（航天限定版）','趣味单','space-blind-box.webp',"298R 起 · 出生点决定盲盒任务"],
['重返绝密','护航猛攻单','return-to-classified.webp',"477R 保1577W · 绝密炸了回机密，机密带出全送"],
['决战·纵横巅峰','限时单','limited-peak-rank.webp',"50R 起 · 段位陪玩冲分 · 包主教2399R"]
];const $=id=>document.getElementById(id);let current=0,vipMode=false;

const categoryGroups=[
 {name:'护航猛攻单',key:'护航猛攻单',id:'assault-missions',number:'01',en:'ASSAULT SUPPORT',desc:'帅气出击 · 默契配合与细致服务',tone:'assault',feature:true},
 {name:'赛季限时单',key:'限时单',id:'season-missions',number:'02',en:'SEASON LIMITED',desc:'限定企划 · 发现本季惊喜',tone:'season',feature:true},
 {name:'趣味单',key:'趣味单',id:'fun-missions',number:'03',en:'FUN MISSIONS',desc:'奇怪的快乐 · 脑洞大开',tone:'fun',feature:false},
 {name:'3×3专区',key:'3×3专区',id:'three-missions',number:'04',en:'3×3 SPECIAL',desc:'赛季任务 · 专项挑战',tone:'three',feature:false}
];
const contact='微信公众号：柒号社电竞俱乐部\nKOOK：0000007';
const imageVersions={'step.webp':'00002611213','max-level.webp':'20261120-webp-repaired-v2','ten-million.webp':'20261120-webp-repaired-v2','classified-escort.webp':'20261120-webp-repaired-v2','hourly.webp':'20261118-webp-repaired','clear-map.webp':'20261118-webp-repaired','limited-experience.webp':'20261118-experience-daily-limited'};const img=m=>'../assets/'+m[2]+(imageVersions[m[2]]?'?v='+imageVersions[m[2]]:m[2]==='delivery.webp'?'?v=20261114':'');
const delistedPoster='limited-redbrick.webp';
const popularityBase=[4680,8700,8958,8800,8950,8600,6745,5585,4520,6180,5630,4495,9400,9850,5540,6610,4505,7720,4440,6400,6600,7900];
function popularityHash(value){let h=2166136261;for(let i=0;i<value.length;i++){h^=value.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function getPopularity(index){
 const start=new Date(2026,10,14);start.setHours(0,0,0,0);
 const today=new Date();today.setHours(0,0,0,0);
 const days=Math.max(0,Math.floor((today-start)/86400000));
 let value=popularityBase[index]??800;
 for(let day=1;day<=days&&value<9999;day++)value+=10+(popularityHash(index+':'+day)%31);
 return Math.min(9999,value);
}
const newPosters=['rescue.webp','space-blind-box.webp','return-to-classified.webp','limited-peak-rank.webp'];
const funStartingPrices={
 'rescue.webp':247,'space-blind-box.webp':298,'dice.webp':288,'revolver.webp':327,
 'hundred-red.webp':367,'sand.webp':377,'billion.webp':477,'gold-miner.webp':477,
 'step.webp':577,'ten-million.webp':377,'blackhole.webp':677,'escape.webp':777,
 'giant.webp':887,'one-life.webp':1377
};
const menuGroups=categoryGroups.map(group=>{
 const entries=menus.map((m,index)=>({m,index})).filter(entry=>entry.m[1]===group.key);
 if(group.key==='限时单'){
   entries.sort((a,b)=>Number(b.m[2]==='limited-peak-rank.webp')-Number(a.m[2]==='limited-peak-rank.webp'));
 }
 if(group.key==='趣味单'){
   entries.sort((a,b)=>Number(newPosters.includes(b.m[2]))-Number(newPosters.includes(a.m[2]))
     || (funStartingPrices[a.m[2]]??Infinity)-(funStartingPrices[b.m[2]]??Infinity));
 }
 return {...group,entries};
});
const posterOrder=menuGroups.flatMap(group=>group.entries)
 .filter(({m})=>m[2]!==delistedPoster).map(({index})=>index);
function movePoster(offset){
 const position=posterOrder.indexOf(current);
 openPoster(posterOrder[(position+offset+posterOrder.length)%posterOrder.length]);
}
const mobileMenuView=window.matchMedia('(max-width: 600px)');
const mobilePriceOverrides={
 'hourly.webp':'67R／小时起',
 'dice.webp':'288R／次',
 'max-level.webp':'498R',
 's12-3x3.webp':'67R／小时起'
};
function mobileCardDetails(menu,delisted){
 const [first,...rest]=menu[3].split(' · ');
 const price=first.match(/^\d+R(?: 起)?/)?.[0];
 const summary=rest.length&&price
   ? [first.replace(/^\d+R(?: 起| 摇一次)?\s*/,''),...rest].filter(Boolean).join(' · ')
   : menu[3];
 return {summary,price:delisted?'已下架':mobilePriceOverrides[menu[2]]??price??'查看价目'};
}
function menuCard(m,i){
 const streamer=m[2]==='delivery.webp'||m[2]==='step.webp';
 const delisted=m[2]===delistedPoster;
 const chairmanFavorite=m[2]==='giant.webp';
 const royal=m[2]==='limited-peak-rank.webp';
 const isNew=newPosters.includes(m[2])&&!royal;
 const jiangRecommended=m[2]==='classified-escort.webp';
 const mobile=mobileCardDetails(m,delisted);
 return '<button class="card '+(m[1]==='限时单'?'limited-card ':'')+(streamer?'streamer-card':'')+(chairmanFavorite?' chairman-card':'')+(isNew?' new-card':'')+(royal?' royal-card':'')+(jiangRecommended?' jiang-card':'')+(delisted?' revision-card':'')+'"'+(delisted?' disabled':'')+' data-i="'+i+'" data-poster="'+m[2]+'" aria-label="'+(delisted?m[0]+'，已下架 敬请期待':'查看'+m[0]+'完整菜单'+(jiangRecommended?'，主播小酱推荐':'')+(royal?'，纵横专属':'')+'，人气值'+getPopularity(i))+'"><div class="card-pic '+'"><img decoding="async" data-src="thumb/'+m[2]+'" alt="'+m[0]+'正式海报">' +(delisted?'<div class="revision-ribbon"><span>已下架</span> <b>敬请期待</b></div>':'<div class="card-hover">展开完整菜单 <b>↗</b></div>')+'</div>'+(streamer?'<div class="streamer-badge">主播同款</div>':'')+(chairmanFavorite?'<div class="chairman-badge">董事长梅尔·最爱</div>':'')+(royal?'<div class="royal-badge"><svg class="royal-crown" aria-hidden="true" viewBox="0 0 32 26" fill="none"><path d="M4 8l6 6L16 3l6 11 6-6-3 12H7L4 8Z" fill="#e8bc69" stroke="#fff1ba" stroke-width="1.2" stroke-linejoin="round"/><path d="M8 23h16M11 17h10" stroke="#ffe4a1" stroke-width="1.5" stroke-linecap="round"/><path d="M16 12l2 3-2 3-2-3z" fill="#633d81"/><circle cx="4" cy="6" r="2" fill="#fff1ba"/><circle cx="28" cy="6" r="2" fill="#fff1ba"/><path d="M16 0l2 3-2 3-2-3z" fill="#fff4c7"/></svg><b>纵横专属</b><i aria-hidden="true">✦</i></div>':'')+(isNew?'<div class="new-badge">NEW <span>上新</span></div>':'')+(jiangRecommended?'<div class="jiang-badge"><i class="jiang-butterfly" aria-hidden="true"></i>主播小酱推荐</div>':'')+'<div class="card-bottom"><div class="card-main"><small>'+ (m[1]==='限时单'?'赛季限时单':m[1]) +'</small><h3>'+m[0]+'</h3><p class="card-summary"><span class="desktop-summary">'+m[3]+'</span><span class="mobile-summary">'+mobile.summary+'</span></p><div class="card-popularity"><b class="card-price">'+mobile.price+'</b><span>人气值 <i>动态模拟</i></span><strong>'+getPopularity(i)+'</strong></div></div><b class="card-arrow">↗</b></div></button>';
}

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const scrollBehavior = () => reduce.matches ? 'instant' : 'smooth';
function render(){
 $('tabs').innerHTML = menuGroups.map((g,i)=>`
   <button type="button" class="category-tile ${g.tone}" data-target="${g.id}" aria-label="跳转到${g.name}">
     <img width="360" height="360" data-src="art/token-${i}.webp" alt="">
     <span class="tile-kicker">${g.number} &nbsp; / &nbsp; ${g.en}</span>
     <strong>${g.name}</strong>
     <span class="tile-go">${g.entries.length} 项玩法 <svg><use href="#arrow"/></svg></span>
   </button>`).join('');
 $('grid').innerHTML=menuGroups.map(g=>`
   <section id="${g.id}" class="menu-category-section ${g.tone}">
     <div class="menu-category-head">
       <div><span class="category-kicker">${g.number} &nbsp; / &nbsp; ${g.en}</span><h3>${g.name}</h3><p>${g.desc}</p></div>
       <span class="category-quantity">${String(g.entries.length).padStart(2,'0')} <small>项玩法</small></span>
     </div>
     <div class="menu-cards">${g.entries.map(x=>menuCard(x.m,x.index)).join('')}</div>
   </section>`).join('');
 $('tabs').onclick=e=>{
   const tile=e.target.closest('[data-target]');
   if(tile)jump(tile.dataset.target);
 };
 $('grid').onclick=e=>{
   const card=e.target.closest('[data-i]');
   if(!card||card.disabled)return;
   const index=Number(card.dataset.i);
   if(mobileMenuView.matches)openMobilePoster(index,card);
   else openPoster(index);
 };
 const strip=document.querySelector('.ticker div');
 strip.innerHTML=strip.innerHTML.repeat(8);
}
function loadImage(el){
 if(el.hasAttribute('src'))return;
 el.src=el.dataset.src||el.dataset.art;
}
const covers='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const entry of entries) if(entry.isIntersecting){
   loadImage(entry.target);
   covers.unobserve(entry.target);
 }
},{rootMargin:'200px 0px'}):null;
let loading=false;
function enableCovers(){
 if(loading)return;
 loading=true;
 document.querySelectorAll('[data-src]').forEach(el=>{
   if(covers)covers.observe(el);
   else {el.loading='lazy';loadImage(el)}
 });
 document.body.classList.add('entered');
}
function setupRail(){
 const bar=document.createElement('nav');
 bar.className='rail';
 bar.setAttribute('aria-label','快速切换玩法');
 bar.innerHTML='<a href="#menu" class="rail-home"><svg><use href="#paw"/></svg> 任务菜单</a>'+
   menuGroups.map(g=>'<button class="'+g.tone+'" data-target="'+g.id+'">'+g.name+'</button>').join('')+
   '<button id="railOrder">联系下单 <svg><use href="#arrow"/></svg></button>';
 $('grid').prepend(bar);
 const links=[...bar.querySelectorAll('[data-target]')];
 const sections=links.map(link=>$(link.dataset.target));
 for(const link of links)link.onclick=()=>jump(link.dataset.target);
 $('railOrder').onclick=()=>$('contactCopy').click();
 let active=-1,waiting=false,positions=[];
 function refresh(){
   positions=sections.map(el=>el.getBoundingClientRect().top+window.scrollY);
   indicate();
 }
 function indicate(){
   waiting=false;
   const mark=window.scrollY+Math.min(140,innerHeight*.27);
   let i=0;
   while(i<positions.length-1&&positions[i+1]<=mark)i++;
   if(i===active)return;
   active=i;
   links.forEach((link,n)=>link.setAttribute('aria-current',n===i?'true':'false'));
 }
 window.addEventListener('scroll',()=>{
   if(!waiting){waiting=true;requestAnimationFrame(indicate)}
 },{passive:true});
 if('ResizeObserver' in window)new ResizeObserver(refresh).observe(document.body);
 else window.addEventListener('resize',refresh);
 refresh();
}
function jump(id){
 const dest=$(id);
 const far=Math.abs(dest.getBoundingClientRect().top)>innerHeight*1.6;
 for(const item of dest.querySelectorAll('img[data-src]')){
   if(item.getBoundingClientRect().top-dest.getBoundingClientRect().top>innerHeight+130)break;
   loadImage(item);
 }
 dest.scrollIntoView({behavior:far?'instant':scrollBehavior(),block:'start'});
 if(far&&!reduce.matches)dest.animate([{opacity:.72},{opacity:1}],{duration:290});
}
$('limitedShortcut').onclick=()=>jump('assault-missions');

// The same rule paragraphs and numbering are used on both versions of the site.
const rulesKey='no7_club_rules_00002612142';
let hasRead=false;
try{hasRead=sessionStorage.getItem(rulesKey)==='read'}catch{}
const chapters=[...document.querySelectorAll('.rules-chapter')];
const navLabels=['服务规则','包卡标准','老板权益','追缴赔付','售后标准'];
const terms=/(本局白吃|不予补单|直接结单|订单直接免单|通道卡|金红卡|撤离失败|未带饭卡、左轮|主动理包|主动开卡|可申请换人|连续炸[0-9]+把|[＜＞+]?\d+(?:[-—]\d+)?(?:W|R|小时|天|格|张饭卡))/g;
chapters.forEach((section,idx)=>{
 for (const item of section.querySelectorAll('li')){
   const original=item.textContent;
   item.replaceChildren();
   const parts=original.split(/(?=（机密单保险带出价值)/);
   parts.forEach((part,i)=>{
     const container=i?document.createElement('span'):item;
     if(i){container.className='insurance';item.append(container)}
     part.split(terms).forEach((s,j)=>{
       if(j%2){const mark=document.createElement('strong');mark.textContent=s;container.append(mark)}
       else container.append(s);
     });
   });
 }
 const button=document.createElement('button');
 button.textContent=navLabels[idx]||section.querySelector('h3').textContent;
 button.onclick=()=>{const box=$('rulesContent');box.scrollTo({top:section.offsetTop-12,behavior:scrollBehavior()})};
 $('chapters').append(button);
});
const ruleButtons=[...$('chapters').children];
function readPosition(){
 const el=$('rulesContent'), end=el.scrollHeight-el.clientHeight;
 const atEnd=end>0&&el.scrollTop>=end-2;
 let active=0;
 chapters.forEach((c,i)=>{if(c.offsetTop<=el.scrollTop+24||atEnd)active=i});
 ruleButtons.forEach((b,i)=>b.setAttribute('aria-current',i===active?'true':'false'));
 $('reading').textContent=atEnd?'已到最后一条':`阅读进度  ${String(active+1).padStart(2,'0')} / ${String(chapters.length).padStart(2,'0')}`;
 el.parentElement.style.setProperty('--read',Math.min(100,el.scrollTop*100/(end||1))+'%');
}
$('rulesContent').onscroll=readPosition;
function openRules(){
 loadImage($('hello'));
 $('rulesClose').hidden=!hasRead;
 $('rulesAccept').firstChild.nodeValue=hasRead?'返回菜单 ':'我已阅读，进入菜单 ';
 $('rulesModal').showModal();
 $('rulesContent').scrollTop=0;
 $('rulesContent').focus({preventScroll:true});
 readPosition();
}
$('rulesModal').addEventListener('cancel',e=>{if(!hasRead)e.preventDefault()});
$('rulesAccept').onclick=()=>{
 hasRead=true;
 try{sessionStorage.setItem(rulesKey,'read')}catch{}
 $('rulesModal').close();
 enableCovers();
};
$('rulesClose').onclick=()=>{if(hasRead)$('rulesModal').close()};
for(const id of ['showRules','heroRules','mobileRules'])$(id).onclick=openRules;

const photo=$('photo');
function prepareBack(){
 if(!$('reverse').hasAttribute('src'))$('reverse').src='art/bump.webp';
}
photo.addEventListener('pointerenter',prepareBack,{once:true});
photo.onclick=async()=>{
 if(photo.getAttribute("aria-busy")==="true")return;
 prepareBack();
 if(!photo.classList.contains("flipped")&&!$("reverse").naturalWidth){
   photo.setAttribute("aria-busy","true");
   $("hint").textContent="正在翻开…";
   try{await $("reverse").decode()}catch{
     if(!$("reverse").naturalWidth){
       $("hint").textContent="点击重试";$("reverse").removeAttribute("src");return;
     }
   }finally{photo.removeAttribute("aria-busy")}
 }
 const onBack=photo.classList.toggle('flipped');
 photo.setAttribute('aria-pressed',String(onBack));
 photo.setAttribute('aria-label',onBack?'翻回三人合照':'翻看合照背面');
 $('hint').textContent=onBack?'回到合照':'点击翻面';
 if(!reduce.matches&&photo.animate){
   photo.querySelector('.seal').animate([
     {scale:1},{scale:1.17,rotate:'-14deg',offset:.42},{scale:1}
   ],{duration:600,easing:'ease-out'});
 }
};
photo.addEventListener('pointermove',e=>{
 if(reduce.matches||e.pointerType!=='mouse')return;
 const rect=photo.getBoundingClientRect();
 const u=(e.clientX-rect.left)/rect.width-.5,v=(e.clientY-rect.top)/rect.height-.5;
 photo.style.setProperty('--tiltX',-v*11+'deg');
 photo.style.setProperty('--tiltY',u*13+'deg');
 photo.style.setProperty('--gleam',(u+.5)*100+'%');
});
photo.onpointerleave=()=>{for(const key of ['--tiltX','--tiltY','--gleam'])photo.style.removeProperty(key)};
function setPoster(target,path,label){
 const frame=target.parentElement;
 frame.classList.add('waiting');
 target.alt=label;
 target.onload=()=>frame.classList.remove('waiting');
 target.onerror=()=>{frame.classList.remove('waiting');target.alt='图片加载失败，请重新打开'};
 target.src=path;
 frame.scrollTop=0;
}
const mobileReader=$('mobilePosterReader');
let mobileOpener,menuY=0;
function renderMobilePoster(){
 const index=history.state?.no7PosterIndex;
 if(!posterOrder.includes(index)||!mobileMenuView.matches){
   if(mobileReader.open)mobileReader.close();
   return;
 }
 const item=menus[index];
 $('mobilePosterTitle').textContent=item[0];
 if(!mobileReader.open)mobileReader.showModal();
 setPoster($('mobilePosterImage'),img(item),item[0]+'完整海报');
}
function openMobilePoster(index,button){
 mobileOpener=button;
 menuY=window.scrollY;
 history.pushState({...history.state,no7PosterIndex:index},'');
 renderMobilePoster();
}
$('mobilePosterBack').onclick=()=>history.back();
mobileReader.addEventListener('cancel',e=>{e.preventDefault();history.back()});
mobileReader.addEventListener('close',()=>{
 mobileOpener?.focus({preventScroll:true});
 window.scrollTo({top:menuY,behavior:'instant'});
});
window.addEventListener('popstate',renderMobilePoster);
mobileMenuView.addEventListener('change',()=>{if(mobileReader.open&&!mobileMenuView.matches)history.back()});
function fillPoster(title,summary,src,kicker){
 $('posterCount').textContent=kicker;
 $('posterTitle').textContent=title;
 $('posterSummary').textContent=summary;
 $('prev').hidden=$('next').hidden=vipMode;
 if(!$('posterModal').open)$('posterModal').showModal();
 setPoster($('posterImg'),src,title+'完整海报');
}
function openPoster(index){
 vipMode=false;
 current=index;
 const item=menus[current];
 fillPoster(item[0],item[3],img(item),'MISSION  '+String(posterOrder.indexOf(index)+1).padStart(2,'0')+' / '+posterOrder.length);
}
for(const [key,title,summary] of [['vip','试营业预存福利','分档预存 · 赠额、券和会员权益'],['naming','冠名定价','个人、管理群、KOOK · 三种冠名']]){
 $(key+'Open').onclick=$(key+'Preview').onclick=()=>{
   vipMode=true;
   fillPoster(title,summary,'../assets/'+key+'.webp','MEMBERSHIP / BENEFITS');
 };
}
$('posterClose').onclick=()=>$('posterModal').close();
$('prev').onclick=()=>movePoster(-1);
$('next').onclick=()=>movePoster(1);
$('posterModal').addEventListener('keydown',e=>{
 if(!vipMode&&e.key==='ArrowRight')movePoster(1);
 if(!vipMode&&e.key==='ArrowLeft')movePoster(-1);
});
$('readerOrder').onclick=$('contactCopy').onclick=$('mobileContact').onclick=$('posterCopy').onclick=()=>{
 loadImage($('qr'));
 $('orderModal').showModal();
};
$('orderClose').onclick=()=>$('orderModal').close();
for(const id of ['posterModal','orderModal','rulesModal']){
 $(id).onclick=e=>{if(e.target===$(id)&&(id!=='rulesModal'||hasRead))$(id).close()};
}

async function copy(btn){const old=btn.innerHTML;try{await navigator.clipboard.writeText(contact);btn.textContent='已复制 ✓'}catch{btn.textContent='公众号：柒号社电竞俱乐部 / KOOK：0000007'}setTimeout(()=>btn.innerHTML=old,2600)}
function updateSeasonCountdown(){const target=Date.UTC(2027,0,20);const now=new Date();const today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());const days=Math.max(0,Math.ceil((target-today)/86400000));const node=$('seasonDays');if(node)node.textContent=String(days);const next=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1,0,0,1);window.setTimeout(updateSeasonCountdown,Math.max(1000,next-now));}
updateSeasonCountdown();
$('copyMethods').onclick=e=>copy(e.currentTarget);
render();
setupRail();
// Offscreen decorative motion does not need to consume frames.
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(events=>{
   for(const e of events)e.target.classList.toggle('out-of-view',!e.isIntersecting);
 });
 for(const el of document.querySelectorAll('.hero-character,.ticker'))observer.observe(el);
}
if(hasRead){enableCovers();renderMobilePoster()}
else openRules();
