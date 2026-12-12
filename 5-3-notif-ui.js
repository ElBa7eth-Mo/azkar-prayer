/* النجوى — مركز التنبيهات (الواجهة) */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const CSS=`
#ncroot{display:block}
.nchero{background:linear-gradient(160deg,var(--heroa),var(--herob));border:1px solid var(--herobd);border-radius:22px;padding:18px;margin-bottom:12px}
.nchero .nt{font-size:21px;font-weight:700;color:var(--accent2);margin-bottom:2px}
.nchero .ns{font-size:13px;opacity:.7}
.ncbig{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:14px;background:var(--card);border:1px solid var(--border);border-radius:16px;padding:12px 14px;font-size:17px}
.ncbig b{font-size:17px}
.ncperm{margin-top:10px;font-size:13px;opacity:.85;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.ncperm .chip{background:var(--border);border-radius:20px;padding:5px 12px;font-size:12px}
.ncperm .chip.ok{background:var(--ok);color:#04120c}
.ncperm .chip.no{background:#c0392b;color:#fff}
.ncnext{margin-top:12px;border-top:1px solid var(--herobd);padding-top:10px}
.ncnext .nn{display:flex;justify-content:space-between;font-size:14px;padding:4px 0;opacity:.92}
.ncnext .nn b{color:var(--accent);direction:ltr;font-family:Tahoma,sans-serif}
.ncwarn.ok{border-inline-start-color:#2ecc71}
.ncwarn{background:var(--card);border:1px solid var(--border);border-inline-start:4px solid var(--accent);border-radius:14px;padding:12px 14px;font-size:13.5px;line-height:1.8;margin:12px 0}
.ncc{background:var(--card);border:1px solid var(--border);border-radius:18px;margin:10px 0;overflow:hidden}
.ncc[open]{border-color:var(--herobd);box-shadow:0 6px 24px #0002}
.ncc>summary{list-style:none;display:flex;align-items:center;gap:12px;padding:14px;cursor:pointer}
.ncc>summary::-webkit-details-marker{display:none}
.ncemo{width:44px;height:44px;border-radius:14px;background:var(--bg);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0}
.ncinfo{flex:1;min-width:0}
.ncinfo b{display:block;font-size:17px;color:var(--accent2)}
.ncinfo small{display:block;font-size:12.5px;opacity:.7;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ncinfo small.off{color:#e07a5f;opacity:.95}
.ncchev{font-size:20px;opacity:.5;transition:transform .2s}
.ncc[open] .ncchev{transform:rotate(90deg)}
.ncsw{flex-shrink:0}
.ncb{padding:0 14px 14px;border-top:1px solid var(--border);margin-top:0}
.nrow{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 0;border-bottom:1px solid var(--border);font-size:15.5px}
.nrow:last-child{border-bottom:0}
.nrow .lab{flex:1;min-width:0}
.nrow .lab small{display:block;font-size:12px;opacity:.6;margin-top:2px}
.nrow input[type=time],.nrow input[type=date],.nrow select{background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:10px;padding:7px 9px;font:inherit;font-size:15px}
.nrow input[type=time]{direction:ltr;font-family:Tahoma,sans-serif}
.nsub{font-size:13px;color:var(--accent);margin:12px 0 2px;font-weight:700}
.chips{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0 4px}
.chips button{background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:20px;padding:7px 13px;font:inherit;font-size:13.5px}
.chips button.on{background:var(--accent);color:var(--bg);border-color:var(--accent);font-weight:700}
.days{display:flex;gap:5px;flex-wrap:wrap}
.days button{width:38px;height:34px;border-radius:10px;background:var(--bg);border:1px solid var(--border);color:var(--text);font:inherit;font-size:12px;padding:0}
.days button.on{background:var(--accent);color:var(--bg);border-color:var(--accent);font-weight:700}
.ncbtn{width:100%;padding:12px;border:0;border-radius:14px;background:var(--accent);color:var(--bg);font:inherit;font-size:16px;font-weight:700;margin-top:10px}
.ncbtn.alt{background:var(--border);color:var(--text)}
.ncitem{background:var(--bg);border:1px solid var(--border);border-radius:14px;padding:11px 12px;margin:8px 0}
.ncitem .it{display:flex;align-items:flex-start;gap:8px}
.ncitem .txt{flex:1;font-size:15px;line-height:1.6}
.ncitem .meta{font-size:12px;opacity:.65;margin-top:5px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.ncitem .meta .tm{color:var(--accent);font-family:Tahoma,sans-serif;direction:ltr}
.ncitem .meta .del{background:none;border:0;color:#e07a5f;font:inherit;font-size:13px;cursor:pointer;padding:0}
.ncitem.off{opacity:.5}
.nce{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border);font-size:14.5px}
.nce:last-child{border-bottom:0}
.nce .dt{font-size:12px;opacity:.65}
.nctip{font-size:12.5px;opacity:.7;line-height:1.7;margin:10px 0 0}
.ncempty{font-size:13.5px;opacity:.6;text-align:center;padding:10px}
.sw{position:relative;width:48px;height:28px;flex-shrink:0}
.sw input{opacity:0;width:100%;height:100%;margin:0;position:absolute;z-index:2}
.sw i{position:absolute;inset:0;background:var(--border);border-radius:20px;transition:.2s}
.sw i:before{content:'';position:absolute;width:22px;height:22px;border-radius:50%;background:#fff;top:3px;left:3px;transition:.2s}
.sw input:checked+i{background:var(--accent)}
.sw input:checked+i:before{left:23px}
body.kid-on nav,body.kid-on .wrap{display:none!important}
`;
function injectCSS(){
  if($('#nccss'))return;
  const s=document.createElement('style');s.id='nccss';s.textContent=CSS;document.head.appendChild(s);
}
const N=()=>window.NC.N;
const C=k=>N().cats[k];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const DAYS=['أحد','اثن','ثلا','أرب','خمي','جمع','سبت'];
const DAYF=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function sw(path,checked,act,val){
  return '<span class="sw"><input type="checkbox" '+(checked?'checked':'')+' data-path="'+path+'" data-act="'+(act||'toggle')+'"'+(val!==undefined?' data-val="'+val+'"':'')+' onclick="event.stopPropagation()" onchange="NCUI.onSw(this)"><i></i></span>';
}
function openSet(){
  const s=new Set();
  document.querySelectorAll('#ncroot details[open]').forEach(d=>s.add(d.dataset.cat));
  return s;
}
function daysLabel(it){
  if(it.once)return 'مرة واحدة · '+it.once;
  if(!Array.isArray(it.days)||it.days.length===0||it.days.length===7)return 'كل يوم';
  return it.days.slice().sort().map(d=>DAYF[d]).join('، ');
}
/* داخل تطبيق أندرويد: التنبيهات من نظام الموبايل نفسه */
function NAT(){try{return !!(window.NajwaNative&&window.NajwaNative.setAlerts)}catch(e){return false}}
function NATmode(){try{return String(window.NajwaNative.mode()||'exact')}catch(e){return 'exact'}}
function NATperm(){try{return String(window.NajwaNative.notifState()||'granted')}catch(e){return 'granted'}}
function permHTML(){
  if(NAT()){
    if(NATperm()==='denied')return '<button class="shbtn" data-act="perm">اسمح بإشعارات أندرويد</button>';
    if(NATmode()==='inexact')return '<button class="shbtn" data-act="exact">حسّن دقة المواعيد</button>';
    return '';
  }
  if(!('Notification'in window))return '<span class="chip no">المتصفح لا يدعم إشعارات النظام</span>';
  const p=Notification.permission;
  if(p==='granted')return '<span class="chip ok">إشعارات النظام: مفعّلة ✅</span>';
  if(p==='denied')return '<span class="chip no">إشعارات النظام: مرفوضة من إعدادات المتصفح</span><button class="shbtn" data-act="perm">كيف أسمح بها؟</button>';
  return '<button class="shbtn" data-act="perm">السماح بإشعارات النظام</button>';
}
function nextHTML(){
  const nx=NC.nextUp(3);
  if(!nx.length)return '<div class="nn"><span>لا تنبيهات قادمة</span><span></span></div>';
  return nx.map(a=>'<div class="nn"><span>'+esc(a.title)+'</span><b>'+NC.h12(a.at)+'</b></div>').join('');
}
function catCard(id,emo,title,sub,onOff,body,open){
  return '<details class="ncc" data-cat="'+id+'"'+(open?' open':'')+'>'+
    '<summary><span class="ncemo">'+emo+'</span><span class="ncinfo"><b>'+title+'</b><small class="'+(onOff?'':'off')+'">'+sub+'</small></span>'+sw('cats.'+id+'.on',C(id).on,'cat',id)+'<span class="ncchev">›</span></summary>'+
    '<div class="ncb">'+body+'</div></details>';
}
function prayerSub(){
  const c=C('prayer');
  if(!c.on)return 'مقفلة — لن يصلك أي تنبيه صلاة';
  const n=['fajr','dhuhr','asr','maghrib','isha'].filter(k=>c.per[k]).length;
  return 'مفعّلة · '+(+c.pre?('قبل الأذان '+toAr(c.pre)+' د'):'بدون تنبيه مسبق')+' · '+toAr(n)+' صلوات مفعّلة'+(c.adhan?' · أذان صوتي':'');
}
function prayerBody(){
  const c=C('prayer');
  let h='<div class="nsub">الصلوات المفعّلة</div><div class="chips">'+
    ['fajr','dhuhr','asr','maghrib','isha'].map(k=>'<button class="'+(c.per[k]?'on':'')+'" data-act="per" data-val="'+k+'">'+PN[k]+'</button>').join('')+'</div>';
  h+='<div class="nsub">التنبيه قبل الأذان</div><div class="chips">'+
    [0,5,10,15,20].map(v=>'<button class="'+(+c.pre===v?'on':'')+'" data-act="pre" data-val="'+v+'">'+(v?toAr(v)+' دقيقة':'بدون')+'</button>').join('')+'</div>';
  h+='<div class="nrow"><span class="lab">الأذان الصوتي مع التنبيه<small>يُشغّل تسجيل الأذان لحظة دخول الوقت</small></span>'+sw('cats.prayer.adhan',c.adhan,'plain')+'</div>';
  h+='<div class="nrow"><span class="lab">المؤذن</span><select data-act="muezzin">'+
    (typeof ATHANS!=='undefined'?ATHANS:[]).map((a,i)=>'<option value="'+i+'" '+(+c.muezzin===i?'selected':'')+'>'+esc(a.n)+'</option>').join('')+'</select></div>';
  h+='<div class="nrow"><span class="lab">صوت التنبيه<small>نغمة قصيرة قبل الإشعار</small></span>'+sw('cats.prayer.sound',c.sound!==false,'plain')+'</div>';
  h+='<div class="nrow"><span class="lab">الاهتزاز</span>'+sw('cats.prayer.vib',c.vib!==false,'plain')+'</div>';
  h+='<button class="ncbtn alt" data-act="test" data-val="prayer">🔔 جرّب تنبيه صلاة الآن</button>';
  return h;
}
function azkarSub(){
  const c=C('azkar');
  if(!c.on)return 'مقفلة — لن يصلك أي تنبيه أذكار';
  return 'الصباح '+c.morn+' · المساء '+c.eve+(c.after?' · بعد كل صلاة':'')+(c.custom.length?' · '+toAr(c.custom.length)+' ذكر خاص':'');
}
function azkarBody(){
  const c=C('azkar');
  let h='<div class="nrow"><span class="lab">وقت أذكار الصباح</span><input type="time" value="'+esc(c.morn)+'" data-act="time" data-path="cats.azkar.morn"></div>';
  h+='<div class="nrow"><span class="lab">وقت أذكار المساء</span><input type="time" value="'+esc(c.eve)+'" data-act="time" data-path="cats.azkar.eve"></div>';
  h+='<div class="nrow"><span class="lab">تذكير بأذكار بعد كل صلاة<small>بعد ٨ دقائق من الأذان</small></span>'+sw('cats.azkar.after',c.after,'plain')+'</div>';
  h+='<div class="nrow"><span class="lab">صوت التنبيه</span>'+sw('cats.azkar.sound',c.sound!==false,'plain')+'</div>';
  h+='<div class="nrow"><span class="lab">الاهتزاز</span>'+sw('cats.azkar.vib',c.vib!==false,'plain')+'</div>';
  h+='<div class="nsub">أذكارك الخاصة ('+toAr(c.custom.length)+')</div>';
  h+=c.custom.length?c.custom.map((x,i)=>'<div class="ncitem '+(x.on===0?'off':'')+'"><div class="it"><div class="txt">'+esc(x.t)+'</div>'+sw('cats.azkar.custom.'+i+'.on',x.on!==0,'plain')+'</div><div class="meta"><span class="tm">⏰ '+esc(x.tm)+'</span><button class="del" data-act="delaz" data-val="'+i+'">حذف</button></div></div>').join(''):'<div class="ncempty">لا أذكار خاصة بعد</div>';
  h+='<div class="nrow"><input type="text" placeholder="نص الذكر" data-role="aztext" style="flex:1;background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:10px;padding:8px;font:inherit"></div>';
  h+='<div class="nrow"><span class="lab">وقت التنبيه</span><input type="time" value="20:00" data-role="aztime"></div>';
  h+='<button class="ncbtn" data-act="addaz">➕ أضف ذكرًا خاصًا</button>';
  h+='<button class="ncbtn alt" data-act="test" data-val="azkar">🔔 جرّب تنبيه أذكار</button>';
  return h;
}
function quranSub(){
  const c=C('quran');
  if(!c.on)return 'مقفلة — لن يصلك تذكير قرآن';
  const m={wird:'ورد يومي',ayah:'آية اليوم',surah:'مراجعة سورة'}[c.mode]||'ورد يومي';
  return 'مفعّل · '+m+' · الساعة '+c.time;
}
function quranBody(){
  const c=C('quran');
  const rd=(function(){try{return (JSON.parse(localStorage.getItem('az_qread')||'[]')).length}catch(e){return 0}})();
  let h='<div class="nrow"><span class="lab">وقت التذكير اليومي</span><input type="time" value="'+esc(c.time)+'" data-act="time" data-path="cats.quran.time"></div>';
  h+='<div class="nrow"><span class="lab">نوع التذكير</span><select data-act="qmode">'+
    [['wird','ورد القراءة اليومي'],['ayah','آية اليوم وتدبّرها'],['surah','مراجعة سورة تحفظها']].map(o=>'<option value="'+o[0]+'" '+(c.mode===o[0]?'selected':'')+'>'+o[1]+'</option>').join('')+'</select></div>';
  h+='<div class="nrow"><span class="lab">صوت التنبيه</span>'+sw('cats.quran.sound',c.sound!==false,'plain')+'</div>';
  h+='<div class="nrow"><span class="lab">الاهتزاز</span>'+sw('cats.quran.vib',c.vib!==false,'plain')+'</div>';
  h+='<div class="nrow"><span class="lab">تقدّمك في الختمة<small>يظهر في التنبيه</small></span><b>'+toAr(rd)+' من ١١٤ سورة</b></div>';
  h+='<button class="ncbtn alt" data-act="test" data-val="quran">🔔 جرّب تذكير القرآن</button>';
  return h;
}
function personalSub(){
  const c=C('personal');
  if(!c.on)return 'مقفلة — لن يصلك أي تذكير شخصي';
  return c.items.length?toAr(c.items.length)+' تذكير مضاف':'لا تذكيرات بعد — أضف أول تذكير';
}
function personalBody(){
  const c=C('personal');
  let h=c.items.length?c.items.map((x,i)=>'<div class="ncitem '+(x.on===0?'off':'')+'"><div class="it"><div class="txt">'+esc(x.t)+'</div>'+sw('cats.personal.items.'+i+'.on',x.on!==0,'plain')+'</div><div class="meta"><span class="tm">⏰ '+esc(x.time)+'</span><span>'+esc(daysLabel(x))+'</span><button class="del" data-act="delper" data-val="'+i+'">حذف</button></div></div>').join(''):'<div class="ncempty">لا تذكيرات شخصية بعد</div>';
  h+='<div class="nsub">تذكير جديد</div>';
  h+='<div class="nrow"><input type="text" placeholder="مثال: مراجعة درس الفيزياء" data-role="ptext" style="flex:1;background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:10px;padding:8px;font:inherit"></div>';
  h+='<div class="nrow"><span class="lab">الوقت</span><input type="time" value="17:00" data-role="ptime"></div>';
  h+='<div class="nrow" style="display:block"><span class="lab">أيام التكرار</span><div class="days" data-role="pdays">'+DAYS.map((d,i)=>'<button class="on" data-day="'+i+'">'+d+'</button>').join('')+'</div></div>';
  h+='<div class="nrow"><span class="lab">مرة واحدة فقط<small>اختر تاريخًا بدل التكرار</small></span><input type="date" data-role="pdate"></div>';
  h+='<button class="ncbtn" data-act="addper">➕ أضف التذكير</button>';
  h+='<button class="ncbtn alt" data-act="test" data-val="personal">🔔 جرّب التذكير الشخصي</button>';
  return h;
}
function occSub(){
  const c=C('occ');
  if(!c.on)return 'مقفلة — لن يصلك تنبيه مناسبات';
  const nx=NC.nextOcc(1)[0];
  return 'مفعّلة · الساعة '+c.time+(+c.pre>0?' · قبلها بـ '+toAr(c.pre)+' يوم':'')+(nx?' · أقربها: '+nx.n:'');
}
function occBody(){
  const c=C('occ');
  let h='<div class="nrow"><span class="lab">وقت التنبيه</span><input type="time" value="'+esc(c.time)+'" data-act="time" data-path="cats.occ.time"></div>';
  h+='<div class="nsub">التنبيه قبل المناسبة</div><div class="chips">'+[0,1,2,3].map(v=>'<button class="'+(+c.pre===v?'on':'')+'" data-act="opre" data-val="'+v+'">'+(v?'قبلها بـ '+toAr(v)+' يوم':'يوم المناسبة فقط')+'</button>').join('')+'</div>';
  h+='<div class="nrow"><span class="lab">صوت التنبيه</span>'+sw('cats.occ.sound',c.sound!==false,'plain')+'</div>';
  h+='<div class="nrow"><span class="lab">الاهتزاز</span>'+sw('cats.occ.vib',c.vib!==false,'plain')+'</div>';
  h+='<div class="nsub">أقرب المناسبات</div>';
  h+=NC.nextOcc(4).map(o=>'<div class="nce"><span>'+o.e+' '+esc(o.n)+'</span><span class="dt">'+o.d.toLocaleDateString('ar-EG',{day:'numeric',month:'long'})+' · بعد '+toAr(o.i)+' يومًا</span></div>').join('')||'<div class="ncempty">لا مناسبات قريبة</div>';
  h+='<button class="ncbtn alt" data-act="test" data-val="occ">🔔 جرّب تنبيه مناسبة</button>';
  return h;
}
function render(){
  injectCSS();
  const root=$('#ncroot');
  if(!root)return;
  const op=openSet();
  const n=N();
  let h='<div class="nchero"><div class="nt">🔔 مركز التنبيهات</div><div class="ns">كل تنبيهاتك في مكان واحد: وقتها، صوتها، وإيقافها متى تشاء</div>';
  h+='<div class="ncbig"><b>كل التنبيهات</b>'+sw('master',n.master,'master')+'</div>';
  const ph=permHTML();
  if(ph)h+='<div class="ncperm">'+ph+'</div>';
  h+='<div class="ncnext"><div class="nsub" style="margin-top:0">القادم</div>'+nextHTML()+'</div>';
  h+='<div style="margin-top:12px"><button class="ncbtn" data-act="test" data-val="prayer">🔔 جرّب تنبيه الصلاة (أذان)</button></div></div>';
  if(!NAT()&&(!('Notification'in window)||Notification.permission!=='granted')){
    h+='<div class="ncwarn">⚡ التنبيهات بتوصل والتطبيق <b>مفتوح</b> أو شغّال في الخلفية. لو قفلت التطبيق خالص، أندرويد ممكن يوقف التنبيه — النجوى هيسجّل أي تنبيه فاتك ويعرضه أول ما تفتح التطبيق.</div>';
  }
  h+=catCard('prayer','🕌','تنبيهات الصلوات',prayerSub(),C('prayer').on,prayerBody(),op.has('prayer'));
  h+=catCard('azkar','📿','تنبيهات الأذكار',azkarSub(),C('azkar').on,azkarBody(),op.has('azkar'));
  h+=catCard('quran','📖','تذكيرات القرآن',quranSub(),C('quran').on,quranBody(),op.has('quran'));
  h+=catCard('personal','⏰','تذكيراتك الشخصية',personalSub(),C('personal').on,personalBody(),op.has('personal'));
  h+=catCard('occ','🌙','المناسبات الإسلامية',occSub(),C('occ').on,occBody(),op.has('occ'));
  h+='<div class="card"><h3>الصوت والاهتزاز 🎵</h3>';
  h+='<div class="nrow"><span class="lab">الصوت في كل التنبيهات</span>'+sw('sound',n.sound,'plain')+'</div>';
  h+='<div class="nrow"><span class="lab">الاهتزاز في كل التنبيهات</span>'+sw('vib',n.vib,'plain')+'</div>';
  h+='<div class="nrow"><span class="lab">نغمة التنبيه</span><select data-act="tone">'+NC.TONES.map((t,i)=>'<option value="'+i+'" '+(+n.tone===i?'selected':'')+'>'+t.n+'</option>').join('')+'</select></div>';
  h+='<div style="display:flex;gap:8px"><button class="ncbtn alt" style="flex:1" data-act="beep">▶ استمع للنغمة</button><button class="ncbtn alt" style="flex:1" data-act="perm2">إذن الإشعارات</button></div>';
  h+='<p class="nctip">الأذان الصوتي نفسه تشغّله من إعدادات «تنبيهات الصلوات» بالأعلى، والتسجيلات مرخّصة من ويكيميديا كومنز.</p></div>';
  h+='<div class="card"><h3>🧸 وضع الأطفال</h3><p class="nctip" style="margin:0 0 10px">واجهة مبسّطة للصغار: أذكار قصيرة، سور قصيرة، ومواقيت صلاة بشكل سهل. بدون إعلانات وبدون روابط خارجية.</p><button class="ncbtn" data-act="kids">افتح وضع الأطفال</button></div>';
  h+='<div id="ncmissed"></div>';
  root.innerHTML=h;
  const m=(function(){try{return JSON.parse(localStorage.getItem('az_nc_missed')||'[]')}catch(e){return[]}})();
  const box=$('#ncmissed');
  if(box&&m.length){
    box.innerHTML='<div class="card"><h3>تنبيهات فاتت أثناء إغلاق التطبيق</h3>'+m.map(x=>'<div class="nce"><span>'+esc(x.t)+'</span><span class="dt">'+NC.h12(new Date(x.at))+'</span></div>').join('')+'<button class="ncbtn alt" data-act="clearmissed">مسح القائمة</button></div>';
  }
}
/* ---------- تفاعلات ---------- */
function onSw(el){
  const path=el.dataset.path, act=el.dataset.act, val=el.dataset.val;
  if(act==='master'){NC.setMaster(el.checked);render();return}
  if(act==='cat'){NC.set('cats.'+val+'.on',el.checked);render();return}
  const v=el.checked;
  if(path==='sound'||path==='vib'){NC.set(path,v);render();return}
  NC.set(path,path.indexOf('.on')>0?(v?1:0):v);
  render();
}
async function askPerm(){
  if(NAT()){
    if(NATperm()==='denied'){try{window.NajwaNative.askNotif()}catch(e){}NC.banner('إشعارات أندرويد','لو الإشعارات مقفولة، اسمح بها من نافذة الإعدادات اللي هتفتح.');return}
    if(NATmode()==='inexact'){try{window.NajwaNative.askExact()}catch(e){}NC.banner('دقة المواعيد','لو الموبايل سألك تسمح بالمنبهات الدقيقة، اسمح — كده التنبيه ييجي في وقته بالثانية.');return}
    NC.banner('إشعارات النظام مفعّلة ✅','التنبيهات جاية من نظام أندرويد وبتوصل والتطبيق مقفول.');return;
  }
  if(!('Notification'in window)){NC.banner('غير مدعوم','متصفحك لا يدعم إشعارات النظام، لكن التنبيه هيظهر جوّه التطبيق.');return}
  try{
    const p=await Notification.requestPermission();
    if(p==='granted'){NC.banner('تم تفعيل إشعارات النظام ✅','هتوصلك التنبيهات كإشعار على الموبايل والتطبيق مفتوح أو في الخلفية.');NC.setMaster(true)}
    else if(p==='denied'){NC.banner('الإشعارات مرفوضة','افتح إعدادات الموقع في كروم واسمح بالإشعارات، أو استخدم التنبيه داخل التطبيق.');}
    else NC.banner('لم يتم السماح','تقدر تجرب تاني من زر «إذن الإشعارات».');
  }catch(e){}
  render();
}
function click(e){
  const t=e.target.closest('[data-act],[data-day]');
  if(!t||!document.getElementById('ncroot').contains(t))return;
  if(t.dataset.day!==undefined){t.classList.toggle('on');return}
  const act=t.dataset.act, val=t.dataset.val;
  const n=N();
  switch(act){
    case 'per':{const k=val;const cur=!!n.cats.prayer.per[k];NC.set('cats.prayer.per.'+k,cur?0:1);render();break}
    case 'pre':NC.set('cats.prayer.pre',+val);render();break
    case 'opre':NC.set('cats.occ.pre',+val);render();break
    case 'muezzin':break
    case 'test':
      NC.test(val);
      if(NAT()&&window.__najwaTest)setTimeout(()=>{try{window.__najwaTest(val)}catch(e){}},300);
      break
    case 'perm':case 'perm2':askPerm();break
    case 'exact':try{window.NajwaNative.askExact()}catch(e){}NC.banner('دقة المواعيد','اسمح بالمنبهات الدقيقة من الإعدادات اللي هتفتح عشان التنبيه ييجي في وقته.');break
    case 'beep':NC.beep(+n.tone);break
    case 'kids':if(window.KIDS)KIDS.open();break
    case 'clearmissed':try{localStorage.removeItem('az_nc_missed')}catch(e2){}render();break
    case 'addaz':{
      const box=t.closest('.ncb');
      const txt=(box.querySelector('[data-role=aztext]').value||'').trim();
      const tm=box.querySelector('[data-role=aztime]').value||'20:00';
      if(!txt)return;
      const a=n.cats.azkar.custom;a.push({id:NC.uid(),t:txt,tm:tm,on:1});NC.save();render();break}
    case 'delaz':{n.cats.azkar.custom.splice(+val,1);NC.save();render();break}
    case 'addper':{
      const box=t.closest('.ncb');
      const txt=(box.querySelector('[data-role=ptext]').value||'').trim();
      const time=box.querySelector('[data-role=ptime]').value||'17:00';
      const date=box.querySelector('[data-role=pdate]').value||'';
      const days=[...box.querySelectorAll('[data-role=pdays] button.on')].map(b=>+b.dataset.day);
      if(!txt)return;
      n.cats.personal.items.push({id:NC.uid(),t:txt,time:time,days:date?[]:days,once:date||null,on:1});
      NC.save();render();break}
    case 'delper':{n.cats.personal.items.splice(+val,1);NC.save();render();break}
  }
}
function change(e){
  const t=e.target;
  if(!t||!document.getElementById('ncroot')||!document.getElementById('ncroot').contains(t))return;
  const act=t.dataset.act;
  if(act==='time'&&t.dataset.path){NC.set(t.dataset.path,t.value);render()}
  else if(act==='qmode'){NC.set('cats.quran.mode',t.value);render()}
  else if(act==='tone'){NC.set('tone',+t.value);NC.beep(+t.value);render()}
  else if(act==='muezzin'){NC.set('cats.prayer.muezzin',+t.value)}
}
document.addEventListener('click',click,true);
document.addEventListener('change',change,true);
window.NCUI={render:render,onSw:onSw,askPerm:askPerm};
window.renderSet=render;
const _show=window.show;
window.show=function(p){if(typeof _show==='function')_show(p);if(p==='set')render()};
document.addEventListener('najwa-native',()=>{try{if($('#ncroot')&&$('#ncroot').innerHTML)render()}catch(e){}});
document.addEventListener('nc-fired',()=>{if($('#ncroot')&&$('#p-set')&&$('#p-set').style.display!=='none'&&!busy())render()});
function boot(){injectCSS();render()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
function busy(){
  const a=document.activeElement;
  if(!a)return false;
  const t=a.tagName;
  return t==='INPUT'||t==='SELECT'||t==='TEXTAREA';
}
setInterval(()=>{const ps=$('#p-set');if(ps&&ps.style.display!=='none'&&document.visibilityState==='visible'&&!busy())render()},60000);
})();
