/* غرس GHARS — app logic */
(function(){
'use strict';

var D = window.DATA;
var LANGS = ['ar','en'];
var state = {
  lang: localStorage.getItem('ghars_lang') || 'ar',
  q: '',
  cat: 'all',
  tool: {}
};

var UI = {
  ar: {
    nav_home:'الرئيسية', nav_ages:'مراحل العمر', nav_problems:'حلول المشاكل', nav_tools:'أدوات',
    nav_articles:'مقالات', nav_faq:'أسئلة شائعة', nav_support:'دعم الموقع',
    tagline:'نزرع المعرفة وننمي القيم ونصنع المستقبل',
    hero_t:'تربية الأطفال خطوة بخطوة',
    hero_s:'كل اللي محتاجه الأب والأم: مراحل نمو الطفل، وحلول عملية لأكتر من ٣٠ مشكلة (العناد، النوم، الشاشات، الدراسة، المراهقة)، وأدوات تطبعها وتستخدمها في البيت.',
    hero_b1:'ابحث عن مشكلة', hero_b2:'ابدأ بمرحلة العمر', hero_b3:'شوف الأدوات',
    search_ph:'اكتب مشكلة… مثال: العناد، النوم، الشاشات',
    home_ages:'مراحل العمر', home_ages_s:'من الولادة لـ١٨ سنة: إيه الطبيعي وإيه اللي تعمله',
    home_problems:'حلول المشاكل', home_problems_s:'خطوات عملية لكل مشكلة تربوية',
    home_tools:'أدوات للوالدين', home_tools_s:'روتين، جدول نجوم، عقد شاشات، حاسبة نوم',
    home_articles:'مقالات قصيرة', home_articles_s:'أساسيات التربية في دقايق',
    tip_title:'نصيحة النهاردة',
    quick_title:'مشاكل بيسأل عنها الآباء',
    all:'الكل', all_cats:'كل الأقسام',
    results:'نتيجة', no_results:'مفيش نتائج. جرّب كلمة تانية.',
    why:'ليه بيحصل', plan:'خطة الحل خطوة بخطوة', say:'جمل تقولها', avoid:'تجنّب',
    when:'متى تحتاج مختص', time:'الوقت المتوقع للتحسن',
    normal:'اللي طبيعي في السن ده', do:'إيه اللي تعمله', play:'أنشطة بسيطة', flags:'علامات تحتاج مختص',
    back:'‹ رجوع', print:'🖨️ طباعة', copy:'نسخ', copied:'تم النسخ',
    ages_intro:'اختار السن عشان تشوف إيه الطبيعي، وإيه اللي تعمله، وعلامات تحتاج مختص.',
    years_h:'سنة بسنة من ٠ لـ١٨',
    years_d:'دليل سريع لكل سنة: إيه الطبيعي، وإيه اللعب المناسب، وإيه اللي تعمله، وعلامة تحتاج مختص.',
    y_expect:'إيه الطبيعي في السن ده', y_play:'اللعب المناسب', y_guide:'إيه اللي تعمله', y_flag:'علامة تحتاج مختص',
    problems_intro:'اكتب كلمة أو اختار قسم. كل مشكلة فيها: ليه بتحصل، خطة ٥–٦ خطوات، جمل تقولها، ومتى تحتاج مختص.',
    tools_intro:'أدوات مجانية تطبعها وتستخدمها في البيت: روتين، جدول نجوم، عقد شاشات، حاسبة نوم، سجل سلوك، وقائمة مختص.',
    articles_intro:'مقالات قصيرة ومركزة على أساسيات التربية اليومية.',
    faq_intro:'أسئلة بتتكرر من الآباء والأمهات.',
    support_t:'ادعم الموقع',
    support_p:'غرس مجاني بالكامل، ومش هيتحول لمدفوع. دعمك التطوعي بيساعدنا نكمل ونضيف محتوى وأدوات جديدة. الدعم اختياري تمامًا ومش شرط لاستخدام أي حاجة.',
    support_b1:'شارك الموقع مع أب أو أم محتاج له.',
    support_b2:'ابعت لنا ملاحظاتك أو مشكلة عايز حل لها.',
    support_b3:'لل قادرين: دعم مالي تطوعي على الحساب البنكي التالي.',
    bank_t:'بيانات الحساب البنكي', amount_t:'مبلغ مقترح (اختياري)', beneficiary:'اسم المستفيد',
    bank:'البنك', account:'رقم الحساب', iban:'رقم الآيبان (IBAN)', swift:'كود السويفت (SWIFT)',
    thanks:'جزاك الله خيرًا.',
    tool_print:'🖨️ طباعة أو حفظ PDF', tool_apply:'تحديث',
    name_lbl:'اسم الطفل', name_ph:'اكتب الاسم',
    choose_tasks:'اختار المهام', routine_type:'نوع الروتين', routine_m:'الصباح', routine_e:'قبل النوم',
    routine_t:'مولّد الروتين اليومي', routine_d:'اختار المهام وترتيبها هيطلع جاهز للطباعة. علّقه في مكان الطفل يشوفه.',
    chart_t:'جدول النجوم', chart_d:'جدول أسبوعي للمهام مع نجوم. الطفل بيحط نجمة كل ما يعمل المهمة.',
    screen_t:'عقد الشاشات', screen_d:'اتفاق مكتوب بين الوالدين والطفل على وقت الشاشة والأوقات الممنوعة.',
    sleep_t:'حاسبة وقت النوم', sleep_d:'اعرف عدد ساعات النوم المناسب لسن طفلك ووقت النوم المناسب.',
    phrase_t:'بدل ما تقول… قول', phrase_d:'٣٠ عبارة بديلة للجمل اللي بنقولها في لحظة الغضب.',
    log_t:'سجل السلوك الأسبوعي', log_d:'جدول ٧ أيام لتسجيل السلوك: إيه اللي حصل قبل، والسلوك، وإيه اللي حصل بعد. ده اللي بيكشف السبب.',
    check_t:'هل يحتاج طفلي مختص؟', check_d:'اختر العلامات الموجودة، والنتيجة هتقولك إيه الخطوة الجاية.',
    school_hours:'ساعات أيام الدراسة', weekend_hours:'ساعات الأجازة', wake:'وقت الاستيقاظ', age:'السن',
    hours:'ساعات', bedtime_at:'ينام الساعة', range:'المدى المناسب',
    week:['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'],
    weekShort:['س','ح','ن','ث','ر','خ','ج'],
    check_result:'النتيجة', sign:'توقيع', child_sign:'توقيع الطفل', parent_sign:'توقيع الوالد/الوالدة',
    date:'التاريخ', agree:'أوافق على الالتزام بالاتفاق',
    footer_note:'غرس GHARS — موقع مجاني لكل أب وأم. المحتوى تعليمي عام ولا يغني عن استشارة طبيب أو أخصائي نفسي.',
    yes:'أيوه', no:'لأ', min:'دقيقة', read:'دقايق قراءة',
    nav_plan:'خطتي', plan_t:'خطة أسبوع مخصصة', plan_d:'ادخل سن الطفل واختار المشكلة، وهيطلع لك خطة ٧ أيام بحلول وأنشطة، جاهزة للطباعة.',
    plan_age:'سن الطفل', plan_prob:'المشكلة', plan_build:'اعمل الخطة', plan_week:'خطة الأسبوع',
    day:'يوم', plan_print:'🖨️ طباعة الخطة', plan_empty:'اختار السن والمشكلة واضغط «اعمل الخطة».',
    ask_t:'اكتب مشكلتك', ask_d:'احكي الحالة بكلماتك، وهنطلع لك أقرب خطة من المكتبة مع أسئلة تساعدك توصف أدق.',
    ask_ph:'مثال: ابني ٤ سنين بيصرخ ويرمي نفسه على الأرض كل ما أقول لأ…', ask_btn:'شوف الحل',
    ask_best:'أقرب حل من المكتبة', ask_more:'حلول قريبة', ask_none:'مفيش تطابق واضح. جرّب كلمات أبسط أو اختار من قسم حلول المشاكل.',
    ask_qs:'أسئلة تساعدك توصف الحالة',
    chat_t:'المساعد التربوي الذكي', chat_d:'اكتب سؤالك في تربية طفلك، والمساعد يرد بخطوات عملية قصيرة. الخدمة مجانية بحد يومي بسيط عشان تفضل متاحة للكل.',
    chat_ph:'مثال: بنتي ٦ سنين بترفض المذاكرة وبتعيط كل يوم…', chat_send:'ابعت', chat_thinking:'المساعد بيكتب…',
    chat_hello:'أهلًا. احكي لي اللي بيحصل مع طفلك وأنا أرد بخطوات عملية. لو فيه خطر على الطفل دلوقتي، اتصل بالطوارئ فورًا.',
    chat_rest:'المساعد في استراحة', chat_rest_d:'المساعد الذكي مش متاح دلوقتي، بس المكتبة فيها حلول جاهزة لنفس الحالة:',
    chat_limited:'وصلت لحد الأسئلة اليومي', chat_err_t:'حصل خطأ في الاتصال', chat_retry:'جرّب تاني',
    chat_safety:'خطر دلوقتي على الطفل؟ (إيذاء نفس، عنف، اعتداء) اتصل بالطوارئ: السعودية ٩١١ ومركز الدعم النفسي ٩٣٧، مصر ١٢٣. المساعد مش بديل عن مختص.',
    chat_privacy:'متكتبش اسم كامل أو عنوان أو رقم تليفون. المساعد مش بيشخّص ولا بيوصف أدوية، والردود إرشادية.',
    test_t:'اختبارات التقييم', test_d:'اختبارات قصيرة بنتيجة فورية. النتيجة إرشادية ومش تشخيص طبي.',
    test_start:'ابدأ الاختبار', test_result:'النتيجة', test_again:'أعد الاختبار', test_score:'الدرجة',
    opt0:'نادرًا', opt1:'أحيانًا', opt2:'غالبًا',
    acts_t:'أنشطة ووسائل تعليمية', acts_d:'بطاقات ووسائل تطبعها وتقصها وتستخدمها في البيت. كلها مجانية وقابلة للطباعة.',
    act_print:'🖨️ طباعة', act_cut:'اقطع على الخطوط',
    stories_t:'قصص تربوية للأطفال', stories_d:'قصص مصورة بصوت من موقع «مملكة الحواديت»، كل قصة بتربّي قيمة.',
    stories_open:'افتح مكتبة الحواديت', stories_moral:'القيمة',
    habit_t:'مسار ٢١ يوم', habit_d:'اختار عادة واحدة وحدد ٢١ يوم عليها. علامة كل يوم، والتقدم محفوظ على جهازك.',
    habit_pick:'اختار العادة', habit_done:'تم', habit_progress:'التقدم', habit_reset:'ابدأ من جديد',
    more_t:'المزيد', more_d:'اختبارات، خطة أسبوع، مسار ٢١ يوم، أنشطة، وقصص.'
  },
  en: {
    nav_home:'Home', nav_ages:'Ages & stages', nav_problems:'Problem solver', nav_tools:'Tools',
    nav_articles:'Articles', nav_faq:'FAQ', nav_support:'Support',
    tagline:'Plant knowledge, grow values, shape the future',
    hero_t:'Raising children, step by step',
    hero_s:'Everything a parent needs: child development stages, practical solutions to 30+ parenting problems (defiance, sleep, screens, school, teens), and printable tools to use at home.',
    hero_b1:'Find a problem', hero_b2:'Start with age', hero_b3:'See the tools',
    search_ph:'Type a problem… e.g. defiance, sleep, screens',
    home_ages:'Ages & stages', home_ages_s:'Birth to 18: what is normal and what to do',
    home_problems:'Problem solver', home_problems_s:'Practical steps for every parenting problem',
    home_tools:'Parent tools', home_tools_s:'Routine, star chart, screen contract, sleep calculator',
    home_articles:'Short articles', home_articles_s:'Parenting basics in minutes',
    tip_title:'Tip of the day',
    quick_title:'Parents ask about',
    all:'All', all_cats:'All topics',
    results:'results', no_results:'No results. Try another word.',
    why:'Why it happens', plan:'Step-by-step plan', say:'Say this', avoid:'Avoid',
    when:'When to see a specialist', time:'Expected time to improve',
    normal:'What is normal at this age', do:'What to do', play:'Simple activities', flags:'Signs that need a specialist',
    back:'‹ Back', print:'🖨️ Print', copy:'Copy', copied:'Copied',
    ages_intro:'Pick an age to see what is normal, what to do, and the signs that need a specialist.',
    years_h:'Year by year, 0 to 18',
    years_d:'A quick guide for each year: what is normal, what to play, what to do, and the sign that needs a specialist.',
    y_expect:'What is normal this year', y_play:'Play that fits', y_guide:'What to do', y_flag:'Sign that needs a specialist',
    problems_intro:'Type a word or pick a topic. Each problem gives: why it happens, a 5–6 step plan, what to say, and when to see a specialist.',
    tools_intro:'Free tools to print and use at home: routine, star chart, screen contract, sleep calculator, behaviour log, specialist checklist.',
    articles_intro:'Short, focused articles on everyday parenting.',
    faq_intro:'Questions parents keep asking.',
    support_t:'Support the site',
    support_p:'Ghars is completely free and will stay free. Voluntary support helps us keep adding content and tools. It is entirely optional and never required to use anything here.',
    support_b1:'Share the site with a parent who needs it.',
    support_b2:'Send us feedback or a problem you want solved.',
    support_b3:'For those who can: voluntary financial support to the bank account below.',
    bank_t:'Bank details', amount_t:'Suggested amount (optional)', beneficiary:'Beneficiary',
    bank:'Bank', account:'Account number', iban:'IBAN', swift:'SWIFT code',
    thanks:'Thank you.',
    tool_print:'🖨️ Print or save PDF', tool_apply:'Update',
    name_lbl:'Child name', name_ph:'Type the name',
    choose_tasks:'Choose tasks', routine_type:'Routine', routine_m:'Morning', routine_e:'Bedtime',
    routine_t:'Daily routine builder', routine_d:'Pick the tasks and a ready-to-print routine appears. Pin it where the child can see it.',
    chart_t:'Star chart', chart_d:'A weekly task chart with stars. The child adds a star each time the task is done.',
    screen_t:'Screen-time contract', screen_d:'A written agreement between parents and child on screen time and off-limits moments.',
    sleep_t:'Bedtime calculator', sleep_d:'Find the right sleep hours for your child\'s age and the right bedtime.',
    phrase_t:'Instead of saying… say', phrase_d:'30 replacement phrases for the words we say in the heat of the moment.',
    log_t:'Weekly behaviour log', log_d:'A 7-day log: what happened before, the behaviour, and what happened after. That is how the cause shows up.',
    check_t:'Does my child need a specialist?', check_d:'Tick the signs that apply; the result tells you the next step.',
    school_hours:'School-day hours', weekend_hours:'Weekend hours', wake:'Wake-up time', age:'Age',
    hours:'hours', bedtime_at:'Bedtime', range:'Suitable range',
    week:['Sat','Sun','Mon','Tue','Wed','Thu','Fri'],
    weekShort:['Sa','Su','Mo','Tu','We','Th','Fr'],
    check_result:'Result', sign:'Signature', child_sign:'Child signature', parent_sign:'Parent signature',
    date:'Date', agree:'I agree to keep this agreement',
    footer_note:'Ghars GHARS — a free site for every parent. Educational content only; it does not replace a doctor or psychologist.',
    yes:'Yes', no:'No', min:'min', read:'min read',
    nav_plan:'My plan', plan_t:'Personal weekly plan', plan_d:'Enter your child\'s age and pick a problem to get a 7-day plan with actions and activities, ready to print.',
    plan_age:'Child age', plan_prob:'Problem', plan_build:'Build the plan', plan_week:'Week plan',
    day:'Day', plan_print:'🖨️ Print plan', plan_empty:'Pick an age and a problem, then press Build the plan.',
    ask_t:'Describe your problem', ask_d:'Describe the situation in your own words; we find the closest plan in the library plus questions that help you describe it better.',
    ask_ph:'Example: my 4-year-old screams and throws himself down whenever I say no…', ask_btn:'Find a solution',
    ask_best:'Closest plan in the library', ask_more:'Related plans', ask_none:'No clear match. Try simpler words or pick from the problem solver.',
    ask_qs:'Questions that help you describe it',
    chat_t:'Parenting assistant', chat_d:'Ask about raising your child and get a short, practical answer. Free, with a small daily limit so it stays open to everyone.',
    chat_ph:'Example: my 6-year-old refuses homework and cries every day…', chat_send:'Send', chat_thinking:'The assistant is writing…',
    chat_hello:'Hello. Tell me what is happening with your child and I will answer with practical steps. If a child is in danger right now, call emergency services.',
    chat_rest:'The assistant is resting', chat_rest_d:'The assistant is not available right now, but the library has ready plans for this:',
    chat_limited:'You reached the daily limit', chat_err_t:'Connection problem', chat_retry:'Try again',
    chat_safety:'Danger to the child now? (self-harm, violence, abuse) Call emergency services: Saudi Arabia 911 and the mental-health line 937, Egypt 123. The assistant is not a substitute for a professional.',
    chat_privacy:'Do not type a full name, address or phone number. The assistant does not diagnose or prescribe; answers are guidance only.',
    test_t:'Assessment tests', test_d:'Short tests with instant results. Guidance only, not a medical diagnosis.',
    test_start:'Start the test', test_result:'Result', test_again:'Retake', test_score:'Score',
    opt0:'Rarely', opt1:'Sometimes', opt2:'Often',
    acts_t:'Activities and printables', acts_d:'Cards and sheets to print, cut and use at home. All free and printable.',
    act_print:'🖨️ Print', act_cut:'Cut along the lines',
    stories_t:'Parenting stories for children', stories_d:'Illustrated, voiced stories from Mamlakat al-Hawadit, each one teaching a value.',
    stories_open:'Open the stories library', stories_moral:'Value',
    habit_t:'21-day track', habit_d:'Pick one habit and commit for 21 days. One tick a day, progress saved on your device.',
    habit_pick:'Pick the habit', habit_done:'done', habit_progress:'Progress', habit_reset:'Start over',
    more_t:'More', more_d:'Tests, weekly plan, 21-day track, activities and stories.'
  }
};

function L(){ return UI[state.lang]; }
function T(o){ return o && (o[state.lang] || o.ar || o.en) || ''; }
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
function $(id){ return document.getElementById(id); }
function num(n){ return state.lang==='ar' ? String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];}) : String(n); }

/* ---------- toast ---------- */
function toast(msg){
  var el = $('toast');
  if(!el){ el = document.createElement('div'); el.id='toast'; document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('show');
  clearTimeout(el._t); el._t = setTimeout(function(){ el.classList.remove('show'); }, 1800);
}

/* ---------- routing ---------- */
function parseHash(){
  var h = (location.hash || '#/home').replace(/^#\/?/, '');
  var parts = h.split('/').filter(Boolean);
  return { view: parts[0] || 'home', id: parts[1] || '' };
}

function setNav(view){
  ['home','ages','problems','tools','plan','articles','faq','support'].forEach(function(v){
    var a = $('nav'+v.charAt(0).toUpperCase()+v.slice(1));
    if(a) a.classList.toggle('active', v===view);
  });
}

/* ---------- components ---------- */
function cardLink(href, emoji, title, sub){
  return '<a class="card link" href="'+href+'" style="display:block;text-decoration:none;color:inherit">'
    + '<div class="card-row"><div class="card-emoji">'+emoji+'</div><div class="card-body">'
    + '<div class="t">'+esc(title)+'</div><div class="s">'+esc(sub)+'</div></div></div></a>';
}
function bullets(arr){ return '<ul class="bullets">'+arr.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>'; }
function steps(arr){ return '<ol class="steps">'+arr.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ol>'; }
function head(title, backHref){
  return '<div class="reader-head"><a class="back" href="'+backHref+'">'+esc(L().back)+'</a>'
    + '<div class="reader-title">'+esc(title)+'</div></div>';
}

/* ---------- views ---------- */
function viewHome(){
  var tip = D.tips[Math.floor(Date.now()/86400000) % D.tips.length];
  var quick = ['tantrums','screens','bedtime','defiance','not-listening','school-refusal'];
  var qs = quick.map(function(id){
    var p = D.problems.filter(function(x){return x.id===id;})[0];
    return p ? cardLink('#/problem/'+p.id, p.emoji, T(p.ar).t ? T(p).t : '', T(p).s) : '';
  }).join('');
  return '<section class="view">'
    + '<div class="hero">'
    +   '<div class="hero-inner"><img class="hero-logo" src="img/logo-hero.png" width="96" height="96" alt="غرس" loading="eager" decoding="async">'
    +     '<div class="hero-txt"><h1>'+esc(L().hero_t)+'</h1><p>'+esc(L().hero_s)+'</p></div></div>'
    +   '<div class="search-wrap"><input id="heroSearch" type="search" placeholder="'+esc(L().search_ph)+'" aria-label="'+esc(L().search_ph)+'"><span class="s-ic">🔍</span></div>'
    +   '<div class="hero-cta"><a class="btn light" href="#/problems">'+esc(L().hero_b1)+'</a><a class="btn acc" href="#/ages">'+esc(L().hero_b2)+'</a></div>'
    + '</div>'
    + '<div class="home-grid">'
    +   '<a class="home-tile" href="#/ages"><span class="ht-ic">🌱</span><span class="ht-t">'+esc(L().home_ages)+'</span><span class="ht-s">'+esc(L().home_ages_s)+'</span></a>'
    +   '<a class="home-tile" href="#/problems"><span class="ht-ic">🧩</span><span class="ht-t">'+esc(L().home_problems)+'</span><span class="ht-s">'+esc(L().home_problems_s)+'</span></a>'
    +   '<a class="home-tile" href="#/tools"><span class="ht-ic">🖨️</span><span class="ht-t">'+esc(L().home_tools)+'</span><span class="ht-s">'+esc(L().home_tools_s)+'</span></a>'
    +   '<a class="home-tile" href="#/chat"><span class="ht-ic">🤖</span><span class="ht-t">'+esc(L().chat_t)+'</span><span class="ht-s">'+esc(L().chat_d)+'</span></a>'
    +   '<a class="home-tile" href="#/articles"><span class="ht-ic">📖</span><span class="ht-t">'+esc(L().home_articles)+'</span><span class="ht-s">'+esc(L().home_articles_s)+'</span></a>'
    +   '<a class="home-tile" href="#/plan"><span class="ht-ic">🗓️</span><span class="ht-t">'+esc(L().plan_t)+'</span><span class="ht-s">'+esc(L().plan_d)+'</span></a>'
    +   '<a class="home-tile" href="#/tests"><span class="ht-ic">📊</span><span class="ht-t">'+esc(L().test_t)+'</span><span class="ht-s">'+esc(L().test_d)+'</span></a>'
    + '</div>'
    + '<div class="card tipcard"><div class="card-row"><div class="card-emoji tip-ic">💡</div><div class="card-body"><div class="t">'+esc(L().tip_title)+'</div><div class="s">'+esc(T(tip))+'</div></div></div></div>'
    + '<h2>'+esc(L().quick_title)+'</h2>' + qs
    + '</section>';
}

function viewAges(){
  var Y = window.AGEYEARS || [];
  var chips = Y.map(function(y){
    var t = state.lang==='ar' ? y.ar.t : y.en.t;
    return '<a class="chip" href="#/age-year/'+y.n+'" style="min-width:52px;justify-content:center">'+num(y.n)+'</a>';
  }).join('');
  return '<section class="view">'+'<h1>'+esc(L().nav_ages)+'</h1><p class="muted">'+esc(L().ages_intro)+'</p>'
    + D.ages.map(function(a){ return cardLink('#/age/'+a.id, a.emoji, T(a).title, state.lang==='ar'?a.ageAr:a.ageEn); }).join('')
    + '<h2 style="margin-top:22px">'+esc(L().years_h)+'</h2><p class="muted">'+esc(L().years_d)+'</p>'
    + '<div style="display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 4px">'+chips+'</div>'
    + '</section>';
}
function viewAgeYear(n){
  var Y = (window.AGEYEARS||[]).filter(function(y){return String(y.n)===String(n);})[0];
  if(!Y) return viewAges();
  var x = state.lang==='ar' ? Y.ar : Y.en;
  function bl(k){ return (x[k]||[]).map(function(i){return '<li>'+esc(i)+'</li>';}).join(''); }
  return '<section class="view">'+head(x.t, '#/ages')
    + '<div style="display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px">'
    + (Y.n>0?'<a class="chip" href="#/age-year/'+(Y.n-1)+'">← '+num(Y.n-1)+'</a>':'')
    + (Y.n<18?'<a class="chip" href="#/age-year/'+(Y.n+1)+'">'+num(Y.n+1)+' →</a>':'')
    + '</div>'
    + '<h2>'+esc(L().y_expect)+'</h2><ul>'+bl('expect')+'</ul>'
    + '<h2>'+esc(L().y_play)+'</h2><ul>'+bl('play')+'</ul>'
    + '<h2>'+esc(L().y_guide)+'</h2><ul>'+bl('guide')+'</ul>'
    + '<div class="warn"><div class="lbl">'+esc(L().y_flag)+'</div><ul>'+bl('flag')+'</ul></div>'
    + shareBar(x.t)
    + '</section>';
}

function viewAge(id){
  var a = D.ages.filter(function(x){return x.id===id;})[0];
  if(!a) return viewAges();
  var x = T(a);
  return '<section class="view">'+head(x.title, '#/ages')
    + '<span class="pill">'+(state.lang==='ar'?a.ageAr:a.ageEn)+'</span>'
    + '<p>'+esc(x.intro)+'</p>'
    + '<h2>'+esc(L().normal)+'</h2>'+bullets(x.normal)
    + '<h2>'+esc(L().do)+'</h2>'+bullets(x.do)
    + '<div class="avoid"><div class="lbl">'+esc(L().avoid)+'</div>'+bullets(x.avoid)+'</div>'
    + '<h2>'+esc(L().play)+'</h2>'+bullets(x.play)
    + '<div class="warn"><div class="lbl">'+esc(L().flags)+'</div>'+bullets(x.flags)+'</div>'
    + shareBar(x.title)
    + stageProblems(a)
    + '</section>';
}

function filteredProblems(){
  var q = state.q.trim().toLowerCase();
  return D.problems.filter(function(p){
    if(state.cat!=='all' && p.cat!==state.cat) return false;
    if(!q) return true;
    var hay = (T(p).t+' '+T(p).s+' '+p.ar.t+' '+p.en.t+' '+p.ar.s+' '+p.en.s).toLowerCase();
    return hay.indexOf(q)>=0;
  });
}

function viewProblems(){
  var list = filteredProblems();
  var chips = '<button class="chip '+(state.cat==='all'?'on':'')+'" data-cat="all">'+esc(L().all_cats)+'</button>'
    + D.cats.map(function(c){ return '<button class="chip '+(state.cat===c.id?'on':'')+'" data-cat="'+c.id+'">'+c.emoji+' '+esc(state.lang==='ar'?c.ar:c.en)+'</button>'; }).join('');
  var items = list.length ? list.map(function(p){
    return '<a class="card link" href="#/problem/'+p.id+'" style="display:block;text-decoration:none;color:inherit">'
      + '<div class="card-row"><div class="card-emoji">'+p.emoji+'</div><div class="card-body">'
      + '<div class="t">'+esc(T(p).t)+'</div><div class="s">'+esc(T(p).s)+'</div>'
      + '<div class="meta-row" style="margin:8px 0 0"><span class="pill">'+(state.lang==='ar'?p.ageAr:p.ageEn)+'</span></div>'
      + '</div></div></a>';
  }).join('') : '<div class="note">'+esc(L().no_results)+'</div>';

  return '<section class="view">'+'<h1>'+esc(L().nav_problems)+'</h1><p class="muted">'+esc(L().problems_intro)+'</p>'
    + '<div class="search-wrap"><input id="probSearch" type="search" value="'+esc(state.q)+'" placeholder="'+esc(L().search_ph)+'"><span class="s-ic">🔍</span></div>'
    + '<div class="chips">'+chips+'</div>'
    + '<p class="muted small">'+num(list.length)+' '+esc(L().results)+'</p>'
    + items + '</section>';
}

function viewProblem(id){
  var p = D.problems.filter(function(x){return x.id===id;})[0];
  if(!p) return viewProblems();
  var x = T(p);
  return '<section class="view">'+head(x.t, '#/problems')
    + '<div class="meta-row"><span class="pill">'+(state.lang==='ar'?p.ageAr:p.ageEn)+'</span></div>'
    + '<p>'+esc(x.s)+'</p>'
    + '<h2>'+esc(L().why)+'</h2>'+bullets(x.why)
    + '<h2>'+esc(L().plan)+'</h2>'+steps(x.plan)
    + '<div class="say"><div class="lbl">'+esc(L().say)+'</div>'+bullets(x.say)+'</div>'
    + '<div class="avoid"><div class="lbl">'+esc(L().avoid)+'</div>'+bullets(x.avoid)+'</div>'
    + '<div class="warn"><div class="lbl">'+esc(L().when)+'</div>'+bullets(x.when)+'</div>'
    + '<div class="note">⏱ '+esc(L().time)+': '+esc(x.time)+'</div>'
    + '<button class="btn ghost" onclick="window.print()">'+esc(L().print)+'</button>'
    + '</section>';
}

function viewArticles(){
  return '<section class="view">'+'<h1>'+esc(L().nav_articles)+'</h1><p class="muted">'+esc(L().articles_intro)+'</p>'
    + D.articles.map(function(a){
        return cardLink('#/article/'+a.id, a.emoji, T(a).t, T(a).intro);
      }).join('') + '</section>';
}

function viewArticle(id){
  var a = D.articles.filter(function(x){return x.id===id;})[0];
  if(!a) return viewArticles();
  var x = T(a);
  return '<section class="view">'+head(x.t, '#/articles')
    + '<p class="muted small">'+num(a.mins)+' '+esc(L().read)+'</p>'
    + '<p><strong>'+esc(x.intro)+'</strong></p>'
    + x.body.map(function(b){ return '<h2>'+esc(b.h)+'</h2><p>'+esc(b.p)+'</p>'; }).join('')
    + '<button class="btn ghost" onclick="window.print()">'+esc(L().print)+'</button>'
    + '</section>';
}

function viewFaq(){
  return '<section class="view">'+'<h1>'+esc(L().nav_faq)+'</h1><p class="muted">'+esc(L().faq_intro)+'</p>'
    + D.faq.map(function(f){
        var x = T(f);
        return '<details class="faq"><summary>'+esc(x.q)+'</summary><div class="ans">'+esc(x.a)+'</div></details>';
      }).join('') + '</section>';
}

/* ---------- support ---------- */
var PAYONEER = null; /* يُملأ بعد تأكيد بيانات استقبال Payoneer من وكيل «مشهد»: {email:'', account:'', currency:'USD'} */

var BANK = {
  name_ar:'السيد ابراهيم السيد اسماعيل', name_en:'Mr Ibrahim Elsayed Ismail',
  bank_ar:'مصرف الراجحي', bank_en:'Al Rajhi Bank',
  account:'077010010006080450838',
  iban:'SA62 8000 0856 6080 1045 0838',
  swift:'RJHISARI'
};

function viewSupport(){
  function row(k,v,ar){
    return '<div class="bank-row"><span class="k">'+esc(k)+'</span><span><span class="v'+(ar?' ar':'')+'">'+esc(v)+'</span>'
      + '<button class="copy-btn" data-copy="'+esc(v)+'">'+esc(L().copy)+'</button></span></div>';
  }
  return '<section class="view">'
    + '<div class="support-hero"><h2>'+esc(L().support_t)+'</h2><p>'+esc(L().support_p)+'</p></div>'
    + '<div class="card"><h3>'+esc(L().support_t)+'</h3>'
    +   '<ul class="bullets"><li>'+esc(L().support_b1)+'</li><li>'+esc(L().support_b2)+'</li><li>'+esc(L().support_b3)+'</li></ul></div>'
    + '<div class="bank"><h3 style="margin-bottom:10px">'+esc(L().bank_t)+'</h3>'
    +   row(L().beneficiary, state.lang==='ar'?BANK.name_ar:BANK.name_en, true)
    +   row(L().bank, state.lang==='ar'?BANK.bank_ar:BANK.bank_en, true)
    +   row(L().account, BANK.account, false)
    +   row(L().iban, BANK.iban, false)
    +   row(L().swift, BANK.swift, false)
    + '</div>'
    + (PAYONEER && PAYONEER.email ? (
        '<div class="bank"><h3 style="margin-bottom:10px">'+esc(state.lang==='ar'?'الدفع عبر Payoneer (بالدولار)':'Pay via Payoneer (USD)')+'</h3>'
        + row(state.lang==='ar'?'إيميل استقبال Payoneer':'Payoneer receiving email', PAYONEER.email, false)
        + (PAYONEER.account ? row(state.lang==='ar'?'رقم الحساب':'Account number', PAYONEER.account, false) : '')
        + '</div>') : '')
    + '<p class="muted small">'+esc(L().thanks)+'</p>'
    + '</section>';
}

/* ---------- tools ---------- */
var TOOLS = [
  {id:'routine', emoji:'🌅', key:'routine'},
  {id:'chart', emoji:'⭐', key:'chart'},
  {id:'screen', emoji:'📱', key:'screen'},
  {id:'sleep', emoji:'🌙', key:'sleep'},
  {id:'phrases', emoji:'💬', key:'phrase'},
  {id:'log', emoji:'📝', key:'log'},
  {id:'check', emoji:'🩺', key:'check'}
];

var TASKS = {
  ar:{
    morning:['الاستيقاظ','غسل الوجه','تفريش الأسنان','لبس الهدوم','الفطار','تجديد الشنطة','الخروج من البيت'],
    evening:['العشاء','الحمام الدافئ','لبس البيجامة','تفريش الأسنان','حدوتة قبل النوم','دعاء النوم','إطفاء النور'],
    chores:['أكل الخضار','الواجب','ترتيب الأوضة','تفريش الأسنان','النوم في الوقت','مساعدة في البيت','قراءة ١٠ دقايق','الكلام بهدوء']
  },
  en:{
    morning:['Wake up','Wash face','Brush teeth','Get dressed','Breakfast','Pack the bag','Leave the house'],
    evening:['Dinner','Warm bath','Pyjamas','Brush teeth','Bedtime story','Bedtime prayer','Lights off'],
    chores:['Eat vegetables','Homework','Tidy the room','Brush teeth','Sleep on time','Help at home','Read 10 minutes','Talk calmly']
  }
};

var CHECK_ITEMS = {
  ar:['تأخر واضح في الكلام أو الحركة مقارنة بالسن','فقد مهارات كان بيعملها (كلام، حركة، تواصل)','ما بيتواصلش بصريًا ولا بيستجيب لاسمه','رفض المدرسة مستمر أكتر من أسبوعين','حزن مستمر أكتر من أسبوعين','انسحاب كامل من الأصدقاء والعيلة','إيذاء نفس أو كلام عن الموت (طارئ)','عدوانية يومية بتأذي','تبوّل ليلي مستمر بعد ٧ سنوات','نوبات هلع أو خوف بيمنع الحياة اليومية','صعوبة واضحة في القراءة أو الكتابة رغم التدريب','فقدان وزن أو رفض أكل شديد'],
  en:['Clear delay in speech or movement for their age','Loss of skills they had (speech, movement, contact)','No eye contact and no response to their name','School refusal lasting over two weeks','Lasting sadness for over two weeks','Full withdrawal from friends and family','Self-harm or talk of death (emergency)','Daily aggression that hurts','Bedwetting continuing after age 7','Panic or fear that blocks daily life','Clear difficulty reading or writing despite practice','Weight loss or severe food refusal']
};

function viewTools(){
  return '<section class="view">'+'<h1>'+esc(L().nav_tools)+'</h1><p class="muted">'+esc(L().tools_intro)+'</p>'
    + TOOLS.map(function(t){
        return cardLink('#/tool/'+t.id, t.emoji, L()[t.key+'_t'], L()[t.key+'_d']);
      }).join('')
    + '<h2>'+esc(L().more_t)+'</h2>'
    + cardLink('#/plan','🗓️', L().plan_t, L().plan_d)
    + cardLink('#/ask','💬', L().ask_t, L().ask_d)
    + cardLink('#/chat','🤖', L().chat_t, L().chat_d)
    + cardLink('#/tests','📊', L().test_t, L().test_d)
    + cardLink('#/habit','🔥', L().habit_t, L().habit_d)
    + cardLink('#/activities','🖨️', L().acts_t, L().acts_d)
    + cardLink('#/stories','📖', L().stories_t, L().stories_d)
    + cardLink('#/newborn','🍼', state.lang==='ar'?'حديثي الولادة (٠–١٢ شهرًا)':'Newborns (0–12 months)', state.lang==='ar'?'الرضاعة، النوم الآمن، المغص، التطعيمات، وعلامات تحتاج طبيب.':'Feeding, safe sleep, colic, vaccinations, and when to call a doctor.')
    + cardLink('#/age-calc','🎂', T(D.ageCalc).t, T(D.ageCalc).d)
    + cardLink('#/growth','📏', T(D.growth).t, T(D.growth).d)
    + cardLink('#/rewards','🏅', T(D.rewards).t, T(D.rewards).d)
    + cardLink('#/school','🎒', T(D.school).t, T(D.school).d)
    + cardLink('#/islam','🕌', T(D.islam).t, T(D.islam).d)
    + cardLink('#/style','🧭', T(D.styleQuiz).t, T(D.styleQuiz).d)
    + cardLink('#/athkar','📿', state.lang==='ar'?'أدعية وأذكار بصوت':'Prayers and remembrances with audio', state.lang==='ar'?'أذكار الصباح والمساء والنوم، مع زر استماع لكل ذكر.':'Morning, evening and bedtime remembrances, each with a listen button.')
    + cardLink('#/vaccines','💉', T(D.vaccines).t, T(D.vaccines).d)
    + cardLink('#/emergency','🚨', T(D.emergency).t, T(D.emergency).d)
    + cardLink('#/mothers','🤰', T(D.mothers).t, T(D.mothers).d)
    + cardLink('#/teen-tech','📱', T(D.teenTech).t, T(D.teenTech).d)
    + cardLink('#/awkward','🙈', T(D.awkward).t, T(D.awkward).d)
    + cardLink('#/father','👨', T(D.father).t, T(D.father).d)
    + cardLink('#/prophets','📜', T(D.prophets).t, T(D.prophets).d)
    + cardLink('#/podcast','🎧', T(D.podcast).t, T(D.podcast).d)
    + cardLink('#/challenge','🎯', T(D.challenge).t, T(D.challenge).d)
    + cardLink('#/plan30','📅', T(D.plan30).t, T(D.plan30).d)
    + '</section>';
}

function toolShell(id, title, desc, body, extra){
  return '<section class="view">'+head(title, '#/tools')
    + '<p class="muted">'+esc(desc)+'</p>' + body + (extra||'')
    + '</section>';
}

function viewTool(id){
  var st = state.tool;
  if(id==='routine'){
    st.routineType = st.routineType || 'morning';
    st.routineName = st.routineName || '';
    var tasks = TASKS[state.lang][st.routineType];
    var body = '<div class="tool-form">'
      + '<div class="field"><label>'+esc(L().name_lbl)+'</label><input id="tName" value="'+esc(st.routineName)+'" placeholder="'+esc(L().name_ph)+'"></div>'
      + '<div class="field"><label>'+esc(L().routine_type)+'</label><select id="tType"><option value="morning" '+(st.routineType==='morning'?'selected':'')+'>'+esc(L().routine_m)+'</option><option value="evening" '+(st.routineType==='evening'?'selected':'')+'>'+esc(L().routine_e)+'</option></select></div>'
      + '<button class="btn sm" id="tBuild">'+esc(L().tool_apply)+'</button></div>'
      + '<div id="toolPreview" class="preview"></div>'
      + '<button class="btn" id="toolPrint">'+esc(L().tool_print)+'</button>';
    setTimeout(function(){ bindRoutine(); }, 0);
    return toolShell(id, L().routine_t, L().routine_d, body);
  }
  if(id==='chart'){
    st.chartName = st.chartName || '';
    st.chartTasks = st.chartTasks || TASKS[state.lang].chores.slice(0,6);
    var body2 = '<div class="tool-form">'
      + '<div class="field"><label>'+esc(L().name_lbl)+'</label><input id="cName" value="'+esc(st.chartName)+'" placeholder="'+esc(L().name_ph)+'"></div>'
      + '<div class="field"><label>'+esc(L().choose_tasks)+'</label><div class="check-grid">'
      + TASKS[state.lang].chores.map(function(t){
          var on = st.chartTasks.indexOf(t)>=0;
          return '<label class="check-item"><input type="checkbox" class="cTask" value="'+esc(t)+'" '+(on?'checked':'')+'>'+esc(t)+'</label>';
        }).join('')
      + '</div></div><button class="btn sm" id="cBuild">'+esc(L().tool_apply)+'</button></div>'
      + '<div id="toolPreview" class="preview"></div>'
      + '<button class="btn" id="toolPrint">'+esc(L().tool_print)+'</button>';
    setTimeout(function(){ bindChart(); }, 0);
    return toolShell(id, L().chart_t, L().chart_d, body2);
  }
  if(id==='screen'){
    st.scrName = st.scrName || '';
    st.scrSchool = st.scrSchool || 1;
    st.scrWeekend = st.scrWeekend || 2;
    var body3 = '<div class="tool-form">'
      + '<div class="field"><label>'+esc(L().name_lbl)+'</label><input id="sName" value="'+esc(st.scrName)+'" placeholder="'+esc(L().name_ph)+'"></div>'
      + '<div class="field"><label>'+esc(L().school_hours)+'</label><input id="sSchool" type="number" min="0" max="8" value="'+esc(st.scrSchool)+'"></div>'
      + '<div class="field"><label>'+esc(L().weekend_hours)+'</label><input id="sWeekend" type="number" min="0" max="10" value="'+esc(st.scrWeekend)+'"></div>'
      + '<button class="btn sm" id="sBuild">'+esc(L().tool_apply)+'</button></div>'
      + '<div id="toolPreview" class="preview"></div>'
      + '<button class="btn" id="toolPrint">'+esc(L().tool_print)+'</button>';
    setTimeout(function(){ bindScreen(); }, 0);
    return toolShell(id, L().screen_t, L().screen_d, body3);
  }
  if(id==='sleep'){
    st.sleepAge = st.sleepAge || 7;
    st.sleepWake = st.sleepWake || '06:30';
    var body4 = '<div class="tool-form">'
      + '<div class="field"><label>'+esc(L().age)+'</label><input id="slAge" type="number" min="0" max="18" value="'+esc(st.sleepAge)+'"></div>'
      + '<div class="field"><label>'+esc(L().wake)+'</label><input id="slWake" type="time" value="'+esc(st.sleepWake)+'"></div>'
      + '<button class="btn sm" id="slBuild">'+esc(L().tool_apply)+'</button></div>'
      + '<div id="toolPreview" class="preview"></div>';
    setTimeout(function(){ bindSleep(); }, 0);
    return toolShell(id, L().sleep_t, L().sleep_d, body4);
  }
  if(id==='phrases'){
    var body5 = '<div class="search-wrap"><input id="phSearch" type="search" placeholder="'+esc(L().search_ph)+'"><span class="s-ic">🔍</span></div>'
      + '<div id="phList"></div><button class="btn" id="toolPrint">'+esc(L().tool_print)+'</button>';
    setTimeout(function(){ bindPhrases(); }, 0);
    return toolShell(id, L().phrase_t, L().phrase_d, body5);
  }
  if(id==='log'){
    st.logName = st.logName || '';
    var body6 = '<div class="tool-form"><div class="field"><label>'+esc(L().name_lbl)+'</label><input id="lName" value="'+esc(st.logName)+'" placeholder="'+esc(L().name_ph)+'"></div></div>'
      + '<div id="toolPreview" class="preview"></div><button class="btn" id="toolPrint">'+esc(L().tool_print)+'</button>';
    setTimeout(function(){ bindLog(); }, 0);
    return toolShell(id, L().log_t, L().log_d, body6);
  }
  if(id==='check'){
    var body7 = '<div class="tool-form"><div class="field"><label>'+esc(L().check_d)+'</label><div id="chkGrid">'
      + CHECK_ITEMS[state.lang].map(function(t,i){
          return '<label class="check-item" style="align-items:flex-start"><input type="checkbox" class="chk" data-i="'+i+'"><span>'+esc(t)+'</span></label>';
        }).join('')
      + '</div></div></div><div id="toolPreview" class="preview"></div>';
    setTimeout(function(){ bindCheck(); }, 0);
    return toolShell(id, L().check_t, L().check_d, body7);
  }
  return viewTools();
}

/* --- tool bindings --- */
function printBlock(html){
  var pa = $('printArea');
  pa.innerHTML = html;
  window.print();
}

function bindRoutine(){
  var st = state.tool;
  function build(){
    var tasks = TASKS[state.lang][st.routineType];
    var name = ($('tName')||{}).value || '';
    st.routineName = name;
    var start = st.routineType==='morning' ? 6*60+45 : 19*60+15;
    var step = st.routineType==='morning' ? 12 : 15;
    var rows = tasks.map(function(t,i){
      var mins = start + i*step;
      var h = Math.floor(mins/60), m = mins%60;
      var time = (h<10?'0':'')+h+':'+(m<10?'0':'')+m;
      return '<div class="pv-item"><span class="pv-time">'+time+'</span><span>'+esc(t)+'</span></div>';
    }).join('');
    var title = (st.routineType==='morning'?L().routine_m:L().routine_e) + (name? ' — '+name : '');
    $('toolPreview').innerHTML = '<h3>'+esc(title)+'</h3>'+rows;
    $('toolPreview').dataset.print = '<div class="card"><h2>'+esc('غرس — '+title)+'</h2>'+rows+'</div>';
  }
  var nm = $('tName'), ty = $('tType'), b = $('tBuild'), p = $('toolPrint');
  if(nm) nm.oninput = build;
  if(ty) ty.onchange = function(){ st.routineType = ty.value; build(); };
  if(b) b.onclick = build;
  if(p) p.onclick = function(){ printBlock($('toolPreview').dataset.print || $('toolPreview').innerHTML); };
  build();
}

function bindChart(){
  var st = state.tool;
  function build(){
    st.chartName = ($('cName')||{}).value || '';
    var checked = Array.prototype.slice.call(document.querySelectorAll('.cTask')).filter(function(c){return c.checked;}).map(function(c){return c.value;});
    st.chartTasks = checked.length ? checked : TASKS[state.lang].chores.slice(0,4);
    var week = L().weekShort;
    var head = '<tr><th style="text-align:start">'+esc(L().choose_tasks)+'</th>' + week.map(function(d){return '<th>'+esc(d)+'</th>';}).join('') + '</tr>';
    var rows = st.chartTasks.map(function(t){
      return '<tr><td class="task">'+esc(t)+'</td>' + week.map(function(){return '<td>☆</td>';}).join('') + '</tr>';
    }).join('');
    var html = '<h3>'+esc(L().chart_t + (st.chartName? ' — '+st.chartName : ''))+'</h3><table class="star-table">'+head+rows+'</table>';
    $('toolPreview').innerHTML = html;
    $('toolPreview').dataset.print = '<div class="card"><h2>'+esc('غرس — '+L().chart_t)+'</h2><p>'+esc(st.chartName)+'</p><table class="star-table">'+head+rows+'</table></div>';
  }
  var nm=$('cName'), b=$('cBuild'), p=$('toolPrint');
  if(nm) nm.oninput = build;
  if(b) b.onclick = build;
  document.querySelectorAll('.cTask').forEach(function(c){ c.onchange = build; });
  if(p) p.onclick = function(){ printBlock($('toolPreview').dataset.print || $('toolPreview').innerHTML); };
  build();
}

function bindScreen(){
  var st = state.tool;
  function build(){
    st.scrName = ($('sName')||{}).value || '';
    st.scrSchool = ($('sSchool')||{}).value || 1;
    st.scrWeekend = ($('sWeekend')||{}).value || 2;
    var rules = state.lang==='ar'
      ? ['مفيش شاشة قبل النوم بساعة.','مفيش شاشة أثناء الأكل.','مفيش موبايل في غرفة النوم بالليل.','الشاشة بعد الواجب، مش قبله.','لو الوقت خلص، القفل بدون نقاش، ولو غضبت نتناقش بعدها.','أي محتوى بيخوّفني أو بيضايقني، هقول لبابا وماما بدون خوف من العقاب.']
      : ['No screens an hour before bed.','No screens during meals.','No phone in the bedroom at night.','Screens after homework, not before.','When time is up we switch off without arguing; we can talk after.','Anything that scares or upsets me I will tell my parents, with no fear of punishment.'];
    var hours = state.lang==='ar'
      ? 'أيام الدراسة: <strong>'+num(st.scrSchool)+' ساعة</strong> — الأجازة: <strong>'+num(st.scrWeekend)+' ساعات</strong>'
      : 'School days: <strong>'+st.scrSchool+' hour(s)</strong> — weekends: <strong>'+st.scrWeekend+' hour(s)</strong>';
    var html = '<div class="contract"><h3>'+esc(L().screen_t + (st.scrName? ' — '+st.scrName : ''))+'</h3>'
      + '<p>'+hours+'</p><ol class="steps">'+rules.map(function(r){return '<li>'+esc(r)+'</li>';}).join('')+'</ol>'
      + '<p>'+esc(L().agree)+'</p>'
      + '<div class="sig-row"><div class="sig-box">'+esc(L().child_sign)+'</div><div class="sig-box">'+esc(L().parent_sign)+'</div><div class="sig-box">'+esc(L().date)+'</div></div></div>';
    $('toolPreview').innerHTML = html;
    $('toolPreview').dataset.print = '<div class="card">'+html+'</div>';
  }
  ['sName','sSchool','sWeekend'].forEach(function(id){ var e=$(id); if(e){ e.oninput = build; e.onchange = build; } });
  var b=$('sBuild'), p=$('toolPrint');
  if(b) b.onclick = build;
  if(p) p.onclick = function(){ printBlock($('toolPreview').dataset.print || $('toolPreview').innerHTML); };
  build();
}

function bindSleep(){
  var st = state.tool;
  function rec(age){
    age = Number(age);
    if(age<1) return [12,16];
    if(age<3) return [11,14];
    if(age<6) return [10,13];
    if(age<13) return [9,12];
    return [8,10];
  }
  function build(){
    st.sleepAge = ($('slAge')||{}).value || 7;
    st.sleepWake = ($('slWake')||{}).value || '06:30';
    var r = rec(st.sleepAge);
    var parts = (st.sleepWake||'06:30').split(':');
    var wakeM = Number(parts[0])*60 + Number(parts[1]||0);
    function fmt(mins){
      mins = ((mins % 1440) + 1440) % 1440;
      var h = Math.floor(mins/60), m = mins%60;
      return (h<10?'0':'')+h+':'+(m<10?'0':'')+m;
    }
    var b1 = fmt(wakeM - r[1]*60), b2 = fmt(wakeM - r[0]*60);
    var html = '<h3>'+esc(L().sleep_t)+'</h3>'
      + '<div class="big-num">'+num(r[0])+'–'+num(r[1])+' '+esc(L().hours)+'</div>'
      + '<p class="muted">'+esc(L().range)+'</p>'
      + '<div class="pv-item"><span class="pv-time">'+b1+'</span><span>'+esc(L().bedtime_at)+' ('+num(r[1])+' '+esc(L().hours)+')</span></div>'
      + '<div class="pv-item"><span class="pv-time">'+b2+'</span><span>'+esc(L().bedtime_at)+' ('+num(r[0])+' '+esc(L().hours)+')</span></div>';
    $('toolPreview').innerHTML = html;
    $('toolPreview').dataset.print = '<div class="card">'+html+'</div>';
  }
  ['slAge','slWake'].forEach(function(id){ var e=$(id); if(e){ e.oninput = build; e.onchange = build; } });
  var b=$('slBuild'); if(b) b.onclick = build;
  build();
}

function bindPhrases(){
  function draw(q){
    q = (q||'').toLowerCase();
    var list = D.phrases.filter(function(p){
      if(!q) return true;
      var x = T(p);
      return (x.bad+' '+x.good+' '+p.ar.bad+' '+p.ar.good+' '+p.en.bad+' '+p.en.good).toLowerCase().indexOf(q)>=0;
    });
    $('phList').innerHTML = list.map(function(p){
      var x = T(p);
      return '<div class="card"><div class="avoid" style="margin-bottom:8px"><div class="lbl">✕</div><div>'+esc(x.bad)+'</div></div>'
        + '<div class="say" style="margin-bottom:0"><div class="lbl">✓</div><div>'+esc(x.good)+'</div></div></div>';
    }).join('');
  }
  var s=$('phSearch'); if(s) s.oninput = function(){ draw(s.value); };
  var p=$('toolPrint');
  if(p) p.onclick = function(){
    var html = '<div class="card"><h2>'+esc(L().phrase_t)+'</h2>'+D.phrases.map(function(ph){var x=T(ph);return '<p><strong>✕ '+esc(x.bad)+'</strong><br>✓ '+esc(x.good)+'</p>';}).join('')+'</div>';
    printBlock(html);
  };
  draw('');
}

function bindLog(){
  var st = state.tool;
  function build(){
    st.logName = ($('lName')||{}).value || '';
    var week = L().week;
    var cols = state.lang==='ar' ? ['اليوم','إيه اللي حصل قبل','السلوك','إيه اللي حصل بعد'] : ['Day','What happened before','Behaviour','What happened after'];
    var head = '<tr>'+cols.map(function(c){return '<th>'+esc(c)+'</th>';}).join('')+'</tr>';
    var rows = week.map(function(d){
      return '<tr><td class="task">'+esc(d)+'</td><td></td><td></td><td></td></tr>';
    }).join('');
    var html = '<h3>'+esc(L().log_t + (st.logName? ' — '+st.logName : ''))+'</h3><table class="star-table">'+head+rows+'</table>';
    $('toolPreview').innerHTML = html;
    $('toolPreview').dataset.print = '<div class="card"><h2>'+esc('غرس — '+L().log_t)+'</h2><table class="star-table">'+head+rows+'</table></div>';
  }
  var nm=$('lName'); if(nm) nm.oninput = build;
  var p=$('toolPrint');
  if(p) p.onclick = function(){ printBlock($('toolPreview').dataset.print || $('toolPreview').innerHTML); };
  build();
}

function bindCheck(){
  function build(){
    var checked = Array.prototype.slice.call(document.querySelectorAll('.chk')).filter(function(c){return c.checked;}).length;
    var msg, color;
    if(checked===0){ msg = state.lang==='ar' ? 'مفيش علامات مختارة. كمّل المتابعة العادية، وارجع للقائمة لو ظهرت حاجة.' : 'No signs selected. Keep normal follow-up and come back to the list if something appears.'; color='var(--good)'; }
    else if(checked<=1){ msg = state.lang==='ar' ? 'علامة واحدة: راقب أسبوعين وسجّل الملاحظات. لو استمرت، استشر مختصًا.' : 'One sign: watch for two weeks and keep notes. If it continues, see a professional.'; color='var(--acc)'; }
    else if(checked<=3){ msg = state.lang==='ar' ? 'من ٢ لـ٣ علامات: الأفضل تحجز موعد مع مختص (طبيب أطفال أولًا) خلال أسبوعين.' : 'Two to three signs: book a professional (paediatrician first) within two weeks.'; color='var(--bad)'; }
    else { msg = state.lang==='ar' ? '٤ علامات أو أكتر: استشر مختصًا في أقرب وقت، وابدأ بطبيب أطفال.' : 'Four signs or more: see a professional soon, starting with a paediatrician.'; color='var(--bad)'; }
    var extra = state.lang==='ar' ? 'أي علامة إيذاء نفس أو كلام عن الموت = طوارئ فورًا، متستناش.' : 'Any self-harm or talk of death is an emergency: do not wait.';
    $('toolPreview').innerHTML = '<h3>'+esc(L().check_result)+'</h3><div class="big-num" style="color:'+color+'">'+num(checked)+'</div><p>'+esc(msg)+'</p><div class="warn"><div class="lbl">⚠</div>'+esc(extra)+'</div>';
  }
  document.querySelectorAll('.chk').forEach(function(c){ c.onchange = build; });
  build();
}


/* ---------- plan / ask / tests / activities / stories / habit ---------- */
function ageStage(age){
  age = Number(age)||0;
  return D.ages.filter(function(a){ return age>=a.range[0] && age<=a.range[1]; })[0] || D.ages[0];
}

function viewPlan(){
  var st = state.tool;
  st.planAge = st.planAge || 4;
  st.planProb = st.planProb || D.problems[0].id;
  var opts = D.problems.map(function(p){
    return '<option value="'+p.id+'" '+(st.planProb===p.id?'selected':'')+'>'+esc(T(p).t)+'</option>';
  }).join('');
  var body = '<div class="tool-form">'
    + '<div class="field"><label>'+esc(L().plan_age)+'</label><input id="pAge" type="number" min="0" max="18" value="'+esc(st.planAge)+'"></div>'
    + '<div class="field"><label>'+esc(L().plan_prob)+'</label><select id="pProb">'+opts+'</select></div>'
    + '<button class="btn sm" id="pBuild">'+esc(L().plan_build)+'</button></div>'
    + '<div class="card" style="margin:10px 0"><b>'+esc(state.lang==='ar'?'خطة أسبوعية جاهزة':'A ready weekly plan')+'</b><p class="muted" style="margin:6px 0">'+esc(state.lang==='ar'?'سبعة أيام، مهمة واحدة في اليوم، مع طباعة.':'Seven days, one task a day, printable.')+'</p><a class="btn sm" href="#/week">'+esc(state.lang==='ar'?'افتح خطة الأسبوع':'Open the weekly plan')+'</a></div>'
    + '<div id="planOut"></div>';
  setTimeout(function(){
    var age=$('pAge'), prob=$('pProb'), b=$('pBuild');
    function build(){
      st.planAge = age.value; st.planProb = prob.value;
      var p = D.problems.filter(function(x){return x.id===st.planProb;})[0] || D.problems[0];
      var stage = ageStage(st.planAge);
      var x = T(p), sx = T(stage);
      var week = L().week;
      var cards = '';
      for(var i=0;i<7;i++){
        var step = x.plan[i % x.plan.length];
        var act = sx.play[i % sx.play.length];
        var tip = T(D.tips[(i*3) % D.tips.length]);
        cards += '<div class="card" style="margin-bottom:10px"><h3>'+esc(week[i])+'</h3>'
          + '<p style="margin:6px 0"><strong>'+esc(L().plan)+':</strong> '+esc(step)+'</p>'
          + '<p style="margin:6px 0"><strong>'+esc(L().play)+':</strong> '+esc(act)+'</p>'
          + '<p style="margin:6px 0;color:var(--muted);font-size:13.5px">💡 '+esc(tip)+'</p></div>';
      }
      var html = '<div class="preview"><h3>'+esc(L().plan_week + ' — ' + x.t)+'</h3>'
        + '<p class="muted small">'+esc(state.lang==='ar'?stage.ageAr:stage.ageEn)+' · '+esc(sx.title)+'</p>'
        + cards + '</div>';
      $('planOut').innerHTML = html + '<button class="btn" id="planPrint">'+esc(L().plan_print)+'</button>';
      $('planPrint').onclick = function(){
        printBlock('<div class="card"><h2>'+esc('غرس — ' + L().plan_week)+'</h2><p>'+esc(x.t)+' — '+esc(state.lang==='ar'?stage.ageAr:stage.ageEn)+'</p>'+cards+'</div>');
      };
    }
    if(age&&prob) { age.onchange=build; prob.onchange=build; }
    if(b) b.onclick = build;
    build();
  },0);
  return '<section class="view">'+head(L().plan_t,'#/tools')+'<p class="muted">'+esc(L().plan_d)+'</p>'+body+'</section>';
}

var ASK_QS = {
  ar:['من إمتى المشكلة؟ وهل بتحصل كل يوم ولا في مواقف معينة؟','إيه اللي بيحصل قبلها بالظبط؟ (جوع، تعب، انتقال من نشاط، حد معين)','إيه اللي بيوقفها أو بيخففها؟','إيه اللي جربته قبل كده ونجح أو فشل؟','هل نفس المشكلة بتحصل في المدرسة أو مع ناس تانية؟','السن بالظبط، وهل في تغيير كبير حصل في البيت؟'],
  en:['How long has this been going on, and is it daily or in specific situations?','What happens right before it? (hunger, tiredness, a transition, a particular person)','What stops it or makes it milder?','What have you tried, and what worked or failed?','Does the same happen at school or with other people?','The exact age, and has anything big changed at home?']
};

function viewAsk(){
  var st = state.tool;
  st.askText = st.askText || '';
  var body = '<div class="tool-form">'
    + '<div class="field"><label>'+esc(L().ask_d)+'</label><textarea id="askText" rows="4" placeholder="'+esc(L().ask_ph)+'">'+esc(st.askText)+'</textarea></div>'
    + '<button class="btn sm" id="askBtn">'+esc(L().ask_btn)+'</button></div><div id="askOut"></div>';
  setTimeout(function(){
    var ta=$('askText'), b=$('askBtn');
    function run(){
      st.askText = ta.value;
      var words = ta.value.toLowerCase().split(/[\s،,.!?؛:()]+/).filter(function(w){return w.length>2;});
      var scored = D.problems.map(function(p){
        var hay = (p.ar.t+' '+p.ar.s+' '+p.ar.plan.join(' ')+' '+p.en.t+' '+p.en.s+' '+p.en.plan.join(' ')+' '+p.ar.why.join(' ')+' '+p.en.why.join(' ')).toLowerCase();
        var score = 0;
        words.forEach(function(w){ if(hay.indexOf(w)>=0) score++; });
        return {p:p, s:score};
      }).sort(function(a,b){return b.s-a.s;});
      var top = scored[0], next = scored.slice(1,4).filter(function(x){return x.s>0;});
      var out = '';
      if(top && top.s>0){
        var p = top.p, x = T(p);
        out += '<h3>'+esc(L().ask_best)+'</h3>' + cardLink('#/problem/'+p.id, p.emoji, x.t, x.s);
        out += '<div class="card"><div class="avoid"><div class="lbl">'+esc(L().why)+'</div>'+bullets(x.why)+'</div>'
             + '<div class="say"><div class="lbl">'+esc(L().plan)+'</div>'+steps(x.plan)+'</div></div>';
      } else {
        out += '<div class="note">'+esc(L().ask_none)+'</div>';
      }
      if(next.length){
        out += '<h3>'+esc(L().ask_more)+'</h3>' + next.map(function(n){ return cardLink('#/problem/'+n.p.id, n.p.emoji, T(n.p).t, T(n.p).s); }).join('');
      }
      out += '<div class="card"><h3>'+esc(L().ask_qs)+'</h3>'+bullets(ASK_QS[state.lang])+'</div>';
      $('askOut').innerHTML = out;
    }
    if(b) b.onclick = run;
    if(st.askText) run();
  },0);
  return '<section class="view">'+head(L().ask_t,'#/tools')+'<p class="muted">'+esc(L().ask_d)+'</p>'+body+'</section>';
}


/* ---------- المساعد الذكي (chat) ---------- */
var CHAT_API = 'https://ghars-assistant.elsayedi870.workers.dev/api/chat';
var CHAT_SUG = {
  ar:['ابني ٣ سنين بيعض لما يزعل','بنتي ٧ سنين مش عارفة تنظم وقت المذاكرة','ابني ١٢ سنة قافل باب أوضته ومش بيتكلم'],
  en:['My 3-year-old bites when upset','My 7-year-old cannot organise homework time','My 12-year-old shuts the door and will not talk']
};

function chatPicks(text){
  var words = String(text||'').toLowerCase().split(/[\s،,.!?؛:()]+/).filter(function(w){return w.length>2;});
  var scored = D.problems.map(function(p){
    var hay = (p.ar.t+' '+p.ar.s+' '+p.en.t+' '+p.en.s).toLowerCase();
    var sc = 0; words.forEach(function(w){ if(hay.indexOf(w)>=0) sc++; });
    return {p:p, s:sc};
  }).sort(function(a,b){ return b.s-a.s; });
  var picked = scored.filter(function(x){ return x.s>=2; }).slice(0,3);
  ['tantrums','screens','bedtime'].forEach(function(id){
    if(picked.length>=3) return;
    if(picked.some(function(x){ return x.p.id===id; })) return;
    var p = D.problems.filter(function(x){ return x.id===id; })[0];
    if(p) picked.push({p:p, s:0});
  });
  return picked.slice(0,3);
}

function chatFallbackHtml(title, note, text){
  return '<div class="cf-t">'+esc(title)+'</div><p class="muted small">'+esc(note)+'</p>'
    + chatPicks(text).map(function(x){ return cardLink('#/problem/'+x.p.id, x.p.emoji, T(x.p).t, T(x.p).s); }).join('');
}

function chatBubbleHtml(m){
  if(m.role === 'fallback'){
    return '<div class="bubble bot fallback">'+chatFallbackHtml(m.title, m.note, m.text)+'</div>';
  }
  var mine = m.role === 'user';
  return '<div class="bubble '+(mine?'me':'bot')+'">'+esc(m.text).replace(/\n/g,'<br>')+'</div>';
}

function viewChat(){
  state.chat = state.chat || [];
  var sugs = CHAT_SUG[state.lang].map(function(q){
    return '<button class="chip chat-sug" type="button" data-q="'+esc(q)+'">'+esc(q)+'</button>';
  }).join('');
  var body = '<div class="note chat-safety">'+esc(L().chat_safety)+'</div>'
    + '<div class="chat-wrap">'
    +   '<div class="chat-msgs" id="chatMsgs"></div>'
    +   '<div class="chat-sugs" id="chatSugs">'+sugs+'</div>'
    +   '<div class="chat-input"><textarea id="chatInput" rows="2" placeholder="'+esc(L().chat_ph)+'"></textarea>'
    +   '<button class="btn sm" id="chatSend">'+esc(L().chat_send)+'</button></div>'
    +   '<p class="muted small chat-privacy">'+esc(L().chat_privacy)+'</p>'
    + '</div>';
  setTimeout(initChat, 0);
  return '<section class="view">'+head(L().chat_t, '#/tools')+'<p class="muted">'+esc(L().chat_d)+'</p>'+body+'</section>';
}

function initChat(){
  var box = $('chatMsgs'), ta = $('chatInput'), btn = $('chatSend'), sugs = $('chatSugs');
  if(!box || !ta || !btn) return;

  function paint(){
    var out = '';
    if(!state.chat.length){
      out += '<div class="chat-hello">'+esc(L().chat_hello)+'</div>';
    }
    out += state.chat.map(chatBubbleHtml).join('');
    box.innerHTML = out;
    box.scrollTop = box.scrollHeight;
  }

  function busy(on){
    state.chatBusy = on;
    btn.disabled = !!on;
    ta.disabled = !!on;
  }

  function send(text){
    text = String(text || '').trim();
    if(!text || state.chatBusy) return;
    if(text.length > 1200) text = text.slice(0, 1200);
    state.chat.push({ role:'user', text:text });
    ta.value = '';
    paint();
    busy(true);
    box.innerHTML += '<div class="bubble bot typing">'+esc(L().chat_thinking)+'</div>';
    box.scrollTop = box.scrollHeight;

    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function(){ if(ctrl) ctrl.abort(); }, 30000);
    var hist = state.chat.slice(-7, -1).map(function(m){
      return { role: m.role === 'user' ? 'user' : 'model', text: m.text || '' };
    }).filter(function(m){ return m.text; });

    fetch(CHAT_API, {
      method:'POST',
      headers:{ 'Content-Type':'application/json' },
      body: JSON.stringify({ message:text, lang:state.lang, history:hist }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function(r){
      return r.json().catch(function(){ return { error:'bad_reply' }; });
    }).then(function(d){
      clearTimeout(timer);
      if(d && d.reply){
        state.chat.push({ role:'model', text:d.reply });
      } else if(d && (d.error === 'assistant_not_configured' || d.error === 'origin_not_allowed' || d.error === 'not_found')){
        state.chat.push({ role:'fallback', title:L().chat_rest, note:L().chat_rest_d, text:text });
      } else if(d && d.limited){
        state.chat.push({ role:'fallback', title:L().chat_limited, note:L().chat_rest_d, text:text });
      } else {
        state.chat.push({ role:'fallback', title:L().chat_rest, note:L().chat_rest_d, text:text });
      }
    }).catch(function(){
      clearTimeout(timer);
      state.chat.push({ role:'fallback', title:L().chat_err_t, note:L().chat_rest_d, text:text });
    }).then(function(){
      busy(false);
      paint();
      ta.focus();
    });
  }

  btn.onclick = function(){ send(ta.value); };
  ta.onkeydown = function(e){
    if(e.key === 'Enter' && !e.shiftKey){ e.preventDefault(); send(ta.value); }
  };
  if(sugs){
    sugs.querySelectorAll('.chat-sug').forEach(function(c){
      c.onclick = function(){ ta.value = c.getAttribute('data-q'); send(ta.value); };
    });
  }
  paint();
}

function viewTests(){
  return '<section class="view">'+head(L().test_t,'#/tools')+'<p class="muted">'+esc(L().test_d)+'</p>'
    + D.tests.map(function(t){ return cardLink('#/test/'+t.id, t.emoji, T(t).t, T(t).d); }).join('')
    + '</section>';
}

function viewTest(id){
  var t = D.tests.filter(function(x){return x.id===id;})[0];
  if(!t) return viewTests();
  var x = T(t);
  var body = '<div class="tool-form">' + x.questions.map(function(q,i){
      return '<div class="field"><label>'+esc(q)+'</label><div class="chips" style="padding-bottom:0">'
        + '<button class="chip tOpt" data-i="'+i+'" data-v="0">'+esc(L().opt0)+'</button>'
        + '<button class="chip tOpt" data-i="'+i+'" data-v="1">'+esc(L().opt1)+'</button>'
        + '<button class="chip tOpt" data-i="'+i+'" data-v="2">'+esc(L().opt2)+'</button>'
        + '</div></div>';
    }).join('') + '<button class="btn" id="tCalc">'+esc(L().test_result)+'</button></div><div id="tOut"></div>';
  setTimeout(function(){
    var ans = {};
    document.querySelectorAll('.tOpt').forEach(function(b){
      b.onclick = function(){
        var i=b.getAttribute('data-i');
        ans[i] = Number(b.getAttribute('data-v'));
        document.querySelectorAll('.tOpt[data-i="'+i+'"]').forEach(function(o){ o.classList.remove('on'); });
        b.classList.add('on');
      };
    });
    var c=$('tCalc');
    if(c) c.onclick = function(){
      var score = 0, answered = 0;
      Object.keys(ans).forEach(function(k){ score += ans[k]; answered++; });
      if(answered < x.questions.length){ toast(state.lang==='ar'?'جاوب على كل الأسئلة':'Answer every question'); return; }
      var band = x.bands.filter(function(b){ return score>=b.min && score<=b.max; })[0] || x.bands[x.bands.length-1];
      $('tOut').innerHTML = '<div class="preview"><h3>'+esc(L().test_result)+'</h3>'
        + '<div class="big-num">'+num(score)+' / '+num(x.questions.length*2)+'</div>'
        + '<p>'+esc(state.lang==='ar'?band.ar:band.en)+'</p></div>'
        + '<button class="btn ghost" onclick="location.reload()">'+esc(L().test_again)+'</button>';
      window.scrollTo(0, document.body.scrollHeight);
    };
  },0);
  return '<section class="view">'+head(x.t,'#/tests')+'<p class="muted">'+esc(x.d)+'</p>'+body+'</section>';
}

function viewActivities(){
  return '<section class="view">'+head(L().acts_t,'#/tools')+'<p class="muted">'+esc(L().acts_d)+'</p>'
    + D.activities.map(function(a){ return cardLink('#/activity/'+a.id, a.emoji, T(a).t, T(a).d); }).join('')
    + '</section>';
}

function viewActivity(id){
  var a = D.activities.filter(function(x){return x.id===id;})[0];
  if(!a) return viewActivities();
  var x = T(a);
  var cards = x.cards.map(function(c){ return '<div class="card" style="margin:0;text-align:center;padding:14px 8px;font-size:14px;line-height:1.6">'+esc(c)+'</div>'; }).join('');
  var grid = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0">'+cards+'</div>';
  var body = '<div class="preview"><p>'+esc(x.intro)+'</p>'+grid+'<p class="muted small">✂️ '+esc(L().act_cut)+'</p></div>'
    + '<button class="btn" id="actPrint">'+esc(L().act_print)+'</button>';
  setTimeout(function(){
    var b=$('actPrint');
    if(b) b.onclick = function(){ printBlock('<div class="card"><h2>'+esc('غرس — '+x.t)+'</h2><p>'+esc(x.intro)+'</p>'+grid+'</div>'); };
  },0);
  return '<section class="view">'+head(x.t,'#/activities')+'<p class="muted">'+esc(x.d)+'</p>'+body+'</section>';
}

function viewStories(){
  var url='https://elsayed1334.github.io/mamlakat-alhawadit/';
  return '<section class="view">'+head(L().stories_t,'#/tools')+'<p class="muted">'+esc(L().stories_d)+'</p>'
    + '<div class="card"><h3>'+esc(L().stories_open)+'</h3><p class="muted small">'+esc(state.lang==='ar'?'مملكة الحواديت — قصص مصورة بالعربي مع قراءة صوتية.':'Mamlakat al-Hawadit — illustrated Arabic stories with voice narration.')+'</p>'
    + '<a class="btn" href="'+url+'" target="_blank" rel="noopener">'+esc(L().stories_open)+' ↗</a></div>'
    + D.stories.map(function(s){ return '<div class="card"><div class="card-row"><div class="card-emoji">📖</div><div class="card-body"><div class="s">'+esc(T(s))+'</div></div></div></div>'; }).join('')
    + '</section>';
}

function viewWeek(){
  var W = window.WEEKPLAN; if(!W) return viewHome();
  var x = state.lang==='ar' ? W.ar : W.en;
  var key = 'ghars_week';
  var saved = {};
  try{ saved = JSON.parse(localStorage.getItem(key)||'{}'); }catch(e){ saved={}; }
  var done = saved.days || [];
  function body(){
    return '<div class="preview" style="margin-top:6px"><div class="big-num">'+num(done.length)+' / '+num(7)+'</div>'
      + x.days.map(function(d,i){
          var on = done.indexOf(i)>=0;
          return '<div class="card" style="margin:8px 0;padding:12px 14px;'+(on?'border:2px solid #1f7a3d;':'')+'">'
            + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">'
            + '<b>'+esc(d.d)+' — '+esc(d.theme)+'</b>'
            + '<button class="chip wCell '+(on?'on':'')+'" data-i="'+i+'" style="min-width:64px;height:40px">'+(on?'✓ '+esc(x.done):esc(x.done))+'</button></div>'
            + '<p style="margin:8px 0 4px">'+esc(d.task)+'</p>'
            + '<p class="muted" style="margin:0;font-size:13px">'+esc(d.why)+'</p></div>';
        }).join('')
      + '<p class="muted" style="font-size:13px">'+esc(x.tip)+'</p></div>'
      + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">'
      + '<button class="btn" id="wPrint">'+esc(x.print)+'</button>'
      + '<button class="btn ghost" id="wReset">'+esc(x.reset)+'</button></div>';
  }
  setTimeout(function(){
    function save(){ localStorage.setItem(key, JSON.stringify({days:done})); }
    document.querySelectorAll('.wCell').forEach(function(b){
      b.onclick = function(){
        var i = Number(b.getAttribute('data-i'));
        var k = done.indexOf(i);
        if(k>=0) done.splice(k,1); else done.push(i);
        save(); render();
      };
    });
    var p=$('wPrint'); if(p) p.onclick = function(){ window.print(); };
    var r=$('wReset'); if(r) r.onclick = function(){ done=[]; save(); render(); };
  },0);
  return '<section class="view">'+head(x.t,'#/tools')+'<p class="muted">'+esc(x.d)+'</p>'+body()+'</section>';
}
function viewHabit(){
  var st = state.tool;
  var saved = {};
  try{ saved = JSON.parse(localStorage.getItem('ghars_habit')||'{}'); }catch(e){ saved = {}; }
  st.habitId = saved.id || 'sleep';
  var done = saved.days || [];
  var startD = saved.start || null;
  var h = D.habits.filter(function(x){return x.id===st.habitId;})[0] || D.habits[0];
  function todayISO(){ var d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
  function dayLabel(i){
    if(!startD) return num(i+1);
    var p = startD.split('-');
    var d = new Date(Number(p[0]), Number(p[1])-1, Number(p[2]) + i);
    return num(i+1) + '<br><span style="font-size:9px;opacity:.65">' + num(d.getDate()) + '/' + num(d.getMonth()+1) + '</span>';
  }
  function streak(){
    var n=0; for(var i=0;i<21;i++){ if(done.indexOf(i)>=0) n++; else break; } return n;
  }
  var sn = streak();
  var msg = sn>=21 ? (state.lang==='ar'?'🎉 كملت ٢١ يوم — العادة بقت جزء من يومك.':'🎉 Twenty-one days complete.') :
            sn>=14 ? (state.lang==='ar'?'🔥 أسبوعين متصلين — فاضل أسبوع واحد.':'🔥 Two weeks straight, one to go.') :
            sn>=7  ? (state.lang==='ar'?'👏 أسبوع كامل متصل — كمّل.':'👏 A full week in a row.') : '';
  function grid(){
    var cells='';
    for(var i=0;i<21;i++){
      var on = done.indexOf(i)>=0;
      cells += '<button class="chip hCell '+(on?'on':'')+'" data-i="'+i+'" style="min-width:44px;height:52px;padding:2px;font-size:12px;line-height:1.15">'+(on?'✓':dayLabel(i))+'</button>';
    }
    return '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px">'+cells+'</div>';
  }
  var body = '<div class="tool-form"><div class="field"><label>'+esc(L().habit_pick)+'</label><select id="hSel">'
    + D.habits.map(function(x){ return '<option value="'+x.id+'" '+(x.id===st.habitId?'selected':'')+'>'+x.emoji+' '+esc(state.lang==='ar'?x.ar:x.en)+'</option>'; }).join('')
    + '</select></div></div>'
    + '<div class="preview"><h3>'+esc(L().habit_progress)+'</h3><div class="big-num" id="hProg">'+num(done.length)+' / '+num(21)+'</div>'
    + '<div id="hMsg" style="font-weight:700;color:#1f7a3d;min-height:20px;margin:4px 0 8px">'+esc(msg)+'</div>'
    + grid()+'</div>'
    + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">'
    + '<button class="btn ghost" id="hPrint">'+esc(state.lang==='ar'?'🖨️ طباعة المتابعة':'🖨️ Print the tracker')+'</button>'
    + '<button class="btn ghost" id="hReset">'+esc(L().habit_reset)+'</button></div>';
  setTimeout(function(){
    var sel=$('hSel');
    function save(){ localStorage.setItem('ghars_habit', JSON.stringify({id:st.habitId, days:done, start:startD})); }
    if(sel) sel.onchange = function(){ done=[]; startD=null; st.habitId=sel.value; save(); render(); };
    document.querySelectorAll('.hCell').forEach(function(b){
      b.onclick = function(){
        var i = Number(b.getAttribute('data-i'));
        if(!startD) startD = todayISO();
        var k = done.indexOf(i);
        if(k>=0) done.splice(k,1); else done.push(i);
        save(); render();
      };
    });
    var p=$('hPrint'); if(p) p.onclick=function(){ window.print(); };
    var r=$('hReset');
    if(r) r.onclick = function(){ done=[]; startD=null; save(); render(); };
  },0);
  return '<section class="view">'+head(L().habit_t,'#/tools')+'<p class="muted">'+esc(L().habit_d)+'</p>'+body+'</section>';
}

function viewWeek(){
  var W = window.WEEKPLAN; if(!W) return viewHome();
  var x = state.lang==='ar' ? W.ar : W.en;
  var key = 'ghars_week';
  var saved = {};
  try{ saved = JSON.parse(localStorage.getItem(key)||'{}'); }catch(e){ saved={}; }
  var done = saved.days || [];
  function body(){
    return '<div class="preview" style="margin-top:6px"><div class="big-num">'+num(done.length)+' / '+num(7)+'</div>'
      + x.days.map(function(d,i){
          var on = done.indexOf(i)>=0;
          return '<div class="card" style="margin:8px 0;padding:12px 14px;'+(on?'border:2px solid #1f7a3d;':'')+'">'
            + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">'
            + '<b>'+esc(d.d)+' — '+esc(d.theme)+'</b>'
            + '<button class="chip wCell '+(on?'on':'')+'" data-i="'+i+'" style="min-width:64px;height:40px">'+(on?'✓ '+esc(x.done):esc(x.done))+'</button></div>'
            + '<p style="margin:8px 0 4px">'+esc(d.task)+'</p>'
            + '<p class="muted" style="margin:0;font-size:13px">'+esc(d.why)+'</p></div>';
        }).join('')
      + '<p class="muted" style="font-size:13px">'+esc(x.tip)+'</p></div>'
      + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">'
      + '<button class="btn" id="wPrint">'+esc(x.print)+'</button>'
      + '<button class="btn ghost" id="wReset">'+esc(x.reset)+'</button></div>';
  }
  setTimeout(function(){
    function save(){ localStorage.setItem(key, JSON.stringify({days:done})); }
    document.querySelectorAll('.wCell').forEach(function(b){
      b.onclick = function(){
        var i = Number(b.getAttribute('data-i'));
        var k = done.indexOf(i);
        if(k>=0) done.splice(k,1); else done.push(i);
        save(); render();
      };
    });
    var p=$('wPrint'); if(p) p.onclick = function(){ window.print(); };
    var r=$('wReset'); if(r) r.onclick = function(){ done=[]; save(); render(); };
  },0);
  return '<section class="view">'+head(x.t,'#/tools')+'<p class="muted">'+esc(x.d)+'</p>'+body()+'</section>';
}
function viewHabit(){
  var st = state.tool;
  var saved = {};
  try{ saved = JSON.parse(localStorage.getItem('ghars_habit')||'{}'); }catch(e){ saved = {}; }
  st.habitId = saved.id || 'sleep';
  var done = saved.days || [];
  var h = D.habits.filter(function(x){return x.id===st.habitId;})[0] || D.habits[0];
  function grid(){
    var cells='';
    for(var i=0;i<21;i++){
      var on = done.indexOf(i)>=0;
      cells += '<button class="chip hCell '+(on?'on':'')+'" data-i="'+i+'" style="min-width:44px;height:44px;padding:0">'+(on?'✓':num(i+1))+'</button>';
    }
    return '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px">'+cells+'</div>';
  }
  var body = '<div class="tool-form"><div class="field"><label>'+esc(L().habit_pick)+'</label><select id="hSel">'
    + D.habits.map(function(x){ return '<option value="'+x.id+'" '+(x.id===st.habitId?'selected':'')+'>'+x.emoji+' '+esc(state.lang==='ar'?x.ar:x.en)+'</option>'; }).join('')
    + '</select></div></div>'
    + '<div class="preview"><h3>'+esc(L().habit_progress)+'</h3><div class="big-num" id="hProg">'+num(done.length)+' / '+num(21)+'</div>'+grid()+'</div>'
    + '<button class="btn ghost" id="hReset">'+esc(L().habit_reset)+'</button>';
  setTimeout(function(){
    var sel=$('hSel');
    if(sel) sel.onchange = function(){ done=[]; st.habitId=sel.value; save(); render(); };
    function save(){ localStorage.setItem('ghars_habit', JSON.stringify({id:st.habitId, days:done})); }
    document.querySelectorAll('.hCell').forEach(function(b){
      b.onclick = function(){
        var i = Number(b.getAttribute('data-i'));
        var k = done.indexOf(i);
        if(k>=0) done.splice(k,1); else done.push(i);
        save();
        var pr=$('hProg'); if(pr) pr.textContent = num(done.length)+' / '+num(21);
        b.classList.toggle('on');
        b.textContent = done.indexOf(i)>=0 ? '✓' : num(i+1);
      };
    });
    var r=$('hReset');
    if(r) r.onclick = function(){ done=[]; save(); render(); };
  },0);
  return '<section class="view">'+head(L().habit_t,'#/tools')+'<p class="muted">'+esc(L().habit_d)+'</p>'+body+'</section>';
}


/* ---------- newborn & age calculator ---------- */
function viewNewborn(){
  var n = T(D.newborn);
  return '<section class="view">'+head(n.t,'#/tools')+'<p class="muted">'+esc(n.d)+'</p>'
    + n.secs.map(function(x){ return '<div class="card"><h3>'+esc(x.h)+'</h3><p style="margin:0;font-size:14.8px">'+esc(x.p)+'</p></div>'; }).join('')
    + '<button class="btn ghost" onclick="window.print()">'+esc(L().print)+'</button></section>';
}

function g2h(gy,gm,gd){
  var jd = Math.floor((1461*(gy+4800+Math.floor((gm-14)/12)))/4) + Math.floor((367*(gm-2-12*Math.floor((gm-14)/12)))/12)
    - Math.floor((3*Math.floor((gy+4900+Math.floor((gm-14)/12))/100))/4) + gd - 32075;
  var l = jd - 1948440 + 10632;
  var n = Math.floor((l-1)/10631);
  l = l - 10631*n + 354;
  var j = Math.floor((10985-l)/5316)*Math.floor((50*l)/17719) + Math.floor(l/5670)*Math.floor((43*l)/15238);
  l = l - Math.floor((30-j)/15)*Math.floor((17719*j)/50) - Math.floor(j/16)*Math.floor((15238*j)/43) + 29;
  var m = Math.floor((24*l)/709);
  var d = l - Math.floor((709*m)/24);
  var y = 30*n + j - 30;
  return {y:y, m:m, d:d};
}

function viewAgeCalc(){
  var c = T(D.ageCalc);
  var body = '<div class="tool-form">'
    + '<div class="field"><label>'+esc(c.bd)+'</label><input id="acBd" type="date"></div>'
    + '<button class="btn sm" id="acGo">'+esc(c.calc)+'</button></div><div id="acOut"></div>';
  setTimeout(function(){
    var bd=$('acBd'), go=$('acGo');
    function run(){
      if(!bd || !bd.value){ toast(state.lang==='ar'?'اختار تاريخ الميلاد':'Pick a date of birth'); return; }
      var d0 = new Date(bd.value+'T00:00:00');
      var now = new Date();
      if(d0 > now){ toast(state.lang==='ar'?'التاريخ في المستقبل':'Date is in the future'); return; }
      var y = now.getFullYear()-d0.getFullYear();
      var m = now.getMonth()-d0.getMonth();
      var d = now.getDate()-d0.getDate();
      if(d<0){ m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
      if(m<0){ y--; m += 12; }
      var total = Math.floor((now-d0)/86400000);
      var next = new Date(now.getFullYear(), d0.getMonth(), d0.getDate());
      if(next < now) next = new Date(now.getFullYear()+1, d0.getMonth(), d0.getDate());
      var nd = Math.ceil((next-now)/86400000);
      var h = g2h(d0.getFullYear(), d0.getMonth()+1, d0.getDate());
      var hn = g2h(now.getFullYear(), now.getMonth()+1, now.getDate());
      var hy = hn.y-h.y - ((hn.m<h.m || (hn.m===h.m && hn.d<h.d)) ? 1 : 0);
      var html = '<div class="preview"><h3>'+esc(c.age)+'</h3>'
        + '<div class="big-num">'+num(y)+' '+esc(c.years)+' · '+num(m)+' '+esc(c.months)+' · '+num(d)+' '+esc(c.days)+'</div>'
        + '<div class="pv-item"><span class="pv-time">'+num(total)+'</span><span>'+esc(c.total)+'</span></div>'
        + '<div class="pv-item"><span class="pv-time">'+num(nd)+'</span><span>'+esc(c.next)+'</span></div>'
        + '<div class="pv-item"><span class="pv-time">'+num(hy)+'</span><span>'+esc(c.hijri)+'</span></div>'
        + '<p class="muted small" style="margin-top:10px">'+esc(c.note)+'</p></div>';
      $('acOut').innerHTML = html;
    }
    if(go) go.onclick = run;
    if(bd) bd.onchange = run;
  },0);
  return '<section class="view">'+head(c.t,'#/tools')+'<p class="muted">'+esc(c.d)+'</p>'+body+'</section>';
}


function viewGrowth(){
  var c = T(D.growth);
  var rows = [];
  try{ rows = JSON.parse(localStorage.getItem('ghars_growth')||'[]'); }catch(e){ rows = []; }
  function save(){ localStorage.setItem('ghars_growth', JSON.stringify(rows)); }
  function tableHtml(){
    if(!rows.length) return '<div class="note">'+esc(c.none)+'</div>';
    var first = rows[0];
    var body = rows.map(function(r,i){
      var dh = (r.h && first.h) ? (Number(r.h)-Number(first.h)) : '';
      var dw = (r.w && first.w) ? (Number(r.w)-Number(first.w)) : '';
      return '<tr><td>'+esc(r.d)+'</td><td>'+esc(r.h||'-')+'</td><td>'+esc(r.w||'-')+'</td><td>'+esc(r.head||'-')+'</td>'
        + '<td>'+(dh!==''?(dh>0?'+':'')+dh:'-')+'</td><td>'+(dw!==''?(dw>0?'+':'')+dw.toFixed(1):'-')+'</td>'
        + '<td><button class="copy-btn gDel" data-i="'+i+'">'+esc(c.del)+'</button></td></tr>';
    }).join('');
    var head = '<tr><th>'+esc(c.date)+'</th><th>'+esc(c.height)+'</th><th>'+esc(c.weight)+'</th><th>'+esc(c.head)+'</th><th>'+esc(c.change)+'</th><th>'+esc(c.change)+'</th><th></th></tr>';
    return '<table class="star-table">'+head+body+'</table>';
  }
  var body = '<div class="tool-form">'
    + '<div class="field"><label>'+esc(c.date)+'</label><input id="gD" type="date"></div>'
    + '<div class="check-grid">'
    +   '<div class="field"><label>'+esc(c.height)+'</label><input id="gH" type="number" step="0.1" inputmode="decimal"></div>'
    +   '<div class="field"><label>'+esc(c.weight)+'</label><input id="gW" type="number" step="0.1" inputmode="decimal"></div>'
    + '</div>'
    + '<div class="field"><label>'+esc(c.head)+'</label><input id="gHead" type="number" step="0.1" inputmode="decimal"></div>'
    + '<div class="field"><label>'+esc(c.note)+'</label><input id="gN" type="text" maxlength="60"></div>'
    + '<button class="btn sm" id="gAdd">'+esc(c.add)+'</button></div>'
    + '<div class="preview"><h3>'+esc(c.table)+'</h3><div id="gTable">'+tableHtml()+'</div></div>'
    + '<div class="note">'+esc(c.tip)+'</div>'
    + '<button class="btn" id="gPrint">'+esc(c.print)+'</button>';
  setTimeout(function(){
    var d=$('gD'), h=$('gH'), w=$('gW'), hd=$('gHead'), n=$('gN'), add=$('gAdd'), pr=$('gPrint');
    if(d && !d.value){ d.value = new Date().toISOString().slice(0,10); }
    function redraw(){
      $('gTable').innerHTML = tableHtml();
      document.querySelectorAll('.gDel').forEach(function(b){
        b.onclick = function(){ rows.splice(Number(b.getAttribute('data-i')),1); save(); redraw(); };
      });
    }
    if(add) add.onclick = function(){
      if(!h.value && !w.value && !hd.value){ toast(state.lang==='ar'?'اكتب قياس واحد على الأقل':'Enter at least one measurement'); return; }
      rows.push({d:(d&&d.value)||new Date().toISOString().slice(0,10), h:h.value, w:w.value, head:hd.value, n:n.value});
      rows.sort(function(a,b){ return a.d<b.d?-1:1; });
      save(); h.value=''; w.value=''; hd.value=''; n.value=''; redraw();
    };
    if(pr) pr.onclick = function(){ printBlock('<div class="card"><h2>'+esc('غرس — '+c.table)+'</h2>'+tableHtml()+'</div>'); };
    redraw();
  },0);
  return '<section class="view">'+head(c.t,'#/tools')+'<p class="muted">'+esc(c.d)+'</p>'+body+'</section>';
}


/* ---------- rewards & school ---------- */
function viewRewards(){
  var c = T(D.rewards);
  var body = c.bands.map(function(b){
    return '<div class="card"><h3>'+esc(b.age)+'</h3>'
      + '<p style="margin:6px 0 2px"><strong style="color:var(--good)">'+esc(c.cols.rewards)+'</strong></p>'+bullets(b.rewards)
      + '<p style="margin:6px 0 2px"><strong style="color:var(--pri)">'+esc(c.cols.conseq)+'</strong></p>'+bullets(b.conseq)
      + '<p style="margin:6px 0 2px"><strong style="color:var(--bad)">'+esc(c.cols.avoid)+'</strong></p>'+bullets(b.avoid)
      + '</div>';
  }).join('');
  return '<section class="view">'+head(c.t,'#/tools')+'<p class="muted">'+esc(c.d)+'</p>'+body
    + '<div class="note"><strong>'+esc(state.lang==='ar'?'قواعد سريعة':'Quick rules')+'</strong>'+bullets(c.rules)+'</div>'
    + '<button class="btn ghost" onclick="window.print()">'+esc(L().print)+'</button></section>';
}

function viewSchool(){
  var c = T(D.school);
  var days = L().week;
  var saved = {};
  try{ saved = JSON.parse(localStorage.getItem('ghars_tt')||'{}'); }catch(e){ saved = {}; }
  var periods = 7;
  var tt = '<table class="star-table"><tr><th>'+esc(c.day)+'</th>';
  for(var i=1;i<=periods;i++) tt += '<th>'+num(i)+'</th>';
  tt += '</tr>';
  days.forEach(function(d){
    tt += '<tr><td class="task">'+esc(d)+'</td>';
    for(var i=1;i<=periods;i++){
      var k = d+'-'+i;
      tt += '<td><input class="ttIn" data-k="'+esc(k)+'" value="'+esc(saved[k]||'')+'" style="width:100%;border:none;background:transparent;font-family:inherit;font-size:12px;text-align:center;padding:2px"></td>';
    }
    tt += '</tr>';
  });
  tt += '</table>';
  var hw = '<table class="star-table"><tr><th>'+esc(state.lang==='ar'?'المادة':'Subject')+'</th>'+L().weekShort.map(function(d){return '<th>'+esc(d)+'</th>';}).join('')+'</tr>'
    + (state.lang==='ar'?['عربي','إنجليزي','رياضيات','علوم','دراسات','قرآن']:['Arabic','English','Maths','Science','Social','Quran'])
      .map(function(sub){ return '<tr><td class="task">'+esc(sub)+'</td>'+days.map(function(){return '<td>☐</td>';}).join('')+'</tr>'; }).join('')
    + '</table>';
  var bag = '<div class="check-grid">'+c.bagItems.map(function(x){ return '<label class="check-item"><input type="checkbox">'+esc(x)+'</label>'; }).join('')+'</div>';
  var tpls = D.templates.map(function(t,i){
    var x = T(t);
    return '<div class="card"><h3>'+esc(x.s)+'</h3><p style="white-space:pre-line;font-size:14px;margin:6px 0">'+esc(x.b)+'</p>'
      + '<button class="copy-btn tCopy" data-i="'+i+'">'+esc(c.copy)+'</button></div>';
  }).join('');

  var body = '<h2>'+esc(c.tt)+'</h2><p class="muted small">'+esc(c.ttD)+'</p><div class="preview">'+tt+'</div>'
    + '<button class="btn" id="ttPrint">'+esc(c.print)+'</button>'
    + '<h2>'+esc(c.hw)+'</h2><p class="muted small">'+esc(c.hwD)+'</p><div class="preview">'+hw+'</div>'
    + '<button class="btn ghost" id="hwPrint">'+esc(c.print)+'</button>'
    + '<h2>'+esc(c.bag)+'</h2><p class="muted small">'+esc(c.bagD)+'</p><div class="card">'+bag+'</div>'
    + '<h2>'+esc(c.tpl)+'</h2><p class="muted small">'+esc(c.tplD)+'</p>'+tpls;
  setTimeout(function(){
    document.querySelectorAll('.ttIn').forEach(function(inp){
      inp.onchange = function(){
        var all = {};
        document.querySelectorAll('.ttIn').forEach(function(x){ if(x.value) all[x.getAttribute('data-k')] = x.value; });
        localStorage.setItem('ghars_tt', JSON.stringify(all));
      };
    });
    document.querySelectorAll('.tCopy').forEach(function(b){
      b.onclick = function(){
        var x = T(D.templates[Number(b.getAttribute('data-i'))]);
        if(navigator.clipboard) navigator.clipboard.writeText(x.b).then(function(){ toast(L().copied); });
      };
    });
    var t=$('ttPrint'), h=$('hwPrint');
    if(t) t.onclick = function(){ printBlock('<div class="card"><h2>'+esc('غرس — '+c.tt)+'</h2>'+tt+'</div>'); };
    if(h) h.onclick = function(){ printBlock('<div class="card"><h2>'+esc('غرس — '+c.hw)+'</h2>'+hw+'</div>'); };
  },0);
  return '<section class="view">'+head(c.t,'#/tools')+'<p class="muted">'+esc(c.d)+'</p>'+body+'</section>';
}


function viewIslam(){
  var c = T(D.islam);
  var body = '<h2>'+esc(c.prayer)+'</h2><div class="note">'+esc(c.prayerIntro)+'</div>'
    + '<div class="card"><h3>'+esc(state.lang==='ar'?'الوضوء':'Wudu')+'</h3>'+steps(c.wudu)+'</div>'
    + '<div class="card"><h3>'+esc(state.lang==='ar'?'خطوات الصلاة':'Prayer steps')+'</h3>'+steps(c.steps)+'</div>'
    + c.byAge.map(function(b){ return '<div class="card"><h3>'+esc(b.a)+'</h3><p style="margin:0">'+esc(b.p)+'</p></div>'; }).join('')
    + '<h2>'+esc(c.adhkarT)+'</h2>'+bullets(c.adhkar)
    + '<div class="card"><h3>'+esc(c.linkT)+'</h3><p class="muted small">'+esc(c.linkD)+'</p>'
    + '<a class="btn" href="https://elsayed1334.github.io/nour-allah/" target="_blank" rel="noopener">'+esc(c.open)+'</a></div>'
    + '<div class="note">'+bullets(c.tips)+'</div>';
  return '<section class="view">'+head(c.t,'#/tools')+'<p class="muted">'+esc(c.d)+'</p>'+body+'</section>';
}

/* ---------- router ---------- */
function render(){
  var r = parseHash();
  var html = '';
  switch(r.view){
    case 'home': html = viewHome(); break;
    case 'ages': html = viewAges(); break;
    case 'age': html = viewAge(r.id); break;
    case 'age-year': html = viewAgeYear(r.id); break;
    case 'problems': html = viewProblems(); break;
    case 'problem': html = viewProblem(r.id); break;
    case 'tools': html = viewTools(); break;
    case 'tool': html = viewTool(r.id); break;
    case 'articles': html = viewArticles(); break;
    case 'article': html = viewArticle(r.id); break;
    case 'faq': html = viewFaq(); break;
    case 'support': html = viewSupport(); break;
    case 'plan': html = viewPlan(); break;
    case 'ask': html = viewAsk(); break;
    case 'chat': html = viewChat(); break;
    case 'tests': html = viewTests(); break;
    case 'test': html = viewTest(r.id); break;
    case 'activities': html = viewActivities(); break;
    case 'activity': html = viewActivity(r.id); break;
    case 'stories': html = viewStories(); break;
    case 'habit': html = viewHabit(); break;
    case 'week': html = viewWeek(); break;
    case 'newborn': html = viewNewborn(); break;
    case 'age-calc': html = viewAgeCalc(); break;
    case 'growth': html = viewGrowth(); break;
    case 'rewards': html = viewRewards(); break;
    case 'school': html = viewSchool(); break;
    case 'islam': html = viewIslam(); break;
    case 'style': html = viewStyleQuiz(); break;
    case 'athkar': html = viewAthkar(); break;
    case 'vaccines': html = viewVaccines(); break;
    case 'emergency': html = viewEmergency(); break;
    case 'mothers': html = viewMothers(); break;
    case 'teen-tech': html = viewTeenTech(); break;
    case 'awkward': html = viewAwkward(); break;
    case 'father': html = viewFather(); break;
    case 'prophets': html = viewProphets(); break;
    case 'podcast': html = viewPodcast(); break;
    case 'challenge': html = viewChallenge(); break;
    case 'plan30': html = viewPlan30(); break;
    default: html = viewHome();
  }
  $('main').innerHTML = html;
  setNav(r.view==='age'?'ages':r.view==='problem'?'problems':['tool','test','activity','stories','habit','newborn','age-calc','growth','rewards','school','islam','chat','style','athkar','vaccines','emergency','mothers','teen-tech','awkward','father','prophets','podcast','challenge','plan30'].indexOf(r.view)>=0?'tools':r.view==='article'?'articles':r.view);
  window.scrollTo(0,0);
  // search bindings
  var hs = $('heroSearch');
  if(hs) hs.oninput = function(){ state.q = hs.value; if(hs.value.length>1) location.hash = '#/problems'; };
  var ps = $('probSearch');
  if(ps){
    ps.oninput = function(){ state.q = ps.value; render(); var el=$('probSearch'); if(el){ el.focus(); el.setSelectionRange(el.value.length, el.value.length); } };
  }
  document.querySelectorAll('.chip[data-cat]').forEach(function(c){
    c.onclick = function(){ state.cat = c.getAttribute('data-cat'); render(); };
  });
  document.querySelectorAll('.speak-btn').forEach(function(b){
    b.onclick = function(){ speakText(b.getAttribute('data-speak')); };
  });
  document.querySelectorAll('[data-share]').forEach(function(b){
    b.onclick = function(){ shareWhats(b.getAttribute('data-share')); };
  });
  document.querySelectorAll('.copy-btn').forEach(function(b){
    b.onclick = function(){
      var v = b.getAttribute('data-copy');
      if(navigator.clipboard){ navigator.clipboard.writeText(v).then(function(){ toast(L().copied); }); }
      else { var t=document.createElement('textarea'); t.value=v; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); toast(L().copied); }
    };
  });
}

/* ---------- theme ---------- */
function applyTheme(theme){
  document.documentElement.setAttribute('data-theme', theme);
  var b = $('themeBtn');
  if(b){
    b.innerHTML = theme === 'dark'
      ? '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6"/></g></svg>'
      : '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M20 14.2A8.4 8.4 0 0 1 9.8 4a8.6 8.6 0 1 0 10.2 10.2z" fill="currentColor"/></svg>';
    b.setAttribute('aria-label', state.lang === 'ar' ? (theme==='dark'?'الوضع النهاري':'الوضع الليلي') : (theme==='dark'?'Light mode':'Dark mode'));
  }
  var meta = document.querySelector('meta[name="theme-color"]');
  if(meta) meta.setAttribute('content', theme === 'dark' ? '#08130c' : '#0b5f28');
}
function initTheme(){
  var saved = localStorage.getItem('ghars_theme');
  var q = (location.search.match(/theme=(dark|light)/)||[])[1];
  var theme = saved || q || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  state.theme = theme;
  applyTheme(theme);
}

/* ---------- language ---------- */
function applyLang(){
  var l = state.lang;
  document.documentElement.lang = l;
  document.documentElement.dir = l==='ar' ? 'rtl' : 'ltr';
  $('langBtn').textContent = l==='ar' ? 'EN' : 'AR';
  if(typeof applyTheme === 'function' && state.theme) applyTheme(state.theme);
  $('brandSub').textContent = state.lang==='ar' ? 'دليل تربية الأطفال' : 'A parent\'s guide';
  ['home','ages','problems','tools','plan','articles','faq','support'].forEach(function(v){
    var a = $('nav'+v.charAt(0).toUpperCase()+v.slice(1));
    if(a) a.textContent = L()['nav_'+v];
  });
  $('footLine').textContent = L().footer_note;
  $('footSupport').textContent = L().nav_support;
  $('footFaq').textContent = L().nav_faq;
  $('footHome').textContent = L().nav_home;
  document.title = l==='ar'
    ? 'غرس GHARS — دليل تربية الأطفال: خطوة بخطوة وحلول للمشاكل'
    : 'Ghars GHARS — a parent\'s guide: step by step, with solutions';
}

/* ---------- init ---------- */
function init(){
  if(LANGS.indexOf(state.lang)<0) state.lang='ar';
  initTheme();
  applyLang();
  render();
  $('langBtn').onclick = function(){
    state.lang = state.lang==='ar' ? 'en' : 'ar';
    localStorage.setItem('ghars_lang', state.lang);
    applyLang(); render();
  };
  window.addEventListener('hashchange', function(){ render(); });
  var tb = $('themeBtn');
  if(tb) tb.onclick = function(){
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('ghars_theme', state.theme);
    applyTheme(state.theme);
  };
  $('year').textContent = new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded', init);


/* ================= إضافات: مشاركة وPDF وصوت ================= */
var SITE_URL = 'https://ghars.itqan-ifrs.com/';

function printView(){
  var v = document.querySelector('#main .view');
  if(!v){ window.print(); return; }
  printBlock('<div class="card">'+v.innerHTML+'</div>');
}
function shareWhats(title){
  var url = SITE_URL + (location.hash || '');
  var txt = title + '\n' + url + '\n' + (state.lang==='ar' ? 'غرس — دليل تربية الأطفال' : 'Ghars — a parent\'s guide');
  window.open('https://wa.me/?text='+encodeURIComponent(txt), '_blank', 'noopener');
}
function shareBar(title){
  var ar = state.lang==='ar';
  return '<div class="share-row">'
    + '<button class="btn ghost sm" data-share="'+esc(title)+'">📲 '+esc(ar?'مشاركة واتساب':'Share on WhatsApp')+'</button>'
    + '<button class="btn ghost sm" onclick="printView()">📄 '+esc(ar?'تحميل PDF':'Save as PDF')+'</button>'
    + '</div>';
}
function speakText(t){
  if(!('speechSynthesis' in window)){ toast(state.lang==='ar'?'الصوت مش مدعوم في المتصفح ده':'Audio is not supported in this browser'); return; }
  window.speechSynthesis.cancel();
  var u = new SpeechSynthesisUtterance(t);
  u.lang = state.lang==='ar' ? 'ar-SA' : 'en-US';
  u.rate = 0.92; u.pitch = 1;
  window.speechSynthesis.speak(u);
}
function speakBtn(text, label){
  return '<button class="btn ghost sm speak-btn" data-speak="'+esc(text)+'">🔊 '+esc(label)+'</button>';
}

/* ================= مرحلة العمر: مشاكل متوقعة ================= */
var STAGE_PROBLEMS = {
  'a0-2':['tantrums','bedtime','picky-eating','not-listening','habits'],
  'a3-5':['tantrums','defiance','screens','night-fears','shyness','public-meltdown'],
  'a6-9':['lying','homework','school-refusal','bullying-me','confidence','bedwetting','screens'],
  'a10-13':['homework','peer-pressure','screens','swearing','stealing','sadness'],
  'a14-18':['teen-withdraw','teen-phone','vaping','self-harm','peer-pressure','sadness']
};
function stageProblems(a){
  var ids = STAGE_PROBLEMS[a.id] || [];
  var ar = state.lang==='ar';
  var list = ids.map(function(id){
    var p = D.problems.filter(function(x){return x.id===id;})[0];
    return p ? cardLink('#/problem/'+p.id, p.emoji, T(p).t, T(p).s) : '';
  }).join('');
  if(!list) return '';
  return '<h2>'+esc(ar?'مشاكل متوقعة في السن ده وحلولها':'Expected problems at this age, with solutions')+'</h2>'+list;
}

/* ================= اختبار أسلوب التربية ================= */
function viewStyleQuiz(){
  var q = T(D.styleQuiz);
  var ar = state.lang==='ar';
  var body = '<div class="tool-form">' + q.qs.map(function(item,i){
      return '<div class="field"><label>'+num(i+1)+'. '+esc(item.q)+'</label><div class="chips" style="padding-bottom:0">'
        + '<button class="chip sOpt" data-i="'+i+'" data-v="A">'+esc(q.optA)+'</button>'
        + '<button class="chip sOpt" data-i="'+i+'" data-v="B">'+esc(q.optB)+'</button>'
        + '<button class="chip sOpt" data-i="'+i+'" data-v="C">'+esc(q.optC)+'</button>'
        + '</div></div>';
    }).join('') + '<button class="btn" id="sCalc">'+esc(ar?'شوف نتيجتي':'See my result')+'</button></div><div id="sOut"></div>';
  setTimeout(function(){
    var ans = {};
    document.querySelectorAll('.sOpt').forEach(function(b){
      b.onclick = function(){
        var i = b.getAttribute('data-i');
        ans[i] = b.getAttribute('data-v');
        document.querySelectorAll('.sOpt[data-i="'+i+'"]').forEach(function(o){ o.classList.remove('on'); });
        b.classList.add('on');
      };
    });
    var c = $('sCalc');
    if(c) c.onclick = function(){
      if(Object.keys(ans).length < q.qs.length){ toast(ar?'جاوب على كل المواقف':'Answer every situation'); return; }
      var count = {A:0,B:0,C:0};
      Object.keys(ans).forEach(function(k){ count[ans[k]]++; });
      var best = 'B';
      ['A','B','C'].forEach(function(k){ if(count[k] > count[best]) best = k; });
      var st = q.styles[best];
      var mix = 'A: '+num(count.A)+' · B: '+num(count.B)+' · C: '+num(count.C);
      $('sOut').innerHTML = '<div class="preview"><h3>'+esc(st.t)+'</h3>'
        + '<p>'+esc(st.d)+'</p>'
        + '<p class="muted small">'+esc(mix)+'</p>'
        + '<h3>'+esc(ar?'خطتك لأسبوع واحد':'Your one-week plan')+'</h3>'+steps(st.do)
        + '</div>'
        + '<div class="share-row"><button class="btn ghost sm" onclick="location.reload()">'+esc(ar?'أعد الاختبار':'Retake')+'</button></div>';
      window.scrollTo(0, document.body.scrollHeight);
    };
  },0);
  return '<section class="view">'+head(q.t,'#/tools')+'<p class="muted">'+esc(q.d)+'</p>'+body+'</section>';
}

/* ================= أذكار بصوت ================= */
function viewAthkar(){
  var ar = state.lang==='ar';
  var body = D.athkarSets.map(function(set){
    var x = T(set);
    var items = x.items.map(function(it){
      return '<div class="ath-item"><div class="ath-t">'+esc(it.t)+'</div><div class="ath-b">'+esc(it.b)+'</div>'
        + speakBtn(it.t+'. '+it.b, ar?'استمع':'Listen')+'</div>';
    }).join('');
    return '<h2>'+set.emoji+' '+esc(x.t)+'</h2><p class="muted small">'+esc(x.d)+'</p>'+items;
  }).join('');
  return '<section class="view">'+head(ar?'أدعية وأذكار للأطفال':'Prayers and remembrances for children','#/tools')
    + '<p class="muted">'+esc(ar?'اقرأها بصوت مع طفلك، أو دوس «استمع» يقراها لك. الأذكار بالتشكيل لتسهيل القراءة.':'Read them aloud with your child, or tap "Listen". The Arabic text is vowel-marked to make reading easier.')+'</p>'
    + shareBar(ar?'أذكار الأطفال — غرس':'Remembrances for children — Ghars')
    + body + '</section>';
}

/* ================= التطعيمات ================= */
function viewVaccines(){
  var v = T(D.vaccines);
  var ar = state.lang==='ar';
  var body = '<div class="tool-form"><div class="field"><label>'+esc(v.birthLbl)+'</label>'
    + '<input type="date" id="vacBirth"></div>'
    + '<button class="btn sm" id="vacCalc">'+esc(v.calc)+'</button></div><div id="vacOut"></div>'
    + '<button class="btn" onclick="printView()">'+esc(v.print)+'</button>'
    + '<div class="warn"><div class="lbl">⚠️</div>'+esc(v.warn)+'</div>'
    + '<h2>'+esc(ar?'نصايح':'Tips')+'</h2>'+bullets(v.tips);
  setTimeout(function(){
    var b = $('vacCalc');
    if(b) b.onclick = function(){
      var val = $('vacBirth').value;
      if(!val){ toast(ar?'اكتب تاريخ الميلاد':'Enter the date of birth'); return; }
      var birth = new Date(val+'T00:00:00');
      var now = new Date();
      var rows = v.rows.map(function(r){
        var d = new Date(birth.getTime());
        d.setMonth(d.getMonth()+r.m);
        var passed = d <= now;
        var ds = d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear();
        return {d:d, passed:passed, html:'<tr class="'+(passed?'past':'next')+'"><td>'+esc(r.ar)+'</td><td>'+esc(r.v)+'</td><td>'+esc(ds)+'</td></tr>'};
      });
      var next = rows.filter(function(r){ return !r.passed; })[0];
      $('vacOut').innerHTML = '<div class="preview">'
        + '<h3>'+esc(v.today)+'</h3>'
        + '<p>'+(next ? esc(next.d.getDate()+'/'+(next.d.getMonth()+1)+'/'+next.d.getFullYear()+' — '+v.rows[rows.indexOf(next)].ar+' — '+v.rows[rows.indexOf(next)].v) : esc(v.none))+'</p>'
        + '<h3>'+esc(v.rowsT)+'</h3>'
        + '<table class="vac-table"><thead><tr><th>'+esc(ar?'السن':'Age')+'</th><th>'+esc(ar?'التطعيم':'Vaccine')+'</th><th>'+esc(ar?'التاريخ':'Date')+'</th></tr></thead><tbody>'
        + rows.map(function(r){return r.html;}).join('') + '</tbody></table></div>';
    };
  },0);
  return '<section class="view">'+head(v.t,'#/tools')+'<p class="muted">'+esc(v.d)+'</p>'+shareBar(v.t)+body+'</section>';
}

/* ================= ماذا أفعل لو ================= */
function viewEmergency(){
  var e = T(D.emergency);
  var ar = state.lang==='ar';
  var body = '<div class="warn"><div class="lbl">🚨</div>'+esc(e.callout)+'</div>'
    + e.items.map(function(it){
      return '<div class="card em-card"><h3>'+it.emoji+' '+esc(it.t)+'</h3>'+steps(it.steps)
        + (it.danger ? '<div class="avoid"><div class="lbl">'+esc(ar?'روح الطوارئ فورًا لو':'Go to emergency now if')+'</div>'+bullets(it.danger)+'</div>' : '')
        + '</div>';
    }).join('');
  return '<section class="view">'+head(e.t,'#/tools')+'<p class="muted">'+esc(e.d)+'</p>'+shareBar(e.t)+body+'</section>';
}

/* ================= أقسام نصية عامة ================= */
function secCards(secs, ar){
  return secs.map(function(s){
    return '<div class="card"><h3>'+(s.emoji||'')+' '+esc(s.t)+'</h3>'
      + (s.pts?bullets(s.pts):'')
      + (s.danger?'<div class="avoid"><div class="lbl">'+esc(ar?'روح للطبيب فورًا لو':'See a doctor now if')+'</div>'+bullets(s.danger)+'</div>':'')
      + '</div>';
  }).join('');
}
function viewMothers(){
  var m = T(D.mothers), ar = state.lang==='ar';
  return '<section class="view">'+head(m.t,'#/tools')+'<p class="muted">'+esc(m.d)+'</p>'+shareBar(m.t)
    + secCards(m.secs, ar) + '<h2>'+esc(ar?'نصايح سريعة':'Quick notes')+'</h2>'+bullets(m.tips)+'</section>';
}
function viewTeenTech(){
  var m = T(D.teenTech), ar = state.lang==='ar';
  return '<section class="view">'+head(m.t,'#/tools')+'<p class="muted">'+esc(m.d)+'</p>'+shareBar(m.t)
    + secCards(m.secs, ar) + '<div class="note">'+bullets(m.rules)+'</div></section>';
}
function viewFather(){
  var m = T(D.father), ar = state.lang==='ar';
  return '<section class="view">'+head(m.t,'#/tools')+'<p class="muted">'+esc(m.d)+'</p>'+shareBar(m.t)
    + secCards(m.secs, ar) + '<h2>'+esc(ar?'خد بالك من':'Watch out for')+'</h2>'+bullets(m.tips)+'</section>';
}
function viewAwkward(){
  var m = T(D.awkward), ar = state.lang==='ar';
  var body = '<div class="note"><b>'+esc(ar?'القاعدة':'The rule')+':</b> '+esc(m.rule)+'</div>'
    + m.items.map(function(it){
      return '<div class="card"><h3>'+esc(it.t)+'</h3><p style="margin:0">'+esc(it.a)+'</p></div>';
    }).join('')
    + '<h2>'+esc(ar?'نصايح':'Tips')+'</h2>'+bullets(m.tips);
  return '<section class="view">'+head(m.t,'#/tools')+'<p class="muted">'+esc(m.d)+'</p>'+shareBar(m.t)+body+'</section>';
}
function viewProphets(){
  var m = T(D.prophets), ar = state.lang==='ar';
  var body = m.items.map(function(it){
    return '<div class="card"><h3>'+it.emoji+' '+esc(it.t)+'</h3><p>'+esc(it.s)+'</p>'
      + '<div class="note"><b>'+esc(ar?'الدرس':'The lesson')+':</b> '+esc(it.l)+'</div>'
      + speakBtn(it.t+'. '+it.s, ar?'استمع':'Listen')+'</div>';
  }).join('');
  return '<section class="view">'+head(m.t,'#/tools')+'<p class="muted">'+esc(m.d)+'</p>'+shareBar(m.t)+body
    + '<h2>'+esc(ar?'أسئلة بعد القصة':'Questions after the story')+'</h2>'+bullets(m.ask)
    + '<p class="muted small">'+esc(m.note)+'</p></section>';
}
function viewPodcast(){
  var p = T(D.podcast), ar = state.lang==='ar';
  var body = '<div class="note">🎧 '+esc(p.soon)+'</div>'
    + p.eps.map(function(e){
      return '<div class="card"><h3>'+num(e.n)+'. '+esc(e.t)+'</h3><p>'+esc(e.s)+'</p>'
        + speakBtn(e.t+'. '+e.s, p.play) + '</div>';
    }).join('');
  return '<section class="view">'+head(p.t,'#/tools')+'<p class="muted">'+esc(p.d)+'</p>'+shareBar(p.t)+body+'</section>';
}

/* ================= تحدي يومي ================= */
function viewChallenge(){
  var c = T(D.challenge), ar = state.lang==='ar';
  var saved = {};
  try{ saved = JSON.parse(localStorage.getItem('ghars_challenge')||'{}'); }catch(e){ saved = {}; }
  var dayIdx = Math.floor(Date.now()/86400000) % c.tasks.length;
  var todayKey = new Date().toISOString().slice(0,10);
  var doneToday = saved.last === todayKey;
  var points = saved.points || 0;
  var sticker = c.stickers[Math.min(c.stickers.length-1, Math.floor(points/10))];
  var body = '<div class="preview" style="text-align:center">'
    + '<div class="big-num">'+sticker+'</div>'
    + '<p class="muted small">'+esc(c.total)+': '+num(points)+' '+esc(c.points)+'</p>'
    + '<h3>'+esc(ar?'مهمة النهاردة':'Today\'s task')+'</h3>'
    + '<p style="font-size:18px;font-weight:800;margin:6px 0">'+esc(c.tasks[dayIdx])+'</p>'
    + '<button class="btn" id="chDone"'+(doneToday?' disabled':'')+'>'+(doneToday?'✅ '+esc(c.done):'+'+num(5)+' '+esc(c.points))+'</button>'
    + '</div>'
    + '<div class="share-row"><button class="btn ghost sm" onclick="printView()">'+esc(ar?'طباعة جدول التحدي':'Print the challenge chart')+'</button>'
    + '<button class="btn ghost sm" id="chReset">'+esc(c.reset)+'</button></div>'
    + '<h2>'+esc(ar?'كل مهام التحدي':'All challenge tasks')+'</h2>'
    + '<div class="card">'+steps(c.tasks)+'</div>';
  setTimeout(function(){
    var b = $('chDone');
    if(b) b.onclick = function(){
      saved.points = (saved.points||0) + 5; saved.last = todayKey;
      localStorage.setItem('ghars_challenge', JSON.stringify(saved));
      toast(ar?'+٥ نقاط 🎉':'+5 points 🎉'); render();
    };
    var r = $('chReset');
    if(r) r.onclick = function(){
      if(!confirm(ar?'تبدأ من جديد وتصفّر النقاط؟':'Start over and clear the points?')) return;
      localStorage.removeItem('ghars_challenge'); render();
    };
  },0);
  return '<section class="view">'+head(c.t,'#/tools')+'<p class="muted">'+esc(c.d)+'</p>'+body+'</section>';
}

/* ================= خطة ٣٠ يوم ================= */
function viewPlan30(){
  var p = T(D.plan30), ar = state.lang==='ar';
  var saved = {};
  try{ saved = JSON.parse(localStorage.getItem('ghars_plan30')||'{}'); }catch(e){ saved = {}; }
  var days = saved.days || {};
  var count = Object.keys(days).filter(function(k){return days[k];}).length;
  var weeks = p.weeks.map(function(w, wi){
    var grid = '';
    for(var d=0; d<7; d++){
      var k = String(wi*7+d);
      grid += '<button class="day-box'+(days[k]?' on':'')+'" data-day="'+k+'">'+num(d+1)+'</button>';
    }
    return '<div class="card"><h3>'+esc(w.t)+'</h3>'+bullets(w.pts)+'<div class="day-grid">'+grid+'</div></div>';
  }).join('');
  var body = '<div class="tool-form"><div class="field"><label>'+esc(p.pickLbl)+'</label>'
    + '<input id="p30beh" value="'+esc(saved.beh||'')+'" placeholder="'+esc(p.pickPh)+'"></div></div>'
    + '<div class="preview"><b>'+esc(ar?'التقدم':'Progress')+':</b> '+num(count)+' / '+num(28)
    + ' <span class="muted small">· '+esc(p.saved)+'</span></div>'
    + weeks
    + '<div class="share-row"><button class="btn ghost sm" onclick="printView()">'+esc(p.print)+'</button>'
    + '<button class="btn ghost sm" id="p30reset">'+esc(ar?'تصفير':'Reset')+'</button></div>';
  setTimeout(function(){
    document.querySelectorAll('.day-box').forEach(function(b){
      b.onclick = function(){
        var k = b.getAttribute('data-day');
        days[k] = !days[k];
        localStorage.setItem('ghars_plan30', JSON.stringify({beh:(saved.beh||''), days:days}));
        render();
      };
    });
    var inp = $('p30beh');
    if(inp) inp.oninput = function(){ saved.beh = inp.value; localStorage.setItem('ghars_plan30', JSON.stringify({beh:inp.value, days:days})); };
    var r = $('p30reset');
    if(r) r.onclick = function(){
      if(!confirm(ar?'تصفّر كل التقدم؟':'Clear all progress?')) return;
      localStorage.removeItem('ghars_plan30'); render();
    };
  },0);
  return '<section class="view">'+head(p.t,'#/tools')+'<p class="muted">'+esc(p.d)+'</p>'+shareBar(p.t)+body+'</section>';
}
})();
