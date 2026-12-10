// All text on the site's pages, in English and Arabic.
const STRINGS = {
  en: {
    appTitle: "Clean Al Dhafra",
    brandTwoLines: "Clean\nAl Dhafra",
    navHome: "Home", navReport: "Report", navMap: "Map",
    search: "Search", login: "Login",
    otherLanguage: "العربية", languageTooltip: "Switch to Arabic",
    heroTagline: "Together for a Cleaner,\nGreener Tomorrow",
    heroBody: "Report pollution, protect marine life, and help keep Al Dhafra’s natural beauty alive.",
    pollutionTitle: "Pollution Detection & Reporting",
    pollutionBody: "Find and report waste or pollution across Al Dhafra — beaches, deserts, and public areas.",
    reportNow: "Report Now",
    wildlifeTitle: "Marine Life Watch",
    wildlifeBody: "Spot and report marine wildlife, such as sea turtles, and help protect our ocean ecosystem.",
    shareSighting: "Share a Sighting",
    stepsTitle: "Snap, detect, protect: a photo becomes a report",
    stepsSubtitle: "How a report reaches the right team in under a minute.",
    step1Title: "Snap", step1Body: "Take a photo of litter, pollution or a stranded sea animal.",
    step2Title: "Detect", step2Body: "AI identifies the issue, rates how serious it is and pins it on the map.",
    step3Title: "Respond", step3Body: "The right team (waste, wildlife rescue or the authority) gets it, and you can follow its progress.",
    bannerTitle: "Together for a Sustainable Al Dhafra",
    bannerBody: "Let’s keep our beaches, marine life and natural spaces clean and healthy for future generations.",
    learnMore: "Learn More", aboutPage: "About Clean Al Dhafra",
    valueEnvironment: "Cleaner Environment", valueEnvironmentBody: "Less plastic on our beaches and seas",
    valueWildlife: "Protected Wildlife", valueWildlifeBody: "Faster help for turtles, dugongs and birds",
    valueCommunity: "Community Action", valueCommunityBody: "Clean-ups and volunteers across Al Mirfa",
    valueGreener: "A Greener Al Dhafra", valueGreenerBody: "Healthy mangroves and coastlines for the future",
    teamCredit: "Built by Team Beyond Binary for Tatweer Hackathon",
    comingSoon: f => `${f} is coming soon.`,
    mainPage: "Main page",
    // Pollution page
    pollutionPage: "Pollution", pollutionEyebrow: "Pollution",
    pollutionHeroTitle: "Keep Al Dhafra’s beaches and deserts clean",
    pollutionHeroBody: "Spotted litter, an oil slick or illegal dumping? Report it in a minute and it goes straight to the team that can clear it.",
    pollutionReportCta: "Report pollution", viewMap: "View the map",
    pollutionWhatTitle: "What you can report",
    pollutionWhatSub: "Anything that harms our coast, desert or public spaces.",
    pTypePlastic: "Plastic & litter", pTypePlasticBody: "Bottles, bags, nets and other waste on beaches or in the water.",
    pTypeOil: "Oil or chemical spills", pTypeOilBody: "Slicks on the water, tar balls on the sand or strange smells.",
    pTypeDumping: "Illegal dumping", pTypeDumpingBody: "Building waste, tyres or rubbish left in the desert or by roads.",
    pTypeOther: "Other hazards", pTypeOtherBody: "Broken glass, burning waste or anything else that looks unsafe.",
    pollutionReportTitle: "Report pollution",
    pollutionReportSub: "Add a photo and where it is. Our AI sorts it and sends it to the right team.",
    fieldType: "What did you find?", fieldPhoto: "Photo", fieldLocation: "Where is it?",
    fieldLocationPh: "e.g. Al Mirfa public beach, near the pier",
    useLocation: "Use my location", locating: "Finding your location…", locationFailed: "Couldn’t get your location. Please type it instead.",
    fieldDetails: "Details (optional)", fieldDetailsPh: "Anything that helps the team find or deal with it",
    sendReport: "Send report",
    reportNotSent: "Thank you! Sending reports goes live soon, so this one was not sent yet.",
    pollutionMapTitle: "Pollution map",
    pollutionMapSub: "Reports will be pinned here once reporting goes live.",
    legendNew: "New report", legendProgress: "Being cleaned", legendDone: "Cleared",
    // Wildlife page
    wildlifePage: "Wildlife", wildlifeEyebrow: "Marine wildlife",
    wildlifeHeroTitle: "Help protect Al Dhafra’s marine life",
    wildlifeHeroBody: "Seen a sea turtle, a dugong or a stranded animal? Share the sighting so experts can track and protect them.",
    wildlifeReportCta: "Share a sighting",
    wildlifeWhatTitle: "Who lives on our coast",
    wildlifeWhatSub: "Every sighting helps researchers and rescue teams.",
    wTurtle: "Sea turtles", wTurtleBody: "Green and hawksbill turtles feed and nest along Al Dhafra’s shore.",
    wDugong: "Dugongs", wDugongBody: "The Gulf is home to one of the world’s largest dugong populations.",
    wDolphin: "Dolphins", wDolphinBody: "Humpback and bottlenose dolphins are often seen near the coast.",
    wBird: "Seabirds", wBirdBody: "Flamingos, herons and terns gather around the mangroves.",
    wildlifeNote: "If an animal is injured or stranded, keep your distance, don’t push it back into the sea, and report it right away.",
    wildlifeReportTitle: "Share a sighting",
    wildlifeReportSub: "Tell us what you saw and where. Injured animals go straight to the rescue team.",
    fieldSpecies: "Which animal?", fieldCondition: "How is it?",
    cHealthy: "Healthy", cInjured: "Injured", cStranded: "Stranded on the beach", cDead: "Dead",
    wOther: "Other / not sure",
    wildlifeMapTitle: "Wildlife map",
    wildlifeMapSub: "Sightings will be pinned here once sharing goes live.",
    legendSighting: "Sighting", legendRescue: "Needs rescue",
    choose: "Choose…",
  },
  ar: {
    appTitle: "الظفرة النظيفة",
    brandTwoLines: "الظفرة\nالنظيفة",
    navHome: "الرئيسية", navReport: "الإبلاغ", navMap: "الخريطة",
    search: "البحث", login: "تسجيل الدخول",
    otherLanguage: "English", languageTooltip: "التبديل إلى الإنجليزية",
    heroTagline: "معاً من أجل غدٍ أنظف\nوأكثر اخضراراً",
    heroBody: "أبلغ عن التلوث، واحمِ الحياة البحرية، وساعد في الحفاظ على جمال الظفرة الطبيعي.",
    pollutionTitle: "رصد التلوث والإبلاغ عنه",
    pollutionBody: "اكتشف النفايات أو التلوث في أنحاء الظفرة وأبلغ عنها — على الشواطئ وفي الصحراء والأماكن العامة.",
    reportNow: "أبلغ الآن",
    wildlifeTitle: "رصد الحياة البحرية",
    wildlifeBody: "شاهد الكائنات البحرية مثل السلاحف وأبلغ عنها، وساعد في حماية نظامنا البيئي البحري.",
    shareSighting: "شارك مشاهدة",
    stepsTitle: "التقط، اكتشف، احمِ: صورة تتحول إلى بلاغ",
    stepsSubtitle: "كيف يصل البلاغ إلى الفريق المختص في أقل من دقيقة.",
    step1Title: "التقط", step1Body: "صوّر النفايات أو التلوث أو حيواناً بحرياً عالقاً.",
    step2Title: "اكتشف", step2Body: "يتعرّف الذكاء الاصطناعي على المشكلة ويقدّر خطورتها ويضعها على الخريطة.",
    step3Title: "استجب", step3Body: "يصل البلاغ إلى الفريق المختص (النفايات أو إنقاذ الحياة البحرية أو الجهة المعنية) وتتابع تقدّمه.",
    bannerTitle: "معاً من أجل ظفرة مستدامة",
    bannerBody: "لنحافظ على شواطئنا وحياتنا البحرية ومساحاتنا الطبيعية نظيفة وصحية للأجيال القادمة.",
    learnMore: "اعرف المزيد", aboutPage: "عن الظفرة النظيفة",
    valueEnvironment: "بيئة أنظف", valueEnvironmentBody: "بلاستيك أقل على شواطئنا وفي بحارنا",
    valueWildlife: "حياة برية محمية", valueWildlifeBody: "مساعدة أسرع للسلاحف وأبقار البحر والطيور",
    valueCommunity: "عمل مجتمعي", valueCommunityBody: "حملات تنظيف ومتطوعون في أنحاء المرفأ",
    valueGreener: "ظفرة أكثر اخضراراً", valueGreenerBody: "أشجار قرم وسواحل صحية للمستقبل",
    teamCredit: "من تطوير فريق Beyond Binary لهاكاثون تطوير",
    comingSoon: f => `${f}: قريباً.`,
    mainPage: "الصفحة الرئيسية",
    // صفحة التلوث
    pollutionPage: "التلوث", pollutionEyebrow: "التلوث",
    pollutionHeroTitle: "لنحافظ على نظافة شواطئ الظفرة وصحرائها",
    pollutionHeroBody: "رأيت نفايات أو بقعة نفط أو رمياً غير قانوني للمخلفات؟ أبلغ عنها في دقيقة ليصل البلاغ مباشرة إلى الفريق القادر على إزالتها.",
    pollutionReportCta: "أبلغ عن تلوث", viewMap: "عرض الخريطة",
    pollutionWhatTitle: "ما الذي يمكنك الإبلاغ عنه",
    pollutionWhatSub: "كل ما يضر بساحلنا أو صحرائنا أو أماكننا العامة.",
    pTypePlastic: "البلاستيك والنفايات", pTypePlasticBody: "قوارير وأكياس وشباك ونفايات أخرى على الشواطئ أو في الماء.",
    pTypeOil: "تسرب النفط أو المواد الكيميائية", pTypeOilBody: "بقع على سطح الماء أو كتل قار على الرمال أو روائح غريبة.",
    pTypeDumping: "الرمي غير القانوني", pTypeDumpingBody: "مخلفات بناء أو إطارات أو قمامة متروكة في الصحراء أو على الطرق.",
    pTypeOther: "مخاطر أخرى", pTypeOtherBody: "زجاج مكسور أو نفايات مشتعلة أو أي شيء يبدو غير آمن.",
    pollutionReportTitle: "أبلغ عن تلوث",
    pollutionReportSub: "أضف صورة والموقع، وسيصنّفها الذكاء الاصطناعي ويرسلها إلى الفريق المختص.",
    fieldType: "ماذا وجدت؟", fieldPhoto: "الصورة", fieldLocation: "أين هو؟",
    fieldLocationPh: "مثال: شاطئ المرفأ العام، قرب الرصيف",
    useLocation: "استخدم موقعي", locating: "جارٍ تحديد موقعك…", locationFailed: "تعذّر تحديد موقعك، يرجى كتابته.",
    fieldDetails: "تفاصيل (اختياري)", fieldDetailsPh: "أي معلومة تساعد الفريق في الوصول إليه أو التعامل معه",
    sendReport: "أرسل البلاغ",
    reportNotSent: "شكراً لك! إرسال البلاغات سيتاح قريباً، لذا لم يُرسل هذا البلاغ بعد.",
    pollutionMapTitle: "خريطة التلوث",
    pollutionMapSub: "ستظهر البلاغات هنا عند إطلاق خدمة الإبلاغ.",
    legendNew: "بلاغ جديد", legendProgress: "قيد التنظيف", legendDone: "تمت الإزالة",
    // صفحة الحياة البرية
    wildlifePage: "الحياة البرية", wildlifeEyebrow: "الحياة البحرية",
    wildlifeHeroTitle: "ساعد في حماية الحياة البحرية في الظفرة",
    wildlifeHeroBody: "رأيت سلحفاة بحرية أو بقرة بحر أو حيواناً عالقاً؟ شارك مشاهدتك ليتمكن الخبراء من تتبعها وحمايتها.",
    wildlifeReportCta: "شارك مشاهدة",
    wildlifeWhatTitle: "من يعيش على ساحلنا",
    wildlifeWhatSub: "كل مشاهدة تساعد الباحثين وفرق الإنقاذ.",
    wTurtle: "السلاحف البحرية", wTurtleBody: "تتغذى السلاحف الخضراء وصقرية المنقار وتعشش على ساحل الظفرة.",
    wDugong: "أبقار البحر", wDugongBody: "يضم الخليج واحدة من أكبر تجمعات أبقار البحر في العالم.",
    wDolphin: "الدلافين", wDolphinBody: "كثيراً ما تُشاهد الدلافين الحدباء وقارورية الأنف قرب الساحل.",
    wBird: "الطيور البحرية", wBirdBody: "تتجمع طيور الفلامنغو ومالك الحزين والخرشنة حول أشجار القرم.",
    wildlifeNote: "إذا كان الحيوان مصاباً أو عالقاً، فابقَ على مسافة منه، ولا تدفعه إلى البحر، وأبلغ عنه فوراً.",
    wildlifeReportTitle: "شارك مشاهدة",
    wildlifeReportSub: "أخبرنا بما رأيت وأين. تصل الحيوانات المصابة مباشرة إلى فريق الإنقاذ.",
    fieldSpecies: "أي حيوان؟", fieldCondition: "ما حالته؟",
    cHealthy: "بصحة جيدة", cInjured: "مصاب", cStranded: "عالق على الشاطئ", cDead: "نافق",
    wOther: "غير ذلك / لست متأكداً",
    wildlifeMapTitle: "خريطة الحياة البرية",
    wildlifeMapSub: "ستظهر المشاهدات هنا عند إطلاق خدمة المشاركة.",
    legendSighting: "مشاهدة", legendRescue: "يحتاج إلى إنقاذ",
    choose: "اختر…",
  },
};

// The page opens in the language chosen last time, else the browser's
// language if it is Arabic, else English.
let lang = localStorage.getItem("lang") ||
  ((navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en");

function applyLanguage() {
  const t = STRINGS[lang];
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";
  const page = document.body.dataset.page;
  document.title = page ? `${t[page]} · ${t.appTitle}` : t.appTitle;
  for (const el of document.querySelectorAll("[data-t]")) {
    const lines = t[el.dataset.t].split("\n");
    el.replaceChildren(...lines.flatMap((line, i) => i ? [document.createElement("br"), line] : [line]));
  }
  for (const el of document.querySelectorAll("[data-t-ph]")) el.placeholder = t[el.dataset.tPh];
  for (const el of document.querySelectorAll("[data-t-label]")) {
    el.setAttribute("aria-label", t[el.dataset.tLabel]);
    if (el.title) el.title = t[el.dataset.tLabel];
  }
  const button = document.getElementById("lang");
  button.textContent = t.otherLanguage;
  button.lang = lang === "ar" ? "en" : "ar";
  button.title = t.languageTooltip;
}

document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  localStorage.setItem("lang", lang);
  applyLanguage();
});

// Buttons whose pages do not exist yet show a short message instead.
const toast = document.getElementById("toast");
let toastTimer;
function say(text) {
  toast.textContent = text;
  toast.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("on"), 4000);
}
document.addEventListener("click", e => {
  const el = e.target.closest("[data-soon]");
  if (!el) return;
  const t = STRINGS[lang];
  say(t.comingSoon(t[el.dataset.soon]));
});

// Section pages: show the Home, Report or Map view named in the address
// hash, and mark it in the top links and the bottom tabs.
const views = [...document.querySelectorAll("[data-view]")];
function showView() {
  if (!views.length) return;
  const wanted = location.hash.slice(1);
  const name = views.some(v => v.dataset.view === wanted) ? wanted : "home";
  for (const v of views) v.hidden = v.dataset.view !== name;
  for (const a of document.querySelectorAll("[data-nav]")) {
    if (a.dataset.nav === name) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", showView);

// Report forms: nothing is sent yet, so say so and clear the form.
for (const form of document.querySelectorAll("form[data-report]")) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    say(STRINGS[lang].reportNotSent);
    form.reset();
  });
}

// "Use my location" fills the location field with coordinates.
for (const btn of document.querySelectorAll("[data-locate]")) {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.locate);
    const t = STRINGS[lang];
    if (!navigator.geolocation) return say(t.locationFailed);
    say(t.locating);
    navigator.geolocation.getCurrentPosition(
      pos => {
        input.value = `${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`;
        toast.classList.remove("on");
      },
      () => say(STRINGS[lang].locationFailed),
      { enableHighAccuracy: true, timeout: 10000 });
  });
}

// Reveal on scroll, as in the Discover app: each box fades in and rises
// once 15% of it is on screen; neighbours start 90ms apart.
function reveal() {
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target;
      el.classList.add("in");
      observer.unobserve(el);
      // Hand the box back to its own styles (e.g. the card hover lift)
      // once the reveal has played.
      setTimeout(() => { el.classList.remove("rv", "in"); el.style.transitionDelay = ""; }, 1200);
    }
  }, { threshold: 0.15 });
  // The hidden starting state is added here, so the page still shows
  // everything if this script does not run.
  for (const el of document.querySelectorAll("[data-rv]")) {
    const group = el.closest("[data-rv-group]");
    const i = group ? [...group.querySelectorAll("[data-rv]")].indexOf(el) : 0;
    el.classList.add("rv");
    el.style.transitionDelay = (i % 3) * 90 + "ms";
    io.observe(el);
  }
}

applyLanguage();
showView();
reveal();
