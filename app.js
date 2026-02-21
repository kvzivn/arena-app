const CLASSES = ["warrior", "shaman", "druid", "hunter", "rogue", "priest", "mage", "warlock"];

let selected = [];
let navTimeout = null;

// ── Boot ──
document.addEventListener("DOMContentLoaded", () => {
  buildGrid();
  document.getElementById("back-btn").addEventListener("click", goBack);
});

// ── Grid ──
function buildGrid() {
  const grid = document.getElementById("class-grid");
  CLASSES.forEach(cls => {
    const btn = document.createElement("button");
    btn.className = "class-btn";
    btn.dataset.cls = cls;
    btn.innerHTML = `<img src="images/classes/${cls}.jpg" alt="${cls}"><span>${cls}</span>`;
    btn.addEventListener("click", () => toggleClass(cls, btn));
    grid.appendChild(btn);
  });
}

// ── Selection ──
function toggleClass(cls, btn) {
  if (navTimeout) return; // already navigating

  const idx = selected.indexOf(cls);
  if (idx !== -1) {
    // Deselect — unless it's the only one selected AND we click the same class (mirror match)
    if (selected.length === 1) {
      // Clicking the only selected class again → mirror match
      selected.push(cls);
      updateHint();
      scheduleNav();
      return;
    }
    selected.splice(idx, 1);
    btn.classList.remove("selected");
  } else {
    if (selected.length >= 2) return;
    selected.push(cls);
    btn.classList.add("selected");
  }

  updateHint();

  if (selected.length === 2) {
    scheduleNav();
  }
}

function updateHint() {
  const hint = document.getElementById("hint");
  if (selected.length === 0) hint.textContent = "Pick 2 classes";
  else if (selected.length === 1) hint.textContent = "Pick 1 more";
  else hint.textContent = "Loading strategy...";
}

function scheduleNav() {
  // Highlight second selection visually
  document.querySelectorAll(".class-btn").forEach(btn => {
    if (selected.includes(btn.dataset.cls)) btn.classList.add("selected");
  });
  navTimeout = setTimeout(() => {
    showStrategy(selected[0], selected[1]);
    navTimeout = null;
  }, 300);
}

// ── Navigation ──
function showStrategy(c1, c2) {
  document.getElementById("selector-screen").classList.remove("active");
  document.getElementById("strategy-screen").classList.add("active");
  renderStrategy(c1, c2);
}

function goBack() {
  document.getElementById("strategy-screen").classList.remove("active");
  document.getElementById("selector-screen").classList.add("active");
  selected = [];
  document.querySelectorAll(".class-btn").forEach(b => b.classList.remove("selected"));
  updateHint();
}

// ── Render strategy ──
function renderStrategy(c1, c2) {
  const strat = getStrategy(c1, c2);
  const container = document.getElementById("strategy-content");

  if (strat.conditional) {
    container.innerHTML =
      (strat.isDefault ? renderDefaultIndicator() : "") +
      strat.scenarios.map(s => renderScenarioCard(s)).join("");
  } else {
    container.innerHTML =
      (strat.isDefault ? renderDefaultIndicator() : "") +
      renderTargets(strat.kill, strat.cc) +
      renderNote(strat.note) +
      renderOpenerColumns(strat.nie, strat.ie);
  }
}

function renderDefaultIndicator() {
  return `<div class="default-indicator">Default strategy — not a custom matchup</div>`;
}

function renderTargets(kill, cc) {
  return `<div class="targets-row">
    <div class="target-card target-kill">
      <span class="target-label">KILL</span>
      <img src="images/classes/${kill}.jpg" alt="${kill}">
      ${capitalize(kill)}
    </div>
    <div class="target-card target-cc">
      <span class="target-label">CC</span>
      <img src="images/classes/${cc}.jpg" alt="${cc}">
      ${capitalize(cc)}
    </div>
  </div>`;
}

function renderNote(note) {
  if (!note) return "";
  return `<div class="general-note">${stripSkillTokens(note)}</div>`;
}

function renderOpenerColumns(nie, ie) {
  return `<div class="opener-columns">
    <div class="opener-col">
      <h3>Beni (NIE)</h3>
      <ol>${nie.map(s => `<li><span class="step-content">${replaceTokens(s)}</span></li>`).join("")}</ol>
    </div>
    <div class="opener-col">
      <h3>Keni (IE)</h3>
      <ol>${ie.map(s => `<li><span class="step-content">${replaceTokens(s)}</span></li>`).join("")}</ol>
    </div>
  </div>`;
}

function renderScenarioCard(scenario) {
  return `<div class="scenario-card">
    <div class="scenario-label">${scenario.label}</div>
    ${renderTargets(scenario.kill, scenario.cc)}
    ${renderNote(scenario.note)}
    ${renderOpenerColumns(scenario.nie, scenario.ie)}
  </div>`;
}

// ── Token replacement ──
function replaceTokens(text) {
  return text
    .replace(/\{skill:([a-z-]+)\}/g, (_, name) =>
      `<span class="skill-token"><img class="icon-skill" src="images/skills/${name}.jpg" alt="${name}"><span class="skill-label">${formatSkillName(name)}</span></span>`)
    .replace(/\{class:([a-z]+)\}/g, (_, name) =>
      `<img class="icon-class" src="images/classes/${name}.jpg" alt="${name}" title="${capitalize(name)}">`);
}

function stripSkillTokens(text) {
  return text.replace(/\{skill:([a-z-]+)\}/g, (_, name) => formatSkillName(name));
}

function formatSkillName(name) {
  return name.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}
