// Team logins for the dashboard. Each team has its own password, kept in
// Vercel's environment variables, and sees only its own kind of report:
//   waste     -> pollution reports     (TEAM_PASSWORD_WASTE)
//   wildlife  -> wildlife sightings    (TEAM_PASSWORD_WILDLIFE)
//   authority -> everything            (TEAM_PASSWORD_AUTHORITY)
// After a login the browser holds a signed, HttpOnly cookie that names the
// team and when it expires; AUTH_SECRET signs it. Nothing is stored on the
// server, and changing AUTH_SECRET logs every team out.

const crypto = require("crypto");

const TEAMS = {
  waste: { env: "TEAM_PASSWORD_WASTE", sections: ["pollution"] },
  wildlife: { env: "TEAM_PASSWORD_WILDLIFE", sections: ["wildlife"] },
  authority: { env: "TEAM_PASSWORD_AUTHORITY", sections: ["pollution", "wildlife"] },
};
const COOKIE = "cad_team";
const MAX_AGE_S = 12 * 60 * 60; // a login lasts 12 hours

const secret = () => process.env.AUTH_SECRET || "";
const configured = () => secret().length >= 32;

const b64 = buf => Buffer.from(buf).toString("base64url");
const sign = data => crypto.createHmac("sha256", secret()).update(data).digest("base64url");

// Compares in constant time, so the answer time does not leak how much of
// a guess was right.
function same(a, b) {
  const x = crypto.createHash("sha256").update(String(a)).digest();
  const y = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}

function checkPassword(team, password) {
  const t = TEAMS[team];
  const real = t && process.env[t.env];
  if (!real || typeof password !== "string") return false;
  return same(password, real);
}

function cookieHeader(value, maxAge) {
  return `${COOKIE}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Strict`;
}

function loginCookie(team) {
  const body = b64(JSON.stringify({ team, exp: Math.floor(Date.now() / 1000) + MAX_AGE_S }));
  return cookieHeader(`${body}.${sign(body)}`, MAX_AGE_S);
}
const logoutCookie = () => cookieHeader("", 0);

// The team logged in on this request, or null.
function teamOf(req) {
  if (!configured()) return null;
  const raw = String(req.headers.cookie || "").split(/;\s*/).find(c => c.startsWith(COOKIE + "="));
  if (!raw) return null;
  const [body, mac] = raw.slice(COOKIE.length + 1).split(".");
  if (!body || !mac || !same(mac, sign(body))) return null;
  try {
    const { team, exp } = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (!TEAMS[team] || !(exp > Date.now() / 1000)) return null;
    return { id: team, sections: TEAMS[team].sections };
  } catch (e) {
    return null;
  }
}

// Only the site's own pages may call the team API from a browser.
function sameSite(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try { return new URL(origin).host === req.headers.host; } catch (e) { return false; }
}

module.exports = { TEAMS, configured, checkPassword, loginCookie, logoutCookie, teamOf, sameSite };
