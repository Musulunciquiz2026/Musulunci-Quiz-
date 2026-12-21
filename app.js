const translations = {
  ha: {
    eyebrow:"ILIMI TA HANYAR TAMBAYA", welcome:"Barka da zuwa Musulunci Quiz",
    intro:"Gwada iliminka, ka koyi sabbin abubuwa, ka kuma inganta fahimtarka ta hanyar tambayoyi.",
    start:"Fara wasa", choose:"KA ZABI RUKUNI", categories:"Rukunin ilimi", count:"100 tambayoyi",
    noteTitle:"Lura", note:"Wannan sigar farko ce mai tambayoyin misali domin gwaji. A tabbatar da ingancin dukkan tambayoyi da amsoshi daga malamai kafin amfani da ita wajen koyarwa a hukumance.",
    back:"Komawa", question:"TAMBAYA", next:"Tambaya ta gaba", done:"AN KAMMALA",
    result:"Madalla!", points:"Maki", retry:"Sake gwadawa", home:"Komawa gida",
    correct:"Daidai ne! Allah ya ƙara mana ilimi.", wrong:"Ba haka ba. Ga amsar da ta dace:",
    final:"Ka samu {score} cikin {total}.", great:"Kyakkyawan ƙoƙari! Ka ci gaba da neman ilimi.",
    categoriesList:[
      ["Qur'ani da Tafsiri","📖","Tambayoyi kan Alƙur'ani"],
      ["Hadisi da Sunnah","📜","Tambayoyi kan Hadisi"],
      ["Fiqhu","🕌","Hukunce-hukuncen ibada"],
      ["Tauhidi","☝️","Imani da kadaita Allah"],
      ["Tarihin Annabawa","🌙","Labarai daga rayuwar Annabawa"]
    ],
    labels:["Tambaya","Maki"]
  },
  ar: {
    eyebrow:"تَعَلُّمٌ مِنْ خِلَالِ الْأَسْئِلَة", welcome:"مرحبًا بك في مسابقة المعرفة الإسلامية",
    intro:"اختبر معلوماتك وتعلّم أشياء جديدة وطوّر فهمك من خلال الأسئلة.",
    start:"ابدأ", choose:"اختر القسم", categories:"أقسام المعرفة", count:"١٠٠ سؤال",
    noteTitle:"تنبيه", note:"هذه نسخة أولية بأسئلة نموذجية للاختبار. ينبغي مراجعة جميع الأسئلة والإجابات من أهل العلم قبل استخدامها في التعليم الرسمي.",
    back:"رجوع", question:"السؤال", next:"السؤال التالي", done:"اكتملت المسابقة",
    result:"أحسنت!", points:"النقاط", retry:"أعد المحاولة", home:"العودة للرئيسية",
    correct:"إجابة صحيحة! زادنا الله علمًا.", wrong:"ليست هذه الإجابة. الإجابة الصحيحة:",
    final:"حصلت على {score} من {total}.", great:"أحسنت المحاولة! واصل طلب العلم.",
    categoriesList:[
      ["القرآن والتفسير","📖","أسئلة عن القرآن الكريم"],
      ["الحديث والسنة","📜","أسئلة عن الحديث"],
      ["الفقه","🕌","أحكام العبادات"],
      ["التوحيد","☝️","الإيمان وإفراد الله بالعبادة"],
      ["قصص الأنبياء","🌙","من سير الأنبياء"]
    ],
    labels:["السؤال","النقاط"]
  },
  en: {
    eyebrow:"LEARN THROUGH QUESTIONS", welcome:"Welcome to Musulunci Quiz",
    intro:"Test your knowledge, discover new things, and strengthen your understanding through quizzes.",
    start:"Start quiz", choose:"CHOOSE A CATEGORY", categories:"Knowledge categories", count:"100 questions",
    noteTitle:"Please note", note:"This first version contains sample questions for testing. Have qualified scholars verify all questions and answers before using it for formal teaching.",
    back:"Back", question:"QUESTION", next:"Next question", done:"QUIZ COMPLETE",
    result:"Well done!", points:"Points", retry:"Try again", home:"Back to home",
    correct:"Correct! May Allah increase us in knowledge.", wrong:"Not quite. The correct answer is:",
    final:"You scored {score} out of {total}.", great:"Good effort! Keep learning.",
    categoriesList:[
      ["Qur’an & Tafsir","📖","Questions about the Qur’an"],
      ["Hadith & Sunnah","📜","Questions about Hadith"],
      ["Fiqh","🕌","Rulings of worship"],
      ["Tawhid","☝️","Faith and worshipping Allah alone"],
      ["Prophets’ Stories","🌙","Stories from the Prophets"]
    ],
    labels:["Question","Points"]
  }
};

const questions = [
  {cat:0, q:{ha:"Wace sura ce aka fara saukar da ayoyinta ga Annabi Muhammad ﷺ?",ar:"ما السورة التي نزلت أول آياتها على النبي محمد ﷺ؟",en:"Which surah contains the first verses revealed to Prophet Muhammad ﷺ?"},
   a:[
    {ha:"Suratul Fatiha",ar:"سورة الفاتحة",en:"Surah Al-Fatiha"},
    {ha:"Suratul Alaq",ar:"سورة العلق",en:"Surah Al-‘Alaq"},
    {ha:"Suratul Ikhlas",ar:"سورة الإخلاص",en:"Surah Al-Ikhlas"},
    {ha:"Suratul Nas",ar:"سورة الناس",en:"Surah An-Nas"}], correct:1, why:{ha:"Ayoyin farko da aka saukar suna farkon Suratul Alaq.",ar:"أول الآيات التي نزلت هي من بداية سورة العلق.",en:"The first revealed verses are from the beginning of Surah Al-‘Alaq."}},
  {cat:0, q:{ha:"Surori nawa ne a cikin Alƙur'ani?",ar:"كم عدد سور القرآن الكريم؟",en:"How many surahs are in the Qur’an?"},
   a:[
    {ha:"100",ar:"١٠٠",en:"100"},{ha:"112",ar:"١١٢",en:"112"},
    {ha:"114",ar:"١١٤",en:"114"},{ha:"120",ar:"١٢٠",en:"120"}], correct:2, why:{ha:"Alƙur'ani yana da surori 114.",ar:"عدد سور القرآن الكريم ١١٤ سورة.",en:"The Qur’an contains 114 surahs."}},
  {cat:1, q:{ha:"Wane littafi ne ya ƙunshi Sahih al-Bukhari?",ar:"ما الذي يضمّه كتاب صحيح البخاري؟",en:"What is Sahih al-Bukhari a collection of?"},
   a:[
    {ha:"Tarihin sarakuna",ar:"تاريخ الملوك",en:"History of kings"},
    {ha:"Hadisai",ar:"الأحاديث النبوية",en:"Prophetic hadith"},
    {ha:"Waƙoƙi",ar:"الأشعار",en:"Poetry"},
    {ha:"Lissafi",ar:"الحساب",en:"Mathematics"}], correct:1, why:{ha:"Sahih al-Bukhari sanannen littafi ne na hadisai.",ar:"صحيح البخاري كتاب مشهور في الحديث النبوي.",en:"Sahih al-Bukhari is a well-known collection of hadith."}},
  {cat:1, q:{ha:"Wane ne ya rawaito hadisin 'Ayyuka suna bisa niyya'?",ar:"من راوي حديث «إنما الأعمال بالنيات»؟",en:"Who narrated the hadith “Actions are by intentions”?"},
   a:[
    {ha:"Umar bn Khattab (RA)",ar:"عمر بن الخطاب رضي الله عنه",en:"Umar ibn al-Khattab (RA)"},
    {ha:"Abu Hurairah (RA)",ar:"أبو هريرة رضي الله عنه",en:"Abu Hurairah (RA)"},
    {ha:"Bilal (RA)",ar:"بلال رضي الله عنه",en:"Bilal (RA)"},
    {ha:"Anas bn Malik (RA)",ar:"أنس بن مالك رضي الله عنه",en:"Anas ibn Malik (RA)"}], correct:0, why:{ha:"Umar bn Khattab (RA) ne ya rawaito hadisin a farkon Sahih al-Bukhari.",ar:"رواه عمر بن الخطاب رضي الله عنه، وهو في أول صحيح البخاري.",en:"Umar ibn al-Khattab (RA) narrated it; it appears at the beginning of Sahih al-Bukhari."}},
  {cat:2, q:{ha:"Wane aiki ne ake yi kafin sallah idan mutum ba shi da alwala?",ar:"ماذا يفعل المسلم قبل الصلاة إذا لم يكن على وضوء؟",en:"What should a Muslim do before prayer if they are not in a state of wudu?"},
   a:[
    {ha:"Ya yi alwala",ar:"يتوضأ",en:"Perform wudu"},
    {ha:"Ya yi barci",ar:"ينام",en:"Sleep"},
    {ha:"Ya ci abinci",ar:"يأكل",en:"Eat"},
    {ha:"Ya yi tafiya",ar:"يسافر",en:"Travel"}], correct:0, why:{ha:"Alwala sharadi ce ga sallah a yanayin da ake buƙatarta.",ar:"الوضوء شرط للصلاة في الحالة التي يجب فيها.",en:"Wudu is a requirement for prayer when it is needed."}},
  {cat:2, q:{ha:"Sallah ta farilla nawa ake yi a kowace rana da dare?",ar:"كم صلاة مفروضة في اليوم والليلة؟",en:"How many obligatory prayers are there each day and night?"},
   a:[
    {ha:"Uku",ar:"ثلاث",en:"Three"},{ha:"Huɗu",ar:"أربع",en:"Four"},
    {ha:"Biyar",ar:"خمس",en:"Five"},{ha:"Shida",ar:"ست",en:"Six"}], correct:2, why:{ha:"Sallolin farilla su ne guda biyar a rana da dare.",ar:"الصلوات المفروضة خمس في اليوم والليلة.",en:"There are five obligatory prayers each day and night."}},
  {cat:3, q:{ha:"Menene ma'anar Tauhidi a taƙaice?",ar:"ما معنى التوحيد باختصار؟",en:"What does Tawhid mean in brief?"},
   a:[
    {ha:"Kadaita Allah",ar:"إفراد الله",en:"Affirming the oneness of Allah"},
    {ha:"Yawaita dukiya",ar:"كثرة المال",en:"Having much wealth"},
    {ha:"Sanin tarihi",ar:"معرفة التاريخ",en:"Knowing history"},
    {ha:"Koyon harshe",ar:"تعلم اللغة",en:"Learning a language"}], correct:0, why:{ha:"Tauhidi yana nufin kadaita Allah a abin da ya kebanta da Shi.",ar:"التوحيد هو إفراد الله بما يختص به.",en:"Tawhid means affirming Allah’s oneness in what is unique to Him."}},
  {cat:3, q:{ha:"Wane ne mahaliccin sammai da ƙasa?",ar:"من خالق السماوات والأرض؟",en:"Who is the Creator of the heavens and the earth?"},
   a:[
    {ha:"Mutane",ar:"الناس",en:"People"},
    {ha:"Mala'iku",ar:"الملائكة",en:"Angels"},
    {ha:"Allah",ar:"الله",en:"Allah"},
    {ha:"Taurari",ar:"النجوم",en:"Stars"}], correct:2, why:{ha:"Allah ne mahaliccin sammai da ƙasa da dukkan halittu.",ar:"الله هو خالق السماوات والأرض وجميع المخلوقات.",en:"Allah is the Creator of the heavens, the earth, and all creation."}},
  {cat:4, q:{ha:"Wane Annabi ne aka gina jirgin ruwa a zamaninsa?",ar:"في زمن أي نبي صُنعت السفينة؟",en:"During which Prophet’s time was the Ark built?"},
   a:[
    {ha:"Annabi Musa (AS)",ar:"النبي موسى عليه السلام",en:"Prophet Musa (AS)"},
    {ha:"Annabi Nuhu (AS)",ar:"النبي نوح عليه السلام",en:"Prophet Nuh (AS)"},
    {ha:"Annabi Yusuf (AS)",ar:"النبي يوسف عليه السلام",en:"Prophet Yusuf (AS)"},
    {ha:"Annabi Isa (AS)",ar:"النبي عيسى عليه السلام",en:"Prophet Isa (AS)"}], correct:1, why:{ha:"Annabi Nuhu (AS) ya gina jirgi da umarnin Allah.",ar:"صنع النبي نوح عليه السلام السفينة بأمر الله.",en:"Prophet Nuh (AS) built the Ark by Allah’s command."}},
  {cat:4, q:{ha:"Wane Annabi ne aka fi sani da Khalilullah?",ar:"من النبي المعروف بلقب خليل الله؟",en:"Which Prophet is known by the title Khalilullah?"},
   a:[
    {ha:"Annabi Ibrahim (AS)",ar:"النبي إبراهيم عليه السلام",en:"Prophet Ibrahim (AS)"},
    {ha:"Annabi Yunus (AS)",ar:"النبي يونس عليه السلام",en:"Prophet Yunus (AS)"},
    {ha:"Annabi Harun (AS)",ar:"النبي هارون عليه السلام",en:"Prophet Harun (AS)"},
    {ha:"Annabi Dawud (AS)",ar:"النبي داود عليه السلام",en:"Prophet Dawud (AS)"}], correct:0, why:{ha:"Annabi Ibrahim (AS) an san shi da Khalilullah.",ar:"النبي إبراهيم عليه السلام هو المعروف بخليل الله.",en:"Prophet Ibrahim (AS) is known as the close friend of Allah."}},
  {cat:4, q:{ha:"Wane Annabi ne ya yi wa mutanensa wa'azi na tsawon shekaru 950?", ar:"من النبي الذي لبث في قومه ألف سنة إلا خمسين عامًا؟", en:"Which Prophet remained among his people for 950 years?"}, a:[
    {ha:"Annabi Nuhu (AS)", ar:"النبي نوح عليه السلام", en:"Prophet Nuh (AS)"},
    {ha:"Annabi Hud (AS)", ar:"النبي هود عليه السلام", en:"Prophet Hud (AS)"},
    {ha:"Annabi Salih (AS)", ar:"النبي صالح عليه السلام", en:"Prophet Salih (AS)"},
    {ha:"Annabi Lut (AS)", ar:"النبي لوط عليه السلام", en:"Prophet Lut (AS)"}
  ], correct:0, why:{ha:"Alƙur'ani ya bayyana cewa Nuhu (AS) ya zauna cikin mutanensa shekaru 950.", ar:"ذكر القرآن أن نوحًا عليه السلام لبث في قومه ألف سنة إلا خمسين عامًا.", en:"The Qur’an states that Nuh (AS) remained among his people for 950 years."}},
  {cat:4, q:{ha:"Wane Annabi ne Allah ya sa wuta ta zama sanyi da aminci a gare shi?", ar:"من النبي الذي جعل الله النار عليه بردًا وسلامًا؟", en:"For which Prophet did Allah make the fire cool and safe?"}, a:[
    {ha:"Musa (AS)", ar:"موسى عليه السلام", en:"Musa (AS)"},
    {ha:"Ibrahim (AS)", ar:"إبراهيم عليه السلام", en:"Ibrahim (AS)"},
    {ha:"Ismail (AS)", ar:"إسماعيل عليه السلام", en:"Ismail (AS)"},
    {ha:"Yusuf (AS)", ar:"يوسف عليه السلام", en:"Yusuf (AS)"}
  ], correct:1, why:{ha:"Allah ya umarci wutar da ta zama sanyi da aminci ga Ibrahim (AS).", ar:"أمر الله النار أن تكون بردًا وسلامًا على إبراهيم عليه السلام.", en:"Allah commanded the fire to be cool and safe for Ibrahim (AS)."}},
  {cat:4, q:{ha:"Wane Annabi ne aka sani da iya fassara mafarkai?", ar:"أي نبي اشتهر بتأويل الرؤى؟", en:"Which Prophet was known for interpreting dreams?"}, a:[
    {ha:"Yusuf (AS)", ar:"يوسف عليه السلام", en:"Yusuf (AS)"},
    {ha:"Harun (AS)", ar:"هارون عليه السلام", en:"Harun (AS)"},
    {ha:"Ilyas (AS)", ar:"إلياس عليه السلام", en:"Ilyas (AS)"},
    {ha:"Zakariyya (AS)", ar:"زكريا عليه السلام", en:"Zakariyya (AS)"}
  ], correct:0, why:{ha:"Allah ya ba Yusuf (AS) ilimin fassara mafarkai.", ar:"آتَى الله يوسف عليه السلام علم تأويل الرؤى.", en:"Allah granted Yusuf (AS) knowledge of interpreting dreams."}},
  {cat:4, q:{ha:"Wane Annabi aka aika zuwa ga Fir'auna?", ar:"أي نبي أُرسل إلى فرعون؟", en:"Which Prophet was sent to Pharaoh?"}, a:[
    {ha:"Isa (AS)", ar:"عيسى عليه السلام", en:"Isa (AS)"},
    {ha:"Musa (AS)", ar:"موسى عليه السلام", en:"Musa (AS)"},
    {ha:"Yunus (AS)", ar:"يونس عليه السلام", en:"Yunus (AS)"},
    {ha:"Shu'ayb (AS)", ar:"شعيب عليه السلام", en:"Shu’ayb (AS)"}
  ], correct:1, why:{ha:"Musa (AS) da Harun (AS) an aika su zuwa ga Fir'auna.", ar:"أرسل الله موسى وهارون عليهما السلام إلى فرعون.", en:"Musa (AS) and Harun (AS) were sent to Pharaoh."}},
  {cat:4, q:{ha:"Wane Annabi ne kifin ya haɗiye shi?", ar:"أي نبي ابتلعه الحوت؟", en:"Which Prophet was swallowed by the great fish?"}, a:[
    {ha:"Ayyub (AS)", ar:"أيوب عليه السلام", en:"Ayyub (AS)"},
    {ha:"Yunus (AS)", ar:"يونس عليه السلام", en:"Yunus (AS)"},
    {ha:"Dawud (AS)", ar:"داود عليه السلام", en:"Dawud (AS)"},
    {ha:"Idris (AS)", ar:"إدريس عليه السلام", en:"Idris (AS)"}
  ], correct:1, why:{ha:"Yunus (AS) ya kira Allah a cikin duhu, Allah kuma ya kubutar da shi.", ar:"دعا يونس عليه السلام ربَّه في الظلمات فنجّاه الله.", en:"Yunus (AS) called upon Allah in the darkness, and Allah rescued him."}},
  {cat:4, q:{ha:"Wane Annabi ne ya yi magana tun yana jariri?", ar:"أي نبي تكلم في المهد؟", en:"Which Prophet spoke while still an infant?"}, a:[
    {ha:"Yahya (AS)", ar:"يحيى عليه السلام", en:"Yahya (AS)"},
    {ha:"Isa (AS)", ar:"عيسى عليه السلام", en:"Isa (AS)"},
    {ha:"Ismail (AS)", ar:"إسماعيل عليه السلام", en:"Ismail (AS)"},
    {ha:"Sulayman (AS)", ar:"سليمان عليه السلام", en:"Sulayman (AS)"}
  ], correct:1, why:{ha:"Isa (AS) ya yi magana tun yana jariri kamar yadda Suratu Maryam ta bayyana.", ar:"تكلم عيسى عليه السلام في المهد كما ورد في سورة مريم.", en:"Isa (AS) spoke in the cradle, as described in Surah Maryam."}},
  {cat:4, q:{ha:"Wane littafi aka ba Annabi Dawud (AS)?", ar:"أي كتاب أُنزل على النبي داود عليه السلام؟", en:"Which scripture was given to Prophet Dawud (AS)?"}, a:[
    {ha:"Attaura", ar:"التوراة", en:"The Torah"},
    {ha:"Injila", ar:"الإنجيل", en:"The Gospel"},
    {ha:"Zabura", ar:"الزبور", en:"The Zabur"},
    {ha:"Alƙur'ani", ar:"القرآن", en:"The Qur’an"}
  ], correct:2, why:{ha:"Allah ya ba Dawud (AS) littafin Zabura.", ar:"أنزل الله على داود عليه السلام الزبور.", en:"Allah gave Dawud (AS) the Zabur."}},
  {cat:4, q:{ha:"Wane Annabi ne aka ba ikon fahimtar maganar tsuntsaye?", ar:"أي نبي علّمه الله فهم منطق الطير؟", en:"Which Prophet was taught to understand the speech of birds?"}, a:[
    {ha:"Sulayman (AS)", ar:"سليمان عليه السلام", en:"Sulayman (AS)"},
    {ha:"Musa (AS)", ar:"موسى عليه السلام", en:"Musa (AS)"},
    {ha:"Nuh (AS)", ar:"نوح عليه السلام", en:"Nuh (AS)"},
    {ha:"Hud (AS)", ar:"هود عليه السلام", en:"Hud (AS)"}
  ], correct:0, why:{ha:"Allah ya koyar da Sulayman (AS) fahimtar maganar tsuntsaye.", ar:"علّم الله سليمان عليه السلام منطق الطير.", en:"Allah taught Sulayman (AS) the speech of birds."}},
  {cat:4, q:{ha:"Wane ne mahaifin Annabi Yusuf (AS)?", ar:"من والد النبي يوسف عليه السلام؟", en:"Who was the father of Prophet Yusuf (AS)?"}, a:[
    {ha:"Ibrahim (AS)", ar:"إبراهيم عليه السلام", en:"Ibrahim (AS)"},
    {ha:"Ishaq (AS)", ar:"إسحاق عليه السلام", en:"Ishaq (AS)"},
    {ha:"Yaqub (AS)", ar:"يعقوب عليه السلام", en:"Yaqub (AS)"},
    {ha:"Ismail (AS)", ar:"إسماعيل عليه السلام", en:"Ismail (AS)"}
  ], correct:2, why:{ha:"Yaqub (AS) shi ne mahaifin Yusuf (AS).", ar:"يعقوب عليه السلام هو والد يوسف عليه السلام.", en:"Yaqub (AS) was the father of Yusuf (AS)."}},
  {cat:4, q:{ha:"Wane Annabi aka aika zuwa ga mutanen Thamud?", ar:"أي نبي أُرسل إلى قوم ثمود؟", en:"Which Prophet was sent to the people of Thamud?"}, a:[
    {ha:"Salih (AS)", ar:"صالح عليه السلام", en:"Salih (AS)"},
    {ha:"Hud (AS)", ar:"هود عليه السلام", en:"Hud (AS)"},
    {ha:"Shu'ayb (AS)", ar:"شعيب عليه السلام", en:"Shu’ayb (AS)"},
    {ha:"Lut (AS)", ar:"لوط عليه السلام", en:"Lut (AS)"}
  ], correct:0, why:{ha:"Allah ya aika Salih (AS) zuwa ga mutanen Thamud.", ar:"أرسل الله صالحًا عليه السلام إلى قوم ثمود.", en:"Allah sent Salih (AS) to the people of Thamud."}},
  {cat:4, q:{ha:"Wane Annabi aka san shi da haƙuri a lokacin jarrabawa?", ar:"أي نبي عُرف بصبره عند الابتلاء؟", en:"Which Prophet is especially known for patience during trials?"}, a:[
    {ha:"Ayyub (AS)", ar:"أيوب عليه السلام", en:"Ayyub (AS)"},
    {ha:"Harun (AS)", ar:"هارون عليه السلام", en:"Harun (AS)"},
    {ha:"Yunus (AS)", ar:"يونس عليه السلام", en:"Yunus (AS)"},
    {ha:"Lut (AS)", ar:"لوط عليه السلام", en:"Lut (AS)"}
  ], correct:0, why:{ha:"Ayyub (AS) ya yi haƙuri a jarrabawar da ta same shi.", ar:"صبر أيوب عليه السلام على ما ابتُلي به.", en:"Ayyub (AS) remained patient through the trials he faced."}},
  {cat:4, q:{ha:"Waɗanne Annabawa ne suka ɗaga harsashin Ka'aba?", ar:"من النبيان اللذان رفعا قواعد الكعبة؟", en:"Which two Prophets raised the foundations of the Kaaba?"}, a:[
    {ha:"Musa da Harun", ar:"موسى وهارون", en:"Musa and Harun"},
    {ha:"Ibrahim da Ismail", ar:"إبراهيم وإسماعيل", en:"Ibrahim and Ismail"},
    {ha:"Yaqub da Yusuf", ar:"يعقوب ويوسف", en:"Yaqub and Yusuf"},
    {ha:"Dawud da Sulayman", ar:"داود وسليمان", en:"Dawud and Sulayman"}
  ], correct:1, why:{ha:"Ibrahim da Ismail (AS) ne suka ɗaga harsashin Ka'aba.", ar:"إبراهيم وإسماعيل عليهما السلام رفعا قواعد الكعبة.", en:"Ibrahim and Ismail (AS) raised the foundations of the Kaaba."}},
  {cat:4, q:{ha:"Wane ne mahaifin Annabi Sulayman (AS)?", ar:"من والد النبي سليمان عليه السلام؟", en:"Who was the father of Prophet Sulayman (AS)?"}, a:[
    {ha:"Dawud (AS)", ar:"داود عليه السلام", en:"Dawud (AS)"},
    {ha:"Ibrahim (AS)", ar:"إبراهيم عليه السلام", en:"Ibrahim (AS)"},
    {ha:"Zakariyya (AS)", ar:"زكريا عليه السلام", en:"Zakariyya (AS)"},
    {ha:"Imran", ar:"عمران", en:"Imran"}
  ], correct:0, why:{ha:"Sulayman (AS) ɗan Dawud (AS) ne.", ar:"سليمان عليه السلام ابن داود عليه السلام.", en:"Sulayman (AS) was the son of Dawud (AS)."}},
  {cat:4, q:{ha:"Wane Annabi aka fi sani da Kalimullah?", ar:"أي نبي يُلقب بكليم الله؟", en:"Which Prophet is known as Kalimullah?"}, a:[
    {ha:"Musa (AS)", ar:"موسى عليه السلام", en:"Musa (AS)"},
    {ha:"Isa (AS)", ar:"عيسى عليه السلام", en:"Isa (AS)"},
    {ha:"Muhammad ﷺ", ar:"محمد ﷺ", en:"Muhammad ﷺ"},
    {ha:"Ibrahim (AS)", ar:"إبراهيم عليه السلام", en:"Ibrahim (AS)"}
  ], correct:0, why:{ha:"Musa (AS) ya yi magana da Allah kamar yadda nassosi suka tabbatar.", ar:"كلّم الله موسى عليه السلام كما دلت النصوص.", en:"Allah spoke to Musa (AS), as established in the texts."}},
  {cat:4, q:{ha:"Wane Annabi ne na ƙarshe?", ar:"من هو خاتم الأنبياء؟", en:"Who is the final Prophet?"}, a:[
    {ha:"Isa (AS)", ar:"عيسى عليه السلام", en:"Isa (AS)"},
    {ha:"Musa (AS)", ar:"موسى عليه السلام", en:"Musa (AS)"},
    {ha:"Muhammad ﷺ", ar:"محمد ﷺ", en:"Muhammad ﷺ"},
    {ha:"Ibrahim (AS)", ar:"إبراهيم عليه السلام", en:"Ibrahim (AS)"}
  ], correct:2, why:{ha:"Annabi Muhammad ﷺ shi ne hatimin Annabawa.", ar:"النبي محمد ﷺ خاتم النبيين.", en:"Prophet Muhammad ﷺ is the Seal of the Prophets."}},
  {cat:4, q:{ha:"Wane Annabi aka kira Khalilullah?", ar:"أي نبي وصفه الله بأنه خليل؟", en:"Which Prophet is known as the close friend of Allah?"}, a:[
    {ha:"Ibrahim (AS)", ar:"إبراهيم عليه السلام", en:"Ibrahim (AS)"},
    {ha:"Nuh (AS)", ar:"نوح عليه السلام", en:"Nuh (AS)"},
    {ha:"Yunus (AS)", ar:"يونس عليه السلام", en:"Yunus (AS)"},
    {ha:"Ayyub (AS)", ar:"أيوب عليه السلام", en:"Ayyub (AS)"}
  ], correct:0, why:{ha:"Alƙur'ani ya ambaci Ibrahim (AS) a matsayin khalil.", ar:"ذكر القرآن اتخاذ الله إبراهيم عليه السلام خليلاً.", en:"The Qur’an describes Ibrahim (AS) as a close friend of Allah."}},
  {cat:4, q:{ha:"Wace ce mahaifiyar Annabi Isa (AS)?", ar:"من والدة النبي عيسى عليه السلام؟", en:"Who was the mother of Prophet Isa (AS)?"}, a:[
    {ha:"Asiya", ar:"آسية", en:"Asiya"},
    {ha:"Maryam", ar:"مريم", en:"Maryam"},
    {ha:"Hajar", ar:"هاجر", en:"Hajar"},
    {ha:"Hawwa", ar:"حواء", en:"Hawwa"}
  ], correct:1, why:{ha:"Maryam ita ce mahaifiyar Annabi Isa (AS).", ar:"مريم هي والدة النبي عيسى عليه السلام.", en:"Maryam was the mother of Prophet Isa (AS)."}},
  {cat:4, q:{ha:"Wane Annabi aka aika zuwa ga mutanen Madyan?", ar:"أي نبي أُرسل إلى أهل مدين؟", en:"Which Prophet was sent to the people of Madyan?"}, a:[
    {ha:"Shu'ayb (AS)", ar:"شعيب عليه السلام", en:"Shu’ayb (AS)"},
    {ha:"Salih (AS)", ar:"صالح عليه السلام", en:"Salih (AS)"},
    {ha:"Hud (AS)", ar:"هود عليه السلام", en:"Hud (AS)"},
    {ha:"Idris (AS)", ar:"إدريس عليه السلام", en:"Idris (AS)"}
  ], correct:0, why:{ha:"Shu'ayb (AS) an aika shi zuwa ga mutanen Madyan.", ar:"أرسل شعيب عليه السلام إلى أهل مدين.", en:"Shu’ayb (AS) was sent to the people of Madyan."}}
];


// Additional multilingual question bank: 18 questions for each of the first four categories.
const additionalQuestions = [
  {
    "cat": 0,
    "q": {
      "ha": "Wace sura ce mafi tsawo a Alƙur'ani?",
      "ar": "ما أطول سورة في القرآن الكريم؟",
      "en": "Which is the longest surah in the Qur’an?"
    },
    "a": [
      {
        "ha": "Al-Baqarah",
        "ar": "سورة البقرة",
        "en": "Al-Baqarah"
      },
      {
        "ha": "Aal Imran",
        "ar": "سورة آل عمران",
        "en": "Aal Imran"
      },
      {
        "ha": "An-Nisa",
        "ar": "سورة النساء",
        "en": "An-Nisa"
      },
      {
        "ha": "Al-Ma'idah",
        "ar": "سورة المائدة",
        "en": "Al-Ma'idah"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Suratul Baqarah ita ce sura mafi tsawo.",
      "ar": "سورة البقرة هي أطول سور القرآن.",
      "en": "Surah Al-Baqarah is the longest surah."
    }
  },
  {
    "cat": 0,
    "q": {
      "ha": "Wace sura ce mafi gajarta a Alƙur'ani?",
      "ar": "ما أقصر سورة في القرآن الكريم؟",
      "en": "Which is the shortest surah in the Qur’an?"
    },
    "a": [
      {
        "ha": "Al-Kawthar",
        "ar": "سورة الكوثر",
        "en": "Al-Kawthar"
      },
      {
        "ha": "Al-Asr",
        "ar": "سورة العصر",
        "en": "Al-Asr"
      },
      {
        "ha": "Al-Ikhlas",
        "ar": "سورة الإخلاص",
        "en": "Al-Ikhlas"
      },
      {
        "ha": "An-Nasr",
        "ar": "سورة النصر",
        "en": "An-Nasr"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Suratul Kawthar tana da ayoyi uku.",
      "ar": "سورة الكوثر ثلاث آيات.",
      "en": "Surah Al-Kawthar has three verses."
    }
  },
  {
    "cat": 0,
    "q": {
      "ha": "Wace sura ake kira Ummul Kitab?",
      "ar": "ما السورة التي تُسمّى أم الكتاب؟",
      "en": "Which surah is known as Umm al-Kitab?"
    },
    "a": [
      {
        "ha": "Al-Fatiha",
        "ar": "سورة الفاتحة",
        "en": "Al-Fatiha"
      },
      {
        "ha": "Al-Baqarah",
        "ar": "سورة البقرة",
        "en": "Al-Baqarah"
      },
      {
        "ha": "Al-Ikhlas",
        "ar": "سورة الإخلاص",
        "en": "Al-Ikhlas"
      },
      {
        "ha": "Al-Mulk",
        "ar": "سورة الملك",
        "en": "Al-Mulk"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Ana kiran Suratul Fatiha da Ummul Kitab.",
      "ar": "تُسمّى سورة الفاتحة أم الكتاب.",
      "en": "Surah Al-Fatiha is known as Umm al-Kitab."
    }
  },
  {
    "cat": 0,
    "q": {
      "ha": "Wace sura ce ba ta fara da Bismillahir Rahmanir Rahim ba?",
      "ar": "أي سورة لا تبدأ بالبسملة؟",
      "en": "Which surah does not begin with the basmala?"
    },
    "a": [
      {
        "ha": "At-Tawbah",
        "ar": "سورة التوبة",
        "en": "At-Tawbah"
      },
      {
        "ha": "Al-Fatiha",
        "ar": "سورة الفاتحة",
        "en": "Al-Fatiha"
      },
      {
        "ha": "Al-Mulk",
        "ar": "سورة الملك",
        "en": "Al-Mulk"
      },
      {
        "ha": "An-Nas",
        "ar": "سورة الناس",
        "en": "An-Nas"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Suratul Tawbah ita ce surar da ba ta fara da basmala ba.",
      "ar": "سورة التوبة هي السورة التي لا تبدأ بالبسملة.",
      "en": "Surah At-Tawbah does not begin with the basmala."
    }
  },
  {
    "cat": 0,
    "q": {
      "ha": "A ina ake samun Ayatul Kursiyyu?",
      "ar": "في أي سورة توجد آية الكرسي؟",
      "en": "In which surah is Ayat al-Kursi found?"
    },
    "a": [
      {
        "ha": "Al-Baqarah",
        "ar": "سورة البقرة",
        "en": "Al-Baqarah"
      },
      {
        "ha": "Aal Imran",
        "ar": "سورة آل عمران",
        "en": "Aal Imran"
      },
      {
        "ha": "An-Nur",
        "ar": "سورة النور",
        "en": "An-Nur"
      },
      {
        "ha": "Al-Kahf",
        "ar": "سورة الكهف",
        "en": "Al-Kahf"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Ayatul Kursiyyu ita ce aya ta 255 a Suratul Baqarah.",
      "ar": "آية الكرسي هي الآية ٢٥٥ من سورة البقرة.",
      "en": "Ayat al-Kursi is verse 255 of Surah Al-Baqarah."
    }
  },
  {
    "cat": 0,
    "q": {
      "ha": "A wace sura aka ba da labarin Mutanen Kogo?",
      "ar": "في أي سورة وردت قصة أصحاب الكهف؟",
      "en": "In which surah is the story of the People of the Cave found?"
    },
    "a": [
      {
        "ha": "Al-Kahf",
        "ar": "سورة الكهف",
        "en": "Al-Kahf"
      },
      {
        "ha": "Maryam",
        "ar": "سورة مريم",
        "en": "Maryam"
      },
      {
        "ha": "Yusuf",
        "ar": "سورة يوسف",
        "en": "Yusuf"
      },
      {
        "ha": "Al-Anbiya",
        "ar": "سورة الأنبياء",
        "en": "Al-Anbiya"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Labarin Mutanen Kogo yana cikin Suratul Kahf.",
      "ar": "قصة أصحاب الكهف في سورة الكهف.",
      "en": "The story of the People of the Cave is in Surah Al-Kahf."
    }
  },
  {
    "cat": 0,
    "q": {
      "ha": "Wace sura ce aka sanya wa sunan mahaifiyar Annabi Isa?",
      "ar": "أي سورة سُمّيت باسم أم عيسى عليه السلام؟",
      "en": "Which surah is named after the mother of Prophet Isa?"
    },
    "a": [
      {
        "ha": "Maryam",
        "ar": "سورة مريم",
        "en": "Maryam"
      },
      {
        "ha": "An-Nisa",
        "ar": "سورة النساء",
        "en": "An-Nisa"
      },
      {
        "ha": "Al-Ahzab",
        "ar": "سورة الأحزاب",
        "en": "Al-Ahzab"
      },
      {
        "ha": "Al-Mumtahanah",
        "ar": "سورة الممتحنة",
        "en": "Al-Mumtahanah"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Suratul Maryam tana ɗauke da sunan Maryam, mahaifiyar Isa.",
      "ar": "سورة مريم سُمّيت باسم مريم أم عيسى.",
      "en": "Surah Maryam is named after Maryam, the mother of Isa."
    }
  },
  {
    "cat": 0,
    "q": {
      "ha": "A wace sura ne aka ba da cikakken labarin Annabi Yusuf?",
      "ar": "في أي سورة وردت قصة يوسف عليه السلام بتفصيل؟",
      "en": "In which surah is the detailed story of Prophet Yusuf found?"
    },
    "a": [
      {
        "ha": "Yusuf",
        "ar": "سورة يوسف",
        "en": "Yusuf"
      },
      {
        "ha": "Hud",
        "ar": "سورة هود",
        "en": "Hud"
      },
      {
        "ha": "Ibrahim",
        "ar": "سورة إبراهيم",
        "en": "Ibrahim"
      },
      {
        "ha": "Al-Qasas",
        "ar": "سورة القصص",
        "en": "Al-Qasas"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Suratul Yusuf ta ƙunshi labarinsa dalla-dalla.",
      "ar": "سورة يوسف تذكر قصته بتفصيل.",
      "en": "Surah Yusuf recounts his story in detail."
    }
  },
  {
    "cat": 0,
    "q": {
      "ha": "Wace sura ce ta yi magana game da rundunar giwa?",
      "ar": "أي سورة تحدثت عن أصحاب الفيل؟",
      "en": "Which surah tells about the People of the Elephant?"
    },
    "a": [
      {
        "ha": "Al-Fil",
        "ar": "سورة الفيل",
        "en": "Al-Fil"
      },
      {
        "ha": "Quraysh",
        "ar": "سورة قريش",
        "en": "Quraysh"
      },
      {
        "ha": "Al-Ma'un",
        "ar": "سورة الماعون",
        "en": "Al-Ma'un"
      },
      {
        "ha": "Al-Humazah",
        "ar": "سورة الهمزة",
        "en": "Al-Humazah"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Suratul Fil ta ba da labarin أصحاب الفيل.",
      "ar": "سورة الفيل تتحدث عن أصحاب الفيل.",
      "en": "Surah Al-Fil tells of the People of the Elephant."
    }
  },
  {
    "cat": 0,
    "q": {
      "ha": "A wane wata aka saukar da Alƙur'ani?",
      "ar": "في أي شهر أُنزل القرآن؟",
      "en": "In which month was the Qur’an revealed?"
    },
    "a": [
      {
        "ha": "Ramadan",
        "ar": "رمضان",
        "en": "Ramadan"
      },
      {
        "ha": "Shawwal",
        "ar": "شوال",
        "en": "Shawwal"
      },
      {
        "ha": "Muharram",
        "ar": "محرم",
        "en": "Muharram"
      },
      {
        "ha": "Rajab",
        "ar": "رجب",
        "en": "Rajab"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Alƙur'ani ya fara sauka a watan Ramadan.",
      "ar": "بدأ نزول القرآن في شهر رمضان.",
      "en": "The Qur’an began to be revealed in Ramadan."
    }
  },
  {
    "cat": 0,
    "q": {
      "ha": "Da wane harshe aka saukar da Alƙur'ani?",
      "ar": "بأي لغة نزل القرآن الكريم؟",
      "en": "In which language was the Qur’an revealed?"
    },
    "a": [
      {
        "ha": "Larabci",
        "ar": "العربية",
        "en": "Arabic"
      },
      {
        "ha": "Hausa",
        "ar": "الهوسا",
        "en": "Hausa"
      },
      {
        "ha": "Faransanci",
        "ar": "الفرنسية",
        "en": "French"
      },
      {
        "ha": "Ibrananci",
        "ar": "العبرية",
        "en": "Hebrew"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Allah Ya saukar da Alƙur'ani da harshen Larabci.",
      "ar": "أنزل الله القرآن بلسان عربي.",
      "en": "Allah revealed the Qur’an in Arabic."
    }
  },
  {
    "cat": 0,
    "q": {
      "ha": "Kashi nawa aka raba Alƙur'ani zuwa gare su wajen karatu?",
      "ar": "إلى كم جزءًا قُسّم القرآن للتلاوة؟",
      "en": "Into how many juz’ is the Qur’an commonly divided?"
    },
    "a": [
      {
        "ha": "30",
        "ar": "٣٠",
        "en": "30"
      },
      {
        "ha": "20",
        "ar": "٢٠",
        "en": "20"
      },
      {
        "ha": "40",
        "ar": "٤٠",
        "en": "40"
      },
      {
        "ha": "60",
        "ar": "٦٠",
        "en": "60"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "An raba Alƙur'ani zuwa juz'i 30.",
      "ar": "قُسّم القرآن إلى ثلاثين جزءًا.",
      "en": "The Qur’an is divided into 30 juz’."
    }
  },
  {
    "cat": 0,
    "q": {
      "ha": "Wace sura ce ake karantawa a kowace raka'a ta sallah?",
      "ar": "ما السورة التي تُقرأ في كل ركعة من الصلاة؟",
      "en": "Which surah is recited in every rak‘ah of prayer?"
    },
    "a": [
      {
        "ha": "Al-Fatiha",
        "ar": "سورة الفاتحة",
        "en": "Al-Fatiha"
      },
      {
        "ha": "Al-Kawthar",
        "ar": "سورة الكوثر",
        "en": "Al-Kawthar"
      },
      {
        "ha": "Al-Falaq",
        "ar": "سورة الفلق",
        "en": "Al-Falaq"
      },
      {
        "ha": "Al-Masad",
        "ar": "سورة المسد",
        "en": "Al-Masad"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Karanta Al-Fatiha ginshiƙi ne a raka'o'in sallah bisa koyarwar Annabi ﷺ.",
      "ar": "قراءة الفاتحة ركن في ركعات الصلاة بحسب هدي النبي ﷺ.",
      "en": "Al-Fatiha is an essential recitation in prayer according to the Prophet’s teaching."
    }
  },
  {
    "cat": 0,
    "q": {
      "ha": "Wace sura ce take ɗauke da Ayatun Nur?",
      "ar": "في أي سورة توجد آية النور؟",
      "en": "In which surah is the Verse of Light found?"
    },
    "a": [
      {
        "ha": "An-Nur",
        "ar": "سورة النور",
        "en": "An-Nur"
      },
      {
        "ha": "Al-Hadid",
        "ar": "سورة الحديد",
        "en": "Al-Hadid"
      },
      {
        "ha": "Al-Ahzab",
        "ar": "سورة الأحزاب",
        "en": "Al-Ahzab"
      },
      {
        "ha": "Al-Mujadilah",
        "ar": "سورة المجادلة",
        "en": "Al-Mujadilah"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Ayatun Nur ita ce aya ta 35 a Suratun Nur.",
      "ar": "آية النور هي الآية ٣٥ من سورة النور.",
      "en": "The Verse of Light is verse 35 of Surah An-Nur."
    }
  },
  {
    "cat": 0,
    "q": {
      "ha": "Wace sura ce take da ayar da ta ambaci daren Lailatul Qadr?",
      "ar": "أي سورة ذكرت ليلة القدر؟",
      "en": "Which surah mentions Laylat al-Qadr?"
    },
    "a": [
      {
        "ha": "Al-Qadr",
        "ar": "سورة القدر",
        "en": "Al-Qadr"
      },
      {
        "ha": "Ad-Duha",
        "ar": "سورة الضحى",
        "en": "Ad-Duha"
      },
      {
        "ha": "Al-Bayyinah",
        "ar": "سورة البينة",
        "en": "Al-Bayyinah"
      },
      {
        "ha": "Al-Alaq",
        "ar": "سورة العلق",
        "en": "Al-Alaq"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Suratul Qadr ta bayyana falalar daren Lailatul Qadr.",
      "ar": "سورة القدر تبيّن فضل ليلة القدر.",
      "en": "Surah Al-Qadr describes the virtue of Laylat al-Qadr."
    }
  },
  {
    "cat": 0,
    "q": {
      "ha": "Wace sura ce ake kira As-Sab'ul Mathani?",
      "ar": "ما السورة التي تُسمّى السبع المثاني؟",
      "en": "Which surah is called As-Sab‘ al-Mathani?"
    },
    "a": [
      {
        "ha": "Al-Fatiha",
        "ar": "سورة الفاتحة",
        "en": "Al-Fatiha"
      },
      {
        "ha": "Al-Baqarah",
        "ar": "سورة البقرة",
        "en": "Al-Baqarah"
      },
      {
        "ha": "Al-Ikhlas",
        "ar": "سورة الإخلاص",
        "en": "Al-Ikhlas"
      },
      {
        "ha": "Al-Falaq",
        "ar": "سورة الفلق",
        "en": "Al-Falaq"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "An kira Al-Fatiha As-Sab'ul Mathani a cikin Alƙur'ani.",
      "ar": "وُصفت الفاتحة بالسبع المثاني في القرآن.",
      "en": "Al-Fatiha is described as the seven oft-repeated verses."
    }
  },
  {
    "cat": 0,
    "q": {
      "ha": "Wace sura ce take da sunan kabilar Annabi Muhammad ﷺ?",
      "ar": "أي سورة تحمل اسم قبيلة النبي محمد ﷺ؟",
      "en": "Which surah bears the name of Prophet Muhammad’s tribe?"
    },
    "a": [
      {
        "ha": "Quraysh",
        "ar": "سورة قريش",
        "en": "Quraysh"
      },
      {
        "ha": "Al-Fath",
        "ar": "سورة الفتح",
        "en": "Al-Fath"
      },
      {
        "ha": "Al-Masad",
        "ar": "سورة المسد",
        "en": "Al-Masad"
      },
      {
        "ha": "Al-Kafirun",
        "ar": "سورة الكافرون",
        "en": "Al-Kafirun"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Suratul Quraysh tana ɗauke da sunan kabilar Quraysh.",
      "ar": "سورة قريش تحمل اسم قبيلة قريش.",
      "en": "Surah Quraysh bears the name of the Quraysh tribe."
    }
  },
  {
    "cat": 0,
    "q": {
      "ha": "Wace sura ce ta ƙunshi umarnin yin sujada a ƙarshen ta?",
      "ar": "أي سورة ورد فيها الأمر بالسجود في آخرها؟",
      "en": "Which surah includes a command to prostrate near its end?"
    },
    "a": [
      {
        "ha": "Al-Alaq",
        "ar": "سورة العلق",
        "en": "Al-Alaq"
      },
      {
        "ha": "Al-Fil",
        "ar": "سورة الفيل",
        "en": "Al-Fil"
      },
      {
        "ha": "Al-Kawthar",
        "ar": "سورة الكوثر",
        "en": "Al-Kawthar"
      },
      {
        "ha": "Al-Asr",
        "ar": "سورة العصر",
        "en": "Al-Asr"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "A ƙarshen Suratul Alaq akwai umarnin sujada a aya ta 19.",
      "ar": "في آخر سورة العلق أمر بالسجود في الآية ١٩.",
      "en": "Surah Al-Alaq ends with a command to prostrate in verse 19."
    }
  },
  {
    "cat": 1,
    "q": {
      "ha": "Menene Isnad a ilimin Hadisi?",
      "ar": "ما الإسناد في علم الحديث؟",
      "en": "What is the isnad in Hadith studies?"
    },
    "a": [
      {
        "ha": "Jerin masu rawaito",
        "ar": "سلسلة الرواة",
        "en": "The chain of narrators"
      },
      {
        "ha": "Ma'anar hadisi",
        "ar": "معنى الحديث",
        "en": "The meaning of a hadith"
      },
      {
        "ha": "Sunan littafi",
        "ar": "اسم كتاب",
        "en": "A book title"
      },
      {
        "ha": "Fassarar aya",
        "ar": "تفسير آية",
        "en": "An explanation of a verse"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Isnad shi ne jerin masu rawaito da suka isar da hadisi.",
      "ar": "الإسناد هو سلسلة الرواة الذين نقلوا الحديث.",
      "en": "The isnad is the chain of narrators who transmitted a hadith."
    }
  },
  {
    "cat": 1,
    "q": {
      "ha": "Menene Matn a ilimin Hadisi?",
      "ar": "ما المتن في علم الحديث؟",
      "en": "What is the matn of a hadith?"
    },
    "a": [
      {
        "ha": "Rubutun ko lafazin hadisin",
        "ar": "نص الحديث أو لفظه",
        "en": "The wording or text of the hadith"
      },
      {
        "ha": "Jerin malamai",
        "ar": "سلسلة العلماء",
        "en": "A list of scholars"
      },
      {
        "ha": "Sunan babi",
        "ar": "اسم الباب",
        "en": "A chapter title"
      },
      {
        "ha": "Littafin fikihu",
        "ar": "كتاب فقه",
        "en": "A fiqh book"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Matn shi ne lafazin hadisin da aka rawaito.",
      "ar": "المتن هو نص الحديث المروي.",
      "en": "The matn is the wording of the transmitted hadith."
    }
  },
  {
    "cat": 1,
    "q": {
      "ha": "Me ake nufi da hadisi Sahih?",
      "ar": "ماذا يُقصد بالحديث الصحيح؟",
      "en": "What is meant by an authentic (sahih) hadith?"
    },
    "a": [
      {
        "ha": "Hadisi da ya cika sharuddan inganci",
        "ar": "حديث استوفى شروط الصحة",
        "en": "A hadith meeting the criteria of authenticity"
      },
      {
        "ha": "Hadisi marar tushe",
        "ar": "حديث بلا أصل",
        "en": "A baseless report"
      },
      {
        "ha": "Maganar wani marubuci",
        "ar": "قول كاتب",
        "en": "A writer’s statement"
      },
      {
        "ha": "Labarin tarihi kawai",
        "ar": "خبر تاريخي فقط",
        "en": "A historical anecdote only"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Hadisi Sahih yana cika sharuddan da malaman hadisi suka shimfiɗa.",
      "ar": "الحديث الصحيح استوفى الشروط التي وضعها علماء الحديث.",
      "en": "A sahih hadith meets the criteria established by hadith scholars."
    }
  },
  {
    "cat": 1,
    "q": {
      "ha": "Menene ma'anar hadisi Da'if?",
      "ar": "ما معنى الحديث الضعيف؟",
      "en": "What does da‘if hadith mean?"
    },
    "a": [
      {
        "ha": "Hadisi mai rauni",
        "ar": "حديث ضعيف",
        "en": "A weak hadith"
      },
      {
        "ha": "Hadisi mafi inganci",
        "ar": "حديث في أعلى درجات الصحة",
        "en": "A hadith of the highest authenticity"
      },
      {
        "ha": "Aya daga Alƙur'ani",
        "ar": "آية من القرآن",
        "en": "A Qur’anic verse"
      },
      {
        "ha": "Maganar sahabi kawai",
        "ar": "قول صحابي فقط",
        "en": "A companion’s statement only"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Da'if yana nufin hadisin bai cika wasu sharuddan karɓuwa ba.",
      "ar": "الضعيف هو ما لم يستوف بعض شروط القبول.",
      "en": "Da‘if means a report does not meet some criteria for acceptance."
    }
  },
  {
    "cat": 1,
    "q": {
      "ha": "Menene Hadisi Qudsi?",
      "ar": "ما الحديث القدسي؟",
      "en": "What is a Hadith Qudsi?"
    },
    "a": [
      {
        "ha": "Hadisin da Annabi ﷺ ya ruwaito daga Ubangijinsa",
        "ar": "حديث يرويه النبي ﷺ عن ربه",
        "en": "A report in which the Prophet narrates from his Lord"
      },
      {
        "ha": "Aya daga surar Al-Baqarah",
        "ar": "آية من سورة البقرة",
        "en": "A verse from Al-Baqarah"
      },
      {
        "ha": "Maganar malami",
        "ar": "قول عالم",
        "en": "A scholar’s statement"
      },
      {
        "ha": "Labarin wani sarki",
        "ar": "خبر ملك",
        "en": "A king’s story"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Hadisi Qudsi ana danganta ma'anarsa ga Allah, Annabi ﷺ kuma ya isar da shi.",
      "ar": "الحديث القدسي ما يرويه النبي ﷺ عن ربه.",
      "en": "A Hadith Qudsi is narrated by the Prophet from his Lord."
    }
  },
  {
    "cat": 1,
    "q": {
      "ha": "Wane ne ya tattara Sahih Muslim?",
      "ar": "من مصنّف صحيح مسلم؟",
      "en": "Who compiled Sahih Muslim?"
    },
    "a": [
      {
        "ha": "Imam Muslim",
        "ar": "الإمام مسلم",
        "en": "Imam Muslim"
      },
      {
        "ha": "Imam Malik",
        "ar": "الإمام مالك",
        "en": "Imam Malik"
      },
      {
        "ha": "Imam Abu Dawud",
        "ar": "الإمام أبو داود",
        "en": "Imam Abu Dawud"
      },
      {
        "ha": "Imam Ahmad",
        "ar": "الإمام أحمد",
        "en": "Imam Ahmad"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Imam Muslim bn al-Hajjaj ne ya tattara Sahih Muslim.",
      "ar": "صنّف صحيح مسلم الإمام مسلم بن الحجاج.",
      "en": "Sahih Muslim was compiled by Imam Muslim ibn al-Hajjaj."
    }
  },
  {
    "cat": 1,
    "q": {
      "ha": "Wane ne ya rubuta Sunan Abi Dawud?",
      "ar": "من صاحب سنن أبي داود؟",
      "en": "Who authored Sunan Abi Dawud?"
    },
    "a": [
      {
        "ha": "Abu Dawud",
        "ar": "أبو داود",
        "en": "Abu Dawud"
      },
      {
        "ha": "Al-Bukhari",
        "ar": "البخاري",
        "en": "Al-Bukhari"
      },
      {
        "ha": "An-Nasa'i",
        "ar": "النسائي",
        "en": "An-Nasa’i"
      },
      {
        "ha": "Ibn Majah",
        "ar": "ابن ماجه",
        "en": "Ibn Majah"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Imam Abu Dawud ne ya tattara littafin Sunan Abi Dawud.",
      "ar": "جمع الإمام أبو داود كتاب سنن أبي داود.",
      "en": "Imam Abu Dawud compiled Sunan Abi Dawud."
    }
  },
  {
    "cat": 1,
    "q": {
      "ha": "Wane ne ya tattara Jami' at-Tirmidhi?",
      "ar": "من مصنّف جامع الترمذي؟",
      "en": "Who compiled Jami‘ at-Tirmidhi?"
    },
    "a": [
      {
        "ha": "Imam at-Tirmidhi",
        "ar": "الإمام الترمذي",
        "en": "Imam at-Tirmidhi"
      },
      {
        "ha": "Imam Muslim",
        "ar": "الإمام مسلم",
        "en": "Imam Muslim"
      },
      {
        "ha": "Imam Malik",
        "ar": "الإمام مالك",
        "en": "Imam Malik"
      },
      {
        "ha": "Imam an-Nasa'i",
        "ar": "الإمام النسائي",
        "en": "Imam an-Nasa’i"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Imam Muhammad at-Tirmidhi ne ya tattara wannan littafi.",
      "ar": "صنّف هذا الكتاب الإمام محمد الترمذي.",
      "en": "The collection was compiled by Imam Muhammad at-Tirmidhi."
    }
  },
  {
    "cat": 1,
    "q": {
      "ha": "Wane Imami ne ya rubuta littafin Al-Muwatta?",
      "ar": "أي إمام ألّف كتاب الموطأ؟",
      "en": "Which imam authored Al-Muwatta?"
    },
    "a": [
      {
        "ha": "Imam Malik",
        "ar": "الإمام مالك",
        "en": "Imam Malik"
      },
      {
        "ha": "Imam Ahmad",
        "ar": "الإمام أحمد",
        "en": "Imam Ahmad"
      },
      {
        "ha": "Imam Shafi'i",
        "ar": "الإمام الشافعي",
        "en": "Imam al-Shafi‘i"
      },
      {
        "ha": "Imam Abu Hanifa",
        "ar": "الإمام أبو حنيفة",
        "en": "Imam Abu Hanifa"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Imam Malik bn Anas ne ya rubuta Al-Muwatta.",
      "ar": "ألّف الموطأ الإمام مالك بن أنس.",
      "en": "Al-Muwatta was authored by Imam Malik ibn Anas."
    }
  },
  {
    "cat": 1,
    "q": {
      "ha": "Wane Sahabi ne ya yi wa Annabi ﷺ hidima na tsawon shekaru goma?",
      "ar": "أي صحابي خدم النبي ﷺ عشر سنوات؟",
      "en": "Which Companion served the Prophet for ten years?"
    },
    "a": [
      {
        "ha": "Anas bn Malik",
        "ar": "أنس بن مالك",
        "en": "Anas ibn Malik"
      },
      {
        "ha": "Abu Bakr",
        "ar": "أبو بكر",
        "en": "Abu Bakr"
      },
      {
        "ha": "Bilal",
        "ar": "بلال",
        "en": "Bilal"
      },
      {
        "ha": "Talha",
        "ar": "طلحة",
        "en": "Talha"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Anas bn Malik ya bayyana cewa ya yi wa Annabi ﷺ hidima na shekaru goma.",
      "ar": "ذكر أنس بن مالك أنه خدم النبي ﷺ عشر سنوات.",
      "en": "Anas ibn Malik reported serving the Prophet for ten years."
    }
  },
  {
    "cat": 1,
    "q": {
      "ha": "Wane Sahabi aka fi sani da yawan rawaito hadisai?",
      "ar": "أي صحابي اشتهر بكثرة رواية الحديث؟",
      "en": "Which Companion is especially known for narrating many hadiths?"
    },
    "a": [
      {
        "ha": "Abu Hurairah",
        "ar": "أبو هريرة",
        "en": "Abu Hurairah"
      },
      {
        "ha": "Abu Lahab",
        "ar": "أبو لهب",
        "en": "Abu Lahab"
      },
      {
        "ha": "Abu Jahl",
        "ar": "أبو جهل",
        "en": "Abu Jahl"
      },
      {
        "ha": "Walid bn Mughirah",
        "ar": "الوليد بن المغيرة",
        "en": "Al-Walid ibn al-Mughirah"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Abu Hurairah رضي الله عنه yana daga cikin sahabbai mafi yawan rawaito hadisai.",
      "ar": "أبو هريرة رضي الله عنه من أكثر الصحابة رواية للحديث.",
      "en": "Abu Hurairah is among the Companions who narrated the most hadiths."
    }
  },
  {
    "cat": 1,
    "q": {
      "ha": "Me ake nufi da Kutubus Sittah?",
      "ar": "ما المقصود بالكتب الستة؟",
      "en": "What does Kutub al-Sittah refer to?"
    },
    "a": [
      {
        "ha": "Shahararrun littattafan hadisi guda shida",
        "ar": "ستة من أشهر كتب الحديث",
        "en": "Six well-known hadith collections"
      },
      {
        "ha": "Littattafan tafsiri shida",
        "ar": "ستة كتب تفسير",
        "en": "Six tafsir books"
      },
      {
        "ha": "Mazhahib guda shida",
        "ar": "ستة مذاهب",
        "en": "Six legal schools"
      },
      {
        "ha": "Surori shida",
        "ar": "ست سور",
        "en": "Six surahs"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Kutubus Sittah suna nufin manyan tarin hadisai guda shida da aka fi sani.",
      "ar": "الكتب الستة هي ستة من أشهر مصنفات الحديث.",
      "en": "Kutub al-Sittah refers to six well-known hadith collections."
    }
  },
  {
    "cat": 1,
    "q": {
      "ha": "Menene hadisi Mutawatir?",
      "ar": "ما الحديث المتواتر؟",
      "en": "What is a mutawatir hadith?"
    },
    "a": [
      {
        "ha": "Hadisi da mutane da yawa suka rawaito ta hanyoyi masu yawa",
        "ar": "حديث رواه جمع كثير بطرق متعددة",
        "en": "A report transmitted by many narrators through multiple chains"
      },
      {
        "ha": "Hadisi da mutum ɗaya ya ƙirƙira",
        "ar": "حديث اخترعه شخص واحد",
        "en": "A report invented by one person"
      },
      {
        "ha": "Hadisi marar isnad",
        "ar": "حديث بلا إسناد",
        "en": "A report without a chain"
      },
      {
        "ha": "Aya da aka fassara",
        "ar": "آية مفسرة",
        "en": "An interpreted verse"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Mutawatir yana da yawan masu rawaito da zai hana haɗuwarsu kan ƙarya bisa ma'aunin malamai.",
      "ar": "المتواتر ما رواه جمع كثير تحيل العادة تواطؤهم على الكذب.",
      "en": "Mutawatir is transmitted by so many narrators that collusion on a lie is ordinarily inconceivable."
    }
  },
  {
    "cat": 1,
    "q": {
      "ha": "Menene ma'anar kalmar Rawi?",
      "ar": "ما معنى كلمة الراوي؟",
      "en": "What does the term rawi mean?"
    },
    "a": [
      {
        "ha": "Mai rawaito",
        "ar": "ناقل الحديث",
        "en": "A narrator or transmitter"
      },
      {
        "ha": "Mai rubuta tafsiri",
        "ar": "كاتب التفسير",
        "en": "A tafsir author"
      },
      {
        "ha": "Mai kira sallah",
        "ar": "مؤذن",
        "en": "A caller to prayer"
      },
      {
        "ha": "Mai fassara harshe",
        "ar": "مترجم لغة",
        "en": "A language translator"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Rawi shi ne mutumin da ya isar da hadisi daga wani zuwa wani.",
      "ar": "الراوي هو من ينقل الحديث عن غيره.",
      "en": "A rawi is a person who transmits a hadith."
    }
  },
  {
    "cat": 1,
    "q": {
      "ha": "Menene ilimin Jarh wa Ta'dil?",
      "ar": "ما علم الجرح والتعديل؟",
      "en": "What is the science of Jarh wa Ta‘dil?"
    },
    "a": [
      {
        "ha": "Tantance amincin masu rawaito",
        "ar": "علم تقييم الرواة من حيث القبول والرد",
        "en": "Evaluating narrators’ reliability"
      },
      {
        "ha": "Ilimin nahawu",
        "ar": "علم النحو",
        "en": "Grammar"
      },
      {
        "ha": "Ilimin lissafi",
        "ar": "علم الحساب",
        "en": "Mathematics"
      },
      {
        "ha": "Ilimin gina masallaci",
        "ar": "علم بناء المساجد",
        "en": "Mosque construction"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Yana nazarin halin masu rawaito domin tantance karɓar ruwayoyinsu.",
      "ar": "يدرس أحوال الرواة للحكم على قبول رواياتهم.",
      "en": "It studies narrators to assess whether their reports are acceptable."
    }
  },
  {
    "cat": 1,
    "q": {
      "ha": "Wane ne ya tattara Musnad Ahmad?",
      "ar": "من صاحب مسند أحمد؟",
      "en": "Who compiled Musnad Ahmad?"
    },
    "a": [
      {
        "ha": "Imam Ahmad bn Hanbal",
        "ar": "الإمام أحمد بن حنبل",
        "en": "Imam Ahmad ibn Hanbal"
      },
      {
        "ha": "Imam Malik",
        "ar": "الإمام مالك",
        "en": "Imam Malik"
      },
      {
        "ha": "Imam al-Bukhari",
        "ar": "الإمام البخاري",
        "en": "Imam al-Bukhari"
      },
      {
        "ha": "Imam an-Nawawi",
        "ar": "الإمام النووي",
        "en": "Imam an-Nawawi"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Musnad Ahmad an danganta tattarawarsa ga Imam Ahmad bn Hanbal.",
      "ar": "يُنسب مسند أحمد إلى الإمام أحمد بن حنبل.",
      "en": "Musnad Ahmad is attributed to Imam Ahmad ibn Hanbal."
    }
  },
  {
    "cat": 1,
    "q": {
      "ha": "Wane ne ake kira Sahabi a ilimin Hadisi?",
      "ar": "من هو الصحابي في اصطلاح الحديث؟",
      "en": "Who is considered a Companion in Hadith terminology?"
    },
    "a": [
      {
        "ha": "Wanda ya haɗu da Annabi ﷺ yana mai imani da shi kuma ya mutu musulmi",
        "ar": "من لقي النبي ﷺ مؤمنًا به ومات على الإسلام",
        "en": "One who met the Prophet as a believer and died Muslim"
      },
      {
        "ha": "Duk wanda ya rayu a Makka",
        "ar": "كل من عاش في مكة",
        "en": "Anyone who lived in Makkah"
      },
      {
        "ha": "Duk malamin zamani",
        "ar": "كل عالم معاصر",
        "en": "Any contemporary scholar"
      },
      {
        "ha": "Wanda ya rubuta littafi",
        "ar": "من ألّف كتابًا",
        "en": "Anyone who authored a book"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Wannan shi ne ma'anar Sahabi da aka fi amfani da ita a ilimin hadisi.",
      "ar": "هذا هو التعريف المشهور للصحابي عند علماء الحديث.",
      "en": "This is the commonly used definition of a Companion in Hadith studies."
    }
  },
  {
    "cat": 1,
    "q": {
      "ha": "Wane aiki ne malaman Hadisi suke yi wajen tantance ruwaya?",
      "ar": "ماذا يفعل علماء الحديث عند دراسة الرواية؟",
      "en": "What do hadith scholars do when evaluating a report?"
    },
    "a": [
      {
        "ha": "Suna nazarin isnad da matn",
        "ar": "يدرسون الإسناد والمتن",
        "en": "They examine the chain and text"
      },
      {
        "ha": "Suna ƙirƙirar sabbin ruwayoyi",
        "ar": "يخترعون روايات جديدة",
        "en": "They invent new reports"
      },
      {
        "ha": "Suna canza ayoyin Alƙur'ani",
        "ar": "يغيّرون آيات القرآن",
        "en": "They alter Qur’anic verses"
      },
      {
        "ha": "Suna ƙididdige taurari",
        "ar": "يحسبون النجوم",
        "en": "They calculate stars"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Masana hadisi suna nazarin sarkar rawaito da lafazin hadisi da sauran ƙa'idoji.",
      "ar": "يدرس علماء الحديث الإسناد والمتن وسائر الضوابط.",
      "en": "Hadith scholars examine the chain, text, and other critical criteria."
    }
  },
  {
    "cat": 2,
    "q": {
      "ha": "A wane wata ne azumin Ramadan yake farilla?",
      "ar": "في أي شهر يجب صيام رمضان؟",
      "en": "In which month is fasting obligatory?"
    },
    "a": [
      {
        "ha": "Ramadan",
        "ar": "رمضان",
        "en": "Ramadan"
      },
      {
        "ha": "Shawwal",
        "ar": "شوال",
        "en": "Shawwal"
      },
      {
        "ha": "Safar",
        "ar": "صفر",
        "en": "Safar"
      },
      {
        "ha": "Dhul-Qa'dah",
        "ar": "ذو القعدة",
        "en": "Dhul-Qa‘dah"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Azumin watan Ramadan yana daga cikin ginshiƙan Musulunci.",
      "ar": "صيام شهر رمضان من أركان الإسلام.",
      "en": "Fasting in Ramadan is one of the pillars of Islam."
    }
  },
  {
    "cat": 2,
    "q": {
      "ha": "Menene zakka a Musulunci?",
      "ar": "ما الزكاة في الإسلام؟",
      "en": "What is zakah in Islam?"
    },
    "a": [
      {
        "ha": "Wajibi ne na bayar da wani kaso na dukiya bisa sharudda",
        "ar": "حق واجب في مال بشروطه",
        "en": "An obligatory due on qualifying wealth"
      },
      {
        "ha": "Kyauta ga aboki kawai",
        "ar": "هدية للصديق فقط",
        "en": "A gift only to a friend"
      },
      {
        "ha": "Sallar dare",
        "ar": "صلاة الليل",
        "en": "Night prayer"
      },
      {
        "ha": "Azumin Litinin",
        "ar": "صيام الاثنين",
        "en": "Monday fasting"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Zakka ibada ce ta dukiya mai sharudda da aka sani a fikihu.",
      "ar": "الزكاة عبادة مالية لها شروط معلومة في الفقه.",
      "en": "Zakah is a financial act of worship with established legal conditions."
    }
  },
  {
    "cat": 2,
    "q": {
      "ha": "Me ake kira Tayammum?",
      "ar": "ما التيمم؟",
      "en": "What is tayammum?"
    },
    "a": [
      {
        "ha": "Tsarkakewa da ƙasa mai tsarki a wasu yanayi",
        "ar": "التطهر بالصعيد الطيب عند وجود العذر",
        "en": "Dry purification with clean earth in specified circumstances"
      },
      {
        "ha": "Wankan janaba",
        "ar": "غسل الجنابة",
        "en": "The major ritual bath"
      },
      {
        "ha": "Sallar idi",
        "ar": "صلاة العيد",
        "en": "Eid prayer"
      },
      {
        "ha": "Azumin nafila",
        "ar": "صوم النافلة",
        "en": "Voluntary fasting"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Ana yin tayammum idan akwai uzurin da shari'a ta amince da shi maimakon ruwa.",
      "ar": "يشرع التيمم عند وجود عذر معتبر بدل استعمال الماء.",
      "en": "Tayammum is prescribed when a valid excuse prevents using water."
    }
  },
  {
    "cat": 2,
    "q": {
      "ha": "Menene Ghusl a fikihu?",
      "ar": "ما الغسل في الفقه؟",
      "en": "What is ghusl in Islamic jurisprudence?"
    },
    "a": [
      {
        "ha": "Wankan tsarki na musamman",
        "ar": "الاغتسال للتطهر",
        "en": "A ritual bath for purification"
      },
      {
        "ha": "Wanke hannu kawai",
        "ar": "غسل اليد فقط",
        "en": "Washing only the hands"
      },
      {
        "ha": "Kiran sallah",
        "ar": "الأذان",
        "en": "The call to prayer"
      },
      {
        "ha": "Tafiya zuwa masallaci",
        "ar": "الذهاب إلى المسجد",
        "en": "Walking to the mosque"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Ghusl wanka ne na tsarki da ake wajabta a wasu yanayi.",
      "ar": "الغسل تطهر بالماء يجب في أحوال مخصوصة.",
      "en": "Ghusl is a purification bath required in certain circumstances."
    }
  },
  {
    "cat": 2,
    "q": {
      "ha": "Wace hanya ce musulmi ke fuskanta yayin sallah?",
      "ar": "إلى أي جهة يستقبل المسلم في الصلاة؟",
      "en": "Which direction do Muslims face during prayer?"
    },
    "a": [
      {
        "ha": "Alƙibla zuwa Ka'aba",
        "ar": "القبلة نحو الكعبة",
        "en": "The qiblah toward the Ka‘bah"
      },
      {
        "ha": "Arewa ko da yaushe",
        "ar": "الشمال دائمًا",
        "en": "Always north"
      },
      {
        "ha": "Gabas ko da yaushe",
        "ar": "الشرق دائمًا",
        "en": "Always east"
      },
      {
        "ha": "Duk inda yake so",
        "ar": "أي جهة يشاء",
        "en": "Any direction they choose"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Musulmi suna fuskantar alƙibla, wato wajen Ka'aba, yayin sallah idan suna da ikon hakan.",
      "ar": "يستقبل المسلمون القبلة، أي جهة الكعبة، عند الصلاة مع القدرة.",
      "en": "Muslims face the qiblah, toward the Ka‘bah, when praying if able."
    }
  },
  {
    "cat": 2,
    "q": {
      "ha": "Menene Ruku'u a cikin sallah?",
      "ar": "ما الركوع في الصلاة؟",
      "en": "What is ruku‘ in prayer?"
    },
    "a": [
      {
        "ha": "Lanƙwasawa a sallah tare da girmama Allah",
        "ar": "الانحناء في الصلاة تعظيمًا لله",
        "en": "Bowing in prayer in glorification of Allah"
      },
      {
        "ha": "Zama bayan sallah",
        "ar": "الجلوس بعد الصلاة",
        "en": "Sitting after prayer"
      },
      {
        "ha": "Kiran sallah",
        "ar": "الأذان",
        "en": "The call to prayer"
      },
      {
        "ha": "Fita daga masallaci",
        "ar": "الخروج من المسجد",
        "en": "Leaving the mosque"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Ruku'u ginshiƙi ne daga cikin ayyukan sallah.",
      "ar": "الركوع ركن من أركان الصلاة.",
      "en": "Ruku‘ is one of the pillars of prayer."
    }
  },
  {
    "cat": 2,
    "q": {
      "ha": "A wane wuri ne ake gudanar da aikin Hajji mafi yawa?",
      "ar": "أين تؤدى معظم مناسك الحج؟",
      "en": "Where are many of the Hajj rites performed?"
    },
    "a": [
      {
        "ha": "Makka da wuraren ibada da ke kewaye da ita",
        "ar": "مكة والمشاعر المحيطة بها",
        "en": "Makkah and its surrounding sacred sites"
      },
      {
        "ha": "Madina kawai",
        "ar": "المدينة فقط",
        "en": "Madinah only"
      },
      {
        "ha": "Al-Quds kawai",
        "ar": "القدس فقط",
        "en": "Jerusalem only"
      },
      {
        "ha": "Kufa",
        "ar": "الكوفة",
        "en": "Kufa"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Ayyukan Hajji suna gudana a Makka da wuraren ibada kamar Mina da Arafat da Muzdalifah.",
      "ar": "تؤدى مناسك الحج في مكة والمشاعر مثل منى وعرفة ومزدلفة.",
      "en": "Hajj rites take place in Makkah and sacred sites such as Mina, Arafat, and Muzdalifah."
    }
  },
  {
    "cat": 2,
    "q": {
      "ha": "Wane abu ne aka haramta a cikin mu'amalar kuɗi?",
      "ar": "ما الأمر المحرّم في المعاملات المالية؟",
      "en": "What is prohibited in financial dealings?"
    },
    "a": [
      {
        "ha": "Riba",
        "ar": "الربا",
        "en": "Riba (usury/interest)"
      },
      {
        "ha": "Ciniki na halal",
        "ar": "التجارة المباحة",
        "en": "Permissible trade"
      },
      {
        "ha": "Bayar da sadaka",
        "ar": "الصدقة",
        "en": "Giving charity"
      },
      {
        "ha": "Kyauta",
        "ar": "الهدية",
        "en": "A gift"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Alƙur'ani ya haramta riba kuma ya halatta ciniki.",
      "ar": "حرّم القرآن الربا وأحلّ البيع.",
      "en": "The Qur’an prohibits riba and permits trade."
    }
  },
  {
    "cat": 2,
    "q": {
      "ha": "Yaushe ne mafi dacewa a bayar da Zakatul Fitr?",
      "ar": "متى يكون الأفضل إخراج زكاة الفطر؟",
      "en": "When is the preferred time to give Zakat al-Fitr?"
    },
    "a": [
      {
        "ha": "Kafin sallar Idi",
        "ar": "قبل صلاة العيد",
        "en": "Before the Eid prayer"
      },
      {
        "ha": "Bayan wata ɗaya da Idi",
        "ar": "بعد العيد بشهر",
        "en": "A month after Eid"
      },
      {
        "ha": "A tsakiyar Dhul-Hijjah",
        "ar": "في منتصف ذي الحجة",
        "en": "Mid-Dhul-Hijjah"
      },
      {
        "ha": "Kafin Ramadan ya fara",
        "ar": "قبل دخول رمضان",
        "en": "Before Ramadan begins"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Ana bayar da Zakatul Fitr kafin sallar Idi; malamai sun yi bayani kan lokacin halaccinta.",
      "ar": "تُخرج زكاة الفطر قبل صلاة العيد، وقد بيّن العلماء وقت جوازها.",
      "en": "Zakat al-Fitr is given before the Eid prayer; scholars explain its permissible time."
    }
  },
  {
    "cat": 2,
    "q": {
      "ha": "Sallar Jana'iza tana da wane irin rukuni na musamman?",
      "ar": "ما الصفة المميزة لصلاة الجنازة؟",
      "en": "What is a distinctive feature of the funeral prayer?"
    },
    "a": [
      {
        "ha": "Ana yin ta da kabarbari huɗu ba tare da ruku'u ba",
        "ar": "تُصلّى بأربع تكبيرات بلا ركوع",
        "en": "It is performed with four takbirs and no bowing"
      },
      {
        "ha": "Tana da raka'a huɗu",
        "ar": "لها أربع ركعات",
        "en": "It has four rak‘ahs"
      },
      {
        "ha": "Ana yin sujada kawai",
        "ar": "فيها سجود فقط",
        "en": "It consists only of prostration"
      },
      {
        "ha": "Ba a yin addu'a a cikinta",
        "ar": "لا دعاء فيها",
        "en": "It contains no supplication"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Sallar jana'iza tana da kabarbari, tsayuwa da addu'a, ba ruku'u ko sujada ba.",
      "ar": "صلاة الجنازة فيها تكبير ودعاء وقيام، بلا ركوع ولا سجود.",
      "en": "The funeral prayer includes takbirs, supplication, and standing, without bowing or prostration."
    }
  },
  {
    "cat": 2,
    "q": {
      "ha": "Wace rana ce ake gudanar da sallar Juma'a?",
      "ar": "في أي يوم تُقام صلاة الجمعة؟",
      "en": "On which day is the Friday prayer held?"
    },
    "a": [
      {
        "ha": "Juma'a",
        "ar": "الجمعة",
        "en": "Friday"
      },
      {
        "ha": "Litinin",
        "ar": "الاثنين",
        "en": "Monday"
      },
      {
        "ha": "Laraba",
        "ar": "الأربعاء",
        "en": "Wednesday"
      },
      {
        "ha": "Asabar",
        "ar": "السبت",
        "en": "Saturday"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Ana gudanar da sallar Juma'a a ranar Juma'a a lokacinta.",
      "ar": "تقام صلاة الجمعة يوم الجمعة في وقتها.",
      "en": "The Friday prayer is held on Friday at its prescribed time."
    }
  },
  {
    "cat": 2,
    "q": {
      "ha": "Daga yaushe zuwa yaushe ne lokacin azumin yini?",
      "ar": "من متى إلى متى يكون وقت صيام النهار؟",
      "en": "What is the daily fasting period?"
    },
    "a": [
      {
        "ha": "Daga alfijir na gaskiya zuwa faɗuwar rana",
        "ar": "من طلوع الفجر الصادق إلى غروب الشمس",
        "en": "From true dawn until sunset"
      },
      {
        "ha": "Daga fitowar rana zuwa azahar",
        "ar": "من الشروق إلى الظهر",
        "en": "From sunrise until noon"
      },
      {
        "ha": "Daga azahar zuwa isha'i",
        "ar": "من الظهر إلى العشاء",
        "en": "From noon until ‘Isha"
      },
      {
        "ha": "Dare kawai",
        "ar": "الليل فقط",
        "en": "At night only"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Azumin yini yana farawa da alfijir na gaskiya kuma yana ƙarewa da faɗuwar rana.",
      "ar": "يبدأ صيام النهار بطلوع الفجر الصادق وينتهي بغروب الشمس.",
      "en": "The daily fast begins at true dawn and ends at sunset."
    }
  },
  {
    "cat": 2,
    "q": {
      "ha": "Wane rukuni ne Hajji yake wajaba a kansa?",
      "ar": "على من يجب الحج؟",
      "en": "Upon whom is Hajj obligatory?"
    },
    "a": [
      {
        "ha": "Musulmi mai ikon yin sa",
        "ar": "المسلم المستطيع",
        "en": "A Muslim who is able to perform it"
      },
      {
        "ha": "Kowane mutum ba tare da sharadi ba",
        "ar": "كل إنسان بلا شرط",
        "en": "Every person without conditions"
      },
      {
        "ha": "Yara ƙanana kawai",
        "ar": "الأطفال فقط",
        "en": "Only young children"
      },
      {
        "ha": "Mata kawai",
        "ar": "النساء فقط",
        "en": "Women only"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Hajji yana wajaba sau ɗaya a rayuwa ga musulmin da ya cika sharuddan iko.",
      "ar": "يجب الحج مرة في العمر على المسلم المستطيع المستوفي للشروط.",
      "en": "Hajj is obligatory once in a lifetime for a Muslim who meets the conditions of ability."
    }
  },
  {
    "cat": 2,
    "q": {
      "ha": "Menene Iddah?",
      "ar": "ما العدة؟",
      "en": "What is ‘iddah?"
    },
    "a": [
      {
        "ha": "Lokacin jira da mace ke yi bayan saki ko rasuwar miji bisa shari'a",
        "ar": "مدة انتظار المرأة بعد الطلاق أو وفاة الزوج شرعًا",
        "en": "A prescribed waiting period after divorce or a husband’s death"
      },
      {
        "ha": "Sallar nafila",
        "ar": "صلاة نافلة",
        "en": "A voluntary prayer"
      },
      {
        "ha": "Wani nau'in zakka",
        "ar": "نوع من الزكاة",
        "en": "A type of zakah"
      },
      {
        "ha": "Wankan alwala",
        "ar": "وضوء",
        "en": "A form of ablution"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Iddah tana da lokuta da hukunce-hukunce daban-daban bisa yanayin mace.",
      "ar": "للعدة مدد وأحكام تختلف بحسب حال المرأة.",
      "en": "‘Iddah has different durations and rulings depending on the woman’s circumstances."
    }
  },
  {
    "cat": 2,
    "q": {
      "ha": "Menene ma'anar Sawm?",
      "ar": "ما معنى الصوم؟",
      "en": "What does sawm mean?"
    },
    "a": [
      {
        "ha": "Kamewa daga abubuwan da ke karya azumi da niyya a lokacinsa",
        "ar": "الإمساك بنية عن المفطرات في زمن مخصوص",
        "en": "Refraining with intention from invalidators during its prescribed time"
      },
      {
        "ha": "Tafiya mai nisa",
        "ar": "السفر الطويل",
        "en": "Long-distance travel"
      },
      {
        "ha": "Bayar da zakka",
        "ar": "إخراج الزكاة",
        "en": "Paying zakah"
      },
      {
        "ha": "Karatun littafi",
        "ar": "قراءة كتاب",
        "en": "Reading a book"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Sawm ibada ce ta kamewa daga abubuwan da ke karya azumi bisa sharudda.",
      "ar": "الصوم عبادة إمساك عن المفطرات بشروطه.",
      "en": "Sawm is worship through abstaining from fasting invalidators under its conditions."
    }
  },
  {
    "cat": 2,
    "q": {
      "ha": "Wace ibada ce ake yi ta hanyar zagaya Ka'aba sau bakwai?",
      "ar": "أي عبادة تكون بالطواف حول الكعبة سبعة أشواط؟",
      "en": "Which act of worship involves circling the Ka‘bah seven times?"
    },
    "a": [
      {
        "ha": "Tawafi",
        "ar": "الطواف",
        "en": "Tawaf"
      },
      {
        "ha": "Sa'i",
        "ar": "السعي",
        "en": "Sa‘i"
      },
      {
        "ha": "Rami",
        "ar": "الرمي",
        "en": "Ramy"
      },
      {
        "ha": "Wuquf",
        "ar": "الوقوف",
        "en": "Wuquf"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Tawafi shi ne zagaya Ka'aba sau bakwai a ibadar da aka shar'anta.",
      "ar": "الطواف هو الدوران حول الكعبة سبعة أشواط في النسك.",
      "en": "Tawaf is circling the Ka‘bah seven times as prescribed in the pilgrimage rites."
    }
  },
  {
    "cat": 2,
    "q": {
      "ha": "Menene Sa'i a aikin Hajji ko Umrah?",
      "ar": "ما السعي في الحج أو العمرة؟",
      "en": "What is sa‘i in Hajj or Umrah?"
    },
    "a": [
      {
        "ha": "Tafiya tsakanin Safa da Marwa",
        "ar": "المشي بين الصفا والمروة",
        "en": "Walking between Safa and Marwah"
      },
      {
        "ha": "Zagaya Ka'aba",
        "ar": "الطواف حول الكعبة",
        "en": "Circling the Ka‘bah"
      },
      {
        "ha": "Tsayuwa a Arafat",
        "ar": "الوقوف بعرفة",
        "en": "Standing at Arafat"
      },
      {
        "ha": "Jifan Jamrah kawai",
        "ar": "رمي الجمرات فقط",
        "en": "Stoning the pillars only"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Sa'i shi ne tafiya tsakanin tsaunukan Safa da Marwa sau bakwai.",
      "ar": "السعي هو المشي بين الصفا والمروة سبعة أشواط.",
      "en": "Sa‘i is walking between Safa and Marwah seven times."
    }
  },
  {
    "cat": 2,
    "q": {
      "ha": "Wane abu ne yake daga cikin sharuddan sallah?",
      "ar": "أي أمر من شروط الصلاة؟",
      "en": "Which of these is a condition for prayer?"
    },
    "a": [
      {
        "ha": "Shigar lokacin sallah",
        "ar": "دخول وقت الصلاة",
        "en": "The prayer time has begun"
      },
      {
        "ha": "Cin abinci kafin sallah",
        "ar": "الأكل قبل الصلاة",
        "en": "Eating before prayer"
      },
      {
        "ha": "Sanya tufafi masu launi ɗaya",
        "ar": "لبس لون واحد",
        "en": "Wearing one color"
      },
      {
        "ha": "Yin tafiya kafin sallah",
        "ar": "السفر قبل الصلاة",
        "en": "Travelling before prayer"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Shigar lokacin sallah yana daga cikin sharuddan ingancin sallah.",
      "ar": "دخول الوقت من شروط صحة الصلاة.",
      "en": "The beginning of the prescribed time is a condition for a valid prayer."
    }
  },
  {
    "cat": 3,
    "q": {
      "ha": "Me ya sa Allah Ya halicci aljanu da mutane bisa ayar Alƙur'ani?",
      "ar": "لماذا خلق الله الجن والإنس بحسب القرآن؟",
      "en": "According to the Qur’an, why did Allah create jinn and humankind?"
    },
    "a": [
      {
        "ha": "Domin su bauta Masa",
        "ar": "ليعبدوه",
        "en": "To worship Him"
      },
      {
        "ha": "Domin su tara dukiya kawai",
        "ar": "ليجمعوا المال فقط",
        "en": "Only to gather wealth"
      },
      {
        "ha": "Domin su yi gasa",
        "ar": "ليتنافسوا",
        "en": "To compete"
      },
      {
        "ha": "Domin su yi tafiya",
        "ar": "ليسافروا",
        "en": "To travel"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Surat Adh-Dhariyat 51:56 ta bayyana cewa an halicce su ne domin ibada.",
      "ar": "تذكر سورة الذاريات ٥١:٥٦ أنهم خُلقوا للعبادة.",
      "en": "Surah Adh-Dhariyat 51:56 states they were created to worship Allah."
    }
  },
  {
    "cat": 3,
    "q": {
      "ha": "Wace kalma ce take nuna shaidar kadaita Allah?",
      "ar": "ما الكلمة التي تدل على شهادة التوحيد؟",
      "en": "Which statement expresses the testimony of Allah’s oneness?"
    },
    "a": [
      {
        "ha": "La ilaha illallah",
        "ar": "لا إله إلا الله",
        "en": "La ilaha illallah"
      },
      {
        "ha": "Subhanallah",
        "ar": "سبحان الله",
        "en": "Subhanallah"
      },
      {
        "ha": "Alhamdulillah",
        "ar": "الحمد لله",
        "en": "Alhamdulillah"
      },
      {
        "ha": "Allahu Akbar",
        "ar": "الله أكبر",
        "en": "Allahu Akbar"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "La ilaha illallah tana tabbatar da cewa babu abin bautawa da gaskiya sai Allah.",
      "ar": "لا إله إلا الله تعني أنه لا معبود بحق إلا الله.",
      "en": "La ilaha illallah means none has the right to be worshipped except Allah."
    }
  },
  {
    "cat": 3,
    "q": {
      "ha": "Menene kishiyar Tauhidi?",
      "ar": "ما ضد التوحيد؟",
      "en": "What is the opposite of Tawhid?"
    },
    "a": [
      {
        "ha": "Shirka",
        "ar": "الشرك",
        "en": "Shirk"
      },
      {
        "ha": "Ikhlasi",
        "ar": "الإخلاص",
        "en": "Sincerity"
      },
      {
        "ha": "Tawakkali",
        "ar": "التوكل",
        "en": "Reliance on Allah"
      },
      {
        "ha": "Adalci",
        "ar": "العدل",
        "en": "Justice"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Shirka ita ce haɗa wani da Allah a abin da ya kebanta da Shi.",
      "ar": "الشرك هو جعل شريك لله فيما يختص به.",
      "en": "Shirk is associating partners with Allah in what is uniquely His."
    }
  },
  {
    "cat": 3,
    "q": {
      "ha": "Wace sura ce ta bayyana kadaitakar Allah a sarari?",
      "ar": "أي سورة بيّنت وحدانية الله بوضوح؟",
      "en": "Which surah clearly explains the oneness of Allah?"
    },
    "a": [
      {
        "ha": "Al-Ikhlas",
        "ar": "سورة الإخلاص",
        "en": "Al-Ikhlas"
      },
      {
        "ha": "Al-Fil",
        "ar": "سورة الفيل",
        "en": "Al-Fil"
      },
      {
        "ha": "Al-Masad",
        "ar": "سورة المسد",
        "en": "Al-Masad"
      },
      {
        "ha": "Quraysh",
        "ar": "سورة قريش",
        "en": "Quraysh"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Suratul Ikhlas ta bayyana cewa Allah ɗaya ne kuma ba Shi da tamka.",
      "ar": "تبيّن سورة الإخلاص أن الله أحد وليس له مثيل.",
      "en": "Surah Al-Ikhlas states that Allah is One and has no equal."
    }
  },
  {
    "cat": 3,
    "q": {
      "ha": "Wane suna ne daga cikin sunayen Allah mai nuna yalwar rahama?",
      "ar": "أي اسم من أسماء الله يدل على سعة الرحمة؟",
      "en": "Which name of Allah indicates vast mercy?"
    },
    "a": [
      {
        "ha": "Ar-Rahman",
        "ar": "الرحمن",
        "en": "Ar-Rahman"
      },
      {
        "ha": "Al-Jabbar",
        "ar": "الجبار",
        "en": "Al-Jabbar"
      },
      {
        "ha": "Al-Malik",
        "ar": "الملك",
        "en": "Al-Malik"
      },
      {
        "ha": "Al-Quddus",
        "ar": "القدوس",
        "en": "Al-Quddus"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Ar-Rahman yana daga cikin sunayen Allah masu nuna rahamarsa mai yalwa.",
      "ar": "الرحمن من أسماء الله الدالة على سعة رحمته.",
      "en": "Ar-Rahman is a name of Allah indicating His vast mercy."
    }
  },
  {
    "cat": 3,
    "q": {
      "ha": "Menene Asma'ul Husna?",
      "ar": "ما الأسماء الحسنى؟",
      "en": "What are Asma’ul Husna?"
    },
    "a": [
      {
        "ha": "Sunayen Allah mafi kyau",
        "ar": "أسماء الله الحسنى",
        "en": "The Most Beautiful Names of Allah"
      },
      {
        "ha": "Sunayen mala'iku",
        "ar": "أسماء الملائكة",
        "en": "Names of angels"
      },
      {
        "ha": "Sunayen annabawa kawai",
        "ar": "أسماء الأنبياء فقط",
        "en": "Only names of prophets"
      },
      {
        "ha": "Sunayen garuruwa",
        "ar": "أسماء المدن",
        "en": "Names of cities"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Asma'ul Husna su ne sunayen Allah masu kyau da girma.",
      "ar": "الأسماء الحسنى هي أسماء الله الجميلة العظيمة.",
      "en": "Asma’ul Husna are the beautiful and exalted names of Allah."
    }
  },
  {
    "cat": 3,
    "q": {
      "ha": "Menene Tawakkul?",
      "ar": "ما التوكل؟",
      "en": "What is tawakkul?"
    },
    "a": [
      {
        "ha": "Dogaro ga Allah tare da bin hanyoyin da suka dace",
        "ar": "اعتماد القلب على الله مع فعل الأسباب المشروعة",
        "en": "Relying on Allah while taking appropriate means"
      },
      {
        "ha": "Barin duk wani ƙoƙari",
        "ar": "ترك كل عمل",
        "en": "Abandoning all effort"
      },
      {
        "ha": "Dogaro da dukiya kawai",
        "ar": "الاعتماد على المال فقط",
        "en": "Relying only on wealth"
      },
      {
        "ha": "Tsoron mutane kawai",
        "ar": "الخوف من الناس فقط",
        "en": "Fearing people only"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Tawakkul ya haɗa dogaro ga Allah da yin abin da ya dace.",
      "ar": "التوكل يجمع الاعتماد على الله مع فعل الأسباب.",
      "en": "Tawakkul combines reliance on Allah with taking proper means."
    }
  },
  {
    "cat": 3,
    "q": {
      "ha": "Wane mala'ika ne ya kawo wahayi ga Annabawa?",
      "ar": "أي ملك كان ينزل بالوحي على الأنبياء؟",
      "en": "Which angel brought revelation to the Prophets?"
    },
    "a": [
      {
        "ha": "Jibril",
        "ar": "جبريل",
        "en": "Jibril"
      },
      {
        "ha": "Mikail",
        "ar": "ميكائيل",
        "en": "Mikail"
      },
      {
        "ha": "Israfil",
        "ar": "إسرافيل",
        "en": "Israfil"
      },
      {
        "ha": "Malakul Maut",
        "ar": "ملك الموت",
        "en": "Angel of Death"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Jibril عليه السلام shi ne mala'ikan da ya kawo wahayi ga Annabawa.",
      "ar": "جبريل عليه السلام هو الملك الذي نزل بالوحي على الأنبياء.",
      "en": "Jibril is the angel who brought revelation to the Prophets."
    }
  },
  {
    "cat": 3,
    "q": {
      "ha": "Wane abu ne Allah Ya san shi gaba ɗaya?",
      "ar": "ما الأمر الذي يعلمه الله علمًا كاملًا؟",
      "en": "What does Allah know completely?"
    },
    "a": [
      {
        "ha": "Abubuwan da suka ɓoye da bayyane",
        "ar": "الغيب والشهادة",
        "en": "The unseen and the seen"
      },
      {
        "ha": "Abin da mutane suka rubuta kawai",
        "ar": "ما كتبه الناس فقط",
        "en": "Only what people write"
      },
      {
        "ha": "Abin da ke faruwa a gari ɗaya kawai",
        "ar": "ما يحدث في مدينة واحدة فقط",
        "en": "Only what happens in one city"
      },
      {
        "ha": "Abubuwan da suka gabata kawai",
        "ar": "الماضي فقط",
        "en": "Only the past"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Ilimin Allah ya game dukkan abubuwa, na ɓoye da na bayyane.",
      "ar": "علم الله محيط بكل شيء، بالغيب والشهادة.",
      "en": "Allah’s knowledge encompasses everything, seen and unseen."
    }
  },
  {
    "cat": 3,
    "q": {
      "ha": "Wace aya ce ta bayyana cewa babu wani abu kamarsa?",
      "ar": "أي آية تقرر أنه ليس كمثله شيء؟",
      "en": "Which verse states that nothing is like Him?"
    },
    "a": [
      {
        "ha": "Ash-Shura 42:11",
        "ar": "الشورى ٤٢:١١",
        "en": "Ash-Shura 42:11"
      },
      {
        "ha": "Al-Fil 105:1",
        "ar": "الفيل ١٠٥:١",
        "en": "Al-Fil 105:1"
      },
      {
        "ha": "Al-Kawthar 108:1",
        "ar": "الكوثر ١٠٨:١",
        "en": "Al-Kawthar 108:1"
      },
      {
        "ha": "Al-Asr 103:1",
        "ar": "العصر ١٠٣:١",
        "en": "Al-Asr 103:1"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "A cikin Ash-Shura 42:11 Allah Ya ce babu wani abu kamarsa.",
      "ar": "في الشورى ٤٢:١١ قال الله: ليس كمثله شيء.",
      "en": "Ash-Shura 42:11 states that nothing is like Allah."
    }
  },
  {
    "cat": 3,
    "q": {
      "ha": "Wane ne ya cancanci a bauta Masa shi kaɗai?",
      "ar": "من المستحق للعبادة وحده؟",
      "en": "Who alone deserves worship?"
    },
    "a": [
      {
        "ha": "Allah",
        "ar": "الله",
        "en": "Allah"
      },
      {
        "ha": "Mala'iku",
        "ar": "الملائكة",
        "en": "Angels"
      },
      {
        "ha": "Annabawa",
        "ar": "الأنبياء",
        "en": "Prophets"
      },
      {
        "ha": "Taurari",
        "ar": "النجوم",
        "en": "Stars"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Bauta ta gaskiya ta Allah ce kaɗai.",
      "ar": "العبادة حق لله وحده.",
      "en": "True worship belongs to Allah alone."
    }
  },
  {
    "cat": 3,
    "q": {
      "ha": "Menene ma'anar Rububiyyah a tauhidi?",
      "ar": "ما معنى توحيد الربوبية؟",
      "en": "What does Tawhid al-Rububiyyah mean?"
    },
    "a": [
      {
        "ha": "Kadaita Allah a ayyukanSa na Ubangijintaka",
        "ar": "إفراد الله بأفعاله كالخلق والرزق والتدبير",
        "en": "Affirming Allah alone in His acts of lordship"
      },
      {
        "ha": "Kadaita mutum a mulki",
        "ar": "إفراد الإنسان بالملك",
        "en": "Making a person alone in kingship"
      },
      {
        "ha": "Bautar mala'iku",
        "ar": "عبادة الملائكة",
        "en": "Worshipping angels"
      },
      {
        "ha": "Sanin tarihi",
        "ar": "معرفة التاريخ",
        "en": "Knowing history"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Rububiyyah ta tabbatar da cewa Allah ne Mahalicci, Mai azurtawa kuma Mai gudanar da al'amura.",
      "ar": "توحيد الربوبية إفراد الله بالخلق والرزق والتدبير.",
      "en": "It affirms Allah alone as Creator, Provider, and Disposer of affairs."
    }
  },
  {
    "cat": 3,
    "q": {
      "ha": "Menene Uluhiyyah a tauhidi?",
      "ar": "ما معنى توحيد الألوهية؟",
      "en": "What does Tawhid al-Uluhiyyah mean?"
    },
    "a": [
      {
        "ha": "Kadaita Allah da ibada",
        "ar": "إفراد الله بالعبادة",
        "en": "Devoting worship exclusively to Allah"
      },
      {
        "ha": "Sanin sunayen garuruwa",
        "ar": "معرفة أسماء المدن",
        "en": "Knowing city names"
      },
      {
        "ha": "Bautar mutane",
        "ar": "عبادة البشر",
        "en": "Worshipping people"
      },
      {
        "ha": "Tara dukiya",
        "ar": "جمع المال",
        "en": "Gathering wealth"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Uluhiyyah tana nufin ware Allah da dukkan nau'o'in ibada.",
      "ar": "توحيد الألوهية هو إفراد الله بجميع أنواع العبادة.",
      "en": "It means directing all acts of worship exclusively to Allah."
    }
  },
  {
    "cat": 3,
    "q": {
      "ha": "Wane abu ne ake kira Ikhlasi a ibada?",
      "ar": "ما الإخلاص في العبادة؟",
      "en": "What is sincerity in worship?"
    },
    "a": [
      {
        "ha": "Yin ibada domin Allah kaɗai",
        "ar": "أن تكون العبادة لله وحده",
        "en": "Worshipping sincerely for Allah alone"
      },
      {
        "ha": "Yin ibada domin yabo",
        "ar": "العبادة طلبًا للمدح",
        "en": "Worshipping to receive praise"
      },
      {
        "ha": "Yin ibada domin dukiya",
        "ar": "العبادة طلبًا للمال",
        "en": "Worshipping for wealth"
      },
      {
        "ha": "Yin ibada domin suna",
        "ar": "العبادة طلبًا للشهرة",
        "en": "Worshipping for fame"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Ikhlasi shi ne nufin yardar Allah da ibada, ba neman yabon mutane ba.",
      "ar": "الإخلاص قصد وجه الله بالعبادة لا طلب مدح الناس.",
      "en": "Sincerity means seeking Allah’s pleasure through worship, not people’s praise."
    }
  },
  {
    "cat": 3,
    "q": {
      "ha": "Wane abu ne ya kamata musulmi ya yi idan yana neman taimako a abin da Allah kaɗai ke iya yi?",
      "ar": "ماذا يفعل المسلم إذا طلب العون فيما لا يقدر عليه إلا الله؟",
      "en": "What should a Muslim do when seeking help in matters only Allah can do?"
    },
    "a": [
      {
        "ha": "Ya roƙi Allah",
        "ar": "يدعو الله",
        "en": "Call upon Allah"
      },
      {
        "ha": "Ya roƙi taurari",
        "ar": "يدعو النجوم",
        "en": "Call upon stars"
      },
      {
        "ha": "Ya roƙi gumaka",
        "ar": "يدعو الأصنام",
        "en": "Call upon idols"
      },
      {
        "ha": "Ya roƙi matattu",
        "ar": "يدعو الأموات",
        "en": "Call upon the dead"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "A cikin abubuwan da suka kebanta da ikon Allah, musulmi yana roƙon Allah kaɗai.",
      "ar": "فيما يختص بقدرة الله يدعو المسلم الله وحده.",
      "en": "For matters exclusive to Allah’s power, a Muslim calls upon Allah alone."
    }
  },
  {
    "cat": 3,
    "q": {
      "ha": "Wane abu ne Allah Ya halitta bisa ikonsa?",
      "ar": "ما الذي خلقه الله بقدرته؟",
      "en": "What did Allah create by His power?"
    },
    "a": [
      {
        "ha": "Dukkan halittu",
        "ar": "جميع المخلوقات",
        "en": "All creation"
      },
      {
        "ha": "Mutane kawai",
        "ar": "البشر فقط",
        "en": "Humans only"
      },
      {
        "ha": "Tekuna kawai",
        "ar": "البحار فقط",
        "en": "Seas only"
      },
      {
        "ha": "Taurari kawai",
        "ar": "النجوم فقط",
        "en": "Stars only"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Allah ne Mahaliccin dukkan halittu.",
      "ar": "الله خالق جميع المخلوقات.",
      "en": "Allah is the Creator of all creation."
    }
  },
  {
    "cat": 3,
    "q": {
      "ha": "Wace magana ce ta dace game da siffofin Allah?",
      "ar": "ما العبارة الصحيحة في صفات الله؟",
      "en": "Which statement is correct about Allah’s attributes?"
    },
    "a": [
      {
        "ha": "Mun tabbatar da abin da ya zo a wahayi ba tare da kamanta Shi da halitta ba",
        "ar": "نثبت ما ورد في الوحي بلا تشبيه بالخَلْق",
        "en": "We affirm what revelation states without likening Him to creation"
      },
      {
        "ha": "Muna kwatanta Allah da mutane",
        "ar": "نشبّه الله بالبشر",
        "en": "We compare Allah to humans"
      },
      {
        "ha": "Muna musanta dukkan sunayenSa",
        "ar": "ننفي جميع أسمائه",
        "en": "We deny all His names"
      },
      {
        "ha": "Muna ƙirƙirar siffofi daga tunaninmu",
        "ar": "نخترع صفات من عندنا",
        "en": "We invent attributes from our imagination"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Musulmi yana girmama abin da wahayi ya tabbatar wa Allah, ba tare da kamanta Shi da halitta ba.",
      "ar": "يثبت المسلم ما أثبته الوحي لله دون تشبيه بالمخلوقين.",
      "en": "A Muslim affirms what revelation establishes for Allah without likening Him to creation."
    }
  },
  {
    "cat": 3,
    "q": {
      "ha": "Wane suna ne Allah Ya bayyana da shi a matsayin Mai Mulki?",
      "ar": "أي اسم من أسماء الله يدل على الملك؟",
      "en": "Which name of Allah means The King?"
    },
    "a": [
      {
        "ha": "Al-Malik",
        "ar": "الملك",
        "en": "Al-Malik"
      },
      {
        "ha": "Al-Ghafur",
        "ar": "الغفور",
        "en": "Al-Ghafur"
      },
      {
        "ha": "As-Sami'",
        "ar": "السميع",
        "en": "As-Sami‘"
      },
      {
        "ha": "Al-Basir",
        "ar": "البصير",
        "en": "Al-Basir"
      }
    ],
    "correct": 0,
    "why": {
      "ha": "Al-Malik yana nufin Mai Mulki na gaskiya.",
      "ar": "الملك يعني صاحب الملك الحقيقي.",
      "en": "Al-Malik means the true King and Sovereign."
    }
  }
];
questions.push(...additionalQuestions);
// Keep the published quiz balanced: exactly 20 questions in each of 5 categories.
for (let category = 0; category < 5; category++) {
  const categoryQuestions = questions.filter(q => q.cat === category).slice(0, 20);
  for (let i = questions.length - 1; i >= 0; i--) {
    if (questions[i].cat === category) questions.splice(i, 1);
  }
  questions.push(...categoryQuestions);
}

let lang = "ha", selectedCategory = 0, currentQuestions = [], currentIndex = 0, score = 0, answered = false;
const $ = id => document.getElementById(id);
const screens = ["home-screen","quiz-screen","result-screen"];
const showScreen = id => screens.forEach(s => $(s).classList.toggle("hidden", s !== id));
const tr = () => translations[lang];

function setLanguage(value) {
  lang = value;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  const t = tr();
  $("welcome-eyebrow").textContent=t.eyebrow; $("welcome-title").textContent=t.welcome;
  $("welcome-copy").textContent=t.intro; $("start-button").textContent=t.start;
  $("choose-eyebrow").textContent=t.choose; $("categories-title").textContent=t.categories;
  $("question-count").textContent=t.count; $("note-title").textContent=t.noteTitle;
  $("note-copy").textContent=t.note; $("back-label").textContent=t.back;
  $("question-eyebrow").textContent=t.question; $("next-button").textContent=t.next;
  $("result-eyebrow").textContent=t.done; $("result-title").textContent=t.result;
  $("points-label").textContent=t.points; $("retry-button").textContent=t.retry;
  $("home-button").textContent=t.home; $("footer-caption").textContent =
    lang==="ha" ? "Koyo • Gwaji • Ci gaba" : lang==="ar" ? "تعلّم • اختبر • تقدّم" : "Learn • Quiz • Grow";
  renderCategories();
  if (!$("quiz-screen").classList.contains("hidden") && currentQuestions.length) renderQuestion();
}
function renderCategories() {
  const grid=$("category-grid"); grid.innerHTML="";
  tr().categoriesList.forEach((c,i)=>{
    const b=document.createElement("button"); b.className="category";
    b.innerHTML=`<span class="category-icon" aria-hidden="true">${c[1]}</span><span><strong>${c[0]}</strong><small>${c[2]}</small></span>`;
    b.addEventListener("click",()=>startQuiz(i)); grid.appendChild(b);
  });
}
function startQuiz(category) {
  selectedCategory=category; currentQuestions=questions.filter(q=>q.cat===category);
  currentIndex=0; score=0; answered=false; showScreen("quiz-screen"); renderQuestion();
}
function renderQuestion() {
  const q=currentQuestions[currentIndex], t=tr();
  $("quiz-category").textContent=t.categoriesList[selectedCategory][0];
  $("question-number").textContent=`${t.labels[0]} ${currentIndex+1}/${currentQuestions.length}`;
  $("score-label").textContent=`${t.labels[1]}: ${score}`;
  $("progress-fill").style.width=`${(currentIndex/currentQuestions.length)*100}%`;
  $("question-text").textContent=q.q[lang];
  $("feedback").classList.add("hidden"); $("next-button").classList.add("hidden");
  $("answers").innerHTML=""; answered=false;
  q.a.forEach((answer,i)=>{
    const b=document.createElement("button"); b.className="answer"; b.textContent=answer[lang];
    b.addEventListener("click",()=>chooseAnswer(i)); $("answers").appendChild(b);
  });
}
function chooseAnswer(index) {
  if(answered) return; answered=true;
  const q=currentQuestions[currentIndex], t=tr(), buttons=[...$("answers").children];
  buttons.forEach((b,i)=>{ b.disabled=true; if(i===q.correct)b.classList.add("correct"); else if(i===index)b.classList.add("incorrect"); });
  const isCorrect=index===q.correct; if(isCorrect) score++;
  $("score-label").textContent=`${t.labels[1]}: ${score}`;
  const fb=$("feedback"); fb.textContent=`${isCorrect?t.correct:t.wrong+" "+q.a[q.correct][lang]} ${q.why[lang]}`;
  fb.classList.remove("hidden"); $("next-button").classList.remove("hidden");
}
function nextQuestion() {
  currentIndex++;
  if(currentIndex<currentQuestions.length) renderQuestion(); else showResults();
}
function showResults() {
  showScreen("result-screen");
  const total=currentQuestions.length;
  $("final-score").textContent=`${score}/${total}`;
  $("result-copy").textContent=tr().final.replace("{score}",score).replace("{total}",total);
  $("result-message").textContent=tr().great;
  $("progress-fill").style.width="100%";
}
$("language").addEventListener("change",e=>setLanguage(e.target.value));
$("start-button").addEventListener("click",()=>startQuiz(0));
$("back-button").addEventListener("click",()=>showScreen("home-screen"));
$("next-button").addEventListener("click",nextQuestion);
$("retry-button").addEventListener("click",()=>startQuiz(selectedCategory));
$("home-button").addEventListener("click",()=>showScreen("home-screen"));
$("year").textContent=new Date().getFullYear();
setLanguage("ha");
if ("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
