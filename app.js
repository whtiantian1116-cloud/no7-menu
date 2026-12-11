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
];const $=id=>document.getElementById(id);let current=0,lastFocus=null,vipMode=false;
const cats=['赛季限时单','护航猛攻单','趣味单','3×3专区'];
const categoryGroups=[
 {name:'护航猛攻单',key:'护航猛攻单',id:'assault-missions',number:'01',en:'ASSAULT SUPPORT',desc:'帅气出击 · 默契配合与细致服务',tone:'assault',feature:true},
 {name:'赛季限时单',key:'限时单',id:'season-missions',number:'02',en:'SEASON LIMITED',desc:'限定企划 · 发现本季惊喜',tone:'season',feature:true},
 {name:'趣味单',key:'趣味单',id:'fun-missions',number:'03',en:'FUN MISSIONS',desc:'奇怪的快乐 · 脑洞大开',tone:'fun',feature:false},
 {name:'3×3专区',key:'3×3专区',id:'three-missions',number:'04',en:'3×3 SPECIAL',desc:'赛季任务 · 专项挑战',tone:'three',feature:false}
];
const contact='微信公众号：柒号社电竞俱乐部\nKOOK：0000007';const imageVersions={'step.webp':'00002611213','max-level.webp':'20261120-webp-repaired-v2','ten-million.webp':'20261120-webp-repaired-v2','classified-escort.webp':'20261120-webp-repaired-v2','hourly.webp':'20261118-webp-repaired','clear-map.webp':'20261118-webp-repaired','limited-experience.webp':'20261118-experience-daily-limited'};const img=m=>'./assets/'+m[2]+(imageVersions[m[2]]?'?v='+imageVersions[m[2]]:m[2]==='delivery.webp'?'?v=20261114':'');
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
 return '<button class="card '+(m[1]==='限时单'?'limited-card ':'')+(streamer?'streamer-card':'')+(chairmanFavorite?' chairman-card':'')+(isNew?' new-card':'')+(royal?' royal-card':'')+(jiangRecommended?' jiang-card':'')+(delisted?' revision-card':'')+'"'+(delisted?' disabled':'')+' data-i="'+i+'" data-poster="'+m[2]+'" aria-label="'+(delisted?m[0]+'，已下架 敬请期待':'查看'+m[0]+'完整菜单'+(jiangRecommended?'，主播小酱推荐':'')+(royal?'，纵横专属':'')+'，人气值'+getPopularity(i))+'"><div class="card-pic '+'"><img loading="lazy" src="'+img(m)+'" alt="'+m[0]+'正式海报">' +(delisted?'<div class="revision-ribbon"><span>已下架</span> <b>敬请期待</b></div>':'<div class="card-hover">展开完整菜单 <b>↗</b></div>')+'</div>'+(streamer?'<div class="streamer-badge">主播同款</div>':'')+(chairmanFavorite?'<div class="chairman-badge">董事长梅尔·最爱</div>':'')+(royal?'<div class="royal-badge"><svg class="royal-crown" aria-hidden="true" viewBox="0 0 32 26" fill="none"><path d="M4 8l6 6L16 3l6 11 6-6-3 12H7L4 8Z" fill="#e8bc69" stroke="#fff1ba" stroke-width="1.2" stroke-linejoin="round"/><path d="M8 23h16M11 17h10" stroke="#ffe4a1" stroke-width="1.5" stroke-linecap="round"/><path d="M16 12l2 3-2 3-2-3z" fill="#633d81"/><circle cx="4" cy="6" r="2" fill="#fff1ba"/><circle cx="28" cy="6" r="2" fill="#fff1ba"/><path d="M16 0l2 3-2 3-2-3z" fill="#fff4c7"/></svg><b>纵横专属</b><i aria-hidden="true">✦</i></div>':'')+(isNew?'<div class="new-badge">NEW <span>上新</span></div>':'')+(jiangRecommended?'<div class="jiang-badge"><i class="jiang-butterfly" aria-hidden="true"></i>主播小酱推荐</div>':'')+'<div class="card-bottom"><div class="card-main"><small>'+ (m[1]==='限时单'?'赛季限时单':m[1]) +'</small><h3>'+m[0]+'</h3><p class="card-summary"><span class="desktop-summary">'+m[3]+'</span><span class="mobile-summary">'+mobile.summary+'</span></p><div class="card-popularity"><b class="card-price">'+mobile.price+'</b><span>人气值 <i>动态模拟</i></span><strong>'+getPopularity(i)+'</strong></div></div><b class="card-arrow">↗</b></div></button>';
}
function render(){
 $('tabs').innerHTML=categoryGroups.map((g,i)=>'<button type="button" class="category-tile '+g.tone+(g.feature?' featured':'')+'" data-target="'+g.id+'" aria-label="跳转到'+g.name+'"><span class="category-tile-top"><b>0'+(i+1)+' / '+g.en+'</b><em>'+(g.tone==='assault'?'主推首选':g.feature?'赛季限时':'探索专区')+'</em></span><strong>'+g.name+'</strong><span class="category-tile-footer">'+g.desc+' <b>'+(g.tone==='assault'?'立即查看 ↗':'↗')+'</b></span></button>').join('');
 $('grid').innerHTML=menuGroups.map(g=>{
   const visible=g.entries;
   const groupTitle='<div class="menu-category-head"><div><span class="category-kicker">'+g.number+' / '+g.en+'</span><h3>'+g.name+'</h3><p>'+g.desc+'</p></div><span class="category-quantity">'+String(visible.length).padStart(2,'0')+' <small>项玩法</small></span></div>';
   const cards='<div class="menu-cards grid">'+visible.map(x=>menuCard(x.m,x.index)).join('')+'</div>';
   return '<section id="'+g.id+'" class="menu-category-section '+g.tone+(g.feature?' featured':'')+'">'+groupTitle+cards+'</section>';
 }).join('');
 document.querySelectorAll('[data-target]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.target).scrollIntoView({behavior:'smooth',block:'start'}));
 document.querySelectorAll('[data-i]').forEach(b=>{if(!b.disabled)b.onclick=()=>{const index=Number(b.dataset.i);if(mobileMenuView.matches)openMobilePoster(index,b);else openPoster(index)}});
}function lock(v){document.body.classList.toggle('locked',v)}
function openRules(){lastFocus=document.activeElement;$('rulesModal').classList.remove('hidden');$('rulesContent').scrollTop=0;lock(true);$('rulesAccept').focus()}function closeRules(accepted){$('rulesModal').classList.add('hidden');lock(false);if(accepted)sessionStorage.setItem('no7_rules','read');lastFocus?.focus?.()}
const mobileReader=$('mobilePosterReader');
let mobilePosterOpener=null,mobilePosterScroll=0;
function renderMobilePoster(){
 const index=history.state?.no7PosterIndex;
 if(!Number.isInteger(index)||!posterOrder.includes(index)||!mobileMenuView.matches){
   if(mobileReader.open)mobileReader.close();
   return;
 }
 const menu=menus[index];
 $('mobilePosterTitle').textContent=menu[0];
 const image=$('mobilePosterImage');
 image.src=menu[4]?'./assets/'+menu[4]:img(menu);
 image.alt=menu[0]+'完整海报';
 if(!mobileReader.open){
   lock(true);
   mobileReader.showModal();
   $('mobilePosterBack').focus({preventScroll:true});
 }
 $('mobilePosterScroll').scrollTop=0;
}
function openMobilePoster(index,button){
 mobilePosterOpener=button;
 mobilePosterScroll=window.scrollY;
 history.pushState({...history.state,no7PosterIndex:index},'');
 renderMobilePoster();
}
function closeMobilePoster(){if(mobileReader.open)history.back()}
$('mobilePosterBack').onclick=closeMobilePoster;
mobileReader.addEventListener('cancel',event=>{event.preventDefault();closeMobilePoster()});
mobileReader.addEventListener('close',()=>{
 lock(false);
 mobilePosterOpener?.focus({preventScroll:true});
 window.scrollTo({top:mobilePosterScroll,behavior:'instant'});
});
window.addEventListener('popstate',renderMobilePoster);
function openPoster(i){const alreadyOpen=!$('posterModal').classList.contains('hidden');if(!alreadyOpen)lastFocus=document.activeElement;vipMode=false;$('prev').hidden=false;$('next').hidden=false;current=i;const m=menus[current];$('posterCount').textContent='MISSION '+String(current+1).padStart(2,'0')+' / '+menus.length;$('posterTitle').textContent=m[0];$('posterSummary').textContent=m[3];$('posterImg').src=m[4]?'./assets/'+m[4]:img(m);$('posterImg').alt='柒号社电竞 '+m[0]+' 正式菜单完整海报';$('posterModal').classList.remove('hidden');$('posterScroll').scrollTop=0;const panel=$('posterModal').querySelector('.poster-window');panel.classList.remove('exiting');if(!alreadyOpen){panel.style.animation='none';void panel.offsetWidth;panel.style.animation=''}else{const picture=$('posterImg');picture.style.animation='none';void picture.offsetWidth;picture.style.animation=''}lock(true);$('posterClose').focus()}function openSpecial(title,filename,summary){lastFocus=document.activeElement;vipMode=true;$('prev').hidden=true;$('next').hidden=true;$('posterCount').textContent='MEMBERSHIP / BENEFITS';$('posterTitle').textContent=title;$('posterSummary').textContent=summary;$('posterImg').src='./assets/'+filename;$('posterImg').alt='柒号社 '+title+' 完整海报';$('posterModal').classList.remove('hidden');$('posterScroll').scrollTop=0;lock(true);$('posterClose').focus()}const openVip=()=>openSpecial('试营业预存福利','vip.webp','分档预存 · 赠额、券和会员权益');const openNaming=()=>openSpecial('冠名定价','naming.webp','个人、管理群、KOOK · 三种冠名');let closing=false;function closePoster(){if(closing)return;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){finishClose();return}closing=true;const panel=$('posterModal').querySelector('.poster-window');panel.classList.add('exiting');setTimeout(()=>{panel.classList.remove('exiting');finishClose();closing=false},280)}function finishClose(){$('posterModal').classList.add('hidden');lock(false);lastFocus?.focus?.()}
async function copy(btn){const old=btn.innerHTML;try{await navigator.clipboard.writeText(contact);btn.textContent='已复制 ✓'}catch{btn.textContent='公众号：柒号社电竞俱乐部 / KOOK：0000007'}setTimeout(()=>btn.innerHTML=old,2600)}
function openOrder(){lastFocus=document.activeElement;$('orderModal').classList.remove('hidden');lock(true);$('orderClose').focus()}function closeOrder(){$('orderModal').classList.add('hidden');lock(false);lastFocus?.focus?.()}
function updateSeasonCountdown(){const target=Date.UTC(2027,0,20);const now=new Date();const today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());const days=Math.max(0,Math.ceil((target-today)/86400000));const node=$('seasonDays');if(node)node.textContent=String(days);const next=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1,0,0,1);window.setTimeout(updateSeasonCountdown,Math.max(1000,next-now));}
updateSeasonCountdown();
$('showRules').onclick=openRules;$('heroRules').onclick=openRules;$('mobileRules').onclick=openRules;$('rulesAccept').onclick=()=>closeRules(true);$('rulesClose').onclick=()=>{if(sessionStorage.getItem('no7_rules'))closeRules(false)};$('vipOpen').onclick=openVip;$('vipPreview').onclick=openVip;$('namingOpen').onclick=openNaming;$('namingPreview').onclick=openNaming;$('posterClose').onclick=closePoster;$('prev').onclick=()=>movePoster(-1);$('next').onclick=()=>movePoster(1);$('contactCopy').onclick=openOrder;$('mobileContact').onclick=openOrder;$('posterCopy').onclick=()=>{finishClose();openOrder()};$('orderClose').onclick=closeOrder;$('copyMethods').onclick=e=>copy(e.currentTarget);$('orderModal').onclick=e=>{if(e.target===$('orderModal'))closeOrder()};
$('posterModal').onclick=e=>{if(e.target===$('posterModal'))closePoster()};$('rulesModal').onclick=e=>{if(e.target===$('rulesModal')&&sessionStorage.getItem('no7_rules'))closeRules(false)};document.onkeydown=e=>{if(mobileReader.open)return;if(e.key==='Escape'){if(!$('orderModal').classList.contains('hidden'))closeOrder();else if(!$('posterModal').classList.contains('hidden'))closePoster();else if(sessionStorage.getItem('no7_rules')&&!$('rulesModal').classList.contains('hidden'))closeRules(false)}if(!vipMode&&!$('posterModal').classList.contains('hidden')){if(e.key==='ArrowRight')movePoster(1);if(e.key==='ArrowLeft')movePoster(-1)}};
render();$('limitedShortcut').onclick=()=>document.getElementById('assault-missions').scrollIntoView({behavior:'smooth',block:'start'});if(!sessionStorage.getItem('no7_rules'))openRules();
