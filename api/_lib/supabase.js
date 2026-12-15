// Minimal Supabase client over its REST APIs (no SDK, no build step).
// Uses the service role key, which never leaves the server.

const BUCKET = "report-photos";
const PUBLIC_FIELDS = "id,created_at,lat,lng,ai_category,ai_condition,severity,summary_en,summary_ar,team,status,photo_url,place_text";

function config() {
  // Keep only the project origin (https://<ref>.supabase.co), so a value
  // pasted with a path such as /rest/v1 still works.
  let url = (process.env.SUPABASE_URL || "").trim();
  try { url = new URL(url).origin; } catch (_) { url = url.replace(/\/+$/, ""); }
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  if (!url || !key) return null;
  return { url, key };
}

function headers(cfg, extra) {
  const h = { apikey: cfg.key, ...extra };
  // Legacy service_role keys are JWTs and go in Authorization as well;
  // the newer sb_secret_ keys only go in apikey.
  if (cfg.key.startsWith("eyJ")) h.Authorization = `Bearer ${cfg.key}`;
  return h;
}

async function uploadPhoto(cfg, path, buf, contentType) {
  const r = await fetch(`${cfg.url}/storage/v1/object/${BUCKET}/${path}`, {
    method: "POST",
    headers: headers(cfg, { "Content-Type": contentType, "x-upsert": "false", "Cache-Control": "max-age=31536000" }),
    body: buf,
  });
  if (!r.ok) throw new Error(`storage ${r.status}: ${(await r.text()).slice(0, 300)}`);
  return `${cfg.url}/storage/v1/object/public/${BUCKET}/${path}`;
}

async function insertReport(cfg, row) {
  const r = await fetch(`${cfg.url}/rest/v1/reports?select=${PUBLIC_FIELDS}`, {
    method: "POST",
    headers: headers(cfg, { "Content-Type": "application/json", Prefer: "return=representation" }),
    body: JSON.stringify(row),
  });
  if (!r.ok) throw new Error(`insert ${r.status}: ${(await r.text()).slice(0, 300)}`);
  const rows = await r.json();
  return rows[0];
}

async function listReports(cfg, section, limit) {
  const q = `section=eq.${encodeURIComponent(section)}&select=${PUBLIC_FIELDS}&order=created_at.desc&limit=${limit}`;
  const r = await fetch(`${cfg.url}/rest/v1/reports?${q}`, { headers: headers(cfg, {}) });
  if (!r.ok) throw new Error(`select ${r.status}: ${(await r.text()).slice(0, 300)}`);
  return r.json();
}

// The API answers with plain field names (category, condition) rather
// than the table's ai_ prefixed columns.
function toPublic(row) {
  return {
    id: row.id, created_at: row.created_at, lat: row.lat, lng: row.lng,
    category: row.ai_category, condition: row.ai_condition, severity: row.severity,
    summary_en: row.summary_en, summary_ar: row.summary_ar, team: row.team,
    status: row.status, photo_url: row.photo_url, place_text: row.place_text,
  };
}

module.exports = { config, uploadPhoto, insertReport, listReports, toPublic };
