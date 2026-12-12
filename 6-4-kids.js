/* النجوى — وضع الأطفال 🧸 */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const CSS=`
body.kid-on{background:#eaf6ff!important;padding-bottom:0!important}
body.kid-on #ban{z-index:200}
#kidroot{position:fixed;inset:0;z-index:120;overflow-y:auto;-webkit-overflow-scrolling:touch;background:linear-gradient(180deg,#eaf6ff 0%,#f3fbff 40%,#fff7ec 100%);color:#22314a;font-family:'Amiri','Noto Naskh Arabic','Traditional Arabic',Tahoma,sans-serif;padding:14px 14px 40px;display:none}
#kidroot.on{display:block}
#kidroot *{box-sizing:border-box}
.kd-top{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#fff;border:2px solid #d6ecff;border-radius:22px;padding:12px 14px;box-shadow:0 6px 18px #b7d9f333}
.kd-logo{display:flex;align-items:center;gap:9px}
.kd-logo .em{font-size:30px}
.kd-logo b{display:block;font-size:19px;color:#1b6ca8}
.kd-logo small{font-size:12px;color:#5b7a99}
.kd-stars{background:#fff3d1;border:2px solid #ffd977;border-radius:18px;padding:7px 13px;font-size:16px;font-weight:700;color:#a86a00;white-space:nowrap}
.kd-exit{background:#eef4fb;border:2px solid #d6e6f5;border-radius:14px;color:#6b8aa8;font:inherit;font-size:12px;padding:9px 11px;line-height:1.2;position:relative;overflow:hidden}
.kd-exit i{position:absolute;inset:0;background:#ffd977;opacity:.55;width:0;transition:width .1s linear}
.kd-exit b{position:relative}
.kd-hello{margin:14px 0 4px;font-size:22px;font-weight:700;color:#1b6ca8;text-align:center}
.kd-sub{text-align:center;font-size:13px;color:#6b8aa8;margin-bottom:12px}
.kd-card{background:#fff;border:2px solid #d6ecff;border-radius:22px;padding:14px;margin:12px 0;box-shadow:0 6px 18px #b7d9f326}
.kd-card h4{margin:0 0 10px;font-size:18px;color:#1b6ca8;display:flex;align-items:center;gap:8px}
.kd-next{background:linear-gradient(140deg,#2ec4b6,#1b9e94);border:0;color:#fff;text-align:center}
.kd-next h4{color:#fff;justify-content:center;font-size:17px;opacity:.95}
.kd-next .kd-big{font-size:29px;font-weight:700;margin:6px 0;line-height:1.5}
.kd-next .cd{font-size:17px;background:#ffffff2e;border-radius:14px;display:inline-block;padding:6px 14px;margin-top:4px}
.kd-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.kd-p{background:#f7fbff;border:2px solid #e2f0fb;border-radius:18px;padding:12px 10px;text-align:center}
.kd-p.next{background:#fff7e6;border-color:#ffd977}
.kd-p .e{font-size:26px}
.kd-p .n{font-size:15px;font-weight:700;color:#2b4a68;margin-top:2px}
.kd-p .t{font-size:16px;color:#1b6ca8;direction:ltr;font-family:Tahoma,sans-serif;margin-top:2px}
.kd-p.done{background:#eafaf3;border-color:#a7e6c9}
.kd-az{background:#f7fbff;border:2px solid #e2f0fb;border-radius:18px;padding:12px;margin:9px 0;cursor:pointer}
.kd-az .hd{display:flex;align-items:center;gap:10px}
.kd-az .hd .e{font-size:24px}
.kd-az .hd b{font-size:16.5px;color:#2b4a68;flex:1}
.kd-az .tx{display:none;margin-top:10px;font-size:22px;line-height:2;color:#134a73;text-align:center}
.kd-az.open .tx{display:block}
.kd-az .wh{display:none;margin-top:6px;font-size:13.5px;color:#6b8aa8;text-align:center;line-height:1.7}
.kd-az.open .wh{display:block}
.kd-say{display:none;margin-top:10px;width:100%;padding:12px;border:0;border-radius:14px;background:#ffd977;color:#7a4a00;font:inherit;font-size:16px;font-weight:700}
.kd-az.open .kd-say{display:block}
.kd-az.said{border-color:#a7e6c9;background:#f2fdf8}
.kd-sur{display:flex;align-items:center;gap:10px;background:#f7fbff;border:2px solid #e2f0fb;border-radius:16px;padding:12px;margin:8px 0;cursor:pointer}
.kd-sur .e{font-size:22px}
.kd-sur b{flex:1;font-size:16.5px;color:#2b4a68}
.kd-sur span.go{color:#1b6ca8;font-size:18px}
#kdread{display:none;margin-top:10px;background:#fffdf6;border:2px solid #ffe6a8;border-radius:18px;padding:14px}
#kdread p{font-size:24px;line-height:2.2;margin:0;color:#3b2f13}
.kd-tas{text-align:center}
.kd-tas .cnt{font-size:56px;font-weight:700;color:#1b6ca8;font-family:Tahoma,sans-serif}
.kd-tas button{width:170px;height:170px;border-radius:50%;border:8px solid #ffd977;background:linear-gradient(160deg,#fff2cc,#ffe08a);color:#7a4a00;font:inherit;font-size:24px;font-weight:700;margin:8px auto;display:block;box-shadow:0 8px 20px #ffd97766}
.kd-tas button:active{transform:scale(.97)}
.kd-foot{text-align:center;font-size:12px;color:#8ba6bf;margin-top:16px;line-height:1.8}
`;
function inject(){if($('#kdcss'))return;const s=document.createElement('style');s.id='kdcss';s.textContent=CSS;document.head.appendChild(s)}
const KZ=[
 {e:'🍽️',t:'قبل ما آكل',x:'بِسْمِ اللَّهِ',w:'بقول اسم الله قبل ما أبدأ الأكل.'},
 {e:'🥛',t:'بعد ما آكل',x:'الْحَمْدُ لِلَّهِ',w:'أشكر الله لأنه أطعمني وسقاني.'},
 {e:'🌞',t:'لما أصحى من النوم',x:'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',w:'أشكر الله إنه رجّعني للحياة بعد النوم.'},
 {e:'🌙',t:'قبل ما أنام',x:'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',w:'بنام على اسم الله، وبنصحى بقدرته.'},
 {e:'🏠',t:'لما أدخل البيت',x:'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى رَبِّنَا تَوَكَّلْنَا',w:'أدخل وأخرج باسم الله، وعلى الله أتوكل.'},
 {e:'🚪',t:'لما أخرج من البيت',x:'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',w:'الله معايا ويحفظني في طريقي.'},
 {e:'🕌',t:'لما أدخل المسجد',x:'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',w:'أطلب من الله يفتحلي أبواب رحمته.'},
 {e:'👨‍👩‍👦',t:'دعاء لبابا وماما',x:'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',w:'أدعي إن ربنا يرحم بابا وماما زي ما ربّوني.'},
 {e:'🌧️',t:'لما ينزل مطر',x:'اللَّهُمَّ صَيِّبًا نَافِعًا',w:'أطلب من الله مطر فيه خير.'},
 {e:'🤲',t:'لما أحتاج حاجة',x:'رَبِّ زِدْنِي عِلْمًا',w:'أطلب من الله العلم النافع.'}
];
const SURAHS=[1,112,113,114,108,103,105,106,110];
function kidState(){try{return JSON.parse(localStorage.getItem('az_kid')||'{}')}catch(e){return{}}}
function kidSave(o){try{localStorage.setItem('az_kid',JSON.stringify(o))}catch(e){}}
function todayKey(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function stars(){
  const s=kidState();
  if(s.day!==todayKey())return 0;
  return (s.azkar||[]).length+(s.salah||[]).length+Math.floor((s.tasbeeh||0)/10);
}
function mark(kind,id){
  const s=kidState();
  if(s.day!==todayKey()){s.day=todayKey();s.azkar=[];s.salah=[];s.tasbeeh=0}
  s.azkar=s.azkar||[];s.salah=s.salah||[];
  if(kind==='az'){if(!s.azkar.includes(id))s.azkar.push(id)}
  if(kind==='salah'){if(!s.salah.includes(id))s.salah.push(id)}
  if(kind==='tas')s.tasbeeh=(s.tasbeeh||0)+1;
  kidSave(s);
}
function nextPrayer(){
  try{
    const T=today(),now=new Date(),K=['fajr','dhuhr','asr','maghrib','isha'];
    for(const k of K)if(T[k]>now)return[k,T[k]];
    return['fajr',times(new Date(Date.now()+864e5),S.lat,S.lng).fajr];
  }catch(e){return null}
}
function cdText(ms){
  const m=Math.max(0,Math.round(ms/6e4)),h=Math.floor(m/60),r=m%60;
  if(h>0)return 'باقي '+toAr(h)+' ساعة'+(r?' و'+toAr(r)+' دقيقة':'');
  return 'باقي '+toAr(r)+' دقيقة';
}
const PE={fajr:'🌅',dhuhr:'☀️',asr:'🌤️',maghrib:'🌇',isha:'🌙'};
function render(){
  inject();
  let root=$('#kidroot');
  if(!root){root=document.createElement('div');root.id='kidroot';document.body.appendChild(root)}
  const s=kidState(),day=s.day===todayKey()?s:{azkar:[],salah:[],tasbeeh:0};
  const nx=nextPrayer();
  let h='<div class="kd-top"><div class="kd-logo"><span class="em">🧸</span><div><b>النجوى للأطفال</b><small>أذكار وسور ومواعيد الصلاة</small></div></div><div class="kd-stars">⭐ '+toAr(stars())+' نجمة</div></div>';
  h+='<button class="kd-exit" id="kdexit"><i></i><b>خروج (اضغط مطوّلًا)</b></button>';
  h+='<div class="kd-hello">أهلًا يا بطل 👋</div><div class="kd-sub">اقرأ ذكر، صلّي في وقتك، واجمع النجوم ⭐</div>';
  if(nx){
    h+='<div class="kd-card kd-next"><h4>الصلاة الجاية</h4><div class="kd-big">'+PE[nx[0]]+' '+PN[nx[0]]+' '+fmt(nx[1])+'</div><div class="cd" id="kdcd">'+cdText(nx[1]-new Date())+'</div></div>';
  }
  h+='<div class="kd-card"><h4>🕌 مواعيد الصلاة النهاردة</h4><div class="kd-grid">';
  const T=(function(){try{return today()}catch(e){return null}})();
  if(T)for(const k of['fajr','dhuhr','asr','maghrib','isha']){
    const done=day.salah&&day.salah.includes(k);
    h+='<div class="kd-p '+(nx&&nx[0]===k?'next':'')+' '+(done?'done':'')+'" data-salah="'+k+'"><div class="e">'+PE[k]+'</div><div class="n">'+PN[k]+(done?' ✅':'')+'</div><div class="t">'+fmt(T[k])+'</div></div>';
  }
  h+='</div><p class="kd-sub" style="margin:10px 0 0">اضغط على الصلاة بعد ما تصلّيها ⭐</p></div>';
  h+='<div class="kd-card"><h4>📿 أذكاري السهلة</h4>';
  h+=KZ.map((z,i)=>'<div class="kd-az '+((day.azkar||[]).includes(i)?'said':'')+'" data-az="'+i+'"><div class="hd"><span class="e">'+z.e+'</span><b>'+z.t+'</b><span>👆</span></div><div class="tx">'+z.x+'</div><div class="wh">'+z.w+'</div><button class="kd-say" data-say="'+i+'">قلتها ✓ (نجمة)</button></div>').join('');
  h+='</div>';
  h+='<div class="kd-card"><h4>📖 سور صغيرة</h4><div id="kdsur">';
  h+='<p class="kd-sub">اضغط على السورة عشان تقرأها</p></div><div id="kdread"></div></div>';
  h+='<div class="kd-card kd-tas"><h4 style="justify-content:center">🔢 عدّاد التسبيح</h4><div class="cnt" id="kdcnt">'+toAr(day.tasbeeh||0)+'</div><button id="kdtas">سُبْحَانَ اللَّهِ</button><p class="kd-sub" style="margin:6px 0 0">كل ١٠ تسبيحات = نجمة ⭐</p></div>';
  h+='<div class="kd-foot">وضع الأطفال: بدون إعلانات، بدون روابط خارجية، وبدون جمع أي بيانات.<br>مواقيت الصلاة محسوبة على الموبايل — اسأل بابا أو ماما للتأكد.</div>';
  root.innerHTML=h;
  fillSurahs();
}
function fillSurahs(){
  const box=$('#kdsur');
  if(!box)return;
  const go=()=>{
    const Q=window.QURAN;
    if(!Q){box.innerHTML='<p class="kd-sub">السور هتظهر أول ما النت يبقى متاح مرة واحدة.</p>';return}
    box.innerHTML=SURAHS.map(n=>'<div class="kd-sur" data-sur="'+n+'"><span class="e">📗</span><b>سورة '+Q[n-1].name+'</b><span class="go">›</span></div>').join('');
  };
  if(window.QURAN)return go();
  box.innerHTML='<p class="kd-sub">جارٍ تحميل السور…</p>';
  if(typeof loadQuran==='function')try{loadQuran()}catch(e){}
  let n=0;
  const iv=setInterval(()=>{
    n++;
    if(window.QURAN){clearInterval(iv);if($('#kdsur'))go();}
    else if(n>40){clearInterval(iv);box.innerHTML='<p class="kd-sub">السور محتاجة الإنترنت أول مرة، وبعدها بتشتغل بدون نت.</p>';}
  },300);
}
function openSurah(n){
  const Q=window.QURAN;
  if(!Q)return;
  const s=Q[n-1],box=$('#kdread');
  box.innerHTML='<h4 style="margin:0 0 8px;color:#1b6ca8">سورة '+s.name+'</h4><p>'+s.ayahs.join(' ')+'</p><button class="kd-say" style="display:block" id="kdclose">تم ✓</button>';
  box.style.display='block';
  box.scrollIntoView({behavior:'smooth',block:'nearest'});
  $('#kdclose').onclick=()=>{box.style.display='none';mark('az','s'+n);refreshStars()};
}
function refreshStars(){
  const el=document.querySelector('.kd-stars');
  if(el)el.textContent='⭐ '+toAr(stars())+' نجمة';
}
function open(on){
  inject();
  document.body.classList.toggle('kid-on',!!on);
  try{localStorage.setItem('az_kid_on',on?'1':'0')}catch(e){}
  if(on){render();const r=$('#kidroot');r.classList.add('on');bind()}
  else{const r=$('#kidroot');if(r)r.classList.remove('on')}
}
let bound=false;
function bind(){
  if(bound)return;
  bound=true;
  const root=$('#kidroot');
  root.addEventListener('click',e=>{
    const az=e.target.closest('[data-az]'),say=e.target.closest('[data-say]'),sur=e.target.closest('[data-sur]'),sl=e.target.closest('[data-salah]');
    if(say){e.stopPropagation();const i=+say.dataset.say;mark('az',i);say.closest('[data-az]').classList.add('said');refreshStars();say.textContent='قلتها ✓ ⭐';return}
    if(az){az.classList.toggle('open');return}
    if(sur){openSurah(+sur.dataset.sur);return}
    if(sl){const k=sl.dataset.salah;mark('salah',k);sl.classList.add('done');sl.querySelector('.n').textContent=PN[k]+' ✅';refreshStars();return}
    if(e.target.id==='kdtas'){mark('tas');const c=$('#kdcnt');const s=kidState();c.textContent=toAr(s.tasbeeh||0);if(navigator.vibrate)try{navigator.vibrate(12)}catch(_){}refreshStars();return}
  });
  // خروج بالضغط المطوّل (مفوّض حتى يظل شغّالًا بعد كل إعادة رسم)
  let t0=0,timer=null;
  const startHold=ex=>{
    t0=Date.now();
    clearInterval(timer);
    const bar=ex.querySelector('i');
    timer=setInterval(()=>{
      const p=Math.min(1,(Date.now()-t0)/1100);
      if(bar)bar.style.width=(p*100)+'%';
      if(p>=1){clearInterval(timer);timer=null;if(bar)bar.style.width='0';open(false)}
    },40);
  };
  const stopHold=()=>{if(timer){clearInterval(timer);timer=null}const b=document.querySelector('#kdexit i');if(b)b.style.width='0'};
  root.addEventListener('pointerdown',e=>{const ex=e.target.closest('#kdexit');if(ex)startHold(ex)});
  root.addEventListener('pointerup',stopHold);
  root.addEventListener('pointercancel',stopHold);
  root.addEventListener('pointerleave',stopHold);
  setInterval(()=>{const nx=nextPrayer(),c=$('#kdcd');if(nx&&c)c.textContent=cdText(nx[1]-new Date())},30000);
}
window.KIDS={open:open,render:render};
if(localStorage.getItem('az_kid_on')==='1'){
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>open(true));else open(true);
}
})();
