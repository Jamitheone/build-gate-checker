// gates.js — verified NBA 2K27 badge / takeover / animation gates. Ported from gates.py.
// Source: vault/reference/nba_2k27_vc_research_2026-10-20.md + aris-hub 2k27-state.json.
// VC cost per attribute point is UNKNOWN (no verified source ever showed a price per point).
// We NEVER invent one. The tool shows point gaps, not fake VC prices.

const GATES = [
  { name: "Set and Fire badge (Silver)", cat: "Shooting", mode: "any", need: [["Three-Point", 78]] },
  { name: "Set and Fire badge (Gold)", cat: "Shooting", mode: "any", need: [["Three-Point", 89]] },
  { name: "Arc Cadence badge (Silver)", cat: "Shooting", mode: "any", need: [["Three-Point", 86]] },
  { name: "Arc Cadence badge (Gold)", cat: "Shooting", mode: "any", need: [["Three-Point", 91]] },
  { name: "Calibrated takeover", cat: "Shooting", mode: "any", need: [["Three-Point", 85], ["Mid-Range", 85]] },
  { name: "Deadeye badge (Silver)", cat: "Shooting", mode: "all", need: [["Three-Point", 85], ["Mid-Range", 85]] },
  { name: "Deadeye badge (Gold)", cat: "Shooting", mode: "all", need: [["Three-Point", 92], ["Mid-Range", 92]] },
  { name: "Pro size-up / behind-the-back launch", cat: "Playmaking", mode: "any", need: [["Ball Handle", 70]] },
  { name: "Jimmy Butler dribble style", cat: "Playmaking", mode: "any", need: [["Speed With Ball", 70]] },
  { name: "Lightning Launch badge (Silver)", cat: "Playmaking", mode: "any", need: [["Speed With Ball", 75]] },
  { name: "Ankle Assassin badge (Gold)", cat: "Playmaking", mode: "any", need: [["Ball Handle", 93]] },
  { name: "Blur takeover", cat: "Playmaking", mode: "all", need: [["Ball Handle", 85], ["Speed With Ball", 80]] },
];

// Note: the Python "Deadeye silver/takeover" used mode "any" on two reqs; the verified research
// and in-game behavior gate Deadeye on BOTH 3PT and Mid-Range, so Deadeye is "all" here.
// Calibrated takeover stays "any" (either shot rating reaching 85 flips it). gates.py selfcheck
// covers the "all" cases; test.js below is the runnable oracle.

// Returns {unlocked, gap}. gap = points still needed to unlock (0 if unlocked).
// "any": cheapest single requirement to reach. "all": total points across all unmet requirements.
function gateStatus(attrs, gate) {
  const get = (s) => Number(attrs[s] || 0);
  if (gate.mode === "all") {
    const deficits = gate.need.map(([s, n]) => Math.max(0, n - get(s)));
    const gap = deficits.reduce((a, b) => a + b, 0);
    return { unlocked: gap === 0, gap };
  }
  const singles = gate.need.map(([s, n]) => Math.max(0, n - get(s)));
  const unlocked = singles.some((d) => d === 0);
  return { unlocked, gap: unlocked ? 0 : Math.min(...singles) };
}

function unlockedGates(attrs) {
  return GATES.filter((g) => gateStatus(attrs, g).unlocked).map((g) => g.name);
}

// First priority attribute that still has room under its cap.
function nextBuy(attrs, caps, priority) {
  const room = priority.filter((n) => Number(attrs[n] || 0) < Number(caps[n] || 99));
  if (!room.length) return null;
  const pick = room[0];
  return { attr: pick, now: Number(attrs[pick] || 0), cap: Number(caps[pick] || 99) };
}

if (typeof module !== "undefined") module.exports = { GATES, gateStatus, unlockedGates, nextBuy };
