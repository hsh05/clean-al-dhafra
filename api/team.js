// /api/team: dashboard login for the response teams (see _lib/auth.js).
//   GET    -> { team, sections } when logged in, else 401
//   POST   { team, password } -> logs in and sets the cookie
//   DELETE -> logs out

const { readBody, send, clientIp } = require("./_lib/http");
const auth = require("./_lib/auth");

// Each IP may try 10 passwords in 15 minutes (kept in memory, per
// instance, like the other limits): enough for typos, slow for guessing.
const LIMIT = 10;
const WINDOW_MS = 15 * 60 * 1000;
const tries = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const recent = (tries.get(ip) || []).filter(t => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) { tries.set(ip, recent); return true; }
  recent.push(now);
  tries.set(ip, recent);
  if (tries.size > 5000) for (const [k, v] of tries) if (!v.some(t => now - t < WINDOW_MS)) tries.delete(k);
  return false;
}

module.exports = async function handler(req, res) {
  if (!auth.sameSite(req)) return send(res, 403, { error: "forbidden" });
  if (!auth.configured()) return send(res, 500, { error: "not_configured" });

  if (req.method === "GET") {
    const team = auth.teamOf(req);
    if (!team) return send(res, 401, { error: "login_required" });
    return send(res, 200, { team: team.id, sections: team.sections });
  }

  if (req.method === "DELETE") {
    res.setHeader("Set-Cookie", auth.logoutCookie());
    return send(res, 200, { ok: true });
  }

  if (req.method === "POST") {
    let body;
    try {
      body = JSON.parse((await readBody(req, 4096)).toString("utf8"));
    } catch (e) {
      return send(res, 400, { error: "bad_request" });
    }
    if (rateLimited(clientIp(req))) return send(res, 429, { error: "rate_limited" });
    const team = body && typeof body.team === "string" ? body.team : "";
    if (!auth.TEAMS[team] || !auth.checkPassword(team, body.password)) {
      return send(res, 401, { error: "wrong_password" });
    }
    res.setHeader("Set-Cookie", auth.loginCookie(team));
    return send(res, 200, { team, sections: auth.TEAMS[team].sections });
  }

  res.setHeader("Allow", "GET, POST, DELETE");
  return send(res, 405, { error: "method_not_allowed" });
};
