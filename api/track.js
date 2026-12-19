// GET /api/track?codes=3F9A1B2C,7D0E44A1
// Report tracking for the person who sent a report. A report's tracking
// code is the first 8 characters of its id, shown when it is sent. Up to
// 10 codes at a time; answers { reports: [...] } with what the public map
// already shows plus the code, section and status. Unknown codes are left
// out.

const { send, clientIp } = require("./_lib/http");
const supabase = require("./_lib/supabase");

// Each IP may look up 60 times an hour (in memory, per instance).
const LIMIT = 60;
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

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return send(res, 405, { error: "method_not_allowed" });
  }
  const raw = new URL(req.url, "http://localhost").searchParams.get("codes") || "";
  const codes = [...new Set(raw.split(",").map(supabase.normalizeCode).filter(Boolean))].slice(0, 10);
  if (!codes.length) return send(res, 400, { error: "bad_code" });
  if (rateLimited(clientIp(req))) return send(res, 429, { error: "rate_limited" });

  const db = supabase.config();
  if (!db) return send(res, 500, { error: "not_configured" });
  try {
    const rows = await supabase.findByCodes(db, codes);
    return send(res, 200, { reports: rows.map(supabase.toTracked) });
  } catch (e) {
    console.error("track: load failed:", e.message);
    return send(res, 502, { error: "load_failed" });
  }
};
