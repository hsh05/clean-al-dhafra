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

const TEAM_FIELDS = PUBLIC_FIELDS + ",section,details,user_type";

async function listForTeam(cfg, sections, limit) {
  const q = `section=in.(${sections.map(encodeURIComponent).join(",")})&select=${TEAM_FIELDS}&order=created_at.desc&limit=${limit}`;
  const r = await fetch(`${cfg.url}/rest/v1/reports?${q}`, { headers: headers(cfg, {}) });
  if (!r.ok) throw new Error(`select ${r.status}: ${(await r.text()).slice(0, 300)}`);
  return r.json();
}

// Changes the status of one report, only if it is of one of `sections`.
// Answers the updated row, or null when no such report.
async function updateStatus(cfg, id, sections, status) {
  const q = `id=eq.${encodeURIComponent(id)}&section=in.(${sections.map(encodeURIComponent).join(",")})&select=${TEAM_FIELDS}`;
  const r = await fetch(`${cfg.url}/rest/v1/reports?${q}`, {
    method: "PATCH",
    headers: headers(cfg, { "Content-Type": "application/json", Prefer: "return=representation" }),
    body: JSON.stringify({ status }),
  });
  if (!r.ok) throw new Error(`update ${r.status}: ${(await r.text()).slice(0, 300)}`);
  const rows = await r.json();
  return rows[0] || null;
}

// Deletes one report, only if it is of one of `sections`, and its photo.
// Answers true when a report was deleted.
async function deleteReport(cfg, id, sections) {
  const q = `id=eq.${encodeURIComponent(id)}&section=in.(${sections.map(encodeURIComponent).join(",")})&select=id,photo_url`;
  const r = await fetch(`${cfg.url}/rest/v1/reports?${q}`, {
    method: "DELETE",
    headers: headers(cfg, { Prefer: "return=representation" }),
  });
  if (!r.ok) throw new Error(`delete ${r.status}: ${(await r.text()).slice(0, 300)}`);
  const rows = await r.json();
  if (!rows[0]) return false;
  const prefix = `${cfg.url}/storage/v1/object/public/${BUCKET}/`;
  const url = rows[0].photo_url || "";
  if (url.startsWith(prefix)) {
    // The report is gone either way; a photo left behind is only logged.
    const d = await fetch(`${cfg.url}/storage/v1/object/${BUCKET}/${url.slice(prefix.length)}`, { method: "DELETE", headers: headers(cfg, {}) });
    if (!d.ok) console.error("deleteReport: photo not removed:", d.status);
  }
  return true;
}

// A tracking code is the first 8 hex characters of the report's id,
// written in capitals; spaces, dashes and a "CAD" prefix are ignored.
const codeOf = id => String(id || "").replace(/-/g, "").slice(0, 8).toUpperCase();
function normalizeCode(v) {
  const c = String(v || "").toUpperCase().replace(/^\s*CAD/, "").replace(/[^0-9A-F]/g, "");
  return c.length === 8 ? c : null;
}

// Finds reports by code: every id starting with those 8 characters lies
// between xxxxxxxx-0000-... and xxxxxxxx-ffff-..., so this is a range
// query on the id, with no extra column needed.
async function findByCodes(cfg, codes) {
  const lo = c => `${c.toLowerCase()}-0000-0000-0000-000000000000`;
  const hi = c => `${c.toLowerCase()}-ffff-ffff-ffff-ffffffffffff`;
  const or = codes.map(c => `and(id.gte.${lo(c)},id.lte.${hi(c)})`).join(",");
  const q = `or=(${or})&select=${PUBLIC_FIELDS},section&order=created_at.desc&limit=20`;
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

// For tracking: what the public map shows, plus the code and section.
function toTracked(row) {
  return { ...toPublic(row), code: codeOf(row.id), section: row.section };
}

// For the team dashboard: also the resident's own notes and choices.
function toTeam(row) {
  return { ...toTracked(row), details: row.details, user_type: row.user_type };
}

module.exports = { config, uploadPhoto, insertReport, listReports, listForTeam, updateStatus, deleteReport,
  findByCodes, normalizeCode, codeOf, toPublic, toTracked, toTeam };
