// data.js — NBA 2K27 MyPLAYER attribute set with caps for the reference build.
// Caps are build-specific (height / weight / wingspan decide them). Edit them for your build.
// Source: aris-hub 2k27-state.json, screenshot IMG_4446 (Attribute Upgrades), 2026-10-06.

const ATTR_GROUPS = {
  Shooting: [["Three-Point", 63, 92], ["Mid-Range", 57, 82], ["Free Throw", 63, 91]],
  Playmaking: [["Ball Handle", 55, 93], ["Speed With Ball", 57, 83], ["Pass Accuracy", 28, 68]],
  Finishing: [
    ["Driving Dunk", 62, 94], ["Close Shot", 54, 79], ["Driving Layup", 53, 78],
    ["Standing Dunk", 25, 39], ["Post Control", 25, 38],
  ],
  Defense: [
    ["Perimeter Defense", 53, 78], ["Steal", 25, 55], ["Block", 25, 54],
    ["Interior Defense", 25, 39], ["Def Rebound", 25, 56], ["Off Rebound", 25, 31],
  ],
  Physicals: [["Speed", 67, 93], ["Agility", 58, 84], ["Vertical", 48, 74], ["Strength", 25, 51]],
};

// Buy order for the next-buy hint (reference build's priority). Editable in the UI later.
const PRIORITY = ["Three-Point", "Ball Handle", "Speed With Ball", "Speed"];

if (typeof module !== "undefined") module.exports = { ATTR_GROUPS, PRIORITY };
