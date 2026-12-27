'use strict';
// Active profiles are shared between the directory and the draw. No placeholders in the draw.
// Set live to the real member records, using the same fields as the examples below.
window.sevenClub=(()=>{
 const live=[];
 const group='art/7se-night.webp';
 const examples=[
  {id:'taotao',name:'桃桃',tier:'SSR',photo:group,position:'76% 28%',avatar:'75.5% 27%',games:['无畏契约','三角洲行动'],bio:'游戏里偶尔迷路，聊天绝不冷场。',voice:'art/taotao.mp3',seconds:11},
  {id:'youyou',name:'柚柚',tier:'SR',photo:group,position:'55% 12%',games:['英雄联盟','永劫无间'],bio:'你敢开团，我就敢跟。'},
  {id:'nana',name:'奈奈',tier:'SR',photo:group,position:'97% 7%',games:['CS:GO','Steam 小游戏'],bio:'这把输了？那就换个小游戏笑一场。'}
 ];
 const members=live.filter(m=>m.id&&m.name&&m.photo&&['SR','SSR'].includes(m.tier));
 const preview=!members.length;
 return {preview,roster:preview?examples.slice(0,1):members,pool:preview?examples:members};
})();
