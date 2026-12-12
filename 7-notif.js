/* النجوى — مركز التنبيهات (المحرّك) */
(function(){
'use strict';
const LS='az_nc', LSF='az_nc_fired';
const DEF={
  v:1, v2:0, master:true, sound:true, vib:true, tone:0,
  cats:{
    prayer:{on:true,sound:true,vib:true,pre:10,per:{fajr:1,dhuhr:1,asr:1,maghrib:1,isha:1},adhan:false,muezzin:0},
    azkar:{on:true,sound:true,vib:true,morn:'06:30',eve:'18:00',after:true,custom:[]},
    quran:{on:true,sound:true,vib:true,time:'21:00',mode:'wird'},
    personal:{on:true,sound:true,vib:true,items:[]},
    occ:{on:true,sound:true,vib:true,time:'20:00',pre:1}
  }
};
const clone=o=>JSON.parse(JSON.stringify(o));
function deep(d,o){
  const r=clone(d);
  if(!o||typeof o!=='object')return r;
  for(const k in d){
    if(!(k in o)||o[k]===undefined)continue;
    if(d[k]&&typeof d[k]==='object'&&!Array.isArray(d[k]))r[k]=deep(d[k],o[k]);
    else r[k]=o[k];
  }
  return r;
}
let N;
try{N=deep(DEF,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){N=clone(DEF)}
if(!Array.isArray(N.cats.azkar.custom))N.cats.azkar.custom=[];
if(!Array.isArray(N.cats.personal.items))N.cats.personal.items=[];
// إعدادات التنبيه القديمة تُنقل مرة واحدة
if(!N.v2){
  try{
    const old=JSON.parse(localStorage.getItem('az_st')||'{}');
    if(old.pre!==undefined)N.cats.prayer.pre=+old.pre||0;
    if(old.rem){
      for(const k of['fajr','dhuhr','asr','maghrib','isha'])if(old.rem[k]!==undefined)N.cats.prayer.per[k]=old.rem[k]?1:0;
      if(old.rem.morn!==undefined)N.cats.azkar.morn=old.rem.morn?'06:30':N.cats.azkar.morn;
      if(old.rem.eve!==undefined)N.cats.azkar.eve=old.rem.eve?'18:00':N.cats.azkar.eve;
    }
    if(old.sound!==undefined)N.sound=!!old.sound;
    const c=JSON.parse(localStorage.getItem('az_cust')||'[]');
    if(Array.isArray(c))c.forEach(x=>N.cats.azkar.custom.push({id:uid(),t:x.t,tm:x.tm||'20:00',on:1}));
  }catch(e){}
  N.v2=1;
}
function uid(){return 'r'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function saveN(){
  try{localStorage.setItem(LS,JSON.stringify(N))}catch(e){}
  // مزامنة أذكارك الخاصة مع صفحة الأذكار القديمة
  try{
    const c=N.cats.azkar.custom.map(x=>({t:x.t,tm:x.tm||'20:00'}));
    localStorage.setItem('az_cust',JSON.stringify(c));
  }catch(e){}
}
const on=()=>N.master&&typeof S!=='undefined'?N.master:true;

/* ---------- أدوات وقت ---------- */
function dkey(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function hm(s,def){
  const p=String(s||def||'20:00').split(':');
  const h=Math.max(0,Math.min(23,+p[0]||0)), m=Math.max(0,Math.min(59,+p[1]||0));
  return [h,m];
}
function atHM(day,s,def){const[h,m]=hm(s,def);const d=new Date(day);d.setHours(h,m,0,0);return d}
function nowHM(){const d=new Date();return [d.getHours(),d.getMinutes()]}
function h12(d){try{return d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit',hour12:true})}catch(e){return ''}}

/* ---------- المناسبات الإسلامية ---------- */
const OCC=[
  [1,1,'رأس السنة الهجرية','🌙'],[1,9,'يوم تاسوعاء','🤍'],[1,10,'يوم عاشوراء','🤍'],
  [3,12,'المولد النبوي الشريف','🌿'],[7,27,'الإسراء والمعراج','✨'],[8,15,'ليلة النصف من شعبان','🌙'],
  [9,1,'غرة شهر رمضان','🌙'],[9,27,'ليلة القدر (المرجّحة)','✨'],[10,1,'عيد الفطر المبارك','🎉'],
  [12,1,'بداية عشر ذي الحجة','🕋'],[12,9,'يوم عرفة','🕋'],[12,10,'عيد الأضحى المبارك','🎉']
];
function hij(d){
  try{
    const p=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'}).formatToParts(d);
    const g=t=>+p.find(x=>x.type===t).value;
    return {d:g('day'),m:g('month'),y:g('year')};
  }catch(e){return null}
}
let OCCACHE=null;
function upcoming(){
  if(OCCACHE&&Date.now()-OCCACHE.t<6*36e5)return OCCACHE.v;
  const out=[],start=new Date();start.setHours(0,0,0,0);
  for(let i=0;i<=400;i++){
    const d=new Date(start.getTime()+i*864e5), h=hij(d);
    if(!h)continue;
    for(const[mm,dd,n,e]of OCC)if(h.m===mm&&h.d===dd)out.push({n,e,d,i});
  }
  OCCACHE={t:Date.now(),v:out};
  return out;
}
function nextOcc(n){return upcoming().filter(o=>o.i>0).slice(0,n||3)}

/* ---------- بناء قائمة التنبيهات ---------- */
/* حديث ثابت في فضل كل صلاة — اللفظ من الصحيحين كما هو، والمصدر مكتوب */
const HAD={
  fajr:'قال رسول الله ﷺ: «مَنْ صَلَّى الصُّبْحَ فَهُوَ فِي ذِمَّةِ اللَّهِ» — رواه مسلم (657)',
  dhuhr:'قال رسول الله ﷺ: «إِذَا اشْتَدَّ الْحَرُّ فَأَبْرِدُوا بِالصَّلَاةِ، فَإِنَّ شِدَّةَ الْحَرِّ مِنْ فَيْحِ جَهَنَّمَ» — رواه البخاري (536)',
  asr:'قال رسول الله ﷺ: «مَنْ تَرَكَ صَلَاةَ الْعَصْرِ حَبِطَ عَمَلُهُ» — رواه البخاري (594)',
  maghrib:'قال رسول الله ﷺ: «إِذَا صَلَّيْتُمُ الْمَغْرِبَ فَإِنَّهُ وَقْتٌ إِلَى أَنْ يَسْقُطَ الشَّفَقُ» — رواه مسلم (612)',
  isha:'قال رسول الله ﷺ: «مَنْ صَلَّى الْعِشَاءَ فِي جَمَاعَةٍ فَكَأَنَّمَا قَامَ نِصْفَ اللَّيْلِ» — رواه مسلم (656)'
};
function prayerKeys(){return ['fajr','dhuhr','asr','maghrib','isha']}
function alertsFor(off){
  const day=new Date();day.setDate(day.getDate()+off);
  let T;try{T=times(day,S.lat,S.lng)}catch(e){return []}
  const dk=dkey(day), c=N.cats, out=[];
  if(c.prayer.on){
    for(const k of prayerKeys()){
      if(!c.prayer.per[k])continue;
      const pre=+c.prayer.pre||0;
      if(pre>0)out.push({key:'prayer:'+k+':pre:'+dk,cat:'prayer',at:new Date(T[k].getTime()-pre*6e4),title:'باقي '+toAr(pre)+' دقيقة على '+PN[k],body:'استعد للصلاة 🤍'});
      out.push({key:'prayer:'+k+':'+dk,cat:'prayer',at:T[k],title:'حان وقت صلاة '+PN[k],body:'قم إلى الصلاة، ولا تنسَ أذكار ما بعد الصلاة'+(HAD[k]?'\n'+HAD[k]:''),adhan:true,hadith:HAD[k]||''});
    }
  }
  if(c.azkar.on){
    out.push({key:'azkar:morn:'+dk,cat:'azkar',at:atHM(day,c.azkar.morn,'06:30'),title:'أذكار الصباح 🌅',body:'ابدأ يومك بأذكار الصباح'});
    out.push({key:'azkar:eve:'+dk,cat:'azkar',at:atHM(day,c.azkar.eve,'18:00'),title:'أذكار المساء 🌇',body:'وقت أذكار المساء'});
    if(c.azkar.after)for(const k of prayerKeys())out.push({key:'azkar:after:'+k+':'+dk,cat:'azkar',at:new Date(T[k].getTime()+8*6e4),title:'أذكار بعد الصلاة 🕌',body:'سبحان الله ٣٣ • الحمد لله ٣٣ • الله أكبر ٣٤'});
    c.azkar.custom.forEach((x,i)=>{
      if(x.on===0)return;
      out.push({key:'azkar:cust:'+(x.id||i)+':'+dk,cat:'azkar',at:atHM(day,x.tm,'20:00'),title:'ذكرك الخاص ❤️',body:x.t});
    });
  }
  if(c.quran.on){
    const body=c.quran.mode==='ayah'?'اقرأ آية اليوم وتدبّرها 📖':c.quran.mode==='surah'?'راجع سورة من محفوظاتك 🎓':'اقرأ وردك اليومي من القرآن 📖';
    out.push({key:'quran:'+dk,cat:'quran',at:atHM(day,c.quran.time,'21:00'),title:'وقتك مع القرآن',body});
  }
  if(c.personal.on){
    const wd=day.getDay(), dkIso=dkey(day);
    c.personal.items.forEach((x,i)=>{
      if(x.on===0)return;
      if(x.once){if(x.once!==dkIso)return}
      else if(Array.isArray(x.days)&&x.days.length&&!x.days.includes(wd))return;
      out.push({key:'personal:'+(x.id||i)+':'+dk,cat:'personal',at:atHM(day,x.time,'20:00'),title:'تذكيرك ⏰',body:x.t});
    });
  }
  if(c.occ.on){
    const pre=+c.occ.pre||0;
    for(const o of upcoming()){
      if(o.i>pre+1)break;
      if(o.i===0)out.push({key:'occ:day:'+dkey(o.d),cat:'occ',at:atHM(day,c.occ.time,'20:00'),title:'اليوم: '+o.n+' '+o.e,body:'لا تنسَ الدعاء والعمل الصالح'});
      else if(o.i===pre)out.push({key:'occ:pre:'+dkey(o.d),cat:'occ',at:atHM(day,c.occ.time,'20:00'),title:'بعد '+toAr(o.i)+' يوم: '+o.n+' '+o.e,body:'استعد لها من الآن'});
    }
  }
  return out.filter(a=>a.at&&!isNaN(a.at));
}
function alerts(off){
  const out=[];
  for(const o of(off===undefined?[0,1,2]:[off]))out.push(...alertsFor(o));
  out.sort((a,b)=>a.at-b.at);
  return out;
}
function nextUp(n){
  const now=Date.now();
  return alerts().filter(a=>a.at.getTime()>now).slice(0,n||3);
}

/* ---------- ما تم تنبيهه ---------- */
let FIRED={};
try{FIRED=JSON.parse(localStorage.getItem(LSF)||'{}')}catch(e){FIRED={}}
function saveFired(){
  const cut=Date.now()-7*864e5;
  for(const k in FIRED)if(typeof FIRED[k]==='number'&&FIRED[k]<cut)delete FIRED[k];
  try{localStorage.setItem(LSF,JSON.stringify(FIRED))}catch(e){}
}
const wasFired=k=>!!FIRED[k];
function markFired(k){FIRED[k]=Date.now();saveFired()}

/* ---------- الصوت والاهتزاز ---------- */
const TONES=[
  {n:'نغمة هادئة',f:[523.25,659.25],dur:.5},
  {n:'جرس',f:[880,1046.5,880],dur:.35},
  {n:'تنبيه قصير',f:[660],dur:.18},
  {n:'صوت وتر',f:[392,523.25,659.25],dur:.45}
];
let AC=null;
function beep(tone){
  const t=TONES[tone]||TONES[0];
  try{
    AC=AC||new (window.AudioContext||window.webkitAudioContext)();
    if(AC.state==='suspended')AC.resume();
    t.f.forEach((f,i)=>{
      const o=AC.createOscillator(),g=AC.createGain(),at=AC.currentTime+i*(t.dur*0.9);
      o.type='sine';o.frequency.value=f;o.connect(g);g.connect(AC.destination);
      g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(.22,at+.04);
      g.gain.exponentialRampToValueAtTime(.0001,at+t.dur);
      o.start(at);o.stop(at+t.dur+.05);
    });
  }catch(e){}
}
function buzz(cat){
  if(!(N.master&&N.vib))return;
  if(N.cats[cat]&&N.cats[cat].vib===false)return;
  if(navigator.vibrate)try{navigator.vibrate([280,120,280])}catch(e){}
}

/* ---------- الإشعارات ---------- */
async function notify(title,body,tag,cat){
  if(!('Notification'in window)||Notification.permission!=='granted')return false;
  const opt={body:body||'',icon:'icon-192.png',badge:'icon-192.png',tag:tag||title,renotify:true,dir:'rtl',lang:'ar',data:{cat:cat||''},vibrate:[280,120,280]};
  try{const reg=await navigator.serviceWorker.ready;await reg.showNotification(title,opt);return true}
  catch(e){try{new Notification(title,opt);return true}catch(_){return false}}
}
function banner(title,body){
  const b=document.getElementById('ban');
  if(!b)return;
  b.innerHTML='<b>'+title+'</b><br>'+(body||'')+'<br><button onclick="this.parentNode.style.display=\'none\'">حسنًا</button>';
  b.style.display='block';
  clearTimeout(banner._t);
  banner._t=setTimeout(()=>{b.style.display='none'},20000);
}

/* ---------- إطلاق التنبيه ---------- */
function fire(a,quiet){
  if(!N.master)return;
  const c=N.cats[a.cat]||{};
  if(c.on===false)return;
  markFired(a.key);
  if(!quiet){
    banner(a.title,a.body);
    if(N.sound&&c.sound!==false)beep(N.tone);
    buzz(a.cat);
    notify(a.title,a.body,a.key,a.cat);
    if(a.adhan&&N.cats.prayer.adhan&&typeof playAdhan==='function'){
      if(localStorage.getItem('az_adhanon')==='1'||N.cats.prayer.adhan)try{playAdhan(+N.cats.prayer.muezzin||0)}catch(e){}
    }
  }
  document.dispatchEvent(new CustomEvent('nc-fired',{detail:a}));
}
let lastTick=0;
function tickNC(){
  if(!N.master)return;
  const now=Date.now();
  for(const a of alerts(0).concat(alertsFor(1))){
    const t=a.at.getTime();
    if(now>=t&&now-t<15*6e4&&!wasFired(a.key))fire(a);
  }
  lastTick=now;
}
/* تنبيهات فاتت والتطبيق مقفول */
function missed(hours){
  const now=Date.now(),win=(hours||8)*36e5,out=[];
  for(const a of alerts(0)){
    const t=a.at.getTime();
    if(now-t>win||now<t)continue;
    if(wasFired(a.key))continue;
    out.push(a);
  }
  return out;
}
function seen(){try{return +localStorage.getItem('az_nc_seen')||0}catch(e){return 0}}
function markSeen(){try{localStorage.setItem('az_nc_seen',Date.now())}catch(e){}}
function catchUp(){
  const ls=seen();
  markSeen();
  if(!ls||Date.now()-ls<20*6e4)return;
  const m=missed(8);
  if(!m.length)return;
  for(const a of m)markFired(a.key);
  try{localStorage.setItem('az_nc_missed',JSON.stringify(m.slice(-6).map(a=>({t:a.title,b:a.body,at:a.at.getTime()}))))}catch(e){}
  banner('فاتتك تنبيهات والتطبيق مقفول','آخر تنبيه: '+m[m.length-1].title+' — اضغط «التنبيهات» لرؤية القائمة.');
}

/* ---------- تجربة ---------- */
function test(cat){
  const c=N.cats[cat]||{};
  const titles={prayer:'تجربة: تنبيه صلاة',azkar:'تجربة: تنبيه أذكار',quran:'تجربة: تذكير قرآن',personal:'تجربة: تذكير شخصي',occ:'تجربة: تنبيه مناسبة'};
  const a={key:'test:'+cat+':'+Date.now(),cat:cat,at:new Date(),title:titles[cat]||'تجربة تنبيه',body:'هكذا سيظهر التنبيه في تطبيق النجوى'};
  banner(a.title,a.body);
  if(N.sound&&c.sound!==false)beep(N.tone);
  buzz(cat);
  notify(a.title,a.body,a.key,cat);
}

window.NC={
  seen:seen,markSeen:markSeen,
  get N(){return N},
  DEF:DEF,save:saveN,uid:uid,
  HAD:HAD,
  alerts:alerts,alertsFor:alertsFor,nextUp:nextUp,upcoming:upcoming,nextOcc:nextOcc,
  fire:fire,test:test,tick:tickNC,missed:missed,catchUp:catchUp,
  beep:beep,notify:notify,banner:banner,markFired:markFired,wasFired:wasFired,
  TONES:TONES,h12:h12,atHM:atHM,hm:hm,
  set(path,val){
    const p=path.split('.');let o=N;
    for(let i=0;i<p.length-1;i++)o=o[p[i]];
    o[p[p.length-1]]=val;saveN();
    if(path==='master'&&typeof S!=='undefined'){S.on=!!val;try{save()}catch(e){}}
  },
  setMaster(v){
    N.master=!!v;saveN();
    if(typeof S!=='undefined'){S.on=!!v;try{save()}catch(e){}}
  }
};
// أوقف مسار التنبيه القديم حتى لا يتكرر التنبيه مرتين
window.reminders=function(){return []};
// مزامنة المفتاح العام مع حالة التطبيق القديمة
if(typeof S!=='undefined'&&S.on===false&&N.master){/* احترم إيقاف المستخدم القديم */}
setInterval(tickNC,20000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)markSeen();else tickNC()});
window.addEventListener('pagehide',markSeen);
setInterval(markSeen,120000);
window.addEventListener('load',()=>setTimeout(catchUp,2500));
tickNC();
})();
