/* حضن — بيانات الموقع (عربي/إنجليزي). Content data for Hodn. */
window.DATA = {};

DATA.cats = [
  {id:'behavior', ar:'السلوك', en:'Behaviour', emoji:'🧩'},
  {id:'sleep',    ar:'النوم',   en:'Sleep',     emoji:'🌙'},
  {id:'food',     ar:'الأكل',   en:'Eating',    emoji:'🍎'},
  {id:'emotions', ar:'المشاعر', en:'Emotions',  emoji:'💚'},
  {id:'school',   ar:'الدراسة', en:'School',    emoji:'📚'},
  {id:'screens',  ar:'الشاشات', en:'Screens',   emoji:'📱'},
  {id:'social',   ar:'العلاقات',en:'Social',    emoji:'🤝'},
  {id:'teen',     ar:'المراهقة',en:'Teens',     emoji:'🎧'},
  {id:'safety',   ar:'السلامة', en:'Safety',    emoji:'🛡️'},
  {id:'family',   ar:'الأسرة',  en:'Family',    emoji:'🏠'}
];

DATA.tips = [
  {ar:'الاتساق أهم من الشدة: قاعدة واحدة ثابتة أفضل من عشر قواعد متغيرة.', en:'Consistency beats severity: one rule you keep beats ten you change.'},
  {ar:'الطفل اللي بيتصرف أصعب وقت، هو اللي محتاجك أكتر وقت.', en:'The child who behaves the hardest is the one who needs you the most.'},
  {ar:'قول اللي عايزه، مش اللي مش عايزه: «امشي هنا» بدل «ماتجريش».', en:'Say what you want, not what you do not: "walk here" instead of "stop running".'},
  {ar:'الروتين بيقلل الصراع: الدماغ بترتاح لما تعرف اللي جاي.', en:'Routines cut conflict: the brain relaxes when it knows what comes next.'},
  {ar:'امدح الجهد مش الذكاء: «حاولت كتير» أقوى من «إنت شاطر».', en:'Praise effort, not intelligence: "you kept trying" beats "you are smart".'},
  {ar:'لما تغضب، اسكت ٦ ثواني قبل ما ترد.', en:'When you get angry, stay silent for six seconds before you answer.'},
  {ar:'الاستماع نص الحل: اسمع للآخر من غير ما تقاطع.', en:'Listening is half the fix: hear them out without interrupting.'},
  {ar:'الحدود من غير شرح بتتحول لصراع. اشرح مرة، وبعدها قول القاعدة بهدوء.', en:'Limits without explanation become fights. Explain once, then state the rule calmly.'},
  {ar:'العقاب بيوقف السلوك لحظيًا، لكن التعلّم بيجي من البديل اللي بتعلمهوله.', en:'Punishment stops behaviour for a moment; learning comes from the alternative you teach.'},
  {ar:'١٠ دقايق اهتمام كامل كل يوم أحسن من ساعة وأنت على الموبايل.', en:'Ten minutes of full attention daily beats an hour on your phone.'},
  {ar:'خلي الخطأ فرصة تعلّم مش محاكمة.', en:'Make mistakes a chance to learn, not a trial.'},
  {ar:'أطفالنا بيتعلموا من اللي بنعمله أكتر من اللي بنقوله.', en:'Children learn more from what we do than from what we say.'},
  {ar:'لو الاتفاق بين الوالدين مختلف، الطفل هيلعب على الفرق. اتفقوا بعيد عنه.', en:'If parents disagree, the child plays the gap. Agree away from them.'},
  {ar:'مدح محدد: «رتبت الكتب لوحدك» أحسن من «شاطر».', en:'Specific praise: "you tidied the books yourself" beats "good boy".'},
  {ar:'تجاهل ذكي للسلوك المزعج + انتباه للسلوك الحسن = تغيير أسرع.', en:'Planned ignoring of the annoying behaviour plus attention to the good one changes things faster.'},
  {ar:'الطفل اللي عنده كلمة في القرار، بيقاومه أقل.', en:'A child with a say in the decision resists it less.'},
  {ar:'وقت النوم أساس المزاج والدراسة — ابدأ من هناك.', en:'Bedtime drives mood and school. Start there.'},
  {ar:'متوعدش بحاجة مش هتعملها، حتى لو عشان تسكته دلوقتي.', en:'Never threaten what you will not do, even to get quiet now.'},
  {ar:'اسأل «إيه اللي حصل؟» بدل «ليه عملت كده؟».', en:'Ask "what happened?" instead of "why did you do that?".'},
  {ar:'الاعتذار للطفل لما تغلط بيعلمه إن الاعتذار قوة مش ضعف.', en:'Apologising to your child when you are wrong teaches that apologising is strength.'}
];

DATA.ages = [
{
  id:'a0-2', emoji:'🍼', range:[0,2], ageAr:'من الولادة لسنتين', ageEn:'Birth to 2 years',
  ar:{
    title:'أول سنتين: الأمان والارتباط',
    intro:'في أول سنتين الطفل بيبني إحساسه بالأمان من استجابتك. مش ممكن «تدلّع» طفل في السن ده: الاستجابة السريعة هي اللي بتخليه أهدأ وأقدر على الاستقلال بعدين.',
    normal:['البكاء هو لغته الأولى، وبيزيد في المساء (مغص) بدون سبب مرضي.','من ٦ لـ٩ شهور بيبدأ قلق الانفصال: يخاف من الغرباء ويزعل لما تبعد.','من سنة لسنتين بيقول «لا» ويكسر الحاجات: ده استكشاف مش عناد.','النوم بيتقطع في فترات النمو والتسنين.'],
    do:['استجب للبكاء بسرعة؛ الحمل والكلام الهادي أفضل من تركه «يتعلم».','روتين نوم ثابت: حمام دافئ، عشاء، حدوتة، نور خفيف، بنفس الترتيب كل يوم.','كلم طفلك وأنت بتعمل كل حاجة (تغيير الحفاض، الأكل): الكلام المباشر بيبني اللغة.','آمّن البيت بدل ما تقول «لأ» طول اليوم: أقفال، حواجز، بعّد الأغراض الخطرة.','امدح المحاولة: «حاولت لوحدك!».'],
    avoid:['العقاب البدني أو الصراخ: بيوقف السلوك لحظيًا وبيزيد القلق والعدوانية بعدين.','ترك الطفل يبكي طويلًا «عشان يتعلم» في أول سنة.','مقارنته بأطفال تانية في الكلام أو المشي.'],
    play:['«فين؟» — تغطية وشك بإيدك (peek-a-boo) لتقوية فكرة إنك موجود حتى لما هو مش شايفك.','سلة كنوز: علبة فيها ملاعق وأغطية آمنة للفم بدل ألعاب غالية.'],
    flags:['ما يبتسمش ولا يتابع بالعين في ٣ شهور.','ما يقعدش لوحده في ٩ شهور، أو ما يمشيش في ١٨ شهر.','ما يقولش أي كلمة في ١٦ شهر ولا جملة من كلمتين في سنتين.','بكاء مستمر لساعات أو رفض أكل مع وزن واقف: راجع الطبيب.']
  },
  en:{
    title:'The first two years: safety and attachment',
    intro:'In the first two years a child builds their sense of safety from your response. You cannot "spoil" a baby this age: fast, warm responses make a calmer child who separates more easily later.',
    normal:['Crying is their first language, and it peaks in the evening (colic) with no illness behind it.','From 6 to 9 months separation anxiety starts: fear of strangers and distress when you leave.','Between one and two they say "no" and break things: that is exploring, not defiance.','Sleep breaks up during growth spurts and teething.'],
    do:['Answer crying quickly; holding and a calm voice beat leaving them to "learn".','A fixed bedtime routine: warm bath, dinner, story, dim light, same order every night.','Talk through everything you do (nappy, feeding): direct talk builds language.','Childproof instead of saying "no" all day: locks, gates, dangerous things out of reach.','Praise the attempt: "you tried it yourself!".'],
    avoid:['Physical punishment or shouting: it stops the behaviour for a moment and raises anxiety and aggression later.','Leaving a baby under one to cry for long stretches to "learn".','Comparing them with other children over talking or walking.'],
    play:['Peek-a-boo, to strengthen the idea that you still exist when out of sight.','A treasure basket: a box of safe spoons and lids instead of expensive toys.'],
    flags:['No smiling or eye tracking by 3 months.','Not sitting alone by 9 months, or not walking by 18 months.','No words by 16 months, no two-word phrase by age two.','Hours of crying or refusing food with weight that is not rising: see a doctor.']
  }
},
{
  id:'a3-5', emoji:'🎨', range:[3,5], ageAr:'٣ – ٥ سنوات', ageEn:'3 – 5 years',
  ar:{
    title:'سن الحكي والخيال',
    intro:'طفلك في السن ده بيختبر الحدود عشان يعرف مين اللي بيحميه. الحدود الواضحة بتحسسه بالأمان، مش بتضايقه.',
    normal:['خيال واسع، أصدقاء وهميون، وكلام عن وحوش: طبيعي جدًا.','قصص مش حقيقية عن أحداث حصلت: خيال مش كذب بالمعنى الأخلاقي.','نوبات غضب عند التغيير أو الحرمان، وبتقل لما يحس إنه مفهوم.','بيقلد كل حاجة بتعملها، حتى طريقة كلامك في الزحمة.'],
    do:['اختار ٣ لـ٥ قواعد بس في البيت، وكررها بنفس الكلمات.','قول اللي عايزه بصيغة إيجابية: «امشي هنا» بدل «متجريش».','ادّيه اختيارين مقبولين: «تحب الأحمر ولا الأزرق؟» الاختيار بيقلل الصراع.','سمّي مشاعره: «إنت زعلان لأن اللعبة اتكسرت» — التسمية بتهدي.','قبل تغيير النشاط ادّيه تنبيه: «فاضل ٥ دقايق ونقفل التلفزيون».','اقرأ له ١٠ دقايق كل يوم، وخليه يحكي القصة بطريقته.'],
    avoid:['«شاطر» على كل حاجة: بيمدح النتيجة مش الجهد، وبيخلي الطفل محتاج تصفيق دايمًا.','التهديد بحاجات مش هتنفذها (هسيبك، مش هجيبلك حاجة للأبد).','إحراجه قدام الناس؛ صحّح على جنب بهدوء.'],
    play:['لعب الأدوار (دكتور/بقال): بيبني اللغة والتعاطف.','قص ولزق وألوان بدون نتيجة مطلوبة: ده اللي بيبني الإبداع.'],
    flags:['ما بيلعبش مع أطفال ولا بيتفاعل اجتماعيًا خالص.','كلامه غير مفهوم لغير أهله في سن ٤.','عدوانية متكررة بتأذي (عض/ضرب) بشكل يومي لأكثر من ٦ أسابيع.','رفض أكل شديد مع وزن واقف.']
  },
  en:{
    title:'The talking and imagining years',
    intro:'Your child is testing limits to find out who keeps them safe. Clear limits make them feel secure, not cramped.',
    normal:['A wide imagination, imaginary friends and talk of monsters: very normal.','Stories about things that did not happen: imagination, not moral lying.','Tantrums when a plan changes or they are denied, easing once they feel understood.','Copying everything you do, including how you talk in traffic.'],
    do:['Pick just 3 to 5 house rules and repeat them in the same words.','Say what you want in the positive: "walk here", not "stop running".','Offer two acceptable choices: "red or blue?" Choice cuts conflict.','Name feelings: "you are upset because the toy broke" — naming calms the brain.','Warn before a transition: "five minutes and the TV goes off".','Read for ten minutes a day, then let them retell it their way.'],
    avoid:['"Good boy" for everything: it praises the result, not the effort, and creates a need for applause.','Threats you will not carry out (I will leave you, you will never get anything).','Shaming in front of others; correct quietly on the side.'],
    play:['Role play (doctor, shopkeeper): builds language and empathy.','Cutting, sticking and colouring with no required result: that is what builds creativity.'],
    flags:['No play or contact with other children at all.','Speech unclear to people outside the family at age 4.','Daily hurting behaviour (biting, hitting) lasting more than six weeks.','Severe food refusal with weight that is not rising.']
  }
},
{
  id:'a6-9', emoji:'🎒', range:[6,9], ageAr:'٦ – ٩ سنوات', ageEn:'6 – 9 years',
  ar:{
    title:'سن المدرسة والقواعد',
    intro:'الطفل بيبني إحساسه بالكفاءة. أهم سؤال في دماغه: «أنا شاطر في إيه؟» — وواجبك تساعده يلاقي إجابة.',
    normal:['بيقارن نفسه بالآخرين ويزعل لو مش الأول.','بيخفي بعض الحقائق عشان يهرب من العقاب (مش بالضرورة كذب مرضي).','صداقات سريعة التغير وخصومات بتخلص في نفس اليوم.','حساسية للظلم والقواعد، وبيقول «ده مش عدل».'],
    do:['روتين ثابت للمدرسة والواجب: نفس الوقت ونفس المكان.','الواجب مسؤولية الطفل: ساعده في الترتيب، مش في الحل.','١٠ دقايق «وقت خاص» لكل طفل لوحده كل يوم.','علّمه يدافع عن نفسه بالكلام: «وقف، مش بحب كده».','شجعه على مهارة واحدة بيحبها بعيد عن الدرجات (رياضة، رسم، طبخ).','اسأله سؤال مفتوح: «إيه أحلى حاجة حصلت النهاردة؟».'],
    avoid:['ربط الحب بالدرجات: «أنا زعلان منك عشان جبت ٧».','المقارنة بأخوه أو بابن الجيران.','إنقاذه من كل مشكلة في المدرسة قبل ما يجرب يحلها.'],
    play:['لعبة تعاونية (بناء/ألغاز/طبخ) مش لازم فيها فايز وخاسر.','«حكاية بكلمتين»: ابدأ قصة وخليه يكملها.'],
    flags:['رفض المدرسة المتكرر بصداع أو مغص كل صباح.','تراجع مفاجئ في الدرجات أو انسحاب من الأصدقاء.','تبوّل ليلي جديد بعد سن ٦، أو انتكاسة بعد فترة جفاف.','خوف شديد من شخص معين أو رفض الكلام عن المدرسة.']
  },
  en:{
    title:'The school and rules years',
    intro:'Your child is building a sense of competence. The main question in their head is "what am I good at?" Your job is to help them find an answer.',
    normal:['Comparing themselves with others and feeling hurt at not being first.','Hiding some facts to dodge punishment (not necessarily real lying).','Fast-changing friendships, with quarrels that end the same day.','Sharp sense of fairness: "that is not fair".'],
    do:['A fixed school and homework routine: same time, same place.','Homework is the child\'s job: help with organising, not with answers.','Ten minutes of special time with each child alone, daily.','Teach them to stand up in words: "stop, I do not like that".','Support one skill they love outside grades (sport, drawing, cooking).','Ask an open question: "what was the best part of today?".'],
    avoid:['Tying love to grades: "I am upset because you got 70".','Comparing with a sibling or the neighbour\'s child.','Rescuing them from every school problem before they try.'],
    play:['A cooperative game (building, puzzles, cooking) with no winner or loser.','Story ping-pong: start a story and let them continue it.'],
    flags:['Repeated school refusal with a headache or stomach ache every morning.','A sudden drop in grades or withdrawal from friends.','New bedwetting after age 6, or a relapse after being dry.','Intense fear of a particular person, or refusing to talk about school.']
  }
},
{
  id:'a10-13', emoji:'🧭', range:[10,13], ageAr:'١٠ – ١٣ سنة', ageEn:'10 – 13 years',
  ar:{
    title:'قبل المراهقة: الاستقلال الأول',
    intro:'بيبدأ يسحب نفسه منك شوية عشان يبني شخصيته. لو شدّيت أكتر هيسحب أكتر — الحل إنك تفضل موجود من غير ما تخنقه.',
    normal:['خصوصية أكبر، باب مقفول، وسرية في المكالمات.','مزاج متقلب وحساسية عالية للنقد.','اهتمام كبير بالأصدقاء وشكل الجسم.','تحدّي الكلام والجدال في كل حاجة.'],
    do:['اتفق على قواعد الشاشات قبل الخلاف، واكتبها في ورقة.','وقت هادي معاه (مشي، سيارة): أحسن الكلام بيطلع في الحركة مش في جلسة رسمية.','اسمع من غير تصحيح فوري: «وبعدين؟».','اعرف أسماء أصحابه، وخلي بيتك البيت اللي أصحابه بيرتاحوا فيه.','علّمه مهارات عملية: فلوس، طبخ، تنظيم وقته.','خليه يتحمل نتيجة اختياراته الصغيرة بأمان.'],
    avoid:['التفتيش في هاتفه أو غرفته كأسلوب دائم.','السخرية من مشاعره أو من شكله.','قرارات من غير شرح: «عشان أنا قلت».'],
    play:['لعبة تنافسية بينكم (شطرنج، كوتشينة، بلايستيشن) — الضحك أثناء اللعب بيرجع العلاقة.','مشروع مع بعض: إصلاح حاجة، طبخة، أو زراعة.'],
    flags:['انسحاب كامل من الأسرة والأصدقاء لأكثر من أسبوعين.','تغير مفاجئ متطرف في الأكل أو النوم أو المظهر.','كلام عن الموت أو إيذاء النفس: تدخّل فورًا.','تدخين/فيب أو خمور أو هروب متكرر من المدرسة.']
  },
  en:{
    title:'Before the teens: the first independence',
    intro:'They start pulling away a little to build their own identity. Pull harder and they pull further. Stay available without gripping.',
    normal:['More privacy, a closed door, secrets in phone calls.','Mood swings and high sensitivity to criticism.','Strong interest in friends and in their body and looks.','Arguing and challenging everything you say.'],
    do:['Agree screen rules before the conflict and write them down.','Quiet time together (a walk, the car): the best talk happens while moving, not in a formal sit-down.','Listen without correcting at once: "and then?".','Know their friends\' names, and make your home the one friends relax in.','Teach practical skills: money, cooking, planning their time.','Let them carry the result of small choices, safely.'],
    avoid:['Searching their phone or room as a standing method.','Mocking their feelings or their looks.','Decisions with no explanation: "because I said so".'],
    play:['A competitive game together (chess, cards, console) — laughing while playing rebuilds the bond.','A project together: fixing something, a recipe, planting.'],
    flags:['Full withdrawal from family and friends for over two weeks.','An extreme sudden change in eating, sleep or appearance.','Talk of death or self-harm: step in immediately.','Smoking, vaping, alcohol, or repeated school absence.']
  }
},
{
  id:'a14-18', emoji:'🎧', range:[14,18], ageAr:'١٤ – ١٨ سنة', ageEn:'14 – 18 years',
  ar:{
    title:'المراهقة',
    intro:'المراهقة مش حرب. دماغه بيبني منطقة التخطيط والتحكم، وده بياخد سنين. دورك: سند وأمان وحدود قليلة واضحة، مش شرطي مرور.',
    normal:['رغبة قوية في الاستقلال والخصوصية.','تقلب مزاج حاد، سهر، ونوم متأخر.','حساسية عالية لرأي الأصدقاء، وتجربة شكل وملابس جديدة.','جدال وتحدي للسلطة.'],
    do:['اتفق على ٥ قواعد أساسية بس: السلامة، الوقت، الدراسة، الشغل المنزلي، الاحترام — واشرح «ليه».','اتكلم معاه كشخص كبير، واستشر رأيه في قرارات البيت.','خلي باب التواصل مفتوح: رد فعلك الغاضب بيقفل الباب.','اعرف أصحابه وأهلهم، وخليك حاضر بدون تحقيق.','علّمه إدارة فلوس حقيقية: مصروف ثابت + مسؤولية.','اتعامل مع الأخطاء كتعلّم: «إيه اللي هتعمله مختلف المرة الجاية؟».'],
    avoid:['المقارنة والتهديد بالطرد أو «هتبقى فاشل».','مراقبة كل خطوة (تطبيقات تتبع) بدون اتفاق.','مناقشة الخلافات قدام الناس أو في وسط المشكلة.'],
    play:['وقت مشترك أسبوعي بدون كلام عن الدراسة أو الفلوس.','خليه هو اللي يختار النشاط — حتى لو مش من اختيارك.'],
    flags:['إيذاء النفس أو حديث عن الانتحار: تدخّل فوري ومختص.','انقطاع عن الدراسة أو هروب من البيت.','عنف في البيت أو تهديد للآخرين.','علامات اكتئاب: حزن مستمر، فقدان شهية، فقدان الاهتمام بكل حاجة.']
  },
  en:{
    title:'The teenage years',
    intro:'Teenage years are not a war. Their brain is still building planning and self-control, and that takes years. Your role is safety, warmth and a few clear limits, not traffic policing.',
    normal:['A strong drive for independence and privacy.','Sharp mood swings, late nights, later sleep.','High sensitivity to friends\' opinions, and trying new looks.','Arguing and challenging authority.'],
    do:['Agree on just five core rules: safety, curfew, school, chores, respect, and explain the "why".','Talk to them as a young adult and ask their view on family decisions.','Keep the door open: an angry reaction closes it.','Know their friends and their parents, and be present without interrogating.','Teach real money management: a fixed allowance plus responsibility.','Treat mistakes as learning: "what will you do differently next time?".'],
    avoid:['Comparison and threats of throwing them out, or "you will fail".','Tracking every move (tracking apps) without agreement.','Discussing conflicts in front of others or in the heat of the moment.'],
    play:['One shared weekly time with no talk of school or money.','Let them choose the activity, even if it is not your pick.'],
    flags:['Self-harm or talk of suicide: immediate professional help.','Dropping out of school or running away from home.','Violence at home or threats to others.','Signs of depression: lasting sadness, lost appetite, losing interest in everything.']
  }
}
];

DATA.phrases = [
  {ar:{bad:'متجريش!', good:'امشي هنا جنبي.'}, en:{bad:'Stop running!', good:'Walk here next to me.'}},
  {ar:{bad:'إنت دايماً بتعمل كده.', good:'المرة دي عملت كذا، تحب نعملها إزاي بعد كده؟'}, en:{bad:'You always do this.', good:'This time you did X. How shall we do it next time?'}},
  {ar:{bad:'عيب! إنت كبير.', good:'الكبير بيساعد. تعالى نساعد سوا.'}, en:{bad:'Shame on you, you are big.', good:'Big kids help. Let us help together.'}},
  {ar:{bad:'اسكت خالص.', good:'مش هقدر أسمعك وإنت بتصرخ. لما تهدى أنا سامعك.'}, en:{bad:'Be quiet.', good:'I cannot hear you while you shout. When you calm down I am listening.'}},
  {ar:{bad:'ليه عملت كده؟', good:'إيه اللي حصل؟'}, en:{bad:'Why did you do that?', good:'What happened?'}},
  {ar:{bad:'إنت فاشل في الرياضة.', good:'الرياضة محتاجة تدريب. تحب نتدرب شوية كل يوم؟'}, en:{bad:'You are bad at sport.', good:'Sport takes practice. Want to practise a bit each day?'}},
  {ar:{bad:'مش هجيبلك حاجة أبدًا.', good:'اللعبة دي مش هنشتريها النهاردة. ممكن نكتبها في قايمة عيد ميلادك.'}, en:{bad:'You will never get anything.', good:'We are not buying that today. We can put it on your birthday list.'}},
  {ar:{bad:'إنت زي أخوك بالظبط.', good:'إنت مختلف عن أخوك، وكل واحد فيكم فيه حاجة حلوة.'}, en:{bad:'You are exactly like your brother.', good:'You are different from your brother, and each of you has something good.'}},
  {ar:{bad:'أنا زعلان منك.', good:'أنا زعلان من اللي حصل، ومش زعلان منك.'}, en:{bad:'I am upset with you.', good:'I am upset about what happened, not at you.'}},
  {ar:{bad:'اقفل الموبايل حالًا!', good:'فاضل ٥ دقايق ونقفل. تحب أنبهك تاني؟'}, en:{bad:'Turn that off now!', good:'Five minutes and we turn it off. Want me to remind you again?'}},
  {ar:{bad:'إنت كسول.', good:'الواجب ده تقيل عليك. نبدأ بأصغر سؤال؟'}, en:{bad:'You are lazy.', good:'This homework feels heavy. Shall we start with the smallest question?'}},
  {ar:{bad:'ماتعيطش، ده مش حاجة.', good:'تعالى هنا. واضح إن ده زعّلك كتير.'}, en:{bad:'Stop crying, it is nothing.', good:'Come here. That clearly upset you a lot.'}},
  {ar:{bad:'أنا قلت الكلام ده ١٠٠ مرة.', good:'يبدو إني محتاج أقولها بطريقة تسمعها. تعالى نتفق على طريقة.'}, en:{bad:'I have said this a hundred times.', good:'I clearly need to say it in a way you hear. Let us agree on a way.'}},
  {ar:{bad:'إنت مش بتفهم.', good:'خليني أشرح تاني بطريقة تانية.'}, en:{bad:'You do not understand.', good:'Let me explain again another way.'}},
  {ar:{bad:'الهدية دي عشان تسمع الكلام.', good:'الهدية دي عشان بحبك، مش شرط.'}, en:{bad:'This gift is so you obey.', good:'This gift is because I love you, with no conditions.'}},
  {ar:{bad:'إنت السبب في كل حاجة.', good:'إحنا الاتنين اتوترنا. نهدى ونتكلم.'}, en:{bad:'You are the cause of everything.', good:'We both got tense. Let us calm down and talk.'}},
  {ar:{bad:'اطلع برة من هنا.', good:'تعالى نقعد في مكان هادي شوية، وبعدها نتكلم.'}, en:{bad:'Get out of here.', good:'Let us sit somewhere quiet for a bit, then talk.'}},
  {ar:{bad:'دكتور هيديك إبرة لو ماكلتش.', good:'الأكل بيساعد جسمك يكبر. هنسيب الطبق، وتاكل لما تجوع.'}, en:{bad:'The doctor will give you a needle if you do not eat.', good:'Food helps your body grow. We will leave the plate; eat when you are hungry.'}},
  {ar:{bad:'إنت بتعمل كده عشان تغيظني.', good:'إنت محتاج حاجة، وأنا مش فاهمها. ساعدني أفهم.'}, en:{bad:'You do that to annoy me.', good:'You need something and I am missing it. Help me understand.'}},
  {ar:{bad:'كل الناس شاطرين إلا إنت.', good:'إنت شاطر في حاجات تانية. نشتغل على دي شوية.'}, en:{bad:'Everyone is good except you.', good:'You are good at other things. Let us work on this one a bit.'}},
  {ar:{bad:'ممنوع تزعل.', good:'من حقك تزعل. بس مش من حقك تضرب.'}, en:{bad:'You are not allowed to be upset.', good:'You are allowed to be upset. You are not allowed to hit.'}},
  {ar:{bad:'أنا هسيبك وامشي.', good:'أنا هنا، ومش هسيبك. بس لازم نقف دلوقتي.'}, en:{bad:'I will leave you here.', good:'I am here and I am not leaving. But we need to stop now.'}},
  {ar:{bad:'إنت صغير ومش فاهم.', good:'قول لي إنت فاهم إيه، وأنا أقولك أنا فاهم إيه.'}, en:{bad:'You are too young to understand.', good:'Tell me what you understood, and I will tell you what I understood.'}},
  {ar:{bad:'مش هسمعك غير لما تبطل عياط.', good:'أنا سامعك. خد نفس، وأنا مستني.'}, en:{bad:'I will not listen until you stop crying.', good:'I am listening. Take a breath, I am waiting.'}},
  {ar:{bad:'إنت بتكسر خاطري.', good:'أنا بحبك، وبتمنى لك الأحسن — وعشان كده بقول لأ.'}, en:{bad:'You break my heart.', good:'I love you and want the best for you, which is why I say no.'}},
  {ar:{bad:'ليه مش زي أختك؟', good:'كل واحد فيكم بيمشي بسرعته.'}, en:{bad:'Why are you not like your sister?', good:'Each of you moves at your own pace.'}},
  {ar:{bad:'أنا مشغول، بعدين.', good:'أنا مشغول ١٠ دقايق، وبعدها الوقت ليك.'}, en:{bad:'I am busy, later.', good:'I am busy for ten minutes, then the time is yours.'}},
  {ar:{bad:'متكلمش مع حد غريب أبدًا.', good:'لو حد غريب كلمك، ابعد وروح لأقرب شخص بيشتغل في المكان وقول له.'}, en:{bad:'Never talk to a stranger.', good:'If a stranger talks to you, step away and go to a person working there and tell them.'}},
  {ar:{bad:'الدرجات هي كل حاجة.', good:'الدرجات بتقيس حاجة واحدة بس. أنا بيهمّني إنك تحاول وتتعلم.'}, en:{bad:'Grades are everything.', good:'Grades measure one thing only. What matters to me is that you try and learn.'}},
  {ar:{bad:'إنت بتعمل كده زي أبوك.', good:'إحنا محتاجين نتكلم في الموضوع ده بهدوء.'}, en:{bad:'You are just like your father.', good:'We need to talk about this calmly.'}}
];

DATA.problems = [
{
 id:'tantrums', cat:'behavior', emoji:'😤', ageAr:'٢–٥ سنوات', ageEn:'2–5 yrs',
 ar:{t:'نوبات الغضب والعياط',s:'بيرمي نفسه على الأرض ويصرخ لما يسمع «لأ». ده مش سوء تربية: دماغه لسه بتتعلم تنظيم الانفعال.',
 why:['الجزء المسؤول عن ضبط الانفعالات لسه بيتكوّن، وده بياخد لحد سن ٦–٧.','الجوع أو التعب أو الانتقال المفاجئ من نشاط لنشاط بيولّع النوبة.','لما النوبة بتنجح في تحقيق الطلب، الطفل بيتعلم إنها وسيلة شغالة.'],
 plan:['اهدي إنت الأول: صوت واطي وجسم قريب. الصراخ بيزوّد النوبة.','أمّن المكان وبعّد اللي بيتكسر، وخليه يفضّض من غير خطبة.','سمّي اللي حاسس بيه: «إنت غضبان لأنك عايز اللعبة».','لما يهدى: حضن قصير، وبعدها القاعدة تتطبق زي ما هي.','علّمه بديل: «لما تزعل قول: أنا زعلان» أو اضرب المخدة.','النوبة ما بتحققش الطلب أبدًا، والكلام الهادي هو اللي بياخد اللي عايزه.'],
 say:['أنا هنا وهقعد جانبك لحد ما تهدى.','إنت زعلان. اللعبة مش هنشتريها النهاردة، وممكن نكتبها في القايمة.'],
 avoid:['الصراخ أو الضرب: بيوقف النوبة لحظة وبيطوّلها على المدى البعيد.','الاستسلام عشان يسكت: بيعلمه إن النوبة هي الوسيلة.'],
 when:['النوبات بتحصل ٥ مرات أو أكتر في اليوم لأكثر من ٦ أسابيع.','بيأذي نفسه أو غيره أو بيكسر حاجات بشكل متكرر.'],
 time:'التحسن عادة بيبدأ في ٢–٤ أسابيع مع رد ثابت من كل الكبار.'},
 en:{t:'Tantrums and meltdowns',s:'They throw themselves on the floor and scream at "no". This is not bad parenting: the brain is still learning to manage emotion.',
 why:['The part of the brain that controls emotion is still forming, and that takes until about age 6–7.','Hunger, tiredness, or a sudden switch from one activity to another sets it off.','If a tantrum works, the child learns it is a working method.'],
 plan:['Calm yourself first: low voice, close body. Shouting feeds the tantrum.','Make the place safe, move breakables away, and let them vent without a lecture.','Name the feeling: "you are angry because you want the toy".','When calm: a short hug, then the rule stays exactly as it was.','Teach a replacement: "when you are upset say: I am upset", or hit a pillow.','The tantrum never gets the thing; calm words do.'],
 say:['I am here and I will sit with you until you calm down.','You are upset. We are not buying it today, and we can write it on the list.'],
 avoid:['Shouting or hitting: it stops the tantrum for a moment and stretches it out over time.','Giving in to stop the noise: that teaches the tantrum is the way.'],
 when:['Five or more tantrums a day for more than six weeks.','They hurt themselves or others, or break things repeatedly.'],
 time:'Improvement usually starts in 2–4 weeks with a consistent response.'}
},
{
 id:'defiance', cat:'behavior', emoji:'🙅', ageAr:'٣–١٠ سنوات', ageEn:'3–10 yrs',
 ar:{t:'العناد ورفض الأوامر',s:'بتقول له حاجة يعمل عكسها. العناد في معظمه محاولة للتحكم في حياته، مش كراهية لك.',
 why:['الاستقلال حاجة طبيعية في النمو، و«لأ» أسهل طريقة يقول بيها «أنا موجود».','أوامر كثيرة ومتسرعة من غير تنبيه بتخليه يقاوم.','لما الجدال بياخد انتباهك، بيبقى مكسب في حد ذاته.'],
 plan:['قلّل الأوامر: بدل ٢٠ أمر في اليوم، اختار ٥ اللي بتفرق فعلًا.','ادّيه اختيارين مقبولين بدل أمر واحد: «تلبس قبل الفطار ولا بعده؟».','استخدم التنبيه بدل المفاجأة: «فاضل ٥ دقايق».','اسمع الاعتراض مرة، وبعدها نفّذ القاعدة بهدوء بدون مناقشة.','خليه يتحمل النتيجة الطبيعية بأمان: نسي الجاكيت = برد شوية.','امدح التعاون فورًا: «شكرًا إنك جيت أول ما ناديت».'],
 say:['عندك اختيارين، اختار واحد.','أنا سامع إنك مش عايز. القاعدة زي ما هي.'],
 avoid:['الجدال الطويل: كل دقيقة جدال بتقنعه إن العناد بيشتغل.','العقاب الجماعي أو سحب حاجات مش مرتبطة بالسلوك.'],
 when:['الرفض بيحصل في كل حاجة يوميًا وبيوقف البيت عن الحركة.','مع عدوانية أو تهديد أو كسر متعمد متكرر.'],
 time:'٣–٦ أسابيع مع تقليل الأوامر والثبات.'},
 en:{t:'Defiance and refusing instructions',s:'You say one thing and they do the opposite. Most defiance is a bid to control their own life, not a rejection of you.',
 why:['Independence is a normal part of development, and "no" is the easiest way to say "I am here".','Too many fast commands with no warning invite resistance.','When arguing gets your attention, it becomes a win in itself.'],
 plan:['Cut the commands: instead of twenty a day, pick the five that matter.','Offer two acceptable choices instead of one order: "dressed before or after breakfast?".','Warn instead of surprising: "five minutes left".','Hear the objection once, then carry out the rule calmly with no debate.','Let them carry a safe natural consequence: no jacket means feeling a bit cold.','Praise cooperation right away: "thank you for coming when I called".'],
 say:['You have two choices, pick one.','I hear that you do not want to. The rule stays the same.'],
 avoid:['Long arguments: every minute of arguing teaches that defiance works.','Group punishment, or taking away things unrelated to the behaviour.'],
 when:['Refusal happens with everything daily and stops the household functioning.','Alongside aggression, threats, or repeated deliberate breaking.'],
 time:'3–6 weeks with fewer commands and consistency.'}
},
{
 id:'lying', cat:'behavior', emoji:'🤥', ageAr:'٤–١٢ سنة', ageEn:'4–12 yrs',
 ar:{t:'الكذب',s:'بتكتشف إنه بيقول حاجات مش حقيقية. الكذب في السن ده غالبًا دفاع، مش انحراف: بيحمي نفسه من عقاب أو إحراج.',
 why:['خوف من العقاب: لو الصدق بيجيب مشكلة، الكذب أأمن.','خيال واسع في ٤–٦ سنوات، مش كذب أخلاقي.','بيقلّد كبار بيقولوا «قولهم إني مش موجود».'],
 plan:['فرّق بين الخيال والكذب: في الأول قول «دي حكاية حلوة» بدل «إنت كذاب».','قلّل الخوف: «لو قلت الحقيقة مش هزعق، هنشوف نحل المشكلة».','امدح الصدق حتى لو الغلط كبير: «شكرًا إنك قلت الحقيقة».','اسأل «إيه اللي حصل؟» بدل «إنت كذبت؟» — سؤال الاتهام بيجيب كذب.','متخليهوش يكسب من الكذب: راجع الحقائق بهدوء، من غير محاكمة.','كون قدوة: لو قلت «قولهم إني مش موجود»، هو هيتعلم إن الكذب عادي.'],
 say:['أنا مش هزعق. عايز أعرف الحقيقة عشان نساعد سوا.','شكرًا إنك قلت الحقيقة، ده كان شجاع.'],
 avoid:['تسميته «كذاب»: اللقب بيبقى سيناريو بيعيشه.','عقاب قاسي على الصدق: بيعلمه إن الصدق خطر.'],
 when:['الكذب مستمر مع أشياء مؤذية (سرقة، إيذاء) رغم التعامل الهادي.','بيخدع بشكل متعمد ومتكرر لأكثر من ٦ أشهر بدون أي تحسن.'],
 time:'٤–٨ أسابيع مع أمان من العقاب.'},
 en:{t:'Lying',s:'You catch them saying things that are not true. At this age lying is usually defence, not character: it protects them from punishment or shame.',
 why:['Fear of punishment: if honesty brings trouble, lying feels safer.','A rich imagination at 4–6, which is not moral lying.','Copying adults who say "tell them I am not here".'],
 plan:['Separate imagination from lying: early on say "that is a lovely story" rather than "you liar".','Lower the fear: "if you tell me the truth I will not shout, we will fix it together".','Praise honesty even when the mistake is big: "thank you for telling me the truth".','Ask "what happened?" instead of "did you lie?" — an accusation invites a lie.','Do not let lying pay: check the facts calmly, with no trial.','Model it: if you say "tell them I am out", they learn lying is normal.'],
 say:['I am not going to shout. I want the truth so we can sort it together.','Thank you for telling me the truth, that took courage.'],
 avoid:['Calling them a liar: the label becomes a script they live.','Harsh punishment for honesty: that teaches honesty is dangerous.'],
 when:['Lying continues alongside harmful acts (stealing, hurting) despite calm handling.','Deliberate, repeated deception for more than six months with no change.'],
 time:'4–8 weeks once honesty is safe.'}
},
{
 id:'stealing', cat:'behavior', emoji:'🫳', ageAr:'٤–١٠ سنوات', ageEn:'4–10 yrs',
 ar:{t:'أخذ أشياء مش من حقه',s:'رجعت من المدرسة بحاجة مش بتاعته، أو خد فلوس من الشنطة. التصرف ده بيتعالج بالفهم والإرجاع، مش بالفضيحة.',
 why:['في سن صغير مفاهيم «ملكي/ملكك» لسه بتتكوّن.','رغبة قوية في حاجة مش قادر يستنى للحصول عليها.','ممكن يكون بيدور على انتباه أو تعويض نقص في حاجة.'],
 plan:['اهدي واسأل بهدوء: «إيه حكاية الحاجة دي؟» بدل اتهام.','خليه يرجّع الحاجة بنفسه ويعتذر — الإرجاع هو التصحيح، مش العقاب.','علّمه الفرق بالعملي: «دي بتاعتك، دي بتاعت أخوك، نطلب الإذن قبل ما ناخد».','زوّد جرعة الاهتمام: سلوك الأخذ بيزيد لما الطفل حاسس إنه مش مرئي.','اتفق على طريقة للحصول على اللي عايزه: طلب، توفير، قايمة.','متسميهوش «حرامي»، سمّي السلوك: «أخدت حاجة مش بتاعتك».'],
 say:['الحاجة دي مش بتاعتك. هنرجعها سوا ونعتذر.','لو عايز حاجة، تعال نقول سوا إزاي نجيبها.'],
 avoid:['الفضيحة قدام الناس أو المدرسة: بتخليه يدافع عن نفسه بدل ما يتعلم.','التغاضي الكامل: بيعلمه إن الموضوع مش مهم.'],
 when:['الأخذ متكرر مع فلوس أو أشياء من البيت والمدرسة لأكثر من شهرين.','مع كذب دائم وعدم ندم، أو أخذ أشياء من ناس غرباء.'],
 time:'٢–٦ أسابيع مع إرجاع ومتابعة هادية.'},
 en:{t:'Taking things that are not theirs',s:'They come home with something that is not theirs, or take money from a bag. This is fixed with understanding and returning, not with public shame.',
 why:['At a young age the idea of "mine and yours" is still forming.','A strong want they cannot wait to satisfy.','It can be a bid for attention or a substitute for something missing.'],
 plan:['Stay calm and ask: "what is the story with this?" rather than accusing.','Have them return it themselves and apologise. Returning is the repair, not the punishment.','Teach the difference in practice: "this is yours, that is your brother\'s, we ask first".','Add attention: taking grows when a child feels unseen.','Agree a route to get what they want: ask, save, put it on a list.','Do not call them a thief; name the behaviour: "you took something that was not yours".'],
 say:['That is not yours. We will return it together and apologise.','If you want something, let us work out together how to get it.'],
 avoid:['Shaming in front of others or the school: it makes them defend themselves instead of learning.','Full tolerance: that teaches it does not matter.'],
 when:['Repeated taking of money or things at home and school for over two months.','Alongside constant lying and no remorse, or taking from strangers.'],
 time:'2–6 weeks with returning and calm follow-up.'}
},
{
 id:'sibling', cat:'family', emoji:'👧', ageAr:'٢–١٠ سنوات', ageEn:'2–10 yrs',
 ar:{t:'الغيرة والصراع بين الأخوات',s:'خناق يومي على كل حاجة، وغيرة من المولود الجديد. الصراع طبيعي، ودورك تحوّله لمهارة مش معركة تحكم فيها.',
 why:['كل طفل عايز نصيب كامل من اهتمامك، والمنافسة على المورد الأهم طبيعية.','المولود الجديد بياخد الاهتمام كله، والكبير بيحس إنه اتسرق منه.','لما بتدخل كقاضي في كل خناق، بيبقى الخناق وسيلة لجذبك.'],
 plan:['١٠ دقايق وقت خاص لكل طفل لوحده كل يوم — ده أقوى علاج للغيرة.','في الخلافات الصغيرة: «حلّوها بينكم، وأنا هنا لو محتاجين».','لو لازم تتدخل: عالج السلوك مش الطفل، ومتحاولش تعرف مين بدأ.','امدح لحظات التعاون بصوت مسموع: «شكرًا إنكم لعبتم سوا».','مع المولود: خلي الكبير «يساعد» بدور حقيقي، ومتقارنوش أبدًا.','متطلبش من الكبير إنه «يفهم» دائمًا لأنه أكبر.'],
 say:['إنتوا الاتنين زعلانين. ناخد نفس ونتكلم.','إنت ابني وعندك مكانك، حتى لو الوقت دلوقتي مشغول بالمولود.'],
 avoid:['«إنت الكبير لازم تتنازل»: بيبني غضب مكتوم.','المقارنة في المدح أو في القدرات.'],
 when:['عنف حقيقي ومتكرر بيسبب إصابات.','طفل بدأ ينسحب أو يرجع لسلوكيات طفولة (تبول، مص إصبع) بشكل مستمر.'],
 time:'تحسن ملحوظ في ٣–٦ أسابيع مع الوقت الخاص اليومي.'},
 en:{t:'Sibling jealousy and fighting',s:'Daily fights over everything, and jealousy of the new baby. Conflict is normal; your job is to turn it into a skill, not to referee every round.',
 why:['Every child wants a full share of your attention, and competing for the most important resource is normal.','A new baby takes all the attention, and the older child feels robbed.','When you judge every fight, fighting becomes the way to pull you in.'],
 plan:['Ten minutes of special time with each child alone, daily. It is the strongest cure for jealousy.','For small disputes: "sort it between you, I am here if you need me".','If you must step in, address the behaviour not the child, and do not hunt for who started it.','Praise cooperative moments out loud: "thank you for playing together".','With a new baby, give the older child a real helping role, and never compare them.','Do not always ask the older one to "understand" because they are bigger.'],
 say:['You are both upset. Let us take a breath and talk.','You are my son and you have your place, even when the baby needs me.'],
 avoid:['"You are older, give way": that builds quiet resentment.','Comparison in praise or ability.'],
 when:['Real violence, repeated, causing injuries.','A child withdrawing, or steadily returning to baby behaviour (wetting, thumb sucking).'],
 time:'Clear improvement in 3–6 weeks with daily special time.'}
},
{
 id:'picky-eating', cat:'food', emoji:'🍽️', ageAr:'٢–٨ سنوات', ageEn:'2–8 yrs',
 ar:{t:'الأكل الانتقائي',s:'بيرفض معظم الأكل، ومعاه أكل مكرر بس. الصراع على الأكل بيزوّد الرفض، مش بيقلله.',
 why:['الخوف من الجديد طبيعي في السن ده، وبيحتاج تعرّض متكرر (١٠–١٥ مرة) قبل القبول.','الضغط والتهديد والرشوة بيحوّلوا الأكل لمعركة سلطة.','الشبع من العصير واللبن والحلويات بين الوجبات بيقلل الجوع.'],
 plan:['قسّم المسؤولية: إنت بتقدم الأكل، وهو بيقرر ياكل قد إيه.','قدّم الجديد بجانب حاجة بيحبها، بحجم صغير جدًا، بدون إجبار.','قلل العصير واللبن بين الوجبات، وخلي الجوع الطبيعي يشتغل.','كلوا سوا على نفس الطربيزة بدون شاشة، وبدون تعليق على طبقه.','سيب الطبق ٢٠ دقيقة وبعدها ارفعه بهدوء بدون بديل.','شاركه في التحضير: الطفل اللي بيطبخ حاجة بيجرّبها أكتر.'],
 say:['الأكل على الطربيزة، وتاكل لما تجوع.','جرّب لمسة واحدة بس، مش لازم تاكل.'],
 avoid:['الإجبار أو التهديد («هتجوع»، «هحط لك إبرة»).','الرشوة بالحلويات: بيعلّمه إن الأكل الصحي عقاب.'],
 when:['الوزن واقف أو ناقص، أو الطفل بياكل أقل من ١٠ أنواع أكل.','قيء متكرر أو صعوبة بلع أو خوف شديد من الأكل.'],
 time:'التوسع في الأكل بياخد شهور، والصبر جزء من الخطة.'},
 en:{t:'Picky eating',s:'They refuse most food and eat only a short list. Fighting over food increases refusal rather than reducing it.',
 why:['Fear of new food is normal at this age and needs repeated exposure (10–15 tries) before acceptance.','Pressure, threats and bribes turn eating into a power struggle.','Juice, milk and sweets between meals kill real hunger.'],
 plan:['Split the responsibility: you provide the food, they decide how much to eat.','Offer something new next to something they like, in a tiny portion, with no forcing.','Cut juice and milk between meals and let normal hunger do its work.','Eat together at the table with no screens and no comments on their plate.','Leave the plate for 20 minutes, then remove it calmly with no substitute.','Get them involved in cooking: a child who helped make it tries it more.'],
 say:['Food is on the table; you eat when you are hungry.','Just touch it once, you do not have to eat it.'],
 avoid:['Forcing or threatening ("you will starve", "the doctor will inject you").','Bribing with sweets: that teaches healthy food is a punishment.'],
 when:['Weight is flat or falling, or they eat fewer than ten foods.','Repeated vomiting, trouble swallowing, or intense fear of food.'],
 time:'Variety grows over months; patience is part of the plan.'}
},
{
 id:'bedtime', cat:'sleep', emoji:'🌙', ageAr:'١–٨ سنوات', ageEn:'1–8 yrs',
 ar:{t:'رفض النوم والسهر',s:'كل ليلة معركة: بيقوم، بيطلب مية، بيعيّط. النوم بيحتاج روتين ثابت، مش أوامر.',
 why:['الانتقال من اللعب للنوم صعب على الدماغ من غير تدرّج وتنبيه.','الشاشة قبل النوم بتأخر الميلatonin وبتخلي النوم أخف.','كل «طلعة» بتحصل بعد النوم بتعلّمه إن الخروج ممكن.'],
 plan:['حدد وقت نوم ثابت حسب العمر (٧–٨م للصغار) وابدأ الروتين قبلها بـ٣٠ دقيقة.','روتين من ٤ خطوات بنفس الترتيب: حمام، بيجامة، حدوتة، نور خفيف.','قفل الشاشات قبل النوم بساعة على الأقل.','قاعدة «الطلعة الواحدة»: طلب واحد مسموح (مية/حمام)، وبعدها بيرجع بسرعة وبدون تفاوض.','لو خرج من السرير: رجّعه بهدوء بأقل كلام ممكن، كل مرة، بدون غضب.','صباح هادي ومكافأة على ليلة ناجحة بشكل غير مادي (ستيكر، اختيار الفطار).'],
 say:['دلوقتي وقت النوم. الحكاية وبعدها النور بيطفي.','أنا هنا. هقعد دقيقة وبعدها أخرج.'],
 avoid:['التهديد أو الصراخ قبل النوم: بيزوّد التوتر وبيأخر النوم.','النوم في سرير الأب والأم كل ليلة بدون خطة تدريجية.'],
 when:['الشخير الشديد أو توقف النفس أثناء النوم.','سهر مع تعب نهاري شديد وتراجع في المدرسة لأكثر من شهر.'],
 time:'الروتين بيبدأ يشتغل في ١–٢ أسبوع، والثبات هو المفتاح.'},
 en:{t:'Bedtime refusal and late nights',s:'Every night is a battle: getting up, asking for water, crying. Sleep needs a fixed routine, not orders.',
 why:['Moving from play to sleep is hard for the brain without a gradual wind-down and a warning.','Screens before bed delay melatonin and make sleep lighter.','Every "one more trip" after lights out teaches that getting up works.'],
 plan:['Set a fixed bedtime by age (7–8pm for younger children) and start the routine 30 minutes before.','A four-step routine in the same order: bath, pyjamas, story, dim light.','No screens for at least an hour before bed.','One-trip rule: one allowed request (water or toilet), then straight back with no negotiation.','If they leave the bed, walk them back calmly with as few words as possible, every time, no anger.','A calm morning and a non-material reward for a good night (sticker, choosing breakfast).'],
 say:['It is sleep time. Story, then lights out.','I am here. I will sit for a minute, then I go.'],
 avoid:['Threats or shouting at bedtime: that raises tension and delays sleep.','Sleeping in the parents\' bed every night with no gradual plan.'],
 when:['Loud snoring, or breathing that stops during sleep.','Late nights with heavy daytime tiredness and falling schoolwork for over a month.'],
 time:'A routine starts working in 1–2 weeks; consistency is the key.'}
},
{
 id:'night-fears', cat:'emotions', emoji:'👻', ageAr:'٣–٩ سنوات', ageEn:'3–9 yrs',
 ar:{t:'الخوف من الظلام والكوابيس',s:'بيخاف ينام لوحده، بيشوف وحوش، بيصحى بالليل مرعوب. الخوف في السن ده حقيقي جدًا في دماغه، ومش «دلع».',
 why:['الخيال بينمو أسرع من القدرة على التمييز بين الحقيقي والمتخيل.','أفلام أو حكايات أو أخبار سمعها بتتحول لمشاهد قبل النوم.','التوتر في البيت أو تغيير كبير (انتقال، مدرسة جديدة) بيطلع في صورة خوف ليلي.'],
 plan:['اسمعه من غير سخرية: «قول لي إيه اللي بيخوفك» — الاعتراف بالخوف أول خطوة.','ادّيه أدوات تحكم: كشاف صغير، لعبة حارسة، فحص الغرفة سوا مرة واحدة.','قلل المصادر: مفيش أفلام مخيفة أو حكايات مرعبة قبل النوم.','حضور متدرج: اقعد جانب السرير، وبعدها على الكرسي، وبعدها عند الباب — بخطوات صغيرة على أيام.','طمنه بالكلام مش بالمنطق: «إنت آمن، وأنا في الغرفة اللي جنبك».','لو صحى من كابوس: طمّنه، ومتسألوش عن تفاصيل الحلم في نص الليل.'],
 say:['إنت آمن. أنا هنا والغرفة آمنة.','الخوف بيجي وبيمشي. إحنا الاتنين هنطفي النور سوا.'],
 avoid:['«إنت كبير، مفيش وحوش»: بيسكته ومش بيطمنه.','السخرية أو الإجبار بالقوة على النوم في الضلمة.'],
 when:['الخوف بيمنع النوم لأكثر من شهر وبيلخبط المدرسة.','مع نوبات هلع، أو رجوع لسلوكيات طفولة بشكل مستمر.'],
 time:'بيخف تدريجيًا في ٢–٦ أسابيع مع تعرض لطيف وخطوات صغيرة.'},
 en:{t:'Fear of the dark and nightmares',s:'They are scared to sleep alone, see monsters, wake up terrified. This fear is real in their brain; it is not a fuss.',
 why:['Imagination grows faster than the ability to tell real from imagined.','Films, stories or news they heard turn into images at bedtime.','Tension at home or a big change (a move, a new school) surfaces as night fear.'],
 plan:['Listen without mockery: "tell me what scares you". Naming the fear is the first step.','Give them controls: a small torch, a guard toy, one shared check of the room.','Cut the sources: no scary films or stories before bed.','Gradual presence: sit by the bed, then on a chair, then at the door, in small steps over days.','Reassure with words, not logic: "you are safe, and I am in the next room".','After a nightmare: comfort them, and do not dig into the dream in the middle of the night.'],
 say:['You are safe. I am here and the room is safe.','Fear comes and goes. We will turn the light off together.'],
 avoid:['"You are big, there are no monsters": it silences them without soothing.','Mockery, or forcing them to sleep in the dark.'],
 when:['Fear blocks sleep for over a month and disrupts school.','Alongside panic attacks, or a steady return to baby behaviours.'],
 time:'It fades over 2–6 weeks with gentle exposure and small steps.'}
},
{
 id:'bedwetting', cat:'sleep', emoji:'🛏️', ageAr:'٤–١٠ سنوات', ageEn:'4–10 yrs',
 ar:{t:'التبول اللاإرادي',s:'بيفرش السرير بالليل وهو نايم. ده مش عناد ولا كسل: التحكم الليلي بيتأخر عند أطفال كتير لحد ٧–٨ سنوات.',
 why:['هرمون تقليل البول بالليل لسه مش ناضج عند بعض الأطفال.','النوم العميق جدًا بيخلي إشارة المثانة مش بتوصل.','الإمساك أو التوتر أو شرب سوائل كتير قبل النوم بيزيدوا الموضوع.'],
 plan:['طمّنه: «ده مش غلطك، جسمك لسه بيتعلم» — الخجل بيزوّد المشكلة.','قلل السوائل ساعة قبل النوم، وحمام إجباري قبل السرير.','شجعه يفرفش السرير بنفسه بهدوء بدون تعليق سلبي.','اعمل جدول ليالي جافة بنجوم، وامدح الليالي الناجحة.','راجع الإمساك مع الطبيب لو موجود — علاجه بيحل التبول أحيانًا.','استشارة طبيب بعد سن ٦ لو مستمر: في حلول فعّالة (منبه التبول، أدوية).'],
 say:['ده مش غلطك. نغير الملاءة سوا ونكمل.','جسمك بيتعلم، وكل أسبوع بيبقى أحسن.'],
 avoid:['العقاب أو السخرية أو الكلام قدام الأخوات.','الحرمان من السوائل طول اليوم (بيأذي الكلى ومش بيفيد).'],
 when:['مستمر بعد سن ٧ بدون أي تحسن، أو رجع بعد فترة جفاف طويلة.','مع ألم عند التبول، أو عطش شديد، أو تبول نهاري متكرر.'],
 time:'بيتحسن تدريجيًا على شهور؛ ١٥٪ من الأطفال بيتحسنوا شهريًا بدون تدخل.'},
 en:{t:'Bedwetting',s:'They wet the bed at night while asleep. This is not defiance or laziness: night control comes late for many children, up to age 7–8.',
 why:['The hormone that reduces night urine is not mature in some children.','Very deep sleep means the bladder signal does not arrive.','Constipation, stress, or lots of fluid before bed makes it worse.'],
 plan:['Reassure: "this is not your fault, your body is still learning". Shame makes it worse.','Cut fluids an hour before bed, and make a toilet trip before sleep non-negotiable.','Let them help change the sheet calmly, with no negative comment.','Use a dry-night star chart and praise the nights that work.','Check for constipation with a doctor; treating it sometimes ends the wetting.','See a doctor after age 6 if it continues: effective options exist (alarm, medication).'],
 say:['This is not your fault. We will change the sheet together and carry on.','Your body is learning, and every week gets better.'],
 avoid:['Punishment, teasing, or talking about it in front of siblings.','Restricting fluids all day (it harms the kidneys and does not help).'],
 when:['Continues past age 7 with no improvement, or returns after a long dry period.','With pain when urinating, extreme thirst, or frequent daytime urination.'],
 time:'It improves over months; about 15% of children improve each month without treatment.'}
},
{
 id:'habits', cat:'behavior', emoji:'👍', ageAr:'٢–٧ سنوات', ageEn:'2–7 yrs',
 ar:{t:'مص الأصابع وقضم الأظافر',s:'عادة بيعملها لما يكون متوتر أو ممل أو قبل النوم. العادات دي غالبًا بتهدي الطفل، ومقاومتها بالعقاب بتزوّدها.',
 why:['المص أو القضم بيقلل التوتر فعلًا عند الطفل (تنظيم ذاتي).','بتزيد وقت الملل أو الانتقال أو التعب.','الضغط والتنبيه المستمر بيخلّيها صراع وبيزيدها.'],
 plan:['متشدّش عليه في الأول: لاحظ متى بتحصل (وقت التوتر؟ النوم؟ التلفزيون؟).','عالج السبب: وقت هادي، حركة أكتر، تقليل التوتر قبل النوم.','استبدال: لعبة ضغط صغيرة أو كرة في الجيب لما إيده فاضية.','ذكّره بإشارة متفق عليها بدل «شيل صباعك» قدام الناس.','استخدم مكافآت على الأوقات الخالية، مش عقاب على العادة.','لو العادة أثرت على الأسنان، راجع طبيب أسنان.'],
 say:['إيدك فاضية؟ خد الكورة دي.','أنا شايف إنك متوتر. تحب نحكي شوية؟'],
 avoid:['الصراخ أو الضرب على الإيد أو ربط الإيد.','التنبيه قدام الناس: بيزوّد الإحراج والتوتر.'],
 when:['قضم شديد بيسبب جروح أو نزيف في الأصابع.','العادة مستمرة بعد سن ٧–٨ بشكل مكثف مع علامات قلق واضحة.'],
 time:'العادات دي بتخف تدريجيًا في ٤–١٢ أسبوع مع معالجة السبب.'},
 en:{t:'Thumb sucking and nail biting',s:'A habit they do when tense, bored, or before sleep. These habits usually calm the child, and fighting them with punishment increases them.',
 why:['Sucking or biting genuinely lowers tension (self-regulation).','They increase with boredom, transitions, or tiredness.','Pressure and constant reminders turn it into a battle and make it worse.'],
 plan:['Do not push at first: note when it happens (stress? sleep? TV?).','Treat the cause: quiet time, more movement, less tension before bed.','Substitute: a small squeeze toy or a ball in the pocket for idle hands.','Use an agreed signal instead of "take your finger out" in front of others.','Reward the free stretches, do not punish the habit.','If teeth are affected, see a dentist.'],
 say:['Are your hands free? Take this ball.','I can see you are tense. Want to talk for a bit?'],
 avoid:['Shouting, hitting the hand, or tying the hand.','Calling it out in front of others: that adds shame and tension.'],
 when:['Severe biting that causes sores or bleeding fingers.','The habit is intense and continues past age 7–8 with clear signs of anxiety.'],
 time:'These habits fade over 4–12 weeks once the cause is handled.'}
},
{
 id:'screens', cat:'screens', emoji:'📱', ageAr:'٤–١٥ سنة', ageEn:'4–15 yrs',
 ar:{t:'الشاشات والألعاب',s:'بيقفل على الموبايل ساعات، وبيعمل نوبة لما تطلب منه يقفل. المشكلة مش الشاشة نفسها، لكن غياب الاتفاق والقاعدة.',
 why:['الألعاب والفيديوهات مصممة عشان تخطف الانتباه وتدي مكافأة فورية.','الإغلاق المفاجئ بيحس إنه خسارة كبيرة، فالغضب رد طبيعي.','لما الشاشة بتبقى الوسيلة الوحيدة للترفيه، مفيش بديل يشدّه.'],
 plan:['اتفق على القاعدة واكتبها: وقت محدد في أيام الدراسة وأيام الأجازة.','استخدم مؤقت مسموع، وتنبيه ١٠ و٥ دقايق قبل الإغلاق.','ممنوع الشاشة قبل النوم بساعة، وممنوع في الأكل، وممنوع في غرفة النوم.','جهّز بديل قبل الإغلاق: لعبة، خروج، رياضة، طبخ سوا.','خلي القاعدة عليك إنت كمان: لو الأب على الموبايل طول الوقت، القاعدة مش مقنعة.','الغضب عند الإغلاق بيتعامل بهدوء: «فاضل دقيقتين، وبعدها بنقفل» ثم تنفيذ بدون تفاوض.'],
 say:['فاضل ٥ دقايق ونقفل. تحب نعمل إيه بعدها؟','القاعدة اللي اتفقنا عليها: ساعة في يوم المدرسة.'],
 avoid:['سحب الموبايل كعقاب مفاجئ بدون سابق اتفاق.','استخدام الشاشة كمكافأة دائمة لكل حاجة.'],
 when:['الشاشة بتمنع النوم والأكل والدراسة واللعب الحقيقي.','علامات إدمان: غضب شديد، كذب بشأن الوقت، انسحاب من كل حاجة تانية.'],
 time:'الاتفاق المكتوب بيشتغل في ٢–٤ أسابيع لو الكل ملتزم.'},
 en:{t:'Screens and gaming',s:'They stay on the phone for hours and explode when you ask them to stop. The problem is not the screen itself but the missing agreement and rule.',
 why:['Games and videos are built to grab attention and give instant reward.','A sudden switch-off feels like a big loss, so anger is a natural response.','When the screen is the only entertainment, nothing else pulls them.'],
 plan:['Agree the rule and write it down: set time on school days and on holidays.','Use a visible timer and give ten- and five-minute warnings before switching off.','No screens an hour before bed, not at meals, not in the bedroom.','Prepare the replacement before switch-off: a game, going out, sport, cooking together.','The rule applies to you too: a parent on the phone all evening makes the rule unconvincing.','Handle the anger calmly: "two minutes, then we switch off", then do it with no negotiation.'],
 say:['Five minutes and we switch off. What shall we do after?','Our agreed rule: one hour on a school day.'],
 avoid:['Confiscating the phone as a surprise punishment with no prior agreement.','Using screens as the standing reward for everything.'],
 when:['Screens are blocking sleep, food, school and real play.','Addiction signs: intense anger, lying about time, withdrawal from everything else.'],
 time:'A written agreement works in 2–4 weeks if everyone keeps to it.'}
},
{
 id:'not-listening', cat:'behavior', emoji:'🙉', ageAr:'٣–١٢ سنة', ageEn:'3–12 yrs',
 ar:{t:'«مش بيسمع الكلام»',s:'بتنادي عليه ٥ مرات وكأنك مش موجود. المشكلة غالبًا في طريقة الطلب وتوقيته، مش في أذنه.',
 why:['الطلب من أوضة تانية وسط لعبة مش هيتنفذ: الانتباه مش موجود.','طلبات كتير في اليوم بتخلي الدماغ تفلتر صوتك.','لما الطلب بيتكرر ٥ مرات وبعدها بتزعق، هو بيتعلم إن أول ٤ مرات مش جدية.'],
 plan:['اقرب منه، انزل لمستوى عينه، المس كتفه، وبعدها اتكلم جملة واحدة.','قول طلب واحد محدد: «هات الشنطة دلوقتي» بدل «جهز نفسك».','اسمع تأكيد: «قول لي إيه اللي هتعمله» — بيتأكد إنه سمع.','نفّذ اللي قلته: لو قلت هتشيل اللعبة، شيلها فعلًا بهدوء.','امنح وقت استجابة ١٠ ثواني قبل التكرار.','امدح الاستجابة السريعة في أول أسبوع بشكل واضح.'],
 say:['(اقرب واتكلم بهدوء) هات الشنطة دلوقتي لو سمحت.','قول لي إيه اللي هتعمله دلوقتي؟'],
 avoid:['الصراخ من أوضة تانية: بيعلّمه إن صوتك العالي بس هو الجدي.','تكرار الطلب ١٠ مرات بدون تنفيذ.'],
 when:['مش بيسمع ولا بيفهم الطلبات البسيطة، ومعاه تأخر لغوي واضح.','فقدان سمع متكرر أو مش بيستجيب لصوته باسمه من مسافة قريبة.'],
 time:'١–٣ أسابيع مع تقليل الطلبات والتنفيذ الثابت.'},
 en:{t:'"They never listen"',s:'You call five times and it is as if you are not there. The problem is usually how and when you ask, not their ears.',
 why:['A request from another room in the middle of a game will not land: attention is elsewhere.','Too many requests a day teach the brain to filter your voice.','If the request repeats five times and only shouting works, they learn the first four are not serious.'],
 plan:['Get close, come down to eye level, touch their shoulder, then say one sentence.','Give one specific instruction: "bring your bag now", not "get ready".','Get confirmation: "tell me what you are going to do" — that checks they heard.','Follow through: if you said the toy goes away, take it calmly.','Allow ten seconds to respond before repeating.','Praise fast response clearly for the first week.'],
 say:['(close, calm voice) Bring your bag now, please.','Tell me what you are doing now?'],
 avoid:['Shouting from another room: that teaches only the loud voice is serious.','Repeating a request ten times without following through.'],
 when:['They do not follow simple requests at all, with a clear speech delay.','Repeated hearing problems, or no response to their name from close by.'],
 time:'1–3 weeks with fewer requests and steady follow-through.'}
},
{
 id:'swearing', cat:'behavior', emoji:'🤬', ageAr:'٤–١٢ سنة', ageEn:'4–12 yrs',
 ar:{t:'الألفاظ النابية والصراخ',s:'سمع كلمة من المدرسة أو من فيديو وبدأ يكررها، أو بيصرخ وقت الغضب. رد فعلك القوي هو اللي بيحدد لو هتكمل ولا لأ.',
 why:['الكلمة الجديدة بتجيب رد فعل قوي، وده مكسب في حد ذاته.','بيقلّد أصحابه أو محتوى بيتفرج عليه.','وقت الغضب، الألفاظ بتبقى طريقة للتفريغ لما الكلمات مش كفاية.'],
 plan:['متديش رد فعل كبير أول مرة: هدوء + «الكلمة دي مش بنقولها في البيت» بجملة قصيرة.','علّمه بديل: «لما تغضب قول: أنا متضايق جدًا».','راجع المصدر: فيديوهات، أصحاب، أو كلام في البيت.','حاسب على السلوك مش على الكلمة: لو الكلمة اتقالت في إهانة لحد، في نتيجة متفق عليها.','إنت كمان: راقب كلامك وقت الزحمة والغضب.','لو الكلمة موجهة لك في خناق: متردش بنفس المستوى، وارجع للموضوع بعد ما تهدوا.'],
 say:['الكلمة دي مش بنقولها. لو غضبان قول: أنا متضايق.','إحنا مش بنشتم في البيت، حتى لما نختلف.'],
 avoid:['الضحك أو الانفعال المبالغ: الاتنين بيكرروا الكلمة.','العقاب على كل كلمة بشكل عشوائي.'],
 when:['الألفاظ مع إهانة متكررة وعدوانية تجاه الآخرين.','مع عنف أو تهديد أو سلوك تخريبي مستمر.'],
 time:'بتقل في ٢–٤ أسابيع لو الرد ثابت ومحايد.'},
 en:{t:'Swearing and shouting',s:'They heard a word at school or in a video and repeat it, or scream when angry. Your strong reaction decides whether it stays.',
 why:['A new word gets a big reaction, and that is a win in itself.','They copy friends or content they watch.','In anger, words are a release when language is not enough.'],
 plan:['Give no big reaction the first time: stay calm and say "we do not use that word in this house" in one short sentence.','Teach a replacement: "when you are angry say: I am really upset".','Check the source: videos, friends, or talk at home.','Deal with the behaviour, not just the word: if it insulted someone, there is an agreed consequence.','Watch your own language in traffic and anger.','If it is aimed at you in a fight, do not answer in kind; return to the subject once you are both calm.'],
 say:['We do not use that word. If you are angry say: I am upset.','We do not insult each other here, even when we disagree.'],
 avoid:['Laughing or overreacting: both reinforce the word.','Random punishment for every word.'],
 when:['Swearing comes with repeated insults and aggression towards others.','Alongside violence, threats, or ongoing destructive behaviour.'],
 time:'It fades in 2–4 weeks with a calm, consistent response.'}
},
{
 id:'shyness', cat:'social', emoji:'🫣', ageAr:'٣–١٢ سنة', ageEn:'3–12 yrs',
 ar:{t:'الخجل الشديد والانسحاب',s:'بيسكت في المناسبات، بيلتصق بيك، بيرفض يسلم على حد. الخجل مش عيب، لكن لو بيمنعه يعيش حياته فهو محتاج دعم.',
 why:['الحساسية للغرباء جزء من المزاج، وبيختلف من طفل لطفل.','التجارب المحرجة أو الضغط («سلم على عمك») بتزيد الانسحاب.','قلة التدريب على المواقف الاجتماعية بتخليها مخيفة.'],
 plan:['متسميهوش «خجول» قدامه: اللقب بيبقى هوية.','جهّزه قبل المناسبة: مين هيكون موجود، وإيه اللي ممكن يحصل.','ادّيه دور صغير: يوزع الشربات، يحمل الكيس — دور بيمنحه مكان.','متجبرهوش على السلام بالكلام: «لو مش عايز تسلم، ابتسم وكفي».','درّبه في مواقف صغيرة متكررة: طلب من الكاشير، سؤال بسيط.','امدح أي خطوة صغيرة: «طلبت لوحدك!».'],
 say:['إنت مش مضطر تتكلم، بس لازم تكون مؤدب.','أنا شايف إنك محتاج وقت. خد وقتك.'],
 avoid:['الإجبار أو التعليق قدام الناس («ده بيستخبى دايماً»).','المقارنة بأطفال اجتماعيين.'],
 when:['الانسحاب بيمنع المدرسة أو الأكل أو اللعب خالص لأكثر من شهر.','مع رعب واضح من الكلام قدام الناس ونوبات هلع.'],
 time:'بيتحسن على شهور مع تعرض لطيف متكرر بدون إجبار.'},
 en:{t:'Severe shyness and withdrawal',s:'They go silent at gatherings, cling to you, refuse to greet anyone. Shyness is not a flaw, but if it stops them living their life it needs support.',
 why:['Sensitivity to strangers is part of temperament, and children differ.','Embarrassing experiences or pressure ("say hello to your uncle") increase withdrawal.','Little practice in social situations makes them feel scary.'],
 plan:['Do not call them "shy" in front of them: the label becomes an identity.','Prepare them before an event: who will be there, what might happen.','Give a small role: hand out drinks, carry the bag. A role gives them a place.','Do not force a spoken greeting: "if you do not want to say hello, a smile is enough".','Practise in small repeated situations: ordering at a counter, asking a simple question.','Praise any small step: "you asked by yourself!".'],
 say:['You do not have to talk, but you do need to be polite.','I can see you need time. Take your time.'],
 avoid:['Forcing, or commenting in front of others ("he always hides").','Comparing with sociable children.'],
 when:['Withdrawal blocks school, eating or play entirely for over a month.','Alongside real fear of speaking in front of people and panic attacks.'],
 time:'It improves over months with repeated gentle exposure and no forcing.'}
},
{
 id:'bullying-me', cat:'social', emoji:'🛡️', ageAr:'٥–١٥ سنة', ageEn:'5–15 yrs',
 ar:{t:'طفلي بيتعرّض للتنمّر',s:'بييجي زعلان، أو بيمنع نفسه يروح المدرسة، أو حاجاته بتضيع. لازم تاخد الموضوع بجدية من أول مرة.',
 why:['التنمّر بيخلي الطفل يخاف يتكلم عشان مايتقالش عليه «وشاية» أو يخاف رد فعل الأهل.','الإحساس بالعزلة بيزيد لو الأهل قالوا «كبر دماغك».','أحيانًا بيفضل ساكت عشان يحمي نفسه أو لأنه مش فاهم إن ده تنمّر.'],
 plan:['اسمعه كامل بدون مقاطعة، وقول له بوضوح: «ده مش غلطك، وإحنا معاك».','سجّل التفاصيل: مين، إمتى، فين، مين شاف، وإيه اللي حصل — بالتاريخ.','اتواصل مع المدرسة بطلب رسمي: إيه اللي هيتعمل وإمتى، واطلب متابعة مكتوبة.','علّمه ردود قصيرة وحازمة: «مش هسمح لك تكلمني كده» + يبعد ويطلب مساعدة الكبير.','قوّي دايرته: أنشطة وناس بيحبوه، ومهارة بيتميز فيها.','لو فيه تهديد أو إيذاء جسدي أو تنمّر إلكتروني: احتفظ بالأدلة وارفع للأعلى (إدارة المدرسة/الجهات المختصة).'],
 say:['أنا مصدقك، وده مش غلطك.','إحنا هنحل الموضوع ده سوا، ومش هتكون لوحدك.'],
 avoid:['«كبر دماغك» أو «ده هزار»: بيسكته ويخليه لوحده.','الذهاب لتوبيخ الطفل المتنمر بنفسك: ممكن يزيد الخطر عليه.'],
 when:['في تهديد، إيذاء جسدي، أو صور/رسائل على الإنترنت.','الطفل بيرفض المدرسة أو بيعاني من قلق واكتئاب أو أعراض جسدية.'],
 time:'التحسن بيبدأ بعد خطوات واضحة في المدرسة + دعم في البيت في ٢–٤ أسابيع.'},
 en:{t:'My child is being bullied',s:'They come home upset, refuse school, or things keep going missing. Take it seriously from the first time.',
 why:['Bullying makes children afraid to speak, fearing they will be called a snitch or face your reaction.','Feeling alone grows if parents say "just ignore it".','Sometimes they stay quiet to protect themselves, or because they do not realise it is bullying.'],
 plan:['Listen fully without interrupting, and say clearly: "this is not your fault, and we are with you".','Record the details: who, when, where, who saw, what happened, with dates.','Contact the school formally: what will be done and when, and ask for written follow-up.','Teach short firm responses: "I will not let you talk to me like that", then move away and get an adult.','Widen their circle: activities and people who like them, and one skill they shine in.','If there are threats, physical harm or online bullying: keep evidence and escalate (school leadership, authorities).'],
 say:['I believe you, and this is not your fault.','We will sort this together; you are not alone in it.'],
 avoid:['"Ignore it" or "it is just a joke": that silences them and leaves them alone.','Confronting the other child yourself: that can put your child at more risk.'],
 when:['There are threats, physical harm, or images and messages online.','Your child refuses school, or shows anxiety, depression or physical symptoms.'],
 time:'Improvement starts after clear school action plus home support, in 2–4 weeks.'}
},
{
 id:'bullying-kid', cat:'social', emoji:'😠', ageAr:'٥–١٥ سنة', ageEn:'5–15 yrs',
 ar:{t:'طفلي هو اللي بيتنمّر',s:'المدرسة اتصلت، أو عرفت إنه بيضايق طفل تاني. الخبر صعب، لكن التصرف الصح بيبدأ بالاستماع مش بالعقاب الفوري.',
 why:['التنمّر غالبًا وسيلة للقوة أو الانتماء لما الطفل حاسس بالضعف أو العزلة.','بيقلّد نماذج شافها (في البيت، في الألعاب، في المحتوى).','قلة مهارة التعامل مع الغضب أو الإحباط بتخليه يتصرف بالعدوان.'],
 plan:['استمع له من غير صراخ: «إيه اللي حصل من وجهة نظرك؟»','قول القاعدة بوضوح: «إحنا مش بنأذي حد، مهما كان السبب».','اتفق مع المدرسة على خطة واضحة، وخليه يتحمل نتيجة غير مؤذية (اعتذار، إصلاح الضرر).','دور على السبب: هل هو نفسه بيتنمّر عليه؟ هل عنده صعوبة في قراءة المواقف الاجتماعية؟','علّمه مهارات: «قول لأ»، «ابعد»، «اطلب مساعدة»، وإدارة الغضب.','راقب محتواه وأصحابه، وزوّد وقت إيجابي معاه.'],
 say:['إحنا مش بنأذي حد. إيه اللي خلاك تعمل كده؟','هتصلح اللي عملته، وأنا هساعدك تعمل ده.'],
 avoid:['الضرب أو الإهانة كرد على التنمّر: بيعلمه إن القوة هي الحل.','التكذيب الفوري: «مستحيل ابني يعمل كده» — بيقفل باب الحقيقة.'],
 when:['عدوان جسدي متكرر أو تهديد أو تنمّر جماعي.','مع سلوك تخريبي في البيت والمدرسة وعدم ندم.'],
 time:'تحسن في ٤–٨ أسابيع مع خطة واضحة ومتابعة.'},
 en:{t:'My child is the one bullying',s:'The school called, or you found out they are harassing another child. It is hard news, but the right response starts with listening, not instant punishment.',
 why:['Bullying is often a route to power or belonging when a child feels weak or isolated.','They copy models they have seen (at home, in games, in content).','Poor skills for handling anger or frustration push them into aggression.'],
 plan:['Listen without shouting: "what happened, from your side?"','State the rule clearly: "we do not hurt anyone, whatever the reason".','Agree a clear plan with the school, and let them carry a non-harmful consequence (apology, repairing the harm).','Look for the cause: are they being bullied too? Do they struggle to read social situations?','Teach skills: say no, walk away, get help, and manage anger.','Watch their content and friends, and increase positive time with them.'],
 say:['We do not hurt anyone. What made you do that?','You will repair what you did, and I will help you do it.'],
 avoid:['Hitting or humiliating them as a response to bullying: that teaches force is the answer.','Instant denial: "my child would never" closes the door on the truth.'],
 when:['Repeated physical aggression, threats, or group bullying.','Alongside destructive behaviour at home and school with no remorse.'],
 time:'Improvement in 4–8 weeks with a clear plan and follow-up.'}
},
{
 id:'school-refusal', cat:'school', emoji:'🏫', ageAr:'٥–١٢ سنة', ageEn:'5–12 yrs',
 ar:{t:'رفض المدرسة',s:'الصبح بقى معركة: مغص، صداع، عياط عند الباب. رفض المدرسة إشارة إن في حاجة في المدرسة أو في البيت محتاجة تتظبط.',
 why:['خوف من موقف محدد: امتحان، مدرس، طفل بيتنمّر، حمام المدرسة.','قلق الانفصال: الخوف من البعد عن الأم أو البيت.','تغيير كبير: مدرسة جديدة، مولود جديد، انتقال بيت.'],
 plan:['اسأل عن التفاصيل بهدوء: «إيه أصعب حاجة في يومك في المدرسة؟»','شوف المدرسة: مدرس الفصل، المرشد، هل في مشكلة مع طفل معين.','رجّعه للمدرسة بأسرع وقت وبخطوات صغيرة: يوم كامل، أو نص يوم مع خطة واضحة.','روتين صباح هادي: تحضير الليلة اللي قبلها، ونوم كفاية.','امنحه شيئًا يرجع له: صديق يلاقيه، نشاط بيحبه، مسؤولية صغيرة في الفصل.','متسيبوش في البيت أسبوع كامل: الغياب الطويل بيصعّب الرجوع.'],
 say:['أنا عارف إن الصبح صعب. إحنا هنروح سوا وإحنا متفقين.','إيه أصعب حاجة في المدرسة؟ عايزني أساعد إزاي؟'],
 avoid:['«خلاص خد يوم أجازة» كل مرة: بيثبت الرفض.','التهديد أو الإهانة عند الباب.'],
 when:['الرفض مستمر أكثر من أسبوعين رغم التعامل مع السبب.','مع نوبات هلع، أو أعراض جسدية حقيقية (قيء، ألم شديد)، أو انسحاب كامل.'],
 time:'الرجوع التدريجي بيشتغل في ١–٣ أسابيع مع خطة مشتركة مع المدرسة.'},
 en:{t:'School refusal',s:'Mornings became a battle: stomach ache, headache, crying at the gate. Refusal signals something at school or at home that needs fixing.',
 why:['Fear of a specific situation: an exam, a teacher, a child who bullies, the school toilets.','Separation anxiety: fear of being away from mum or home.','A big change: a new school, a new baby, moving house.'],
 plan:['Ask for detail calmly: "what is the hardest part of your school day?"','Check with the school: class teacher, counsellor, any problem with a particular child.','Return them as soon as possible in small steps: a full day, or a half day with a clear plan.','A calm morning routine: prepare the night before, enough sleep.','Give them a reason to go back: a friend to meet, an activity they like, a small classroom job.','Do not keep them home for a full week: long absence makes returning harder.'],
 say:['I know mornings are hard. We will go together and we have a plan.','What is the hardest part? How can I help?'],
 avoid:['"Take a day off" every time: that cements the refusal.','Threats or humiliation at the gate.'],
 when:['Refusal continues over two weeks despite handling the cause.','With panic attacks, real physical symptoms (vomiting, severe pain), or full withdrawal.'],
 time:'A gradual return works in 1–3 weeks with a shared plan with the school.'}
},
{
 id:'homework', cat:'school', emoji:'📚', ageAr:'٦–١٥ سنة', ageEn:'6–15 yrs',
 ar:{t:'الواجبات والمماطلة الدراسية',s:'الواجب بياخد ٣ ساعات، وبيماطل لحد ما يزعل. المماطلة غالبًا مش كسل: عقبة أو خوف من الفشل.',
 why:['الواجب بيحس إنه أكبر منه، فبيأجله عشان يهرب من الإحساس.','مفيش روتين أو مكان ثابت، والانتباه بيتبدد.','الخوف من الغلط أو من رد فعل الأهل بيوقف البداية.'],
 plan:['وقت ومكان ثابتين للواجب، وتخلصه قبل اللعب عشان مايبقاش صراع.','قسّم الواجب لأجزاء صغيرة: ١٥–٢٠ دقيقة + ٥ راحة.','ابدأ بأسهل سؤال عشان يكسر الجمود.','إنت جانب مساعد مش حلّال: «إيه الخطوة الأولى؟» بدل ما تحل بنفسك.','شيل المشتتات: موبايل بعيد، تلفزيون مقفول.','امدح الجهد والالتزام بالوقت، مش الدرجة بس.'],
 say:['نبدأ بـ١٥ دقيقة وبعدها راحة.','إيه أول خطوة؟ أنا هنا لو احتجت.'],
 avoid:['الجلوس معه ساعتين كل يوم: بيعلّمه الاعتماد عليك.','العقاب على كل غلطة في الواجب.'],
 when:['صعوبة واضحة في القراءة أو الكتابة أو الحساب رغم المحاولة.','الواجب بيتحول لعياط يومي وكراهية للمدرسة لأكثر من شهر.'],
 time:'الروتين بيقلل الصراع في ٢–٣ أسابيع.'},
 en:{t:'Homework and procrastination',s:'Homework takes three hours and ends in tears. Procrastination is usually not laziness: it is a block or a fear of failing.',
 why:['The task feels bigger than them, so they delay to escape the feeling.','No fixed routine or place, and attention scatters.','Fear of mistakes or of your reaction stops them starting.'],
 plan:['A fixed time and place, finished before play so it is not a fight.','Break it into small parts: 15–20 minutes, then a five-minute break.','Start with the easiest question to break the freeze.','Be a helper, not a solver: "what is the first step?" instead of doing it.','Remove distractions: phone away, TV off.','Praise effort and keeping to the time, not only the grade.'],
 say:['We start with 15 minutes, then a break.','What is the first step? I am here if you need me.'],
 avoid:['Sitting with them for two hours daily: that teaches dependence.','Punishing every mistake in the homework.'],
 when:['Clear difficulty with reading, writing or maths despite effort.','Homework becomes daily crying and dislike of school for over a month.'],
 time:'A routine cuts the conflict in 2–3 weeks.'}
},
{
 id:'confidence', cat:'emotions', emoji:'🌱', ageAr:'٤–١٤ سنة', ageEn:'4–14 yrs',
 ar:{t:'ضعف الثقة بالنفس',s:'بيقول «أنا مش شاطر»، بيخاف يجرب حاجة جديدة، وبيستسلم بسرعة. الثقة مش كلام حلو: بتتبني من تجارب نجاح صغيرة.',
 why:['المدح العام («إنت شاطر») بيعمل اعتماد على رأي الآخرين مش ثقة حقيقية.','تجارب فشل متكررة بدون دعم بتخليه يخاف يجرب.','المقارنة بأخ أو صديق بتخليه يحس إنه أقل.'],
 plan:['امدح الجهد والخطوات: «جربت ٣ طرق لحد ما نجحت».','ادّيه مسؤوليات حقيقية في البيت على قد سنه: ثقة = «أنا بعمل حاجة مهمة».','خليه يجرب حاجات جديدة بأقل تدخل منك، وخليه يغلط.','علّمه جملة داخلية: «لسه مش عارف، مش إني مش هعرف».','قلل المقارنة تمامًا، واذكر نقاط قوته بالاسم.','احكيله قصص عن أخطاء عملتها إنت واتعلمت منها.'],
 say:['إنت لسه بتتعلم، وده مش عيب.','أنا فخور إنك حاولت، خلينا نشوف الخطوة الجاية.'],
 avoid:['المدح المبالغ اللي مش حقيقي: الطفل بيحس بالكذب.','الإصلاح الفوري لكل غلطة: بيعلّمه إنه مش قادر.'],
 when:['حديث دائم عن كره نفسه أو إنه «فاشل» لأكثر من شهر.','انسحاب من كل الأنشطة مع حزن مستمر.'],
 time:'تحسن تدريجي في ٦–١٢ أسبوع مع تجارب نجاح صغيرة.'},
 en:{t:'Low self-confidence',s:'They say "I am not good at anything", fear new things, and give up fast. Confidence is not praise: it is built from small experiences of success.',
 why:['Generic praise ("you are great") creates dependence on others\' opinions, not real confidence.','Repeated failure without support makes them afraid to try.','Comparison with a sibling or friend makes them feel less.'],
 plan:['Praise effort and steps: "you tried three ways until it worked".','Give real responsibilities at home, sized to their age: confidence means "I do something that matters".','Let them try new things with minimal interference, and let them get it wrong.','Teach a sentence: "I do not know it yet, not I will never know it".','Cut comparison completely, and name their strengths specifically.','Tell them stories about mistakes you made and what you learned.'],
 say:['You are still learning, and that is not a flaw.','I am proud you tried. Let us look at the next step.'],
 avoid:['Inflated praise that is not true: children sense the fake.','Fixing every mistake at once: that teaches them they cannot do it.'],
 when:['Constant talk of hating themselves or being "a failure" for over a month.','Withdrawal from every activity with lasting sadness.'],
 time:'Gradual improvement over 6–12 weeks with small wins.'}
},
{
 id:'perfectionism', cat:'emotions', emoji:'🎯', ageAr:'٦–١٦ سنة', ageEn:'6–16 yrs',
 ar:{t:'الخوف من الفشل والكمالية',s:'بيمسح الواجب ويعيده ٥ مرات، وبيزعل لو جاب ٩٥ من ١٠٠. الكمالية بتبان دقة، لكنها في الحقيقة خوف.',
 why:['ربط قيمته بالنتيجة (درجة، فوز، مدح) بيخليه يخاف الغلط.','نماذج حواليه بتكافئ الكمال فقط.','الدماغ بيعتبر الغلط خطر على المكانة، فال avoidance بيقلل القلق لحظيًا.'],
 plan:['افصل قيمته عن النتيجة: «إنت مهم عندي مهما كانت الدرجة».','اعمل «تمرين الغلط المتعمد»: جربوا حاجة صعبة سوا وغلطوا واضحكوا.','امدح العملية: الوقت، المحاولة، طريقة التفكير.','حدد وقت للواجب وبعده خلاص: «خلص الوقت، ده كفاية».','اتكلم عن أخطائك إنت بصوت مسموع قدامه.','قلل لغة «الأول/الأحسن» في البيت.'],
 say:['الغلط جزء من التعلم مش نهايته.','الدرجة بتقيس حاجة واحدة، مش قيمتك.'],
 avoid:['«إنت تقدر تبقى الأول لو شديت حيلك»: بيزيد الخوف.','تصحيح تفاصيل صغيرة قدامه باستمرار.'],
 when:['القلق بيمنع النوم أو المدرسة أو بيسبب نوبات بكاء متكررة.','أعراض جسدية قبل الامتحانات (قيء، ألم بطن) بشكل متكرر.'],
 time:'بيتحسن على شهور؛ الأهم تغيير رد فعلك على الغلط.'},
 en:{t:'Fear of failure and perfectionism',s:'They erase and rewrite homework five times, and are upset at 95 out of 100. Perfectionism looks like care, but it is fear.',
 why:['Tying their worth to the result (grade, winning, praise) makes mistakes feel dangerous.','Models around them reward only perfection.','The brain treats a mistake as a threat to standing, and avoidance reduces the anxiety for a moment.'],
 plan:['Separate their worth from the result: "you matter to me whatever the grade".','Try deliberate mistakes: attempt something hard together, get it wrong and laugh.','Praise the process: time spent, effort, thinking.','Set a time limit for homework, then stop: "time is up, that is enough".','Talk about your own mistakes out loud in front of them.','Reduce first and best language at home.'],
 say:['Mistakes are part of learning, not the end of it.','A grade measures one thing, not your worth.'],
 avoid:['"You could be first if you tried harder": that feeds the fear.','Constant correction of small details in front of them.'],
 when:['Anxiety blocks sleep or school, or causes repeated crying episodes.','Repeated physical symptoms before exams (vomiting, stomach pain).'],
 time:'It improves over months; the biggest lever is your reaction to mistakes.'}
},
{
 id:'adhd', cat:'school', emoji:'🌀', ageAr:'٤–١٢ سنة', ageEn:'4–12 yrs',
 ar:{t:'الحركة الزايدة وتشتت الانتباه',s:'مش قادر يقعد، بينسى التعليمات، بيبدأ حاجة ومايكملهاش. ده مش «سوء تربية» بالضرورة، لكن لازم تشخيص من مختص قبل أي تسمية.',
 why:['فرق طبيعي في نمو وظائف الانتباه والتحكم في الحركة بين الأطفال.','قلة النوم أو الشاشات الزايدة بتقلّد نفس الأعراض.','البيئة الصاخبة والمهام الطويلة بتزيد المشكلة.'],
 plan:['سجّل ملاحظات لمدة أسبوعين: إمتى بتحصل، في البيت والمدرسة، وإيه اللي بيحسنها.','قسّم المهام لجزء صغير جدًا + مؤقت مرئي (١٠ دقايق).','قلل المشتتات: مكان هادي للواجب، موبايل بعيد، تعليمات مكتوبة بصورة.','حركة قبل التركيز: ٢٠ دقيقة لعب حر قبل الواجب.','اتفق مع المدرسة على تعديلات بسيطة: مكان قدام، وقت إضافي، تعليمات مقسمة.','روح لمختص (طبيب أطفال/نفسي) للتقييم لو الأعراض مستمرة في البيت والمدرسة ٦ شهور+.'],
 say:['خطوة واحدة كل مرة. إيه الخطوة دلوقتي؟','إنت مش «مشكلجي»، دماغك بيشتغل بطريقة مختلفة ومحتاجة خطة.'],
 avoid:['تشخيص من نفسك أو من كلام الناس.','العقاب على أعراض مش تحت سيطرته.'],
 when:['الأعراض في البيت والمدرسة معًا ومستمرة ٦ شهور أو أكتر.','تأثير واضح على الدراسة والعلاقات، أو أعراض قلق/اكتئاب مصاحبة.'],
 time:'التحسن بيبدأ بسرعة مع خطة بيئية، والتقييم الطبي بياخد أسابيع.'},
 en:{t:'Hyperactivity and attention difficulties',s:'They cannot sit still, forget instructions, start things and never finish. This is not necessarily "bad parenting", but it needs a professional assessment before any label.',
 why:['Attention and movement control develop at different rates in different children.','Poor sleep or heavy screens imitate the same symptoms.','Noisy environments and long tasks make it worse.'],
 plan:['Keep notes for two weeks: when it happens, at home and school, and what improves it.','Break tasks into very small parts with a visible timer (10 minutes).','Cut distractions: a quiet homework spot, phone away, instructions written with pictures.','Movement before focus: 20 minutes of free play before homework.','Agree small classroom adjustments: front seat, extra time, split instructions.','See a professional (paediatrician or psychologist) for assessment if symptoms last six months or more in both settings.'],
 say:['One step at a time. What is the step now?','You are not a problem child; your brain works differently and needs a plan.'],
 avoid:['Diagnosing it yourself or from other people\'s opinions.','Punishing symptoms that are not under their control.'],
 when:['Symptoms appear at home and school and last six months or more.','Clear impact on school and relationships, or accompanying anxiety or depression.'],
 time:'Improvement starts quickly with an environmental plan; formal assessment takes weeks.'}
},
{
 id:'dyslexia', cat:'school', emoji:'🔤', ageAr:'٦–١٢ سنة', ageEn:'6–12 yrs',
 ar:{t:'صعوبات القراءة والكتابة',s:'بيقرأ ببطء، بيقلب الحروف، بيكره القراءة. صعوبات التعلم مش غباء: الدماغ بيعالج الحروف بطريقة مختلفة.',
 why:['صعوبات التعلم عصبية (زي الديسلكسيا) ومالهاش علاقة بالذكاء.','الخوف والإحراج في الفصل بيقللوا المحاولة.','طريقة التدريس أحيانًا مش مناسبة لنمط تعلمه.'],
 plan:['اتكلم مع المدرسة واطلب تقييمًا تربويًا رسميًا، مش مجرد «مش مركز».','قراءة مشتركة يوميًا ١٥ دقيقة بصوت عالي ومتعة، مش امتحان.','استخدم أدوات مساعدة: خط أكبر، مسافة أوسع، كتب صوتية، إملاء صوتي في الكتابة.','قسّم القراءة لأجزاء صغيرة، وكرر الكلمات الشائعة.','افصل بين التقييم والقيمة: «إنت ذكي، والقراءة محتاجة طريقة تانية».','شجعه في مجال بيتميز فيه (رياضة، رسم، حكي) عشان الثقة.'],
 say:['إنت مش غبي، دماغك بيتعلم بطريقة تانية.','هنلاقي الطريقة اللي تناسبك.'],
 avoid:['الإجبار على قراءة طويلة كل يوم كعقاب.','المقارنة بأخوه أو زمايله.'],
 when:['تأخر واضح في القراءة مقارنة بسنّه رغم التدريب.','الطفل بيرفض المدرسة أو بيحس إنه «غبي» — التقييم مهم هنا.'],
 time:'التحسن بيبان على شهور مع دعم مناسب وممارسة يومية قصيرة.'},
 en:{t:'Reading and writing difficulties',s:'They read slowly, mix up letters, hate reading. Learning difficulties are not stupidity: the brain processes letters differently.',
 why:['Learning differences such as dyslexia are neurological and unrelated to intelligence.','Fear and embarrassment in class reduce attempts.','The teaching style sometimes does not fit how they learn.'],
 plan:['Talk to the school and request a formal educational assessment, not just "not concentrating".','Daily shared reading for 15 minutes, out loud and for pleasure, not as a test.','Use supports: larger font, wider spacing, audiobooks, voice dictation for writing.','Break reading into short parts and repeat common words.','Separate assessment from worth: "you are smart, reading just needs a different method".','Build confidence in an area they shine in (sport, drawing, storytelling).'],
 say:['You are not stupid; your brain learns in a different way.','We will find the method that fits you.'],
 avoid:['Forcing long reading every day as a punishment.','Comparing with a sibling or classmates.'],
 when:['Reading is clearly behind their age despite practice.','Your child refuses school or feels "stupid"; assessment matters here.'],
 time:'Progress shows over months with the right support and short daily practice.'}
},
{
 id:'stutter', cat:'school', emoji:'🗣️', ageAr:'٣–١٠ سنوات', ageEn:'3–10 yrs',
 ar:{t:'التأتأة',s:'بيتكرر الحرف أو يتوقف قبل الكلمة. التأتأة الطبيعية بتحصل في سن ٢–٥ وبتختفي عند أغلب الأطفال، ورد فعلك هو اللي بيفرق.',
 why:['الدماغ بيسرع في تكوين الكلام أسرع من قدرة الفم، فبيحصل تعثر.','التوتر والاستعجال («قول بسرعة») بيزودوها.','الإحراج والتصحيح المستمر بيخلّيها أسوأ.'],
 plan:['متصححش الكلام: خليه يكمل جملته، وبعدها رد على المحتوى.','بطّئ إنت كلامك، وادّيه وقت أطول للرد.','قلل الأسئلة المتلاحقة، وخصص وقت هادي للكلام كل يوم.','متطلبش منه «قول تاني» أو يعيد الجملة صح.','راقب: لو التأتأة بقالها ٦ شهور+ أو مع توتر واضح أو حركات في الوجه، روح لأخصائي تخاطب.','طمنه: «كلامك مهم، وخد وقتك».'],
 say:['خد وقتك، أنا سامعك.','كلامك مهم، مش سرعة الكلام هي المهمة.'],
 avoid:['«اهدي، فكر قبل ما تتكلم» أو «قول تاني بسرعة».','إكمال الجملة عنه باستمرار.'],
 when:['التأتأة مستمرة أكثر من ٦ شهور، أو بتزيد.','مع شد في الوجه، تجنب الكلام، أو خوف من المشاركة في الفصل.'],
 time:'أغلب الحالات الطبيعية بتختفي في شهور؛ التدخل المبكر بيفرق كتير.'},
 en:{t:'Stuttering',s:'They repeat a sound or get stuck before a word. Normal stuttering happens between 2 and 5 and clears in most children, and your reaction matters.',
 why:['The brain forms words faster than the mouth can produce them, so speech trips.','Tension and rushing ("say it quickly") increase it.','Embarrassment and constant correction make it worse.'],
 plan:['Do not correct the speech: let them finish the sentence, then answer the content.','Slow your own speech and give them more time to reply.','Reduce rapid-fire questions, and set aside quiet talking time daily.','Do not ask them to say it again or repeat the sentence correctly.','Watch for duration: if it lasts six months or more, or comes with clear tension or facial movements, see a speech therapist.','Reassure: "what you say matters, take your time".'],
 say:['Take your time, I am listening.','What you say matters; speed is not the point.'],
 avoid:['"Calm down, think before you speak" or "say it again quickly".','Finishing their sentences for them all the time.'],
 when:['Stuttering lasts more than six months, or is getting worse.','With facial strain, avoiding speech, or fear of participating in class.'],
 time:'Most natural cases clear in months; early support makes a real difference.'}
},
{
 id:'teen-withdraw', cat:'teen', emoji:'🚪', ageAr:'١٢–١٨ سنة', ageEn:'12–18 yrs',
 ar:{t:'المراهق الصامت والانسحاب',s:'بيقفل باب أوضته وبيتكلم بكلمتين. الخصوصية طبيعية، لكن الانسحاب الكامل إشارة تحتاج انتباه.',
 why:['الخصوصية والاستقلال حاجة نمو طبيعية في السن ده.','حس إنه مش مفهوم أو إن كل كلامه بيتحول لنقد.','ضغط المدرسة أو الأصحاب أو التنمر أو مشاعر حب/رفض.'],
 plan:['متركّزش على الكلام: الوقت المشترك في نشاط (مشي، سيارة، طبخ) بيفتح الباب.','اسأل أسئلة مفتوحة صغيرة، ومتقاطعوش، ومتستعجلش النتيجة.','قلل النقد والتصحيح في المواضيع الصغيرة (شكل، موسيقى، ترتيب) عشان المواضيع الكبيرة تفضل مفتوحة.','وضّح إنك موجود دايمًا: «أنا هنا لو عايز تتكلم، ومش هزعل لو مكلمتنيش».','راقب التغييرات الكبيرة: النوم، الأكل، الأصدقاء، المدرسة.','لو الانسحاب مع حزن أو إيذاء نفس، اتحرك فورًا لمختص.'],
 say:['أنا هنا ومش هضغط عليك.','إيه أكتر حاجة شايلها في دماغك الأيام دي؟'],
 avoid:['التحقيق والاستجواب عند أول صمت.','التفتيش في هاتفه كأسلوب دائم.'],
 when:['انسحاب كامل من الأسرة والأصدقاء لأكثر من أسبوعين.','مع علامات اكتئاب أو إيذاء نفس أو تراجع دراسي حاد.'],
 time:'العلاقة بترجع تدريجيًا في ٤–٨ أسابيع مع وقت مشترك بدون ضغط.'},
 en:{t:'The silent teenager',s:'They shut their bedroom door and answer in two words. Privacy is normal, but full withdrawal needs attention.',
 why:['Privacy and independence are normal development at this age.','A feeling of not being understood, or that every sentence turns into criticism.','Pressure from school, friends, bullying, or feelings of love and rejection.'],
 plan:['Do not lead with talk: shared time in an activity (walk, car, cooking) opens the door.','Ask small open questions, do not interrupt, and do not rush the outcome.','Reduce criticism on small things (looks, music, tidiness) so big things stay open.','Make your availability clear: "I am here if you want to talk, and I will not be hurt if you do not".','Watch the big changes: sleep, food, friends, school.','If withdrawal comes with sadness or self-harm, move to a professional immediately.'],
 say:['I am here and I will not push you.','What is weighing on you most these days?'],
 avoid:['Interrogating at the first silence.','Searching their phone as a standing method.'],
 when:['Full withdrawal from family and friends for more than two weeks.','With signs of depression, self-harm, or a sharp drop in school.'],
 time:'The relationship returns gradually over 4–8 weeks with shared, pressure-free time.'}
},
{
 id:'teen-phone', cat:'teen', emoji:'📵', ageAr:'١٢–١٨ سنة', ageEn:'12–18 yrs',
 ar:{t:'هاتف المراهق والخصوصية',s:'عايش على الموبايل، وباب أوضته مقفول، وبيزعل لو سألت. التوازن بين الخصوصية والسلامة هو التحدي الحقيقي.',
 why:['الهاتف هو مكانه الاجتماعي الحقيقي في السن ده.','الخوف من المراقبة بيخليه يخبي أكتر.','قواعد مفروضة بدون اتفاق بتخلق صراع دائم.'],
 plan:['اتفق على «عقد» مكتوب: وقت الاستخدام، أوقات ممنوعة (الأكل، قبل النوم)، ومساحة الخصوصية.','اشرح الأساس: «مش بشك فيك، أنا مسؤول عن سلامتك».','احترم الخصوصية في الحدود المتفق عليها، وتدخل فقط عند وجود خطر حقيقي.','اتفق على قاعدة أمان: أي محتوى أو شخص بيخوفه، يتكلم معاك بدون عقاب.','قدّم بديل اجتماعي حقيقي: رياضة، أصحاب في البيت، أنشطة.','خليك قدوة: قلل استخدامك إنت في أوقات العيلة.'],
 say:['اتفقنا على وقت محدد، وأنا بثق فيك.','لو حصل حاجة على النت خوفتك، قول لي ومش هزعق.'],
 avoid:['سحب الموبايل كعقاب عشوائي.','التفتيش اليومي بدون اتفاق.'],
 when:['علامات خطر: محتوى جنسي غير مناسب، تهديد، ابتزاز، أو تواصل مع غرباء.','انسحاب كامل مع تدهور النوم والدراسة.'],
 time:'العقد المكتوب بيقلل الصراع في ٢–٤ أسابيع لو الاتفاق محترم من الطرفين.'},
 en:{t:'Teen phones and privacy',s:'They live on the phone, the bedroom door is shut, and questions upset them. Balancing privacy and safety is the real challenge.',
 why:['The phone is their real social space at this age.','Fear of surveillance makes them hide more.','Rules imposed without agreement create constant conflict.'],
 plan:['Agree a written contract: usage time, off-limits times (meals, before bed), and a privacy space.','Explain the basis: "this is not suspicion, I am responsible for your safety".','Respect privacy within what was agreed, and step in only for real risk.','Agree a safety rule: anything or anyone that scares them gets discussed with you, with no punishment.','Offer real social alternatives: sport, friends at home, activities.','Model it: cut your own phone use during family time.'],
 say:['We agreed a set time, and I trust you.','If something online scares you, tell me and I will not shout.'],
 avoid:['Confiscating the phone as a random punishment.','Daily searching with no agreement.'],
 when:['Risk signs: inappropriate sexual content, threats, blackmail, or contact with strangers.','Full withdrawal with falling sleep and school performance.'],
 time:'A written contract cuts conflict in 2–4 weeks if both sides keep it.'}
},
{
 id:'peer-pressure', cat:'teen', emoji:'👥', ageAr:'١٢–١٨ سنة', ageEn:'12–18 yrs',
 ar:{t:'ضغط الأقران وأصحاب السوء',s:'بقى بيقلد أصحابه في كل حاجة، وبيتكلم عنهم أكتر من البيت. مش لازم تمنع الأصحاب، لكن لازم تعلّمه يختار.',
 why:['الانتماء للأصحاب في السن ده أهم من رأي الأهل، وده طبيعي بيولوجيًا.','الخوف من الرفض بيخليه يوافق على حاجات مش مقتنع بيها.','قلة الثقة أو الوحدة بتخليه يتمسك بأي مجموعة.'],
 plan:['اعرف أصحابه بالاسم، واهتم بيهم بدون تحقيق أو حكم.','افتكر دايرته بأمان: خلي بيتك مكان مفتوح يقدر يجيب أصحابه فيه.','درّبه على الرفض بجملة قصيرة: «لأ، مش هعمل كده»، والبدء بالانسحاب.','اتكلم عن سيناريوهات مسبقًا: «لو حد عرض عليك سيجارة، هتعمل إيه؟».','قوّي بدائل: نشاط رياضة أو فريق بيدي انتماء صحي.','متنقدش أصحابه بشكل مباشر: بيخليه يدافع عنهم وعن نفسه.'],
 say:['أنا مش بقولك ابعد عنهم، بس بقولك فكر قبل ما تقول «أه».','لو حسيت إنك في موقف مش مرتاح، تقدر تطلع منه بدون شرح.'],
 avoid:['منع الأصحاب بالقوة: بيخلق سرية أكتر.','الحكم على أصحابه من مظهرهم أو من كلام الناس.'],
 when:['في سلوكيات خطر: مخدرات، خمور، سرقة، عنف، أو هروب من المدرسة.','الطفل بيتحكم فيه أو بيتهدد من المجموعة.'],
 time:'المهارة بتتبني على شهور، والنتيجة بتبان في المواقف الصغيرة.'},
 en:{t:'Peer pressure and bad friends',s:'They copy their friends in everything and talk about them more than home. You cannot forbid friends, but you can teach choosing them.',
 why:['Belonging to friends matters more than parents\' opinions at this age; that is biologically normal.','Fear of rejection makes them agree to things they do not believe in.','Low confidence or loneliness makes them cling to any group.'],
 plan:['Know their friends by name and take an interest without interrogation or judgement.','Make their circle safer: keep your home open so they can bring friends there.','Train a short refusal: "no, I am not doing that", then leave.','Talk through scenarios in advance: "if someone offers you a cigarette, what will you do?".','Build alternatives: a sport or team that gives healthy belonging.','Do not attack their friends directly: that makes them defend both them and themselves.'],
 say:['I am not saying leave them; I am saying think before you say yes.','If you are in a situation that feels wrong, you can walk out with no explanation.'],
 avoid:['Forbidding friends by force: that creates more secrecy.','Judging friends by their looks or by gossip.'],
 when:['Risky behaviour: drugs, alcohol, stealing, violence, or skipping school.','Your child is being controlled or threatened by the group.'],
 time:'The skill builds over months and shows in small situations.'}
},
{
 id:'vaping', cat:'teen', emoji:'🚭', ageAr:'١٢–١٨ سنة', ageEn:'12–18 yrs',
 ar:{t:'التدخين والفيب',s:'ريحة أو جهاز في شنطته، أو عرفت من المدرسة. رد الفعل المتطرف بيخليه يخبي، والهدوء بيخليه يسمع.',
 why:['الفضول وتجربة المحظور جزء من السن ده.','ضغط الأصحاب والرغبة في الانتماء.','الإعلانات والروائح الحلوة بتخلي الفيب يبان «مش تدخين».'],
 plan:['اهدي واتكلم في وقت هادي، مش في لحظة اكتشاف: «عايز أفهم إيه اللي حصل».','اسأل عن السبب: ضغط؟ فضول؟ قلق؟ — السبب بيحدد الحل.','وضّح الحقائق بصدق: النيكوتين بيسبب إدمان سريع، والفيب مش آمن.','اتفق على خطة إقلاع واقعية: تقليل تدريجي، بدائل، ومتابعة أسبوعية بدون صراخ.','شيل التمويل أو التسهيل (فلوس، شراء)، وخلي الموضوع مكشوف مش سري.','لو الإدمان قوي، اطلب مساعدة مختص أو عيادة إقلاع عن التدخين.'],
 say:['أنا مش هنا أحاكمك، أنا هنا أساعدك تبطل.','إيه اللي خلاك تجرب؟ إحنا هنحل ده سوا.'],
 avoid:['العقاب القاسي أو الفضيحة قدام العيلة: بيخليه يكمل في السر.','التجاهل: «ده مجرد تجربة وهتبطل لوحده».'],
 when:['استخدام منتظم مع علامات إدمان (عصبية بدونها، استخدام أول الصبح).','مع خمور أو مخدرات أو تراجع دراسي حاد.'],
 time:'الإقلاع بياخد أسابيع لشهور؛ المتابعة الهادية أهم من التهديد.'},
 en:{t:'Smoking and vaping',s:'A smell, or a device in their bag, or the school called. Extreme reactions make them hide it; calm makes them listen.',
 why:['Curiosity and trying the forbidden is part of this age.','Peer pressure and the wish to belong.','Marketing and sweet smells make vaping look like "not smoking".'],
 plan:['Stay calm and talk at a quiet time, not at the moment of discovery: "I want to understand what happened".','Ask about the reason: pressure? curiosity? anxiety? The reason sets the solution.','State the facts honestly: nicotine is quickly addictive and vaping is not safe.','Agree a realistic quitting plan: gradual reduction, substitutes, weekly check-ins with no shouting.','Remove funding and access (money, buying), and keep it in the open rather than secret.','If the addiction is strong, get professional help or a quit-smoking clinic.'],
 say:['I am not here to judge you, I am here to help you stop.','What made you try it? We will deal with this together.'],
 avoid:['Harsh punishment or family exposure: that pushes it underground.','Ignoring it: "it is just an experiment, they will stop".'],
 when:['Regular use with addiction signs (irritability without it, using first thing).','Alongside alcohol, drugs, or a sharp drop in school.'],
 time:'Quitting takes weeks to months; calm follow-up beats threats.'}
},
{
 id:'sadness', cat:'emotions', emoji:'😔', ageAr:'٦–١٨ سنة', ageEn:'6–18 yrs',
 ar:{t:'الحزن والاكتئاب عند الأطفال',s:'بقى صامت، مبيستمتعش بحاجة، وبيتكلم عن نفسه بشكل سلبي. حزن الطفل حقيقي، ومش لازم يبان زي حزن الكبار.',
 why:['الاكتئاب عند الأطفال ممكن يظهر كعصبية وتعب جسدي مش حزن واضح.','فقد، تنمر، فشل متكرر، أو ضغط دراسي.','التاريخ العائلي للاكتئاب أو القلق بيزيد الاحتمال.'],
 plan:['خد كلامه بجدية: «واضح إنك تعبان، عايز أفهم إيه اللي بيمشي في دماغك».','سجّل التغييرات: النوم، الأكل، الطاقة، الاهتمام بالحاجات اللي بيحبها.','حافظ على الأساسيات: نوم منتظم، حركة، أكل، شمس، وقت مع الناس.','قلل الضغط والانتقاد مؤقتًا، وزود الحضور والاحتواء.','متعتمدش على «هتبقى أحسن»: اطلب تقييم مختص لو الأعراض مستمرة أسبوعين+.','لو في أي كلام عن الموت أو إيذاء النفس، ده طارئ — اتحرك فورًا.'],
 say:['أنا معاك، ومش هطلب منك تكون أحسن حالًا دلوقتي.','إيه اللي وحشك النهاردة؟ أنا سامع.'],
 avoid:['«إنت عندك كل حاجة، ليه زعلان؟»: بيحس بالذنب ويسكت.','تجاهل الأعراض أو اعتبارها دلع.'],
 when:['أعراض مستمرة أسبوعين أو أكتر وبتمنع الدراسة أو الحياة اليومية.','أي كلام عن الموت أو إيذاء النفس أو تخطيط له.'],
 time:'الاكتئاب بيتحسن بالعلاج النفسي؛ التدخل المبكر بيفرق كتير.'},
 en:{t:'Sadness and depression in children',s:'They have gone quiet, enjoy nothing, and talk about themselves negatively. A child\'s sadness is real, and it does not always look like adult sadness.',
 why:['Depression in children can show as irritability and physical tiredness rather than visible sadness.','Loss, bullying, repeated failure, or school pressure.','A family history of depression or anxiety raises the likelihood.'],
 plan:['Take their words seriously: "you clearly feel bad; I want to understand what is going on in your head".','Track changes: sleep, food, energy, interest in what they used to love.','Protect the basics: regular sleep, movement, food, daylight, time with people.','Lower pressure and criticism for a while, and raise presence and warmth.','Do not rely on "you will be fine": get a professional assessment if symptoms last two weeks or more.','Any talk of death or self-harm is an emergency: act immediately.'],
 say:['I am with you, and I will not ask you to feel better right now.','What felt bad today? I am listening.'],
 avoid:['"You have everything, why are you sad?": that adds guilt and silence.','Dismissing symptoms as fuss.'],
 when:['Symptoms last two weeks or more and block school or daily life.','Any talk of death or self-harm, or planning it.'],
 time:'Depression improves with psychological treatment; early help makes a big difference.'}
},
{
 id:'self-harm', cat:'emotions', emoji:'🆘', ageAr:'١٠–١٨ سنة', ageEn:'10–18 yrs',
 ar:{t:'إيذاء النفس',s:'جروح أو خدوش على الزراع، ملابس طويلة في الحر، أو كلام عن إيذاء نفسه. ده موقف طارئ: هدوء وطلب مساعدة فورًا، مش عقاب.',
 why:['إيذاء النفس غالبًا وسيلة لتفريغ ألم نفسي مش قادر يتقال.','الشعور بالعزلة أو الوحدة أو التعرّض للتنمر.','الاكتئاب أو القلق أو صدمة سابقة.'],
 plan:['اتكلم بهدوء وبشكل مباشر: «شفت الجروح، وأنا مش زعلان منك، أنا خايف عليك».','متوعدش ومتعاقبش: العقاب بيزوّد الخطر والسرية.','اتأكد من السلامة فورًا: خلي الأدوات المؤذية بعيدة، ومتسيبهوش لوحده في لحظة خطر.','روح لمختص (طبيب نفسي/مركز صحة نفسية) في أقرب وقت — ده مش رفاهية.','لو في خطر مباشر على حياته: اتصرف فورًا واتصل بالطوارئ أو خده لأقرب مستشفى.','خلي الباب مفتوح: «أنا هنا دايمًا، حتى لو مش عايز تتكلم».'],
 say:['أنا مش زعلان منك، أنا خايف عليك، وهنساعدك.','إنت مش لوحدك في ده، وإحنا هنروح لمختص سوا.'],
 avoid:['العقاب أو التهديد أو الفضيحة قدام العيلة.','الوعد بالسرية الكاملة: السلامة أهم.'],
 when:['أي حالة إيذاء نفس — لازم تقييم مختص.','أي كلام عن الموت أو خطة لإيذاء النفس: طوارئ فورًا.'],
 time:'السلامة أولًا، والعلاج النفسي بيمشي على شهور، والتحسن حقيقي وممكن.'},
 en:{t:'Self-harm',s:'Cuts or scratches on the arms, long sleeves in hot weather, or talk of hurting themselves. This is an emergency: stay calm and get help at once, not punishment.',
 why:['Self-harm is often a way to release emotional pain that cannot be put into words.','Isolation, loneliness, or being bullied.','Depression, anxiety, or earlier trauma.'],
 plan:['Talk calmly and directly: "I saw the cuts, and I am not angry with you, I am worried about you".','Do not threaten or punish: punishment raises the risk and the secrecy.','Secure safety immediately: remove harmful items, and do not leave them alone in a risky moment.','Get professional help (psychiatrist or mental health service) as soon as possible. It is not optional.','If there is immediate danger to their life, act at once: emergency services or the nearest hospital.','Keep the door open: "I am here always, even if you do not want to talk".'],
 say:['I am not angry, I am worried, and we will get help.','You are not alone in this, and we will go to a professional together.'],
 avoid:['Punishment, threats, or exposing them to the family.','Promising total secrecy: safety comes first.'],
 when:['Any self-harm at all needs professional assessment.','Any talk of death or a plan to self-harm: emergency, immediately.'],
 time:'Safety first; therapy runs over months, and real improvement is possible.'}
},
{
 id:'divorce', cat:'family', emoji:'💔', ageAr:'٣–١٦ سنة', ageEn:'3–16 yrs',
 ar:{t:'الطلاق والانفصال',s:'الخلاف بين الوالدين بيأثر على الطفل، لكن الأثر الأكبر مش من الانفصال نفسه: من الصراع اللي حواليه.',
 why:['الطفل بيفسر الخلاف إنه هو السبب في كتير من الأحيان.','الأمان اليومي بيتلخبط: بيتين، روتين مختلف، غياب.','لما بيتحط في النص أو رسول بين الوالدين، الضغط بيتضاعف.'],
 plan:['قول الحقيقة ببساطة على قد سنه: «إحنا مش هنكمل سوا، وإحنا الاتنين بنحبك».','طمنه بشكل متكرر: «ده مش غلطك، ومش هنسيبك».','اتفقوا على روتين ثابت بين البيتين: نوم، مدرسة، مواعيد.','منع الشتيمة والتحقيق: «ماما قالت إيه عني؟» ممنوع.','متستخدمش الطفل رسول أو محامي أو مصدر معلومات.','لو الصراع عالي، اطلب وساطة أو دعم نفسي للطفل — ده بيحميه.'],
 say:['إحنا الاتنين بنحبك، والخلاف بين الكبار مش غلطك.','إنت مش مضطر تختار حد، وإحنا هنفضل موجودين.'],
 avoid:['الكلام السلبي عن الطرف التاني قدامه.','إخفاء الحقيقة تمامًا: الطفل بيحس بالتوتر حتى لو مفيش كلام.'],
 when:['الطفل بيرجع لسلوكيات طفولة، أو بيأذي نفسه، أو بيتهرب من المدرسة.','حزن أو قلق مستمر بعد ٦ أشهر من الانفصال بدون تحسن.'],
 time:'التكيّف بياخد ٦–١٢ شهر؛ الاستقرار والروتين بيسرّعوا كتير.'},
 en:{t:'Divorce and separation',s:'Parental conflict affects children, but the biggest damage is not the separation itself: it is the fighting around it.',
 why:['Children often read conflict as their own fault.','Daily security gets shaken: two homes, different routines, absence.','Being put in the middle or used as a messenger doubles the pressure.'],
 plan:['Tell the truth simply, in words their age can hold: "we will not continue together, and we both love you".','Reassure repeatedly: "this is not your fault, and we are not leaving you".','Agree a stable routine across both homes: sleep, school, visits.','Ban insults and interrogations: "what did mum say about me?" is off limits.','Never use the child as messenger, lawyer, or source of information.','If conflict is high, get mediation or psychological support for the child. It protects them.'],
 say:['We both love you, and conflict between adults is not your fault.','You do not have to choose anyone; we will both be there.'],
 avoid:['Negative talk about the other parent in front of them.','Hiding everything: children feel the tension even in silence.'],
 when:['A return to baby behaviours, self-harm, or school avoidance.','Lasting sadness or anxiety six months after the separation with no improvement.'],
 time:'Adjustment takes 6–12 months; stability and routine speed it up a lot.'}
},
{
 id:'loss', cat:'family', emoji:'🕊️', ageAr:'٤–١٦ سنة', ageEn:'4–16 yrs',
 ar:{t:'فقدان عزيز والحزن',s:'مات حد قريب أو فقد حاجة مهمة، والطفل بيسأل أو بيسكت. الحزن عند الأطفال بيجي على شكل موجات وبيختلط باللعب.',
 why:['الطفل بيفهم الموت على مراحل حسب سنه، والسؤال ممكن يتكرر.','اللعب وسط الحزن طبيعي ومش دليل إنه مش حاسس.','إخفاء الحقيقة بيخلق خيال وأسئلة أخطر.'],
 plan:['قول الحقيقة بكلمات واضحة على قد سنه، من غير تفاصيل مؤلمة أو مجاز («سافر» أو «نام» بيخلق خوف).','طمنه: «إنت مش هتتسيب»، ووضوح في الروتين.','اسمح بالمشاعر كلها: عياط، غضب، لعب، صمت — ومتقلّهوش «إنت راجل».','شاركوا ذكرى: صور، حكايات، دعاء، أو نشاط بذكر الشخص.','بلّغ المدرسة عشان ياخدوا بالهم في الفترة دي.','لو الحزن بيمنع الدراسة والأكل والنوم أكتر من ٦ أشهر، اطلب دعم مختص.'],
 say:['إحنا حزينين، وده طبيعي. إحنا سوا.','تحب تحكي حاجة بتفتكرها عنه؟'],
 avoid:['«مات بكورونا» أو تفاصيل مرعبة للطفل الصغير.','إخفاء الخبر بحجة حمايته.'],
 when:['رفض كامل للكلام عن الفقيد مع انسحاب كامل.','أعراض جسدية مستمرة، أو تراجع دراسي حاد لأكثر من ٦ أشهر.'],
 time:'الحزن بيخف تدريجيًا مع الدعم والذكرى، ومش بيمشي بجدول.'},
 en:{t:'Loss and grief',s:'Someone close has died or they lost something important, and they ask questions or go silent. Children\'s grief comes in waves and mixes with play.',
 why:['A child understands death in stages by age, and questions may repeat.','Playing amid grief is normal and does not mean they feel nothing.','Hiding the truth creates imagination and scarier questions.'],
 plan:['Tell the truth in clear words suited to their age, without painful detail or euphemism ("travelled" or "fell asleep" creates fear).','Reassure: "you will not be left", and keep routines clear.','Allow all feelings: crying, anger, play, silence. Do not say "be a man".','Share memories: photos, stories, prayer, or an activity in the person\'s memory.','Tell the school so they can watch for changes.','If grief blocks school, food or sleep for over six months, get professional support.'],
 say:['We are sad, and that is normal. We are together.','Would you like to tell me something you remember about them?'],
 avoid:['Frightening details for a young child.','Hiding the news to protect them.'],
 when:['Complete refusal to talk about the person, with full withdrawal.','Lasting physical symptoms, or a sharp school decline for over six months.'],
 time:'Grief eases gradually with support and memory; it does not follow a schedule.'}
},
{
 id:'public-meltdown', cat:'behavior', emoji:'🛒', ageAr:'٢–٨ سنوات', ageEn:'2–8 yrs',
 ar:{t:'الغضب في السوق والأماكن العامة',s:'بيرمي نفسه في السوق عشان حاجة، وإنت محرج وسط الناس. أهم حاجة تفكر فيها: إنت مش محتاج تثبت لحد حاجة.',
 why:['الزحمة والجوع والإرهاق والإضاءة بيعملوا تحميل زايد على دماغ الطفل.','الرفض في مكان عام بيحس إنه فرصة لتحقيق الطلب لأن في ناس.','الحرج الاجتماعي بيخلي الأهل يستسلموا أسرع.'],
 plan:['قبل الخروج: أكل، حمام، ونوم كفاية — ده بيمنع نص النوبات.','قول الخطة قبل الدخول: «هنشتري الأكل بس، ومفيش ألعاب النهاردة».','لو بدأت النوبة: اطلع برة المكان بهدوء بدون خطبة ولا تفاوض.','لما يهدى: جملة واحدة قصيرة، وبعدها نكمل.','ديّم النجاح: لو خرج من غير نوبة، امدحه في نفس اليوم.','خلي ردك ثابت في كل مرة — الثبات هو اللي بيفرّق.'],
 say:['إحنا هنطلع برة لحد ما تهدى.','الخطة كانت واضحة قبل ما ندخل، وزي ما هي.'],
 avoid:['الاستسلام بسبب نظرات الناس: بيعلمه إن النوبة بتشتغل.','الصراخ أو الضرب في الأماكن العامة.'],
 when:['النوبات بتمنع الخروج من البيت خالص لأكثر من شهر.','مع عدوانية شديدة أو إيذاء للنفس.'],
 time:'الوقاية قبل الخروج + ثبات الرد = تحسن في ٢–٤ أسابيع.'},
 en:{t:'Meltdowns in shops and public places',s:'They throw themselves down in the shop for something and you are embarrassed in front of everyone. The key thought: you do not need to prove anything to strangers.',
 why:['Crowds, hunger, tiredness and lighting overload a child\'s brain.','Refusal in public feels like a chance to get the thing because people are watching.','Social embarrassment makes parents give in faster.'],
 plan:['Before going out: food, toilet, enough sleep. That prevents half of the meltdowns.','State the plan before you walk in: "we are buying food only, no toys today".','If it starts: leave the place calmly, with no lecture and no negotiation.','When calm: one short sentence, then carry on.','Notice success: if they leave without a meltdown, praise it the same day.','Keep your response identical every time. Consistency is what changes it.'],
 say:['We are stepping outside until you calm down.','We agreed the plan before we came in, and it stands.'],
 avoid:['Giving in because of how people look: that teaches the meltdown works.','Shouting or hitting in public.'],
 when:['Meltdowns stop you leaving the house at all for over a month.','With severe aggression or self-harm.'],
 time:'Prevention before going out plus a steady response brings improvement in 2–4 weeks.'}
},
{
 id:'lost-child', cat:'safety', emoji:'🧭', ageAr:'٣–١٠ سنوات', ageEn:'3–10 yrs',
 ar:{t:'الضياع وسلامة الطفل خارج البيت',s:'خوفك الأكبر إنه يتوه أو يكلمه حد غريب. الحل مش «متتكلمش مع حد»، الحل خطة واضحة بيتدرب عليها.',
 why:['الطفل بيهرب من الخوف لما يضيع وبيقعد في مكان بعيد أو يمشي في اتجاه غلط.','قاعدة «متتكلمش مع غريب» مش عملية: في مواقف لازم يطلب فيها مساعدة.','الأطفال مش بيتصرفوا بالتعليمات النظرية، لكن بالتدريب المتكرر.'],
 plan:['اتفق على «نقطة التجمع» قبل أي مكان: مدخل المحل أو الكاشير.','درّبه على السيناريو: لو توهت، قف مكانك، دوّر على شخص بيشتغل في المكان (كاشير، أمن، لابس يونيفورم) وقول: «توهت، عايز أساعد أمي».','احفظه اسمك الكامل ورقم موبايلك، وحدد له إنه يقوله للشخص اللي بيشتغل في المكان بس.','البس الطفل حاجة مميزة في الأماكن الزحمة، وصوّر صورته قبل الخروج.','لو في مياه أو طريق سريع، اتفق على قاعدة «إيدك في إيدي».','اتدرب مرة كل شهر بشكل لعبة، مش محاضرة.'],
 say:['لو توهت، قف مكانك وروح للي بيشتغل في المكان وقول: توهت.','أنا هكون في نقطة التجمع، ولو مش لاقيني، هلف على المكان ده.'],
 avoid:['التخويف المستمر من الغرباء: بيخلق قلق مش مهارة.','قاعدة عامة «متكلمش حد»: بتخليه يقف من غير مساعدة.'],
 when:['الطفل عنده ميل للهروب أو صعوبة إدراك الخطر (فرط حركة شديد، توحد).','سبق إنه توه في مكان مزدحم — التدريب هنا ضرورة مش اختيار.'],
 time:'التدريب بيتحول لسلوك تلقائي بعد ٣–٥ تدريبات واقعية.'},
 en:{t:'Getting lost and safety outside home',s:'Your biggest fear is them getting lost or being approached by a stranger. The answer is not "never talk to anyone": it is a clear plan they have practised.',
 why:['A lost child freezes in fear, stays in the wrong place, or walks the wrong way.','"Do not talk to strangers" is impractical: sometimes they must ask for help.','Children do not act on theory; they act on repeated practice.'],
 plan:['Agree a meeting point before entering anywhere: the shop entrance or the till.','Practise the scenario: if you get lost, stop where you are, find someone working there (cashier, security, uniform) and say: "I am lost, I need my mum".','Teach your full name and phone number, and tell them to share it only with someone working there.','Dress them in something distinctive in crowds, and photograph them before you go out.','Near water or fast roads, use the "hand in hand" rule.','Practise monthly as a game, not a lecture.'],
 say:['If you get lost, stop where you are and go to someone working there and say: I am lost.','I will be at the meeting point; if you cannot find me, I will circle this spot.'],
 avoid:['Constant stranger danger warnings: that creates anxiety, not skill.','A blanket "do not talk to anyone": it leaves them without help.'],
 when:['Your child tends to run off or struggles to sense danger (severe hyperactivity, autism).','They have been lost in a crowd before; practice is then essential.'],
 time:'Practice becomes automatic after 3–5 realistic rehearsals.'}
}
];

DATA.articles = [
{
 id:'positive-10min', emoji:'🌿', mins:4,
 ar:{t:'التربية الإيجابية في ١٠ دقايق', intro:'مش محتاج تحفظ كتب: ٥ أفكار بسيطة لو طبقتها، هتحس بفرق في البيت خلال أسبوعين.',
 body:[
 {h:'١) اربط قبل ما تصحّح', p:'قبل أي أمر أو تصحيح، اقعد جانب طفلك ٣٠ ثانية: نظرة، لمسة، جملة بسيطة. الطفل اللي حاسس بالاتصال بيتعاون أسرع من الطفل اللي بيسمع أوامر.'},
 {h:'٢) قول اللي عايزه', p:'«امشي هنا» أوضح من «متجريش». الدماغ بيفهم الصورة اللي بتبنيها، فابنِ الصورة الصح بدل ما تنهي الغلط.'},
 {h:'٣) اختيارين بدل أمر', p:'«تحب تلبس قبل الفطار ولا بعده؟» بيدي الطفل إحساس بالتحكم بدون ما تتخلى عن القاعدة. الاختيار بيقلل المقاومة أكتر من أي أسلوب تاني.'},
 {h:'٤) امدح الجهد بالاسم', p:'بدل «شاطر»، قول: «رتبت الكتب لوحدك». المدح المحدد بيعلّم الطفل إيه اللي عمل صح بالظبط، وبيكرره.'},
 {h:'٥) اربط النتيجة بالسلوك، مش بشخصه', p:'«الكوباية اتكسرت، هنلمها سوا» بدل «إنت مهمل». الطفل اللي بيسمع إنه مهمل بيصدقها ويسلك على أساسها.'}
 ]},
 en:{t:'Positive parenting in ten minutes', intro:'You do not need to memorise books: five simple ideas that make a difference at home within two weeks.',
 body:[
 {h:'1) Connect before you correct', p:'Before any instruction or correction, spend thirty seconds beside your child: a look, a touch, one simple sentence. A child who feels connected cooperates faster than one who hears orders.'},
 {h:'2) Say what you want', p:'"Walk here" is clearer than "stop running". The brain works with the picture you build, so build the right one instead of ending the wrong one.'},
 {h:'3) Two choices instead of an order', p:'"Dressed before or after breakfast?" gives a sense of control without giving up the rule. Choice reduces resistance more than any other method.'},
 {h:'4) Praise effort specifically', p:'Instead of "good boy", say: "you tidied the books yourself". Specific praise teaches exactly what went right, so it repeats.'},
 {h:'5) Attach the result to the behaviour, not the child', p:'"The glass broke, we will clean it together" instead of "you are careless". A child told they are careless believes it and acts from it.'}
 ]}
},
{
 id:'limits-no-shouting', emoji:'🧱', mins:5,
 ar:{t:'حدود بدون صراخ: ٧ قواعد عملية', intro:'الحدود مش عقاب. الحدود هي اللي بتخلي الطفل يعرف إيه المتوقع، وبتحميك من الصراخ اليومي.',
 body:[
 {h:'قلل العدد', p:'٣ لـ٥ قواعد أساسية في البيت: السلامة، الاحترام، النوم، الشاشات، الواجبات. كل قاعدة زيادة بتقلل فرصة الالتزام.'},
 {h:'اكتبها بالكلمات الإيجابية', p:'«بنتكلم بصوت هادي» بدل «ممنوع الصراخ». القاعدة اللي بتوصف السلوك المطلوب أسهل في التنفيذ.'},
 {h:'اشرح «ليه» مرة واحدة', p:'الشرح بيساعد الطفل يفهم، مش يتفاوض. اشرح مرة، وبعد كده كرر القاعدة بدون محاضرة.'},
 {h:'حدد النتيجة مقدمًا', p:'قبل ما تحصل المشكلة، قول إيه اللي هيحصل لو القاعدة اتكسرت، واختار نتيجة منطقية وقابلة للتنفيذ.'},
 {h:'نفّذ بهدوء', p:'التنفيذ الهادي أقوى من الصراخ. جملة واحدة، وبعدها فعل.'},
 {h:'الثبات بين الكبار', p:'لو الأب بيقول حاجة والأم عكسها، الطفل هيتعلم إن القواعد قابلة للتفاوض. اتفقوا بعيد عن الطفل.'},
 {h:'راجع كل شهر', p:'القواعد بتتغير مع العمر. راجعوها سوا في جلسة عائلية قصيرة، وخلي الطفل يشارك.'}
 ]},
 en:{t:'Limits without shouting: seven practical rules', intro:'Limits are not punishment. Limits tell a child what is expected and protect you from daily shouting.',
 body:[
 {h:'Fewer rules', p:'Three to five core rules: safety, respect, sleep, screens, homework. Every extra rule lowers the chance any of them holds.'},
 {h:'Write them in positive words', p:'"We talk in a calm voice" rather than "no shouting". A rule that describes the wanted behaviour is easier to follow.'},
 {h:'Explain the why once', p:'Explanation helps a child understand, not negotiate. Explain once, then restate the rule with no lecture.'},
 {h:'Set the consequence in advance', p:'Before trouble, say what happens if the rule breaks, and choose a logical consequence you can actually carry out.'},
 {h:'Follow through calmly', p:'A calm follow-through is stronger than shouting. One sentence, then action.'},
 {h:'Consistency between adults', p:'If one parent says one thing and the other the opposite, the child learns rules are negotiable. Agree away from the child.'},
 {h:'Review monthly', p:'Rules change with age. Review them in a short family chat and let the child take part.'}
 ]}
},
{
 id:'parents-agree', emoji:'🤝', mins:4,
 ar:{t:'لما الأب والأم يختلفوا', intro:'الاختلاف طبيعي. المشكلة مش إنكم مختلفين، المشكلة إن الطفل يشوف الخلاف ويتعلم يلعب على الفرق.',
 body:[
 {h:'اتفقوا على ٣ قواعد مشتركة', p:'مش لازم تتفقوا على كل حاجة، لكن لازم تتفقوا على الأساسيات: النوم، الشاشات، العقاب المسموح، الكلام.'},
 {h:'متصححش الطرف التاني قدام الطفل', p:'لو الأم قالت حاجة والأب مش موافق، النقاش يكون بعيد. التصحيح العلني بيكسر سلطة الطرف التاني.'},
 {h:'ادّوا رسالة واحدة', p:'«إحنا هنشوف ونرد عليك» أفضل من قرارين متضادين في نفس اللحظة.'},
 {h:'اقسموا الأدوار', p:'حدد مين بيتعامل مع إيه (الواجب، النوم، الخروج) عشان ميبقاش كل موقف معركة صلاحيات.'},
 {h:'راجعوا أسبوعيًا', p:'١٠ دقايق أسبوعيًا بعيد عن الأطفال: إيه اللي نجح، وإيه اللي محتاج تغيير.'}
 ]},
 en:{t:'When parents disagree', intro:'Disagreement is normal. The problem is not that you differ; it is that the child watches the conflict and learns to play the gap.',
 body:[
 {h:'Agree three shared rules', p:'You do not need to agree on everything, but you do need the basics: sleep, screens, allowed punishment, language.'},
 {h:'Do not correct the other parent in front of the child', p:'If one parent said something the other disagrees with, discuss it away from the child. Public correction breaks the other parent\'s authority.'},
 {h:'Give one message', p:'"We will think and get back to you" beats two opposite decisions in the same moment.'},
 {h:'Divide the roles', p:'Decide who handles what (homework, bedtime, going out) so every moment is not a power struggle.'},
 {h:'Review weekly', p:'Ten minutes a week away from the children: what worked, what needs changing.'}
 ]}
},
{
 id:'praise', emoji:'⭐', mins:4,
 ar:{t:'المدح اللي يبني: إزاي تمدح صح', intro:'المدح سلاح لو استخدمته غلط بيخلق طفل محتاج تصفيق دايمًا. لو استخدمته صح بيخلق طفل بيجرب ومش خايف.',
 body:[
 {h:'امدح العمل مش الصفة', p:'«جربت تلات طرق لحد ما نجحت» أقوى من «إنت عبقري». الصفة بتتحول لضغط: لو غلطت مرة يبقى «مش عبقري».'},
 {h:'كن محدد', p:'«ساعدت أخوك يشيل الأطباق» أوضح من «إنت ولد طيب». الطفل بيعرف إيه اللي يتكرر.'},
 {h:'امدح المحاولة الصعبة', p:'المدح على الحاجة السهلة بيفقد قيمته. امدح لما بيحاول في حاجة صعبة، حتى لو النتيجة مش كاملة.'},
 {h:'قلل المدح العام', p:'«شاطر» في كل حاجة بتخلي الكلمة بلا معنى، وبتعلم الطفل إن قيمته في رأي الآخرين.'},
 {h:'قول «شكرًا» بدل المدح أحيانًا', p:'«شكرًا إنك ساعدتني» بتعلم المسؤولية والتعاون بدون ما تحوّل كل حاجة لمكافأة.'}
 ]},
 en:{t:'Praise that builds', intro:'Praise is a tool: used badly it creates a child who needs constant applause. Used well it creates a child who tries without fear.',
 body:[
 {h:'Praise the work, not the trait', p:'"You tried three ways until it worked" beats "you are a genius". A trait becomes pressure: one mistake and they are "not a genius".'},
 {h:'Be specific', p:'"You helped your brother carry the plates" is clearer than "you are a good boy". The child knows what to repeat.'},
 {h:'Praise the hard attempt', p:'Praise for easy things loses value. Praise the hard try, even when the result is not complete.'},
 {h:'Cut generic praise', p:'"Good boy" for everything empties the word and teaches that worth lives in other people\'s opinions.'},
 {h:'Sometimes say thank you instead', p:'"Thank you for helping me" teaches responsibility and cooperation without turning everything into a reward.'}
 ]}
},
{
 id:'parent-calm', emoji:'🧘', mins:4,
 ar:{t:'الطفل الغضبان وإنت: إزاي تفضل هادي', intro:'أهم أداة عندك مش الكلام، هو حالتك إنت. الطفل بيقرأ جسمك قبل كلامك.',
 body:[
 {h:'افهم إيه اللي بيحصل جواك', p:'الغضب بيمشي سريع. أول ما تحس بالشد في الكتفين أو ارتفاع الصوت، ده إنذار: خد نفس قبل ما ترد.'},
 {h:'قاعدة ٦ ثواني', p:'اسكت ٦ ثواني. في الغالب هتلاقي نفسك هادي أكتر، والطفل هيتفاجئ برد فعل مختلف.'},
 {h:'قلل الكلام', p:'وقت النوبة، الكلام الكثير بيزوّد التوتر. جملة قصيرة + وجود هادي أقوى.'},
 {h:'اعتذر لما تغلط', p:'«أنا زعقت وإحنا بنتكلم، وأنا آسف» بيعلم الطفل إن الاعتذار قوة، وإن الغلط بيتصلح.'},
 {h:'خد بريك لنفسك', p:'لو حسيت إنك هتنفجر، قول: «أنا محتاج دقيقة وهكون راجع»، واطلع من الغرفة بأمان.'}
 ]},
 en:{t:'The angry child and you: staying calm', intro:'Your most powerful tool is not your words, it is your state. A child reads your body before your speech.',
 body:[
 {h:'Notice what happens inside you', p:'Anger moves fast. The moment you feel tight shoulders or a rising voice, that is the alarm: breathe before you answer.'},
 {h:'The six-second rule', p:'Stay silent for six seconds. You will usually be calmer, and the child will be surprised by a different reaction.'},
 {h:'Say less', p:'During a meltdown, lots of words add tension. One short sentence plus calm presence is stronger.'},
 {h:'Apologise when you get it wrong', p:'"I shouted while we were talking, and I am sorry" teaches that apologising is strength and mistakes get repaired.'},
 {h:'Take a break for yourself', p:'If you feel you will explode, say: "I need a minute and I will be back", and step out safely.'}
 ]}
},
{
 id:'screen-plan', emoji:'📺', mins:5,
 ar:{t:'خطة الشاشات العائلية', intro:'مش هتقدر تمنع الشاشات، لكن تقدر تخليها جزء من يوم منظم مش هي اليوم كله.',
 body:[
 {h:'اكتب العقد', p:'وقت محدد لأيام الدراسة، ووقت مختلف للأجازة، وأوقات ممنوعة: قبل النوم بساعة، أثناء الأكل، في غرفة النوم.'},
 {h:'مؤقت مسموع', p:'الطفل بيتفاجئ لما يقفل فجأة. مؤقت + تنبيه ١٠ و٥ دقايق بيقلل الصراع بشكل كبير.'},
 {h:'بديل جاهز', p:'لو مفيش بديل، الشاشة هي أفضل صديق. جهّز لعبة، خروج، رياضة، أو نشاط قبل وقت الإغلاق.'},
 {h:'محتوى مناسب للسن', p:'راجع التطبيقات والألعاب، وفعّل أدوات الرقابة الأبوية، وخليك قريب في أول أسبوع من أي تطبيق جديد.'},
 {h:'قاعدة العيلة كلها', p:'لو الكبار على الموبايل طول الوقت، القاعدة مش هتشتغل. حدد أوقات خالية من الشاشات للكل.'},
 {h:'متعملش الشاشة عقاب أو مكافأة دايماً', p:'لما الشاشة تبقى مكافأة لكل حاجة، بتتحول لأهم حاجة في البيت.'}
 ]},
 en:{t:'A family screen plan', intro:'You will not eliminate screens, but you can make them part of an organised day rather than the whole day.',
 body:[
 {h:'Write the contract', p:'A set time on school days, a different one on holidays, and off-limits times: an hour before bed, during meals, in the bedroom.'},
 {h:'A visible timer', p:'Children are startled by a sudden switch-off. A timer plus ten- and five-minute warnings cuts the conflict a lot.'},
 {h:'A ready replacement', p:'With no alternative, the screen is the best friend available. Prepare a game, a trip out, sport or an activity before switch-off.'},
 {h:'Age-appropriate content', p:'Review apps and games, turn on parental controls, and stay close for the first week of any new app.'},
 {h:'The whole family\'s rule', p:'If the adults are on the phone all evening, the rule will not work. Set screen-free times for everyone.'},
 {h:'Do not make screens the standing reward or punishment', p:'When screens are the reward for everything, they become the most important thing in the house.'}
 ]}
},
{
 id:'routine', emoji:'🕰️', mins:4,
 ar:{t:'الروتين اللي بيهدي البيت', intro:'الصراع اليومي غالبًا مش على السلوك، هو على الانتقالات: من اللعب للنوم، من البيت للمدرسة.',
 body:[
 {h:'ابدأ بالصباح', p:'جهّز كل حاجة بالليل: شنطة، ملابس، فطار. الصباح الهادي بيقلل ٧٠٪ من الخناق.'},
 {h:'نفس الترتيب كل يوم', p:'الدماغ بتحب التوقع. ٤ خطوات بنفس الترتيب قبل النوم: حمام، بيجامة، حدوتة، نور خفيف.'},
 {h:'تنبيه قبل التغيير', p:'«فاضل ١٠ دقايق، بعدها ٥، بعدها نقفل» بيقلل النوبات اللي بتحصل عند الإغلاق.'},
 {h:'صورة الجدول', p:'اعمل جدول بالصور على الحائط للصغار. الطفل اللي بيشوف الخطوة الجاية بيقاوم أقل.'},
 {h:'الثبات أهم من الكمال', p:'مش كل يوم هيكون مثالي. المهم إن الروتين يرجع في اليوم اللي بعده.'}
 ]},
 en:{t:'The routine that calms the house', intro:'The daily fight is usually not about behaviour; it is about transitions: play to sleep, home to school.',
 body:[
 {h:'Start with the morning', p:'Prepare everything the night before: bag, clothes, breakfast. A calm morning removes most of the friction.'},
 {h:'Same order every day', p:'The brain likes predictability. Four steps in the same order before bed: bath, pyjamas, story, dim light.'},
 {h:'Warn before change', p:'"Ten minutes, then five, then we stop" reduces the meltdowns that come with switch-off.'},
 {h:'A picture schedule', p:'Put a picture schedule on the wall for younger children. A child who sees the next step resists less.'},
 {h:'Consistency over perfection', p:'Not every day will be perfect. What matters is that the routine returns the next day.'}
 ]}
},
{
 id:'when-specialist', emoji:'🩺', mins:5,
 ar:{t:'إمتى تحتاج مختص؟', intro:'معظم المشاكل بتتحل بالوقت والخطة. في علامات لازم تاخدها بجدية وتاخد رأي مختص، وده مش ضعف.',
 body:[
 {h:'علامات في النمو', p:'تأخر واضح في الكلام أو الحركة، فقدان مهارات كان بيعملها، أو عدم تواصل بصري.'},
 {h:'علامات في المدرسة', p:'رفض مدرسة مستمر، تراجع حاد في الدرجات، أو صعوبة واضحة في القراءة والكتابة.'},
 {h:'علامات نفسية', p:'حزن مستمر أسبوعين+، انسحاب كامل، إيذاء نفس، أو كلام عن الموت. الأخيرة طارئة فورًا.'},
 {h:'علامات سلوكية', p:'عدوانية يومية بتأذي، كسر متعمد متكرر، أو خروج عن السيطرة بيمنع الحياة اليومية.'},
 {h:'علامات جسدية', p:'تبول ليلي مستمر بعد ٧ سنوات، صداع أو ألم بطن متكرر مرتبط بالقلق، أو فقدان وزن.'},
 {h:'دور المدرسة', p:'المدرسة شريك: مدرس الفصل، المرشد الطلابي، أو وحدة الدعم. اطلب اجتماعًا مكتوبًا ونتائج واضحة.'},
 {h:'اختيار المختص', p:'طبيب أطفال أولًا للفحص العام، ثم أخصائي نفسي/تخاطب/تربوي حسب الحالة. متبنيش قرار على تشخيص من النت.'}
 ]},
 en:{t:'When do you need a specialist?', intro:'Most problems settle with time and a plan. Some signs deserve professional attention, and asking for it is not weakness.',
 body:[
 {h:'Developmental signs', p:'Clear delay in speech or movement, loss of skills they had, or no eye contact.'},
 {h:'School signs', p:'Ongoing school refusal, a sharp drop in grades, or clear difficulty with reading and writing.'},
 {h:'Emotional signs', p:'Lasting sadness for two weeks or more, full withdrawal, self-harm, or talk of death. The last is an immediate emergency.'},
 {h:'Behavioural signs', p:'Daily aggression that hurts, repeated deliberate breaking, or loss of control that blocks daily life.'},
 {h:'Physical signs', p:'Bedwetting continuing after age 7, repeated headaches or stomach aches tied to anxiety, or weight loss.'},
 {h:'The school\'s role', p:'The school is a partner: class teacher, counsellor, or support unit. Ask for a meeting and written outcomes.'},
 {h:'Choosing a specialist', p:'A paediatrician first for a general check, then a psychologist, speech therapist or educational specialist as needed. Never decide on an internet diagnosis.'}
 ]}
}
];

DATA.faq = [
 {ar:{q:'هل الموقع مجاني بالكامل؟', a:'أيوه، كل المحتوى والأدوات مجانية بدون تسجيل وبدون اشتراك. فيه قسم دعم تطوعي لمن يقدر، وهو اختياري تمامًا ومش شرط لاستخدام أي حاجة.'},
  en:{q:'Is the site completely free?', a:'Yes. All content and tools are free, with no sign-up and no subscription. There is a voluntary support section for those who can, and it is entirely optional and never required.'}},
 {ar:{q:'هل المحتوى ده بديل عن الطبيب أو الأخصائي؟', a:'لا. المحتوى تعليمي عام، وبيقدم خطوات عملية مبنية على مبادئ التربية الإيجابية. لو في علامات خطر (إيذاء نفس، تأخر نمو، عنف)، لازم تراجع مختصًا.'},
  en:{q:'Does this replace a doctor or specialist?', a:'No. The content is general education with practical steps based on positive parenting. If there are red flags (self-harm, developmental delay, violence), see a professional.'}},
 {ar:{q:'ابني عنده سنتين وبيرمي نفسه على الأرض في السوق. أبدأ منين؟', a:'ابدأ من الوقاية: أكل ونوم قبل الخروج، وخطة واضحة قبل الدخول، والخروج من المكان بهدوء لما تبدأ النوبة. التفاصيل في صفحة «نوبات الغضب» و«الغضب في الأماكن العامة».'},
  en:{q:'My two-year-old throws himself down in the shop. Where do I start?', a:'Start with prevention: food and sleep before going out, a clear plan before entering, and leaving calmly when it starts. See the tantrums and public meltdown pages.'}},
 {ar:{q:'كام مرة أعيد الطلب قبل ما أعاقب؟', a:'مرة واحدة واضحة، مع تنفيذ اللي قلته. التكرار ٥ مرات بيعلّم الطفل إن أول ٤ مرات مش جدية.'},
  en:{q:'How many times should I repeat a request before consequences?', a:'Once, clearly, then follow through. Repeating five times teaches the child the first four are not serious.'}},
 {ar:{q:'هل العقاب البدني ممنوع تمامًا؟', a:'أيوه. الأبحاث بتوضح إن الضرب بيوقف السلوك لحظيًا لكنه بيزيد القلق والعدوانية على المدى البعيد، وبيعلّم الطفل إن الأقوى هو اللي بيحل.'},
  en:{q:'Is physical punishment ever acceptable?', a:'No. Research shows it stops behaviour for a moment but raises anxiety and aggression over time, and teaches that the stronger person solves problems.'}},
 {ar:{q:'ابني بيكذب دايماً، أعاقبه؟', a:'الأول افهم السبب: غالبًا خوف من العقاب. قلل الخوف، امدح الصدق، واسأل «إيه اللي حصل» بدل «إنت كذبت». التفاصيل في صفحة الكذب.'},
  en:{q:'My child lies constantly. Should I punish?', a:'First find the reason: usually fear of punishment. Lower the fear, praise honesty, and ask "what happened" instead of "did you lie". See the lying page.'}},
 {ar:{q:'قد إيه وقت شاشة مناسب لطفل ٥ سنوات؟', a:'ساعة يوميًا كحد أقصى لمحتوى مناسب للسن، وبدون شاشة قبل النوم بساعة. المهم الاتفاق والثبات أكتر من الرقم نفسه.'},
  en:{q:'How much screen time suits a five-year-old?', a:'Up to one hour a day of age-appropriate content, with no screens an hour before bed. The agreement and consistency matter more than the exact number.'}},
 {ar:{q:'ابني عنده ١٣ سنة وقافل باب أوضته. أفتش في هاتفه؟', a:'الأفضل اتفاق واضح على الخصوصية والسلامة بدل التفتيش الدائم. التفتيش بيبني سرية أكتر. لو في خطر حقيقي (تهديد، ابتزاز)، التدخل مبرر واشرح السبب.'},
  en:{q:'My 13-year-old shuts the door. Should I search his phone?', a:'A clear agreement on privacy and safety beats constant searching, which builds more secrecy. If there is real risk (threats, blackmail), stepping in is justified, and explain why.'}},
 {ar:{q:'أنا وأبو الطفل مختلفين في أسلوب التربية. نعمل إيه؟', a:'اتفقوا على ٣ قواعد أساسية بس، وما تصححوش بعض قدام الطفل، واعملوا مراجعة أسبوعية قصيرة. التفاصيل في مقال «لما الأب والأم يختلفوا».'},
  en:{q:'My partner and I parent differently. What do we do?', a:'Agree three core rules, do not correct each other in front of the child, and hold a short weekly review. See the article "When parents disagree".'}},
 {ar:{q:'الموقع بيحفظ بياناتي؟', a:'لا. الموقع بيحفظ في متصفحك بس اختيار اللغة والأدوات اللي بتستخدمها (زي الروتين أو جدول النجوم)، ومفيش حسابات ولا بيانات بترفع لسيرفر.'},
  en:{q:'Does the site store my data?', a:'No. Your browser stores only your language choice and tool settings (such as a routine or star chart). There are no accounts and nothing is uploaded to a server.'}},
 {ar:{q:'الأدوات بتطبع إزاي؟', a:'افتح الأداة، اختار المهام، وبعدها اضغط «طباعة». هيطلع لك ملف PDF أو طباعة مباشرة، وبعدها علّق الورقة في مكان واضح للطفل.'},
  en:{q:'How do I print the tools?', a:'Open a tool, choose the tasks, then press Print. You get a PDF or a direct print, and then pin the sheet somewhere the child can see it.'}},
 {ar:{q:'ابني عنده تأخر في الكلام. أستنى ولا أروح لدكتور؟', a:'لو عنده ١٦ شهر بدون أي كلمة، أو سنتين بدون جملة من كلمتين، راجع طبيب أطفال أو أخصائي تخاطب. التدخل المبكر بيفرق كتير.'},
  en:{q:'My child is late talking. Wait or see a doctor?', a:'If there are no words by 16 months, or no two-word phrase by two years, see a paediatrician or speech therapist. Early support makes a big difference.'}},
 {ar:{q:'بنتي بتبكي قبل المدرسة كل يوم. أسيبلها يوم؟', a:'الغياب الطويل بيصعّب الرجوع. الأفضل تعرف السبب، وتتفق مع المدرسة، وترجّعها بخطة تدريجية. لو في نوبات هلع أو أعراض جسدية شديدة، استشر مختصًا.'},
  en:{q:'My daughter cries before school every day. Should I let her stay home?', a:'Long absence makes returning harder. Better to find the cause, agree a plan with the school, and return gradually. If there is panic or severe physical symptoms, see a professional.'}},
 {ar:{q:'هل فيه محتوى للإنجليزي؟', a:'أيوه، كل الصفحات والمشاكل والأدوات متوفرة بالعربي والإنجليزي. اضغط زر EN في الأعلى.'},
  en:{q:'Is there English content?', a:'Yes. Every page, problem and tool is available in Arabic and English. Press the EN button at the top (the button shows AR in English mode).'}},
 {ar:{q:'أقدر أشارك المحتوى مع مدرسة أو مجموعة؟', a:'أيوه، شارك اللينك بحرية. المحتوى للاستخدام الشخصي والتعليمي، ويفضّل ذكر المصدر عند النقل.'},
  en:{q:'Can I share the content with a school or group?', a:'Yes, share the link freely. The content is for personal and educational use; please credit the source when reposting.'}}
];

/* ===== خطة الأسبوع والمسار والاختبارات والأنشطة والقصص ===== */
DATA.habits = [
  {id:'sleep', emoji:'🌙', ar:'النوم في الوقت', en:'Sleeping on time'},
  {id:'study', emoji:'📚', ar:'المذاكرة يوميًا', en:'Daily study'},
  {id:'screens', emoji:'📱', ar:'تقليل الشاشات', en:'Less screen time'},
  {id:'food', emoji:'🥗', ar:'أكل صحي', en:'Healthy eating'},
  {id:'calm', emoji:'🧘', ar:'الكلام بهدوء', en:'Talking calmly'},
  {id:'help', emoji:'🏠', ar:'مساعدة في البيت', en:'Helping at home'}
];

DATA.tests = [
{
 id:'behaviour', emoji:'🧩',
 ar:{t:'تقييم السلوك العام', d:'١٢ سؤالًا تعطيك صورة سريعة عن سلوك طفلك في آخر أسبوعين. النتيجة إرشادية ومش تشخيص.',
 questions:['بيصرخ أو يغضب بسرعة على أقل حاجة','بيرفض الأوامر البسيطة بشكل يومي','بيضرب أو يأذي أخواته أو أصدقاءه','بيكذب أو يخفي الحقائق','بيكسر أو يخرّب حاجات بشكل متعمد','صعب عليه يستنى دوره أو يصبر','بيتجاهل الكلام لحد ما الصوت يعلى','بيقفل على الشاشة ويغضب لما تطلب منه يقفل','بيعيط قبل المدرسة أو قبل النوم','بينسحب من اللعب مع الأطفال','بيرفض الأكل أو يعمل مشكلة على الطربيزة','بيحتاج تشجيع كبير عشان يجرب حاجة جديدة'],
 bands:[{min:0,max:6,ar:'السلوك في المدى الطبيعي. كمّل الروتين والمدح المحدد.',en:'Behaviour is within the normal range. Keep the routine and specific praise.'},{min:7,max:14,ar:'في علامات تحتاج خطة واضحة. ابدأ بأسوأ ٣ سلوكيات فقط، وطبّق خطة صفحة المشكلة المناسبة أسبوعين.',en:'There are signs that need a clear plan. Start with the worst three behaviours only and apply the matching problem plan for two weeks.'},{min:15,max:24,ar:'الضغط عالي ومحتاج تدخل منظم. ابدأ بأداة «سجل السلوك» أسبوع، ولو استمر بعد ٤ أسابيع استشر مختصًا.',en:'Pressure is high and needs structured help. Start with the weekly behaviour log, and if it continues after four weeks see a professional.'}]},
 en:{t:'General behaviour check', d:'12 questions giving a quick picture of your child over the last two weeks. The result is guidance, not a diagnosis.',
 questions:['Shouts or gets angry at the smallest thing','Refuses simple instructions daily','Hits or hurts siblings or friends','Lies or hides the truth','Breaks things on purpose','Finds it hard to wait their turn or be patient','Ignores you until your voice rises','Stays on screens and gets angry when asked to stop','Cries before school or before bed','Withdraws from playing with other children','Refuses food or creates trouble at the table','Needs a lot of encouragement to try something new'],
 bands:[{min:0,max:6,ar:'السلوك في المدى الطبيعي. كمّل الروتين والمدح المحدد.',en:'Behaviour is within the normal range. Keep the routine and specific praise.'},{min:7,max:14,ar:'في علامات تحتاج خطة واضحة. ابدأ بأسوأ ٣ سلوكيات فقط، وطبّق خطة صفحة المشكلة المناسبة أسبوعين.',en:'There are signs that need a clear plan. Start with the worst three behaviours only and apply the matching problem plan for two weeks.'},{min:15,max:24,ar:'الضغط عالي ومحتاج تدخل منظم. ابدأ بأداة «سجل السلوك» أسبوع، ولو استمر بعد ٤ أسابيع استشر مختصًا.',en:'Pressure is high and needs structured help. Start with the weekly behaviour log, and if it continues after four weeks see a professional.'}]}
},
{
 id:'screens', emoji:'📱',
 ar:{t:'تقييم وقت الشاشات', d:'٨ أسئلة عن علاقة طفلك بالشاشات. النتيجة تقول لك هل تحتاج عقد شاشات مكتوب.',
 questions:['بيستخدم الشاشة أكتر من ساعتين في يوم المدرسة','بيطلب الموبايل أول حاجة الصبح','بيغضب أو يعيط لما تقفل الشاشة','بيخبي وقت استخدامه أو بيكذب فيه','بيستخدم الشاشة قبل النوم','بيقصر في الواجب أو المدرسة بسببها','مش بيلاقي حاجة يعملها غير الشاشة','بيقلق أو يتوتر لو الموبايل مش معاه'],
 bands:[{min:0,max:4,ar:'الوضع تحت السيطرة. حافظ على الأوقات الممنوعة (قبل النوم والأكل).',en:'Things are under control. Keep the off-limits times (before bed, meals).'},{min:5,max:9,ar:'محتاج اتفاق مكتوب وبدائل. ابدأ بأداة «عقد الشاشات» ومؤقت مسموع.',en:'You need a written agreement and alternatives. Start with the screen contract tool and a visible timer.'},{min:10,max:16,ar:'الاستخدام بيتحكم في اليوم. طبّق العقد + بديل رياضي/اجتماعي، ولو الغضب شديد استشر مختصًا.',en:'Use is running the day. Apply the contract plus a sport or social alternative, and if anger is severe see a professional.'}]},
 en:{t:'Screen-time check', d:'Eight questions about your child\'s relationship with screens. The result tells you whether you need a written screen contract.',
 questions:['Uses screens more than two hours on a school day','Asks for the phone first thing in the morning','Gets angry or cries when the screen goes off','Hides or lies about usage time','Uses screens before bed','Falls behind on homework or school because of it','Finds nothing else to do but screens','Gets anxious when the phone is not with them'],
 bands:[{min:0,max:4,ar:'الوضع تحت السيطرة. حافظ على الأوقات الممنوعة (قبل النوم والأكل).',en:'Things are under control. Keep the off-limits times (before bed, meals).'},{min:5,max:9,ar:'محتاج اتفاق مكتوب وبدائل. ابدأ بأداة «عقد الشاشات» ومؤقت مسموع.',en:'You need a written agreement and alternatives. Start with the screen contract tool and a visible timer.'},{min:10,max:16,ar:'الاستخدام بيتحكم في اليوم. طبّق العقد + بديل رياضي/اجتماعي، ولو الغضب شديد استشر مختصًا.',en:'Use is running the day. Apply the contract plus a sport or social alternative, and if anger is severe see a professional.'}]}
},
{
 id:'sleep', emoji:'🌙',
 ar:{t:'تقييم النوم', d:'٨ أسئلة عن نوم طفلك. النتيجة تساعدك تبدأ من أهم خطوة.',
 questions:['بياخد أكتر من ٣٠ دقيقة عشان ينام','بيصحى بالليل أكتر من مرة','بيجي على سريركم كل ليلة','بيصحى متعب ومزاجه سيء','نومه أقل من الساعات الموصى بها لسنه','بيستخدم شاشة قبل النوم','بينام في وقت مختلف كل يوم','بيشخر أو بيتنفس من بقه أثناء النوم'],
 bands:[{min:0,max:3,ar:'نومه كويس. حافظ على نفس الروتين والوقت.',en:'Sleep is fine. Keep the same routine and time.'},{min:4,max:8,ar:'في مشكلة نوم واضحة. ابدأ بـ«مولّد الروتين» + وقت نوم ثابت + إيقاف الشاشة قبل النوم بساعة.',en:'There is a clear sleep problem. Start with the routine builder, a fixed bedtime, and no screens an hour before bed.'},{min:9,max:16,ar:'مشكلة نوم مؤثرة. طبّق الروتين أسبوعين، ولو الشخير أو التنفس من الفم موجود راجع طبيب أطفال.',en:'A significant sleep problem. Apply the routine for two weeks, and if snoring or mouth breathing is present see a paediatrician.'}]},
 en:{t:'Sleep check', d:'Eight questions about your child\'s sleep. The result helps you start with the most important step.',
 questions:['Takes more than 30 minutes to fall asleep','Wakes more than once at night','Ends up in your bed every night','Wakes up tired and in a bad mood','Sleeps less than the recommended hours for their age','Uses screens before bed','Falls asleep at a different time every day','Snores or breathes through the mouth during sleep'],
 bands:[{min:0,max:3,ar:'نومه كويس. حافظ على نفس الروتين والوقت.',en:'Sleep is fine. Keep the same routine and time.'},{min:4,max:8,ar:'في مشكلة نوم واضحة. ابدأ بـ«مولّد الروتين» + وقت نوم ثابت + إيقاف الشاشة قبل النوم بساعة.',en:'There is a clear sleep problem. Start with the routine builder, a fixed bedtime, and no screens an hour before bed.'},{min:9,max:16,ar:'مشكلة نوم مؤثرة. طبّق الروتين أسبوعين، ولو الشخير أو التنفس من الفم موجود راجع طبيب أطفال.',en:'A significant sleep problem. Apply the routine for two weeks, and if snoring or mouth breathing is present see a paediatrician.'}]}
}
];

DATA.activities = [
{id:'feelings', emoji:'😊',
 ar:{t:'بطاقات المشاعر', d:'١٢ بطاقة مشاعر بالوجوه. اطبعها، قصّها، واسأل طفلك «إنت حاسس إيه دلوقتي؟» كل يوم.',
 intro:'الطفل اللي بيعرف يسمّي مشاعره بيقل غضبه. اطبع البطاقات واستخدموها كل يوم قبل النوم أو بعد المدرسة.',
 cards:['😀 فرحان','😢 زعلان','😡 غضبان','😨 خايف','😴 تعبان','🤢 مش مرتاح','😳 متكسف','🤗 محتاج حضن','😤 متضايق','🥰 بحبك','😔 وحيد','🤩 متحمس']},
 en:{t:'Feelings cards', d:'12 feeling cards with faces. Print, cut, and ask your child "how do you feel now?" every day.',
 intro:'A child who can name feelings has fewer meltdowns. Print the cards and use them daily before bed or after school.',
 cards:['😀 Happy','😢 Sad','😡 Angry','😨 Scared','😴 Tired','🤢 Uncomfortable','😳 Embarrassed','🤗 Need a hug','😤 Annoyed','🥰 I love you','😔 Lonely','🤩 Excited']}},
{id:'routine-cards', emoji:'🖼️',
 ar:{t:'بطاقات الروتين المصورة', d:'بطاقات لكل خطوة في الصباح وقبل النوم. علّقها بالترتيب عشان الطفل يتبعها لوحده.',
 intro:'الطفل اللي بيشوف الخطوة الجاية بيقاوم أقل. اطبع، قص، وعلّق بالترتيب على الحائط أو باب الأوضة.',
 cards:['⏰ أصحى','🚿 أغسل وشي','🪥 أفرّش سناني','👕 ألبس','🥣 أفطر','🎒 أجهّز الشنطة','🚪 أخرج','🍽️ أتعشى','🛁 أستحم','📖 حدوتة','🌙 أنام']},
 en:{t:'Picture routine cards', d:'A card for each step of the morning and bedtime. Hang them in order so the child follows alone.',
 intro:'A child who sees the next step resists less. Print, cut, and hang them in order on the wall or bedroom door.',
 cards:['⏰ Wake up','🚿 Wash my face','🪥 Brush my teeth','👕 Get dressed','🥣 Breakfast','🎒 Pack my bag','🚪 Leave','🍽️ Dinner','🛁 Bath','📖 Story','🌙 Sleep']}},
{id:'what-if', emoji:'🃏',
 ar:{t:'لعبة «لو حصل… هعمل…»', d:'١٢ موقف تدريبي. اسحب بطاقة واسأل طفلك: هتعمل إيه؟ ده تدريب على القرار قبل ما يحصل.',
 intro:'الطفل بيتصرف بالتدريب مش بالمحاضرة. العبوا ٣ بطاقات كل يوم قبل النوم.',
 cards:['حد غريب كلمك في الشارع','توهت في السوق','حد ضربك في المدرسة','صاحبك طلب منك تكذب على ماما','حسيت إنك عايز تضرب أخوك','حد أخذ حاجتك بدون إذن','غلطت وكسرت حاجة','حد سخر من شكل','صاحبك بيقول ألفاظ وحشة','خفت من حاجة في أوضة لوحدك','مش فاهم الواجب','حسيت إنك مش عايز تروح المدرسة']},
 en:{t:'"If this happens… I will…" game', d:'12 practice situations. Draw a card and ask your child what they would do: decision practice before it happens.',
 intro:'Children act from practice, not lectures. Play three cards a night before bed.',
 cards:['A stranger spoke to you in the street','You got lost in the market','Someone hit you at school','A friend asked you to lie to mum','You felt like hitting your brother','Someone took your things without asking','You made a mistake and broke something','Someone mocked how you look','A friend uses bad words','You got scared alone in a room','You do not understand the homework','You feel you do not want to go to school']}},
{id:'praise', emoji:'💛',
 ar:{t:'بطاقات المدح', d:'١٢ جملة مدح محددة. اطبعها وعلّقها في المطبخ كتذكير لنفسك.',
 intro:'المدح المحدد بيبني ثقة حقيقية. اطبع البطاقات واقرأ واحدة كل صباح.',
 cards:['شكرًا إنك ساعدت من غير ما أطلب','جربت تاني لحد ما نجحت','استنيت دورك بصبر','حكيت لي الحقيقة','رتبت حاجتك لوحدك','كلامك كان هادي وقت الغضب','اعتذرت، ده شجاعة','حاولت في حاجة صعبة','ساعدت أخوك','خلّصت اللي بدأته','سألت سؤال ذكي','اخترت صح']},
 en:{t:'Praise cards', d:'12 specific praise sentences. Print and pin them in the kitchen as a reminder for yourself.',
 intro:'Specific praise builds real confidence. Print the cards and read one each morning.',
 cards:['Thank you for helping without being asked','You tried again until it worked','You waited your turn patiently','You told me the truth','You tidied your things yourself','Your voice was calm when you were angry','You apologised, that is courage','You tried something hard','You helped your brother','You finished what you started','You asked a clever question','You chose well']}},
{id:'calm', emoji:'🌬️',
 ar:{t:'عجلة الخيارات الهادية', d:'٦ خيارات يختار منها الطفل وقت الغضب بدل الصراخ. اطبعها وعلّقها في مكان واضح.',
 intro:'وقت النوبة الدماغ مش قادر يفكر. العجلة بتديله اختيار جاهز: نفس عميق، مية، حضن، مكان هادي، ضغط المخدة، رسم.',
 cards:['🌬️ نفس عميق ٥ مرات','💧 أشرب مية','🤗 حضن','🪑 أقعد في مكان هادي','🛏️ أضغط المخدة','✏️ أرسم اللي حاسس بيه']},
 en:{t:'Calm choices wheel', d:'Six choices a child can pick in anger instead of shouting. Print and pin it somewhere visible.',
 intro:'In a meltdown the thinking brain is offline. The wheel gives a ready choice: deep breaths, water, a hug, a quiet spot, squeezing a pillow, drawing.',
 cards:['🌬️ Five deep breaths','💧 Drink water','🤗 A hug','🪑 Sit somewhere quiet','🛏️ Squeeze a pillow','✏️ Draw how I feel']}},
{id:'dinner', emoji:'🍽️',
 ar:{t:'بطاقات أسئلة العشاء', d:'٢٠ سؤالًا يفتح كلام العيلة على الطربيزة بدل الصمت والموبايل.',
 intro:'أحسن الكلام بيطلع في الأكل. اطبع البطاقات وحطها في علبة على الطربيزة، وكل يوم واحد يسحب.',
 cards:['إيه أحلى حاجة حصلت النهاردة؟','إيه أصعب حاجة؟','لو عندك قوة خارقة هتعمل إيه؟','مين صاحبك المفضل وليه؟','إيه الحاجة اللي نفسك تتعلمها؟','لو سافرت أي مكان، هتروح فين؟','إيه اللي بيخليك تضحك؟','إيه أحلى أكلة عندك؟','حاجة عملتها النهاردة وافتخرت بيها؟','لو بقيت مدرس، هتعلّم إيه؟','إيه الحاجة اللي بتخاف منها؟','مين الشخص اللي بتحبه أكتر في العيلة؟','إيه أحسن حاجة في مدرستك؟','لو عندك ١٠٠ ريال، هتعمل بيهم إيه؟','إيه الحاجة اللي نفسك تغيرها في البيت؟','مين بيساعدك لما تكون زعلان؟','إيه أحلى مكان بتحب تقعد فيه؟','إيه الحاجة اللي عايز تتعلمها مني؟','لو بقيت كبير، هتشتغل إيه؟','إيه اللي نفسك أعمل معاك أكتر؟']},
 en:{t:'Dinner question cards', d:'20 questions that open family talk at the table instead of silence and phones.',
 intro:'The best talk happens over food. Print the cards, put them in a box on the table, and draw one each day.',
 cards:['What was the best part of today?','What was the hardest part?','If you had a superpower, what would you do?','Who is your best friend and why?','What do you want to learn?','If you could travel anywhere, where?','What makes you laugh?','What is your favourite food?','Something you did today you are proud of?','If you were a teacher, what would you teach?','What are you afraid of?','Who do you love most in the family?','What is the best thing about your school?','If you had 100 riyals, what would you do?','What would you change at home?','Who helps you when you are sad?','What is your favourite place to sit?','What do you want to learn from me?','What job would you like when you grow up?','What do you want us to do together more?']}},
{id:'sibling-deal', emoji:'🤝',
 ar:{t:'اتفاق الأخوات', d:'ورقة اتفاق بين الأخوات: ٥ قواعد + توقيعات. بتحوّل الخناق لمشروع مشترك.',
 intro:'اكتبوا القواعد سوا، وكل واحد يوقّع. علّقوها في أوضتهم.',
 cards:['بنطلب الإذن قبل ما ناخد حاجة مش بتاعتنا','بنحل الخلاف بالكلام مش بالإيد','بنشارك في الألعاب بالتناوب','بنقول «تعبان/مش مرتاح» بدل ما نزعق','بنعتذر لما نغلط ونسامح بسرعة']},
 en:{t:'Siblings agreement', d:'A written deal between siblings: five rules plus signatures. It turns fighting into a shared project.',
 intro:'Write the rules together and each child signs. Pin it in their room.',
 cards:['We ask before taking something that is not ours','We settle fights with words, not hands','We take turns in games','We say "I am tired or upset" instead of shouting','We apologise when wrong and forgive quickly']}}
];

DATA.stories = [
 {ar:'حدوتة «الولد اللي اتعلم يقول لأ» — عن الرفض بأدب وحدود الشخصية.', en:'"The boy who learned to say no" — about polite refusal and personal limits.'},
 {ar:'حدوتة «الصندوق اللي فيه غضب» — عن التعبير عن الغضب بدون أذى.', en:'"The box full of anger" — expressing anger without hurting anyone.'},
 {ar:'حدوتة «أختي الصغيرة» — عن الغيرة من المولود الجديد.', en:'"My little sister" — about jealousy of a new baby.'},
 {ar:'حدوتة «أول يوم مدرسة» — عن الخوف من الجديد.', en:'"First day at school" — about fear of the new.'},
 {ar:'حدوتة «الكلمة الطيبة» — عن أثر الكلام على الآخرين.', en:'"The kind word" — about how words affect others.'},
 {ar:'حدوتة «الصدق أرحم» — عن الكذب والخوف من العقاب.', en:'"Honesty is kinder" — about lying and fear of punishment.'},
 {ar:'حدوتة «النملة اللي مابتستسلمش» — عن المثابرة والثقة.', en:'"The ant that did not give up" — about persistence and confidence.'},
 {ar:'حدوتة «وقت الشاشة» — عن اللعب الحقيقي والوقت المنظم.', en:'"Screen time" — about real play and organised time.'}
];

/* ===== حديثي الولادة ===== */
DATA.newborn = {
 ar:{
  t:'حديثي الولادة (٠–١٢ شهرًا)',
  d:'أهم ما تحتاجه في أول سنة: رضاعة كافية، نوم آمن، وتعرف متى تلجأ للطبيب فورًا.',
  secs:[
   {h:'الرضاعة', p:'الرضاعة الطبيعية عند الطلب: ٨–١٢ مرة في اليوم في الشهور الأولى، والرضعة ممكن تطول ١٠–٤٠ دقيقة. علامات كفاية الحليب: ٦ حفاضات مبللة أو أكتر يوميًا، وزن بيزيد، وطفل هادي بعد الرضعة. جشّئه بعد كل رضعة، ومتعطيهوش ماء أو عسل قبل ٦ شهور. لو بيرضع صناعي، اتبع تعليمات العلبة بدقة ومتعملش الحليب أكثف «عشان يشبع».'},
   {h:'النوم الآمن', p:'حديث الولادة بينام ١٤–١٧ ساعة موزعة على اليوم. نومه على ظهره في سرير ثابت وقاعدة صلبة، بدون وسادة أو بطانية ثقيلة أو ألعاب، وفي نفس أوضة الوالدين أول ٦ شهور على الأقل. متستخدمش «منوم» أو أعشاب من غير استشارة طبيب.'},
   {h:'المغص والبكاء', p:'البكاء المسائي المطول (٢–٣ ساعات) طبيعي ويبدأ من الأسبوع ٢–٣ ويخف عند ٣–٤ شهور. اللي بيساعد: حمل الطفل، تدليك البطن بحركة دائرية، صوت أبيض، ولفّه بقماش. اللي مش بيساعد: هزّه بعنف أو تركه يبكي ساعات. لو البكاء معاه حرارة أو قيء أخضر أو دم في الحفاض أو خمول، روح للطبيب فورًا.'},
   {h:'التطعيمات', p:'جدول التطعيمات بيختلف من دولة لدولة، والمواعيد المهمة مسجلة في بطاقة التطعيم اللي بتستلمها من المستشفى. راجع البطاقة مع طبيب الأطفال في كل زيارة، وسجّل الموعد الجاي في التقويم. التطعيمات الأساسية مجانية ضمن الجدول الوطني في السعودية ومصر. متأجلش تطعيم بسبب زكام بسيط — اسأل الطبيب.'},
   {h:'علامات تحتاج طبيب فورًا', p:'حرارة ٣٨ أو أكتر في أول ٣ شهور، صعوبة تنفس أو شفاه مزرقّة، رفض الرضاعة أو قلة تبول، اصفرار شديد أو منتشر، خمول شديد أو بكاء عالي النبرة بشكل غير معتاد، أو سقوط على الرأس.'}
  ]},
 en:{
  t:'Newborns (0–12 months)',
  d:'What matters most in the first year: enough feeding, safe sleep, and knowing when to call a doctor at once.',
  secs:[
   {h:'Feeding', p:'Breastfeed on demand: 8–12 feeds a day in the early months, and a feed can last 10–40 minutes. Signs of enough milk: six or more wet nappies a day, weight going up, and a settled baby after feeds. Burp after each feed, and give no water or honey before six months. With formula, follow the tin exactly and never make it stronger to "fill them up".'},
   {h:'Safe sleep', p:'A newborn sleeps 14–17 hours across the day. Put them on their back on a firm mattress in a fixed cot, with no pillow, heavy blanket or toys, in the parents\' room for at least the first six months. No sleep aids or herbal remedies without a doctor.'},
   {h:'Colic and crying', p:'Long evening crying (2–3 hours) is normal, starts around week 2–3 and eases by 3–4 months. What helps: holding, gentle circular tummy massage, white noise, swaddling. What does not: shaking or leaving them to cry for hours. If crying comes with fever, green vomit, blood in the nappy or unusual drowsiness, see a doctor at once.'},
   {h:'Vaccinations', p:'Schedules differ by country, and the dates are recorded on the vaccination card you get from the hospital. Review it with your paediatrician at every visit and put the next date in your calendar. Core vaccines are free under the national schedule in Saudi Arabia and Egypt. Do not delay a vaccine for a mild cold; ask the doctor.'},
   {h:'Call a doctor immediately', p:'A temperature of 38°C or more in the first three months, difficulty breathing or bluish lips, refusing feeds or fewer wet nappies, severe or spreading jaundice, unusual drowsiness or a high-pitched cry, or any fall onto the head.'}
  ]}
};

DATA.ageCalc = {
 ar:{t:'حاسبة عمر الطفل', d:'احسب عمر الطفل بالسنين والشهور والأيام، والعمر الهجري التقريبي، والموعد الجاي لعيد ميلاده.',
     bd:'تاريخ الميلاد', calc:'احسب', age:'العمر', years:'سنة', months:'شهر', days:'يوم',
     total:'إجمالي الأيام', next:'عيد الميلاد الجاي بعد', hijri:'العمر الهجري (تقريبي)',
     note:'العمر الهجري تقريبي (± يوم) لأنه بيعتمد على تقويم حسابي، والتاريخ الفعلي بيتأكد برؤية الهلال.'},
 en:{t:'Child age calculator', d:'Work out your child\'s age in years, months and days, the approximate Hijri age, and the next birthday countdown.',
     bd:'Date of birth', calc:'Calculate', age:'Age', years:'years', months:'months', days:'days',
     total:'Total days', next:'Next birthday in', hijri:'Hijri age (approximate)',
     note:'The Hijri age is approximate (± a day) because it uses a calculated calendar; the actual date depends on the moon sighting.'}
};

DATA.growth = {
 ar:{t:'تتبع النمو والقياسات', d:'سجّل الطول والوزن ومحيط الرأس كل شهر أو شهرين، وشوف الفرق. القياسات محفوظة على جهازك فقط.',
   date:'التاريخ', height:'الطول (سم)', weight:'الوزن (كجم)', head:'محيط الرأس (سم)', note:'ملاحظة', add:'أضف قياس', del:'حذف',
   none:'مفيش قياسات مسجلة بعد.', table:'القياسات المسجلة', change:'الفرق عن أول قياس', print:'🖨️ طباعة السجل',
   tip:'القياسات لوحدها مش تشخيص: الطبيب هو اللي يقارنها بمنحنيات النمو حسب العمر والجنس. سجّل الأرقام وخدها معاك للزيارة.'},
 en:{t:'Growth tracker', d:'Record height, weight and head circumference every month or two and see the change. Measurements stay on your device only.',
   date:'Date', height:'Height (cm)', weight:'Weight (kg)', head:'Head (cm)', note:'Note', add:'Add measurement', del:'Delete',
   none:'No measurements saved yet.', table:'Saved measurements', change:'Change since first', print:'🖨️ Print the log',
   tip:'Measurements alone are not a diagnosis: your doctor compares them with growth charts for age and sex. Record the numbers and take them to the visit.'}
};

DATA.rewards = {
 ar:{t:'جدول المكافآت والعقوبات المناسب لكل عمر', d:'المكافأة بتعلّم السلوك الصح، والعقاب بيعلم الخوف بس. الجدول ده بيقول إيه المناسب لكل سن.',
  cols:{age:'السن', rewards:'مكافآت مناسبة', conseq:'عقوبات/نتائج منطقية', avoid:'تجنّب'},
  bands:[
   {age:'٢–٤ سنوات', rewards:['مدح فوري محدد + تصفيق','ستيكر على اليد','٥ دقايق لعبة مفضلة','اختيار الأكلة أو الحكاية','حضن وكلمة «ساعدتني»'],
    conseq:['إيقاف النشاط مؤقتًا («هنقفل التلفزيون ٥ دقايق»)','إصلاح الضرر سوا (لمّ اللي اتكسر)','حرمان مؤقت من اللعبة اللي اتستخدمت غلط','وقت هادي في مكان محدد دقيقة لكل سنة من عمره'],
    avoid:['الضرب أو الصراخ','حرمان من الأكل أو النوم','تهديدات مش هتنفذها']},
   {age:'٥–٧ سنوات', rewards:['نظام نجوم أسبوعي مع مكافأة نهاية الأسبوع','اختيار نشاط العيلة','وقت خاص مع بابا أو ماما','شارة/شهادة مطبوعة','تأخير وقت النوم ١٥ دقيقة'],
    conseq:['خصم نجمة عند تكرار السلوك','إعادة الترتيب/التنظيف','إيقاف الشاشة لبقية اليوم','الاعتذار وإصلاح الضرر'],
    avoid:['التهديد بالإهمال أو «هسيبك»','المقارنة بالأخوات','عقاب جماعي']},
   {age:'٨–١٠ سنوات', rewards:['نقاط تُستبدل بحاجة صغيرة','يوم خاص مع الوالد','اختيار عشاء العيلة','وقت إضافي للهواية','مسؤولية جديدة (ثقة)'],
    conseq:['خصم نقاط متفق عليها مقدمًا','إصلاح الضرر بفلوس المصروف أو بالشغل','حرمان من نشاط مرتبط بالسلوك','جلسة حل مشكلة مكتوبة'],
    avoid:['العقاب البدني','الفضيحة قدام الأصحاب','سحب الموبايل بشكل عشوائي']},
   {age:'١١–١٣ سنة', rewards:['وقت شاشة إضافي متفق عليه','خروج مع صديق','اختيار فيلم العيلة','مصروف إضافي مقابل مسؤولية','خصوصية أكبر (باب مقفول)'],
    conseq:['خصم امتياز متفق عليه','إعادة المهمة بشكل صحيح','تقييد الخروج أسبوع','تعويض بالعمل المنزلي'],
    avoid:['التفتيش كعقاب','السخرية قدام الناس','التهديد بالطرد من البيت']},
   {age:'١٤–١٨ سنة', rewards:['استقلال أكبر (وقت رجوع أوسع)','مصروف مقابل مهام حقيقية','اختيار نشاط/رحلة','ثقة في قرار شخصي','دعم لهواية'],
    conseq:['نتائج منطقية متفق عليها مكتوبة','تعويض مالي عن ضرر','تقييد مؤقت للامتيازات','جلسة حوار مع طرف محايد لو الخلاف كبير'],
    avoid:['العنف أو الإهانة','سحب كل الامتيازات دفعة واحدة','المقارنة بالآخرين']}
  ],
  rules:['المكافأة تكون فورية للصغار، ومتفق عليها كتابة للكبار.','النتيجة المنطقية مرتبطة بالسلوك (كسر حاجة = إصلاحها).','متعاقبش وقت الغضب — استنى لما تهدى.','العقاب مبيبقاش أبدًا على الأكل أو النوم أو الحب.','امدح السلوك الصح ٣ مرات على كل مرة تعاقب فيها.']},
 en:{t:'Age-by-age rewards and consequences', d:'Rewards teach the right behaviour; punishment only teaches fear. Here is what fits each age.',
  cols:{age:'Age', rewards:'Suitable rewards', conseq:'Logical consequences', avoid:'Avoid'},
  bands:[
   {age:'2–4 years', rewards:['Immediate specific praise plus clapping','A sticker on the hand','Five minutes of a favourite game','Choosing the meal or the story','A hug and "you helped me"'],
    conseq:['Pause the activity briefly ("TV off for five minutes")','Repair together (wipe up what broke)','Temporary loss of the toy that was misused','Quiet time, one minute per year of age'],
    avoid:['Hitting or shouting','Withholding food or sleep','Threats you will not carry out']},
   {age:'5–7 years', rewards:['A weekly star chart with a weekend reward','Choosing a family outing','Special time with mum or dad','A printed badge or certificate','Fifteen extra minutes at bedtime'],
    conseq:['Losing a star for a repeated behaviour','Redo the tidying or cleaning','Screens off for the rest of the day','Apologise and repair the harm'],
    avoid:['Threatening to leave them','Comparing with siblings','Group punishment']},
   {age:'8–10 years', rewards:['Points exchanged for a small item','A special day with a parent','Choosing family dinner','Extra hobby time','A new responsibility (trust)'],
    conseq:['Agreed point deduction','Repair from pocket money or chores','Loss of an activity tied to the behaviour','A written problem-solving session'],
    avoid:['Physical punishment','Shaming in front of friends','Randomly taking the phone']},
   {age:'11–13 years', rewards:['Agreed extra screen time','Going out with a friend','Choosing the family film','Extra allowance for responsibility','More privacy (a closed door)'],
    conseq:['An agreed privilege removed','Redo the task properly','One week of restricted going out','Compensate with housework'],
    avoid:['Searching as punishment','Mocking in front of others','Threatening to throw them out']},
   {age:'14–18 years', rewards:['More independence (a later curfew)','Allowance for real jobs','Choosing an activity or trip','Trust in a personal decision','Support for a hobby'],
    conseq:['Written, agreed logical outcomes','Financial compensation for damage','Temporary restriction of privileges','A conversation with a neutral adult if the conflict is big'],
    avoid:['Violence or humiliation','Removing every privilege at once','Comparing with others']}
  ],
  rules:['Rewards are immediate for young children and agreed in writing for teens.','A logical consequence matches the behaviour (break it, fix it).','Never punish in anger; wait until you are calm.','Never use food, sleep or love as punishment.','Praise the right behaviour three times for every one consequence.']}
};

DATA.school = {
 ar:{t:'أدوات المدرسة', d:'جدول الحصص، متابعة الواجبات، شنطة المدرسة، وقوالب رسائل للمعلم — كلها قابلة للطباعة.',
  tt:'جدول الحصص', ttD:'اكتب المواد مرة واحدة، والجدول محفوظ على جهازك وقابل للطباعة.',
  day:'اليوم', period:'الحصة', save:'حفظ', print:'🖨️ طباعة',
  hw:'متابعة الواجبات الأسبوعية', hwD:'جدول أسبوعي للمواد: الطفل يعلّم ✓ لما يخلص الواجب.',
  bag:'شنطة المدرسة — قائمة كل يوم', bagD:'قائمة ثابتة يعلّم عليها الطفل قبل النوم.',
  bagItems:['الكتب والكشاكيل','المقلمة (قلم/رصاص/أستيكة/مسطرة)','زجاجة مية','ساندوتش/سناك','الزي الرياضي (لو عنده حصة)','واجبات اليوم','مبلغ مصروف (لو متفق)','مناديل'],
  tpl:'قوالب رسائل للمعلم والمدرسة', tplD:'انسخ الرسالة وعدّل الأسماء والتواريخ.',
  subj:'الموضوع', copy:'نسخ الرسالة'},
 en:{t:'School tools', d:'Timetable, homework tracker, school bag checklist and message templates for teachers, all printable.',
  tt:'Class timetable', ttD:'Type the subjects once; the timetable is saved on your device and ready to print.',
  day:'Day', period:'Period', save:'Save', print:'🖨️ Print',
  hw:'Weekly homework tracker', hwD:'A weekly grid by subject: the child ticks ✓ when homework is done.',
  bag:'School bag — daily checklist', bagD:'A fixed list the child ticks before bed.',
  bagItems:['Books and notebooks','Pencil case (pen/pencil/eraser/ruler)','Water bottle','Sandwich/snack','PE kit (if there is a PE lesson)','Today\'s homework','Agreed pocket money','Tissues'],
  tpl:'Messages to the teacher and school', tplD:'Copy the message and change the names and dates.',
  subj:'Subject', copy:'Copy message'}
};

DATA.templates = [
 {ar:{s:'طلب مقابلة مع معلم الفصل', b:'السلام عليكم أستاذ/ة [الاسم]،\nأنا والد/والدة [اسم الطالب] في الصف [الصف]. أرجو تحديد موعد مناسب لمقابلة قصيرة (١٥ دقيقة) لمناقشة [الموضوع: مستوى القراءة / السلوك / الحضور].\nأفضّل [اليوم والوقت]. شاكر لكم تعاونكم.\n[الاسم] — [رقم الجوال]'},
  en:{s:'Request a meeting with the class teacher', b:'Dear [teacher name],\nI am the parent of [student name] in class [class]. Could we arrange a short 15-minute meeting to discuss [reading progress / behaviour / attendance]?\nI am available [day and time]. Thank you for your support.\n[Name] — [phone]'}},
 {ar:{s:'إبلاغ عن غياب', b:'السلام عليكم،\nأبلغكم بغياب ابني/ابنتي [الاسم] في الصف [الصف] يوم [التاريخ] بسبب [مرض/ظرف عائلي].\nسأتابع معه الدروس الفائتة، وأرجو إبلاغي بالواجبات المطلوبة.\nشكرًا لكم.\n[الاسم] — [رقم الجوال]'},
  en:{s:'Reporting an absence', b:'Hello,\nI am writing to report that my child [name] in class [class] will be absent on [date] due to [illness / family reason].\nI will help them catch up; please let me know the homework.\nThank you.\n[Name] — [phone]'}},
 {ar:{s:'استفسار عن مستوى الطالب', b:'السلام عليكم أستاذ/ة [الاسم]،\nأرجو إفادتي بمستوى [اسم الطالب] في [المادة]، ونقاط القوة والضعف، وما يمكنني متابعته في البيت.\nوهل هناك اختبارات قادمة تحتاج تحضيرًا خاصًا؟\nشاكر لكم.\n[الاسم] — [رقم الجوال]'},
  en:{s:'Asking about academic progress', b:'Dear [teacher name],\nCould you tell me how [student] is doing in [subject], their strengths and gaps, and what I can follow up at home?\nAre there upcoming assessments needing special preparation?\nThank you.\n[Name] — [phone]'}},
 {ar:{s:'الإبلاغ عن مشكلة تنمّر أو خلاف', b:'السلام عليكم إدارة المدرسة / أستاذ/ة [الاسم]،\nأرغب في إبلاغكم عن [وصف مختصر للموقف] الذي حدث مع [اسم الطالب] في [التاريخ] في [المكان].\nأرجو معرفة الإجراءات المتبعة والمتابعة معنا كتابيًا.\nنحن حريصون على سلامة كل الطلاب.\n[الاسم] — [رقم الجوال]'},
  en:{s:'Reporting bullying or a conflict', b:'Dear school leadership / [teacher],\nI want to report [brief description] involving [student] on [date] at [place].\nPlease let me know what action will be taken and follow up with us in writing.\nWe care about every student\'s safety.\n[Name] — [phone]'}},
 {ar:{s:'طلب دعم تعليمي إضافي', b:'السلام عليكم أستاذ/ة [الاسم]،\nلاحظت صعوبة عند [اسم الطالب] في [القراءة/الكتابة/الحساب]. أرجو تقييم المستوى واقتراح خطة دعم داخل الفصل، وهل تحتاجون تقريرًا من مختص؟\nمستعد للتعاون بأي خطوات في البيت.\n[الاسم] — [رقم الجوال]'},
  en:{s:'Requesting extra learning support', b:'Dear [teacher name],\nI have noticed [student] struggling with [reading / writing / maths]. Could you assess the level and suggest in-class support, and let me know if a specialist report would help?\nI am ready to do my part at home.\n[Name] — [phone]'}}
];

DATA.islam = {
 ar:{t:'مسار التربية في الإسلام', d:'تعليم الصلاة والأذكار للأطفال خطوة بخطوة، مع روابط لتطبيق نور الله.',
  prayer:'تعليم الصلاة خطوة بخطوة',
  prayerIntro:'القاعدة النبوية: «مروا أبناءكم بالصلاة لسبع، واضربوهم عليها لعشر». يعني: تعليم بالحب من ٧، والتزام أوضح عند ١٠ — من غير عنف.',
  wudu:['النية وغسل الكفين','المضمضة والاستنشاق','غسل الوجه ٣ مرات','غسل اليدين للمرفقين','مسح الرأس والأذنين','غسل الرجلين للكعبين'],
  steps:['الوضوء واستقبال القبلة','تكبيرة الإحرام: «الله أكبر»','قراءة الفاتحة ثم سورة قصيرة','الركوع: «سبحان ربي العظيم»','الرفع: «سمع الله لمن حمده»','السجود: «سبحان ربي الأعلى» (سجدتان)','التشهد ثم التسليم'],
  byAge:[{a:'٤–٦',p:'يتفرج ويقلد ويسمع الأذان. ممنوع الإجبار. اجعله «يساعد» في السجادة.'},{a:'٧–٩',p:'يبدأ يصلي معاك، ولو ركعة واحدة. كافئ الالتزام بالكلام والاهتمام، مش بالفلوس كل مرة.'},{a:'١٠+',p:'مسؤول عن الصلوات الخمس، والاتفاق يكون واضح ومكتوب. متسيبش الخلاف يوصل للضرب أبدًا.'}],
  adhkarT:'أذكار يومية سهلة للأطفال',
  adhkar:['«بسم الله» قبل الأكل، و«الحمد لله» بعده','«بسم الله الرحمن الرحيم» قبل الدخول للبيت','«أعوذ بكلمات الله التامات من شر ما خلق» قبل النوم','«اللهم إني أسألك العافية» عند الخروج','أذكار الصباح والمساء المختصرة مع الأذان','«سبحان الله، الحمد لله، الله أكبر» في وقت الفراغ'],
  linkT:'تطبيق نور الله', linkD:'فيه القرآن بالتفسير، مواقيت الصلاة، القبلة، الأذكار، وحاسبة الزكاة — مجاني.',
  open:'افتح تطبيق نور الله ↗',
  tips:['القدوة أقوى من الكلام: لو شافك بتصلي، هيتعلم أسرع.','خلي الصلاة وقت محبة مش وقت خناق.','اربطها بالمدح: «شوفت إزاي صليت زي الكبار».','قصص الأنبياء والسيرة بتبني الحب قبل التكليف.']},
 en:{t:'Raising children in Islam', d:'Teaching prayer and daily remembrances step by step, with links to the Nour Allah app.',
  prayer:'Teaching prayer step by step',
  prayerIntro:'The prophetic guidance: instruct children to pray at seven and be firm about it at ten — teaching with love from seven, clear commitment by ten, with no violence.',
  wudu:['Intention and washing the hands','Rinsing the mouth and nose','Washing the face three times','Washing the arms to the elbows','Wiping the head and ears','Washing the feet to the ankles'],
  steps:['Make wudu and face the qibla','Opening takbir: "Allahu akbar"','Recite al-Fatiha and a short surah','Bow: "Subhana rabbi al-azeem"','Rise: "Sami Allahu liman hamidah"','Prostrate twice: "Subhana rabbi al-ala"','Tashahhud then the closing salam'],
  byAge:[{a:'4–6',p:'Watches, copies and hears the call to prayer. Never forced. Let them "help" on the prayer mat.'},{a:'7–9',p:'Starts praying with you, even one unit. Reward effort with words and attention, not money every time.'},{a:'10+',p:'Responsible for the five prayers, with a clear written agreement. Never let a disagreement reach hitting.'}],
  adhkarT:'Easy daily remembrances for children',
  adhkar:['"Bismillah" before eating, "alhamdulillah" after','"Bismillah" when entering the home',"A'udhu bi kalimatillah before sleep","Allahumma inni as'aluka al-afiyah when leaving",'The short morning and evening remembrances with the adhan','"SubhanAllah, alhamdulillah, Allahu akbar" in free time'],
  linkT:'The Nour Allah app', linkD:'Quran with tafsir, prayer times, qibla, remembrances and a zakat calculator, free.',
  open:'Open the Nour Allah app ↗',
  tips:['Example beats words: if they see you pray, they learn faster.','Keep prayer a time of love, not conflict.','Tie it to praise: "look how you prayed like the grown-ups".','Stories of the prophets build love before obligation.']}
};
/* ================= اختبار أسلوب التربية ================= */
DATA.styleQuiz = {
 id:'style', emoji:'🧭',
 ar:{t:'اختبار أسلوبك في التربية', d:'١٠ مواقف من البيت. جاوب بصراحة من غير تفكير طويل، والنتيجة تقول لك أسلوبك وخطة أسبوع على المقاس.',
  optA:'حاسم/صارم', optB:'متوازن', optC:'متساهل',
  qs:[
   {q:'طفلك بيرفض يلبس الصبح',a:'ألبّسه غصب وأعلي صوتي لو قاوم',b:'أديه اختيار بين توبين وأمشي بالروتين',c:'أسيبها وألبّسه في العربية أو أأجل'},
   {q:'كسر حاجة في البيت',a:'عقاب فوري وسحب امتياز',b:'يشارك في إصلاحها أو تنظيفها بهدوء',c:'أقول «معلش» وأشتري غيرها'},
   {q:'وقت الشاشات',a:'ممنوع تمامًا أو وقت محدد بحزم شديد',b:'اتفاق مكتوب ومؤقت مسموع',c:'مفتوح لأنه بيسكّتهم'},
   {q:'غلط في المدرسة',a:'عقاب في البيت على طول',b:'أفهم السبب وأتفق مع المدرسة على خطة',c:'أدافع عنه وأقول المدرسة غلطانة'},
   {q:'المدح',a:'قليل عشان ميتدلعش',b:'محدد على السلوك والجهد',c:'مدح كتير عام «إنت شاطر» دايمًا'},
   {q:'الاستقلالية',a:'أنا بقرر كل حاجة',b:'اختيارات محدودة مناسبة للسن',c:'يعمل اللي هو عايزه'},
   {q:'لما تغضب إنت',a:'صوتي يعلى بسرعة',b:'آخد نفس وأتكلم بعد ما أهدى',c:'أسيب الموقف وأخرج'},
   {q:'الحدود في البيت',a:'كتير وصارمة',b:'قليلة وواضحة ومتفق عليها',c:'شبه مفيش'},
   {q:'الروتين اليومي',a:'ثابت بالدقيقة',b:'ثابت بس مرن',c:'كل يوم شكل'},
   {q:'لما يعترف بغلطته',a:'عقاب برضه عشان يتعلم',b:'أشكره على الصراحة وأعالج السلوك',c:'معلش، مفيش مشكلة'}],
  styles:{
   A:{t:'الأسلوب الحاسم (الصارم)',d:'النظام والوضوح عندك أقوى حاجة، وده بيخلي البيت منظم. المشكلة إن الطفل ممكن يطيع وهو خايف، أو يتمرد في المراهقة، وممكن يقل مدحه لنفسه.',
     do:['استبدل «اعمل كده» بـ«إيه رأيك نعمل كده؟» في حاجة واحدة كل يوم.','امدح السلوك المحدد ٣ مرات على كل مرة تعاقب فيها.','اتفق على الحدود مع الطفل مش عليه: اكتب ٣ قواعد وعلّقها.','لما تغضب، قول «محتاج دقيقة وأرجع أكلمك» وارجع فعلًا.','خلي العقاب نتيجة منطقية مرتبطة بالسلوك (كسر = إصلاح).']},
   B:{t:'الأسلوب المتوازن (الأفضل)',d:'ده أفضل أسلوب في الأبحاث: حدود واضحة + دفء + مشاركة في القرار. طفلك بيتعلم المسؤولية من غير ما يفقد الأمان.',
     do:['كمّل: ٥ دقايق اهتمام كامل لكل طفل كل يوم.','راجع القواعد كل أسبوع في ١٠ دقايق «اجتماع عائلي».','زيد مساحة الاختيار مع السن (من توبين لخطة الأسبوع).','وثّق الاتفاقات المهمة كتابةً (شاشات، مصروف، مذاكرة).','علّم طفلك يسمّي مشاعره — ده بيقل الغضب.']},
   C:{t:'الأسلوب المتساهل',d:'الحب والحضور عندك عالي، وده رصيد كبير. الناقص هو الحدود: الطفل اللي مفيش حدود بيفضل قلق ومش بيتعلم ينظم نفسه.',
     do:['اختار ٣ قواعد بس (نوم، شاشة، احترام) وطبّقها بثبات.','استخدم «لما… يبقى…» بدل الأوامر: «لما تجهّز الشنطة يبقى نشغل الفيديو».','اتفق على النتائج مقدمًا مش وقت الغضب.','قول «لأ» وانت هادي، وبعدها اشرح السبب بجملة.','٥ دقايق لعب مع الطفل كل يوم يقلل طلبه للشاشة.']}}},
 en:{t:'Your parenting-style quiz', d:'Ten everyday situations. Answer honestly and quickly; the result shows your style and a tailored one-week plan.',
  optA:'Firm/strict', optB:'Balanced', optC:'Lenient',
  qs:[
   {q:'Your child refuses to get dressed in the morning',a:'Force it and raise my voice if they resist',b:'Offer a choice of two tops and follow the routine',c:'Let it go and dress them in the car or later'},
   {q:'They break something at home',a:'Immediate punishment and losing a privilege',b:'They help repair or clean it calmly',c:'Say "never mind" and buy a new one'},
   {q:'Screen time',a:'Banned completely, or very strict hours',b:'A written agreement and a visible timer',c:'Open, because it keeps them quiet'},
   {q:'They misbehave at school',a:'Punish at home straight away',b:'Find the reason and agree a plan with the school',c:'Defend them and blame the school'},
   {q:'Praise',a:'Rare, so they do not get spoiled',b:'Specific to behaviour and effort',c:'Lots of general "you are great"'},
   {q:'Independence',a:'I decide everything',b:'Limited choices suited to their age',c:'They do whatever they want'},
   {q:'When you get angry',a:'My voice rises quickly',b:'I take a breath and talk once calm',c:'I leave the room and walk away'},
   {q:'Rules at home',a:'Many and strict',b:'Few, clear and agreed',c:'Almost none'},
   {q:'The daily routine',a:'Fixed to the minute',b:'Fixed but flexible',c:'Different every day'},
   {q:'When they admit a mistake',a:'Still punish, so they learn',b:'Thank them for honesty and deal with the behaviour',c:'Never mind, no problem'}],
  styles:{
   A:{t:'The firm (strict) style',d:'Structure and clarity are your strength and your home runs on them. The risk is a child who obeys out of fear, rebels in the teens, and praises themselves too little.',
     do:['Swap one order a day for "what do you think about doing it this way?"','Praise specific behaviour three times for every consequence.','Agree the rules with the child, not on them: write three and post them.','When angry, say "I need a minute, I will come back" and do come back.','Make consequences logical and linked (break it, fix it).']},
   B:{t:'The balanced style (best)',d:'Research points to this as the best style: clear limits plus warmth plus shared decisions. Your child learns responsibility without losing security.',
     do:['Keep it up: five minutes of full attention per child every day.','Review the rules weekly in a ten-minute family meeting.','Widen choices with age (from two tops to planning their week).','Write down the important agreements (screens, pocket money, study).','Teach your child to name feelings, which lowers anger.']},
   C:{t:'The lenient style',d:'Your love and presence are strong and that is a big asset. What is missing is limits: a child with no limits stays anxious and never learns self-control.',
     do:['Pick just three rules (sleep, screens, respect) and hold them.','Use "when... then..." instead of orders: "when the bag is ready, then the video".','Agree consequences in advance, not in the heat of the moment.','Say no calmly, then explain in one sentence.','Five minutes of play daily reduces screen demands.']}}}
};



/* ================= أذكار بصوت ================= */
DATA.athkarSets = [
 {id:'morning', emoji:'🌅',
  ar:{t:'أذكار الصباح', d:'بعد الفجر أو قبل المدرسة. اقرأها مع طفلك بصوت هادي.',
   items:[{t:'آية الكرسي', b:'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ…'},
    {t:'سورة الإخلاص والمعوذتين (٣ مرات)', b:'قُلْ هُوَ اللَّهُ أَحَدٌ… قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ… قُلْ أَعُوذُ بِرَبِّ النَّاسِ…'},
    {t:'أصبحنا وأصبح الملك لله', b:'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا شَرِيكَ لَهُ'},
    {t:'اللهم بك أصبحنا', b:'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ'},
    {t:'حسبي الله', b:'حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ (٧ مرات)'},
    {t:'بسم الله الذي لا يضر', b:'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ (٣ مرات)'}]},
  en:{t:'Morning remembrances', d:'After dawn or before school. Read them with your child in a calm voice.',
   items:[{t:'Ayat al-Kursi', b:'Allahu la ilaha illa huwa al-Hayyu al-Qayyum...'},
    {t:'Al-Ikhlas and the two Muawwidhat (three times)', b:'Qul huwa Allahu ahad... Qul a\'udhu bi rabbi al-falaq... Qul a\'udhu bi rabbi an-nas...'},
    {t:'We have entered the morning', b:'Asbahna wa asbahal-mulku lillah, wal-hamdu lillah, la sharika lah'},
    {t:'O Allah, by You we enter the morning', b:'Allahumma bika asbahna, wa bika amsayna, wa bika nahya, wa bika namut, wa ilayka an-nushur'},
    {t:'Allah is sufficient for me', b:'Hasbiyallahu la ilaha illa huwa alayhi tawakkaltu wa huwa rabbul-arshil-azeem (seven times)'},
    {t:'In the name of Allah, nothing harms', b:'Bismillahil-ladhi la yadurru ma\'asmihi shay\'un fil-ardi wa la fis-sama\'i wa huwa as-Sami\'ul-Aleem (three times)'}]}},
 {id:'evening', emoji:'🌆',
  ar:{t:'أذكار المساء', d:'بعد المغرب أو قبل النوم. نفس الأذكار بروح المساء.',
   items:[{t:'أمسينا وأمسى الملك لله', b:'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا شَرِيكَ لَهُ'},
    {t:'اللهم بك أمسينا', b:'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ'},
    {t:'المعوذتان والإخلاص (٣ مرات)', b:'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ… قُلْ أَعُوذُ بِرَبِّ النَّاسِ… قُلْ هُوَ اللَّهُ أَحَدٌ…'},
    {t:'اللهم إني أسألك العافية', b:'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ'},
    {t:'أعوذ بكلمات الله التامات', b:'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ (٣ مرات)'},
    {t:'اللهم صلِّ على محمد', b:'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّد (١٠ مرات)'}]},
  en:{t:'Evening remembrances', d:'After sunset or before bed, with the evening wording.',
   items:[{t:'We have entered the evening', b:'Amsayna wa amsal-mulku lillah, wal-hamdu lillah, la sharika lah'},
    {t:'O Allah, by You we enter the evening', b:'Allahumma bika amsayna, wa bika asbahna, wa bika nahya, wa bika namut, wa ilayka al-maseer'},
    {t:'The two Muawwidhat and Al-Ikhlas (three times)', b:'Qul a\'udhu bi rabbi al-falaq... Qul a\'udhu bi rabbi an-nas... Qul huwa Allahu ahad...'},
    {t:'O Allah, I ask You for wellbeing', b:'Allahumma inni as\'aluka al-afiyah fid-dunya wal-akhirah'},
    {t:'I seek refuge in the perfect words of Allah', b:'A\'udhu bi kalimatillahit-tammati min sharri ma khalaq (three times)'},
    {t:'Blessings on the Prophet', b:'Allahumma salli wa sallim ala nabiyyina Muhammad (ten times)'}]}},
 {id:'sleep', emoji:'🌙',
  ar:{t:'أذكار قبل النوم', d:'روتين النوم: وضوء، أذكار، دعاء، ثم نوم بدون شاشة.',
   items:[{t:'آية الكرسي', b:'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ…'},
    {t:'المعوذتان والإخلاص في الكفّين', b:'تُقرأ الثلاث سور في الكفين ثم تُمسح بهما الجسد (٣ مرات)'},
    {t:'باسمك اللهم أموت وأحيا', b:'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا'},
    {t:'اللهم أسلمت نفسي إليك', b:'اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ'},
    {t:'سبحان الله والحمد لله والله أكبر', b:'سُبْحَانَ اللَّهِ (٣٣)، الْحَمْدُ لِلَّهِ (٣٣)، اللَّهُ أَكْبَرُ (٣٤)'}]},
  en:{t:'Remembrances before sleep', d:'A bedtime routine: wudu, remembrances, dua, then sleep with no screens.',
   items:[{t:'Ayat al-Kursi', b:'Allahu la ilaha illa huwa al-Hayyu al-Qayyum...'},
    {t:'The three surahs in the palms', b:'Recite Al-Ikhlas and the two Muawwidhat into the palms, then wipe the body (three times)'},
    {t:'In Your name, O Allah, I die and live', b:'Bismika Allahumma amutu wa ahya'},
    {t:'O Allah, I submit myself to You', b:'Allahumma aslamtu nafsi ilayk, wa wajjahtu wajhi ilayk, wa fawwadtu amri ilayk'},
    {t:'Glory, praise and greatness', b:'SubhanAllah (33), alhamdulillah (33), Allahu akbar (34)'}]}},
 {id:'daily', emoji:'🍽️',
  ar:{t:'أذكار اليوم (أكل، خروج، بيت)', d:'جمل قصيرة الطفل يقدر يقولها لوحده من ٣ سنين.',
   items:[{t:'قبل الأكل', b:'بِسْمِ اللَّهِ'},{t:'بعد الأكل', b:'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا'},
    {t:'عند الخروج من البيت', b:'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ'},
    {t:'عند دخول البيت', b:'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا'},
    {t:'عند العطس', b:'الْحَمْدُ لِلَّهِ — ويردّ عليه: يَرْحَمُكَ اللَّهُ'}]},
  en:{t:'Daily remembrances (food, leaving, home)', d:'Short lines a child can say alone from age three.',
   items:[{t:'Before eating', b:'Bismillah'},{t:'After eating', b:'Alhamdulillahil-ladhi at\'amana wa saqana'},
    {t:'Leaving home', b:'Bismillah, tawakkaltu alallah, wa la hawla wa la quwwata illa billah'},
    {t:'Entering home', b:'Bismillahi walajna, wa bismillahi kharajna, wa alallahi rabbina tawakkalna'},
    {t:'When sneezing', b:'Alhamdulillah, and the reply: yarhamukallah'}]}}
];



/* ================= التطعيمات ================= */
DATA.vaccines = {
 ar:{t:'جدول التطعيمات والتذكير', d:'حاسبة تعطيك مواعيد التطعيمات حسب تاريخ ميلاد طفلك، وقائمة قابلة للطباعة للحمل للعيادة.',
  warn:'الجدول ده للتذكير العام فقط. المرجع النهائي هو كرت التطعيم وطبيب الأطفال، ومواعيد وزارة الصحة في بلدك.',
  birthLbl:'تاريخ ميلاد الطفل', calc:'احسب المواعيد', print:'🖨️ طباعة القائمة', today:'التطعيم الجاي', none:'كل التطعيمات المسجلة عدّت — راجع الكرت للتأكد.',
  rowsT:'المواعيد المتوقعة',
  rows:[
   {m:0,  ar:'عند الولادة', v:'درن (BCG) + التهاب الكبد ب — الجرعة الأولى'},
   {m:2,  ar:'شهرين', v:'الخماسي/السداسي — الجرعة الأولى + شلل أطفال + روتا + مكورات رئوية'},
   {m:4,  ar:'٤ أشهر', v:'الخماسي/السداسي — الجرعة الثانية + شلل أطفال + روتا + مكورات رئوية'},
   {m:6,  ar:'٦ أشهر', v:'الخماسي/السداسي — الجرعة الثالثة + مكورات رئوية'},
   {m:9,  ar:'٩ أشهر', v:'حسب بلدك (راجع الكرت) — بعض الدول تضيف جرعات هنا'},
   {m:12, ar:'سنة', v:'MMR (حصبة/نكاف/حصبة ألمانية) + جرعة منشطة مكورات رئوية + جدري ماء'},
   {m:18, ar:'سنة ونصف', v:'جرعة منشطة خماسي + MMR الثانية'},
   {m:48, ar:'٤ – ٦ سنوات', v:'جرعة منشطة خماسي + شلل أطفال + MMR (حسب البلد)'}],
  tips:['صوّر كرت التطعيم على الموبايل — لو ضاع، الصورة تنقذك.','سجّل تاريخ كل تطعيم في التقويم في الموبايل مع تنبيه قبل أسبوع.','الحرارة والخمول البسيط بعد التطعيم طبيعي؛ لو حرارة عالية أو تورم كبير راجع الطبيب.','لو فاتك موعد، متبدأش من الأول — راجع الطبيب يكمل من حيث توقف.']},
 en:{t:'Vaccination schedule and reminder', d:'A calculator that gives the dates from your child\'s birthday, plus a printable list to take to the clinic.',
  warn:'This table is a general reminder only. Your child\'s vaccination card and paediatrician are the final reference, along with your country\'s health ministry dates.',
  birthLbl:'Child date of birth', calc:'Calculate dates', print:'🖨️ Print the list', today:'Next vaccination', none:'All listed vaccinations have passed — check the card.',
  rowsT:'Expected dates',
  rows:[
   {m:0,  ar:'At birth', v:'BCG (TB) + hepatitis B — first dose'},
   {m:2,  ar:'2 months', v:'Pentavalent/hexavalent dose 1 + polio + rotavirus + pneumococcal'},
   {m:4,  ar:'4 months', v:'Pentavalent/hexavalent dose 2 + polio + rotavirus + pneumococcal'},
   {m:6,  ar:'6 months', v:'Pentavalent/hexavalent dose 3 + pneumococcal'},
   {m:9,  ar:'9 months', v:'Depends on your country (check the card) — some add doses here'},
   {m:12, ar:'12 months', v:'MMR + pneumococcal booster + chickenpox'},
   {m:18, ar:'18 months', v:'Pentavalent booster + second MMR'},
   {m:48, ar:'4–6 years', v:'Pentavalent booster + polio + MMR (country dependent)'}],
  tips:['Photograph the vaccination card — a picture saves you if it is lost.','Put each date in your phone calendar with a reminder a week before.','Mild fever and sleepiness after a vaccine are normal; high fever or a large swelling means see the doctor.','If you miss a date, do not start over — the doctor continues from where you stopped.']}
};



/* ================= ماذا أفعل لو… ================= */
DATA.emergency = {
 id:'emergency', emoji:'🚨',
 ar:{t:'ماذا أفعل لو…؟', d:'مواقف مفاجئة تحتاج تصرف سريع وصح. كل بطاقة فيها خطوات مرتبة وعلامات لازم تروح بيها للطوارئ فورًا.',
  callout:'في أي حالة خطر على التنفس أو الوعي: اتصل بالطوارئ فورًا (في السعودية ٩١١ أو ٩٩٧، وفي مصر ١٢٣).',
  items:[
   {id:'lost', emoji:'🛍️', t:'الطفل ضاع في المول أو الزحمة',
    steps:['قبل الخروج: صوّر الطفل في الصبح بنفس هدومه — الصورة بتوفر وقت كبير.','علّمه قاعدة «قف مكانك»: لو مش لاقيني، قف في نفس المكان ومتتحركش.','علّمه يدور على «ماما عندها أطفال» أو راجل أمن بلبس رسمي، وميتكلمش مع حد تاني.','احفظه رقم موبايلك من ٤ سنين (أغنية بالرقم).','لو ضاع: بلّغ الأمن فورًا واطلب إذاعة الوصف، واقفل مداخل المول.','اسأل الكاشير وأمن الأبواب، مش المارة.','متسيبش المكان اللي اتقابلتوا فيه — الطفل غالبًا بيرجع له.']},
   {id:'fever', emoji:'🌡️', t:'حرارة مفاجئة',
    steps:['قيس الحرارة بميزان (تحت الإبط أو الشرج للأصغر).','اقلع الهدوم الزيادة، وسوائل كتير، وميه بالتدريج.','خافض حرارة بالجرعة حسب الوزن (باراسيتامول أو إيبوبروفين) — متخلطهمش من غير دكتور.','لو أقل من ٣ شهور: أي حرارة = طبيب فورًا، مفيش استثناء.','راقب علامات الخطر تحت.'],
    danger:['حرارة ٤٠+ أو مستمرة أكتر من ٣ أيام','تشنج (جسمه بيتشنج)','رقبة متيبسة أو رفض الرضاعة تمامًا','طفح جلدي مش بيختفي لما تضغط عليه','صعوبة تنفس أو خمول شديد','قلة تبول أو عيون غايبة']},
   {id:'choking', emoji:'😮', t:'اختناق (حاجة في الزور)',
    steps:['لو بيسعل بقوة: سيبه يسعل — السعال أقوى من أي حاجة تعملها.','لو مش قادر يسعل أو يتنفس أو بيصدر صوت ضعيف: ابدأ فورًا.','طفل أقل من سنة: ٥ ضربات على الظهر بين الكتفين ووجهه لتحت + ٥ ضغطات على الصدر، وكرر.','طفل أكبر: ٥ ضربات على الظهر + ٥ ضغطات على البطن (هايمليك) من ورا، وكرر لحد ما يخرج الجسم.','لو فقد الوعي: ابدأ الإنعاش (CPR) واطلب الطوارئ فورًا.','متخلّيش صوابعك تدور جوه الزور بشكل أعمى — ممكن تزقّ الحاجة لجوه.'],
    danger:['أي اختناق وقف التنفس','فقدان وعي','صوت صفير مستمر بعد خروج الحاجة']},
   {id:'burn', emoji:'🔥', t:'حرق أو سكب ماء ساخن',
    steps:['بعد عن مصدر الحرارة فورًا واقلع الهدوم المبلولة بالحاجة الساخنة (مش اللي لازقة في الجلد).','برّد بماء جاري فاتر لمدة ٢٠ دقيقة — ده أهم خطوة.','متحطش تلج ولا معجون ولا زيت ولا قهوة.','غطّي بمنديل نضيف أو بلاستيك غذائي مش لازق.','لو أكبر من كف إيد الطفل، أو في الوجه/الكف/المفاصل، أو فقاعات: طبيب فورًا.'],
    danger:['حرق واسع أو عميق','حرق في الوجه أو مجرى التنفس','كهرباء أو مواد كيماوية','أي حرق في طفل أقل من سنة']},
   {id:'poison', emoji:'☠️', t:'بلع دواء أو مادة كيماوية',
    steps:['شيل المادة من إيده، وخد العلبة أو صورة المادة معاك.','متحاولش تخلّيه يستفرغ من نفسك.','متديش لبن أو ميه إلا لو الطبيب قال.','اتصل بمركز السموم أو الطوارئ فورًا واسأل عن الإجراء.','لو المادة على الجلد أو العين: اغسل بماء جاري ١٥ دقيقة.'],
    danger:['أي بلع لدواء أو كلور أو منظفات أو بطاريات','قيء أو نعاس أو تشنج','حرقان في الفم أو الزور']},
   {id:'head', emoji:'🤕', t:'وقع على راسه',
    steps:['اطمنه وحضنه، وحط كمادة باردة ١٠ دقايق.','راقبه ساعتين: هل بيلعب ويتكلم طبيعي؟','متسيبهوش ينام لوحده في أول ساعتين لو الضربة قوية.'],
    danger:['قيء متكرر','نعاس غير طبيعي أو صعوبة إيقاظه','بؤبؤ عين مختلف عن التانية','سائل شفاف أو دم من الأنف أو الودن','تشنج أو ضعف في طرف','فقدان وعي ولو ثواني']},
   {id:'seizure', emoji:'⚡', t:'تشنج / كحة أو حرارة عالية',
    steps:['سيبه على الأرض في مكان آمن بعيد عن الحواف.','لفه على جنبه بعد ما يهدى عشان الممرات الهوائية.','متثبتش جسمه ومتحطش حاجة في بقه.','احسب المدة بالساعة — المدة مهمة للطبيب.','لو أول مرة أو أكتر من ٥ دقايق: طوارئ.']},
   {id:'bite', emoji:'🦷', t:'الطفل بيعضّ في الحضانة',
    steps:['افصل بينهم بهدوء من غير صراخ، وطمّن الطفل اللي اتعض.','حط كمادة باردة على مكان العضة.','اتكلم مع الطفل البايعض بعيد عن الأطفال: «إنت زعلان؟ إيدك متضربش، إحنا بنقول بالكلام».','دور على السبب: تعب، سنة، زحمة، طفل واخد لعبته، أو حاجة في الضروس.','اتفق مع الحضانة على نفس الرد ونفس الكلمات.','متخلّيش العض أسلوب للفت النظر — زوّد المدح في اللحظات الهادية.']},
   {id:'nose', emoji:'🩸', t:'رعاف (دم من الأنف)',
    steps:['خليه يقعد ويوطّي راسه لقدام (مش لفوق).','اقبض على الجزء الطري من الأنف ١٠ دقايق من غير ما تسيبه.','كمادة باردة على الجبهة أو الرقبة.','لو استمر أكتر من ٢٠ دقيقة أو بعد ضربة قوية: طبيب.']}
  ]},
 en:{t:'What do I do if...?', d:'Sudden situations that need fast, correct action. Each card has ordered steps and the signs that mean go to emergency now.',
  callout:'Any danger to breathing or consciousness: call emergency services immediately (911 or 997 in Saudi Arabia, 123 in Egypt).',
  items:[
   {id:'lost', emoji:'🛍️', t:'Your child is lost in a mall or crowd',
    steps:['Before leaving home, photograph the child in the morning in the clothes they are wearing — it saves time.','Teach the "stand still" rule: if you cannot find me, stay in the same place and do not move.','Teach them to look for a mother with children or uniformed security, and talk to no one else.','Teach your phone number from age four (a little song works).','If lost: alert security at once, ask for an announcement with the description, and close the exits.','Ask cashiers and door security, not passers-by.','Do not leave the spot where you separated — children usually come back to it.']},
   {id:'fever', emoji:'🌡️', t:'Sudden fever',
    steps:['Measure with a thermometer (under the arm, or rectal for the youngest).','Remove extra clothes, give plenty of fluids, water in small amounts.','A fever reducer at the dose for their weight (paracetamol or ibuprofen) — do not mix them without a doctor.','Under three months: any fever means a doctor now, no exception.','Watch for the danger signs below.'],
    danger:['40C or above, or lasting more than three days','A seizure','Stiff neck or refusing all feeds','A rash that does not fade when pressed','Difficulty breathing or unusual drowsiness','Very little urine or sunken eyes']},
   {id:'choking', emoji:'😮', t:'Choking (something in the throat)',
    steps:['If they are coughing strongly: leave them to cough — a cough clears better than anything you do.','If they cannot cough, breathe or make a sound: start now.','Under one year: five back blows between the shoulder blades head-down plus five chest thrusts, repeat.','Older child: five back blows plus five abdominal thrusts (Heimlich) from behind, repeat until it comes out.','If they become unconscious: start CPR and call emergency services at once.','Do not blindly finger-sweep the throat — it can push the object deeper.'],
    danger:['Any choking that stops breathing','Loss of consciousness','Persistent wheeze after it comes out']},
   {id:'burn', emoji:'🔥', t:'A burn or scalding',
    steps:['Move away from the heat at once and remove clothing soaked in the hot liquid (not clothing stuck to skin).','Cool with running lukewarm water for 20 minutes — the most important step.','No ice, toothpaste, oil or coffee.','Cover with a clean cloth or non-stick cling film.','Bigger than the child\'s palm, or on the face, hand or joints, or any blister: see a doctor now.'],
    danger:['A large or deep burn','A burn on the face or airway','Electrical or chemical burns','Any burn in a child under one year']},
   {id:'poison', emoji:'☠️', t:'Swallowed medicine or a chemical',
    steps:['Take the substance away and bring the container or a photo with you.','Do not make them vomit on your own.','Do not give milk or water unless a doctor says so.','Call poison control or emergency services at once and ask what to do.','On skin or in the eye: rinse with running water for 15 minutes.'],
    danger:['Any swallowed medicine, bleach, cleaner or battery','Vomiting, drowsiness or a seizure','Burning in the mouth or throat']},
   {id:'head', emoji:'🤕', t:'A fall on the head',
    steps:['Comfort and hug them, and hold a cold pack for ten minutes.','Watch for two hours: are they playing and talking normally?','Do not let them sleep alone in the first two hours after a hard knock.'],
    danger:['Repeated vomiting','Unusual drowsiness or hard to wake','One pupil different from the other','Clear fluid or blood from the nose or ear','A seizure or weakness on one side','Any loss of consciousness, even seconds']},
   {id:'seizure', emoji:'⚡', t:'A seizure (with fever or without)',
    steps:['Lay them on the floor somewhere safe, away from edges.','Turn them on their side once it stops, to protect the airway.','Do not restrain the body and put nothing in the mouth.','Time it — the duration matters to the doctor.','First ever seizure, or longer than five minutes: emergency.']},
   {id:'bite', emoji:'🦷', t:'Your child bites at nursery',
    steps:['Separate them calmly without shouting, and comfort the child who was bitten.','Hold a cold pack on the bite.','Talk to the biting child away from the others: "you were upset? hands do not hit, we use words".','Look for the reason: tiredness, teething, crowding, a toy taken, or back teeth coming.','Agree the same response and the same words with the nursery.','Do not let biting become the way to get attention — increase praise in calm moments.']},
   {id:'nose', emoji:'🩸', t:'A nosebleed',
    steps:['Sit them up and lean the head forward (not back).','Pinch the soft part of the nose for ten minutes without letting go.','A cold pack on the forehead or neck.','More than 20 minutes, or after a hard knock: see a doctor.']}
  ]}
};



/* ================= قسم الأمهات ================= */
DATA.mothers = {
 id:"mothers", emoji:"🤰",
 ar:{t:"قسم الأمهات", d:"الحمل، الرضاعة، الفطام، وتدريب الحمام — خطوات عملية من غير كلام كتير.",
  secs:[
   {emoji:"🤰", t:"الحمل: أساسيات مهمة", pts:["حمض الفوليك من قبل الحمل وأول ٣ شهور (حسب وصف الطبيب).","متابعة منتظمة: تحاليل، سونار، وسكر حمل في وقته.","أكل متوازن + حديد + كالسيوم، وتقليل الكافيين.","حركة خفيفة يوميًا (مشي ٢٠–٣٠ دقيقة) لو الطبيب سمح.","نوم كافي ورفع الرجلين لو تورم بسيط."]},
   {emoji:"🤱", t:"الرضاعة الطبيعية", pts:["البداية الصح: فم الطفل واسع وشفايفه مقلوبة، ودقه في الفم مش الحلمة بس.","الرضاعة عند الطلب في أول أسابيع — ٨–١٢ مرة في اليوم طبيعي.","علامات كفاية اللبن: بلل ٦+ حفاضات، زيادة وزن، وهدوء بعد الرضعة.","تشققات: لبنة من آخر الرضعة + تصحيح الوضعية + تهوية.","احتقان: كمادات دافية قبل وبعد، ورضاعة متكررة.","الأم محتاجة ميه ونوم ومساعدة — الرضاعة مش مسؤولية الأم لوحدها."]},
   {emoji:"🥣", t:"الفطام وإدخال الأكل", pts:["البداية عند ٦ شهور مع علامات الاستعداد (يقعد بمساعدة، يهتم بالأكل، لسانه ميدفعش).","ابدأ بأكل مطحون/مهروس مرة في اليوم وكميات صغيرة.","كل ٣–٤ أيام نوع جديد لمراقبة الحساسية.","ممنوع العسل قبل سنة، وممنوع الملح والسكر المضاف.","اللبن البقري مش شراب أساسي قبل سنة (زبادي وجبنة مسموح).","الرضاعة تفضل أساس التغذية لحد سنة، والأكل تدريب."]},
   {emoji:"🚽", t:"تدريب الحمام", pts:["ابدأ بين ٢ و٣ سنين، مع علامات الاستعداد: يجلس هادي، يعلّمك إنه عمل، يقلّد.","اشترِ قاعدة حمام صغيرة وخليه يختارها.","خطة ٣ أيام: هدوم قطنية، مواعيد كل ساعة، ومفيش عقاب على الحادثة.","امدح المحاولة مش بس النتيجة.","الحوادث طبيعية لشهور — نضّف بهدوء وقول «الجاي أحسن».","متستخدمش الحمام كعقاب أو مكافأة كبيرة."]}
  ],
  tips:["كل طفل مختلف: الجدول الزمني دليل مش امتحان.","لو حاسة بقلق أو اكتئاب بعد الولادة، ده حقيقي ومحتاج دعم — اتكلمي مع طبيب.","اطلبي مساعدة عملية من الشريك والأهل، مش نصائح بس."]},
 en:{t:"Mothers section", d:"Pregnancy, breastfeeding, weaning and potty training — practical steps without the noise.",
  secs:[
   {emoji:"🤰", t:"Pregnancy: what matters", pts:["Folic acid before pregnancy and through the first three months (as your doctor advises).","Regular check-ups: blood tests, ultrasound, and gestational diabetes screening on time.","A balanced diet plus iron and calcium, and less caffeine.","Light daily movement (a 20–30 minute walk) if your doctor agrees.","Enough sleep and legs raised for mild swelling."]},
   {emoji:"🤱", t:"Breastfeeding", pts:["A good start: a wide mouth, lips flanged, and the nipple deep in the mouth, not just the tip.","Feed on demand in the first weeks — 8–12 times a day is normal.","Signs of enough milk: six or more wet nappies, weight gain, and calm after feeds.","Cracked nipples: a little milk at the end of the feed, fix the latch, air-dry.","Engorgement: warm compresses before and after, and frequent feeding.","A mother needs water, sleep and help — feeding is not hers alone."]},
   {emoji:"🥣", t:"Weaning and starting solids", pts:["Start at six months with readiness signs (sits with support, interested in food, tongue no longer pushes it out).","Begin with one mashed meal a day and small amounts.","One new food every 3–4 days to watch for allergy.","No honey before one year, and no added salt or sugar.","Cow's milk is not a main drink before one year (yoghurt and cheese are fine).","Milk stays the main nutrition to one year; food is practice."]},
   {emoji:"🚽", t:"Potty training", pts:["Start between two and three, with readiness signs: can sit calmly, tells you they have been, copies you.","Buy a small potty and let the child choose it.","A three-day plan: cotton clothes, a trip every hour, no punishment for accidents.","Praise the attempt, not only the result.","Accidents are normal for months — clean up calmly and say \"next time is better\".","Never use the potty as punishment or a big reward."]}
  ],
  tips:["Every child differs: the timeline is a guide, not an exam.","If you feel anxious or low after birth, that is real and needs support — talk to a doctor.","Ask for practical help from your partner and family, not just advice."]}
};

/* ================= المراهقون والأجهزة ================= */
DATA.teenTech = {
 id:"teenTech", emoji:"📱",
 ar:{t:"المراهقون والأجهزة والألعاب", d:"حدود وحوار بدون معارك. القاعدة: اتفاق مكتوب + بديل حقيقي + حوار مفتوح.",
  secs:[
   {emoji:"🤝", t:"اتفاق مكتوب (أهم خطوة)", pts:["اكتب الاتفاق مع المراهق مش عليه: وقت الاستخدام، الأماكن الممنوعة (وقت الأكل والنوم)، ووقت العائلة.","الحدود بالنتائج المتفق عليها مش بالتهديد.","الأجهزة بره الغرفة وقت النوم — للكل، الكبار كمان.","خصوصية مقابل أمان: «مش هفتش جهازك، لكن لو في خطر (تهديد/تحرش/إيذاء) هنتدخل ونتكلم»."]},
   {emoji:"🎮", t:"الألعاب: كيف تتعامل", pts:["العب معاه لعبة واحدة — ده يفتح باب الحوار أكتر من ١٠٠ محاضرة.","اتفق على وقت الجلسة قبل بدايتها، وبلّغ قبل النهاية بـ١٠ دقايق.","العصبية بعد الخسارة طبيعية — علّمه يوقف ٥ دقايق بدل ما يكسر الحاجات.","ممنوع الشراء داخل اللعبة بدون موافقة مكتوبة.","احترس من اللعب الليلي الممتد: النوم أولوية."]},
   {emoji:"📵", t:"علامات تحتاج تدخل", pts:["سحب من العيلة والأصدقاء، ونوم مقلوب، ودرجات بتنزل فجأة.","كلام عن إيذاء نفسه أو انتحار — ده مش دلع، ده نداء. اتكلم بهدوء واطلب مختص فورًا.","تحرش أو تهديد أو ابتزاز إلكتروني: خد سكرين شوت، بلّغ، ومتحذفش الدليل.","محتوى عنيف أو إباحي متكرر: مش محاضرة — حوار عن الاحترام والحدود."]},
   {emoji:"💬", t:"جمل تفتح الحوار", pts:["«إيه أحسن حاجة حصلت في اللعبة النهاردة؟»","«مين أكتر حد بتحب تلعب معاه؟»","«إيه الحاجة اللي في الموبايل بتخليك مش قادر تسيبه؟»","«أنا مش فاهم اللعبة دي، علمني.»","وقت الحوار: في العربية أو وانت بتعمل حاجة — مش عين في عين على الترابيزة."]}
  ],
  rules:["القدوة: لو إنت على الموبايل ٤ ساعات، الكلام مش هيمشي.","ممنوع السخرية أو المقارنة بأخواته.","الحدود تتكلم في وقت هادي، والنتيجة تنفّذ بهدوء.","المراهق اللي حاسس إنه مسموع بيقلّ اللجوء للشاشة."]},
 en:{t:"Teens, devices and games", d:"Limits and dialogue without battles. The rule: a written agreement plus a real alternative plus open talk.",
  secs:[
   {emoji:"🤝", t:"A written agreement (the most important step)", pts:["Write it with the teen, not on them: usage time, off-limits places (meals and sleep), and family time.","Limits carry agreed consequences, not threats.","Devices outside the bedroom at night — for everyone, adults included.","Privacy in exchange for safety: \"I will not search your phone, but if there is real danger (threats, abuse, harm) we step in and talk\"."]},
   {emoji:"🎮", t:"Games: how to handle them", pts:["Play one game with them — that opens more doors than a hundred lectures.","Agree the session length before it starts, and give a ten-minute warning.","Anger after losing is normal — teach a five-minute pause instead of breaking things.","No in-game purchases without written agreement.","Watch late-night sessions: sleep comes first."]},
   {emoji:"📵", t:"Signs that need action", pts:["Withdrawing from family and friends, a flipped sleep pattern, grades dropping suddenly.","Talk of self-harm or suicide is not attention seeking, it is a call. Stay calm and get professional help now.","Online abuse, threats or blackmail: take screenshots, report, and do not delete the evidence.","Repeated violent or pornographic content: not a lecture — a conversation about respect and limits."]},
   {emoji:"💬", t:"Lines that open a conversation", pts:["\"What was the best thing that happened in the game today?\"","\"Who do you most like playing with?\"","\"What is it about the phone that makes it hard to put down?\"","\"I do not understand this game, teach me.\"","Talk in the car or while doing something — not eye to eye across a table."]}
  ],
  rules:["Example first: if you are on your phone four hours a day, words will not work.","No sarcasm and no comparing them with siblings.","Discuss limits in a calm moment; apply consequences calmly.","A teen who feels heard turns to the screen less."]}
};

/* ================= الأسئلة المحرجة ================= */
DATA.awkward = {
 id:'awkward', emoji:'🙈',
 ar:{t:'الأسئلة المحرجة اللي بيسألها الأطفال', d:'إزاي ترد على كل سؤال حسب السن — إجابة قصيرة وصادقة على قد السؤال، من غير كذب ومن غير محاضرة.',
  rule:'القاعدة الذهبية: اسأله الأول «إنت فاكر إيه؟» — غالبًا السؤال أبسط مما تتخيل. جاوب على قد السؤال، وبصدق، وبعدها اسكت.',
  items:[
   {t:'«أنا جيت منين؟» (٣–٥ سنوات)', a:'«إنت كنت في بطن ماما، وكبرت لحد ما بقيت جاهز تخرج، وربنا خلّاك.» كفاية جدًا في السن ده. لو سأل تاني: «تعالى نقرأ الكتاب ده مع بعض».'},
   {t:'نفس السؤال (٦–٩ سنوات)', a:'أضف الحقيقة العلمية بشكل بسيط: «ماما وبابا بيحبوا بعض، وربنا بيخلق البيبي جوه بطن ماما.» ومتفصّلش أكتر من سؤاله.'},
   {t:'نفس السؤال (١٠–١٣)', a:'جاوب علميًا وبهدوء وبأسماء صح: «البيبي بيكبر من خلية من الأب والأم.» واستخدم كتاب أو فيديو تعليمي مناسب بدل محاضرة.'},
   {t:'«ليه حد مات؟ فين بيروح؟»', a:'«لما حد يموت جسمه بيقف عن الشغل، وإحنا بنفتقده. عندنا إيمان إن اللي بيحبهم ربنا في مكان أحسن.» اسمح له يعيط ويسأل. متقولش «سافر» — الطفل بيستنى رجوعه.'},
   {t:'«إنتو هتتطلقوا؟»', a:'«إحنا بنختلف أحيانًا، بس إحنا مسؤولين عنك ومش هنسيبك.» متوعدش بحاجة مش مضمونة، وطمنه إنه مش السبب.'},
   {t:'«ليه في ناس فقيرة وناس غنية؟»', a:'«الفلوس بتختلف من حد لحد، وده مش معناه إن حد أحسن من حد. إحنا نقدر نساعد.» اربطها بفعل: صدقة أو مساعدة جار.'},
   {t:'«ربنا فين؟ ليه مش شايفه؟»', a:'«ربنا مش زي أي حاجة إحنا شايفينها، بس هو قريب وبيسمعنا.» متستخدمش الخوف أبدًا في الكلام عن ربنا.'},
   {t:'«إيه ده؟» (ويسأل عن جسمه)', a:'سمّي الأعضاء بأسمائها الصح من غير خجل: «ده عضو خاص، محدش يلمسه غيرك أو الدكتور.» وعلّمه قاعدة الجسد: مفيش سرّ في اللمس.'},
   {t:'«ليه لازم أطيعك؟»', a:'«مش عشان أنا أقوى، عشان أنا مسؤول عن أمانك. ولما تكبر هتفهم السبب أكتر.» ده أفضل من «عشان أنا قلت».'},
   {t:'«إنت بتحب أخويا أكتر مني؟»', a:'«بحبكم كلكم، وكل واحد فيكم ليه حاجة بحبها فيه.» وبلاش تشرح كتير — الحضن أهم.'}],
  tips:['لو مش عارف الإجابة: «سؤال حلو، خليني أفكر وأرد عليك بكرة» — وارجع له فعلًا.','لو حسيت بالحرج: خد نفس، والحرج بتاعك مش هيبان لو جاوبت بجملة قصيرة.','الطفل اللي بيسأل ومش بيتخض، بيرجع يسأل وانت أكبر سند له في المراهقة.']},
 en:{t:'The awkward questions children ask', d:'How to answer by age — short, honest, only as much as the question needs, with no lies and no lecture.',
  rule:'The golden rule: ask first "what do you think?" — the question is usually simpler than you imagine. Answer only what was asked, honestly, then stop.',
  items:[
   {t:'"Where did I come from?" (ages 3–5)', a:'"You were in mummy\'s tummy, you grew until you were ready to come out, and Allah made you." That is plenty at this age. If they ask again: "let us read this book together."'},
   {t:'The same question (ages 6–9)', a:'Add the simple science: "mummy and daddy love each other, and Allah creates the baby inside mummy\'s tummy." Do not go further than the question.'},
   {t:'The same question (ages 10–13)', a:'Answer scientifically and calmly with correct names: "a baby grows from a cell from the father and a cell from the mother." Use a suitable book or educational video instead of a lecture.'},
   {t:'"Why did someone die? Where do they go?"', a:'"When someone dies their body stops working, and we miss them. We believe that those God loves are in a better place." Let them cry and ask. Never say "they travelled" — the child waits for them to come back.'},
   {t:'"Are you going to divorce?"', a:'"We disagree sometimes, but we are responsible for you and we will not leave you." Do not promise something you cannot guarantee, and reassure them it is not their fault.'},
   {t:'"Why are some people poor and some rich?"', a:'"Money is different from one person to another, and that does not make anyone better. We can help." Tie it to an action: a donation or helping a neighbour.'},
   {t:'"Where is God? Why can I not see Him?"', a:'"God is not like anything we can see, but He is near and hears us." Never use fear when talking about God.'},
   {t:'"What is this?" (asking about their body)', a:'Name body parts correctly without shame: "that is a private part; nobody touches it except you or a doctor." Teach the body rule: no secrets about touch.'},
   {t:'"Why should I obey you?"', a:'"Not because I am stronger, because I am responsible for your safety. When you are older you will understand more." Better than "because I said so".'},
   {t:'"Do you love my brother more than me?"', a:'"I love all of you, and each of you has something I love." Do not over-explain — a hug matters more.'}],
  tips:['If you do not know: "good question, let me think and answer tomorrow" — and do come back to it.','If you feel embarrassed: breathe; your embarrassment will not show if you answer in one short sentence.','A child who asks and is not shut down keeps asking — and that is your best asset in the teen years.']}
};



/* ================= نصائح للأب ================= */
DATA.father = {
 id:"father", emoji:"👨",
 ar:{t:"نصائح للأب", d:"دورك مش «مساعد» — إنت شريك كامل. الحضور مش ساعات طويلة، حضور مركّز.",
  secs:[
   {emoji:"⏱️", t:"١٥ دقيقة تركيز كامل", pts:["١٥ دقيقة كل يوم بدون موبايل وبإهتمام كامل تساوي ساعات مشتتة.","خليها في نفس الوقت كل يوم (قبل النوم أو بعد العصر).","الطفل هو اللي يختار اللعبة — ده اللي بيبني الثقة."]},
   {emoji:"🤼", t:"اللعب الخشن الآمن", pts:["العرض والزحلقة واللعب الخشن المنضبط بيبني الثقة والتنظيم الحسي.","قواعد: مفيش ضرب، ولو الطفل قال «كفاية» نقف فورًا — ده تدريب على الموافقة والحدود.","متبدأش لعب خشن قبل النوم."]},
   {emoji:"🤝", t:"الاتساق مع الأم", pts:["اتفقوا على ٣ قواعد أساسية وطبقوها بنفس الشكل.","متصححش كلام الأم قدام الطفل — اتفقوا بعدين.","الخلاف بين الأبوين قدام الطفل بيقل أمانه أكتر من أي عقاب."]},
   {emoji:"💬", t:"الكلام والاحترام", pts:["كلّم بنتك عن جسمها وحدودها من غير خجل — ده بيحميها.","ابنك محتاج يشوفك بتعتذر لما تغلط.","اسأل «إيه رأيك؟» في قرارات تخصه من ٦ سنين.","ممنوع السخرية أو التقليل من الأم قدام الأطفال — ولو هزار."]},
   {emoji:"🌙", t:"الروتين اللي بيفرق", pts:["حصة الحكاية قبل النوم بتاعتك — ١٠ دقايق تبني علاقة عمر.","المدرسة والواجب: وجودك في المتابعة مش في العقاب.","يوم في الأسبوع للطفل لوحده معاك."]}
  ],
  tips:["الحضور الذهني أهم من عدد الساعات.","الأب اللي بيتكلم عن مشاعره بيعلّم ابنه إن الرجولة مش كتمان.","لو مسافر أو مشغول: مكالمة فيديو ثابتة كل يوم في نفس الوقت.","مقارنة الأبناء ببعض بتدمر الأخوة — امدح كل واحد في حاجة خاصة بيه."]},
 en:{t:"Notes for fathers", d:"You are not a helper, you are a full partner. Presence is not long hours, it is focused attention.",
  secs:[
   {emoji:"⏱️", t:"Fifteen focused minutes", pts:["Fifteen minutes a day with no phone and full attention beats hours of distraction.","Keep it at the same time each day (before bed or after work).","Let the child pick the game — that is what builds trust."]},
   {emoji:"🤼", t:"Safe rough play", pts:["Wrestling, swinging and controlled rough play build trust and sensory regulation.","Rules: no hitting, and when the child says \"enough\" you stop at once — that teaches consent and limits.","No rough play right before bed."]},
   {emoji:"🤝", t:"Consistency with the mother", pts:["Agree three core rules and apply them the same way.","Do not correct the mother in front of the child — agree afterwards.","Conflict between parents in front of a child erodes security more than any punishment."]},
   {emoji:"💬", t:"Talk and respect", pts:["Talk to your daughter about her body and boundaries without shame — it protects her.","Your son needs to see you apologise when you are wrong.","Ask \"what do you think?\" about decisions that concern them from age six.","No sarcasm or belittling of the mother in front of the children, even as a joke."]},
   {emoji:"🌙", t:"Routines that matter", pts:["The bedtime story is yours — ten minutes builds a lifetime bond.","School and homework: be present in the follow-up, not in the punishment.","One day a week alone with each child."]}
  ],
  tips:["Mental presence matters more than the number of hours.","A father who names his feelings teaches his son that strength is not silence.","If you travel or work late: a fixed video call at the same time daily.","Comparing siblings destroys brotherhood — praise each for something of their own."]}
};

/* ================= قصص الأنبياء والصحابة ================= */
DATA.prophets = {
 id:'prophets', emoji:'📜',
 ar:{t:'قصص الأنبياء والصحابة للأطفال', d:'حكايات مبسطة بالكلام السهل، وفي آخر كل قصة «الدرس» اللي الطفل ياخده معاه. بدون أي تصوير للأنبياء.',
  note:'القصص مختصرة بأسلوب تعليمي للأطفال، والتفاصيل الكاملة في القرآن والسيرة.',
  items:[
   {emoji:'🌍', t:'آدم عليه السلام — أول إنسان', s:'ربنا خلق آدم من طين، وعلّمه أسماء كل حاجة، وأمر الملائكة تسجد له. آدم عاش في الجنة هو وزوجته حواء، وبعدين غلط غلطة، وربنا علّمه كلمات استغفر بيها، فغفر له وبدأت الحياة على الأرض.', l:'الغلط مش نهاية الحكاية — الاعتذار والاستغفار باب دايماً مفتوح.'},
   {emoji:'🚢', t:'نوح عليه السلام — السفينة', s:'نوح فضل يدعو قومه ٩٥٠ سنة بصبر، وقليل هم اللي آمنوا. ربنا أمره يبني سفينة كبيرة، وشال فيها المؤمنين ومن كل الحيوانات زوجين. وجاء الطوفان، ونجا اللي في السفينة.', l:'الصبر سنين طويلة بيفرق، واللي بيعمل الصح مش لازم يكون كتير.'},
   {emoji:'🕋', t:'إبراهيم عليه السلام — البحث عن الحق', s:'إبراهيم كان بيفكر في مين خلق الكون. شاف الشمس والقمر والنجوم، وفهم إنهم كلهم بيغيبوا، فمش ممكن يكونوا هم الإله. وقرر يعبد الله وحده، ووقف في وش القوم اللي بيعبدوا الأصنام لوحده.', l:'التفكير والعقل هدية — استخدمهم في الوصول للحق.'},
   {emoji:'🌊', t:'موسى عليه السلام — البحر بينشق', s:'موسى كبر في قصر فرعون، وربنا كلّمه وطلب منه يواجه فرعون بالكلام اللين. فرعون رفض، وجمع جيشه. موسى مشى بالبحر، وربنا أمر البحر ينشق طريق، فعبر المؤمنون ونجوا.', l:'الخوف طبيعي، لكن الثقة في ربنا بتخليك تكمل.'},
   {emoji:'🌙', t:'يوسف عليه السلام — من البئر للقصر', s:'يوسف كان صغير، وأخواته رمُوه في البئر من الغيرة. اتلقّط واتبيع، واتهموه ظلمًا، ودخل السجن سنين وهو بريء. صبر، وفي الآخر ربنا رفعه وبقى مسؤول عن خزائن مصر، وسامح أخواته.', l:'الأمانة والصبر بيرفعوا الإنسان، والمسامحة قوة مش ضعف.'},
   {emoji:'🕊️', t:'محمد ﷺ — الصادق الأمين', s:'النبي محمد اتولد في مكة، واتعرف بالصدق والأمانة حتى قبل ما يبقى نبي. نزل عليه القرآن في غار حراء، وبدأ يدعو الناس للتوحيد والأخلاق، وصبر على الأذى، وبعدين دخل مكة فاتحًا وقال لأهلها «اذهبوا فأنتم طلقاء».', l:'الصدق والأخلاق قبل أي حاجة، والقوة الحقيقية إنك تقدر تسامح.'},
   {emoji:'🕌', t:'أبو بكر الصديق — أول من صدّق', s:'لما الناس كذّبوا النبي، أبو بكر قال: «لو قال فقد صدق». صحبه في الهجرة، وكان بيصدق بأمواله كلها في سبيل الله.', l:'الصداقة الحقيقية إنك تقف مع صاحبك وقت الصعب.'},
   {emoji:'⚖️', t:'عمر بن الخطاب — العدل', s:'عمر كان شديد في الحق، ولما بقى خليفة كان بيمشي بالليل يتفقد الناس، وسمّوه «الفاروق» لأنه بيفرق بين الحق والباطل.', l:'القوة الحقيقية إنك تستخدمها في العدل والرحمة.'},
   {emoji:'🎙️', t:'بلال بن رباح — الصوت اللي مبيتعبش', s:'بلال كان عبدًا، وعُذّب في مكة عشان إيمانه، ووقف يقول «أحد أحد». اشتراه أبو بكر وأعتقه، وبعدين بقى أول مؤذن في الإسلام، وصوته وصل من فوق الكعبة.', l:'الكرامة مش في اللون أو الحال — في المبدأ اللي بتمسك بيه.'},
   {emoji:'📚', t:'سلمان الفارسي — رحلة البحث', s:'سلمان ساب بلده ودار بين البلاد يدور على الحق، لحد ما وصل للمدينة والتقى النبي، وآمن. النبي قال عنه «سلمان منا أهل البيت».', l:'البحث عن الحق رحلة، ومش عيب تسأل وتدور.'}],
  ask:['«إيه أكتر حاجة عجبتك في القصة؟»','«إيه اللي كان صعب على النبي في القصة؟»','«إحنا نقدر نعمل زي إيه في بيتنا من الدرس؟»']},
 en:{t:'Stories of the prophets and companions', d:'Simple stories in easy language, each ending with the lesson the child keeps. No depictions of prophets.',
  note:'The stories are short and educational; the full details are in the Quran and the biography.',
  items:[
   {emoji:'🌍', t:'Adam — the first human', s:'God created Adam from clay, taught him the names of all things, and asked the angels to bow to him. Adam lived in paradise with Eve, then made a mistake. God taught him words of forgiveness, he repented, and life on earth began.', l:'A mistake is not the end of the story — saying sorry stays open.'},
   {emoji:'🚢', t:'Nuh — the ark', s:'Nuh called his people for 950 years with patience, and few believed. God told him to build a great ark and take the believers and a pair of every animal. The flood came, and those in the ark were saved.', l:'Patience over long years matters, and doing right does not need a crowd.'},
   {emoji:'🕋', t:'Ibrahim — searching for the truth', s:'Ibrahim thought about who created the universe. He saw the sun, the moon and the stars and understood that they all set, so they cannot be God. He chose to worship God alone and stood against the idols by himself.', l:'A thinking mind is a gift — use it to reach the truth.'},
   {emoji:'🌊', t:'Musa — the sea splits', s:'Musa grew up in Pharaoh\'s palace, and God spoke to him and asked him to face Pharaoh with gentle words. Pharaoh refused and gathered his army. Musa walked to the sea, God parted it into a path, and the believers crossed and were saved.', l:'Fear is normal; trust is what lets you keep going.'},
   {emoji:'🌙', t:'Yusuf — from the well to the palace', s:'Yusuf was young when his brothers threw him in a well out of jealousy. He was found and sold, was accused unfairly, and spent years in prison innocent. He was patient, and in the end God raised him to be in charge of Egypt\'s stores, and he forgave his brothers.', l:'Honesty and patience lift a person, and forgiveness is strength, not weakness.'},
   {emoji:'🕊️', t:'Muhammad ﷺ — the truthful and trustworthy', s:'The Prophet Muhammad was born in Mecca and was known for honesty before prophethood. The Quran came to him in the cave of Hira, and he called people to one God and good character. He was patient under harm, and when he entered Mecca he said to its people: "go, you are free".', l:'Honesty and character come before everything, and real strength is being able to forgive.'},
   {emoji:'🕌', t:'Abu Bakr — the first to believe', s:'When people denied the Prophet, Abu Bakr said: "if he said it, he spoke the truth". He travelled with him in the migration and spent his wealth for the faith.', l:'A real friend stands with you in the hard times.'},
   {emoji:'⚖️', t:'Umar — justice', s:'Umar was firm for the truth. When he became leader he walked the streets at night checking on people, and was called al-Faruq, the one who separates truth from falsehood.', l:'Real strength is using power for justice and mercy.'},
   {emoji:'🎙️', t:'Bilal — the voice that never tired', s:'Bilal was enslaved and tortured in Mecca for his faith, repeating "one, one". Abu Bakr bought and freed him, and he became the first to call the prayer, his voice reaching out from above the Kaaba.', l:'Dignity is not in colour or status — it is in the principle you hold.'},
   {emoji:'📚', t:'Salman the Persian — a search for truth', s:'Salman left his homeland and travelled between lands searching for the truth until he reached Medina, met the Prophet and believed. The Prophet said of him: "Salman is one of us".', l:'Seeking truth is a journey, and asking is never shameful.'}],
  ask:['"What did you like most in the story?"','"What was hard for the prophet in the story?"','"What could we do at home from the lesson?"']}
};



/* ================= بودكاست غرس ================= */
DATA.podcast = {
 id:'podcast', emoji:'🎧',
 ar:{t:'بودكاست غرس', d:'كل حلقة نصيحة واحدة في دقيقتين. النص مكتوب تحت كل حلقة — اسمعه من غير شاشة وانت في العربية.',
  soon:'النسخة الصوتية بتتسجل حاليًا — النص جاهز تحت كل حلقة.',
  play:'استمع (قارئ الصوت)', stop:'وقف',
  eps:[
   {n:1, t:'الوصية اللي بتغيّر البيت: امدح ٣ مرات', s:'النهاردة هنتكلم عن حاجة واحدة بس: قاعدة ٣ مقابل ١. كل مرة تعاقب فيها طفلك، لازم تكون مدحته ٣ مرات على سلوك صح. ليه؟ لأن الطفل اللي بيسمع «لأ» أكتر من «برافو» بيقفل ودانه. جرب بكرة: قبل ما تقول «متعملش كده»، قول «شكرًا إنك عملت كذا». وامدح السلوك المحدد، مش «إنت شاطر» — «إنت رتبت اللعب لوحدك، ده تنظيم حلو». في آخر اليوم، عُد: كام مرة مدح وكام مرة عتاب؟ لو المدح أقل، ده الرقم اللي هتشتغل عليه الأسبوع ده.'},
   {n:2, t:'الغضب: إيه اللي بيحصل في دماغ طفلك', s:'وقت الغضب، الجزء المسؤول عن التفكير في دماغ الطفل بيقفل تقريبًا، والجزء المسؤول عن المشاعر بيشتغل. معنى ده إن المحاضرة في لحظة الغضب مش بتوصل. الحل: اسمّي المشاعر، واقعد جنبه، ومتتكلمش كتير. جملة واحدة تكفي: «إنت زعلان عشان اللعبة اتكسرت». بعد ما يهدى — وده ممكن ياخد ١٠ دقايق — ابدأ الكلام. لو حاولت تعلّمه وقت الغضب، هتزود الغضب مش هتقلله.'},
   {n:3, t:'النوم: ٣ حاجات بتفرق أكتر من أي حاجة', s:'لو طفلك مش بينام، ابدأ بالتلاتة دول: وقت نوم ثابت كل يوم حتى الجمعة، وروتين ٢٠ دقيقة قبل النوم (حمام، بيجامة، حكاية)، وممنوع شاشة قبل النوم بساعة. الشاشة بتأخر النوم لأن الضوء بيمنع هرمون النوم. ومتخليش النوم معركة: لو خرج من السرير، رجّعه بهدوء من غير كلام كتير، كل مرة بنفس الطريقة. الثبات أهم من أي حيلة.'},
   {n:4, t:'الشاشات: الاتفاق أهم من المنع', s:'المنع المطلق بيعمل صراع يومي، والفتح المطلق بيعمل طفل مش قادر ينظم نفسه. الحل في النص: اتفاق مكتوب. اكتب مع طفلك: امتى، قد إيه، وفين ممنوع (الأكل والنوم). وحدد النتيجة مقدمًا لو الوقت خلص والجهاز فضل مفتوح. وأهم حاجة: بديل حقيقي — لو شلت الشاشة ومفيش بديل، هيرجع لها. عشرة دقايق لعب معاك أقوى من ساعة فيديو.'},
   {n:5, t:'كلمة «لأ» من غير معركة', s:'كلمة «لأ» محتاجة تكون قليلة وواضحة وثابتة. قولها مرة واحدة، بهدوء، وبعدها اشرح سبب واحد بجملة. لو الطفل زنّ، متكررش «لأ» خمس مرات — كل تكرار بيعلّمه إن أول أربع مرات مش جد. وقدم اختيارين مقبولين: «مش هتشتري الحلاوة، تحب تاخد عصير ولا فاكهة؟» الاختيار بيقل الصراع وبيعلّم القرار.'},
   {n:6, t:'المراهق: ٣ جمل تفتح الباب', s:'المراهق مش بيكرهك، هو بيدور على مساحة. جرّب التلات جمل دول: «إيه رأيك؟» في قرار يخصه، و«أنا مش فاهم الحكاية دي، علّمني»، و«أنا موجود لو حبيت تتكلم». واختار الوقت الصح: في العربية، أو وانت بتعمل حاجة — مش عين في عين. والحدود اتفق عليها في وقت هادي، مش وقت الخناق.'},
   {n:7, t:'الأب: ١٥ دقيقة تساوي ساعات', s:'لو انت أب ومشغول، متحاولش تعوّض بالهدايا. ١٥ دقيقة تركيز كامل — بدون موبايل — كل يوم، في نفس الوقت، والطفل هو اللي يختار اللعبة. ده اللي بيبني الثقة. وكلمة أخيرة: ابنك بيتعلم منك إزاي تعتذر لما تغلط، أكتر مما بيتعلم من أي محاضرة.'},
   {n:8, t:'لما تغلط: الاعتذار للطفل', s:'الاعتذار للطفل مش بيقلل من مكانتك — ده أقوى درس في المسؤولية. جملة واحدة تكفي: «أنا زعقت امبارح وده مش صح، أنا آسف». من غير «بس انت كمان عملت». الطفل اللي بيشوف أبوه بيعتذر بيتعلم إن الغلط مش عيب، والاعتذار مش ضعف. وده بالظبط اللي عايزينه في مراهقته.'}]},
 en:{t:'The Ghars podcast', d:'Each episode is one tip in two minutes. The script is under each episode — listen without a screen while driving.',
  soon:'Audio versions are being recorded — the script is ready under each episode.',
  play:'Listen (voice reader)', stop:'Stop',
  eps:[
   {n:1, t:'The rule that changes a home: praise three times', s:'One rule today: three to one. For every consequence you give, praise three specific behaviours. A child who hears "no" more than "well done" stops listening. Try tomorrow: before "stop doing that", say "thank you for doing this". Praise the behaviour, not "you are great" — "you tidied the toys yourself, that is good organising". At night, count: how many praises, how many corrections? If praise is lower, that is your number for the week.'},
   {n:2, t:'Anger: what happens in your child\'s brain', s:'During a meltdown the thinking part of a child\'s brain is mostly offline and the emotion part is running. That means a lecture during a meltdown does not arrive. Instead: name the feeling, sit beside them, and talk less. One sentence is enough: "you are upset because the toy broke". Once calm — which can take ten minutes — start the teaching. Teach during anger and you raise the anger instead of lowering it.'},
   {n:3, t:'Sleep: three things that matter most', s:'If your child will not sleep, start with these three: the same bedtime every day including weekends, a 20-minute wind-down (bath, pyjamas, story), and no screens for an hour before bed, because the light delays the sleep hormone. And do not turn sleep into a battle: if they leave the bed, walk them back calmly with few words, the same way every time. Consistency beats any trick.'},
   {n:4, t:'Screens: the agreement beats the ban', s:'A total ban creates a daily fight; total freedom creates a child who cannot self-regulate. The middle path is a written agreement: when, how long, and where it is off-limits (meals and sleep), with the consequence agreed in advance. Most important: a real alternative. Take the screen away with nothing to replace it and it comes back. Ten minutes of play with you beats an hour of video.'},
   {n:5, t:'Saying no without a battle', s:'A "no" should be rare, clear and consistent. Say it once, calmly, then give one sentence of reason. If the child pushes, do not repeat "no" five times — each repeat teaches them the first four are not serious. Offer two acceptable choices: "we are not buying sweets; juice or fruit?" A choice reduces the fight and teaches decisions.'},
   {n:6, t:'Teens: three lines that open the door', s:'Your teen does not hate you; they are looking for space. Try these three: "what do you think?" about a decision of theirs, "I do not understand this, teach me", and "I am here if you want to talk". Pick the right moment: in the car, or while doing something together, not eye to eye. Agree limits in a calm moment, never mid-argument.'},
   {n:7, t:'Fathers: fifteen minutes beats hours', s:'If you are a busy father, do not try to compensate with gifts. Fifteen minutes of full attention, no phone, same time daily, with the child choosing the game — that is what builds trust. And one last thing: your son learns more from watching you apologise than from any lecture.'},
   {n:8, t:'When you are wrong: apologising to your child', s:'Apologising to your child does not lower you — it is the strongest lesson in responsibility. One sentence is enough: "I shouted yesterday and that was wrong, I am sorry", with no "but you also". A child who sees a parent apologise learns that mistakes are not shameful and apology is not weakness — exactly what you want in the teen years.'}]}
};



/* ================= تحدي يومي ================= */
DATA.challenge = {
 id:'challenge', emoji:'🎯',
 ar:{t:'تحدي غرس اليومي', d:'مهمة صغيرة كل يوم للطفل + نقاط وستيكرز. علّم على المهمة لما تخلص، والنقاط بتتحفظ على جهازك.',
  points:'نقطة', done:'المهمة خلصت', reset:'ابدأ من جديد', total:'مجموع نقاطك',
  stickers:['🌟','🏅','🎖️','🥇','🦁','🚀','🌈','💎','🧠','❤️'],
  tasks:['قول «صباح الخير» لكل حد في البيت','رتّب سريرك لوحدك','ساعد في تجهيز السفرة','قول ٣ حاجات إنت شاكر لها','العب ٢٠ دقيقة بدون شاشة','اقرأ صفحة من كتاب','اسأل حد في البيت «إزاي يومك؟»','غسل سنانك مرتين النهاردة','نظّم شنطة المدرسة لوحدك','قول «شكرًا» لحد ساعدك','مهمة رياضية: ٢٠ نقلة على رجل واحدة','ساعد أخوك/أختك في حاجة','متكلمش صوت عالي النهاردة','اسمع حد في البيت لحد ما يخلص كلامه','مهمة ذوق: بلّغ سلام لحد من العيلة','رتّب رف اللعب','قول «أنا آسف» لو غلطت','اعمل حاجة حلوة من غير ما حد يطلب','اكل خضار أو فاكهة النهاردة','قفل الشاشة في الوقت المتفق عليه','اكتب أو ارسم حاجة إنت فخور بيها','قول حاجة إنت بتحبها في كل فرد في البيت','ساعد في تنضيف حاجة في البيت','مهمة صبر: استنى دورك من غير ما تزعق','قول «أنا محتاج مساعدة» بدل ما تزعق','علّم حد حاجة إنت بتعرفها','مهمة هدوء: ٥ دقايق من غير صوت','قول «الحمد لله» ٣ مرات','مهمة شجاعة: جرّب حاجة جديدة','يوم كامل من غير خناق مع أخواتك']},
 en:{t:'The Ghars daily challenge', d:'One small task a day for the child plus points and stickers. Tick the task when done; points are saved on your device.',
  points:'point', done:'Task done', reset:'Start over', total:'Your total points',
  stickers:['🌟','🏅','🎖️','🥇','🦁','🚀','🌈','💎','🧠','❤️'],
  tasks:['Say "good morning" to everyone at home','Make your bed yourself','Help set the table','Say three things you are thankful for','Play for 20 minutes with no screen','Read one page of a book','Ask someone at home "how was your day?"','Brush your teeth twice today','Pack your school bag yourself','Say "thank you" to someone who helped you','Movement task: 20 hops on one leg','Help your brother or sister with something','No shouting today','Let someone finish talking before you speak','Kindness task: pass a greeting to a relative','Tidy the toy shelf','Say "I am sorry" if you make a mistake','Do something nice without being asked','Eat vegetables or fruit today','Turn the screen off at the agreed time','Write or draw something you are proud of','Say something you love about each person at home','Help clean something at home','Patience task: wait your turn without shouting','Say "I need help" instead of shouting','Teach someone something you know','Quiet task: five minutes of no sound','Say "alhamdulillah" three times','Brave task: try something new','A whole day with no fighting with your siblings']}
};



/* ================= خطة ٣٠ يوم ================= */
DATA.plan30 = {
 id:'plan30', emoji:'📅',
 ar:{t:"خطة ٣٠ يوم لتعديل سلوك واحد", d:"اختار سلوك واحد بس، وامشي على الخطة ٤ أسابيع. علّم كل يوم خلص، والموقع بيحفظ تقدمك.", pickLbl:"السلوك اللي عايز تغيّره", pickPh:"مثال: الصراخ وقت المذاكرة", print:"🖨️ طباعة الخطة", saved:"التقدم محفوظ على جهازك",
  weeks:[
   {t:"الأسبوع ١: راقب من غير ما تعاقب", pts:["اكتب السلوك بدقة: امتى بيحصل؟ قبله إيه؟ بعده إيه؟","سجّل كل يوم مرة أو مرتين في ورقة صغيرة.","متغيّرش حاجة الأسبوع ده — بس راقب.","اختار وقت هادي واتكلم مع الطفل: «عايزين نخلي المذاكرة أسهل».","حدّد مكافأة صغيرة أسبوعية متفق عليها.","شيل عامل واحد مسبب (نوم قليل، جوع، ضوضاء).","راجع الورقة: إيه أكتر وقت بيحصل فيه؟"]},
   {t:"الأسبوع ٢: قاعدة واحدة + بديل", pts:["اكتب قاعدة واحدة بكلام إيجابي: «المذاكرة بتبدأ بعد المغرب بـ١٠ دقايق راحة».","علّق القاعدة في مكان واضح.","قسّم المهمة لأجزاء صغيرة (١٠ دقايق لكل جزء).","امدح كل جزء خلص فورًا.","طبّق النتيجة المتفق عليها بهدوء، مرة واحدة.","ثبّت الروتين: نفس الوقت كل يوم.","راجع: كام يوم مشي صح من ٧؟"]},
   {t:"الأسبوع ٣: ثبّت وزوّد المسؤولية", pts:["كمّل نفس القاعدة بدون تغيير.","خلي الطفل يعلّم على الجدول بنفسه.","زوّد مسؤولية صغيرة (يجهّز أدواته لوحده).","امدح الجهد مش النتيجة.","لو حصل تراجع، متغيّرش الخطة — رجّع القاعدة بس.","٥ دقايق كلام يومي عن يومه.","راجع: إيه اللي لسه صعب؟"]},
   {t:"الأسبوع ٤: التثبيت والاحتفال", pts:["كمّل القاعدة والنتائج زي ما هي.","احتفل بالإنجاز: حاجة بيحبها، مش بالضرورة فلوس.","اتكلم مع الطفل: «إيه اللي ساعدك أكتر؟»","شيل أي حاجة في البيئة بتسهّل السلوك القديم.","اكتب خطة لو رجع تاني (خطة الرجوع).","راجع الشهر كله واكتب ٣ حاجات اتحسنت.","اختار السلوك الجاي — واحد بس."]}
  ]},
 en:{t:"A 30-day plan to change one behaviour", d:"Pick one behaviour only and follow the plan for four weeks. Tick each day; your progress is saved.", pickLbl:"The behaviour you want to change", pickPh:"e.g. shouting during homework", print:"🖨️ Print the plan", saved:"Progress is saved on your device",
  weeks:[
   {t:"Week 1: observe without punishing", pts:["Write the behaviour precisely: when does it happen? What comes before and after?","Log it once or twice a day on a small sheet.","Change nothing this week — just observe.","In a calm moment say: \"let us make homework easier\".","Agree a small weekly reward together.","Remove one trigger (little sleep, hunger, noise).","Review the log: what time of day is worst?"]},
   {t:"Week 2: one rule plus one alternative", pts:["Write one rule positively: \"homework starts 10 minutes after Maghrib break\".","Post the rule somewhere visible.","Break the task into small parts (10 minutes each).","Praise each finished part immediately.","Apply the agreed consequence calmly, once.","Hold the routine: same time daily.","Review: how many of seven days went well?"]},
   {t:"Week 3: hold it and add responsibility", pts:["Keep the same rule unchanged.","Let the child tick the chart themselves.","Add one small responsibility (prepare their own tools).","Praise effort, not results.","If there is a setback, do not change the plan — just restore the rule.","Five minutes of daily talk about their day.","Review: what is still hard?"]},
   {t:"Week 4: lock it in and celebrate", pts:["Keep the rule and consequences as they are.","Celebrate: something they love, not necessarily money.","Ask the child: \"what helped you most?\"","Remove anything in the environment that makes the old behaviour easy.","Write a comeback plan in case it returns.","Review the month and write three improvements.","Pick the next behaviour — one only."]}
  ]}
};

DATA.templates.push(
{ar:{s:'جدول مذاكرة أسبوعي (للطباعة)',b:'جدول مذاكرة الأسبوع — [اسم الطالب]\n\nاليوم | المادة | المدة | الوقت | ملاحظة\nالسبت |  |  |  |\nالأحد |  |  |  |\nالاثنين |  |  |  |\nالثلاثاء |  |  |  |\nالأربعاء |  |  |  |\nالخميس |  |  |  |\nالجمعة | راحة | — | — | مراجعة خفيفة ١٥ دقيقة\n\nقواعد: جلسة واحدة ٢٥ دقيقة + ٥ راحة. الهاتف خارج الغرفة. ابدأ بأصعب مادة وأنت مرتاح.'},
 en:{s:'Weekly study schedule (printable)',b:'Study schedule — [student name]\n\nDay | Subject | Minutes | Time | Note\nSaturday |  |  |  |\nSunday |  |  |  |\nMonday |  |  |  |\nTuesday |  |  |  |\nWednesday |  |  |  |\nThursday |  |  |  |\nFriday | Rest | — | — | 15 minutes light review\n\nRules: one 25-minute block then 5 minutes off. Phone outside the room. Start with the hardest subject while fresh.'}},
{ar:{s:'عقد الشاشات الأسري',b:'عقد استخدام الشاشات\n\nأنا [اسم الطفل] أوافق على:\n١) الشاشة بعد الواجبات والمهام البيتية.\n٢) المدة اليومية: [عدد] دقيقة أيام الدراسة، و[عدد] في الإجازة.\n٣) لا شاشة في غرفة النوم ولا على السفرة.\n٤) المحتوى معروف ومتفق عليه مسبقًا.\n٥) لو اتأخرت في الإغلاق، تُخصم من مدة الغد.\n\nتوقيع الطفل: ...............  توقيع الوالد: ...............  التاريخ: ...............'},
 en:{s:'Family screen-time agreement',b:'Screen use agreement\n\nI, [child name], agree to:\n1) Screens after homework and household jobs.\n2) Daily limit: [number] minutes on school days and [number] at weekends.\n3) No screens in the bedroom or at the table.\n4) Content is known and agreed in advance.\n5) Late switch-off is deducted from tomorrow.\n\nChild: ...............  Parent: ...............  Date: ...............'}},
{ar:{s:'روتين الصباح والمساء (للطباعة والتعليق)',b:'روتين الصباح:\n☐ استيقاظ في نفس الوقت\n☐ دورة المياه وتفريش الأسنان\n☐ لبس الملابس المجهزة من الليل\n☐ فطور خفيف\n☐ الحقيبة عند الباب\n\nروتين المساء:\n☐ ترتيب الحقيبة\n☐ واجبات أو مراجعة ٢٠ دقيقة\n☐ عشاء عائلي بلا شاشة\n☐ حمام دافئ\n☐ حكاية قبل النوم\n☐ نور خفيف ونوم في نفس الوقت\n\nنصيحة: اطبعها وعلّقها في مستوى نظر الطفل، وعلّم اليوم بنجمة.'},
 en:{s:'Morning and evening routine (printable)',b:'Morning routine:\n☐ Wake at the same time\n☐ Toilet and teeth\n☐ Clothes laid out the night before\n☐ Light breakfast\n☐ Bag by the door\n\nEvening routine:\n☐ Pack the bag\n☐ Homework or 20 minutes review\n☐ Family dinner, no screens\n☐ Warm bath\n☐ Bedtime story\n☐ Dim light and the same bedtime\n\nTip: print it at the child\'s eye level and tick the day with a star.'}}
);
