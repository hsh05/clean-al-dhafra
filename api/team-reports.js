// /api/team-reports: the real reports for the logged-in team's dashboard.
//   GET   -> { reports: [...] }, the latest 300 of the team's kinds
//   PATCH { id, status } -> changes a report's status
//         (new | in_progress | cleared); the reporter sees it when tracking.
//   DELETE { id } -> removes a duplicate or spam report and its photo

const { readBody, send } = require("./_lib/http");
const auth = require("./_lib/auth");
const supabase = require("./_lib/supabase");

const STATUSES = ["new", "in_progress", "cleared"];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

module.exports = async function handler(req, res) {
  if (!auth.sameSite(req)) return send(res, 403, { error: "forbidden" });
  const team = auth.teamOf(req);
  if (!team) return send(res, 401, { error: "login_required" });
  const db = supabase.config();
  if (!db) return send(res, 500, { error: "not_configured" });

  if (req.method === "GET") {
    try {
      const rows = await supabase.listForTeam(db, team.sections, 300);
      return send(res, 200, { reports: rows.map(supabase.toTeam) });
    } catch (e) {
      console.error("team-reports: load failed:", e.message);
      return send(res, 502, { error: "load_failed" });
    }
  }

  if (req.method === "PATCH") {
    let body;
    try {
      body = JSON.parse((await readBody(req, 4096)).toString("utf8"));
    } catch (e) {
      return send(res, 400, { error: "bad_request" });
    }
    const id = body && body.id, status = body && body.status;
    if (typeof id !== "string" || !UUID.test(id) || !STATUSES.includes(status)) return send(res, 400, { error: "bad_request" });
    try {
      // Only reports of the team's own kinds can be changed.
      const row = await supabase.updateStatus(db, id, team.sections, status);
      if (!row) return send(res, 404, { error: "not_found" });
      return send(res, 200, { report: supabase.toTeam(row) });
    } catch (e) {
      console.error("team-reports: update failed:", e.message);
      return send(res, 502, { error: "save_failed" });
    }
  }

  if (req.method === "DELETE") {
    let body;
    try {
      body = JSON.parse((await readBody(req, 4096)).toString("utf8"));
    } catch (e) {
      return send(res, 400, { error: "bad_request" });
    }
    const id = body && body.id;
    if (typeof id !== "string" || !UUID.test(id)) return send(res, 400, { error: "bad_request" });
    try {
      // Only reports of the team's own kinds can be removed.
      if (!(await supabase.deleteReport(db, id, team.sections))) return send(res, 404, { error: "not_found" });
      return send(res, 200, { deleted: id });
    } catch (e) {
      console.error("team-reports: delete failed:", e.message);
      return send(res, 502, { error: "delete_failed" });
    }
  }

  res.setHeader("Allow", "GET, PATCH, DELETE");
  return send(res, 405, { error: "method_not_allowed" });
};
