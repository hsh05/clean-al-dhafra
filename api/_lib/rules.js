// Shared rules: the area reports may come from, what the AI may answer,
// and which (simulated) team a report goes to.

// A generous box around Al Dhafra, from the Saudi border to west of Abu
// Dhabi city, islands included. Al Mirfa (24.11, 53.44) sits inside.
const AREA = { minLat: 22.5, maxLat: 24.9, minLng: 51.4, maxLng: 54.5 };

function inArea(lat, lng) {
  return Number.isFinite(lat) && Number.isFinite(lng) &&
    lat >= AREA.minLat && lat <= AREA.maxLat && lng >= AREA.minLng && lng <= AREA.maxLng;
}

const CATEGORIES = {
  pollution: ["plastic", "oil", "dumping", "other"],
  wildlife: ["turtle", "dugong", "dolphin", "bird", "other"],
};
const CONDITIONS = ["healthy", "injured", "stranded", "dead", "unknown"];

const TEAMS = {
  cleanup: "Beach clean-up team",
  spill: "Spill response team",
  rescue: "Wildlife rescue team",
  log: "Marine wildlife log",
};

// SIMULATED routing: picks a team name from the AI's answer. Nothing is
// sent to any real authority.
function pickTeam(section, a) {
  if (section === "wildlife") {
    if (["injured", "stranded", "dead"].includes(a.condition) || a.severity === 3) return TEAMS.rescue;
    return TEAMS.log;
  }
  if (a.category === "oil") return TEAMS.spill;
  return TEAMS.cleanup;
}

module.exports = { AREA, inArea, CATEGORIES, CONDITIONS, TEAMS, pickTeam };
