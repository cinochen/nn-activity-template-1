/* Editable preview only. No exchange or prize request is sent to a server. */
(() => {
'use strict';
const data=window.ACTIVITY_DATA||{};
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const original='assets/figma-original/';
const rewardNames=['11,200G-coin','1,050G-coin','510G-coin','夏日冲浪-Mini14','夏日安全-头盔','耀金宝箱','暗黑心手套','火力全开衬衫','夏日热潮宝箱','夏日小鸡','耀金宝箱','幽蓝宝箱'];
const rewards=data.rewards||rewardNames.map((name,i)=>({name,image:original+'prizes/reward-'+Math.floor(i/4)+'-'+i%4+'.png'}));
const get=(o,...keys)=>keys.map(k=>o[k]).find(v=>v!==undefined);
document.getElementById('rewardGrid').innerHTML=rewards.map((r,i)=>'<article class="reward-card '+(i<6?'rare':'')+'" data-reward-card><img class="reward-item" src="'+escape(get(r,'image','img')||original+'prizes/reward-'+Math.floor(i/4)+'-'+i%4+'.png')+'" alt=""><h3>'+escape(get(r,'name','n','title'))+'</h3><p>（日库存 100个 <mark>限10次</mark>）</p><button class="texture-button" data-action="exchange" data-item="'+escape(get(r,'name','n','title'))+'">立即兑换</button></article>').join('');
const dates=['9月20日','9月22日','9月23日','9月21日','9月24日'];
document.getElementById('checkinGrid').innerHTML=dates.map((date,i)=>'<article class="checkin-card '+(i===0?'claimed':i===3?'today':'')+'"><h3>'+date+'</h3><div class="checkin-icon" data-icon="'+(i%3===0?'coin':i===2?'bundle':'gift')+'"></div><p>'+(i===3?'10积分':i===0?'5积分':'5抽奖')+'</p><button class="texture-button" data-action="signin" '+(i===0?'disabled':'')+'>'+(i===0?'已签到':i===3?'签到':'未签到')+'</button></article>').join('');
const tasks=[['单次任务','新老启程','新注册、和30天未登录的用户，活动期间登录'],['单次任务','下载客户端','下载登录NN客户端，关注“绝地求生”官方社区…'],['前置任务','战力任务','活动期间用户获得任一成就勋章…'],['单次任务','观赛任务','9月21日-10月13日期间每日前往官方直播间观看赛事'],['每日任务','每日恢复','招募队友或加入组队开黑累计使用能量物品5次…'],['每日任务','每日击杀','招募队友或加入组队开黑游戏中累计1次击杀/助攻…'],['每日任务','每日治疗','招募队友或加入组队开黑累计使用治疗物品5次…'],['每日任务','每日吃鸡','招募队友或加入组队开黑游戏中累计吃鸡1次…']];
const award=(single=false)=>'<div class="awards">'+(single?'':'<div class="award"><div data-icon="coin"></div><span class="award-label coin-label">积分+50</span></div>')+'<div class="award"><div data-icon="gift"></div><span class="award-label gift-label">抽奖+1</span></div></div>';
document.getElementById('taskGrid').innerHTML=tasks.map((t,i)=>'<article class="task-card '+(i===2?'precondition':i>=4?'daily':'')+'"><div class="task-tag">'+t[0]+'</div><h3>'+t[1]+'</h3><p class="task-description">'+t[2]+'</p>'+award(i===3)+'<span class="task-status">今日已领取</span><button class="texture-button" data-action="claim">立即领取</button></article>').join('');
document.getElementById('supplyGrid').innerHTML=[1,2].map(n=>'<article><h4>任务'+(n===1?'一':'二')+'</h4><p>招募或加入组队开黑，游戏中扶起队友2次<br>（语音房人数&gt;2人）</p>'+award(true)+'<button class="texture-button" data-action="claim">立即领取</button></article>').join('');
const lotNames=['5,500G-coin','炫白宝箱','5,500G-coin','5,500G-coin','','5,500G-coin','5,500G-coin','5,500G-coin','5,500G-coin'];
document.getElementById('lotteryGrid').innerHTML=lotNames.map((name,i)=>i===4?'<button class="lottery-draw" data-action="draw"><strong>立即领取</strong><span>（抽奖次数：9次）</span></button>':'<article class="lottery-card"><img data-lottery-prize="'+i+'" alt=""><h3>'+name+'</h3></article>').join('');
document.getElementById('winnerList').innerHTML=Array.from({length:7},()=>'<li><span>恭喜 183****0192 获得</span><strong>随机加速时长(10~100小时)随机加…</strong></li>').join('');
document.getElementById('teamSlots').innerHTML=Array.from({length:4},()=>'<button class="team-slot" data-action="invite"><span>+</span><small>点击邀请好友</small></button>').join('');
const weeks=['2026.09.21-9.27','2026.09.28-10.4','2026.10.5-10.11','2026.10.12-10.18'];
document.getElementById('weekGrid').innerHTML=weeks.map((date,i)=>'<article class="week-card"><header><h4>第'+(i+1)+'周</h4><time>'+date+'</time></header><div class="week-task"><h5>任务一 <span class="incomplete">未完成</span></h5><p>小队成员本周签到次数之和累计大于10次；(0/10)</p></div><div class="week-task"><h5>任务二 <span class="complete">已完成</span></h5><p>小队成员本周每日任务完成次数之和累计大于45次；(0/45)</p></div>'+award()+'<button class="texture-button" data-action="claim">立即领取</button></article>').join('');
function fit(){const stage=document.getElementById('activity');const footer=document.querySelector('.page-footer');/* 新增模块会改变页脚位置，舞台高度以页脚实际位置为准，缺省仍是 8371 */
const total=footer&&footer.offsetTop?footer.offsetTop+footer.offsetHeight:8371;stage.style.height=total+'px';const cw=parseFloat(getComputedStyle(stage).width)||2560;/* H5：画布本身即 375 原生宽、随视口铺满，不再做整体缩放 */const isMobile=cw<=768;const scale=isMobile?1:Math.min(1,document.documentElement.clientWidth/cw);stage.style.transform=isMobile?'none':'scale('+scale+')';document.getElementById('viewport').style.height=(total*scale)+'px';}window.addEventListener('resize',fit);fit();
const dialog=document.getElementById('activityDialog');
document.addEventListener('click',event=>{const tab=event.target.closest('.tab');if(tab){document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t===tab));}const pool=event.target.closest('[data-pool]');if(pool){document.querySelectorAll('[data-pool]').forEach(p=>p.setAttribute('aria-selected',String(p===pool)));document.getElementById('lotteryGrid').classList.toggle('premium',pool.dataset.pool==='premium');}const btn=event.target.closest('[data-action]');if(!btn)return;document.getElementById('dialogTitle').textContent=btn.dataset.action==='exchange'?'兑换预览':'活动预览';document.getElementById('dialogMessage').textContent=btn.dataset.item?'选中商品：'+btn.dataset.item+'。当前为设计预览，未提交兑换。':'当前为本地设计预览，未连接账号、签到或抽奖服务。';dialog.showModal();});
document.querySelectorAll('[data-lottery-prize]').forEach(img=>{img.src=original+'prizes/lottery-'+img.dataset.lotteryPrize+'.png';});
/* 通用提示弹窗：确定 / 取消 / 关闭 / 点遮罩 均可关闭 */
dialog.querySelectorAll('[data-dialog-ok],[data-dialog-close],.records-close').forEach(b=>b.addEventListener('click',()=>dialog.close()));
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
window.activityPreview={fit,data};
})();
