const escort=['机密护航单','护航猛攻单','classified-escort.webp',"117R 保1077W · 包过点卡和金红卡"];
const hunt=['赏金猎人大会','护航猛攻单','bounty-hunters.webp','527R 起 · 带出狗牌，结算赏金'];
const tailKing=['尾数之王','趣味单','tail-king.webp','187R 起 · 三人尾数相加，个位定保底倍率'];
const hextech=['三傻大闹老海斗','趣味单','hextech-brawl.webp','299R 起 · 海斗每拿1个头，三角洲保底加100W'];
const hextechBadge='适合LOL玩家';
const oneMore=['再来一瓶','趣味单','one-more-bottle.webp','327R 保1577W · 指定红首次命中，成功撤离加一局'];
const journey=['环太平洋之柒游记','趣味单','qiyouji.webp','488R 起 · 挑战不同复活点，撤离超777W才算'];
const menus=[
['限时·夺取大红砖','限时单','limited-redbrick.webp',"带出大红砖 · 1／2／3 块任选"],
['柒号社·小时陪玩单','护航猛攻单','hourly.webp',"按小时约陪 · 娱乐或技术陪"],
['试营业·超值体验单','护航猛攻单','limited-experience.webp',"127R 起 · 每个版本每天限一单"],
escort,
['重生之满级大佬重回新手村','护航猛攻单','max-level.webp',"普坝三局取最高击杀 · 每人头加200W"],
['绝对清图单','护航猛攻单','clear-map.webp',"277R 起 · 清完图再撤"],
null, // Retired entry. Preserve the indices of saved posters.
['左轮一响，黄金万两','趣味单','revolver.webp',"327R 起 · 带出左轮攒分"],
['百格红大挑战','趣味单','hundred-red.webp',"367R 起 · 带出50格或100格红"],
['神偷沙色','趣味单','sand.webp',"377R 起 · 巴别塔带出沙色保险"],
['百亿补贴','趣味单','billion.webp',"477R 起 · 出红加保底，出金减保底"],
['黄金矿工','趣味单','gold-miner.webp',"477R 起 · 红金凑格，达标算保底"],
['板板步步高升','趣味单','step.webp',"577R 起 · 每次计入都得比上局高"],
['千万以上','趣味单','ten-million.webp',"377R 起 · 单局只算超千万的部分"],
['航天黑洞','趣味单','blackhole.webp',"677R 起 · 不走黑洞撤离"],
null, // Retired entry. Keep saved poster indices stable.
['超级·小小巨人','趣味单','giant.webp',"887R 起 · 出红掉血，撤离收益回血"],
['真·一命通关','趣味单','one-life.webp',"1377R 起 · 按路线闯关，失败可能回起点"],
['S12赛季·微光 3×3价目表','3×3专区','s12-3x3.webp',"3×3 代做或陪做 · 可选陪玩等级"],
['救死扶伤','趣味单','rescue.webp',"247R 起 · 击杀减保底，救人加保底"],
['我爱盲盒（航天限定版）','趣味单','space-blind-box.webp',"298R 起 · 出生点决定盲盒任务"],
['重返绝密','护航猛攻单','return-to-classified-327.webp',"327R 保1677W · 绝密失败回机密，机密带出全送"],
['决战·纵横巅峰 2.0','限时单','limited-peak-rank-v2.webp',"50R 起 · 段位陪玩冲分 · 包主教段位 999R"],
null, // Keep retired positions out of the catalogue without remapping browser history.
hunt,tailKing,oneMore,journey,hextech
];const $=id=>document.getElementById(id);let current=0,vipMode=false;

const categoryGroups=[
 {name:'护航猛攻单',key:'护航猛攻单',id:'assault-missions',number:'01',en:'ASSAULT SUPPORT',desc:'帅气出击 · 默契配合与细致服务',tone:'assault',feature:true},
 {name:'赛季限时单',key:'限时单',id:'season-missions',number:'02',en:'SEASON LIMITED',desc:'限定企划 · 发现本季惊喜',tone:'season',feature:true},
 {name:'趣味单',key:'趣味单',id:'fun-missions',number:'03',en:'FUN MISSIONS',desc:'奇怪的快乐 · 脑洞大开',tone:'fun',feature:false},
 {name:'3×3专区',key:'3×3专区',id:'three-missions',number:'04',en:'3×3 SPECIAL',desc:'赛季任务 · 专项挑战',tone:'three',feature:false}
];
const contact='微信公众号：柒号社电竞俱乐部\nKOOK：0000007';
const imageVersions={[oneMore[2]]:'00002612291','step.webp':'00002611213','max-level.webp':'20261120-webp-repaired-v2','ten-million.webp':'20261120-webp-repaired-v2',[escort[2]]:'00002612222','hourly.webp':'20261118-webp-repaired','clear-map.webp':'20261118-webp-repaired','limited-experience.webp':'20261118-experience-daily-limited'};const img=m=>'../assets/'+m[2]+(imageVersions[m[2]]?'?v='+imageVersions[m[2]]:'');
const thumb=m=>'thumb/'+m[2]+((m===escort||m===oneMore)?'?v='+imageVersions[m[2]]:'');
const delistedPoster='limited-redbrick.webp';
const comingSoon=new Set([oneMore]);
const playable=({m})=>m[2]!==delistedPoster&&!comingSoon.has(m);
const featureCover=$('featureCover');
const huntCredit='柒号社电竞 × 主播小将 联合出品';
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
const newPosters=[tailKing[2],hextech[2],oneMore[2]];
const funStartingPrices={
 'tail-king.webp':187,[hextech[2]]:299,'one-more-bottle.webp':327,
 'rescue.webp':247,'space-blind-box.webp':298,'revolver.webp':327,
 'hundred-red.webp':367,'sand.webp':377,'billion.webp':477,'gold-miner.webp':477,
 'step.webp':577,'ten-million.webp':377,'blackhole.webp':677,[journey[2]]:488,
 'giant.webp':887,'one-life.webp':1377
};
const menuGroups=categoryGroups.map(group=>{
 const entries=menus.map((m,index)=>({m,index})).filter(({m})=>m && m[1]===group.key);
 if(group.key===hunt[1])entries.sort((a,b)=>Number(b.m===hunt)-Number(a.m===hunt));
 if(group.key==='限时单'){
   // List recent seasonal returns first without changing stored menu indices.
   entries.reverse();
 }
 if(group.key==='趣味单'){
   entries.sort((a,b)=>Number(b.m===tailKing)-Number(a.m===tailKing)
     || Number(b.m===hextech)-Number(a.m===hextech)
     || Number(newPosters.includes(b.m[2]))-Number(newPosters.includes(a.m[2]))
     || Number(b.m===journey)-Number(a.m===journey)
     || (funStartingPrices[a.m[2]]??Infinity)-(funStartingPrices[b.m[2]]??Infinity));
 }
 return {...group,entries};
});
const posterOrder=menuGroups.flatMap(group=>group.entries)
 .filter(playable).map(({index})=>index);
function movePoster(offset){
 const position=posterOrder.indexOf(current);
 openPoster(posterOrder[(position+offset+posterOrder.length)%posterOrder.length]);
}
const mobileMenuView=window.matchMedia('(max-width: 600px)');
const mobilePriceOverrides={
 'hourly.webp':'67R／小时起',
 'max-level.webp':'498R',
 's12-3x3.webp':'67R／小时起'
};
function mobileCardDetails(menu,delisted){
 const [first,...rest]=menu[3].split(' · ');
 const price=first.match(/^\d+R(?: 起)?/)?.[0];
 const summary=rest.length&&price
   ? [first.replace(/^\d+R(?: 起)?\s*/,''),...rest].filter(Boolean).join(' · ')
   : menu[3];
 return {summary,price:delisted?'已下架':mobilePriceOverrides[menu[2]]??price??'查看价目'};
}
function stamps(m){
 if(m===hextech)return `<span class="hex-badge"><span>上新</span> ${hextechBadge}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1 20 10 12 23 4 10Z M4 10h16 M12 1 9 10l3 13 3-13Z"/></svg></span>`;
 if(m===journey)return '<span class="classic-badge"><svg viewBox="0 0 32 20" aria-hidden="true"><path d="M3 15h20a6 6 0 1 0-6-8 5 5 0 0 0-10 1 3 3 0 0 0 1 6h6a3 3 0 1 0-3-3M1 18h16m4-8a2 2 0 0 1 4 0"/></svg>经典玩法</span>';
 if(m===tailKing)return '<span class="new-badge"><svg viewBox="0 0 24 20" aria-hidden="true"><path d="M4 14 1 4l6 4 5-7 5 7 6-4-3 10Z"/><path d="M4 16h16v2.6H4Z"/></svg>主推<span>上新</span></span>';
 if(m===hunt)return '<span class="hunt-badge"><svg aria-hidden="true"><use href="#hunt-tags"/></svg>主播小将联名</span>';
 if(m[2]==='return-to-classified-327.webp'){
   return '<span class="drop-badge"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 4l6 6 4-4 6 9m0-7v7h-7"/></svg>价格下调</span>';
 }
 const streamer=m[2]==='step.webp';
 const chairmanFavorite=m[2]==='giant.webp';
 const royal=m[2]==='limited-peak-rank-v2.webp';
 const isNew=newPosters.includes(m[2]);
 const jiangRecommended=m===escort;

 return (streamer?'<div class="streamer-badge">主播同款</div>':'')+(chairmanFavorite?'<div class="chairman-badge">董事长梅尔·最爱</div>':'')+(royal?'<div class="royal-badge"><svg class="royal-crown" aria-hidden="true" viewBox="0 0 32 26" fill="none"><path d="M4 8l6 6L16 3l6 11 6-6-3 12H7L4 8Z" fill="#e8bc69" stroke="#fff1ba" stroke-width="1.2" stroke-linejoin="round"/><path d="M8 23h16M11 17h10" stroke="#ffe4a1" stroke-width="1.5" stroke-linecap="round"/><path d="M16 12l2 3-2 3-2-3z" fill="#633d81"/><circle cx="4" cy="6" r="2" fill="#fff1ba"/><circle cx="28" cy="6" r="2" fill="#fff1ba"/><path d="M16 0l2 3-2 3-2-3z" fill="#fff4c7"/></svg><b>纵横专属</b><i aria-hidden="true">✦</i></div>':'')+(isNew?'<div class="new-badge">NEW <span>上新</span></div>':'')+(jiangRecommended?'<div class="jiang-badge"><i class="jiang-butterfly" aria-hidden="true"></i>主播小酱推荐</div>':'');
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const scrollBehavior=()=>reduce.matches?'instant':'smooth';
const fmt=n=>String(n).padStart(2,'0');
const emblem=(i)=>`<img width="180" height="180" class="emblem" data-src="art/token-${i}.webp" alt="">`;
const categories=menuGroups.map((g,i)=>({
 ...g,slot:i,available:g.entries.filter(playable)
}));
const groupOf=index=>categories.find(g=>g.key===menus[index][1]);
function cardMarkup(m,i){
 if(comingSoon.has(m))return `<button type="button" class="card soon-card" disabled data-poster="${m[2]}" aria-label="${m[0]}，即将上线 敬请期待">
   <span class="card-pic"><img decoding="async" draggable="false" data-src="${thumb(m)}" alt=""><span class="soon-lock"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="12" rx="3"/><path d="M7 10V7a5 5 0 1 1 10 0v3M12 15v2"/></svg></span></span>
   <span class="card-main">
     <span class="card-name">${m[0]}</span>
     <span class="soon-seal">即将上线 敬请期待</span>
   </span>
 </button>`;
 const off=m[2]===delistedPoster;
 const {summary,price}=mobileCardDetails(m,off);
 const badge=stamps(m);
 const details=m[2]==='limited-peak-rank-v2.webp'
   ? summary.split(' · ').map(part=>'<span class="rank-package">'+part+'</span>').join(' ')
   : summary;
 const rate=price.replace(/^(\d+)(R)(.*)$/,'<span class="amount">$1</span><i>$2</i><small>$3</small>');
 const title=m[0].replace(/ (\d+\.\d+)$/,' <span class="rank-version">$1</span>').replace('重生之满级大佬','重生之满级大佬<wbr>').replace('（','<wbr>（').replace('3×3价目表','<wbr>3×3价目表');
 const promo=m===hextech?'上新 '+hextechBadge+'，':m===journey?'经典玩法，':m===tailKing?'主推上新，':newPosters.includes(m[2])?'上新，':'';
 const posterTitle=promo+m[0]+(off?'，已下架':'，'+price+'，'+summary+'，查看完整海报');
 return `<button class="card ${off?'revision-card':''} ${m===escort?'jiang-card':''} ${m[2]==='limited-peak-rank-v2.webp'?'royal-card':''}" ${off?'disabled':''} data-i="${i}" data-poster="${m[2]}" aria-label="${posterTitle}">
   <span class="card-pic">
     <img decoding="async" draggable="false" data-src="${thumb(m)}" alt="">
     ${off?'<span class="revision-ribbon"><span>已下架</span><b>敬请期待</b></span>':''}
   </span>
   <span class="card-main">
     <span class="card-name">${title}</span>
     <span class="card-summary">${details}</span>
     <span class="card-bottom">
       <b class="card-price">${rate}</b>
       <span class="card-popularity" aria-label="模拟人气值 ${getPopularity(i)}"><svg><use href="#heat"/></svg><small>人气</small>${getPopularity(i)}</span>
       ${off?'':'<span class="card-arrow"><svg><use href="#arrow"/></svg></span>'}
     </span>
   </span>
   ${badge}
 </button>`;
}
function zoneTile(g){
 return `<button class="category-tile ${g.tone}" data-target="${g.id}" aria-label="查看${g.name}">
  <span class="tile-bg">
   <span class="tile-figure">
    <img width="740" height="491" draggable="false" data-src="art/play-${g.slot}.webp" alt="">
   </span>
   <span class="bands"></span>
   <span class="tile-no" aria-hidden="true">${g.number}</span>
   <span class="tile-text">
     <span class="tile-kicker"><i class="stripes"></i>${g.en}</span>
     <strong>${g.name}</strong>
     <span class="tile-go">
       <span class="arrow-disc"><svg><use href="#arrow"/></svg></span>
       <span class="tile-count">${g.available.length} 项玩法</span>
     </span>
   </span>
   <span class="holo"></span>
  </span>
 </button>`;
}
function groupMarkup(g){
 return `<section id="${g.id}" class="menu-category-section ${g.tone}" aria-labelledby="label-${g.tone}">
    <div class="menu-category-head">
      <div class="symbol-disc" aria-hidden="true">${emblem(g.slot)}</div>
      <div class="heading">
        <span class="category-kicker">${g.number} &nbsp;/&nbsp; ${g.en}</span>
        <h3 id="label-${g.tone}">${g.name}</h3>
        <p>${g.desc}</p>
      </div>
      <span class="section-no" aria-hidden="true">${g.number}</span>
      <button class="deck-launch" data-deck="${g.slot}" aria-label="从${g.name}开始翻卡"><svg><use href="#deck"/></svg>翻卡<span>选单</span></button>
    </div>
    <div class="menu-cards">${g.entries.map(x=>cardMarkup(x.m,x.index)).join('')}</div>
  </section>`;
}
function showPoster(index,card){
 if(mobileMenuView.matches)openMobilePoster(index,card);
 else openPoster(index);
}
function render(){
 $('tabs').innerHTML=categories.map(zoneTile).join('');
 $('grid').innerHTML=categories.map(groupMarkup).join('');
 $('tabs').onclick=e=>{
   const tile=e.target.closest('[data-target]');
   if(tile)jump(tile.dataset.target,tile);
 };
 $('grid').onclick=e=>{
   const card=e.target.closest('[data-i]');
   if(card&&!card.disabled)showPoster(Number(card.dataset.i),card);
 };
 for(const trigger of document.querySelectorAll('[data-deck]')){
   trigger.onclick=()=>openDeck(+trigger.dataset.deck);
 }
 const strip=document.querySelector('.ticker div');
 strip.innerHTML=strip.innerHTML.repeat(8);
 // Only the active tile needs pointer-driven highlights.
 let target,raf;
 function reset(){
   cancelAnimationFrame(raf);
   if(target)for(const key of ['--x','--y'])target.style.removeProperty(key);
   target=null;
 }
 $('tabs').addEventListener('pointermove',e=>{
   if(reduce.matches||e.pointerType!=='mouse')return;
   const el=e.target.closest('.category-tile');
   if(el!==target)reset();
   if(!el)return;
   target=el;
   cancelAnimationFrame(raf);
   raf=requestAnimationFrame(()=>{
     const r=el.getBoundingClientRect();
     const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
     el.style.setProperty('--x',(x-.5).toFixed(3));
     el.style.setProperty('--y',(y-.5).toFixed(3));
   });
 });
 $('tabs').onpointerleave=reset;
}
function jump(id,origin){
 const dest=$(id),head=dest.querySelector('.menu-category-head');
 const src=origin?.querySelector('.tile-bg')?.getBoundingClientRect();
 const top=dest.getBoundingClientRect().top;
 for(const el of dest.querySelectorAll('img[data-src]')){
   if(el.getBoundingClientRect().top-top>innerHeight+100)break;
   loadImage(el);
 }
 dest.scrollIntoView({behavior:'instant',block:'start'});
 if(reduce.matches||!dest.animate)return;
 const easing='cubic-bezier(.19,.81,.23,1)';
 const badge=head.querySelector('.symbol-disc');
 const dx=src?Math.min(135,src.width*.35):30;
 badge.animate([{transform:'translateX('+dx+'px) rotate(20deg) scale(1.34)',opacity:.2},{transform:'none',opacity:1}],{duration:465,easing});
 head.querySelector('.heading').animate([{opacity:.1,transform:'translate(20px,0)'},{opacity:1,transform:'none'}],{duration:360,easing});
 const cards=[...dest.querySelectorAll('.card')];
 cards.slice(0,6).forEach((card,n)=>{
   card.animate([{transform:'translate(12px,24px) rotate(1.4deg)',opacity:.27},{transform:'none',opacity:1}],{duration:390,delay:n*32,easing,fill:'backwards'});
 });
}
$('limitedShortcut').onclick=()=>jump('assault-missions');

function loadImage(el){
 if(el.hasAttribute('src'))return;
 const path=el.dataset.src||el.dataset.art;
 el.src=innerWidth<=540&&path.startsWith("art/play-")?path.replace("play-","mini-"):path;
}
const covers='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const entry of entries) if(entry.isIntersecting){
   loadImage(entry.target);
   covers.unobserve(entry.target);
 }
},{rootMargin:'200px 0px'}):null;
function lockSevenBeta(){
 try{sessionStorage.removeItem('no7:7se:12275')}catch{}
}
window.addEventListener('pageshow',lockSevenBeta);
$('seOpen').addEventListener('click',lockSevenBeta);
// Remember this menu entry if the browser reloads it on Back.
$('seOpen').addEventListener('click',e=>{
 if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
   history.replaceState({...history.state,from7se:true},'');
 }
});
// Round the two joins of each circular cutout. The CSS mask also works on older browsers.
if('ResizeObserver' in window && CSS.supports('clip-path','path("M0 0L1 1Z")')){
 const tabs=$('tabs'),stage=$('seOpen');
 const fitStage=new ResizeObserver(()=>{
   const tiles=[...tabs.children];
   if(!tiles.length)return;
   const {width:w,height:h}=tiles[0].getBoundingClientRect();
   const gap=(tabs.getBoundingClientRect().width-2*w)/2;
   const radius=stage.offsetWidth/2+gap*.88, fillet=radius*.105;
   // Tangent of a small fillet against a larger circle centered half a gap beyond both edges.
   const leg=Math.sqrt((radius+fillet)**2-(gap+fillet)**2);
   const x=leg*radius/(radius+fillet)-gap,y=(gap+fillet)*radius/(radius+fillet)-gap;
   tiles.forEach((tile,i)=>{
     const right=i%2===1,lower=i>=2,sweep=right===lower?0:1;
     const p=(a,b)=>[right?a:w-a,lower?b:h-b].join(' ');
     const arc=(r,s,end)=>'A'+r+' '+r+' 0 0 '+s+' '+end;
     const cut='M'+p(leg-gap,0)+arc(fillet,sweep,p(x,y))+arc(radius,1-sweep,p(y,x))+arc(fillet,sweep,p(0,leg-gap));
     tile.style.clipPath='path("'+cut+'L'+p(0,h)+' '+p(w,h)+' '+p(w,0)+'Z")';
   });
 });
 fitStage.observe(tabs);
 fitStage.observe(stage);
}

// Load all five illustrations just before the selection enters view.
// Without a tap, wait until the picker itself enters the viewport.
function loadZones(){
 zoneWatch?.disconnect();
 document.querySelectorAll('.zone-wheel [data-src]').forEach(loadImage);
}
const zoneWatch='IntersectionObserver' in window?new IntersectionObserver(([e])=>{
 if(e.isIntersecting)loadZones();
}):null;
for(const a of document.querySelectorAll('a[href="#menu"]')){
 a.addEventListener('pointerdown',loadZones,{once:true,passive:true});
 a.addEventListener('click',loadZones,{once:true});
}
let loading=false;
function enableCovers(){
 if(loading)return;
 loading=true;
 zoneWatch?.observe($('tabs'));
 document.querySelectorAll('[data-src]').forEach(el=>{
   if(zoneWatch&&el.closest('.zone-wheel'))return;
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
   menuGroups.map((g,i)=>'<button class="'+g.tone+'" data-target="'+g.id+'"><img width="56" height="56" data-src="art/token-'+i+'.webp" alt="">'+g.name+'</button>').join('')+
   '<button id="railOrder">联系下单 <svg><use href="#arrow"/></svg></button>';
 $('grid').prepend(bar);
 const links=[...bar.querySelectorAll('[data-target]')];
 const sections=links.map(link=>$(link.dataset.target));
 for(const link of links)link.onclick=()=>jump(link.dataset.target,link);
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
// One hand of cards, in the same order as the visible catalogue. Never draw a delisted item.
const deck=$('deckReader'), fan=$('fan'), stage=$('showcase');
const total=posterOrder.length;
const cycle=n=>(n%total+total)%total;
let pos=0,grab=null,ignoreClick=false,frame=0;
const hand=new Map();
function prepareHand(){
 const nearby=new Set();
 for(let d=-3;d<=3;d++){
   const p=cycle(pos+d);
   nearby.add(p);
   if(hand.has(p))continue;
   const i=posterOrder[p],card=$('grid').querySelector('[data-i="'+i+'"]').cloneNode(true);
   card.classList.add(groupOf(i).tone,'playing-card');
   card.removeAttribute('data-i');
   card.dataset.slot=p;
   const top=document.createElement('span');
   top.className='deck-edition';
   top.innerHTML='<svg><use href="#paw"/></svg><b>'+groupOf(i).name+'</b><i></i><span>NO.7 SOCIETY</span>';
   card.querySelector('.card-main').prepend(top);
   card.tabIndex=-1;
   card.classList.remove('jiang-card','royal-card');
   loadImage(card.querySelector('img'));
   fan.append(card);
   hand.set(p,card);
 }
 for(const [p,el] of hand){
   if(!nearby.has(p)){el.remove();hand.delete(p)}
 }
}
function pose(delta=0){
 const tight=stage.clientWidth<760;
 const gap=tight?64:83;
 for(const [p,node] of hand){
   const d=cycle(p-pos+Math.floor(total/2))-Math.floor(total/2)+delta;
   const a=Math.abs(d);
   const x=d*(gap-Math.min(a,2)*6);
   const scale=1-Math.min(a,3)*.123;
   node.style.zIndex=String(30-Math.round(a*10));
   node.style.opacity=String(Math.min(1,Math.max(0,3-a)));
   node.style.pointerEvents=a<2.5?'auto':'none';
   node.style.transform=`translate3d(${x}%,${Math.min(a,3)*3.3}%,0) rotate(${d*(tight?9:7)}deg) scale(${scale})`;
   node.style.setProperty('--shade',Math.min(.72,a*.39).toFixed(3));
 }
}
function selectCard(n){
 pos=cycle(n);
 const i=posterOrder[pos],group=groupOf(i);
 deck.className=group.tone;
 $('stageLabel').textContent=group.en;
 $('currentCard').textContent=fmt(pos+1);
 $('progress').style.transform='scaleX('+((pos+1)/total)+')';
 $('livePick').textContent=(pos+1)+' / '+total+' · '+menus[i][0];
 [...$('deckTabs').children].forEach((button,j)=>button.setAttribute('aria-current',j===group.slot?'true':'false'));
 const keepFocus=fan.contains(document.activeElement);
 prepareHand();
 for(const [p,node] of hand){
   node.tabIndex=p===pos?0:-1;
   node.setAttribute('aria-hidden',p===pos?'false':'true');
   node.classList.toggle('face-up',p===pos);
 }
 if(keepFocus)hand.get(pos).focus({preventScroll:true});
 pose();
}
function openDeck(group){
 if(!total)return;
 const start=posterOrder.indexOf(categories[group].available[0]?.index);
 deck.showModal();
 stage.classList.add('still');
 selectCard(Math.max(0,start));
 stage.getBoundingClientRect();
 stage.classList.remove('still');
 $('closeDeck').focus({preventScroll:true});
}
$('cardTotal').textContent=fmt(total);
$('deckTabs').innerHTML=categories.map(g=>`<button class="${g.tone}" data-zone="${g.slot}">${g.name}</button>`).join('');
$('deckTabs').onclick=e=>{
 const btn=e.target.closest('button[data-zone]');
 if(btn)selectCard(posterOrder.indexOf(categories[+btn.dataset.zone].available[0]?.index));
};
$('deckPrev').onclick=()=>selectCard(pos-1);
$('deckNext').onclick=()=>selectCard(pos+1);
$('closeDeck').onclick=()=>deck.close();
deck.onkeydown=e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();
   selectCard(pos+(e.key==='ArrowRight'?1:-1));
 }
};
deck.onclose=()=>{
 cancelAnimationFrame(frame);grab=null;ignoreClick=false;
 stage.classList.remove('still');
 fan.replaceChildren();hand.clear();
};
stage.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary)return;
 ignoreClick=false;
 grab={x:e.clientX,y:e.clientY,id:e.pointerId,start:performance.now(),offset:0,drag:false};
};
stage.onpointermove=e=>{
 if(!grab||grab.id!==e.pointerId)return;
 const dx=e.clientX-grab.x,dy=e.clientY-grab.y;
 if(!grab.drag){
   if(Math.abs(dx)<7)return;
   if(Math.abs(dy)>Math.abs(dx)){grab=null;return}
   grab.drag=true;
   stage.setPointerCapture(e.pointerId);
   stage.classList.add('still');
 }
 grab.offset=Math.max(-1,Math.min(1,dx/Math.max(130,Math.min(350,stage.clientWidth*.47))));
 cancelAnimationFrame(frame);
 frame=requestAnimationFrame(()=>{if(grab&&!reduce.matches)pose(grab.offset)});
};
function releaseHand(e){
 if(grab?.id!==e.pointerId)return;
 const g=grab;grab=null;
 cancelAnimationFrame(frame);
 if(!g.drag)return;
 stage.classList.remove('still');
 if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId);
 ignoreClick=true;
 const fast=performance.now()-g.start<260;
 const advance=e.type==='pointerup'&&Math.abs(g.offset)>(fast ? .115 : .24);
 selectCard(pos-(advance?Math.sign(g.offset):0));
}
stage.onpointercancel=stage.onpointerup=releaseHand;
stage.onlostpointercapture=e=>{if(e.target===stage)releaseHand(e)};
fan.onclick=e=>{
 if(ignoreClick&&e.detail){ignoreClick=false;return}
 const card=e.target.closest('[data-slot]');
 if(!card)return;
 if(+card.dataset.slot===pos)showPoster(posterOrder[pos],card);
 else selectCard(+card.dataset.slot);
};
window.addEventListener('resize',()=>{if(deck.open)pose()});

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
let orderAfterRules=false;
$('rulesAccept').onclick=()=>{
 hasRead=true;
 try{sessionStorage.setItem(rulesKey,'read')}catch{}
 $('rulesModal').close();
 if(!featureCover.open)enableCovers();
 if(orderAfterRules){orderAfterRules=false;openOrder()}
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
 if(item===hunt||item===tailKing||item===oneMore){
   const credit=document.createElement('small');
   credit.textContent=item===hunt?huntCredit:item===tailKing?'趣味单主推 · 187R 起':'327R 保1577W';
   $('mobilePosterTitle').append(credit);
 }
 if(!mobileReader.open)mobileReader.showModal();
 setPoster($('mobilePosterImage'),img(item),item[0]+'完整海报');
}
function openMobilePoster(index,button){
 if(!posterOrder.includes(index))return;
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
 $('prev').hidden=$('next').hidden=vipMode||featureCover.open;
 if(!$('posterModal').open)$('posterModal').showModal();
 setPoster($('posterImg'),src,title+'完整海报');
}
function openPoster(index){
 if(!posterOrder.includes(index))return;
 vipMode=false;
 current=index;
 const item=menus[current];
 const kicker=item===hunt?huntCredit:item===tailKing?'趣味单主推  /  上新':'MISSION  '+String(posterOrder.indexOf(index)+1).padStart(2,'0')+' / '+posterOrder.length;
 let summary=item[3];
 if(item===hextech)summary='体验版 299R／1局 · 标准版 599R／2局 · 至臻版 899R／3局。两名陪陪和板板先打海克斯大乱斗，板板的击杀总数 × 100W，就是回三角洲后要打够的保底。';
 if(item===journey)summary='环航天 499R 起 · 环巴克什 488R 起 · 环潮汐监狱 498R 起。从不同复活点出发，成功撤离且单局撤离金额大于 777W，才计入有效撤离点。';
 if(item===tailKing)summary='187R 起 · 成功撤离后，三人带出价值的尾数相加，取个位。个位是 0–2、3–6、7–9 时，板板带出的物资分别按 1.2 倍、1 倍、0.5 倍计入保底。比如个位是 7–9，板板到手 1000W，保底只记 500W，没打满就接着吃！';
 if(item===oneMore)summary='327R 保1577W · 开局前选定5个红（大小红不限），私信客服确认后不可更换。成功撤离后，板板或打手首次命中指定红就加一局，命中的红从名单划掉，重复不加局。同局最多加一局。保底完成、成功撤离且本局未命中剩余指定红，才算结单。';
 fillPoster(item[0],summary,img(item),kicker);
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
 if(featureCover.open)return;
 if(!vipMode&&e.key==='ArrowRight')movePoster(1);
 if(!vipMode&&e.key==='ArrowLeft')movePoster(-1);
});
function openOrder(){
 if(!hasRead){orderAfterRules=true;openRules();return}
 loadImage($('qr'));
 $('orderModal').showModal();
}
$('readerOrder').onclick=$('contactCopy').onclick=$('mobileContact').onclick=$('posterCopy').onclick=openOrder;
// Illustrate how the team’s last digit affects the customer's credited amount.
const rateKeys=featureCover.querySelectorAll('[data-rate]');
function showRate(key){
 for(const item of rateKeys)item.setAttribute('aria-pressed',String(item===key));
 const rate=Number(key.dataset.rate);
 $('kingLabel').textContent=rate===0.5?'保底只记':'保底计入';
 $('kingTotal').textContent=1000*rate+'W';
}
for(const key of rateKeys)key.onclick=()=>showRate(key);
const kingPoster=$('kingPoster'),kingPrint=$('kingPrint'),kingReader=kingPrint.parentElement;
function setKingZoom(zoom,event){
 const old=kingPrint.getBoundingClientRect();
 const anchorX=event?(event.clientX-old.left)/old.width:.5;
 const anchorY=event?(event.clientY-old.top)/old.height:0;
 kingPoster.classList.toggle('expanded',zoom);
 $('kingZoom').setAttribute('aria-pressed',String(zoom));
 $('kingZoom').setAttribute('aria-label',zoom?'缩小海报':'放大海报');
 kingReader.scrollLeft=zoom?anchorX*kingPrint.clientWidth-kingReader.clientWidth/2:0;
 kingReader.scrollTop=zoom?anchorY*kingPrint.clientHeight-kingReader.clientHeight/2:0;
}
function showKingPoster(){
 kingPrint.src=img(tailKing);
 kingPoster.showModal();
 setKingZoom(false);
}
function openKingPoster(){
 if(kingPoster.open)return;
 history.pushState({...history.state,no7KingPoster:true},'');
 showKingPoster();
}
function closeKingPoster(){
 if(history.state?.no7KingPoster)history.back();
 else kingPoster.close();
}
window.addEventListener('popstate',()=>{
 if(history.state?.no7KingPoster){
   if(!featureCover.open)featureCover.showModal();
   if(!kingPoster.open)showKingPoster();
 }else if(kingPoster.open)kingPoster.close();
});
$('kingZoom').onclick=()=>setKingZoom(!kingPoster.classList.contains('expanded'));
kingPrint.onclick=e=>setKingZoom(!kingPoster.classList.contains('expanded'),e);
$('kingClose').onclick=closeKingPoster;
kingPoster.oncancel=e=>{e.preventDefault();closeKingPoster()};
kingReader.onclick=e=>{if(e.target===kingReader)closeKingPoster()};
$('featureArt').onclick=$('featureView').onclick=openKingPoster;
$('featureReplay').onclick=()=>{
 showRate(featureCover.querySelector('[data-rate="0.5"]'));
 featureCover.showModal();
};
function leaveCover(){
 featureCover.close();
 if(!hasRead)openRules();
 else enableCovers();
}
$('featureSkip').onclick=$('featureEnter').onclick=leaveCover;
featureCover.oncancel=e=>{e.preventDefault();leaveCover()};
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
// Keep a mobile reader restored by the browser on its existing history entry.
if(hasRead&&mobileMenuView.matches&&posterOrder.includes(history.state?.no7PosterIndex)){
 enableCovers();
 renderMobilePoster();
}else if(history.state?.from7se||new URLSearchParams(location.search).get('via')==='7se'){
 enableCovers();
 $('seOpen').scrollIntoView({block:'center',behavior:'instant'});
 if(!hasRead)openRules();
}else{
 featureCover.showModal();
 if(history.state?.no7KingPoster)showKingPoster();
}
