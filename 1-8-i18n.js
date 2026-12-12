/* النجوى — الترجمة: عربي / English
   يترجم واجهة التطبيق فقط (الأزرار، العناوين، أسماء الشاشات).
   نصوص الأذكار والقرآن والأحاديث تبقى عربية دائمًا. */
(function () {
  'use strict';

  var EN = {
    /* الشريط السفلي */
    'الصلاة': 'Prayer', 'الأذكار': 'Azkar', 'القرآن': 'Quran', 'المسبحة': 'Tasbih',
    'القبلة': 'Qibla', 'التنبيهات': 'Alerts',
    /* الرئيسية */
    'أذكار ومواقيت الصلاة': 'Azkar and prayer times',
    'ثبّت النجوى على موبايلك': 'Install النجوى on your phone',
    'وضع الأطفال': 'Kids mode',
    'افتح وضع الأطفال': 'Open kids mode',
    'وردك اليوم 🌿': 'Your wird today 🌿',
    'الصلوات الخمس': 'The five prayers',
    'أذكار الصباح': 'Morning azkar',
    'أذكار المساء': 'Evening azkar',
    'تمت ✅': 'Done ✅',
    'لم تتم': 'Not yet',
    'ابدأ القراءة': 'Start reading',
    'آية اليوم': 'Verse of the day',
    'جارٍ تحميل آية اليوم…': 'Loading the verse of the day…',
    'تدبّر الآية': 'Reflect on the verse',
    'شاركها': 'Share',
    'سجل صلواتك 🤲': 'Your prayer log 🤲',
    'اضغط على الصلاة بعد ما تصلّيها ⭐': 'Tap a prayer once you have prayed it ⭐',
    'اليوم': 'Today',
    'أيام متتالية مكتملة': 'Days in a row complete',
    'هذا الأسبوع': 'This week',
    'إجمالي الصلوات المسجلة': 'Total prayers logged',
    'إنجازاتك 🏅': 'Your achievements 🏅',
    'أول صلاة مسجلة 🤲': 'First prayer logged 🤲',
    'يوم كامل ⭐': 'A full day ⭐',
    '٣ أيام مكتملة': 'Three complete days',
    'أسبوع كامل 🔥': 'A full week 🔥',
    'شهر كامل 👑': 'A full month 👑',
    '١٠٠ تسبيحة 📿': '100 tasbih 📿',
    '١٠٠٠ تسبيحة 📿': '1000 tasbih 📿',
    'أول سورة 📖': 'First surah 📖',
    '١٠ سور كاملة': 'Ten surahs read',
    'ختمة كاملة 🌟': 'A full khatma 🌟',
    'مواعيد الصلاة النهاردة': "Today's prayer times",
    'الصلاة الجاية': 'Next prayer',
    'القادم': 'Next',
    'هجريًا': 'Hijri',
    'الأحد': 'Sun', 'الاثنين': 'Mon', 'الثلاثاء': 'Tue', 'الأربعاء': 'Wed', 'الخميس': 'Thu', 'الجمعة': 'Fri', 'السبت': 'Sat',
    'اقرأ السورة كاملة': 'Read the full surah',
    'نغمة هادئة': 'Soft tone', 'جرس': 'Bell', 'تنبيه قصير': 'Short alert', 'صوت وتر': 'Oud tone',
    'استمع للنغمة': 'Listen to the tone',
    'اضغط "تشغيل البوصلة" لتحديد الاتجاه بالموبايل. وبدونها السهم يدل على الزاوية من الشمال.': 'Tap "Start the compass" to use the phone sensors. Without it the arrow shows the angle from north.',
    'وجّه أعلى الموبايل: السهم يشير إلى القبلة.': 'Point the top of the phone forward: the arrow points to the qibla.',
    'الأذان الصوتي نفسه تشغّله من إعدادات «تنبيهات الصلوات» بالأعلى، والتسجيلات مرخّصة من ويكيميديا كومنز.': 'The adhan audio itself is turned on in the prayer alerts settings above; the recordings are licensed from Wikimedia Commons.',
    'واجهة مبسّطة للصغار: أذكار قصيرة، سور قصيرة، ومواقيت صلاة بشكل سهل. بدون إعلانات وبدون روابط خارجية.': 'A simple interface for children: short azkar, short surahs and easy prayer times. No ads and no external links.',
    'تذكير بأذكار بعد كل صلاة': 'Remind me of the azkar after each prayer',
    'الوقت': 'Time',
    'الإنجليزية تغطي الشاشات الرئيسية: مواقيت الصلاة، الأذكار، فهرس القرآن، المسبحة، القبلة، الإعدادات. نصوص الأذكار والقرآن والأحاديث تبقى عربية.': 'English covers the main screens: prayer times, azkar, the Quran index, tasbih, qibla and settings. Azkar, Quran and hadith text stays in Arabic.',
    'اليوم هجريًا': 'Hijri date',
    'آيات حفظتها': 'Verses memorised',
    /* الأذكار */
    'أذكاري السهلة': 'My easy azkar',
    'أذكاري': 'My azkar',
    'أسماء الله الحسنى': 'The 99 names of Allah',
    'قصص الأنبياء': 'Stories of the prophets',
    'أدعية المناسبات': 'Duas for occasions',
    'أحكام التجويد': 'Tajweed rules',
    'سور صغيرة': 'Short surahs',
    'أذكار النوم': 'Sleep azkar',
    'الاستيقاظ من النوم': 'Waking up',
    'أذكار بعد الصلاة': 'After-prayer azkar',
    'تنبيهات الصلوات': 'Prayer alerts',
    'تنبيهات الأذكار': 'Azkar alerts',
    'تذكيرات القرآن': 'Quran reminders',
    'تذكيراتك الشخصية': 'Your personal reminders',
    'المناسبات الإسلامية': 'Islamic occasions',
    'الوضوء': 'Wudu',
    'الأذان والمسجد': 'Adhan and the mosque',
    'البيت والخروج': 'Home and going out',
    'الطعام والشراب': 'Food and drink',
    'السفر والركوب': 'Travel and riding',
    'الهم والكرب والاستخارة': 'Distress and istikhara',
    'أدعية من القرآن': 'Duas from the Quran',
    'الاستغفار والصلاة على النبي': 'Istighfar and salawat',
    'الصيام والمناسبات': 'Fasting and occasions',
    'تم ✓': 'Done ✓',
    'قلتها ✓ (نجمة)': 'Said it ✓ (star)',
    'مشاركة': 'Share',
    'استمع': 'Listen',
    'نسخ': 'Copy',
    'حذف': 'Delete',
    'إغلاق': 'Close',
    'رجوع': 'Back',
    'حسنًا': 'OK',
    'تم النسخ 📋': 'Copied 📋',
    'لا نتائج': 'No results',
    'ذكرك الخاص ❤️': 'Your own dhikr ❤️',
    'أضف ذكرًا خاصًا': 'Add your own dhikr',
    'أضف التذكير': 'Add reminder',
    'لا أذكار خاصة بعد.': 'No custom azkar yet.',
    'مسح القائمة': 'Clear the list',
    /* القرآن */
    'القرآن الكريم': 'The Quran',
    'اضغط على السورة عشان تقرأها': 'Tap a surah to read it',
    'جارٍ تحميل السور…': 'Loading surahs…',
    'تقدّمك في الختمة': 'Your khatma progress',
    'تقدم الختمة': 'Khatma progress',
    'خطّط لختمتك 🎯': 'Plan your khatma 🎯',
    'في كم يوم تريد أن تختم؟': 'In how many days do you want to finish?',
    'احسب الخطة': 'Make the plan',
    'السورة السابقة': 'Previous surah',
    'السورة التالية ›': 'Next surah ›',
    'رجوع للسورة': 'Back to the surah',
    'اختبر حفظك 🎓': 'Test your memory 🎓',
    'اختبر حفظك': 'Test your memory',
    'علامة': 'Bookmark',
    'محفوظة': 'Saved',
    'سجّلها مقروءة': 'Mark as read',
    'مقروءة': 'Read',
    'تكبير الخط': 'Bigger text',
    'تصغير الخط': 'Smaller text',
    'نتائج في الآيات': 'Matches in the verses',
    'من أي سورة هذه الآية؟': 'Which surah is this verse from?',
    'مثال من المصحف': 'Example from the Quran',
    'مسابقة الأصدقاء: من أي سورة؟': 'Friends quiz: which surah?',
    'المصحف كامل بالرسم العثماني من مصدر موثَّق (tanzil.net): ١١٤ سورة و٦٢٣٦ آية، ويعمل بلا إنترنت.': 'The full Quran in Uthmani script from a documented source (tanzil.net): 114 surahs, 6236 verses, works offline.',
    /* المسبحة */
    'عدّاد التسبيح': 'Tasbih counter',
    'سَبِّح': 'Count',
    'تصفير': 'Reset',
    'كل ١٠ تسبيحات = نجمة ⭐': 'Every 10 counts = a star ⭐',
    /* القبلة */
    'اتجاه القبلة': 'Qibla direction',
    'تشغيل البوصلة': 'Start the compass',
    'تحديد موقعي': 'Use my location',
    'تحديد موقعي تلقائيًا': 'Detect my location',
    'القبلة بالكاميرا': 'Qibla by camera',
    'أقرب مسجد إليّ': 'Nearest mosque to me',
    /* الإعدادات */
    'المظهر واللغة 🎨': 'Appearance and language 🎨',
    'السمة': 'Theme',
    'اللغة': 'Language',
    'نيلي ليلي': 'Navy night',
    'نهاري': 'Light',
    'أخضر وذهبي': 'Green and gold',
    'زمردي': 'Emerald',
    'محيطي': 'Ocean',
    'وردي': 'Rose',
    'النسخ الاحتياطي 💾': 'Backup 💾',
    'تنزيل نسخة احتياطية': 'Download a backup',
    'استعادة من ملف': 'Restore from a file',
    'احفظ سجلّك وإعداداتك في ملف، أو استعدها.': 'Save your log and settings to a file, or restore them.',
    'الموقع': 'Location',
    'الصوت والاهتزاز 🎵': 'Sound and vibration 🎵',
    'مركز التنبيهات': 'Alerts centre',
    'كل التنبيهات': 'All alerts',
    'تذكير': 'Reminder',
    'لا تنبيهات قادمة': 'No upcoming alerts',
    'مفتوح': 'On',
    'المؤذن': 'Muezzin',
    'نغمة التنبيه': 'Alert sound',
    'الاهتزاز': 'Vibration',
    'الأذان الصوتي مع التنبيه': 'Play the adhan with the alert',
    'قبل الأذان بـ': 'Before the adhan',
    'دقيقة': 'min',
    'بدون': 'Off',
    'تنبيهات فاتت أثناء إغلاق التطبيق': 'Alerts missed while the app was closed',
    'جرّب تنبيه الآن': 'Test an alert now',
    'جرّب تنبيه الصلاة (أذان)': 'Test the prayer alert (adhan)',
    'جرّب تنبيه صلاة الآن': 'Test a prayer alert now',
    'جرّب تنبيه أذكار': 'Test an azkar alert',
    'جرّب تذكير القرآن': 'Test a Quran reminder',
    'جرّب التذكير الشخصي': 'Test a personal reminder',
    'جرّب تنبيه مناسبة': 'Test an occasion alert',
    'السماح بإشعارات النظام': 'Allow system notifications',
    'اسمح بإشعارات أندرويد': 'Allow Android notifications',
    'حسّن دقة المواعيد': 'Improve timing accuracy',
    'إشعارات النظام: مفعّلة ✅': 'System notifications: on ✅',
    'إشعارات النظام: مرفوضة من إعدادات المتصفح': 'System notifications: blocked in browser settings',
    'المتصفح لا يدعم إشعارات النظام': 'This browser does not support system notifications',
    'إيقاف التنبيهات': 'Turn alerts off',
    'تفعيل التنبيهات': 'Turn alerts on',
    'إذن الإشعارات': 'Notification permission',
    'تذكير جديد': 'New reminder',
    'نوع التذكير': 'Reminder type',
    'وقت التذكير اليومي': 'Daily reminder time',
    'أيام التكرار': 'Repeat days',
    'مرة واحدة فقط': 'Once only',
    'اختر تاريخًا بدل التكرار': 'Pick a date instead of repeating',
    'لا تذكيرات شخصية بعد': 'No personal reminders yet',
    'لا تذكيرات بعد — أضف أول تذكير': 'No reminders yet. Add your first one.',
    'لا مناسبات قريبة': 'No upcoming occasions',
    'أقرب المناسبات': 'Upcoming occasions',
    'التنبيه قبل المناسبة': 'Alert before the occasion',
    'التنبيه قبل الأذان': 'Alert before the adhan',
    'الصوت في كل التنبيهات': 'Sound on all alerts',
    'الاهتزاز في كل التنبيهات': 'Vibration on all alerts',
    'الصلوات المفعّلة': 'Enabled prayers',
    'الأذان': 'Adhan',
    'كل تنبيهاتك في مكان واحد: وقتها، صوتها، وإيقافها متى تشاء': 'All your alerts in one place: when, how loud, and muted when you want.',
    'الصباح 06:30 · المساء 18:00 · بعد كل صلاة': 'Morning 06:30 · Evening 18:00 · After each prayer',
    'اضغط على أي صلاة في قائمة المواعيد بالأعلى لتسجيل أنك صلّيتها ✓': 'Tap any prayer in the times list above to mark it as prayed ✓',
    'باقي على رمضان': 'Days left to Ramadan',
    'الإسراء والمعراج': 'Isra and Miraj',
    'ليلة القدر': 'Laylat al-Qadr',
    'أول يوم في رمضان': 'First day of Ramadan',
    /* وضع الأطفال */
    'النجوى للأطفال': 'النجوى for kids',
    'أذكار وسور ومواعيد الصلاة': 'Azkar, short surahs and prayer times',
    'أهلًا يا بطل 👋': 'Hello, hero 👋',
    'اقرأ ذكر، صلّي في وقتك، واجمع النجوم ⭐': 'Read a dhikr, pray on time, and collect stars ⭐',
    'العب من جديد': 'Play again',
    'انتهت المسابقة 🎮': 'Game over 🎮',
    'خروج (اضغط مطوّلًا)': 'Exit (press and hold)',
    'قلتها ✓': 'Said it ✓'
  };

  var DIG = '٠١٢٣٤٥٦٧٨٩';
  function w(s) {
    return String(s).replace(/[٠-٩]/g, function (d) { return String(DIG.indexOf(d)); });
  }

  var PAT = [
    [/^الصلاة القادمة: (.+)$/, function (a0, a) { return 'Next prayer: ' + a; }],
    [/^تابع سورة (.+)$/, function (a0, a) { return 'Continue: ' + a; }],
    [/^حان وقت صلاة (.+)$/, function (a0, a) { return 'It is time for ' + a; }],
    [/^باقي ([٠-٩]+) دقيقة على أذان (.+)$/, function (a0, a, b) { return w(a) + ' min left to ' + b; }],
    [/^باقي ([٠-٩]+) دقيقة على (.+)$/, function (a0, a, b) { return w(a) + ' min left to ' + b; }],
    [/^مفعّلة · الساعة (.+?) · قبلها بـ ([٠-٩]+) يوم · أقربها: (.+)$/, function (a0, a, b, c) { return 'On · at ' + w(a) + ' · ' + w(b) + ' day before · nearest: ' + c; }],
    [/^([٠-٩]{1,2}:[٠-٩]{2}) ص$/, function (a0, a) { return w(a) + ' AM'; }],
    [/^([٠-٩]{1,2}:[٠-٩]{2}) م$/, function (a0, a) { return w(a) + ' PM'; }],
    [/^([٠-٩]+) \/ ٥$/, function (a0, a) { return w(a) + ' / 5'; }],
    [/^([٠-٩]+) من ٥$/, function (a0, a) { return w(a) + ' of 5'; }],
    [/^([٠-٩]+) من ٣٥ \(([٠-٩]+)٪\)$/, function (a0, a, b) { return w(a) + ' of 35 (' + w(b) + '%)'; }],
    [/^([٠-٩]+) من ١١٤ سورة \(([٠-٩]+)٪\)$/, function (a0, a, b) { return w(a) + ' of 114 surahs (' + w(b) + '%)'; }],
    [/^حققت ([٠-٩]+) من ([٠-٩]+) وسامًا\.$/, function (a0, a, b) { return 'Earned ' + w(a) + ' of ' + w(b) + ' badges.'; }],
    [/^([0-9٠-٩]+)° من الشمال$/, function (a0, a) { return w(a) + '° from north'; }],
    [/^سورة (.+) · الآية ([0-9٠-٩]+)$/, function (a0, a, b) { return 'Surah ' + a + ' · verse ' + w(b); }],
    [/^(مكية|مدنية) · ([٠-٩]+) آية$/, function (a0, a, b) { return (a === 'مكية' ? 'Makkan' : 'Medinan') + ' · ' + w(b) + ' verses'; }],
    [/^(.+) \(افتراضي\)$/, function (a0, a) { return a + ' (default)'; }],
    [/^([٠-٩]+) نجمة$/, function (a0, a) { return w(a) + ' stars'; }],
    [/^([٠-٩]+) يومًا 🌙$/, function (a0, a) { return w(a) + ' days 🌙'; }],
    [/^مفعّلة · قبل الأذان ([٠-٩]+) د · ([٠-٩]+) صلوات مفعّلة$/, function (a0, a, b) { return 'On · ' + w(a) + ' min before adhan · ' + w(b) + ' prayers on'; }],
    [/^مفعّل · ورد يومي · الساعة (.+)$/, function (a0, a) { return 'On · daily wird · at ' + w(a); }]
  ];

  function core(t) {
    if (EN[t]) return EN[t];
    for (var i = 0; i < PAT.length; i++) {
      if (PAT[i][0].test(t)) return t.replace(PAT[i][0], PAT[i][1]);
    }
    return null;
  }

  /* يتعامل مع الإيموجي في أول أو آخر النص: "🧸 وضع الأطفال" */
  function ltr(s) {
    return String(s).replace(/([.!?])\s*$/, '\u200E$1');
  }

  function tr(t) {
    var r = core(t);
    if (r !== null) return ltr(r);
    var m = /^([^\u0600-\u06FF]*)([\u0600-\u06FF][\s\S]*?)([^\u0600-\u06FF]*)$/.exec(t);
    if (m && (m[1] || m[3]) && m[2] !== t) {
      var inner = core(m[2]);
      if (inner !== null) return m[1] + ltr(inner) + m[3];
    }
    return null;
  }

  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1 };
  var en = false, writing = false, obs = null;

  function fixText(node) {
    var cur = node.nodeValue;
    if (!cur) return;
    if (!en) {
      if (node.__en !== undefined && cur === node.__en && node.__ar !== undefined) node.nodeValue = node.__ar;
      node.__en = undefined;
      node.__ar = undefined;
      return;
    }
    var t = cur.trim();
    if (!t || !/[ء-ي٠-٩]/.test(t)) return;
    var out = tr(t);
    if (out === null) return;
    var want = cur.replace(t, out);
    node.__en = want;
    node.__ar = cur;
    if (cur !== want) node.nodeValue = want;
  }

  function fixAttrs(el) {
    if (!el.getAttribute) return;
    var attrs = ['placeholder', 'title', 'aria-label'];
    for (var i = 0; i < attrs.length; i++) {
      var v = el.getAttribute(attrs[i]);
      if (!v) continue;
      var t = v.trim();
      if (!/[ء-ي٠-٩]/.test(t)) continue;
      var out = tr(t);
      if (out === null) continue;
      var key = '__a_' + attrs[i];
      if (en) { el[key] = v; el.setAttribute(attrs[i], v.replace(t, out)); }
      else if (el[key] !== undefined) { el.setAttribute(attrs[i], el[key]); el[key] = undefined; }
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { fixText(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1 && SKIP[root.nodeName]) return;
    if (root.nodeType === 1) fixAttrs(root);
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (p && SKIP[p.nodeName]) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = tw.nextNode())) fixText(n);
  }

  function apply() {
    en = (localStorage.getItem('az_lang') || '') === 'en';
    try { document.documentElement.lang = en ? 'en' : 'ar'; } catch (e) {}
    var chips = document.querySelectorAll('#lgchips .lgchip');
    for (var i = 0; i < chips.length; i++) chips[i].classList.toggle('on', (chips[i].dataset.l || '') === (en ? 'en' : ''));
    try {
      PN = en
        ? { fajr: 'Fajr', sunrise: 'Sunrise', dhuhr: 'Dhuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' }
        : { fajr: 'الفجر', sunrise: 'الشروق', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' };
    } catch (e) {}
    writing = true;
    walk(document.body);
    if (obs) obs.takeRecords();
    writing = false;
  }

  function boot() {
    apply();
    try {
      obs = new MutationObserver(function (list) {
        if (writing) return;
        writing = true;
        for (var i = 0; i < list.length; i++) {
          var m = list[i];
          if (m.type === 'childList') {
            for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
          } else if (m.type === 'characterData') {
            fixText(m.target);
          }
        }
        obs.takeRecords();
        writing = false;
      });
      obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    } catch (e) {}
  }

  window.__tr = tr;
  window.__applyLang = apply;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
