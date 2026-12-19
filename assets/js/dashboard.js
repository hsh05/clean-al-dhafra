// Team dashboard: sample reports, headline numbers, report list, map,
// analytics and quick answers. Runs after site.js, which holds the page
// text (STRINGS), the language (lang), the toast (say) and view switching.

// ---------- Places, kinds of report and sample data ----------

// Places in Al Dhafra, with the kinds of ground found there.
const PLACES = [
  { id: "mirfaBeach", en: "Al Mirfa public beach", ar: "شاطئ المرفأ العام", at: [24.1205, 53.4415], hab: ["beach"] },
  { id: "mirfaMangroves", en: "Al Mirfa mangroves", ar: "أشجار القرم في المرفأ", at: [24.0935, 53.5070], hab: ["beach", "lagoon"] },
  { id: "ruwais", en: "Ruwais beach", ar: "شاطئ الرويس", at: [24.1300, 52.7180], hab: ["beach"] },
  { id: "jebelDhanna", en: "Jebel Dhanna", ar: "جبل الظنة", at: [24.1890, 52.6070], hab: ["beach", "sea"] },
  { id: "sirBaniYas", en: "Sir Bani Yas Island", ar: "جزيرة صير بني ياس", at: [24.3150, 52.6050], hab: ["beach", "oryx"] },
  { id: "marawah", en: "Marawah Island", ar: "جزيرة مروح", at: [24.2950, 53.2950], hab: ["sea", "seagrass"] },
  { id: "buTinah", en: "Bu Tinah shoals", ar: "شعاب بوطينة", at: [24.6200, 53.0500], hab: ["sea", "seagrass"] },
  { id: "delma", en: "Delma Island", ar: "جزيرة دلما", at: [24.5050, 52.3100], hab: ["beach", "sea", "seagrass"] },
  { id: "sila", en: "Al Sila beach", ar: "شاطئ السلع", at: [24.0420, 51.7560], hab: ["beach", "lagoon"] },
  { id: "ghayathi", en: "Ghayathi", ar: "غياثي", at: [23.8350, 52.8050], hab: ["desert"] },
  { id: "madinatZayed", en: "Madinat Zayed", ar: "مدينة زايد", at: [23.6850, 53.7050], hab: ["desert"] },
  { id: "liwa", en: "Liwa Oasis", ar: "واحة ليوا", at: [23.1350, 53.7700], hab: ["desert", "oryx"] },
];
const placeById = Object.fromEntries(PLACES.map(p => [p.id, p]));

// Kinds of report: type, photo, where they happen, and sample titles and
// descriptions in both languages. `name` is the STRINGS key for the kind.
const KINDS = {
  plastic: { type: "pollution", name: "pTypePlastic", img: "pollution.jpg", hab: ["beach", "lagoon"], w: 5, samples: [
    { en: ["Plastic bottles washed ashore", "Plastic bottles and bags scattered along the shoreline."], ar: ["زجاجات بلاستيكية جرفتها الأمواج", "زجاجات وأكياس بلاستيكية متناثرة على طول الشاطئ."] },
    { en: ["Litter left after a beach picnic", "Food wrappers, cans and cups left on the sand."], ar: ["نفايات متروكة بعد نزهة على الشاطئ", "أغلفة طعام وعلب وأكواب متروكة على الرمال."] },
    { en: ["Plastic bags caught in the mangroves", "Bags and wrappers tangled in the mangrove roots."], ar: ["أكياس بلاستيكية عالقة في أشجار القرم", "أكياس وأغلفة عالقة بين جذور أشجار القرم."] },
  ] },
  oil: { type: "pollution", name: "pTypeOil", img: "oil.jpg", hab: ["beach", "sea"], w: 2, samples: [
    { en: ["Tar balls on the sand", "Small black tar balls along the high-tide line."], ar: ["كرات قار على الرمال", "كرات قار سوداء صغيرة على خط المد العالي."] },
    { en: ["Oil sheen near the shore", "A thin rainbow sheen on the water close to the shore."], ar: ["طبقة زيت قرب الشاطئ", "طبقة لامعة رقيقة على سطح الماء قرب الشاطئ."] },
  ] },
  nets: { type: "pollution", name: "kindNets", img: "nets.jpg", hab: ["beach", "sea"], w: 2, samples: [
    { en: ["Abandoned fishing net", "A ghost net tangled on the rocks, a risk to turtles and fish."], ar: ["شبكة صيد مهجورة", "شبكة مهجورة عالقة على الصخور، تشكل خطراً على السلاحف والأسماك."] },
  ] },
  dumping: { type: "pollution", name: "pTypeDumping", img: "dumping.jpg", hab: ["desert"], w: 3, samples: [
    { en: ["Tyres dumped off the track", "Old tyres and household waste dumped in the desert."], ar: ["إطارات ملقاة بجانب الطريق الترابي", "إطارات قديمة ونفايات منزلية ملقاة في الصحراء."] },
    { en: ["Construction rubble by the road", "Concrete and rubble dumped beside the road."], ar: ["مخلفات بناء بجانب الطريق", "خرسانة وأنقاض ملقاة بجانب الطريق."] },
  ] },
  turtle: { type: "wildlife", name: "wTurtle", img: "wildlife.jpg", hab: ["beach", "sea"], w: 3, samples: [
    { en: ["Green turtle in the shallows", "A green sea turtle resting and feeding near the shore."], ar: ["سلحفاة خضراء في المياه الضحلة", "سلحفاة بحرية خضراء تستريح وتتغذى قرب الشاطئ."] },
    { en: ["Turtle tracks on the beach", "Fresh tracks leading up the beach, possibly to a nest."], ar: ["آثار سلحفاة على الشاطئ", "آثار حديثة تمتد على الشاطئ، وقد تقود إلى عش."] },
  ] },
  dugong: { type: "wildlife", name: "wDugong", img: "dugong.jpg", hab: ["seagrass"], w: 2, samples: [
    { en: ["Dugong feeding on seagrass", "A dugong surfacing to breathe over the seagrass beds."], ar: ["بقرة بحر تتغذى على الأعشاب البحرية", "بقرة بحر تصعد لتتنفس فوق مروج الأعشاب البحرية."] },
  ] },
  flamingo: { type: "wildlife", name: "kindFlamingo", img: "flamingo.jpg", hab: ["lagoon"], w: 2, samples: [
    { en: ["Flamingos in the lagoon", "Greater flamingos feeding in the shallow lagoon."], ar: ["طيور فلامنغو في البحيرة", "طيور الفلامنغو الكبير تتغذى في البحيرة الضحلة."] },
  ] },
  oryx: { type: "wildlife", name: "kindOryx", img: "oryx.jpg", hab: ["oryx"], w: 1, samples: [
    { en: ["Arabian oryx herd", "A small herd of Arabian oryx grazing near the dunes."], ar: ["قطيع من المها العربي", "قطيع صغير من المها العربي يرعى قرب الكثبان."] },
  ] },
  // Kinds that only live reports use (w: 0, so no samples are made).
  otherPollution: { type: "pollution", name: "kindOtherPollution", img: "pollution.jpg", hab: [], w: 0, samples: [] },
  dolphin: { type: "wildlife", name: "kindDolphin", img: "wildlife.jpg", hab: [], w: 0, samples: [] },
  bird: { type: "wildlife", name: "kindBird", img: "flamingo.jpg", hab: [], w: 0, samples: [] },
  otherWildlife: { type: "wildlife", name: "kindOtherWildlife", img: "wildlife.jpg", hab: [], w: 0, samples: [] },
};
const STATUSES = ["pending", "review", "resolved"];
const STATUS_KEY = { pending: "sPending", review: "sReview", resolved: "sResolved" };
const TYPE_KEY = { pollution: "tPollution", wildlife: "tWildlife" };
const TYPE_COLOR = { pollution: "#1E8E5A", wildlife: "#1C7FC4" };
const DAY = 86400000;
const IMG = f => `assets/images/${f}`;

// The sample reports are made the same way on every visit (a seeded
// random sequence) and dated relative to now, so the demo stays current.
function sampleReports() {
  let seed = 20261212;
  const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pick = a => a[Math.floor(rnd() * a.length)];
  const kinds = Object.entries(KINDS).flatMap(([k, v]) => Array(v.w).fill(k));
  const now = Date.now(), out = [];
  for (let i = 0; i < 110; i++) {
    const kind = pick(kinds), K = KINDS[kind];
    const place = pick(PLACES.filter(p => p.hab.some(h => K.hab.includes(h))));
    // More reports lately: the age leans towards today.
    const age = (1 - Math.sqrt(rnd())) * 90 * DAY + rnd() * 6 * 3600000;
    const days = age / DAY, r = rnd();
    const status = days < 3 ? (r < .7 ? "pending" : "review")
      : days < 14 ? (r < .3 ? "pending" : r < .7 ? "review" : "resolved")
      : (r < .08 ? "pending" : r < .2 ? "review" : "resolved");
    const spread = place.hab.includes("desert") || place.hab.includes("seagrass") ? .04 : .008;
    out.push({ id: "s" + (i + 1), kind, type: K.type, place: place.id, status, ts: now - age,
      lat: place.at[0] + (rnd() - .5) * spread, lng: place.at[1] + (rnd() - .5) * spread * 1.6,
      sample: Math.floor(rnd() * K.samples.length) });
  }
  return out;
}

// What this device changed: reports added, statuses changed and settings.
const STORE = "cad_dashboard";
let saved = { added: [], status: {}, range: "30D", email: true };
try { Object.assign(saved, JSON.parse(localStorage.getItem(STORE)) || {}); } catch (e) {}
const persist = () => { try { localStorage.setItem(STORE, JSON.stringify(saved)); } catch (e) {} };

let BASE = sampleReports();

// ---------- Live reports and the logged-in team ----------
// Reports residents sent through the site come from /api/team-reports,
// only of the team's own kinds; the sample reports are filtered the same
// way. A live report's status is saved in the database (the table's
// new / in_progress / cleared), so the resident sees it when tracking.
let TEAM = null; // { team, sections } once logged in
let LIVE = [];
const FROM_DB = { new: "pending", in_progress: "review", cleared: "resolved" };
const TO_DB = { pending: "new", review: "in_progress", resolved: "cleared" };
const LIVE_KIND = {
  pollution: { plastic: "plastic", oil: "oil", dumping: "dumping", other: "otherPollution" },
  wildlife: { turtle: "turtle", dugong: "dugong", dolphin: "dolphin", bird: "bird", other: "otherWildlife" },
};
// The nearest known place, so places and analytics count live reports too.
function nearestPlace(lat, lng) {
  let best = PLACES[0], d = Infinity;
  for (const p of PLACES) {
    const dd = (p.at[0] - lat) ** 2 + ((p.at[1] - lng) * Math.cos(lat * Math.PI / 180)) ** 2;
    if (dd < d) { d = dd; best = p; }
  }
  return best.id;
}
function fromLive(x) {
  const type = x.section === "wildlife" ? "wildlife" : "pollution";
  return { id: "live-" + x.id, uuid: x.id, live: true, code: x.code, type,
    kind: LIVE_KIND[type][x.category] || LIVE_KIND[type].other,
    place: nearestPlace(x.lat, x.lng), placeText: x.place_text || "",
    status: FROM_DB[x.status] || "pending", ts: Date.parse(x.created_at) || Date.now(),
    lat: x.lat, lng: x.lng, photo: /^https?:\/\//.test(x.photo_url || "") ? x.photo_url : null,
    summary: { en: x.summary_en || x.summary_ar || "", ar: x.summary_ar || x.summary_en || "" },
    details: x.details || "", severity: x.severity };
}
const forTeam = r => !TEAM || TEAM.sections.includes(r.type);
const all = () => [...LIVE, ...[...saved.added, ...BASE].map(r => ({ ...r, status: saved.status[r.id] || r.status }))]
  .filter(forTeam).sort((a, b) => b.ts - a.ts);
const byId = id => all().find(r => r.id === id);

// ---------- Helpers ----------
const T = () => STRINGS[lang];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const locale = () => lang === "ar" ? "ar-u-nu-latn" : "en-GB";
const title = r => r.live ? (r.summary[lang] || T()[KINDS[r.kind].name]) : r.title ?? KINDS[r.kind].samples[r.sample][lang][0];
const desc = r => r.live ? (r.details || r.summary[lang] || "") : r.desc ?? KINDS[r.kind].samples[r.sample][lang][1];
const placeName = r => r.placeText || placeById[r.place][lang];
const photo = r => r.photo || IMG(KINDS[r.kind].img);
const liveTag = r => r.live ? `<span class="tag live">${esc(T().dLive)}</span>` : "";
const kindName = k => T()[KINDS[k].name];
function ago(ts) {
  const m = Math.round((Date.now() - ts) / 60000), f = new Intl.RelativeTimeFormat(locale(), { numeric: "auto", style: "short" });
  return m < 1 ? f.format(0, "second") : m < 60 ? f.format(-m, "minute") : m < 1440 ? f.format(-Math.round(m / 60), "hour") : f.format(-Math.round(m / 1440), "day");
}
const tag = s => `<span class="tag s-${s}">${esc(T()[STATUS_KEY[s]])}</span>`;
const within = (r, days, from = 0) => Date.now() - r.ts < (days + from) * DAY && Date.now() - r.ts >= from * DAY;
const pct = (a, b) => b ? Math.round((a - b) / b * 100) : a ? 100 : 0;
const ICON = {
  pollution: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z",
  wildlife: "M4.5 7a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zm4.5-4a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zm6 0a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zm4.5 4a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zm-2.16 7.86c-.87-1.02-1.6-1.89-2.48-2.91-.46-.54-1.05-1.08-1.75-1.32a3.4 3.4 0 0 0-2.23 0c-.7.24-1.28.78-1.75 1.32-.87 1.02-1.6 1.89-2.48 2.91-1.31 1.31-2.92 2.76-2.62 4.79.29 1.02 1.02 2.03 2.33 2.32.73.15 3.06-.44 5.54-.44h.18c2.48 0 4.81.58 5.54.44 1.31-.29 2.04-1.31 2.33-2.32.31-2.04-1.3-3.49-2.61-4.79z",
  pending: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z",
  resolved: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
  arrow: "M5.01 12.98H16.17L11.29 17.85C10.92 18.28 10.92 18.89 11.29 19.31C11.67 19.68 12.32 19.68 12.70 19.31L19.31 12.70C19.68 12.32 19.68 11.67 19.31 11.29L12.70 4.68C12.32 4.31 11.67 4.31 11.29 4.68C10.92 5.10 10.92 5.71 11.29 6.09L16.17 11.01H5.01C4.45 11.01 3.98 11.43 3.98 12.0C3.98 12.56 4.45 12.98 5.01 12.98Z",
  close: "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
};
const svg = (d, cls = "ic") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

// ---------- Overview ----------
const F = { type: "all", status: "all", q: "" }; // report list filters

function renderKpis() {
  const R = all(), t = T();
  const n = (type, d, from) => R.filter(r => r.type === type && within(r, d, from)).length;
  const res = (d, from) => R.filter(r => r.status === "resolved" && within(r, d, from)).length;
  const cards = [
    ["pollution", n("pollution", 30), t.kTrend(pct(n("pollution", 30), n("pollution", 30, 30))), t.kPollution, TYPE_COLOR.pollution],
    ["wildlife", n("wildlife", 30), t.kTrend(pct(n("wildlife", 30), n("wildlife", 30, 30))), t.kWildlife, TYPE_COLOR.wildlife],
    ["pending", R.filter(r => r.status === "pending").length, t.kPendingSub, t.kPending, "#D64545"],
    ["resolved", res(30), t.kLast30, t.kResolved, "#0B4A8B"],
  ];
  // A team that sees one kind of report gets no card for the other kind.
  $("#kpis").innerHTML = cards.filter(([k]) => !TYPE_KEY[k] || TEAM.sections.includes(k)).map(([k, v, sub, label, c]) =>
    `<button class="kpi" type="button" data-kpi="${k}"><span class="ico" style="background:${c}">${svg(ICON[k])}</span><span><b>${v}</b><span class="k-l">${esc(label)}</span><small>${esc(sub)}</small></span></button>`).join("");
}
$("#kpis").addEventListener("click", e => {
  const k = e.target.closest("[data-kpi]")?.dataset.kpi;
  if (!k) return;
  Object.assign(F, { type: "all", status: "all", q: "" });
  if (k === "pollution" || k === "wildlife") F.type = k; else F.status = k;
  $("#q").value = "";
  location.hash = "#reports";
});

const rowHtml = r => `<li><button class="row" type="button" data-open="${r.id}"><img class="thumb" src="${esc(photo(r))}" alt="" loading="lazy"><span class="g"><b>${esc(title(r))}${liveTag(r)}</b><small>${esc(placeName(r))} · ${esc(kindName(r.kind))}</small></span><span class="r">${tag(r.status)}<small>${esc(ago(r.ts))}</small></span></button></li>`;
function renderRecent() { $("#recent").innerHTML = all().slice(0, 4).map(rowHtml).join(""); }

// ---------- Reports list ----------
function chipsHtml(items, current, attr) {
  return items.map(([v, label, s]) => `<button class="chip${s ? " s-" + s : ""}" type="button" data-${attr}="${v}" aria-pressed="${current === v}">${s ? '<i class="dot"></i>' : ""}${esc(label)}</button>`).join("");
}
function renderList() {
  const t = T(), R = all(), q = F.q.trim().toLowerCase();
  $("#typeChips").innerHTML = TEAM.sections.length > 1 ? chipsHtml([["all", t.dAll], ["pollution", t.tPollution], ["wildlife", t.tWildlife]], F.type, "type") : "";
  $("#statusChips").innerHTML = chipsHtml([["all", t.dAll], ...STATUSES.map(s => [s, t[STATUS_KEY[s]], s])], F.status, "status");
  const list = R.filter(r => (F.type === "all" || r.type === F.type) && (F.status === "all" || r.status === F.status) &&
    (!q || [title(r), placeName(r), kindName(r.kind), placeById[r.place].en, placeById[r.place].ar].join(" ").toLowerCase().includes(q)));
  $("#count").textContent = t.dShowing(list.length, R.length);
  $("#list").innerHTML = list.length ? list.map(rowHtml).join("") : `<li class="empty">${esc(t.dNoMatch)}</li>`;
}
$("#typeChips").addEventListener("click", e => { const b = e.target.closest("[data-type]"); if (b) { F.type = b.dataset.type; renderList(); } });
$("#statusChips").addEventListener("click", e => { const b = e.target.closest("[data-status]"); if (b) { F.status = b.dataset.status; renderList(); } });
$("#q").addEventListener("input", e => { F.q = e.target.value; renderList(); });

// ---------- Report details and new report ----------
const sheet = $("#sheet");
sheet.addEventListener("click", e => { if (e.target === sheet) sheet.close(); });
document.addEventListener("click", e => {
  const b = e.target.closest("[data-open]");
  if (b) { e.preventDefault(); openReport(b.dataset.open); }
});
function openReport(id) {
  const r = byId(id), t = T();
  if (!r) return;
  sheet.innerHTML = `<img class="sheet-img" src="${esc(photo(r))}" alt="">
    <button class="x" type="button" data-close aria-label="${esc(t.dClose)}">${svg(ICON.close)}</button>
    <div class="sheet-body"><h2>${esc(title(r))}</h2>
    <p class="meta">${esc(placeName(r))} · ${esc(t[TYPE_KEY[r.type]])} · ${esc(kindName(r.kind))} · ${esc(ago(r.ts))}</p>
    <p class="desc">${esc(desc(r))}</p>
    ${r.live && r.code ? `<p class="meta">${esc(t.dCode)}: <b class="sheet-code" dir="ltr">${esc(r.code.slice(0, 4) + "-" + r.code.slice(4))}</b>${liveTag(r)}</p>` : ""}
    <form class="form" method="dialog"><label class="field"><span>${esc(t.dStatus)}</span><select name="status">${STATUSES.map(s => `<option value="${s}"${s === r.status ? " selected" : ""}>${esc(t[STATUS_KEY[s]])}</option>`).join("")}</select></label>
    <div class="acts">${r.live ? `<button class="btn btn-line btn-danger" type="button" data-remove-report>${esc(t.dRemove)}</button>` : ""}<button class="btn btn-line" type="button" data-locate-report="${r.id}">${esc(t.dLocate)}</button><button class="btn btn-primary btn-sm" type="submit">${esc(t.dSave)}</button></div></form></div>`;
  const remove = sheet.querySelector("[data-remove-report]");
  if (remove) remove.addEventListener("click", async () => {
    if (!confirm(t.dRemoveAsk)) return;
    try {
      const res = await fetch("/api/team-reports", { method: "DELETE", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: r.uuid }) });
      if (res.status === 401) return lock();
      if (!res.ok && res.status !== 404) throw new Error(res.status);
      LIVE = LIVE.filter(x => x.id !== r.id);
      sheet.close(); refresh(); say(t.dRemoved);
    } catch (err) { say(t.dRemoveFail); }
  });
  sheet.querySelector("form").addEventListener("submit", async e => {
    const s = e.target.status.value;
    if (r.live) {
      if (s === r.status) return say(t.dStatusSaved);
      try {
        const res = await fetch("/api/team-reports", { method: "PATCH", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: r.uuid, status: TO_DB[s] }) });
        const data = await res.json().catch(() => ({}));
        if (res.status === 401) return lock();
        if (!res.ok || !data.report) throw new Error(data.error || res.status);
        LIVE = LIVE.map(x => x.id === r.id ? fromLive(data.report) : x);
        refresh(); say(t.dStatusSaved);
      } catch (err) { say(t.dSaveFail); }
      return;
    }
    if (s !== r.status) {
      saved.status[r.id] = s;
      const own = saved.added.find(x => x.id === r.id);
      if (own) { own.status = s; delete saved.status[r.id]; }
      persist(); refresh();
    }
    say(t.dStatusSaved);
  });
  sheet.showModal();
}
sheet.addEventListener("click", e => {
  if (e.target.closest("[data-close]")) sheet.close();
  const loc = e.target.closest("[data-locate-report]");
  if (loc) { sheet.close(); focusId = loc.dataset.locateReport; if (location.hash === "#map") showMap(); else location.hash = "#map"; }
});

$("#newReport").addEventListener("click", () => {
  const t = T();
  const kindOpts = type => Object.keys(KINDS).filter(k => KINDS[k].type === type).map(k => `<option value="${k}">${esc(kindName(k))}</option>`).join("");
  sheet.innerHTML = `<button class="x" type="button" data-close aria-label="${esc(t.dClose)}">${svg(ICON.close)}</button>
    <div class="sheet-body"><h2>${esc(t.dNewTitle)}</h2>
    <form class="form" id="newForm" novalidate>
      <label class="field"><span>${esc(t.fTitle)}</span><input name="title" required maxlength="80"></label>
      <label class="field"><span>${esc(t.dType)}</span><select name="type">${TEAM.sections.map(k => `<option value="${k}">${esc(k === "pollution" ? t.tPollution : t.tWildlife)}</option>`).join("")}</select></label>
      <label class="field"><span>${esc(t.fKind)}</span><select name="kind">${kindOpts("pollution")}</select></label>
      <label class="field"><span>${esc(t.fPlace)}</span><select name="place">${PLACES.map(p => `<option value="${p.id}">${esc(p[lang])}</option>`).join("")}</select></label>
      <label class="field"><span>${esc(t.fDesc)}</span><textarea name="desc" maxlength="400"></textarea></label>
      <div class="acts"><button class="btn btn-line" type="button" data-close>${esc(t.dCancel)}</button><button class="btn btn-primary btn-sm" type="submit">${esc(t.dAdd)}</button></div>
    </form></div>`;
  const form = $("#newForm");
  // A team can only add reports to its own sections, so the type list holds just those.
  const firstType = F.type !== "all" && TEAM.sections.includes(F.type) ? F.type : TEAM.sections[0];
  form.type.value = firstType; form.kind.innerHTML = kindOpts(firstType);
  form.type.addEventListener("change", () => { form.kind.innerHTML = kindOpts(form.type.value); });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = form.title.value.trim();
    if (!name) { say(t.dNeedTitle); form.title.focus(); return; }
    const p = placeById[form.place.value];
    saved.added.unshift({ id: "u" + Date.now(), kind: form.kind.value, type: form.type.value, place: p.id, status: "pending", ts: Date.now(),
      lat: p.at[0] + (Math.random() - .5) * .006, lng: p.at[1] + (Math.random() - .5) * .01,
      title: name, desc: form.desc.value.trim() || t.dNoDesc });
    persist(); sheet.close();
    Object.assign(F, { type: "all", status: "all", q: "" }); $("#q").value = "";
    refresh(); say(t.dAdded);
  });
  sheet.showModal();
  form.title.focus();
});

// ---------- Maps ----------
const MF = { types: { pollution: true, wildlife: true }, statuses: { pending: true, review: true, resolved: true } };
const maps = {};
let focusId = null;
const TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const ATTRIB = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
const REGION = L.latLngBounds([22.9, 51.6], [24.75, 54.2]);

// The maps can be dragged and zoomed freely (mouse wheel, pinch, +/-, or
// double-click); "Show all" brings the reports back into view. They are not
// locked to a box: on a wide screen the zoomed-out view is wider than any
// box around Al Dhafra, and Leaflet then snaps every drag back.
function makeMap(id) {
  const map = L.map(id, { minZoom: 5, maxZoom: 18, worldCopyJump: false });
  L.tileLayer(TILES, { maxZoom: 18, attribution: ATTRIB }).addTo(map);
  map.fitBounds(REGION);
  return { map, layer: L.layerGroup().addTo(map), markers: {} };
}
function popupHtml(r) {
  const t = T();
  return `<div class="pop" dir="${lang === "ar" ? "rtl" : "ltr"}"><img src="${esc(photo(r))}" alt=""><div><b>${esc(title(r))}</b><small>${esc(placeName(r))} · ${esc(ago(r.ts))}</small>${tag(r.status)}<br><a class="more" href="#" data-open="${r.id}">${esc(t.dOpen)}${svg(ICON.arrow, "ic flip")}</a></div></div>`;
}
function drawMarkers(m, list) {
  m.layer.clearLayers(); m.markers = {};
  for (const r of list) {
    const icon = L.divIcon({ className: "", iconSize: [30, 30], iconAnchor: [15, 15], popupAnchor: [0, -14],
      html: `<span class="pin s-${r.status}" title="${esc(title(r))}">${svg(ICON[r.type])}</span>` });
    const mk = L.marker([r.lat, r.lng], { icon, title: title(r), riseOnHover: true, keyboard: true }).bindPopup(popupHtml(r), { maxWidth: 300 });
    mk.addTo(m.layer); m.markers[r.id] = mk;
  }
}
const mapVisible = r => MF.types[r.type] && MF.statuses[r.status];

function showOverviewMap() {
  if (!maps.ov) maps.ov = makeMap("ovmap");
  maps.ov.map.invalidateSize();
  drawMarkers(maps.ov, all().filter(r => r.status !== "resolved"));
}
function renderMapFilters() {
  const t = T();
  const toggle = (group, v, label, s) => `<button class="chip${s ? " s-" + s : ""}" type="button" data-mf="${group}:${v}" aria-pressed="${MF[group][v]}">${s ? '<i class="dot"></i>' : svg(ICON[v])}${esc(label)}</button>`;
  $("#mapTypes").innerHTML = toggle("types", "pollution", t.tPollution) + toggle("types", "wildlife", t.tWildlife);
  $("#mapStatuses").innerHTML = STATUSES.map(s => toggle("statuses", s, t[STATUS_KEY[s]], s)).join("");
}
function showMap() {
  if (!maps.big) maps.big = makeMap("bigmap");
  const m = maps.big, R = all(), focus = focusId && byId(focusId);
  focusId = null;
  // A report shown from its details gets its pin shown even if its
  // filter was off.
  if (focus) { MF.types[focus.type] = true; MF.statuses[focus.status] = true; }
  const list = R.filter(mapVisible);
  renderMapFilters();
  m.map.invalidateSize();
  drawMarkers(m, list);
  $("#mapCount").textContent = T().dShowing(list.length, R.length);
  if (focus) {
    m.map.setView([focus.lat, focus.lng], 12);
    m.markers[focus.id].openPopup();
  }
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-mf]");
  if (!b) return;
  const [g, v] = b.dataset.mf.split(":");
  MF[g][v] = !MF[g][v];
  showMap();
});
$("#fitAll").addEventListener("click", () => {
  const ls = Object.values(maps.big.markers);
  if (ls.length) maps.big.map.fitBounds(L.featureGroup(ls).getBounds().pad(.15)); else maps.big.map.fitBounds(REGION);
});

// ---------- Charts ----------
let range = ["7D", "30D", "90D"].includes(saved.range) ? saved.range : "30D";
// Each range is split into buckets: days for 7D, 3 days for 30D, weeks for 90D.
const RANGES = { "7D": { n: 7, d: 1 }, "30D": { n: 10, d: 3 }, "90D": { n: 13, d: 7 } };
function series() {
  const { n, d } = RANGES[range], now = Date.now(), R = all();
  const b = Array.from({ length: n }, (_, i) => ({ end: now - (n - 1 - i) * d * DAY, pollution: 0, wildlife: 0 }));
  for (const r of R) {
    const i = n - 1 - Math.floor((now - r.ts) / (d * DAY));
    if (i >= 0 && i < n) b[i][r.type]++;
  }
  return b;
}
const shortDate = ts => new Date(ts).toLocaleDateString(locale(), { month: "short", day: "numeric" });
// The chart is drawn at the width of its panel, so its text stays at
// normal size; it is redrawn when the window is resized.
function chartHtml(W) {
  W = Math.max(280, Math.round(W || 600));
  const t = T(), b = series(), n = b.length, H = W < 500 ? 220 : 260, L0 = 34, R0 = 12, T0 = 12, B0 = 28, iw = W - L0 - R0, ih = H - T0 - B0;
  const max = Math.max(4, ...b.map(x => Math.max(x.pollution, x.wildlife)));
  const step = Math.ceil(max / 4), top = step * 4;
  const X = i => L0 + iw * i / (n - 1), Y = v => T0 + ih - ih * v / top;
  const curve = pts => pts.reduce((d, [x, y], i) => i ? d + ` C${(pts[i - 1][0] + x) / 2},${pts[i - 1][1]} ${(pts[i - 1][0] + x) / 2},${y} ${x},${y}` : `M${x},${y}`, "");
  const line = (key, c) => {
    const p = b.map((x, i) => [X(i), Y(x[key])]), d = curve(p);
    return `<path d="${d} L${X(n - 1)},${Y(0)} L${X(0)},${Y(0)}Z" fill="${c}" fill-opacity=".1"/><path d="${d}" fill="none" stroke="${c}" stroke-width="2.5"/>${p.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" style="fill:var(--surface)" stroke="${c}" stroke-width="2"/>`).join("")}`;
  };
  const ticks = [0, 1, 2, 3, 4].map(k => Math.round(k * (n - 1) / 4));
  return `<div class="key"><span><i style="background:${TYPE_COLOR.pollution}"></i>${esc(t.tPollution)}</span><span><i style="background:${TYPE_COLOR.wildlife}"></i>${esc(t.tWildlife)}</span></div>
  <div class="chart" dir="ltr"><div class="ctip" hidden></div><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" data-w="${W}" role="img" aria-label="${esc(t.dTrend)}: ${esc(t["rLong" + range.slice(0, -1)])}">
  ${[0, 1, 2, 3, 4].map(k => `<line x1="${L0}" x2="${W - R0}" y1="${Y(k * step)}" y2="${Y(k * step)}" style="stroke:var(--line)"/><text x="${L0 - 8}" y="${Y(k * step) + 4}" text-anchor="end">${k * step}</text>`).join("")}
  ${ticks.map(i => `<text x="${X(i)}" y="${H - 6}" text-anchor="middle">${esc(shortDate(b[i].end))}</text>`).join("")}
  <line class="cx" x1="0" x2="0" y1="${T0}" y2="${T0 + ih}" style="stroke:var(--line-2)" visibility="hidden"/>
  ${line("wildlife", TYPE_COLOR.wildlife)}${line("pollution", TYPE_COLOR.pollution)}
  <rect x="${L0}" y="${T0}" width="${iw}" height="${ih}" fill="transparent" data-hover/></svg></div>`;
}
document.addEventListener("pointermove", e => {
  const rect = e.target.closest?.("[data-hover]");
  for (const tip of document.querySelectorAll(".ctip")) {
    const chart = tip.parentElement;
    if (!rect || !chart.contains(rect)) { tip.hidden = true; chart.querySelector(".cx").setAttribute("visibility", "hidden"); }
  }
  if (!rect) return;
  const chart = rect.closest(".chart"), svgEl = chart.querySelector("svg"), box = svgEl.getBoundingClientRect();
  const b = series(), n = b.length, W = +svgEl.dataset.w, L0 = 34, iw = W - L0 - 12;
  const i = Math.max(0, Math.min(n - 1, Math.round(((e.clientX - box.left) / box.width * W - L0) / iw * (n - 1))));
  const x = L0 + iw * i / (n - 1), t = T(), tip = chart.querySelector(".ctip"), cx = chart.querySelector(".cx");
  cx.setAttribute("x1", x); cx.setAttribute("x2", x); cx.setAttribute("visibility", "visible");
  tip.innerHTML = `<b>${esc(shortDate(b[i].end))}</b><br>${esc(t.tPollution)}: ${b[i].pollution} · ${esc(t.tWildlife)}: ${b[i].wildlife}`;
  tip.hidden = false;
  tip.style.left = Math.max(70, Math.min(box.width - 70, x / W * box.width)) + "px";
});
function rangeButtons() {
  const t = T();
  for (const el of document.querySelectorAll("[data-range]"))
    el.innerHTML = ["7D", "30D", "90D"].map(r => `<button type="button" data-r="${r}" aria-pressed="${r === range}" title="${esc(t["rLong" + r.slice(0, -1)])}">${esc(t["r" + r.slice(0, -1)])}</button>`).join("");
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-r]");
  if (!b) return;
  range = b.dataset.r;
  renderCharts();
});
function renderCharts() {
  rangeButtons();
  for (const el of document.querySelectorAll("[data-trend]")) if (el.offsetParent) el.innerHTML = chartHtml(el.clientWidth);
}
let resizeTimer, lastWidth = innerWidth;
addEventListener("resize", () => {
  if (innerWidth === lastWidth) return;
  lastWidth = innerWidth;
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(renderCharts, 150);
});

// ---------- Analytics ----------
function bars(rows, total, color) {
  return rows.map(([label, n, c]) => `<li><span class="bl"><span>${esc(label)}</span><b>${n}</b></span><span class="bt"><span style="width:${total ? n / total * 100 : 0}%;--c:${c || color}"></span></span></li>`).join("");
}
function renderAnalytics() {
  renderCharts();
  const t = T(), days = { "7D": 7, "30D": 30, "90D": 91 }[range], R = all().filter(r => within(r, days));
  const p = R.filter(r => r.type === "pollution").length, w = R.length - p, C = 2 * Math.PI * 58, share = R.length ? p / R.length : 0;
  $("#donut").innerHTML = `<div class="donut"><svg viewBox="0 0 160 160" role="img" aria-label="${esc(t.tPollution)} ${p}, ${esc(t.tWildlife)} ${w}">
    <circle cx="80" cy="80" r="58" fill="none" stroke="${TYPE_COLOR.wildlife}" stroke-width="20"/>
    <circle cx="80" cy="80" r="58" fill="none" stroke="${TYPE_COLOR.pollution}" stroke-width="20" stroke-dasharray="${C * share} ${C}" transform="rotate(-90 80 80)"/>
    <text x="80" y="80" text-anchor="middle" style="font:800 30px var(--serif);fill:var(--ink)">${R.length}</text>
    <text x="80" y="102" text-anchor="middle" style="font:500 13px var(--sans);fill:var(--muted)">${esc(t.dTotal)}</text></svg>
    <ul><li><i style="background:${TYPE_COLOR.pollution}"></i>${esc(t.tPollution)}<b>${Math.round(share * 100)}%</b></li><li><i style="background:${TYPE_COLOR.wildlife}"></i>${esc(t.tWildlife)}<b>${R.length ? 100 - Math.round(share * 100) : 0}%</b></li></ul></div>`;
  const count = key => Object.entries(R.reduce((m, r) => (m[key(r)] = (m[key(r)] || 0) + 1, m), {})).sort((a, b) => b[1] - a[1]);
  const places = count(r => r.place).slice(0, 5);
  $("#topPlaces").innerHTML = bars(places.map(([id, n]) => [placeById[id][lang], n]), places[0]?.[1] || 1, "var(--fill)");
  const kinds = count(r => r.kind);
  $("#byKind").innerHTML = bars(kinds.map(([k, n]) => [kindName(k), n, TYPE_COLOR[KINDS[k].type]]), kinds[0]?.[1] || 1);
  $("#byStatus").innerHTML = bars(STATUSES.map(s => [t[STATUS_KEY[s]], R.filter(r => r.status === s).length, { pending: "#D64545", review: "#E0A526", resolved: "#1E8E5A" }[s]]), R.length);
}

// ---------- Ask AI ----------
// Questions go to /api/ask, which asks an OpenAI model. The page sends a
// summary of the reports it shows (counts and the latest 40 reports), so
// answers match the dashboard, including reports added on this device.
// If the AI cannot be reached (for example on a plain local server), a
// quick answer worked out on the page is shown instead, marked as such.
const chat = []; // [who ("u" or "a"), text, isFallback]
let asking = false;

function aiContext() {
  const R = all(), now = Date.now();
  const count = (list, key) => list.reduce((m, r) => (m[key(r)] = (m[key(r)] || 0) + 1, m), {});
  const sum = list => ({ total: list.length, by_type: count(list, r => r.type), by_status: count(list, r => r.status),
    by_kind: count(list, r => r.kind), by_place: count(list, r => placeById[r.place].en) });
  return {
    note: "Demo data shown on the dashboard. Status: pending = awaiting review, review = under review, resolved = dealt with.",
    today: new Date(now).toISOString().slice(0, 10),
    places: PLACES.map(p => ({ en: p.en, ar: p.ar })),
    kinds: Object.fromEntries(Object.keys(KINDS).map(k => [k, { type: KINDS[k].type, en: STRINGS.en[KINDS[k].name], ar: STRINGS.ar[KINDS[k].name] }])),
    all_time: sum(R),
    last_7_days: sum(R.filter(r => within(r, 7))),
    last_30_days: sum(R.filter(r => within(r, 30))),
    previous_30_days: sum(R.filter(r => within(r, 30, 30))),
    latest_reports: R.slice(0, 40).map(r => ({ title: title(r), type: r.type, kind: r.kind, place: placeById[r.place].en,
      status: r.status, days_ago: Math.round((now - r.ts) / DAY * 10) / 10 })),
  };
}

// A quick answer worked out on the page, used only when the AI is not
// available.
function answer(q) {
  const t = T(), R = all(), re = t.aiRe, s = q.toLowerCase();
  const last30 = R.filter(r => within(r, 30)), last7 = R.filter(r => within(r, 7));
  if (re.howto.test(s)) return t.aHowTo;
  if (re.summary.test(s)) return t.aSummary(last7.filter(r => r.type === "pollution").length, last7.filter(r => r.type === "wildlife").length,
    R.filter(r => r.status === "pending").length, R.filter(r => r.status === "resolved").length);
  if (re.pending.test(s)) return t.aPending(R.filter(r => r.status === "pending").length, R.filter(r => r.status === "review").length);
  if (re.area.test(s)) {
    const m = {};
    last30.filter(r => r.type === "pollution").forEach(r => m[r.place] = (m[r.place] || 0) + 1);
    const top = Object.entries(m).sort((a, b) => b[1] - a[1])[0];
    return top ? t.aArea(placeById[top[0]][lang], top[1]) : t.aNoPollution;
  }
  for (const type of ["wildlife", "pollution"]) if (re[type].test(s)) {
    const l = last30.filter(r => r.type === type), first = R.find(r => r.type === type);
    return (type === "wildlife" ? t.aWildlife : t.aPollution)(l.length, first ? title(first) : "-", first ? placeName(first) : "-");
  }
  if (re.resolved.test(s)) return t.aResolved(last30.filter(r => r.status === "resolved").length);
  return t.aHelp;
}
function renderChat() {
  const t = T();
  $("#chat").innerHTML = [["a", t.dAiHello], ...chat].map(([w, m]) => `<div class="msg ${w}">${esc(m)}</div>`).join("") +
    (asking ? `<div class="msg a thinking"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>${esc(t.aiThinking)}</div>` : "");
  $("#suggest").innerHTML = t.dQ.map(q => `<button class="chip" type="button" data-ask="${esc(q)}"${asking ? " disabled" : ""}>${esc(q)}</button>`).join("");
  $("#askForm button").disabled = asking;
  $("#chat").scrollTop = 1e6;
}
async function ask(q) {
  q = q.trim();
  if (!q || asking) return;
  // Earlier turns give the AI the thread of the conversation; fallback
  // answers are left out, as the AI did not write them.
  const history = chat.filter((m, i) => !m[2] && !(m[0] === "u" && chat[i + 1] && chat[i + 1][2]))
    .slice(-8).map(([w, text]) => ({ role: w === "u" ? "user" : "assistant", text }));
  chat.push(["u", q]);
  asking = true;
  renderChat();
  let reply, fallback = false;
  try {
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: q, lang, history, context: aiContext() }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.answer) reply = data.answer;
    else if (data.error === "rate_limited") { reply = T().aiRateLimited; fallback = true; }
    else throw new Error(data.error || res.status);
  } catch (e) {
    reply = `${T().aiFallback}\n\n${answer(q)}`;
    fallback = true;
  }
  chat.push(["a", reply, fallback]);
  asking = false;
  renderChat();
  if (current() === "ai") $("#askInput").focus();
}
$("#askForm").addEventListener("submit", e => { e.preventDefault(); const v = $("#askInput").value; if (asking || !v.trim()) return; $("#askInput").value = ""; ask(v); });
$("#suggest").addEventListener("click", e => { const b = e.target.closest("[data-ask]"); if (b) ask(b.dataset.ask); });

// ---------- Settings ----------
function renderSettings() {
  const t = T();
  $("#setRange").innerHTML = ["7D", "30D", "90D"].map(r => `<option value="${r}"${r === saved.range ? " selected" : ""}>${esc(t["rLong" + r.slice(0, -1)])}</option>`).join("");
  $("#setEmail").checked = !!saved.email;
}
$("#setRange").addEventListener("change", e => { saved.range = range = e.target.value; persist(); say(T().setSaved); });
$("#setEmail").addEventListener("change", e => { saved.email = e.target.checked; persist(); say(T().setSaved); });
$("#setReset").addEventListener("click", () => {
  if (!confirm(T().setResetAsk)) return;
  saved = { added: [], status: {}, range: "30D", email: true }; range = "30D";
  persist(); BASE = sampleReports(); renderSettings(); say(T().setResetDone);
});

// ---------- Showing views ----------
function current() {
  const v = location.hash.slice(1);
  return document.querySelector(`[data-view="${CSS.escape(v)}"]`) ? v : "overview";
}
function refresh() {
  if (!TEAM) return;
  const v = current();
  if (v === "overview") { renderKpis(); renderRecent(); renderCharts(); showOverviewMap(); }
  else if (v === "reports") renderList();
  else if (v === "map") showMap();
  else if (v === "analytics") renderAnalytics();
  else if (v === "ai") renderChat();
  else if (v === "settings") renderSettings();
}
window.addEventListener("hashchange", () => { if (sheet.open) sheet.close(); refresh(); });
document.addEventListener("languagechange", () => {
  refresh();
  // Popups and pins on a map that is not shown are redrawn when it is.
});

// ---------- Team login ----------
const gate = $("#gate"), loginForm = $("#loginForm"), loginError = loginForm.querySelector(".form-error");
let loginErrKey = null;
const TEAM_NAME = { waste: "dTeamWaste", wildlife: "dTeamWildlife", authority: "dTeamAuthority" };
function setLoginError(key) {
  loginErrKey = key;
  loginError.textContent = key ? T()[key] : "";
  loginError.hidden = !key;
}
function showTeamName() {
  for (const node of document.querySelectorAll("[data-team-name]")) node.textContent = TEAM ? T()[TEAM_NAME[TEAM.team]] : "";
}
function lock() {
  TEAM = null; LIVE = [];
  document.body.classList.remove("authed");
  if (sheet.open) sheet.close();
  gate.hidden = false;
  showTeamName();
}
async function loadLive() {
  try {
    const res = await fetch("/api/team-reports");
    if (res.status === 401) return lock();
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    LIVE = (data.reports || []).map(fromLive);
  } catch (e) {
    LIVE = [];
    say(T().dLoadFail);
  }
  refresh();
}
function unlock(team) {
  TEAM = team;
  gate.hidden = true;
  setLoginError(null);
  document.body.classList.add("authed");
  showTeamName();
  // The type filters start on "all", which for one team is its own kind.
  refresh();
  loadLive();
}
loginForm.addEventListener("submit", async e => {
  e.preventDefault();
  const button = loginForm.querySelector("[type=submit]");
  setLoginError(null);
  if (!loginForm.password.value) { loginForm.password.focus(); return; }
  button.disabled = true;
  try {
    const res = await fetch("/api/team", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ team: loginForm.team.value, password: loginForm.password.value }) });
    const data = await res.json().catch(() => null);
    if (!data) setLoginError("dLoginNoApi");
    else if (res.ok) { loginForm.password.value = ""; unlock(data); }
    else setLoginError({ wrong_password: "dWrongPw", rate_limited: "dLoginRate", not_configured: "dLoginNotSet" }[data.error] || "dLoginErr");
  } catch (err) {
    setLoginError("dLoginErr");
  } finally {
    button.disabled = false;
  }
});
document.addEventListener("click", async e => {
  if (!e.target.closest("[data-logout]")) return;
  try { await fetch("/api/team", { method: "DELETE" }); } catch (err) {}
  lock(); say(T().dLoggedOut);
  loginForm.password.focus();
});
document.addEventListener("languagechange", () => { setLoginError(loginErrKey); showTeamName(); });

// On opening the page: already logged in? Otherwise show the login form.
(async () => {
  try {
    const res = await fetch("/api/team");
    const data = await res.json().catch(() => null);
    if (res.ok && data) return unlock(data);
    lock();
    if (!data) setLoginError("dLoginNoApi");
    else if (data.error === "not_configured") setLoginError("dLoginNotSet");
  } catch (e) {
    lock(); setLoginError("dLoginNoApi");
  }
})();
