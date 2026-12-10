/* نجوى — اللمسات الاحترافية: شاشة افتتاحية، خلفيات هندسية، انتقالات، بطاقات مشاركة، ثيمات */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const SFX_KEY='az_sfx';
const sfxOn=()=>localStorage.getItem(SFX_KEY)==='1';
let AC=null;
function tone(freq,dur,vol,type){
  if(!sfxOn())return;
  try{
    AC=AC||new (window.AudioContext||window.webkitAudioContext)();
    if(AC.state==='suspended')AC.resume();
    const o=AC.createOscillator(),g=AC.createGain();
    o.type=type||'sine';o.frequency.value=freq;
    o.connect(g);g.connect(AC.destination);
    g.gain.setValueAtTime(.0001,AC.currentTime);
    g.gain.exponentialRampToValueAtTime(vol||.05,AC.currentTime+.02);
    g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+(dur||.12));
    o.start();o.stop(AC.currentTime+(dur||.12)+.03);
  }catch(e){}
}
const SFX={
  tap:()=>tone(520,.09,.035),
  soft:()=>tone(680,.18,.04),
  chime:()=>{tone(880,.22,.045);setTimeout(()=>tone(1174,.26,.035),90)},
  whoosh:()=>{tone(300,.16,.03,'triangle')}
};
window.SFX=SFX;

/* ---------- ثيمات ---------- */
const THEMES={
  '':'كحلي ليلي (افتراضي)',
  'light':'نهاري فاتح',
  'gold':'أخضر وذهبي',
  'emerald':'زمردي',
  'ocean':'محيطي',
  'rose':'وردي'
};
const CSS=`
@keyframes kdSplash{0%{opacity:0;transform:scale(.86)}55%{opacity:1;transform:scale(1.02)}100%{opacity:1;transform:scale(1)}}
@keyframes kdRing{from{transform:rotate(0)}to{transform:rotate(360deg)}}
@keyframes kdOut{to{opacity:0;visibility:hidden}}
@keyframes pgIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes cardIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
body{background-image:none}
body:not(.kid-on)::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:-1;
 background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'><g fill='none' stroke='%23ffffff' stroke-width='1' opacity='.5'><path d='M60 6 74 20 60 34 46 20Z'/><path d='M60 86 74 100 60 114 46 100Z'/><path d='M6 60 20 46 34 60 20 74Z'/><path d='M86 60 100 46 114 60 100 74Z'/><circle cx='60' cy='60' r='16'/><path d='M60 40 68 60 60 80 52 60Z'/></g></svg>");
 background-size:118px 118px;opacity:.045}
body.t-gold::before,body.t-emerald::before{opacity:.06}
body.light::before{opacity:.05;filter:invert(1)}
body.kid-on::before{display:none}
.pg-in{animation:pgIn .26s cubic-bezier(.2,.8,.25,1) both}
.pg-in .card,.pg-in .ncc,.pg-in .hero{animation:cardIn .34s cubic-bezier(.2,.8,.25,1) both}
#kdsplash{position:fixed;inset:0;z-index:400;display:flex;align-items:center;justify-content:center;
 background:radial-gradient(circle at 50% 38%,#0d3b2e,#071a15 65%);color:#f5e8c8;font-family:'Amiri','Noto Naskh Arabic',Tahoma,serif}
#kdsplash.out{animation:kdOut .45s ease forwards}
.kdsp-in{text-align:center;animation:kdSplash .8s cubic-bezier(.2,.8,.25,1) both}
.kdsp-ring{width:150px;height:150px;margin:0 auto 12px;position:relative;display:flex;align-items:center;justify-content:center}
.kdsp-ring svg.r{position:absolute;inset:0;animation:kdRing 9s linear infinite;opacity:.65}
.kdsp-ring svg.m{width:86px;height:86px;filter:drop-shadow(0 4px 14px #0006)}
.kdsp-name{font-size:36px;font-weight:700;color:#f0d493}
.kdsp-sub{font-size:14px;opacity:.75;margin-top:6px}
.kdsp-line{width:70px;height:2px;background:linear-gradient(90deg,transparent,#e8c873,transparent);margin:14px auto 0}
.ncp-card{margin-top:10px}
.ncp-card .nctip{font-size:12.5px;opacity:.7;line-height:1.8}
.ncp-prev{margin-top:10px;border-radius:16px;overflow:hidden;border:1px solid var(--border)}
.ncp-prev img{display:block;width:100%}
#themesel option[value=emerald]{color:#0b3b2f}
`;
function injectCSS(){if($('#npcss'))return;const s=document.createElement('style');s.id='npcss';s.textContent=CSS;document.head.appendChild(s)}
function injectFonts(){
  if($('#npfonts'))return;
  const l=document.createElement('link');
  l.id='npfonts';l.rel='stylesheet';
  l.href='https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cairo:wght@400;600;800&display=swap';
  document.head.appendChild(l);
}

/* ---------- شاشة الافتتاحية ---------- */
function splash(){
  if(sessionStorage.getItem('az_splash')==='1')return;
  sessionStorage.setItem('az_splash','1');
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const d=document.createElement('div');
  d.id='kdsplash';
  d.innerHTML='<div class="kdsp-in"><div class="kdsp-ring">'+
    '<svg class="r" viewBox="0 0 100 100" width="150" height="150"><g fill="none" stroke="#e8c873" stroke-width="1.1" opacity=".8">'+
    '<circle cx="50" cy="50" r="46"/><path d="M50 6 62 38 94 50 62 62 50 94 38 62 6 50 38 38Z"/>'+
    '<circle cx="50" cy="50" r="34" stroke-dasharray="3 6"/></g></svg>'+
    '<svg class="m" viewBox="0 0 100 100" width="96" height="96"><defs><linearGradient id="kg" x1="0" y1="0" x2="1" y2="1">'+
    '<stop offset="0" stop-color="#f9ecc4"/><stop offset="1" stop-color="#d0a94f"/></linearGradient></defs>'+
    '<path d="M56 12a38 38 0 1 0 0 76 30 30 0 1 1 0-76Z" fill="url(#kg)"/>'+
    '<path d="M74 30l3 6.6 7 1-5.2 4.9 1.3 7-6.1-3.4-6.1 3.4 1.3-7-5.2-4.9 7-1Z" fill="#f9ecc4"/>'+
    '<circle cx="78" cy="62" r="2.6" fill="#f9ecc4" opacity=".85"/></svg>'+
    '</div><div class="kdsp-name">نجوى</div><div class="kdsp-sub">أذكار ومواقيت الصلاة</div><div class="kdsp-line"></div></div>';
  document.body.appendChild(d);
  setTimeout(()=>d.classList.add('out'),1450);
  setTimeout(()=>{if(d&&d.parentNode)d.parentNode.removeChild(d)},2000);
}

/* ---------- الثيمات ---------- */
function themeCSS(){
  if($('#npthemes'))return;
  const s=document.createElement('style');s.id='npthemes';
  s.textContent=`body.t-emerald{--bg:#062a22;--card:#0c3d31;--border:#17574a;--nav:#093026;--text:#eefaf3;--muted:#96c9b6;--accent:#34d399;--accent2:#e8c873;--heroa:#0c3d31;--herob:#062a22;--herobd:#1f6b57;--ok:#34d399}
  body.t-emerald .card h3,body.t-emerald .ncinfo b{color:#e8c873}`;
  document.head.appendChild(s);
}
function applyTheme(){
  const v=localStorage.getItem('az_theme')||'';
  document.body.className=(v==='ocean'||v==='rose'||v==='gold'||v==='emerald')?'t-'+v:(v==='light'?'light':'');
  const t=$('#themesel');if(t)t.value=v;
}
function buildThemeSelect(){
  const t=$('#themesel');
  if(!t)return;
  const cur=localStorage.getItem('az_theme')||'';
  t.innerHTML=Object.keys(THEMES).map(k=>'<option value="'+k+'">'+THEMES[k]+'</option>').join('');
  t.value=cur;
  t.onchange=()=>{localStorage.setItem('az_theme',t.value);applyTheme();SFX.soft()};
}
window.setTheme=function(v){localStorage.setItem('az_theme',v);applyTheme();SFX.soft()};
window.applyTheme=applyTheme;

/* ---------- انتقالات الصفحات ---------- */
const _show=window.show;
window.show=function(p){
  if(typeof _show==='function')_show(p);
  const el=document.getElementById('p-'+p);
  if(el){el.classList.remove('pg-in');void el.offsetWidth;el.classList.add('pg-in')}
  SFX.tap();
};

/* ---------- بطاقة مشاركة مصممة ---------- */
function roundRect(x,y,w,h,r){const c=window._sc.getContext('2d');c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function wrap(c,text,maxW){
  const words=String(text).split(/\s+/),lines=[];let cur='';
  for(const w of words){const t=cur?cur+' '+w:w;if(c.measureText(t).width>maxW&&cur){lines.push(cur);cur=w}else cur=t}
  if(cur)lines.push(cur);
  return lines;
}
function drawOrnament(c,x,y,s,color,alpha){
  c.save();c.globalAlpha=alpha;c.strokeStyle=color;c.lineWidth=2;
  c.beginPath();c.moveTo(x,y-s);c.lineTo(x+s,y);c.lineTo(x,y+s);c.lineTo(x-s,y);c.closePath();c.stroke();
  c.beginPath();c.arc(x,y,s*.55,0,Math.PI*2);c.stroke();
  c.restore();
}
async function shareCard(text,ref){
  try{if(document.fonts&&document.fonts.ready)await document.fonts.ready}catch(e){}
  const W=1080,H=1350;
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;
  window._sc=cv;
  const c=cv.getContext('2d');
  const g=c.createLinearGradient(0,0,W,H);
  g.addColorStop(0,'#07261f');g.addColorStop(.55,'#0b3a2d');g.addColorStop(1,'#04180f');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  // نقش هندسي خفيف
  c.save();c.globalAlpha=.07;c.strokeStyle='#e8c873';c.lineWidth=1.4;
  for(let i=0;i<6;i++)for(let j=0;j<7;j++){
    const x=90+i*180,y=90+j*180;
    c.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4;c.lineTo(x+Math.cos(a)*46,y+Math.sin(a)*46)}c.closePath();c.stroke();
  }
  c.restore();
  // إطار
  c.strokeStyle='#e8c873';c.globalAlpha=.85;c.lineWidth=3;roundRect(48,48,W-96,H-96,28);c.stroke();
  c.globalAlpha=.35;c.lineWidth=1.5;roundRect(66,66,W-132,H-132,22);c.stroke();c.globalAlpha=1;
  drawOrnament(c,48,48,26,'#e8c873',.9);drawOrnament(c,W-48,48,26,'#e8c873',.9);
  drawOrnament(c,48,H-48,26,'#e8c873',.9);drawOrnament(c,W-48,H-48,26,'#e8c873',.9);
  // شعار
  c.save();c.translate(W/2,140);
  c.fillStyle='#e8c873';
  c.beginPath();c.arc(0,0,34,0,Math.PI*2);c.globalAlpha=.14;c.fill();c.globalAlpha=1;
  c.font='700 30px "Cairo","Amiri",Tahoma,sans-serif';c.textAlign='center';c.textBaseline='middle';
  c.fillStyle='#f3dfa6';c.fillText('نجوى',0,1);
  c.restore();
  if(ref){
    c.font='600 24px "Cairo","Amiri",Tahoma,sans-serif';c.textAlign='center';c.fillStyle='#9fd3bf';
    c.fillText(String(ref).slice(0,60),W/2,200);
  }
  // النص
  let size=text.length>420?38:text.length>260?44:text.length>150?52:62;
  c.textAlign='center';c.textBaseline='middle';
  let lines=wrap(c,text,W-220);
  if(lines.length*size*1.9>H-520)size=Math.max(30,size-6),lines=wrap(c,text,W-240);
  c.font='700 '+size+'px "Amiri","Noto Naskh Arabic","Traditional Arabic",serif';
  lines=wrap(c,text,W-220);
  c.fillStyle='#f7f3e4';
  const lh=size*1.85,total=lines.length*lh,y0=H/2-total/2+lh/2+20;
  lines.forEach((l,i)=>c.fillText(l,W/2,y0+i*lh));
  // خط فاصل + توقيع
  c.strokeStyle='#e8c873';c.globalAlpha=.5;c.lineWidth=2;
  c.beginPath();c.moveTo(W/2-90,H-170);c.lineTo(W/2+90,H-170);c.stroke();c.globalAlpha=1;
  c.font='400 22px "Cairo","Amiri",Tahoma,sans-serif';c.fillStyle='#c8bfa2';
  c.fillText('نجوى • أذكار ومواقيت الصلاة',W/2,H-120);
  const url=cv.toDataURL('image/png');
  const fname='najwa-card-'+Date.now()+'.png';
  const blob=await new Promise(r=>cv.toBlob(r,'image/png'));
  try{
    if(blob&&navigator.canShare&&navigator.share){
      const file=new File([blob],fname,{type:'image/png'});
      if(navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'نجوى',text:'من تطبيق نجوى'});return}
    }
  }catch(e){}
  const a=document.createElement('a');a.href=url;a.download=fname;a.click();
  if(window.alertUser)alertUser('تم تجهيز البطاقة 🖼️','لو ظهرت في التنزيلات افتحها وشاركها زي ما تحب.');
}
window.shareImage=function(text,ref){shareCard(text,ref)};

/* ---------- بطاقة الإعدادات الصغيرة ---------- */
function settingsCard(){
  const host=document.querySelector('#p-set');
  if(!host||$('#ncpcard'))return;
  const card=document.createElement('div');
  card.className='card ncp-card';card.id='ncpcard';
  const on=sfxOn();
  card.innerHTML='<h3>اللمسات الاحترافية ✨</h3>'+
    '<div class="nrow"><span class="lab">مؤثرات صوتية هادئة<small>نقرة خفيفة عند التنقل</small></span>'+
    '<span class="sw"><input type="checkbox" id="npsfx" '+(on?'checked':'')+' onchange="NP.sfx(this.checked)"><i></i></span></div>'+
    '<div class="nrow"><span class="lab">شاشة الافتتاح<small>تظهر مرة عند كل فتح للتطبيق</small></span>'+
    '<span class="sw"><input type="checkbox" id="npsplash" checked onchange="NP.splashOn(this.checked)"><i></i></span></div>'+
    '<button class="ncbtn alt" onclick="NP.preview()">🖼️ جرّب بطاقة مشاركة</button>'+
    '<p class="nctip">بطاقة المشاركة بتطلع صورة جاهزة (١٠٨٠×١٣٥٠) بألوان التطبيق، وتنفع تنزلها أو تبعتها واتساب.</p>';
  const anchor=document.querySelector('#p-set > .card');
  if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(card,anchor.nextSibling);
  else host.appendChild(card);
}
window.NP={
  sfx(v){localStorage.setItem(SFX_KEY,v?'1':'0');if(v)SFX.chime()},
  splashOn(v){localStorage.setItem('az_splash_off',v?'0':'1');if(!v)sessionStorage.setItem('az_splash','1');else sessionStorage.removeItem('az_splash')},
  preview(){shareCard('سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ','أذكار الصباح')},
  share:shareCard,
  applyTheme:applyTheme
};

/* ---------- تشغيل ---------- */
function boot(){
  injectCSS();injectFonts();themeCSS();buildThemeSelect();applyTheme();settingsCard();
  if(localStorage.getItem('az_splash_off')!=='1')splash();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
