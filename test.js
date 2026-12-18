// test.js — runnable oracle for the gate logic. `node test.js` prints "gate tests ok" or throws.
const { GATES, gateStatus, unlockedGates, nextBuy } = require("./gates.js");
const { ATTR_GROUPS, PRIORITY } = require("./data.js");

let n = 0;
const ok = (c, m) => { n++; if (!c) throw new Error("FAIL: " + m); };

// "any" single-requirement gate
ok(gateStatus({ "Three-Point": 89 }, GATES.find(g => g.name.includes("Set and Fire badge (Gold)"))).unlocked, "3PT 89 unlocks Set & Fire gold");
ok(!gateStatus({ "Three-Point": 88 }, GATES.find(g => g.name.includes("Set and Fire badge (Gold)"))).unlocked, "3PT 88 does NOT unlock Set & Fire gold");
ok(gateStatus({ "Three-Point": 88 }, GATES.find(g => g.name.includes("Set and Fire badge (Gold)"))).gap === 1, "gap to Set & Fire gold from 88 is 1");

// "any" across two requirements (Calibrated takeover: either 3PT or MR at 85)
const calib = GATES.find(g => g.name === "Calibrated takeover");
ok(gateStatus({ "Three-Point": 85, "Mid-Range": 10 }, calib).unlocked, "Calibrated unlocks on 3PT 85 alone");
ok(gateStatus({ "Three-Point": 80, "Mid-Range": 20 }, calib).gap === 5, "Calibrated gap = cheapest single path (5 on 3PT)");

// "all" across two requirements (Blur takeover: BOTH Ball Handle 85 AND Speed With Ball 80)
const blur = GATES.find(g => g.name === "Blur takeover");
ok(gateStatus({ "Ball Handle": 85, "Speed With Ball": 80 }, blur).unlocked, "Blur unlocks when BOTH met");
ok(!gateStatus({ "Ball Handle": 85, "Speed With Ball": 79 }, blur).unlocked, "Blur locked if one short");
ok(gateStatus({ "Ball Handle": 83, "Speed With Ball": 78 }, blur).gap === 4, "Blur gap = sum of both deficits (2+2)");

// Deadeye gold needs BOTH 3PT 92 and MR 92
const dead = GATES.find(g => g.name === "Deadeye badge (Gold)");
ok(!gateStatus({ "Three-Point": 92, "Mid-Range": 80 }, dead).unlocked, "Deadeye gold needs Mid-Range too");

// unlockedGates list + nextBuy
const live = { "Three-Point": 90, "Ball Handle": 72, "Speed With Ball": 76 };
const names = unlockedGates(live);
ok(names.includes("Set and Fire badge (Gold)") && names.includes("Lightning Launch badge (Silver)"), "unlockedGates returns the right set");

const caps = {}; for (const g in ATTR_GROUPS) for (const [name, , cap] of ATTR_GROUPS[g]) caps[name] = cap;
const nb = nextBuy({ "Three-Point": 92 }, caps, PRIORITY); // 3PT at cap -> next is Ball Handle
ok(nb && nb.attr === "Ball Handle", "nextBuy skips a capped attr to the next priority");

console.log(`gate tests ok (${n} asserts, ${GATES.length} gates, ${Object.values(ATTR_GROUPS).flat().length} attrs)`);
