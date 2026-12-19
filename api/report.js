// POST /api/report
// Body (JSON): { section: "pollution"|"wildlife", image: "data:image/jpeg;base64,...",
//   lat, lng, place_text?, details?, type?, species?, condition?, force? }
// The AI looks at the photo. If it shows nothing for this section and
// `force` is not set, nothing is saved and the answer says so. Otherwise the
// photo goes to Supabase Storage, the report is saved, and the saved report
// comes back with the (simulated) team it was sent to.

const crypto = require("crypto");
const { readBody, send, clientIp } = require("./_lib/http");
const { inArea, CATEGORIES, CONDITIONS, pickTeam } = require("./_lib/rules");
const { decodeDataUrl, stripMetadata } = require("./_lib/image");
const { analysePhoto } = require("./_lib/openai");
const supabase = require("./_lib/supabase");

const MAX_BODY = 5 * 1024 * 1024;

// Each IP may send 10 reports an hour. This lives in the function's memory,
// so it resets when the function restarts and is counted per instance: a
// light brake, not a guarantee. A shared store (e.g. a Supabase table or
// Redis) would make it exact.
const LIMIT = 10;
const WINDOW_MS = 60 * 60 * 1000;
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) { hits.set(ip, recent); return true; }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some(t => now - t < WINDOW_MS)) hits.delete(k);
  return false;
}

function text(v, max) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(res, 405, { error: "method_not_allowed" });
  }

  let body;
  try {
    const raw = await readBody(req, MAX_BODY);
    body = JSON.parse(raw.toString("utf8"));
  } catch (e) {
    return send(res, e.code === "too_large" ? 413 : 400, { error: e.code === "too_large" ? "image_too_large" : "bad_request" });
  }
  if (!body || typeof body !== "object") return send(res, 400, { error: "bad_request" });

  const section = body.section;
  if (section !== "pollution" && section !== "wildlife") return send(res, 400, { error: "bad_section" });

  const img = decodeDataUrl(body.image);
  if (img.error) return send(res, img.error === "image_too_large" ? 413 : 400, { error: img.error });

  const lat = Number(body.lat), lng = Number(body.lng);
  if (body.lat === undefined || body.lat === null || body.lat === "" || body.lng === undefined || body.lng === null || body.lng === "") {
    return send(res, 400, { error: "location_missing" });
  }
  if (!inArea(lat, lng)) return send(res, 400, { error: "out_of_area" });

  // What the resident picked, if anything. Only known values are kept.
  const type = section === "pollution" && CATEGORIES.pollution.includes(body.type) ? body.type : "";
  const species = section === "wildlife" && CATEGORIES.wildlife.includes(body.species) ? body.species : "";
  const condition = section === "wildlife" && CONDITIONS.includes(body.condition) ? body.condition : "";
  const place = text(body.place_text, 200);
  const details = text(body.details, 1000);

  const db = supabase.config();
  if (!db || !process.env.OPENAI_API_KEY) {
    console.error("report: missing environment variables");
    return send(res, 500, { error: "not_configured" });
  }

  if (rateLimited(clientIp(req))) {
    res.setHeader("Retry-After", "3600");
    return send(res, 429, { error: "rate_limited" });
  }

  const photo = stripMetadata(img.type, img.buf);
  const mime = `image/${img.type}`;

  let analysis;
  try {
    analysis = await analysePhoto({
      section, mime, base64: photo.toString("base64"),
      hints: { type, species, condition, place, details: details.slice(0, 500) },
    });
  } catch (e) {
    console.error("report: analysis failed:", e.message);
    return send(res, e.code === "not_configured" ? 500 : 502, { error: e.code === "not_configured" ? "not_configured" : "ai_failed" });
  }

  const team = pickTeam(section, analysis);

  if (!analysis.relevant && body.force !== true) {
    return send(res, 200, { saved: false, analysis: { ...analysis, team } });
  }

  const id = crypto.randomUUID();
  const month = new Date().toISOString().slice(0, 7);
  const ext = img.type === "jpeg" ? "jpg" : img.type;
  let photoUrl, saved;
  try {
    photoUrl = await supabase.uploadPhoto(db, `${section}/${month}/${id}.${ext}`, photo, mime);
    saved = await supabase.insertReport(db, {
      id, section, lat, lng,
      place_text: place || null,
      details: details || null,
      // What the resident chose in the form, e.g. "oil" or "turtle/injured".
      user_type: [type || species, condition].filter(Boolean).join("/") || null,
      ai_category: analysis.category,
      ai_condition: analysis.condition,
      severity: analysis.severity,
      confidence: analysis.confidence,
      summary_en: analysis.summary_en,
      summary_ar: analysis.summary_ar,
      team,
      photo_url: photoUrl,
      relevant: analysis.relevant,
    });
  } catch (e) {
    console.error("report: save failed:", e.message);
    return send(res, 502, { error: "save_failed" });
  }

  return send(res, 201, {
    saved: true,
    report: { ...supabase.toTracked(saved), relevant: analysis.relevant, confidence: analysis.confidence },
  });
};
