const CATEGORIES = [
  { id: "tenses", name: "زمان‌های انگلیسی (Tenses)", icon: "⏳", desc: "از حال ساده تا گذشته کامل استمراری" },
  { id: "modals", name: "افعال مدال (Modal Verbs)", icon: "🔑", desc: "توانایی، اجبار، توصیه، احتمال و حدس" },
  { id: "conditionals", name: "جملات شرطی (Conditionals)", icon: "🔀", desc: "شرطی نوع صفر، اول، دوم، سوم و ترکیبی" },
  { id: "voice", name: "مجهول و نقل قول", icon: "🗣️", desc: "Passive Voice و Reported Speech" },
  { id: "clauses", name: "جمله‌واره‌ها و ساختارها", icon: "🧩", desc: "Relative Clauses, Gerund & Infinitive" },
  { id: "foundations", name: "پایه و ابزارهای جمله", icon: "📐", desc: "Articles، حروف اضافه، صفات، قیدها و مقایسه‌ها" }
];

const LESSONS = [
  {
    id: "present-simple",
    category: "tenses",
    level: "A1-A2",
    title: "زمان حال ساده",
    enTitle: "Present Simple",
    summary: "بیان عادت‌ها، روتین‌های روزانه، حقایق علمی و برنامه‌های زمان‌بندی‌شده.",
    formula: "Affirmative: Subject + V (s/es for he/she/it)\nNegative: Subject + do/does not + V1\nQuestion: Do/Does + Subject + V1?",
    tips: [
      "برای فاعل‌های سوم شخص مفرد (he, she, it) فعل در جمله مثبت s یا es می‌گیرد.",
      "در جملات منفی و سوالی، چون از does استفاده می‌شود، دیگر فعل اصلی s نمی‌گیرد.",
      "قیدهای تکرار رایج: always, usually, often, sometimes, rarely, never, every day."
    ],
    examples: [
      { en: "She works as a software engineer in Berlin.", fa: "او به عنوان مهندس نرم‌افزار در برلین کار می‌کند." },
      { en: "Water boils at 100 degrees Celsius.", fa: "آب در دمای ۱۰۰ درجه سانتی‌گراد می‌جوشد." },
      { en: "They don't watch TV on weekdays.", fa: "آن‌ها در روزهای هفته تلویزیون تماشا نمی‌کنند." },
      { en: "Does the train leave at 8:30 AM?", fa: "آیا قطار ساعت ۸:۳۰ صبح حرکت می‌کند؟" }
    ],
    mistakes: [
      { wrong: "She don't like coffee.", right: "She doesn't like coffee." },
      { wrong: "Does he plays tennis?", right: "Does he play tennis?" }
    ]
  },
  {
    id: "present-continuous",
    category: "tenses",
    level: "A1-A2",
    title: "زمان حال استمراری",
    enTitle: "Present Continuous",
    summary: "کارهایی که همین الان در حال انجام شدن هستند یا برنامه‌های قطعی نزدیک در آینده.",
    formula: "Affirmative: Subject + am/is/are + V-ing\nNegative: Subject + am/is/are + not + V-ing\nQuestion: Am/Is/Are + Subject + V-ing?",
    tips: [
      "افعال حالتی (Stative Verbs) مثل know, love, hate, want, understand, believe معمولاً استمراری نمی‌شوند.",
      "نشانه‌های رایج: now, right now, at the moment, look!, listen!.",
      "برای بیان تغییرهای تدریجی (مثل: هوا دارد سرد می‌شود) از این زمان استفاده می‌کنیم."
    ],
    examples: [
      { en: "I am studying English grammar right now.", fa: "من همین الان در حال مطالعه گرامر انگلیسی هستم." },
      { en: "We are flying to London next Monday.", fa: "ما دوشنبه آینده به لندن پرواز می‌کنیم (برنامه قطعی)." },
      { en: "He isn't listening to the lecture.", fa: "او به سخنرانی گوش نمی‌دهد." }
    ],
    mistakes: [
      { wrong: "I am knowing the answer.", right: "I know the answer." },
      { wrong: "She working from home today.", right: "She is working from home today." }
    ]
  },
  {
    id: "past-simple",
    category: "tenses",
    level: "A1-A2",
    title: "زمان گذشته ساده",
    enTitle: "Past Simple",
    summary: "اتفاقاتی که در زمانی مشخص در گذشته شروع شده و تمام شده‌اند.",
    formula: "Affirmative: Subject + V2 (regular: -ed / irregular)\nNegative: Subject + did not + V1\nQuestion: Did + Subject + V1?",
    tips: [
      "در جملات منفی و سوالی با آمدن did، فعل اصلی به شکل ساده (V1) برمی‌گردد.",
      "نشانه‌های رایج: yesterday, last week/year, ago, in 2019."
    ],
    examples: [
      { en: "We visited the museum yesterday.", fa: "ما دیروز از موزه بازدید کردیم." },
      { en: "She bought a new laptop last week.", fa: "او هفته پیش یک لپ‌تاپ جدید خرید." },
      { en: "Did you finish your homework?", fa: "آیا تکالیفت را تمام کردی؟" }
    ],
    mistakes: [
      { wrong: "I didn't went to the party.", right: "I didn't go to the party." },
      { wrong: "Did she saw you?", right: "Did she see you?" }
    ]
  },
  {
    id: "past-continuous",
    category: "tenses",
    level: "A1-A2",
    title: "زمان گذشته استمراری",
    enTitle: "Past Continuous",
    summary: "کاری که در لحظه‌ای مشخص در گذشته در حال جریان بوده یا توسط کار دیگری قطع شده.",
    formula: "Subject + was/were + V-ing\n(with when / while)",
    tips: [
      "بعد از while معمولاً گذشته استمراری می‌آید.",
      "وقتی یک کار کوتاه (گذشته ساده) کار بلندتری (گذشته استمراری) را قطع کند، با when به هم وصل می‌شوند."
    ],
    examples: [
      { en: "I was sleeping when you called.", fa: "وقتی زنگ زدی من خواب بودم." },
      { en: "While they were playing, it started to rain.", fa: "در حالی که آن‌ها بازی می‌کردند، باران شروع شد." }
    ],
    mistakes: [
      { wrong: "They was watching a movie.", right: "They were watching a movie." }
    ]
  },
  {
    id: "present-perfect",
    category: "tenses",
    level: "B1-B2",
    title: "زمان حال کامل",
    enTitle: "Present Perfect",
    summary: "تجربه‌های زندگی، کارهایی که اثرشان تا الان مانده یا کارهایی که از گذشته شروع شده و ادامه دارند.",
    formula: "Subject + have/has + V3 (Past Participle)",
    tips: [
      "هرگز با زمان مشخص گذشته (مثل yesterday یا in 2020) از حال کامل استفاده نکنید.",
      "برای مدت زمان از for (مثل for 3 years) و برای نقطه شروع از since (مثل since 2021) استفاده کنید.",
      "کلمات کلیدی: already, yet, just, ever, never, recently, so far."
    ],
    examples: [
      { en: "I have lived in Germany for four years.", fa: "من چهار سال است که در آلمان زندگی می‌کنم." },
      { en: "She has already finished the report.", fa: "او همین الان/قبلاً گزارش را تمام کرده است." },
      { en: "Have you ever tried sushi?", fa: "آیا تا به حال سوشی امتحان کرده‌ای؟" }
    ],
    mistakes: [
      { wrong: "I have seen him yesterday.", right: "I saw him yesterday." },
      { wrong: "She lives here since 2019.", right: "She has lived here since 2019." }
    ]
  },
  {
    id: "past-perfect",
    category: "tenses",
    level: "B1-B2",
    title: "زمان گذشته کامل (ماضی بعید)",
    enTitle: "Past Perfect",
    summary: "کاری که قبل از یک اتفاق یا لحظه دیگر در گذشته کامل شده است.",
    formula: "Subject + had + V3",
    tips: [
      "از این زمان برای نشان دادن ترتیب دو اتفاق در گذشته استفاده می‌کنیم: اتفاق اول (had + V3) و اتفاق دوم (گذشته ساده)."
    ],
    examples: [
      { en: "When I arrived, the train had already left.", fa: "وقتی رسیدم، قطار قبلاً حرکت کرده بود." },
      { en: "She was tired because she had worked all day.", fa: "او خسته بود چون تمام روز کار کرده بود." }
    ],
    mistakes: [
      { wrong: "After I have eaten, I went out.", right: "After I had eaten, I went out." }
    ]
  },
  {
    id: "future-forms",
    category: "tenses",
    level: "B1-B2",
    title: "ساختارهای آینده",
    enTitle: "Future Forms (will / going to)",
    summary: "تفاوت تصمیم آنی، پیش‌بینی و برنامه از پیش تعیین‌شده در آینده.",
    formula: "will + V1  |  am/is/are + going to + V1  |  will be + V-ing",
    tips: [
      "از will برای تصمیم‌های لحظه‌ای، قول دادن و پیش‌بینی بدون مدرک استفاده کنید.",
      "از going to برای برنامه‌های از پیش تصمیم‌گرفته‌شده و پیش‌بینی با مدرک استفاده کنید."
    ],
    examples: [
      { en: "The phone is ringing. I'll answer it.", fa: "تلفن زنگ می‌خورد. من جواب می‌دهم." },
      { en: "Look at those dark clouds! It's going to rain.", fa: "به آن ابرهای تیره نگاه کن! می‌خواهد باران ببارد." },
      { en: "This time tomorrow, I'll be relaxing on the beach.", fa: "فردا این موقع در ساحل در حال استراحت خواهم بود." }
    ],
    mistakes: [
      { wrong: "I will going to travel tomorrow.", right: "I am going to travel tomorrow." }
    ]
  },
  {
    id: "modals-core",
    category: "modals",
    level: "A1-A2",
    title: "افعال مدال پایه",
    enTitle: "Can, Could, Must, Have to, Should",
    summary: "بیان توانایی، اجازه، اجبار، ممنوعیت و توصیه.",
    formula: "Subject + Modal + V1 (bare infinitive, NO 'to', NO '-s')",
    tips: [
      "بعد از افعال مدال (به جز have to / ought to) همیشه فعل ساده بدون to می‌آید.",
      "تفاوت مهم: mustn't یعنی ممنوع است، اما don't have to یعنی لازم نیست / اجباری نیست."
    ],
    examples: [
      { en: "You should get more sleep.", fa: "باید بیشتر بخوابی (توصیه)." },
      { en: "You mustn't smoke in the hospital.", fa: "نباید در بیمارستان سیگار بکشید (ممنوع)." },
      { en: "You don't have to wear a tie today.", fa: "امروز لازم نیست کراوات بزنی." }
    ],
    mistakes: [
      { wrong: "He cans swim very well.", right: "He can swim very well." },
      { wrong: "You should to see a doctor.", right: "You should see a doctor." }
    ]
  },
  {
    id: "modals-deduction",
    category: "modals",
    level: "C1",
    title: "مدال‌های حدس و گمان در گذشته",
    enTitle: "Past Modals of Deduction",
    summary: "نتیجه‌گیری، حدس و پشیمانی درباره اتفاقات گذشته.",
    formula: "must / might / can't / should + have + V3",
    tips: [
      "must have + V3: حتماً اتفاق افتاده (اطمینان بالا).",
      "can't have + V3: غیرممکن است اتفاق افتاده باشد.",
      "should have + V3: باید انجام می‌دادی (ولی ندادی — سرزنش/پشیمانی)."
    ],
    examples: [
      { en: "He must have forgotten our meeting.", fa: "او حتماً جلسه ما را فراموش کرده است." },
      { en: "You shouldn't have said that to her.", fa: "نباید آن حرف را به او می‌زدی." },
      { en: "She can't have taken the keys; they are here.", fa: "ممکن نیست کلیدها را برده باشد؛ اینجایند." }
    ],
    mistakes: [
      { wrong: "He must forgot it.", right: "He must have forgotten it." }
    ]
  },
  {
    id: "conditionals-0-1",
    category: "conditionals",
    level: "A1-A2",
    title: "جملات شرطی نوع صفر و اول",
    enTitle: "Zero & First Conditionals",
    summary: "حقایق علمی/همیشگی (نوع صفر) و موقعیت‌های واقعی و محتمل در آینده (نوع اول).",
    formula: "Zero: If + Present Simple, Present Simple\nFirst: If + Present Simple, will + V1",
    tips: [
      "در جمله‌واره if هرگز از will برای آینده ساده استفاده نکنید."
    ],
    examples: [
      { en: "If you heat ice, it melts.", fa: "اگر یخ را گرم کنید، ذوب می‌شود." },
      { en: "If it rains tomorrow, we will stay at home.", fa: "اگر فردا باران ببارد، در خانه می‌مانیم." }
    ],
    mistakes: [
      { wrong: "If it will rain, I will stay home.", right: "If it rains, I will stay home." }
    ]
  },
  {
    id: "conditionals-2-3",
    category: "conditionals",
    level: "B1-B2",
    title: "جملات شرطی نوع دوم و سوم",
    enTitle: "Second & Third Conditionals",
    summary: "موقعیت‌های فرضی در حال/آینده (نوع دوم) و پشیمانی/فرضیات درباره گذشته (نوع سوم).",
    formula: "Second: If + Past Simple, would + V1\nThird: If + Past Perfect (had+V3), would have + V3",
    tips: [
      "در شرطی نوع دوم، برای همه فاعل‌ها در زبان رسمی می‌توان از were استفاده کرد (If I were you...).",
      "شرطی نوع سوم برای اتفاقاتی است که در گذشته تمام شده و دیگر قابل تغییر نیست."
    ],
    examples: [
      { en: "If I were you, I would take the job.", fa: "اگر جای تو بودم، آن شغل را قبول می‌کردم." },
      { en: "If she had studied harder, she would have passed.", fa: "اگر بیشتر درس خوانده بود، قبول می‌شد." }
    ],
    mistakes: [
      { wrong: "If I would know, I would tell you.", right: "If I knew, I would tell you." }
    ]
  },
  {
    id: "passive-voice",
    category: "voice",
    level: "B1-B2",
    title: "ساختار مجهول",
    enTitle: "Passive Voice",
    summary: "زمانی که مفعول یا خودِ عمل مهم‌تر از انجام‌دهنده (فاعل) است.",
    formula: "Subject + be (appropriate tense) + V3 (+ by agent)",
    tips: [
      "برای تبدیل معلوم به مجهول، مفعول را اول بیاورید و فعل to be را به زمان جمله اصلی ببرید.",
      "در متون علمی، خبری و رسمی بسیار کاربرد دارد."
    ],
    examples: [
      { en: "The bridge was built in 1995.", fa: "این پل در سال ۱۹۹۵ ساخته شد." },
      { en: "English is spoken all over the world.", fa: "انگلیسی در سراسر جهان صحبت می‌شود." },
      { en: "The report will be sent tomorrow.", fa: "گزارش فردا ارسال خواهد شد." }
    ],
    mistakes: [
      { wrong: "The book was write by him.", right: "The book was written by him." }
    ]
  },
  {
    id: "reported-speech",
    category: "voice",
    level: "B1-B2",
    title: "نقل قول غیرمستقیم",
    enTitle: "Reported Speech",
    summary: "بازگویی حرف دیگران با تغییر زمان فعل، ضمایر و قیدهای زمان.",
    formula: "Direct -> Backshift one tense back in the past",
    tips: [
      "Present Simple → Past Simple | Present Continuous → Past Continuous | will → would | can → could.",
      "today → that day | tomorrow → the next day | yesterday → the day before."
    ],
    examples: [
      { en: "He said that he was busy.", fa: "او گفت که سرش شلوغ است." },
      { en: "She told me she would call later.", fa: "او به من گفت بعداً زنگ خواهد زد." }
    ],
    mistakes: [
      { wrong: "She said me she was tired.", right: "She told me she was tired." }
    ]
  },
  {
    id: "relative-clauses",
    category: "clauses",
    level: "B1-B2",
    title: "جمله‌واره‌های موصولی",
    enTitle: "Relative Clauses (who, which, that, whose)",
    summary: "اضافه کردن توضیح درباره اسم با استفاده از ضمایر موصولی.",
    formula: "who (person) | which (thing) | whose (possession) | where (place)",
    tips: [
      "در جمله‌واره‌های غیرضروری (بین دو ویرگول) نمی‌توان از that استفاده کرد و فقط who/which می‌آید."
    ],
    examples: [
      { en: "The man who called you is my uncle.", fa: "مردی که به تو زنگ زد عموی من است." },
      { en: "Berlin, which is the capital of Germany, is vibrant.", fa: "برلین که پایتخت آلمان است، شهری پرجنب‌وجوش است." }
    ],
    mistakes: [
      { wrong: "The car who I bought is fast.", right: "The car which/that I bought is fast." }
    ]
  },
  {
    id: "gerund-infinitive",
    category: "clauses",
    level: "B1-B2",
    title: "اسم مصدر و مصدر با to",
    enTitle: "Gerund (-ing) vs Infinitive (to + V)",
    summary: "کدام افعال بعد از خود V-ing می‌گیرند و کدام to + V1.",
    formula: "enjoy/finish/avoid + V-ing  |  want/decide/promise + to V1",
    tips: [
      "بعد از حروف اضافه (in, on, at, about, without, for) همیشه V-ing می‌آید.",
      "برخی افعال مثل stop, remember, forget با هر دو حالت معنی متفاوتی دارند."
    ],
    examples: [
      { en: "I enjoy listening to podcasts.", fa: "از گوش دادن به پادکست لذت می‌برم." },
      { en: "She decided to move abroad.", fa: "او تصمیم گرفت به خارج مهاجرت کند." }
    ],
    mistakes: [
      { wrong: "I am interested in learn English.", right: "I am interested in learning English." }
    ]
  },
  {
    id: "inversion-c1",
    category: "clauses",
    level: "C1",
    title: "وارونگی در زبان رسمی",
    enTitle: "Negative Inversion (C1)",
    summary: "ساختار پیشرفته برای تأکید بیشتر با آوردن قید منفی در ابتدای جمله.",
    formula: "Negative Adverb + Auxiliary + Subject + Main Verb",
    tips: [
      "قیدهای رایج: Never, Rarely, Seldom, Not only, Little, Hardly, Under no circumstances.",
      "بعد از این قیدها ساختار جمله مثل جمله سوالی وارونه می‌شود."
    ],
    examples: [
      { en: "Never have I seen such a beautiful sunset.", fa: "هرگز چنین غروب زیبایی ندیده بودم." },
      { en: "Not only did he pass, but he also got the top score.", fa: "او نه تنها قبول شد، بلکه بالاترین نمره را هم گرفت." }
    ],
    mistakes: [
      { wrong: "Never I have seen this.", right: "Never have I seen this." }
    ]
  },
  {
    id: "articles-prepositions",
    category: "foundations",
    level: "A1-A2",
    title: "حروف تعریف و حروف اضافه",
    enTitle: "Articles (a/an/the) & Prepositions (in/on/at)",
    summary: "کاربرد دقیق a/an/the و زمان/مکان‌نماهای in, on, at.",
    formula: "Time: at (clock) | on (days/dates) | in (months/years/seasons)",
    tips: [
      "برای اولین بار اشاره به اسم مفرد قابل‌شمارش از a/an و برای اسم شناخته‌شده از the استفاده کنید.",
      "مکان: at برای نقطه دقیق، on برای سطح، in برای فضای بسته/شهر/کشور."
    ],
    examples: [
      { en: "The meeting is at 9 AM on Monday in May.", fa: "جلسه ساعت ۹ صبح دوشنبه در ماه می است." },
      { en: "I saw a dog. The dog was very friendly.", fa: "یک سگ دیدم. سگ خیلی مهربان بود." }
    ],
    mistakes: [
      { wrong: "I live on Germany.", right: "I live in Germany." },
      { wrong: "See you in Monday.", right: "See you on Monday." }
    ]
  },
  {
    id: "comparatives",
    category: "foundations",
    level: "A1-A2",
    title: "صفات تفضیلی و عالی",
    enTitle: "Comparatives & Superlatives",
    summary: "مقایسه دو یا چند چیز در زبان انگلیسی.",
    formula: "Short adj: -er / the -est  |  Long adj: more / the most + adj",
    tips: [
      "صفات بی‌قاعده مهم: good → better → the best | bad → worse → the worst | far → farther/further."
    ],
    examples: [
      { en: "This app is more useful than the old one.", fa: "این اپلیکیشن از قبلی کاربردی‌تر است." },
      { en: "Mount Everest is the highest mountain in the world.", fa: "کوه اورست بلندترین کوه جهان است." }
    ],
    mistakes: [
      { wrong: "He is more taller than me.", right: "He is taller than me." }
    ]
  }
];

const QUIZ_QUESTIONS = [
  { category: "tenses", level: "A1-A2", q: "She ____ to the gym three times a week.", options: ["go", "goes", "is going", "went"], answer: 1, exp: "برای عادت‌های همیشگی (Present Simple) با فاعل she فعل s/es می‌گیرد." },
  { category: "tenses", level: "A1-A2", q: "Listen! Someone ____ at the door.", options: ["knocks", "knocked", "is knocking", "knock"], answer: 2, exp: "کلمه Listen! نشانه اتفاقی است که همین الان در جریان است (Present Continuous)." },
  { category: "tenses", level: "A1-A2", q: "Did you ____ the movie last night?", options: ["watched", "watch", "watching", "watches"], answer: 1, exp: "در سوال با Did، فعل اصلی به صورت ساده (V1) می‌آید." },
  { category: "tenses", level: "A1-A2", q: "While I ____ dinner, my friend arrived.", options: ["cooked", "was cooking", "am cooking", "cook"], answer: 1, exp: "بعد از while معمولاً گذشته استمراری می‌آید." },
  { category: "tenses", level: "B1-B2", q: "I ____ in Berlin since 2021.", options: ["live", "lived", "have lived", "am living"], answer: 2, exp: "با since برای بیان عملی که از گذشته تا الان ادامه دارد از Present Perfect استفاده می‌کنیم." },
  { category: "tenses", level: "B1-B2", q: "When we reached the station, the train ____.", options: ["already left", "has already left", "had already left", "leaves"], answer: 2, exp: "اتفاق اول در گذشته (حرکت قطار) با Past Perfect می‌آید." },
  { category: "tenses", level: "B1-B2", q: "Look at those black clouds! It ____ rain.", options: ["will", "is going to", "shall", "would"], answer: 1, exp: "برای پیش‌بینی بر اساس شواهد و مدرک موجود از going to استفاده می‌کنیم." },
  { category: "modals", level: "A1-A2", q: "You ____ park here; it is forbidden.", options: ["don't have to", "mustn't", "should", "needn't"], answer: 1, exp: "برای ممنوعیت قطعی از mustn't استفاده می‌کنیم." },
  { category: "modals", level: "C1", q: "The lights are off. Everyone ____ home already.", options: ["must go", "must have gone", "should go", "can't go"], answer: 1, exp: "برای حدس قوی درباره گذشته از must have + V3 استفاده می‌کنیم." },
  { category: "modals", level: "C1", q: "You ____ told him the secret; now everyone knows!", options: ["mustn't have", "shouldn't have", "can't have", "wouldn't have"], answer: 1, exp: "برای سرزنش یا پشیمانی درباره گذشته از shouldn't have + V3 استفاده می‌شود." },
  { category: "conditionals", level: "A1-A2", q: "If it ____ tomorrow, we will cancel the picnic.", options: ["will rain", "rains", "rained", "rain"], answer: 1, exp: "در جمله‌واره شرطی نوع اول (بخش if) از حال ساده استفاده می‌کنیم." },
  { category: "conditionals", level: "B1-B2", q: "If I ____ you, I would accept the offer.", options: ["am", "was", "were", "will be"], answer: 2, exp: "در شرطی نوع دوم برای فرض غیرواقعی در زمان حال از were استفاده می‌شود." },
  { category: "conditionals", level: "B1-B2", q: "If they had left earlier, they ____ the flight.", options: ["would catch", "would have caught", "caught", "will catch"], answer: 1, exp: "ساختار شرطی نوع سوم: had + V3 و would have + V3." },
  { category: "voice", level: "B1-B2", q: "This house ____ in 1920.", options: ["built", "was built", "is built", "has built"], answer: 1, exp: "جمله مجهول در زمان گذشته ساده: was/were + V3." },
  { category: "voice", level: "B1-B2", q: "She told me that she ____ the email the next day.", options: ["will send", "would send", "sends", "sent"], answer: 1, exp: "در نقل قول غیرمستقیم will به would تبدیل می‌شود." },
  { category: "clauses", level: "B1-B2", q: "The woman ____ lives next door is a doctor.", options: ["which", "who", "whose", "where"], answer: 1, exp: "برای انسان از ضمیر موصولی who استفاده می‌شود." },
  { category: "clauses", level: "B1-B2", q: "I look forward to ____ from you soon.", options: ["hear", "hearing", "heard", "hears"], answer: 1, exp: "در عبارت look forward to، حرف to حرف اضافه است و بعدش V-ing می‌آید." },
  { category: "clauses", level: "C1", q: "Never ____ such an inspiring speech.", options: ["I have heard", "have I heard", "I heard", "did I heard"], answer: 1, exp: "در ساختار وارونگی (Inversion) با قید منفی، فعل کمکی قبل از فاعل می‌آید." },
  { category: "foundations", level: "A1-A2", q: "My birthday is ____ July.", options: ["at", "on", "in", "by"], answer: 2, exp: "برای ماه‌ها، سال‌ها و فصل‌ها از in استفاده می‌کنیم." },
  { category: "foundations", level: "A1-A2", q: "This test is much ____ than the previous one.", options: ["easy", "easier", "more easy", "easiest"], answer: 1, exp: "صفت تفضیلی برای صفت کوتاه easy می‌شود easier." }
];
