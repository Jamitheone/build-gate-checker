// app.js — wire attribute inputs to the live gate readout. State persists in localStorage.
const $ = (s) => document.querySelector(s);

const caps = {}, defaults = {};
for (const grp in ATTR_GROUPS) for (const [n, cur, cap] of ATTR_GROUPS[grp]) { caps[n] = cap; defaults[n] = cur; }
const ALL = Object.values(ATTR_GROUPS).flat().map((a) => a[0]);

const SHORT = { "Three-Point": "3PT", "Mid-Range": "Mid-Range", "Speed With Ball": "Spd w/Ball" };
const short = (s) => SHORT[s] || s;

let state = load();
function load() {
  try {
    const s = JSON.parse(localStorage.getItem("bgc") || "{}");
    return { attrs: { ...defaults, ...(s.attrs || {}) }, caps: { ...caps, ...(s.caps || {}) } };
  } catch (e) { return { attrs: { ...defaults }, caps: { ...caps } }; }
}
const save = () => localStorage.setItem("bgc", JSON.stringify(state));

function renderAttrs() {
  const host = $("#attrs"); host.innerHTML = "";
  for (const grp in ATTR_GROUPS) {
    const wrap = document.createElement("div"); wrap.className = "grp";
    wrap.innerHTML = `<div class="glabel">${grp}</div>`;
    for (const [n] of ATTR_GROUPS[grp]) {
      const row = document.createElement("div"); row.className = "row";
      row.innerHTML =
        `<span class="nm">${n}</span>` +
        `<input type="number" inputmode="numeric" min="0" max="99" data-cur="${n}" value="${state.attrs[n]}" aria-label="${n} current">` +
        `<span class="slash">/</span>` +
        `<input type="number" inputmode="numeric" min="0" max="99" class="cap" data-cap="${n}" value="${state.caps[n]}" aria-label="${n} cap">`;
      wrap.appendChild(row);
    }
    host.appendChild(wrap);
  }
}

// Label the short requirement(s) for a locked gate, e.g. "+5 3PT" or "+2 Ball Handle  +2 Spd w/Ball".
function gapLabel(gate) {
  const shortReqs = gate.need
    .map(([s, nd]) => [s, nd - Number(state.attrs[s] || 0)])
    .filter(([, d]) => d > 0)
    .sort((a, b) => a[1] - b[1]);
  if (gate.mode === "all") return shortReqs.map(([s, d]) => `+${d} ${short(s)}`).join("  ");
  return shortReqs.length ? `+${shortReqs[0][1]} ${short(shortReqs[0][0])}` : "";
}

function render() {
  const rows = GATES.map((g) => ({ g, st: gateStatus(state.attrs, g) }));
  $("#countUnlocked").textContent = rows.filter((x) => x.st.unlocked).length;
  $("#countTotal").textContent = GATES.length;

  const nb = nextBuy(state.attrs, state.caps, PRIORITY);
  $("#nextBuy").innerHTML = nb ? `next buy<br><b>${nb.attr}</b> ${nb.now}/${nb.cap}` : "priorities maxed";

  // unlocked first, then locked closest-to-unlock first
  rows.sort((a, b) => (a.st.unlocked === b.st.unlocked ? a.st.gap - b.st.gap : a.st.unlocked ? -1 : 1));
  const host = $("#gates"); host.innerHTML = "";
  for (const { g, st } of rows) {
    const row = document.createElement("div"); row.className = "gate" + (st.unlocked ? "" : " locked");
    row.innerHTML =
      `<div class="gn">${g.name}<span class="gc"> · ${g.cat}</span></div>` +
      `<span class="pill ${st.unlocked ? "go" : "lock"}">${st.unlocked ? "✓ Unlocked" : gapLabel(g)}</span>`;
    host.appendChild(row);
  }
}

$("#attrs").addEventListener("input", (e) => {
  const cur = e.target.dataset.cur, cap = e.target.dataset.cap;
  const v = Math.max(0, Math.min(99, Number(e.target.value) || 0));
  if (cur) state.attrs[cur] = v; else if (cap) state.caps[cap] = v;
  save(); render();
});
$("#reset").addEventListener("click", () => { state = { attrs: { ...defaults }, caps: { ...caps } }; save(); renderAttrs(); render(); });
$("#zero").addEventListener("click", () => { for (const n of ALL) state.attrs[n] = 0; save(); renderAttrs(); render(); });

renderAttrs();
render();
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
