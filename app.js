const translations = {
  ha: {
    eyebrow:"ILIMI TA HANYAR TAMBAYA", welcome:"Barka da zuwa Musulunci Quiz",
    intro:"Gwada iliminka, ka koyi sabbin abubuwa, ka kuma inganta fahimtarka ta hanyar tambayoyi.",
    start:"Fara wasa", choose:"KA ZABI RUKUNI", categories:"Rukunin ilimi", count:"10 tambayoyi",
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
    start:"ابدأ", choose:"اختر القسم", categories:"أقسام المعرفة", count:"10 أسئلة",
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
    start:"Start quiz", choose:"CHOOSE A CATEGORY", categories:"Knowledge categories", count:"10 questions",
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
    {ha:"Annabi Dawud (AS)",ar:"النبي داود عليه السلام",en:"Prophet Dawud (AS)"}], correct:0, why:{ha:"Annabi Ibrahim (AS) an san shi da Khalilullah.",ar:"النبي إبراهيم عليه السلام هو المعروف بخليل الله.",en:"Prophet Ibrahim (AS) is known as the close friend of Allah."}}
];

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
