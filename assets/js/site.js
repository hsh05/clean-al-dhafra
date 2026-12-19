// All text on the site's pages, in English and Arabic.
const STRINGS = {
  en: {
    appTitle: "Clean Al Dhafra",
    brandTwoLines: "Clean\nAl Dhafra",
    navHome: "Home", navReport: "Report", navMap: "Map",
    login: "Team login",
    otherLanguage: "العربية", languageTooltip: "Switch to Arabic",
    toDark: "Switch to dark theme", toLight: "Switch to light theme",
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
    step3Title: "Respond", step3Body: "The right team (waste, wildlife rescue or the authority) gets it, and you can track it with your report code.",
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
    useLocation: "Use my location", locating: "Finding your location…", locationFailed: "Couldn’t get your location. Please tap the map instead.",
    fieldDetails: "Details (optional)", fieldDetailsPh: "Anything that helps the team find or deal with it",
    sendReport: "Send report",
    // Report form: photo, pin and the AI's answer
    aiDecide: "Not sure, let the AI decide",
    photoPick: "Take or choose a photo", photoChange: "Change photo",
    photoNote: "Photos appear on the public map, so please don’t include people’s faces.",
    photoReading: "Preparing your photo…",
    photoFailed: "Couldn’t open this photo. Please try another one (JPEG or PNG works best).",
    pinHint: "Tap the map to drop a pin, or use your location. You can drag the pin to move it.",
    pinNone: "No pin yet", pinSet: "Pin dropped",
    fieldPlace: "Place name (optional)",
    needPhoto: "Please add a photo first.",
    needPin: "Please drop a pin on the map or use your location.",
    outOfArea: "That spot is outside Al Dhafra. Please drop the pin where you found it.",
    checking: "Checking your photo…",
    resultSent: "Report sent", resultSaved: "Thank you! Your report is saved and pinned on the map.",
    seriousness: "Seriousness", sev1: "Low", sev2: "Medium", sev3: "High",
    sentTo: "Sent to",
    simNote: "Demo: the team is picked automatically and no real authority is alerted yet.",
    viewOnMap: "View on map", reportAnother: "Send another report",
    notRelevantPollution: "We couldn’t see any pollution in this photo",
    notRelevantWildlife: "We couldn’t see an animal in this photo",
    notRelevantBody: "If you think the AI got it wrong, you can send it anyway.",
    aiSaw: "What the AI saw",
    retake: "Retake photo", sendAnyway: "Send anyway",
    errNetwork: "No connection. Check your internet and try again.",
    errTooLarge: "This photo is too large. Please try a smaller one.",
    errBadImage: "We couldn’t read this file as a photo. Please use a JPEG, PNG or WEBP.",
    errRateLimited: "You’ve sent a lot of reports in the last hour. Please try again later.",
    errAi: "We couldn’t check your photo right now. Please try again in a minute.",
    errSave: "Your report couldn’t be saved. Please try again.",
    errConfig: "Reporting isn’t switched on yet on this site. Please try again later.",
    errGeneric: "Something went wrong. Please try again.",
    teamCleanup: "Beach clean-up team", teamSpill: "Spill response team",
    teamRescue: "Wildlife rescue team", teamLog: "Marine wildlife log",
    aTurtle: "Sea turtle", aDugong: "Dugong", aDolphin: "Dolphin", aBird: "Seabird", aOther: "Other animal",
    cUnknown: "Condition unclear",
    mapLoading: "Loading reports…", mapEmpty: "No reports yet. Be the first to send one!",
    mapFailed: "Couldn’t load reports right now.", mapNoLeaflet: "The map couldn’t load. Check your connection and refresh.",
    pollutionMapTitle: "Pollution map",
    pollutionMapSub: "Every report is pinned here. Tap a pin to see the photo and what the AI found.",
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
    wOther: "Another animal",
    wildlifeMapTitle: "Wildlife map",
    wildlifeMapSub: "Every sighting is pinned here. Tap a pin to see the photo and what the AI found.",
    legendSighting: "Sighting", legendRescue: "Needs rescue",
    choose: "Choose…",
    // Team dashboard
    dashPage: "Team dashboard", dashLink: "Dashboard",
    dNavOverview: "Overview", dNavReports: "Reports", dNavMap: "Map", dNavAnalytics: "Analytics", dNavAi: "Ask AI", dNavAiTab: "Ask AI", dNavSettings: "Settings",
    dOverviewTitle: "Environmental overview", dOverviewSub: "Reports from across Al Dhafra at a glance.",
    dDemoNote: "Reports marked Live were sent by residents: status changes to them are saved, and the reporter sees them when tracking. The other reports are demo samples, and changes to those stay on this device.",
    kPollution: "Pollution reports", kWildlife: "Wildlife sightings", kPending: "Awaiting review", kResolved: "Resolved",
    kPendingSub: "Waiting for the team now",
    kTrend: n => n === 0 ? "Same as the previous 30 days" : `${n > 0 ? "↑" : "↓"} ${Math.abs(n)}% on the previous 30 days`,
    kLast30: "In the last 30 days",
    dRecent: "Recent reports", dViewAll: "View all", dMapPanel: "Reports map", dOpenMap: "Open map",
    dTrend: "Reports trend", dCategories: "Report categories", dTopPlaces: "Top locations", dByKind: "What was reported", dByStatus: "Reports by status",
    dTotal: "Total", r7: "7D", r30: "30D", r90: "90D", rLong7: "Last 7 days", rLong30: "Last 30 days", rLong90: "Last 90 days",
    dReportsTitle: "All reports", dReportsSub: "Search, filter and update every pollution report and wildlife sighting.",
    dNewReport: "New report", dSearchPh: "Search reports or places…", dType: "Type", dStatus: "Status", dAll: "All",
    tPollution: "Pollution", tWildlife: "Wildlife",
    sPending: "Pending", sReview: "Under review", sResolved: "Resolved",
    dNoMatch: "No reports match your filters.",
    dShowing: (n, t) => `Showing ${n} of ${t} reports`,
    dMapTitle: "Reports map", dMapSub: "Every report is pinned where it was made. Select a pin for details.", dShowAll: "Show all",
    dAnalyticsTitle: "Analytics", dAnalyticsSub: "How reports change over time and where they come from.",
    dOpen: "Open report", dLocate: "Show on map", dSave: "Save", dClose: "Close", dCancel: "Cancel",
    dStatusSaved: "Status updated.",
    dNewTitle: "New report", fTitle: "Title", fKind: "What is it?", fPlace: "Where?", fDesc: "Description (optional)",
    dAdd: "Add report", dNeedTitle: "Please add a title.", dAdded: "Report added to the dashboard.", dNoDesc: "No description provided.",
    kindNets: "Ghost fishing nets", kindFlamingo: "Flamingos", kindOryx: "Arabian oryx",
    dAiTitle: "Ask AI", dAiSub: "A guide to Clean Al Dhafra, powered by an AI model (OpenAI): ask how the site works or about the reports. It can make mistakes, so check anything important.", dAiPh: "Ask a question…", dAsk: "Ask",
    aiThinking: "Thinking…", aiFallback: "The AI couldn’t answer just now, so here is a quick answer worked out from the data:", aiRateLimited: "Lots of questions in a short time. Please try again in a few minutes.",
    dAiHello: "Hi! I’m the Clean Al Dhafra guide. Ask me how to use the site, like how to report pollution, or about the reports: trends, hotspots and what needs attention.",
    dQ: ["How do I report pollution?", "Summarize the last 7 days", "Which area has the most pollution?", "What do the map colours mean?"],
    aPending: (p, r) => `${p} reports are waiting for review, and ${r} more are being reviewed now.`,
    aArea: (place, n) => `${place} has had the most pollution reports in the last 30 days (${n}). An extra clean-up there would help most.`,
    aNoPollution: "There are no pollution reports in the last 30 days.",
    aWildlife: (n, t, place) => `${n} wildlife sightings in the last 30 days. The latest: ${t} at ${place}.`,
    aPollution: (n, t, place) => `${n} pollution reports in the last 30 days. The latest: ${t} at ${place}.`,
    aResolved: n => `${n} reports were resolved in the last 30 days.`,
    aSummary: (p, w, pe, re) => `In the last 7 days: ${p} pollution reports and ${w} wildlife sightings. ${pe} reports are waiting for review and ${re} are resolved overall.`,
    aHelp: "I can answer questions about pending reports, pollution, wildlife, resolved cases or hotspots. Try one of the suggestions.",
    aHowTo: "To report, open Pollution or Wildlife from the main page, choose Report, add a photo and drop a pin, then press Send report. On the maps, red means new or needs rescue, amber being cleaned, green cleared and blue a wildlife sighting.",
    aiRe: { howto: /how (do|does|can|to)\b|colou?r|mean|use (the|this) (site|website)/, pending: /pend|wait|await|review|queue/, area: /area|where|place|location|hotspot|most/, wildlife: /wild|animal|turtle|dugong|bird|flamingo|oryx|sighting/, pollution: /pollut|waste|litter|dump|oil|plastic|trash/, resolved: /resol|clos|done|clear|fixed/, summary: /summar|week|overview|total|days/ },
    dSettingsTitle: "Settings", dSettingsSub: "Dashboard preferences, saved on this device.",
    setRange: "Default analytics range", setRangeSub: "The range charts open with",
    setEmail: "Email alerts for new reports", setEmailSub: "Demo setting: no emails are sent yet",
    setReset: "Reset demo data", setResetSub: "Remove the reports you added and undo status changes", setResetBtn: "Reset",
    setResetAsk: "Reset all demo data on this device?", setSaved: "Saved.", setResetDone: "Demo data reset.",
    // Report tracking (track.html) and the code shown after sending
    trackPage: "Track a report", trackLink: "Track a report", stepsTrack: "Sent a report? Track it",
    trackTitle: "Track a report", trackSub: "Enter the tracking code you got when you sent your report.",
    trackCode: "Tracking code", trackCodePh: "e.g. 3F9A-1B2C", trackBtn: "Track",
    trackMine: "Reports sent from this device", trackChecking: "Checking…",
    trackBadCode: "A tracking code has 8 letters and numbers, like 3F9A-1B2C.",
    trackNotFound: "No report found with that code. Check it and try again.",
    trackErr: "Couldn’t check right now. Please try again in a moment.",
    trackRate: "Too many checks in the last hour. Please try again later.",
    stReceived: "Received", stHandling: "Being handled", stResolved: "Resolved",
    stReceivedBody: "The team has your report and will look at it soon.",
    stHandlingBody: "The team is dealing with it now.",
    stResolvedBody: "The team has dealt with it. Thank you for reporting!",
    trackStatus: "Status", trackSent: "Sent", trackTeam: "Sent to", trackPlace: "Place",
    resultCode: "Your tracking code", resultCodeHint: "Keep this code to check on your report later. It’s also saved on this device.",
    trackThis: "Track this report", copyCode: "Copy", copied: "Copied.",
    // Team login on the dashboard
    dLoginTitle: "Team login", dLoginSub: "The dashboard is for the response teams. Choose your team and enter its password.",
    dTeam: "Team", dTeamWaste: "Waste team", dTeamWildlife: "Wildlife rescue team", dTeamAuthority: "Environmental authority",
    dTeamWasteSub: "Pollution reports", dTeamWildlifeSub: "Wildlife sightings", dTeamAuthoritySub: "All reports",
    dPassword: "Password", dLoginBtn: "Log in", dLogout: "Log out", dChecking: "Checking…",
    dWrongPw: "That password is not right for this team.", dLoginRate: "Too many tries. Please wait 15 minutes and try again.",
    dLoginErr: "Couldn’t log in right now. Please try again.", dLoginNoApi: "Login needs the live site or `vercel dev`: this server has no API.",
    dLoginNotSet: "Team logins are not set up on the server yet (see the README).",
    dLive: "Live", dCode: "Tracking code", dSaveFail: "Couldn’t save the status. Please try again.",
    dRemove: "Remove report", dRemoveAsk: "Remove this report for good? Use this for duplicates and spam. Its photo is deleted too.", dRemoved: "Report removed.", dRemoveFail: "Couldn’t remove the report. Please try again.",
    dLoadFail: "Couldn’t load live reports, so only demo reports are shown.", dLoggedOut: "Logged out.",
    kindOtherPollution: "Other pollution", kindDolphin: "Dolphin", kindBird: "Seabird", kindOtherWildlife: "Other animal",
    // Get Involved page (volunteers). The numbers and activities are demo data.
    getInvolved: "Get Involved", volunteerPage: "Get Involved",
    navOverview: "Overview", navJoin: "Join",
    vEyebrow: "Get Involved", vHeroTitle: "Environmental Volunteers",
    vHeroLead: "Join our community effort to keep Al Dhafra clean and green.",
    vHeroBody: "Together we can protect our environment, support local wildlife and build a cleaner, healthier Al Dhafra.",
    vJoinCta: "Join as a Volunteer", vSeeOpps: "See opportunities",
    vDemoNote: "Demo data: the volunteer numbers, activities and dates on this page are examples made for the hackathon, not real events.",
    vStatVolunteers: "Active volunteers", vStatActivities: "Completed activities",
    vStatCleaner: "A cleaner Al Dhafra", vStatCleanerBody: "Thanks to our volunteers!",
    vOppTitle: "Volunteer opportunities", vOppSub: "Upcoming activities across Al Dhafra.",
    vBeach: "Beach Clean-up", vBeachBody: "Help clear litter from the beach and protect the marine life that lives along it.", vBeachPlace: "Al Mirfa Public Beach",
    vMarine: "Marine Life Monitoring", vMarineBody: "Record turtle, dugong and seabird sightings and report what you see.", vMarinePlace: "Marawah Marine Biosphere Reserve",
    vMangrove: "Mangrove Planting", vMangroveBody: "Plant young mangroves to grow the coastal habitat that shelters fish and birds.", vMangrovePlace: "Sir Bani Yas Island",
    vJoinNow: "Join Now",
    vWhyTitle: "Why volunteer?", vWhySub: "Your time makes a difference.",
    vWhy1: "Protect the environment and local wildlife", vWhy2: "Support a cleaner, healthier community", vWhy3: "Help build a sustainable Al Dhafra",
    vBannerTitle: "Be a part of the change", vBannerBody: "Together we can keep Al Dhafra clean and green for future generations.",
    vBannerCta: "Join our volunteer community",
    vFormTitle: "Join as a volunteer", vFormSub: "Tell us a little about yourself and we’ll match you with an activity.",
    vFormDemo: "Demo only: what you enter here is not sent or saved anywhere.",
    vfName: "Full name", vfNamePh: "e.g. Fatima Al Mansoori", vfEmail: "Email", vfPhone: "Phone (optional)",
    vfArea: "Where do you live?", vfAreaPick: "Choose your area",
    areaMirfa: "Al Mirfa", areaZayed: "Madinat Zayed", areaRuwais: "Al Ruwais", areaGhayathi: "Ghayathi",
    areaLiwa: "Liwa", areaSila: "Al Sila", areaDelma: "Delma Island", areaOther: "Somewhere else",
    vfActivity: "Which activity interests you?", vfAny: "Any activity",
    vfWhen: "When are you free?", vfWeekends: "Weekends", vfWeekdays: "Weekdays", vfEither: "Either",
    vfNote: "Anything else? (optional)", vfNotePh: "Skills, languages, or questions for the team",
    vfConsent: "I agree to be contacted about volunteer activities.",
    vSubmit: "Sign up",
    vErrName: "Please enter your name.", vErrEmail: "Please enter a valid email address.",
    vErrArea: "Please choose where you live.", vErrConsent: "Please tick the box to agree to be contacted.",
    vThanksKicker: "Signed up (demo)", vThanksTitle: n => `Thank you, ${n}!`,
    vThanksBody: "This is a demo, so your details were not sent or saved. In the real service the volunteer team would contact you about your chosen activity.",
    vThanksActivity: "Activity", vBack: "Back to opportunities", vAnother: "Sign up someone else",
  },
  ar: {
    appTitle: "الظفرة النظيفة",
    brandTwoLines: "الظفرة\nالنظيفة",
    navHome: "الرئيسية", navReport: "الإبلاغ", navMap: "الخريطة",
    login: "دخول الفرق",
    otherLanguage: "English", languageTooltip: "التبديل إلى الإنجليزية",
    toDark: "التبديل إلى المظهر الداكن", toLight: "التبديل إلى المظهر الفاتح",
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
    step3Title: "استجب", step3Body: "يصل البلاغ إلى الفريق المختص (النفايات أو إنقاذ الحياة البحرية أو الجهة المعنية)، ويمكنك متابعته برمز البلاغ.",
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
    useLocation: "استخدم موقعي", locating: "جارٍ تحديد موقعك…", locationFailed: "تعذّر تحديد موقعك، يرجى النقر على الخريطة بدلاً من ذلك.",
    fieldDetails: "تفاصيل (اختياري)", fieldDetailsPh: "أي معلومة تساعد الفريق في الوصول إليه أو التعامل معه",
    sendReport: "أرسل البلاغ",
    // نموذج البلاغ: الصورة والموقع ونتيجة الذكاء الاصطناعي
    aiDecide: "لست متأكداً، دع الذكاء الاصطناعي يقرر",
    photoPick: "التقط صورة أو اخترها", photoChange: "غيّر الصورة",
    photoNote: "تظهر الصور على الخريطة العامة، لذا يرجى عدم تصوير وجوه الأشخاص.",
    photoReading: "جارٍ تجهيز صورتك…",
    photoFailed: "تعذّر فتح هذه الصورة. يرجى تجربة صورة أخرى (يُفضّل JPEG أو PNG).",
    pinHint: "انقر على الخريطة لوضع دبوس، أو استخدم موقعك. يمكنك سحب الدبوس لتحريكه.",
    pinNone: "لم يُحدَّد موقع بعد", pinSet: "تم وضع الدبوس",
    fieldPlace: "اسم المكان (اختياري)",
    needPhoto: "يرجى إضافة صورة أولاً.",
    needPin: "يرجى وضع دبوس على الخريطة أو استخدام موقعك.",
    outOfArea: "هذا الموقع خارج منطقة الظفرة. يرجى وضع الدبوس حيث وجدته.",
    checking: "جارٍ فحص صورتك…",
    resultSent: "تم إرسال البلاغ", resultSaved: "شكراً لك! حُفظ بلاغك ووُضع على الخريطة.",
    seriousness: "درجة الخطورة", sev1: "منخفضة", sev2: "متوسطة", sev3: "عالية",
    sentTo: "أُرسل إلى",
    simNote: "نسخة تجريبية: يُختار الفريق تلقائياً ولا يُبلَّغ أي جهة رسمية حتى الآن.",
    viewOnMap: "عرض على الخريطة", reportAnother: "أرسل بلاغاً آخر",
    notRelevantPollution: "لم نرَ أي تلوث في هذه الصورة",
    notRelevantWildlife: "لم نرَ حيواناً في هذه الصورة",
    notRelevantBody: "إذا كنت ترى أن الذكاء الاصطناعي أخطأ، يمكنك إرسالها على أي حال.",
    aiSaw: "ما رآه الذكاء الاصطناعي",
    retake: "أعد التقاط الصورة", sendAnyway: "أرسل على أي حال",
    errNetwork: "لا يوجد اتصال. تحقق من الإنترنت وحاول مرة أخرى.",
    errTooLarge: "هذه الصورة كبيرة جداً. يرجى تجربة صورة أصغر.",
    errBadImage: "تعذّرت قراءة هذا الملف كصورة. يرجى استخدام JPEG أو PNG أو WEBP.",
    errRateLimited: "أرسلت بلاغات كثيرة خلال الساعة الماضية. يرجى المحاولة لاحقاً.",
    errAi: "تعذّر فحص صورتك الآن. يرجى المحاولة بعد دقيقة.",
    errSave: "تعذّر حفظ بلاغك. يرجى المحاولة مرة أخرى.",
    errConfig: "خدمة الإبلاغ غير مفعّلة على هذا الموقع بعد. يرجى المحاولة لاحقاً.",
    errGeneric: "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
    teamCleanup: "فريق تنظيف الشواطئ", teamSpill: "فريق الاستجابة للتسربات",
    teamRescue: "فريق إنقاذ الحياة البحرية", teamLog: "سجل الحياة البحرية",
    aTurtle: "سلحفاة بحرية", aDugong: "بقرة بحر", aDolphin: "دلفين", aBird: "طائر بحري", aOther: "حيوان آخر",
    cUnknown: "الحالة غير واضحة",
    mapLoading: "جارٍ تحميل البلاغات…", mapEmpty: "لا توجد بلاغات بعد. كن أول من يرسل بلاغاً!",
    mapFailed: "تعذّر تحميل البلاغات الآن.", mapNoLeaflet: "تعذّر تحميل الخريطة. تحقق من اتصالك وأعد تحميل الصفحة.",
    pollutionMapTitle: "خريطة التلوث",
    pollutionMapSub: "يظهر كل بلاغ هنا. انقر على أي دبوس لرؤية الصورة وما وجده الذكاء الاصطناعي.",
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
    wOther: "حيوان آخر",
    wildlifeMapTitle: "خريطة الحياة البرية",
    wildlifeMapSub: "تظهر كل مشاهدة هنا. انقر على أي دبوس لرؤية الصورة وما وجده الذكاء الاصطناعي.",
    legendSighting: "مشاهدة", legendRescue: "يحتاج إلى إنقاذ",
    choose: "اختر…",
    // لوحة الفريق
    dashPage: "لوحة الفريق", dashLink: "لوحة الفريق",
    dNavOverview: "نظرة عامة", dNavReports: "البلاغات", dNavMap: "الخريطة", dNavAnalytics: "التحليلات", dNavAi: "اسأل الذكاء", dNavAiTab: "المساعد", dNavSettings: "الإعدادات",
    dOverviewTitle: "نظرة عامة على البيئة", dOverviewSub: "البلاغات من أنحاء الظفرة في لمحة واحدة.",
    dDemoNote: "البلاغات المعلَّمة بـ«مباشر» أرسلها السكان: تُحفظ تغييرات حالتها ويراها صاحب البلاغ عند المتابعة. أما البقية فبلاغات تجريبية، وتبقى تغييراتها على هذا الجهاز فقط.",
    kPollution: "بلاغات التلوث", kWildlife: "مشاهدات الحياة البرية", kPending: "بانتظار المراجعة", kResolved: "تمت معالجتها",
    kPendingSub: "تنتظر الفريق الآن",
    kTrend: n => n === 0 ? "مثل الأيام الثلاثين السابقة" : `${n > 0 ? "↑" : "↓"} ${Math.abs(n)}٪ عن الأيام الثلاثين السابقة`,
    kLast30: "خلال آخر 30 يوماً",
    dRecent: "أحدث البلاغات", dViewAll: "عرض الكل", dMapPanel: "خريطة البلاغات", dOpenMap: "فتح الخريطة",
    dTrend: "اتجاه البلاغات", dCategories: "فئات البلاغات", dTopPlaces: "أكثر المواقع", dByKind: "ما تم الإبلاغ عنه", dByStatus: "البلاغات حسب الحالة",
    dTotal: "المجموع", r7: "7 أيام", r30: "30 يوماً", r90: "90 يوماً", rLong7: "آخر 7 أيام", rLong30: "آخر 30 يوماً", rLong90: "آخر 90 يوماً",
    dReportsTitle: "كل البلاغات", dReportsSub: "ابحث في كل بلاغات التلوث ومشاهدات الحياة البرية وصنّفها وحدّثها.",
    dNewReport: "بلاغ جديد", dSearchPh: "ابحث في البلاغات أو المواقع…", dType: "النوع", dStatus: "الحالة", dAll: "الكل",
    tPollution: "تلوث", tWildlife: "حياة برية",
    sPending: "قيد الانتظار", sReview: "قيد المراجعة", sResolved: "تمت المعالجة",
    dNoMatch: "لا توجد بلاغات تطابق اختياراتك.",
    dShowing: (n, t) => `عرض ${n} من ${t} بلاغاً`,
    dMapTitle: "خريطة البلاغات", dMapSub: "كل بلاغ مثبّت في مكانه. اختر علامة لعرض التفاصيل.", dShowAll: "عرض الكل",
    dAnalyticsTitle: "التحليلات", dAnalyticsSub: "كيف تتغير البلاغات مع الوقت ومن أين تأتي.",
    dOpen: "فتح البلاغ", dLocate: "عرض على الخريطة", dSave: "حفظ", dClose: "إغلاق", dCancel: "إلغاء",
    dStatusSaved: "تم تحديث الحالة.",
    dNewTitle: "بلاغ جديد", fTitle: "العنوان", fKind: "ما هو؟", fPlace: "أين؟", fDesc: "الوصف (اختياري)",
    dAdd: "إضافة البلاغ", dNeedTitle: "يرجى إضافة عنوان.", dAdded: "أُضيف البلاغ إلى اللوحة.", dNoDesc: "لا يوجد وصف.",
    kindNets: "شباك الصيد المهجورة", kindFlamingo: "طيور الفلامنغو", kindOryx: "المها العربي",
    dAiTitle: "اسأل الذكاء الاصطناعي", dAiSub: "دليل الظفرة النظيفة، يعمل بنموذج ذكاء اصطناعي (OpenAI): اسأل عن طريقة استخدام الموقع أو عن البلاغات. قد يخطئ، لذا تحقّق من أي أمر مهم.", dAiPh: "اكتب سؤالك…", dAsk: "اسأل",
    aiThinking: "جارٍ التفكير…", aiFallback: "تعذّر على الذكاء الاصطناعي الإجابة الآن، وهذه إجابة سريعة من البيانات:", aiRateLimited: "أسئلة كثيرة في وقت قصير. يرجى المحاولة بعد بضع دقائق.",
    dAiHello: "مرحباً! أنا دليل الظفرة النظيفة. اسألني عن طريقة استخدام الموقع، مثل كيفية الإبلاغ عن تلوث، أو عن البلاغات: الاتجاهات وأكثر المواقع تضرراً وما يحتاج إلى متابعة.",
    dQ: ["كيف أبلّغ عن تلوث؟", "لخّص آخر 7 أيام", "أي منطقة فيها أكثر تلوث؟", "ماذا تعني ألوان الخريطة؟"],
    aPending: (p, r) => `${p} بلاغاً بانتظار المراجعة، و${r} أخرى قيد المراجعة الآن.`,
    aArea: (place, n) => `${place} سجّلت أكثر بلاغات التلوث خلال آخر 30 يوماً (${n}). حملة تنظيف إضافية هناك ستفيد أكثر.`,
    aNoPollution: "لا توجد بلاغات تلوث خلال آخر 30 يوماً.",
    aWildlife: (n, t, place) => `${n} مشاهدة للحياة البرية خلال آخر 30 يوماً. الأحدث: ${t} في ${place}.`,
    aPollution: (n, t, place) => `${n} بلاغ تلوث خلال آخر 30 يوماً. الأحدث: ${t} في ${place}.`,
    aResolved: n => `عولج ${n} بلاغاً خلال آخر 30 يوماً.`,
    aSummary: (p, w, pe, re) => `خلال آخر 7 أيام: ${p} بلاغ تلوث و${w} مشاهدة للحياة البرية. ${pe} بلاغاً بانتظار المراجعة و${re} تمت معالجتها إجمالاً.`,
    aHelp: "أستطيع الإجابة عن البلاغات المنتظرة والتلوث والحياة البرية والحالات المعالجة وأكثر المواقع تضرراً. جرّب أحد الاقتراحات.",
    aHowTo: "للإبلاغ، افتح صفحة التلوث أو الحياة البرية من الصفحة الرئيسية، واختر الإبلاغ، وأضف صورة وحدّد الموقع على الخريطة، ثم اضغط إرسال البلاغ. على الخرائط، الأحمر يعني بلاغاً جديداً أو حيواناً يحتاج إلى إنقاذ، والكهرماني قيد التنظيف، والأخضر تمت الإزالة، والأزرق مشاهدة للحياة البرية.",
    aiRe: { howto: /كيف|ألوان|تعني|استخدام/, pending: /انتظار|منتظر|مراجعة|معلق/, area: /منطقة|أين|موقع|مكان|أكثر/, wildlife: /حياة برية|حيوان|سلحف|بقر|طيور|فلامنغو|مها|مشاهد/, pollution: /تلوث|نفايات|قمامة|زيت|بلاستيك|مخلفات/, resolved: /معالج|عولج|حل|مغلق|أزيل/, summary: /لخص|لخّص|ملخص|أسبوع|أيام|إجمال/ },
    dSettingsTitle: "الإعدادات", dSettingsSub: "تفضيلات اللوحة، محفوظة على هذا الجهاز.",
    setRange: "المدة الافتراضية للتحليلات", setRangeSub: "المدة التي تفتح بها الرسوم البيانية",
    setEmail: "تنبيهات البريد للبلاغات الجديدة", setEmailSub: "إعداد تجريبي: لا تُرسل رسائل بعد",
    setReset: "إعادة ضبط البيانات التجريبية", setResetSub: "حذف البلاغات التي أضفتها والتراجع عن تغييرات الحالة", setResetBtn: "إعادة الضبط",
    setResetAsk: "إعادة ضبط كل البيانات التجريبية على هذا الجهاز؟", setSaved: "تم الحفظ.", setResetDone: "تمت إعادة ضبط البيانات التجريبية.",
    // متابعة البلاغ ورمز البلاغ بعد الإرسال
    trackPage: "متابعة بلاغ", trackLink: "متابعة بلاغ", stepsTrack: "أرسلت بلاغاً؟ تابعه",
    trackTitle: "متابعة بلاغ", trackSub: "أدخل رمز المتابعة الذي حصلت عليه عند إرسال بلاغك.",
    trackCode: "رمز المتابعة", trackCodePh: "3F9A-1B2C", trackBtn: "تابع",
    trackMine: "بلاغات أُرسلت من هذا الجهاز", trackChecking: "جارٍ التحقق…",
    trackBadCode: "رمز المتابعة من 8 حروف وأرقام، مثل 3F9A-1B2C.",
    trackNotFound: "لم نجد بلاغاً بهذا الرمز. تحقق منه وحاول مرة أخرى.",
    trackErr: "تعذّر التحقق الآن. يرجى المحاولة بعد قليل.",
    trackRate: "عمليات تحقق كثيرة خلال الساعة الماضية. يرجى المحاولة لاحقاً.",
    stReceived: "تم الاستلام", stHandling: "قيد المعالجة", stResolved: "تمت المعالجة",
    stReceivedBody: "وصل بلاغك إلى الفريق وسيطّلع عليه قريباً.",
    stHandlingBody: "يعمل الفريق على معالجته الآن.",
    stResolvedBody: "عالج الفريق البلاغ. شكراً لإبلاغك!",
    trackStatus: "الحالة", trackSent: "أُرسل", trackTeam: "أُرسل إلى", trackPlace: "المكان",
    resultCode: "رمز متابعة بلاغك", resultCodeHint: "احتفظ بهذا الرمز لمتابعة بلاغك لاحقاً. وهو محفوظ أيضاً على هذا الجهاز.",
    trackThis: "تابع هذا البلاغ", copyCode: "نسخ", copied: "تم النسخ.",
    // تسجيل دخول الفرق إلى اللوحة
    dLoginTitle: "دخول الفرق", dLoginSub: "اللوحة مخصصة لفرق الاستجابة. اختر فريقك وأدخل كلمة المرور الخاصة به.",
    dTeam: "الفريق", dTeamWaste: "فريق النفايات", dTeamWildlife: "فريق إنقاذ الحياة البرية", dTeamAuthority: "الجهة البيئية",
    dTeamWasteSub: "بلاغات التلوث", dTeamWildlifeSub: "مشاهدات الحياة البرية", dTeamAuthoritySub: "كل البلاغات",
    dPassword: "كلمة المرور", dLoginBtn: "دخول", dLogout: "خروج", dChecking: "جارٍ التحقق…",
    dWrongPw: "كلمة المرور غير صحيحة لهذا الفريق.", dLoginRate: "محاولات كثيرة. يرجى الانتظار 15 دقيقة ثم المحاولة مجدداً.",
    dLoginErr: "تعذّر تسجيل الدخول الآن. يرجى المحاولة مرة أخرى.", dLoginNoApi: "يتطلب الدخول الموقع المباشر أو `vercel dev`: هذا الخادم لا يوفّر واجهة برمجية.",
    dLoginNotSet: "لم تُضبط حسابات الفرق على الخادم بعد (راجع ملف README).",
    dLive: "مباشر", dCode: "رمز المتابعة", dSaveFail: "تعذّر حفظ الحالة. يرجى المحاولة مرة أخرى.",
    dRemove: "حذف البلاغ", dRemoveAsk: "حذف هذا البلاغ نهائياً؟ استخدم هذا للبلاغات المكررة أو المزعجة. ستُحذف صورته أيضاً.", dRemoved: "تم حذف البلاغ.", dRemoveFail: "تعذّر حذف البلاغ. يرجى المحاولة مرة أخرى.",
    dLoadFail: "تعذّر تحميل البلاغات المباشرة، لذا تظهر البلاغات التجريبية فقط.", dLoggedOut: "تم تسجيل الخروج.",
    kindOtherPollution: "تلوث آخر", kindDolphin: "دلفين", kindBird: "طائر بحري", kindOtherWildlife: "حيوان آخر",
    // صفحة شارك معنا (المتطوعون). الأرقام والأنشطة بيانات تجريبية.
    getInvolved: "شارك معنا", volunteerPage: "شارك معنا",
    navOverview: "نظرة عامة", navJoin: "انضم",
    vEyebrow: "شارك معنا", vHeroTitle: "متطوعون من أجل البيئة",
    vHeroLead: "انضم إلى جهود مجتمعنا لإبقاء الظفرة نظيفة وخضراء.",
    vHeroBody: "معاً نحمي بيئتنا وندعم الحياة البرية المحلية ونبني ظفرة أنظف وأكثر صحة.",
    vJoinCta: "انضم كمتطوع", vSeeOpps: "تصفّح الفرص",
    vDemoNote: "بيانات تجريبية: أعداد المتطوعين والأنشطة والتواريخ في هذه الصفحة أمثلة أُعدّت للهاكاثون، وليست فعاليات حقيقية.",
    vStatVolunteers: "متطوع نشط", vStatActivities: "نشاط مكتمل",
    vStatCleaner: "ظفرة أنظف", vStatCleanerBody: "بفضل متطوعينا!",
    vOppTitle: "فرص التطوع", vOppSub: "أنشطة قادمة في أنحاء الظفرة.",
    vBeach: "تنظيف الشاطئ", vBeachBody: "ساعد في إزالة النفايات من الشاطئ وحماية الحياة البحرية على امتداده.", vBeachPlace: "شاطئ المرفأ العام",
    vMarine: "رصد الحياة البحرية", vMarineBody: "سجّل مشاهدات السلاحف وأبقار البحر والطيور البحرية وأبلغ عمّا تراه.", vMarinePlace: "محمية مروح للمحيط الحيوي البحري",
    vMangrove: "زراعة القرم", vMangroveBody: "ازرع شتلات القرم لتوسيع الموائل الساحلية التي تحمي الأسماك والطيور.", vMangrovePlace: "جزيرة صير بني ياس",
    vJoinNow: "انضم الآن",
    vWhyTitle: "لماذا التطوع؟", vWhySub: "وقتك يصنع فرقاً.",
    vWhy1: "حماية البيئة والحياة البرية المحلية", vWhy2: "دعم مجتمع أنظف وأكثر صحة", vWhy3: "المساهمة في ظفرة مستدامة",
    vBannerTitle: "كن جزءاً من التغيير", vBannerBody: "معاً نُبقي الظفرة نظيفة وخضراء للأجيال القادمة.",
    vBannerCta: "انضم إلى مجتمع المتطوعين",
    vFormTitle: "انضم كمتطوع", vFormSub: "أخبرنا قليلاً عن نفسك وسنختار لك نشاطاً مناسباً.",
    vFormDemo: "تجريبي فقط: ما تدخله هنا لا يُرسل ولا يُحفظ في أي مكان.",
    vfName: "الاسم الكامل", vfNamePh: "مثال: فاطمة المنصوري", vfEmail: "البريد الإلكتروني", vfPhone: "الهاتف (اختياري)",
    vfArea: "أين تسكن؟", vfAreaPick: "اختر منطقتك",
    areaMirfa: "المرفأ", areaZayed: "مدينة زايد", areaRuwais: "الرويس", areaGhayathi: "غياثي",
    areaLiwa: "ليوا", areaSila: "السلع", areaDelma: "جزيرة دلما", areaOther: "مكان آخر",
    vfActivity: "أي نشاط يهمك؟", vfAny: "أي نشاط",
    vfWhen: "متى تكون متاحاً؟", vfWeekends: "عطلة نهاية الأسبوع", vfWeekdays: "أيام الأسبوع", vfEither: "أيهما",
    vfNote: "هل من شيء آخر؟ (اختياري)", vfNotePh: "مهارات أو لغات أو أسئلة للفريق",
    vfConsent: "أوافق على التواصل معي بشأن أنشطة التطوع.",
    vSubmit: "سجّل",
    vErrName: "يرجى إدخال اسمك.", vErrEmail: "يرجى إدخال بريد إلكتروني صحيح.",
    vErrArea: "يرجى اختيار منطقتك.", vErrConsent: "يرجى تحديد المربع للموافقة على التواصل.",
    vThanksKicker: "تم التسجيل (تجريبي)", vThanksTitle: n => `شكراً لك يا ${n}!`,
    vThanksBody: "هذه نسخة تجريبية، لذلك لم تُرسل بياناتك ولم تُحفظ. في الخدمة الفعلية سيتواصل معك فريق المتطوعين بشأن النشاط الذي اخترته.",
    vThanksActivity: "النشاط", vBack: "العودة إلى الفرص", vAnother: "سجّل شخصاً آخر",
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
  labelThemeButton();
  document.dispatchEvent(new Event("languagechange"));
  for (const hook of languageHooks) hook();
}

document.getElementById("lang").addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";
  localStorage.setItem("lang", lang);
  applyLanguage();
});

// Light or dark: the visitor's pick if any (set before the page draws, in
// each page's head), else the device setting.
const darkQuery = matchMedia("(prefers-color-scheme: dark)");
const isDark = () => (document.documentElement.dataset.theme || (darkQuery.matches ? "dark" : "light")) === "dark";
function labelThemeButton() {
  const button = document.getElementById("theme");
  if (!button) return;
  const label = STRINGS[lang][isDark() ? "toLight" : "toDark"];
  button.setAttribute("aria-label", label);
  button.title = label;
}
document.getElementById("theme")?.addEventListener("click", () => {
  const theme = isDark() ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("theme", theme); } catch (e) {}
  labelThemeButton();
});
darkQuery.addEventListener("change", labelThemeButton);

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

// Section pages and the dashboard: show the view named in the address
// hash (else the first one), and mark it in the top links and the bottom
// tabs.
const views = [...document.querySelectorAll("[data-view]")];
function showView() {
  if (!views.length) return;
  const wanted = location.hash.slice(1);
  const name = views.some(v => v.dataset.view === wanted) ? wanted : views[0].dataset.view;
  for (const v of views) v.hidden = v.dataset.view !== name;
  for (const a of document.querySelectorAll("[data-nav]")) {
    if (a.dataset.nav === name) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  window.scrollTo(0, 0);
  for (const hook of viewHooks) hook(name);
}
window.addEventListener("hashchange", showView);

// ---------------------------------------------------------------------
// Reporting: a photo and a pin go to /api/report; the AI says what it is
// and how serious it is, and the report is pinned on the section's map.
// ---------------------------------------------------------------------

const MIRFA = [24.11, 53.44];
// Same box as the API: reports must come from Al Dhafra.
const AREA = { minLat: 22.5, maxLat: 24.9, minLng: 51.4, maxLng: 54.5 };
const inArea = (lat, lng) => lat >= AREA.minLat && lat <= AREA.maxLat && lng >= AREA.minLng && lng <= AREA.maxLng;
const MAX_SIDE = 1600;
// The photo travels as base64 text, a third bigger than the file; Vercel
// accepts request bodies up to 4.5 MB, so the file stays under 3 MB.
const MAX_PHOTO_BYTES = 3 * 1024 * 1024;
const TEAM_KEYS = {
  "Beach clean-up team": "teamCleanup", "Spill response team": "teamSpill",
  "Wildlife rescue team": "teamRescue", "Marine wildlife log": "teamLog",
};
const CATEGORY_KEYS = {
  pollution: { plastic: "pTypePlastic", oil: "pTypeOil", dumping: "pTypeDumping", other: "pTypeOther" },
  wildlife: { turtle: "aTurtle", dugong: "aDugong", dolphin: "aDolphin", bird: "aBird", other: "aOther" },
};
const CONDITION_KEYS = { healthy: "cHealthy", injured: "cInjured", stranded: "cStranded", dead: "cDead", unknown: "cUnknown" };
const ERROR_KEYS = {
  network: "errNetwork", image_too_large: "errTooLarge", bad_image: "errBadImage", photo_missing: "needPhoto",
  location_missing: "needPin", out_of_area: "outOfArea", rate_limited: "errRateLimited",
  ai_failed: "errAi", ai_refused: "errAi", save_failed: "errSave", not_configured: "errConfig",
};

// Builds an element: el("p", { class: "x" }, "text", child…). Text always
// goes in as text, never as HTML.
function el(tag, attrs, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === false || v == null) continue;
    if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v === true ? "" : v);
  }
  node.append(...children.filter(c => c != null && c !== false));
  return node;
}

function labelFor(section, category, condition) {
  const t = STRINGS[lang];
  const name = t[(CATEGORY_KEYS[section] || {})[category]] || t.pTypeOther;
  if (section === "wildlife" && condition) return `${name} · ${t[CONDITION_KEYS[condition]] || t.cUnknown}`;
  return name;
}
const teamName = team => STRINGS[lang][TEAM_KEYS[team]] || team || "";
const summaryOf = r => (lang === "ar" ? r.summary_ar : r.summary_en) || r.summary_en || r.summary_ar || "";
function severityChip(sev) {
  const t = STRINGS[lang];
  const n = [1, 2, 3].includes(sev) ? sev : 1;
  return el("span", { class: `sev sev-${n}` }, `${n} · ${t["sev" + n]}`);
}

// Resizes to 1600px on the long side and re-encodes as JPEG through a
// canvas, which also drops EXIF and GPS data from the file.
async function preparePhoto(file) {
  let source, w, h;
  try {
    source = await createImageBitmap(file, { imageOrientation: "from-image" });
    w = source.width; h = source.height;
  } catch (e) {
    source = new Image();
    const url = URL.createObjectURL(file);
    source.src = url;
    try { await source.decode(); } finally { URL.revokeObjectURL(url); }
    w = source.naturalWidth; h = source.naturalHeight;
  }
  if (!w || !h) throw new Error("empty image");
  const scale = Math.min(1, MAX_SIDE / Math.max(w, h));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff"; // PNGs with see-through parts get a white background
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  if (source.close) source.close();
  for (const q of [0.8, 0.7, 0.6, 0.5]) {
    const blob = await new Promise(r => canvas.toBlob(r, "image/jpeg", q));
    if (blob && blob.size <= MAX_PHOTO_BYTES) return blob;
  }
  throw new Error("too large");
}

const blobToDataUrl = blob => new Promise((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(r.result);
  r.onerror = () => reject(r.error);
  r.readAsDataURL(blob);
});

function tiles() {
  return L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  });
}
// The maps are not locked to a box around Al Dhafra: zoomed out on a wide
// screen the view is wider than the box, and Leaflet then snaps every drag
// back to the middle.

// Things to redo when the language changes or a view opens.
const languageHooks = [];
const viewHooks = [];

const forms = [...document.querySelectorAll("form[data-report]")].map(setUpForm);

function setUpForm(form) {
  const section = form.dataset.report;
  const panel = form.parentElement;
  const resultBox = panel.querySelector("[data-result]");
  const fileInput = form.elements.photo;
  const pickLabel = form.querySelector(".photo-pick [data-t]");
  const preview = form.querySelector(".preview");
  const errorBox = form.querySelector(".form-error");
  const submit = form.querySelector("[data-submit]");
  const submitLabel = submit.querySelector("[data-t]");
  const pinStatus = form.querySelector("[data-pin-status]");
  const mapEl = form.querySelector("[data-pickmap]");
  const state = { photo: null, previewUrl: null, dataUrl: null, map: null, marker: null, result: null, busy: false };

  function showError(key) {
    state.errorKey = key;
    errorBox.textContent = key ? STRINGS[lang][key] : "";
    errorBox.hidden = !key;
  }

  // Photo: resize, show a preview, keep it ready to send.
  fileInput.addEventListener("change", async () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    showError(null);
    pickLabel.dataset.t = "photoReading";
    pickLabel.textContent = STRINGS[lang].photoReading;
    try {
      const blob = await preparePhoto(file);
      if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
      state.photo = blob;
      state.dataUrl = null;
      state.previewUrl = URL.createObjectURL(blob);
      preview.src = state.previewUrl;
      preview.hidden = false;
      pickLabel.dataset.t = "photoChange";
    } catch (e) {
      pickLabel.dataset.t = state.photo ? "photoChange" : "photoPick";
      showError(String(e.message) === "too large" ? "errTooLarge" : "photoFailed");
    }
    pickLabel.textContent = STRINGS[lang][pickLabel.dataset.t];
  });

  // Pin: tap the map, drag the pin, or use the phone's location.
  function updatePinStatus() {
    const { lat, lng } = form.elements;
    if (lat.value) {
      pinStatus.removeAttribute("data-t");
      // The numbers sit in a left-to-right isolate so they keep their order in Arabic.
      pinStatus.textContent = `${STRINGS[lang].pinSet}: \u2066${(+lat.value).toFixed(5)}, ${(+lng.value).toFixed(5)}\u2069`;
      pinStatus.classList.add("on");
    } else {
      pinStatus.dataset.t = "pinNone";
      pinStatus.textContent = STRINGS[lang].pinNone;
      pinStatus.classList.remove("on");
    }
  }
  function setPin(lat, lng, zoomTo) {
    if (!inArea(lat, lng)) { showError("outOfArea"); return false; }
    form.elements.lat.value = lat.toFixed(6);
    form.elements.lng.value = lng.toFixed(6);
    if (state.map) {
      if (!state.marker) {
        state.marker = L.marker([lat, lng], { draggable: true, autoPan: true }).addTo(state.map);
        state.marker.on("dragend", () => {
          const p = state.marker.getLatLng();
          if (!setPin(p.lat, p.lng)) state.marker.setLatLng([+form.elements.lat.value, +form.elements.lng.value]);
        });
      } else state.marker.setLatLng([lat, lng]);
      if (zoomTo) state.map.setView([lat, lng], Math.max(state.map.getZoom(), 15));
    }
    if (state.errorKey === "outOfArea" || state.errorKey === "needPin") showError(null);
    updatePinStatus();
    return true;
  }
  function clearPin() {
    form.elements.lat.value = form.elements.lng.value = "";
    if (state.marker) { state.marker.remove(); state.marker = null; }
    updatePinStatus();
  }
  function initMap() {
    if (state.map || !window.L || form.hidden) return;
    state.map = L.map(mapEl, { center: MIRFA, zoom: 12, minZoom: 5 });
    tiles().addTo(state.map);
    state.map.on("click", e => setPin(e.latlng.lat, e.latlng.lng));
    if (form.elements.lat.value) setPin(+form.elements.lat.value, +form.elements.lng.value, true);
  }
  if (!window.L) mapEl.replaceChildren(el("p", { class: "map-fallback", "data-t": "mapNoLeaflet" }, STRINGS[lang].mapNoLeaflet));
  viewHooks.push(name => {
    if (name !== "report") return;
    initMap();
    if (state.map) state.map.invalidateSize();
  });

  form.querySelector("[data-locate]").addEventListener("click", () => {
    const t = STRINGS[lang];
    if (!navigator.geolocation) return say(t.locationFailed);
    say(t.locating);
    navigator.geolocation.getCurrentPosition(
      pos => {
        toast.classList.remove("on");
        setPin(pos.coords.latitude, pos.coords.longitude, true);
      },
      () => say(STRINGS[lang].locationFailed),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
  });

  // Sending
  function setBusy(busy) {
    state.busy = busy;
    submit.disabled = busy;
    submit.classList.toggle("busy", busy);
    form.setAttribute("aria-busy", busy ? "true" : "false");
    submitLabel.dataset.t = busy ? "checking" : "sendReport";
    submitLabel.textContent = STRINGS[lang][submitLabel.dataset.t];
  }

  async function send(force) {
    if (state.busy) return;
    showError(null);
    setBusy(true);
    resultBox.hidden = true;
    let res, data;
    try {
      if (!state.dataUrl) state.dataUrl = await blobToDataUrl(state.photo);
      const f = form.elements;
      res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section, image: state.dataUrl, lat: +f.lat.value, lng: +f.lng.value,
          place_text: f.location.value, details: f.details.value,
          type: f.type ? f.type.value : undefined,
          species: f.species ? f.species.value : undefined,
          condition: f.condition ? f.condition.value : undefined,
          force: force === true,
        }),
      });
      data = await res.json().catch(() => ({}));
    } catch (e) {
      setBusy(false);
      showForm();
      return showError("errNetwork");
    }
    setBusy(false);
    if (!res.ok) {
      showForm();
      return showError(ERROR_KEYS[data.error] || (res.status === 413 ? "errTooLarge" : "errGeneric"));
    }
    state.result = data;
    if (data.saved && data.report && data.report.code) rememberReport(data.report.code, section);
    if (data.saved && data.report) reportMap.add(data.report);
    renderResult();
    resultBox.focus({ preventScroll: true });
    resultBox.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!state.photo) { showError("needPhoto"); return fileInput.focus(); }
    if (!form.elements.lat.value) { showError("needPin"); return form.querySelector("[data-locate]").focus(); }
    send(false);
  });

  function showForm() {
    resultBox.hidden = true;
    form.hidden = false;
    if (state.map) state.map.invalidateSize();
  }

  function resetForm() {
    form.reset();
    state.photo = state.dataUrl = state.result = null;
    if (state.previewUrl) URL.revokeObjectURL(state.previewUrl);
    state.previewUrl = null;
    preview.hidden = true;
    preview.removeAttribute("src");
    pickLabel.dataset.t = "photoPick";
    pickLabel.textContent = STRINGS[lang].photoPick;
    clearPin();
    showError(null);
  }

  // The answer: a result card, or "no pollution/animal seen" with a choice.
  function renderResult() {
    const data = state.result;
    if (!data) { resultBox.hidden = true; return; }
    const t = STRINGS[lang];
    let card;
    if (data.saved) {
      const r = data.report;
      card = el("div", { class: `result-card lvl-${r.severity}` },
        state.previewUrl && el("img", { class: "result-photo", src: state.previewUrl, alt: "" }),
        el("div", { class: "result-body" },
          el("p", { class: "result-kicker" }, t.resultSent),
          el("h2", { class: "result-label" }, labelFor(section, r.category, r.condition)),
          el("p", { class: "result-sev" }, el("span", {}, t.seriousness), severityChip(r.severity)),
          el("p", { class: "result-summary" }, summaryOf(r)),
          el("div", { class: "result-team" }, el("span", {}, t.sentTo), el("strong", {}, teamName(r.team))),
          el("p", { class: "hint" }, t.simNote),
          r.code && el("div", { class: "result-code" },
            el("span", {}, t.resultCode),
            el("strong", { dir: "ltr" }, prettyCode(r.code)),
            el("button", { type: "button", class: "btn btn-line btn-xs", onclick: () => copyCode(r.code) }, t.copyCode),
            el("p", { class: "hint" }, t.resultCodeHint)),
          el("div", { class: "result-actions" },
            el("button", { type: "button", class: "btn btn-primary", onclick: () => reportMap.focus(r.id) }, t.viewOnMap),
            r.code && el("a", { class: "btn btn-line", href: `track.html?code=${r.code}` }, t.trackThis),
            el("button", { type: "button", class: "btn btn-line", onclick: () => { resetForm(); showForm(); form.scrollIntoView({ block: "start" }); } }, t.reportAnother))));
    } else {
      const a = data.analysis || {};
      card = el("div", { class: "result-card warn" },
        state.previewUrl && el("img", { class: "result-photo", src: state.previewUrl, alt: "" }),
        el("div", { class: "result-body" },
          el("h2", { class: "result-label" }, section === "wildlife" ? t.notRelevantWildlife : t.notRelevantPollution),
          summaryOf(a) && el("p", { class: "result-summary" }, el("span", { class: "result-small" }, t.aiSaw + ": "), summaryOf(a)),
          el("p", {}, t.notRelevantBody),
          el("div", { class: "result-actions" },
            el("button", { type: "button", class: "btn btn-primary", onclick: () => {
              state.result = null; showForm();
              fileInput.value = ""; fileInput.click();
            } }, t.retake),
            el("button", { type: "button", class: "btn btn-line", disabled: state.busy, onclick: () => send(true) }, t.sendAnyway))));
    }
    resultBox.replaceChildren(card);
    resultBox.hidden = false;
    form.hidden = true;
  }

  languageHooks.push(() => {
    updatePinStatus();
    if (state.errorKey) showError(state.errorKey);
    if (state.result && !resultBox.hidden) renderResult();
  });
  updatePinStatus();
  return { form, state };
}

// The section's map: pins from /api/reports.
const reportMap = (() => {
  const box = document.querySelector("[data-reportmap]");
  if (!box) return { add() {}, focus() {} };
  const section = box.dataset.reportmap;
  const msg = box.parentElement.querySelector("[data-map-msg]");
  const reports = new Map();
  const markers = new Map();
  let map, layer, loading = null, msgKey = null, pendingFocus = null;

  function showMsg(key) {
    msgKey = key;
    msg.textContent = key ? STRINGS[lang][key] : "";
    msg.hidden = !key;
  }
  function colour(r) {
    if (section === "wildlife") return r.team === "Wildlife rescue team" ? "#D64545" : "#1C7FC4";
    if (r.status === "in_progress") return "#E0A526";
    if (r.status === "cleared") return "#1E8E5A";
    return "#D64545";
  }
  function popup(r) {
    const t = STRINGS[lang];
    const when = r.created_at ? new Intl.DateTimeFormat(lang === "ar" ? "ar-AE" : "en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date(r.created_at)) : "";
    const photo = /^https?:\/\//.test(r.photo_url || "") ? r.photo_url : null;
    return el("div", { class: "rpop", dir: lang === "ar" ? "rtl" : "ltr", lang },
      photo && el("a", { href: photo, target: "_blank", rel: "noopener" }, el("img", { src: photo, alt: "", loading: "lazy" })),
      el("p", { class: "rpop-label" }, labelFor(section, r.category, r.condition)),
      el("p", {}, severityChip(r.severity)),
      summaryOf(r) && el("p", { class: "rpop-sum" }, summaryOf(r)),
      r.place_text && el("p", { class: "rpop-meta" }, r.place_text),
      el("p", { class: "rpop-meta" }, `${t.sentTo}: ${teamName(r.team)}`),
      when && el("p", { class: "rpop-meta" }, el("time", { datetime: r.created_at }, when)));
  }
  function draw() {
    if (!map) return;
    layer.clearLayers();
    markers.clear();
    // Oldest first, so the newest pins sit on top.
    const list = [...reports.values()].sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)));
    for (const r of list) {
      if (!Number.isFinite(r.lat) || !Number.isFinite(r.lng)) continue;
      const m = L.circleMarker([r.lat, r.lng], {
        radius: 6 + 2 * (r.severity || 1), color: "#fff", weight: 2, fillColor: colour(r), fillOpacity: 0.92,
      }).bindPopup(() => popup(r), { maxWidth: 260, minWidth: 200 });
      m.addTo(layer);
      markers.set(r.id, m);
    }
    if (!loading) showMsg(reports.size ? null : "mapEmpty");
  }
  function openPending() {
    const m = pendingFocus && markers.get(pendingFocus);
    if (!m) return;
    pendingFocus = null;
    // Without animation, so the popup can pan the map to fit once it opens
    // (during a zoom animation it is clipped at the top of the map).
    map.setView(m.getLatLng(), Math.max(map.getZoom(), 15), { animate: false });
    m.openPopup();
  }
  function init() {
    if (map) return true;
    if (!window.L) { showMsg("mapNoLeaflet"); return false; }
    map = L.map(box, { center: MIRFA, zoom: 11, minZoom: 5 });
    tiles().addTo(map);
    layer = L.layerGroup().addTo(map);
    return true;
  }
  async function load() {
    if (loading) return loading;
    showMsg("mapLoading");
    loading = (async () => {
      try {
        const res = await fetch(`/api/reports?section=${section}`);
        if (!res.ok) throw new Error(res.status);
        const data = await res.json();
        for (const r of data.reports || []) reports.set(r.id, r);
        loading = null;
        draw();
      } catch (e) {
        loading = null;
        draw();
        showMsg("mapFailed");
      }
      openPending();
    })();
    return loading;
  }
  viewHooks.push(name => {
    if (name !== "map" || !init()) return;
    map.invalidateSize();
    load();
  });
  languageHooks.push(() => {
    if (msgKey) showMsg(msgKey);
    for (const m of markers.values()) if (m.isPopupOpen()) m.getPopup().update();
  });
  return {
    add(r) { reports.set(r.id, r); draw(); },
    focus(id) {
      pendingFocus = id;
      if (location.hash === "#map") openPending();
      else location.hash = "#map";
    },
  };
})();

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

// ---------------------------------------------------------------------
// Report tracking. A report's tracking code is the first 8 characters of
// its id (the API adds it as `code`). Codes of reports sent from this
// device are kept in localStorage, so track.html can list them.
// ---------------------------------------------------------------------
const MINE = "cad_my_reports";
const prettyCode = c => `${c.slice(0, 4)}-${c.slice(4)}`;
function myReports() {
  try { return (JSON.parse(localStorage.getItem(MINE)) || []).filter(r => r && /^[0-9A-F]{8}$/.test(r.code)); } catch (e) { return []; }
}
function rememberReport(code, section) {
  const list = [{ code, section, at: Date.now() }, ...myReports().filter(r => r.code !== code)].slice(0, 20);
  try { localStorage.setItem(MINE, JSON.stringify(list)); } catch (e) {}
}
function copyCode(code) {
  const text = prettyCode(code);
  (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject())
    .then(() => say(STRINGS[lang].copied), () => {});
}
// The three steps a report goes through, from the table's status.
const STEP_OF = { new: 0, in_progress: 1, cleared: 2 };
const STEP_KEYS = ["stReceived", "stHandling", "stResolved"];

const trackForm = document.querySelector("form[data-track]");
if (trackForm) {
  const input = trackForm.elements.code;
  const error = trackForm.querySelector(".form-error");
  const box = document.querySelector("[data-track-result]");
  const mineBox = document.querySelector("[data-track-mine]");
  const mineList = mineBox.querySelector("ul");
  let shown = null, errKey = null, known = {};

  function setError(key) {
    errKey = key;
    error.textContent = key ? STRINGS[lang][key] : "";
    error.hidden = !key;
  }
  const fmtDate = iso => new Intl.DateTimeFormat(lang === "ar" ? "ar-AE" : "en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date(iso));

  function card(r) {
    const t = STRINGS[lang], step = STEP_OF[r.status] ?? 0;
    const photo = /^https?:\/\//.test(r.photo_url || "") ? r.photo_url : null;
    return el("div", { class: "result-card track-card" },
      photo && el("img", { class: "result-photo", src: photo, alt: "" }),
      el("div", { class: "result-body" },
        el("p", { class: "result-kicker", dir: "ltr" }, prettyCode(r.code)),
        el("h2", { class: "result-label" }, labelFor(r.section, r.category, r.condition)),
        summaryOf(r) && el("p", { class: "result-summary" }, summaryOf(r)),
        el("ol", { class: "track-steps", "aria-label": t.trackStatus },
          ...STEP_KEYS.map((k, i) => el("li", { class: i < step ? "done" : i === step ? "now" : "", "aria-current": i === step ? "step" : false },
            el("span", { class: "dot", "aria-hidden": "true" }), el("b", {}, t[k])))),
        el("p", { class: "track-now" }, t[STEP_KEYS[step] + "Body"]),
        el("dl", { class: "track-facts" },
          el("dt", {}, t.trackSent), el("dd", {}, fmtDate(r.created_at)),
          r.team && el("dt", {}, t.trackTeam), r.team && el("dd", {}, teamName(r.team)),
          r.place_text && el("dt", {}, t.trackPlace), r.place_text && el("dd", {}, r.place_text)),
        el("p", { class: "hint" }, t.simNote)));
  }
  function render() {
    if (shown) box.replaceChildren(card(shown));
    box.hidden = !shown;
    const mine = myReports();
    mineBox.hidden = !mine.length;
    const t = STRINGS[lang];
    mineList.replaceChildren(...mine.map(m => {
      const r = known[m.code];
      return el("li", {}, el("button", { type: "button", class: "row track-row", onclick: () => lookUp(m.code) },
        el("b", { dir: "ltr" }, prettyCode(m.code)),
        el("span", {}, r ? labelFor(r.section, r.category, r.condition) : t[m.section === "wildlife" ? "wildlifePage" : "pollutionPage"] || ""),
        r && el("span", { class: `tag s-${{ new: "pending", in_progress: "review", cleared: "resolved" }[r.status] || "pending"}` }, t[STEP_KEYS[STEP_OF[r.status] ?? 0]])));
    }));
  }
  async function fetchCodes(codes) {
    const res = await fetch(`/api/track?codes=${codes.join(",")}`);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Object.assign(new Error(data.error || res.status), { code: data.error });
    for (const r of data.reports || []) known[r.code] = r;
    return data.reports || [];
  }
  async function lookUp(raw) {
    const code = String(raw || "").toUpperCase().replace(/^\s*CAD/, "").replace(/[^0-9A-F]/g, "");
    setError(null);
    if (code.length !== 8) { shown = null; render(); return setError("trackBadCode"); }
    input.value = prettyCode(code);
    const button = trackForm.querySelector("[type=submit]");
    button.disabled = true;
    try {
      await fetchCodes([code]);
      shown = known[code] || null;
      if (!shown) setError("trackNotFound");
      history.replaceState(null, "", `?code=${code}`);
    } catch (e) {
      shown = null;
      setError(e.code === "rate_limited" ? "trackRate" : "trackErr");
    } finally {
      button.disabled = false;
    }
    render();
    if (shown) box.focus();
  }
  trackForm.addEventListener("submit", e => { e.preventDefault(); lookUp(input.value); });
  languageHooks.push(() => { setError(errKey); render(); });

  const fromLink = new URLSearchParams(location.search).get("code");
  render();
  if (fromLink) lookUp(fromLink);
  // Fill in the status of this device's reports in one call.
  const mine = myReports().map(m => m.code).filter(c => c !== fromLink).slice(0, 10);
  if (mine.length) fetchCodes(mine).then(render, () => {});
}

// ---------------------------------------------------------------------
// Get Involved page: dates in the visitor's language, and a volunteer
// sign-up form that is a demo only. Nothing is sent or saved.
// ---------------------------------------------------------------------
function showDates() {
  const fmt = new Intl.DateTimeFormat(lang === "ar" ? "ar-AE" : "en-GB",
    { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  for (const node of document.querySelectorAll("time[data-date]")) node.textContent = fmt.format(new Date(node.dateTime));
}
languageHooks.push(showDates);
showDates();

const volunteerForm = document.querySelector("form[data-volunteer]");
if (volunteerForm) {
  const error = volunteerForm.querySelector(".form-error");
  const result = document.querySelector("[data-volunteer-result]");
  const activityKeys = { beach: "vBeach", marine: "vMarine", mangrove: "vMangrove", any: "vfAny" };
  let lastName = null, lastActivity = null;

  // "See opportunities" scrolls down to the list (a #opps link would
  // switch views, as the hash names the view).
  document.addEventListener("click", e => {
    const button = e.target.closest("[data-scroll]");
    if (button) document.getElementById(button.dataset.scroll).scrollIntoView();
  });

  // A "Join Now" button on an activity picks that activity in the form.
  document.addEventListener("click", e => {
    const link = e.target.closest("[data-activity]");
    if (link) volunteerForm.elements.activity.value = link.dataset.activity;
  });

  function showError(key) {
    error.textContent = STRINGS[lang][key];
    error.dataset.key = key;
    error.hidden = false;
  }

  function showThanks() {
    const t = STRINGS[lang];
    result.replaceChildren(el("div", { class: "result-card" },
      el("div", { class: "result-body" },
        el("p", { class: "result-kicker" }, t.vThanksKicker),
        el("h2", { class: "result-label" }, t.vThanksTitle(lastName)),
        el("p", { class: "result-team" }, el("span", {}, t.vThanksActivity), t[activityKeys[lastActivity]] || t.vfAny),
        el("p", { class: "result-summary" }, t.vThanksBody),
        el("div", { class: "result-actions" },
          el("a", { class: "btn btn-primary", href: "#home" }, t.vBack),
          el("button", { class: "btn btn-line", type: "button", onclick: () => {
            lastName = null;
            volunteerForm.reset();
            result.hidden = true;
            volunteerForm.hidden = false;
            volunteerForm.elements.name.focus();
          } }, t.vAnother)))));
  }

  volunteerForm.addEventListener("submit", e => {
    e.preventDefault();
    const f = volunteerForm.elements;
    error.hidden = true;
    if (!f.name.value.trim()) { f.name.focus(); return showError("vErrName"); }
    if (!f.email.validity.valid || !f.email.value.trim()) { f.email.focus(); return showError("vErrEmail"); }
    if (!f.area.value) { f.area.focus(); return showError("vErrArea"); }
    if (!f.consent.checked) { f.consent.focus(); return showError("vErrConsent"); }
    lastName = f.name.value.trim().split(/\s+/)[0];
    lastActivity = f.activity.value;
    showThanks();
    volunteerForm.hidden = true;
    result.hidden = false;
    result.focus();
  });

  languageHooks.push(() => {
    if (!error.hidden && error.dataset.key) error.textContent = STRINGS[lang][error.dataset.key];
    if (lastName && !result.hidden) showThanks();
  });
  // Coming back to the form after signing up starts a fresh one.
  viewHooks.push(name => {
    if (name === "join" && !result.hidden) {
      const activity = volunteerForm.elements.activity.value; // may come from a Join Now button
      lastName = null;
      volunteerForm.reset();
      volunteerForm.elements.activity.value = activity;
      result.hidden = true;
      volunteerForm.hidden = false;
    }
  });
}

applyLanguage();
showView();
reveal();
