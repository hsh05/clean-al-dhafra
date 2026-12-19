// POST /api/ask
// Body (JSON): { question, lang: "en"|"ar", history: [{ role: "user"|"assistant", text }],
//   context: { ...summary of the reports the dashboard shows } }
// Answers a question about the reports with the OpenAI Responses API.
// Answer: { answer } or { error }.

const { readBody, send, clientIp } = require("./_lib/http");
const { askAboutReports, clip } = require("./_lib/openai");
const auth = require("./_lib/auth");

const MAX_BODY = 64 * 1024;

// Each IP may ask 40 questions an hour. Kept in the function's memory, so
// it is per instance and resets on restart: a light brake against a
// runaway bill, not a guarantee (see the same note in report.js).
const LIMIT = 40;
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

// Only the site's own pages may call this from a browser.
function sameSite(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try { return new URL(origin).host === req.headers.host; } catch (e) { return false; }
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(res, 405, { error: "method_not_allowed" });
  }
  if (!sameSite(req)) return send(res, 403, { error: "forbidden" });
  // Ask AI is part of the team dashboard: teams only.
  if (!auth.teamOf(req)) return send(res, 401, { error: "login_required" });

  let body;
  try {
    body = JSON.parse((await readBody(req, MAX_BODY)).toString("utf8"));
  } catch (e) {
    return send(res, e.code === "too_large" ? 413 : 400, { error: e.code === "too_large" ? "too_large" : "bad_request" });
  }
  if (!body || typeof body !== "object") return send(res, 400, { error: "bad_request" });

  const question = clip(body.question, 500);
  if (!question) return send(res, 400, { error: "no_question" });
  const lang = body.lang === "ar" ? "ar" : "en";
  const history = (Array.isArray(body.history) ? body.history : []).slice(-8)
    .map(t => ({ role: t && t.role === "assistant" ? "assistant" : "user", text: clip(t && t.text, 1500) }))
    .filter(t => t.text);
  const context = body.context && typeof body.context === "object" ? body.context : {};

  if (rateLimited(clientIp(req))) return send(res, 429, { error: "rate_limited" });

  try {
    const answer = await askAboutReports({ question, lang, history, context });
    return send(res, 200, { answer });
  } catch (e) {
    console.error("ask: failed:", e.message);
    const code = e.code === "not_configured" ? "not_configured" : "ai_failed";
    return send(res, code === "not_configured" ? 500 : 502, { error: code });
  }
};
