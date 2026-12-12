// GET /api/reports?section=pollution|wildlife
// The latest 200 reports for one section, newest first, for the map.

const { send } = require("./_lib/http");
const supabase = require("./_lib/supabase");

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return send(res, 405, { error: "method_not_allowed" });
  }
  const section = new URL(req.url, "http://localhost").searchParams.get("section");
  if (section !== "pollution" && section !== "wildlife") return send(res, 400, { error: "bad_section" });

  const db = supabase.config();
  if (!db) return send(res, 500, { error: "not_configured" });
  try {
    const rows = await supabase.listReports(db, section, 200);
    return send(res, 200, { reports: rows.map(supabase.toPublic) });
  } catch (e) {
    console.error("reports: load failed:", e.message);
    return send(res, 502, { error: "load_failed" });
  }
};
