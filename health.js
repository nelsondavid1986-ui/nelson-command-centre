const STORAGE_KEY = "ncc_health_dashboard_v1";
const THEME_KEY = "ncc_health_theme";

const MUSCLE_GROUPS = ["Chest", "Shoulders", "Triceps", "Back", "Biceps", "Quads", "Hamstrings", "Calves"];

const SEED_FOODS = [
  { id: "seed-egg", name: "Egg", serving: "1 egg", kcal: 70, protein: 6, carbs: 0.6, fat: 5 },
  { id: "seed-rice", name: "White rice", serving: "1 bowl", kcal: 260, protein: 5, carbs: 57, fat: 0.4 },
  { id: "seed-tuna", name: "Tuna", serving: "1 can", kcal: 150, protein: 28, carbs: 0, fat: 3 },
  { id: "seed-chicken", name: "Chicken breast", serving: "100 g", kcal: 165, protein: 31, carbs: 0, fat: 3.6 },
  { id: "seed-milk", name: "Full-cream milk", serving: "300 ml", kcal: 190, protein: 10, carbs: 14, fat: 10 },
  { id: "seed-pb", name: "Peanut butter", serving: "1 tbsp", kcal: 95, protein: 4, carbs: 3, fat: 8 },
  { id: "seed-banana", name: "Banana", serving: "1 medium", kcal: 105, protein: 1, carbs: 27, fat: 0.3 },
  { id: "seed-bread", name: "Bread", serving: "1 slice", kcal: 80, protein: 3, carbs: 15, fat: 1 },
  { id: "seed-gainer", name: "Gainer shake", serving: "50 g scoop", kcal: 189, protein: 17.4, carbs: 23.7, fat: 2.2 }
];

const SEED_EXERCISES = [
  { id: "ex-bench", name: "Barbell / Smith bench", group: "Chest" },
  { id: "ex-incline", name: "Incline Smith press", group: "Chest" },
  { id: "ex-fly", name: "Pec fly", group: "Chest" },
  { id: "ex-dbbench", name: "Dumbbell flat press", group: "Chest" },
  { id: "ex-ohp", name: "Dumbbell shoulder press", group: "Shoulders" },
  { id: "ex-latraise", name: "Cable lateral raise", group: "Shoulders" },
  { id: "ex-reardelt", name: "Rear-delt cable fly", group: "Shoulders" },
  { id: "ex-pushdown", name: "Triceps pushdown", group: "Triceps" },
  { id: "ex-ohtri", name: "Overhead triceps extension", group: "Triceps" },
  { id: "ex-pulldown", name: "Lat pulldown", group: "Back" },
  { id: "ex-closepull", name: "Close-grip pulldown", group: "Back" },
  { id: "ex-bbrow", name: "Barbell row", group: "Back" },
  { id: "ex-cablerow", name: "Seated cable row", group: "Back" },
  { id: "ex-dbrow", name: "Single-arm dumbbell row", group: "Back" },
  { id: "ex-sapull", name: "Straight-arm cable pulldown", group: "Back" },
  { id: "ex-facepull", name: "Face pull", group: "Back" },
  { id: "ex-bbcurl", name: "Barbell curl", group: "Biceps" },
  { id: "ex-inclinecurl", name: "Incline curl", group: "Biceps" },
  { id: "ex-cablecurl", name: "Cable curl", group: "Biceps" },
  { id: "ex-hammer", name: "Hammer curl", group: "Biceps" },
  { id: "ex-squat", name: "Smith squat", group: "Quads" },
  { id: "ex-rdl", name: "Romanian deadlift", group: "Hamstrings" },
  { id: "ex-lunge", name: "Walking lunge", group: "Quads" },
  { id: "ex-legext", name: "Leg extension", group: "Quads" },
  { id: "ex-calf", name: "Calf raise", group: "Calves" }
];

const SEED_TEMPLATES = [
  {
    id: "tpl-push", name: "Day 1 Push",
    exercises: [
      { exerciseId: "ex-bench", sets: 4, repMin: 6, repMax: 8, suggestedWeightKg: 45, note: "start 45-50 kg total" },
      { exerciseId: "ex-incline", sets: 3, repMin: 8, repMax: 10, suggestedWeightKg: 0, note: "incline dumbbell or Smith" },
      { exerciseId: "ex-fly", sets: 3, repMin: 12, repMax: 15, suggestedWeightKg: 0, note: "cable or machine" },
      { exerciseId: "ex-ohp", sets: 3, repMin: 8, repMax: 10, suggestedWeightKg: 10, note: "10-12.5 kg each" },
      { exerciseId: "ex-latraise", sets: 4, repMin: 12, repMax: 15, suggestedWeightKg: 2.5, note: "2.5-5 kg" },
      { exerciseId: "ex-pushdown", sets: 3, repMin: 10, repMax: 12, suggestedWeightKg: 20, note: "20-25 kg" },
      { exerciseId: "ex-ohtri", sets: 3, repMin: 10, repMax: 12, suggestedWeightKg: 0, note: "" }
    ]
  },
  {
    id: "tpl-pull", name: "Day 2 Pull",
    exercises: [
      { exerciseId: "ex-pulldown", sets: 4, repMin: 8, repMax: 10, suggestedWeightKg: 40, note: "wide grip, 40-45 kg" },
      { exerciseId: "ex-bbrow", sets: 4, repMin: 6, repMax: 8, suggestedWeightKg: 40, note: "barbell or Smith, 40 kg" },
      { exerciseId: "ex-cablerow", sets: 3, repMin: 10, repMax: 12, suggestedWeightKg: 40, note: "40-45 kg" },
      { exerciseId: "ex-facepull", sets: 3, repMin: 15, repMax: 15, suggestedWeightKg: 0, note: "" },
      { exerciseId: "ex-bbcurl", sets: 3, repMin: 8, repMax: 10, suggestedWeightKg: 20, note: "20-25 kg" },
      { exerciseId: "ex-inclinecurl", sets: 3, repMin: 10, repMax: 12, suggestedWeightKg: 0, note: "dumbbell or cable" }
    ]
  },
  {
    id: "tpl-legs", name: "Day 3 Legs",
    exercises: [
      { exerciseId: "ex-squat", sets: 4, repMin: 6, repMax: 8, suggestedWeightKg: 20, note: "20-25 kg plates a side on Smith" },
      { exerciseId: "ex-rdl", sets: 3, repMin: 8, repMax: 10, suggestedWeightKg: 40, note: "40-50 kg" },
      { exerciseId: "ex-lunge", sets: 3, repMin: 10, repMax: 10, suggestedWeightKg: 0, note: "10 per leg" },
      { exerciseId: "ex-legext", sets: 3, repMin: 12, repMax: 15, suggestedWeightKg: 0, note: "" },
      { exerciseId: "ex-calf", sets: 4, repMin: 12, repMax: 15, suggestedWeightKg: 0, note: "standing" }
    ]
  },
  {
    id: "tpl-upper", name: "Day 5 Upper",
    exercises: [
      { exerciseId: "ex-incline", sets: 4, repMin: 6, repMax: 8, suggestedWeightKg: 0, note: "" },
      { exerciseId: "ex-dbbench", sets: 3, repMin: 8, repMax: 10, suggestedWeightKg: 14, note: "14-16 kg each" },
      { exerciseId: "ex-latraise", sets: 4, repMin: 12, repMax: 15, suggestedWeightKg: 2.5, note: "" },
      { exerciseId: "ex-reardelt", sets: 3, repMin: 15, repMax: 15, suggestedWeightKg: 0, note: "" },
      { exerciseId: "ex-pushdown", sets: 3, repMin: 10, repMax: 12, suggestedWeightKg: 20, note: "" }
    ]
  },
  {
    id: "tpl-backarms", name: "Day 6 Back and arms",
    exercises: [
      { exerciseId: "ex-closepull", sets: 3, repMin: 8, repMax: 10, suggestedWeightKg: 0, note: "" },
      { exerciseId: "ex-dbrow", sets: 3, repMin: 10, repMax: 10, suggestedWeightKg: 0, note: "" },
      { exerciseId: "ex-sapull", sets: 3, repMin: 12, repMax: 15, suggestedWeightKg: 0, note: "" },
      { exerciseId: "ex-latraise", sets: 3, repMin: 12, repMax: 15, suggestedWeightKg: 2.5, note: "" },
      { exerciseId: "ex-cablecurl", sets: 3, repMin: 12, repMax: 12, suggestedWeightKg: 0, note: "superset with overhead triceps extension" },
      { exerciseId: "ex-ohtri", sets: 3, repMin: 12, repMax: 12, suggestedWeightKg: 0, note: "superset with cable curl" },
      { exerciseId: "ex-hammer", sets: 3, repMin: 10, repMax: 10, suggestedWeightKg: 0, note: "" }
    ]
  }
];

const WEEKLY_SCHEDULE = [
  { day: 1, label: "Day 1 Push", templateId: "tpl-push" },
  { day: 2, label: "Day 2 Pull", templateId: "tpl-pull" },
  { day: 3, label: "Day 3 Legs", templateId: "tpl-legs" },
  { day: 4, label: "Day 4 Rest", templateId: "" },
  { day: 5, label: "Day 5 Upper", templateId: "tpl-upper" },
  { day: 6, label: "Day 6 Back and arms", templateId: "tpl-backarms" },
  { day: 7, label: "Day 7 Rest / cardio", templateId: "" }
];

const DEFAULT_RANGES = {
  hct: { label: "Haematocrit", unit: "%", min: 40, max: 52 },
  hb: { label: "Haemoglobin", unit: "g/dL", min: 13.5, max: 17.5 },
  hdl: { label: "HDL", unit: "mg/dL", min: 40, max: 80 },
  ldl: { label: "LDL", unit: "mg/dL", min: 0, max: 130 },
  alt: { label: "ALT", unit: "U/L", min: 7, max: 56 },
  ast: { label: "AST", unit: "U/L", min: 8, max: 48 },
  tt: { label: "Total testosterone", unit: "ng/dL", min: 300, max: 1000 },
  e2: { label: "Estradiol", unit: "pg/mL", min: 10, max: 40 },
  psa: { label: "PSA", unit: "ng/mL", min: 0, max: 4 }
};

const defaultState = () => ({
  version: 1,
  sample: false,
  settings: {
    kcalTarget: 3400,
    proteinTarget: 200,
    gainMin: 0.5,
    gainMax: 0.75,
    heightCm: "",
    nextBloodwork: "",
    bloodworkIntervalDays: 90,
    ranges: structuredClone(DEFAULT_RANGES)
  },
  foods: structuredClone(SEED_FOODS),
  foodLog: [],
  weights: [],
  scans: [],
  exercises: structuredClone(SEED_EXERCISES),
  training: [],
  templates: structuredClone(SEED_TEMPLATES),
  weeklySchedule: structuredClone(WEEKLY_SCHEDULE),
  activeSession: null,
  meds: [],
  bp: [],
  bloodwork: []
});

const $ = (id) => document.getElementById(id);
const n = (v) => Number(v || 0);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const uid = () => "h_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[m]));

function localISODate(d = new Date()) {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
}
function localTime(d = new Date()) {
  return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
}
function parseDate(iso) {
  const [y, m, d] = String(iso).split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}
function addDays(iso, days) {
  const d = parseDate(iso);
  d.setDate(d.getDate() + days);
  return localISODate(d);
}
function daysBetween(a, b) {
  return Math.round((parseDate(b) - parseDate(a)) / 86400000);
}
function startOfWeek(iso = localISODate()) {
  const d = parseDate(iso);
  const day = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - day);
  return localISODate(d);
}

let state = loadState();
let charts = {};
let currentSection = "overview";

function mergeState(saved) {
  const base = defaultState();
  if (!saved || typeof saved !== "object") return base;
  const out = { ...base, ...saved };
  out.settings = { ...base.settings, ...(saved.settings || {}) };
  out.settings.ranges = { ...structuredClone(DEFAULT_RANGES), ...((saved.settings && saved.settings.ranges) || {}) };
  Object.keys(DEFAULT_RANGES).forEach((k) => {
    out.settings.ranges[k] = { ...DEFAULT_RANGES[k], ...(out.settings.ranges[k] || {}) };
  });
  ["foods", "foodLog", "weights", "scans", "exercises", "training", "templates", "weeklySchedule", "meds", "bp", "bloodwork"].forEach((k) => {
    if (!Array.isArray(out[k])) out[k] = structuredClone(base[k]);
  });
  if (!out.foods.length) out.foods = structuredClone(SEED_FOODS);
  if (!out.exercises.length) out.exercises = structuredClone(SEED_EXERCISES);
  SEED_EXERCISES.forEach((seed) => {
    if (!out.exercises.some((e) => e.id === seed.id)) out.exercises.push(structuredClone(seed));
  });
  if (!out.templates.length) out.templates = structuredClone(SEED_TEMPLATES);
  if (!out.weeklySchedule.length) out.weeklySchedule = structuredClone(WEEKLY_SCHEDULE);
  if (out.activeSession && !Array.isArray(out.activeSession.exercises)) out.activeSession = null;
  return out;
}

function loadState() {
  try {
    return mergeState(JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"));
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2400);
}

function applyTheme(theme) {
  const next = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(THEME_KEY, next);
  $("themeBtn").textContent = next === "light" ? "Dark mode" : "Light mode";
  document.querySelector('meta[name="theme-color"]').setAttribute("content", next === "light" ? "#0f766e" : "#070611");
}

function setSection(id) {
  currentSection = id;
  document.querySelectorAll(".view").forEach((el) => el.classList.toggle("active", el.id === id));
  document.querySelectorAll("[data-section]").forEach((btn) => btn.classList.toggle("active", btn.dataset.section === id));
  window.scrollTo(0, 0);
  render();
}

function todayFoods(date = $("foodDate")?.value || localISODate()) {
  return state.foodLog.filter((f) => f.date === date).sort((a, b) => String(a.time).localeCompare(String(b.time)));
}
function sumFoods(list) {
  return list.reduce((a, f) => {
    a.kcal += n(f.kcal); a.protein += n(f.protein); a.carbs += n(f.carbs); a.fat += n(f.fat);
    return a;
  }, { kcal: 0, protein: 0, carbs: 0, fat: 0 });
}

function sortedWeights() {
  return [...state.weights].sort((a, b) => a.date.localeCompare(b.date) || String(a.id).localeCompare(String(b.id)));
}

function movingAverageSeries(weights) {
  return weights.map((w) => {
    const windowStart = addDays(w.date, -6);
    const slice = weights.filter((x) => x.date >= windowStart && x.date <= w.date);
    const avg = slice.reduce((s, x) => s + n(x.kg), 0) / slice.length;
    return { date: w.date, kg: n(w.kg), avg: Math.round(avg * 100) / 100 };
  });
}

function weekAverage(endIso) {
  const start = addDays(endIso, -6);
  const slice = state.weights.filter((w) => w.date >= start && w.date <= endIso);
  if (!slice.length) return null;
  return slice.reduce((s, w) => s + n(w.kg), 0) / slice.length;
}

function weeklyChange() {
  const latest = sortedWeights().slice(-1)[0];
  if (!latest) return null;
  const thisWeek = weekAverage(latest.date);
  const prevWeek = weekAverage(addDays(latest.date, -7));
  if (thisWeek == null || prevWeek == null) return { thisWeek, prevWeek, delta: null, latest };
  return { thisWeek, prevWeek, delta: thisWeek - prevWeek, latest };
}

function projectedTrend() {
  const series = movingAverageSeries(sortedWeights());
  if (series.length < 3) return null;
  const recent = series.slice(-14);
  const xs = recent.map((_, i) => i);
  const ys = recent.map((p) => p.avg);
  const nPts = xs.length;
  const sumX = xs.reduce((a, b) => a + b, 0);
  const sumY = ys.reduce((a, b) => a + b, 0);
  const sumXY = xs.reduce((a, x, i) => a + x * ys[i], 0);
  const sumXX = xs.reduce((a, x) => a + x * x, 0);
  const denom = nPts * sumXX - sumX * sumX;
  if (!denom) return null;
  const slope = (nPts * sumXY - sumX * sumY) / denom;
  const intercept = (sumY - slope * sumX) / nPts;
  const last = recent[recent.length - 1];
  const points = [];
  for (let i = 1; i <= 14; i++) {
    points.push({ date: addDays(last.date, i), avg: intercept + slope * (nPts - 1 + i) });
  }
  return { slopePerDay: slope, weekly: slope * 7, points, last };
}

function latestScan() {
  return [...state.scans].sort((a, b) => a.date.localeCompare(b.date)).slice(-1)[0] || null;
}
function previousScan() {
  const all = [...state.scans].sort((a, b) => a.date.localeCompare(b.date));
  return all.length > 1 ? all[all.length - 2] : null;
}

function derivedScan(scan) {
  if (!scan) return null;
  const heightM = n(state.settings.heightCm) / 100;
  const weight = n(scan.weightKg);
  const bf = n(scan.bodyFatPct);
  const lean = n(scan.leanMassKg) || (weight && bf ? weight * (1 - bf / 100) : 0);
  const fat = weight && bf ? weight * bf / 100 : (weight && lean ? weight - lean : 0);
  const bmi = n(scan.bmi) || (heightM && weight ? weight / (heightM * heightM) : 0);
  const ffmi = heightM && lean ? lean / (heightM * heightM) : 0;
  const nffmi = ffmi && heightM ? ffmi + 6.1 * (1.8 - heightM) : 0;
  return { lean, fat, bmi, ffmi, nffmi, weight, bf };
}

function epley(weight, reps) {
  if (!n(weight) || !n(reps)) return 0;
  if (n(reps) === 1) return n(weight);
  return n(weight) * (1 + n(reps) / 30);
}

function lastInjection() {
  return [...state.meds].filter((m) => m.type === "Injection").sort((a, b) => a.date.localeCompare(b.date)).slice(-1)[0] || null;
}

function nextBloodworkDate() {
  if (state.settings.nextBloodwork) return state.settings.nextBloodwork;
  const last = [...state.bloodwork].sort((a, b) => a.date.localeCompare(b.date)).slice(-1)[0];
  if (!last) return "";
  return addDays(last.date, n(state.settings.bloodworkIntervalDays) || 90);
}

function flagValue(key, value) {
  if (value === "" || value == null || Number.isNaN(Number(value))) return null;
  const range = state.settings.ranges[key];
  const v = Number(value);
  if (v < n(range.min)) return "low";
  if (v > n(range.max)) return "high";
  return "ok";
}

function analysisLines() {
  const lines = [];
  const foods = sumFoods(todayFoods(localISODate()));
  const kcalLeft = n(state.settings.kcalTarget) - foods.kcal;
  const proLeft = n(state.settings.proteinTarget) - foods.protein;
  if (!state.foodLog.length) {
    lines.push("No food logged yet. Add today’s first meal so kcal and protein can be compared with the bulk targets.");
  } else if (foods.kcal === 0 && foods.protein === 0) {
    lines.push("Nothing logged for today yet. Remaining target is " + state.settings.kcalTarget + " kcal and " + state.settings.proteinTarget + " g protein.");
  } else {
    lines.push("Today: " + Math.round(foods.kcal) + " / " + state.settings.kcalTarget + " kcal and " + Math.round(foods.protein) + " / " + state.settings.proteinTarget + " g protein. " +
      (kcalLeft > 0 ? Math.round(kcalLeft) + " kcal still available." : Math.abs(Math.round(kcalLeft)) + " kcal over target.") +
      (proLeft > 0 ? " Protein still short by " + Math.round(proLeft) + " g." : " Protein target reached."));
  }

  const change = weeklyChange();
  const min = n(state.settings.gainMin);
  const max = n(state.settings.gainMax);
  if (!change) {
    lines.push("No morning weigh-ins yet. Add the first weight to start the 7-day average.");
  } else if (change.delta == null) {
    lines.push("Latest weight " + change.latest.kg + " kg. Add about two weeks of morning weigh-ins to estimate weekly change.");
  } else {
    const d = change.delta;
    const dir = d >= 0 ? "up" : "down";
    let advice = "Hold the current intake and keep logging.";
    if (d < min) {
      const gap = min - d;
      const extra = Math.max(150, Math.round(gap * 2500 / 50) * 50);
      advice = "slightly under the " + min + " kg target: add ~" + extra + " kcal.";
      if (d < 0) advice = "below the gain band: add ~" + extra + " kcal and keep protein high.";
    } else if (d > max) {
      const extra = Math.max(150, Math.round((d - max) * 2500 / 50) * 50);
      advice = "above the " + max + " kg band: trim ~" + extra + " kcal if the gain is mostly unwanted.";
    } else {
      advice = "inside the " + min + "–" + max + " kg/week target band.";
    }
    lines.push("Weight average " + dir + " " + Math.abs(d).toFixed(2) + " kg this week, " + advice);
  }

  const scan = latestScan();
  const prev = previousScan();
  if (!scan) {
    lines.push("No body composition scan yet. After the first smart-scale or Evolt entry, FFMI and lean vs fat change will show here.");
  } else {
    const now = derivedScan(scan);
    let extra = "Latest body fat " + scan.bodyFatPct + "%.";
    if (now.ffmi) extra += " FFMI " + now.ffmi.toFixed(1) + ".";
    if (prev) {
      const before = derivedScan(prev);
      extra += " Lean mass " + ((now.lean - before.lean) >= 0 ? "+" : "") + (now.lean - before.lean).toFixed(1) +
        " kg vs fat mass " + ((now.fat - before.fat) >= 0 ? "+" : "") + (now.fat - before.fat).toFixed(1) + " kg since the previous scan.";
    }
    lines.push(extra);
  }

  const inj = lastInjection();
  if (inj) lines.push("Last injection logged " + daysBetween(inj.date, localISODate()) + " day(s) ago (" + inj.name + ").");
  const nextBw = nextBloodworkDate();
  if (nextBw) {
    const delta = daysBetween(localISODate(), nextBw);
    lines.push(delta >= 0 ? "Next bloodwork reminder in " + delta + " day(s) (" + nextBw + ")." : "Bloodwork reminder date " + nextBw + " has passed.");
  } else {
    lines.push("Set a next bloodwork date in Settings when you want a reminder on this overview.");
  }
  return lines;
}

function chartColors() {
  const light = document.documentElement.getAttribute("data-theme") === "light";
  return {
    tick: light ? "#4b5f5b" : "#a8b3c7",
    grid: light ? "rgba(16,33,31,0.08)" : "rgba(255,255,255,0.08)",
    cyan: "#22d3ee",
    purple: "#a855f7",
    green: "#22c55e",
    amber: "#f59e0b",
    pink: "#ec4899"
  };
}

function upsertChart(id, config) {
  const canvas = $(id);
  if (!canvas) return;
  if (typeof Chart === "undefined") {
    canvas.replaceWith(canvas.cloneNode(true));
    const note = canvas.parentElement;
    if (note && !note.querySelector(".chart-fallback")) {
      const p = document.createElement("p");
      p.className = "meta chart-fallback";
      p.textContent = "Chart library did not load. Logged numbers are still saved below.";
      note.appendChild(p);
    }
    return;
  }
  if (charts[id]) charts[id].destroy();
  charts[id] = new Chart(canvas, config);
}

function lineChartConfig(labels, datasets) {
  const c = chartColors();
  return {
    type: "line",
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: c.tick } } },
      scales: {
        x: { ticks: { color: c.tick, maxRotation: 0, autoSkip: true, maxTicksLimit: 6 }, grid: { color: c.grid } },
        y: { ticks: { color: c.tick }, grid: { color: c.grid } }
      }
    }
  };
}

function renderOverview() {
  const foods = sumFoods(todayFoods(localISODate()));
  const change = weeklyChange();
  const scan = latestScan();
  const inj = lastInjection();
  const nextBw = nextBloodworkDate();
  const weeklyText = !change ? "—" : (change.delta == null ? "need more days" : ((change.delta >= 0 ? "+" : "") + change.delta.toFixed(2) + " kg"));
  $("overviewCards").innerHTML = `
    <article class="card kpi"><span class="label">Today kcal</span><strong>${Math.round(foods.kcal)}</strong><small class="muted">target ${state.settings.kcalTarget} · left ${Math.round(state.settings.kcalTarget - foods.kcal)}</small></article>
    <article class="card kpi"><span class="label">Today protein</span><strong>${Math.round(foods.protein)} g</strong><small class="muted">target ${state.settings.proteinTarget} g</small></article>
    <article class="card kpi"><span class="label">Latest weight</span><strong>${change ? change.latest.kg + " kg" : "—"}</strong><small class="muted">weekly ${weeklyText}</small></article>
    <article class="card kpi"><span class="label">Latest body fat</span><strong>${scan ? scan.bodyFatPct + "%" : "—"}</strong><small class="muted">${scan ? scan.date : "no scan yet"}</small></article>
    <article class="card kpi"><span class="label">Last injection</span><strong>${inj ? daysBetween(inj.date, localISODate()) + "d" : "—"}</strong><small class="muted">${nextBw ? "bloodwork " + nextBw : "no bloodwork reminder"}</small></article>
  `;
  $("analysisBox").innerHTML = analysisLines().map((t) => `<div class="item"><p class="meta">${esc(t)}</p></div>`).join("");
}

function renderFood() {
  const date = $("foodDate").value || localISODate();
  const list = todayFoods(date);
  const tot = sumFoods(list);
  const kcalPct = clamp(Math.round(tot.kcal / Math.max(1, state.settings.kcalTarget) * 100), 0, 100);
  const proPct = clamp(Math.round(tot.protein / Math.max(1, state.settings.proteinTarget) * 100), 0, 100);
  $("kcalRing").style.setProperty("--p", kcalPct);
  $("proteinRing").style.setProperty("--p", proPct);
  $("kcalRingText").textContent = Math.round(tot.kcal);
  $("proteinRingText").textContent = Math.round(tot.protein) + "g";
  $("kcalRingNote").textContent = Math.round(tot.kcal) + " / " + state.settings.kcalTarget + " kcal · " + Math.round(state.settings.kcalTarget - tot.kcal) + " left";
  $("proteinRingNote").textContent = Math.round(tot.protein) + " / " + state.settings.proteinTarget + " g · " + Math.round(state.settings.proteinTarget - tot.protein) + " g left";
  $("foodTotals").innerHTML = `
    <div class="item"><span class="label">Carbs</span><h2>${Math.round(tot.carbs)} g</h2></div>
    <div class="item"><span class="label">Fat</span><h2>${Math.round(tot.fat)} g</h2></div>
    <div class="item"><span class="label">Entries</span><h2>${list.length}</h2></div>
  `;
  $("quickFoods").innerHTML = state.foods.map((f) => `
    <button type="button" class="quick-food" onclick="quickAddFood('${f.id}')">
      <strong>${esc(f.name)}</strong>
      <small>${esc(f.serving || "")} · ${f.kcal} kcal · ${f.protein} g protein</small>
    </button>
  `).join("");
  $("libraryList").innerHTML = state.foods.map((f) => `
    <div class="item">
      <div class="item-head"><div><p class="item-title">${esc(f.name)}</p><p class="meta">${esc(f.serving || "serving")} · ${f.kcal} kcal · P${f.protein} C${f.carbs || 0} F${f.fat || 0}</p></div>
      <div class="actions"><button class="btn small" type="button" onclick="editLibrary('${f.id}')">Edit</button><button class="btn small danger" type="button" onclick="deleteLibrary('${f.id}')">Delete</button></div></div>
    </div>
  `).join("");
  if (!list.length) {
    $("foodTimeline").innerHTML = `<div class="empty-box">No food logged for this date. Use quick-add or the form to record the first meal.</div>`;
  } else {
    $("foodTimeline").innerHTML = list.map((f) => `
      <div class="task-pill"><strong>${esc(f.time)}</strong><span>${esc(f.name)}<br><small class="meta">${f.kcal} kcal · P${f.protein} C${f.carbs || 0} F${f.fat || 0}</small></span>
      <button class="btn small danger" type="button" onclick="deleteFood('${f.id}')">Delete</button></div>
    `).join("");
  }
}

function renderWeight() {
  const weights = sortedWeights();
  const series = movingAverageSeries(weights);
  const change = weeklyChange();
  const trend = projectedTrend();
  if (!weights.length) {
    $("weightStats").innerHTML = `<div class="empty-box">No morning weigh-ins yet. Add today’s weight to start the chart and weekly rate.</div>`;
    $("weightList").innerHTML = `<div class="empty-box">The weigh-in log is empty.</div>`;
    $("weightChartNote").textContent = "Chart appears after the first weigh-in.";
    upsertChart("weightChart", lineChartConfig([], []));
    return;
  }
  const min = n(state.settings.gainMin);
  const max = n(state.settings.gainMax);
  let rateText = "Need last week’s average to compute weekly change.";
  if (change && change.delta != null) {
    const band = change.delta < min ? "under target band" : change.delta > max ? "over target band" : "inside target band";
    rateText = "Weekly change " + (change.delta >= 0 ? "+" : "") + change.delta.toFixed(2) + " kg vs " + min + "–" + max + " kg target (" + band + ").";
  }
  let projText = "Projected trend needs at least 3 weigh-ins.";
  if (trend) projText = "Projected weekly trend " + (trend.weekly >= 0 ? "+" : "") + trend.weekly.toFixed(2) + " kg/week from the recent 7-day average.";
  $("weightStats").innerHTML = `
    <div class="item"><p class="item-title">Latest ${weights[weights.length - 1].kg} kg</p><p class="meta">7-day average ${series[series.length - 1].avg.toFixed(2)} kg</p></div>
    <div class="item"><p class="meta">${esc(rateText)}</p></div>
    <div class="item"><p class="meta">${esc(projText)}</p></div>
  `;
  $("weightChartNote").textContent = rateText + " " + projText;
  const labels = series.map((p) => p.date.slice(5));
  const projLabels = trend ? trend.points.map((p) => p.date.slice(5)) : [];
  const allLabels = labels.concat(projLabels);
  const raw = series.map((p) => p.kg).concat(trend ? trend.points.map(() => null) : []);
  const avg = series.map((p) => p.avg).concat(trend ? trend.points.map(() => null) : []);
  const proj = series.map(() => null).concat(trend ? trend.points.map((p) => Math.round(p.avg * 100) / 100) : []);
  if (trend) proj[series.length - 1] = series[series.length - 1].avg;
  const c = chartColors();
  upsertChart("weightChart", lineChartConfig(allLabels, [
    { label: "Morning weight", data: raw, borderColor: c.cyan, backgroundColor: c.cyan, tension: 0.25, spanGaps: false },
    { label: "7-day average", data: avg, borderColor: c.green, backgroundColor: c.green, tension: 0.3 },
    { label: "Projected", data: proj, borderColor: c.amber, borderDash: [6, 4], tension: 0.25 }
  ]));
  $("weightList").innerHTML = [...weights].reverse().map((w) => `
    <div class="item"><div class="item-head"><div><p class="item-title">${w.kg} kg</p><p class="meta">${esc(w.date)}${w.note ? " · " + esc(w.note) : ""}</p></div>
    <button class="btn small danger" type="button" onclick="deleteWeight('${w.id}')">Delete</button></div></div>
  `).join("");
}

function renderBody() {
  const scans = [...state.scans].sort((a, b) => a.date.localeCompare(b.date));
  const latest = latestScan();
  const prev = previousScan();
  if (!latest) {
    $("scanDerived").innerHTML = `<div class="empty-box">No scans yet. Log body fat %, skeletal muscle, lean mass, water and BMI from a smart scale or Evolt printout.</div>`;
    $("scanList").innerHTML = `<div class="empty-box">Scan history is empty.</div>`;
    upsertChart("scanChart", lineChartConfig([], []));
    return;
  }
  const now = derivedScan(latest);
  let compare = "Log a second scan to compare lean mass change vs fat mass change.";
  if (prev) {
    const before = derivedScan(prev);
    compare = "Since " + prev.date + ": lean " + ((now.lean - before.lean) >= 0 ? "+" : "") + (now.lean - before.lean).toFixed(2) +
      " kg, fat " + ((now.fat - before.fat) >= 0 ? "+" : "") + (now.fat - before.fat).toFixed(2) + " kg.";
  }
  $("scanDerived").innerHTML = `
    <div class="item"><p class="item-title">Latest scan ${esc(latest.date)}</p><p class="meta">BMI ${now.bmi ? now.bmi.toFixed(1) : "—"} · lean ${now.lean ? now.lean.toFixed(1) : "—"} kg · fat ${now.fat ? now.fat.toFixed(1) : "—"} kg</p></div>
    <div class="item"><p class="item-title">FFMI ${now.ffmi ? now.ffmi.toFixed(2) : "—"}</p><p class="meta">${now.nffmi ? "Normalised FFMI " + now.nffmi.toFixed(2) + ". " : "Set height in Settings to calculate FFMI. "}${esc(compare)}</p></div>
  `;
  const c = chartColors();
  upsertChart("scanChart", lineChartConfig(scans.map((s) => s.date.slice(5)), [
    { label: "Body fat %", data: scans.map((s) => n(s.bodyFatPct)), borderColor: c.pink, tension: 0.25 },
    { label: "SMM kg", data: scans.map((s) => n(s.skeletalMuscleKg) || null), borderColor: c.cyan, tension: 0.25 },
    { label: "Lean kg", data: scans.map((s) => derivedScan(s).lean || null), borderColor: c.green, tension: 0.25 },
    { label: "TBW L", data: scans.map((s) => n(s.tbwL) || null), borderColor: c.purple, tension: 0.25 }
  ]));
  $("scanList").innerHTML = [...scans].reverse().map((s) => {
    const d = derivedScan(s);
    return `<div class="item"><div class="item-head"><div><p class="item-title">${esc(s.date)} · BF ${s.bodyFatPct}%</p>
      <p class="meta">SMM ${s.skeletalMuscleKg || "—"} kg · lean ${d.lean ? d.lean.toFixed(1) : "—"} kg · TBW ${s.tbwL || "—"} L · BMI ${d.bmi ? d.bmi.toFixed(1) : "—"} · FFMI ${d.ffmi ? d.ffmi.toFixed(2) : "—"}</p></div>
      <button class="btn small danger" type="button" onclick="deleteScan('${s.id}')">Delete</button></div></div>`;
  }).join("");
}

function fillExerciseSelects() {
  const options = state.exercises.map((e) => `<option value="${esc(e.id)}">${esc(e.name)}</option>`).join("");
  ["trainExercise", "progressExercise"].forEach((id) => {
    const el = $(id);
    const cur = el.value;
    el.innerHTML = options;
    if ([...el.options].some((o) => o.value === cur)) el.value = cur;
  });
  $("exGroup").innerHTML = MUSCLE_GROUPS.map((g) => `<option>${g}</option>`).join("");
}

function exerciseById(id) {
  return state.exercises.find((e) => e.id === id) || { id, name: id, group: "Chest" };
}

function scheduleDayNumber(iso = localISODate()) {
  return ((parseDate(iso).getDay() + 6) % 7) + 1;
}

function todaySchedule() {
  const day = scheduleDayNumber();
  return (state.weeklySchedule || WEEKLY_SCHEDULE).find((d) => n(d.day) === day) || WEEKLY_SCHEDULE[day - 1];
}

function expandLogSets(entry) {
  const count = Math.max(1, n(entry.sets) || 1);
  return Array.from({ length: count }, () => ({ reps: n(entry.reps), weightKg: n(entry.weightKg) }));
}

function lastSessionForExercise(exerciseId, beforeDate = "9999-12-31") {
  const logs = state.training
    .filter((t) => t.exerciseId === exerciseId && t.date < beforeDate)
    .sort((a, b) => a.date.localeCompare(b.date) || String(a.id).localeCompare(String(b.id)));
  if (!logs.length) return null;
  const date = logs[logs.length - 1].date;
  const sets = logs.filter((t) => t.date === date).flatMap(expandLogSets);
  return { date, sets, weightKg: sets[sets.length - 1]?.weightKg || 0 };
}

function lastUsedWeight(exerciseId, suggested) {
  const last = lastSessionForExercise(exerciseId, "9999-12-31");
  if (last && last.weightKg) return last.weightKg;
  return n(suggested);
}

function progressionHint(exerciseId, repMax) {
  const last = lastSessionForExercise(exerciseId);
  if (!last || !last.sets.length) return "";
  const hitTop = last.sets.every((s) => n(s.reps) >= n(repMax));
  return hitTop ? "Add 2.5-5 kg" : "";
}

function lastSessionText(exerciseId) {
  const last = lastSessionForExercise(exerciseId);
  if (!last) return "No previous session";
  return "Last " + last.date + ": " + last.sets.map((s) => s.weightKg + " kg × " + s.reps).join(", ");
}

function startTemplate(templateId) {
  const tpl = state.templates.find((t) => t.id === templateId);
  if (!tpl) return;
  if (state.activeSession && !confirm("Replace the session in progress?")) return;
  state.activeSession = {
    id: uid(),
    templateId: tpl.id,
    name: tpl.name,
    date: localISODate(),
    exercises: tpl.exercises.map((row) => {
      const ex = exerciseById(row.exerciseId);
      const weight = lastUsedWeight(row.exerciseId, row.suggestedWeightKg);
      const reps = n(row.repMax) || n(row.repMin) || 8;
      return {
        exerciseId: ex.id,
        exerciseName: ex.name,
        group: ex.group,
        repMin: n(row.repMin),
        repMax: n(row.repMax),
        note: row.note || "",
        sets: Array.from({ length: Math.max(1, n(row.sets)) }, () => ({ reps, weightKg: weight, done: false }))
      };
    })
  };
  persistAndRender("Started " + tpl.name);
}

function saveActiveSession() {
  const session = state.activeSession;
  if (!session) return;
  const date = session.date || localISODate();
  let written = 0;
  session.exercises.forEach((ex) => {
    ex.sets.forEach((set) => {
      if (!n(set.reps)) return;
      state.training.push({
        id: uid(),
        date,
        exerciseId: ex.exerciseId,
        exerciseName: ex.exerciseName,
        group: ex.group,
        sets: 1,
        reps: n(set.reps),
        weightKg: n(set.weightKg),
        sessionId: session.id
      });
      written += 1;
    });
  });
  if (!written) {
    toast("Fill in at least one set before saving.");
    return;
  }
  state.activeSession = null;
  persistAndRender("Session saved to the training log");
}

function renderSchedule() {
  const today = todaySchedule();
  const dayNum = scheduleDayNumber();
  $("todaySession").innerHTML = today.templateId
    ? `<div class="item"><p class="item-title">Today: ${esc(today.label)}</p><p class="meta">Suggested session for this weekday. Monday is Day 1.</p><div class="actions" style="margin-top:10px"><button class="btn primary" type="button" onclick="startTemplate('${today.templateId}')">Start ${esc(today.label)}</button></div></div>`
    : `<div class="item"><p class="item-title">Today: ${esc(today.label)}</p><p class="meta">Rest day. You can still start any template below.</p></div>`;
  $("weekSchedule").innerHTML = (state.weeklySchedule || WEEKLY_SCHEDULE).map((d) => `
    <div class="item ${n(d.day) === dayNum ? "today-day" : ""}">
      <div class="item-head"><p class="item-title">${esc(d.label)}</p>${n(d.day) === dayNum ? '<span class="badge cyan">Today</span>' : ""}</div>
      ${d.templateId ? `<button class="btn small" type="button" onclick="startTemplate('${d.templateId}')">Start</button>` : `<p class="meta">Recovery</p>`}
    </div>
  `).join("");
  $("templateButtons").innerHTML = state.templates.map((t) => `
    <button class="btn" type="button" onclick="startTemplate('${t.id}')">${esc(t.name)}</button>
  `).join("");
}

function renderActiveSession() {
  const box = $("activeSession");
  const session = state.activeSession;
  if (!session) {
    box.innerHTML = `<div class="empty-box">No session in progress. Start a template to pre-fill sets with target reps and last-used weights.</div>`;
    return;
  }
  box.innerHTML = `
    <div class="section-title"><div><p class="eyebrow">Session in progress</p><h2>${esc(session.name)}</h2></div>
    <label>Date<input id="sessionDate" type="date" value="${esc(session.date)}" /></label></div>
    ${session.exercises.map((ex, exIdx) => {
      const hint = progressionHint(ex.exerciseId, ex.repMax);
      return `<article class="item session-ex">
        <div class="item-head"><div><p class="item-title">${esc(ex.exerciseName)}</p>
        <p class="meta">${esc(ex.group)} · target ${ex.sets.length} × ${ex.repMin}${ex.repMax !== ex.repMin ? "-" + ex.repMax : ""}${ex.note ? " · " + esc(ex.note) : ""}</p>
        <p class="meta">${esc(lastSessionText(ex.exerciseId))}</p></div>
        ${hint ? `<span class="badge warn">${esc(hint)}</span>` : ""}</div>
        ${ex.sets.map((set, setIdx) => `
          <div class="set-edit">
            <span>Set ${setIdx + 1}</span>
            <label>Reps<input type="number" min="0" value="${set.reps}" onchange="updateSessionSet(${exIdx},${setIdx},'reps',this.value)" /></label>
            <label>kg<input type="number" min="0" step="0.5" value="${set.weightKg}" onchange="updateSessionSet(${exIdx},${setIdx},'weightKg',this.value)" /></label>
          </div>`).join("")}
      </article>`;
    }).join("")}
    <div class="actions" style="margin-top:12px">
      <button class="btn primary" type="button" onclick="saveActiveSession()">Save session</button>
      <button class="btn danger" type="button" onclick="discardSession()">Discard</button>
    </div>
  `;
  $("sessionDate").onchange = () => {
    state.activeSession.date = $("sessionDate").value || localISODate();
    saveState();
  };
}

function renderTemplateEditor() {
  const sel = $("editTemplate");
  const cur = sel.value || state.templates[0]?.id;
  sel.innerHTML = state.templates.map((t) => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join("");
  if ([...sel.options].some((o) => o.value === cur)) sel.value = cur;
  const tpl = state.templates.find((t) => t.id === sel.value);
  if (!tpl) {
    $("templateEditor").innerHTML = `<div class="empty-box">No templates yet.</div>`;
    return;
  }
  $("templateName").value = tpl.name;
  $("templateEditor").innerHTML = tpl.exercises.map((row, idx) => {
    const ex = exerciseById(row.exerciseId);
    return `<div class="item">
      <p class="item-title">${esc(ex.name)}</p>
      <div class="form-grid">
        <label>Sets<input type="number" min="1" value="${row.sets}" onchange="updateTemplateRow(${idx},'sets',this.value)" /></label>
        <label>Rep min<input type="number" min="1" value="${row.repMin}" onchange="updateTemplateRow(${idx},'repMin',this.value)" /></label>
        <label>Rep max<input type="number" min="1" value="${row.repMax}" onchange="updateTemplateRow(${idx},'repMax',this.value)" /></label>
        <label>Start kg<input type="number" min="0" step="0.5" value="${row.suggestedWeightKg || 0}" onchange="updateTemplateRow(${idx},'suggestedWeightKg',this.value)" /></label>
        <label class="wide">Note<input value="${esc(row.note || "")}" onchange="updateTemplateRow(${idx},'note',this.value)" /></label>
      </div>
    </div>`;
  }).join("");
}

function renderTraining() {
  fillExerciseSelects();
  renderSchedule();
  renderActiveSession();
  renderTemplateEditor();
  const weekStart = startOfWeek();
  const weekEnd = addDays(weekStart, 6);
  const weekLogs = state.training.filter((t) => t.date >= weekStart && t.date <= weekEnd);
  $("volumeList").innerHTML = MUSCLE_GROUPS.map((g) => {
    const sets = weekLogs.filter((t) => t.group === g).reduce((a, t) => a + n(t.sets), 0);
    const pct = clamp(Math.round(sets / 18 * 100), 0, 100);
    const cls = sets >= 12 && sets <= 18 ? "green" : sets > 18 ? "warn" : "";
    const label = sets < 12 ? "under 12" : sets > 18 ? "over 18" : "in 12–18 band";
    return `<div class="item"><div class="item-head"><p class="item-title">${g}</p><span class="badge ${sets >= 12 && sets <= 18 ? "safe" : sets > 18 ? "warn" : "cyan"}">${sets} sets · ${label}</span></div>
      <div class="bar-track"><div class="bar-fill ${cls}" style="width:${pct}%"></div></div></div>`;
  }).join("");

  const prs = {};
  state.training.forEach((t) => {
    const key = t.exerciseId || t.exerciseName;
    const score = epley(t.weightKg, t.reps);
    if (!prs[key] || score > prs[key].e1rm) prs[key] = { ...t, e1rm: score };
  });
  const prList = Object.values(prs).sort((a, b) => b.e1rm - a.e1rm);
  $("prList").innerHTML = prList.length ? prList.map((t) => `
    <div class="item"><p class="item-title">${esc(t.exerciseName)}</p><p class="meta">Best estimated 1RM ${t.e1rm.toFixed(1)} kg · ${t.sets}×${t.reps} @ ${t.weightKg} kg on ${esc(t.date)}</p></div>
  `).join("") : `<div class="empty-box">No training logged yet. Save a first set group to start the PR list.</div>`;

  const selected = $("progressExercise").value || state.exercises[0]?.id;
  const hist = state.training.filter((t) => t.exerciseId === selected).sort((a, b) => a.date.localeCompare(b.date));
  const c = chartColors();
  if (!hist.length) {
    $("trainChartNote").textContent = "No history for this exercise yet. Epley 1RM = weight × (1 + reps/30).";
    upsertChart("trainChart", lineChartConfig([], []));
  } else {
    $("trainChartNote").textContent = "Epley 1RM = weight × (1 + reps/30). Latest estimate " + epley(hist[hist.length - 1].weightKg, hist[hist.length - 1].reps).toFixed(1) + " kg.";
    upsertChart("trainChart", lineChartConfig(hist.map((t) => t.date.slice(5)), [
      { label: "Est. 1RM kg", data: hist.map((t) => Math.round(epley(t.weightKg, t.reps) * 10) / 10), borderColor: c.purple, tension: 0.25 },
      { label: "Top weight kg", data: hist.map((t) => n(t.weightKg)), borderColor: c.cyan, tension: 0.25 }
    ]));
  }

  const logs = [...state.training].sort((a, b) => b.date.localeCompare(a.date));
  $("trainList").innerHTML = logs.length ? logs.map((t) => `
    <div class="item"><div class="item-head"><div><p class="item-title">${esc(t.exerciseName)}</p>
    <p class="meta">${esc(t.date)} · ${esc(t.group)} · ${t.sets} × ${t.reps} @ ${t.weightKg} kg · est. 1RM ${epley(t.weightKg, t.reps).toFixed(1)} kg</p></div>
    <button class="btn small danger" type="button" onclick="deleteTrain('${t.id}')">Delete</button></div></div>
  `).join("") : `<div class="empty-box">Training history is empty. Choose an exercise, then log sets × reps × weight.</div>`;
}

function intervalText(entry, list) {
  const same = list.filter((m) => m.name.toLowerCase() === entry.name.toLowerCase() && (m.date < entry.date || (m.date === entry.date && m.id < entry.id)))
    .sort((a, b) => a.date.localeCompare(b.date));
  const prev = same.slice(-1)[0];
  if (!prev) return "first logged dose of this name";
  return daysBetween(prev.date, entry.date) + " day(s) since previous " + entry.name;
}

function renderHealthLog() {
  const meds = [...state.meds].sort((a, b) => b.date.localeCompare(a.date));
  $("medList").innerHTML = meds.length ? meds.map((m) => `
    <div class="item"><div class="item-head"><div><p class="item-title">${esc(m.name)} · ${esc(m.dose)}</p>
    <p class="meta">${esc(m.date)} · ${esc(m.type)}${m.site ? " · " + esc(m.site) : ""} · ${esc(intervalText(m, state.meds))}</p></div>
    <button class="btn small danger" type="button" onclick="deleteMed('${m.id}')">Delete</button></div></div>
  `).join("") : `<div class="empty-box">No medication or injection entries yet. Add the first dose to track intervals.</div>`;

  const bp = [...state.bp].sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
  $("bpList").innerHTML = bp.length ? bp.map((r) => `
    <div class="item"><div class="item-head"><div><p class="item-title">${r.systolic}/${r.diastolic}${r.pulse ? " · " + r.pulse + " bpm" : ""}</p>
    <p class="meta">${esc(r.date)} ${esc(r.time || "")}</p></div>
    <button class="btn small danger" type="button" onclick="deleteBp('${r.id}')">Delete</button></div></div>
  `).join("") : `<div class="empty-box">No blood pressure readings yet.</div>`;

  const keys = Object.keys(DEFAULT_RANGES);
  const rows = [...state.bloodwork].sort((a, b) => b.date.localeCompare(a.date));
  $("bloodList").innerHTML = rows.length ? rows.map((row) => {
    const flags = keys.map((k) => {
      if (row[k] === "" || row[k] == null) return "";
      const flag = flagValue(k, row[k]);
      const range = state.settings.ranges[k];
      const cls = flag === "ok" ? "safe" : "bad";
      const tag = flag === "ok" ? "in range" : flag;
      return `<span class="badge ${cls}">${esc(range.label)} ${row[k]} ${esc(range.unit)} · ${tag}</span>`;
    }).join("");
    return `<div class="item"><div class="item-head"><p class="item-title">${esc(row.date)}</p>
      <button class="btn small danger" type="button" onclick="deleteBlood('${row.id}')">Delete</button></div>
      <div class="badges">${flags}</div></div>`;
  }).join("") : `<div class="empty-box">No bloodwork logged yet. Add a lab date and the values you want to track.</div>`;
}

function renderSettings() {
  $("setKcal").value = state.settings.kcalTarget;
  $("setProtein").value = state.settings.proteinTarget;
  $("setGainMin").value = state.settings.gainMin;
  $("setGainMax").value = state.settings.gainMax;
  $("setHeight").value = state.settings.heightCm;
  $("setBloodwork").value = state.settings.nextBloodwork || "";
  $("setBloodInterval").value = state.settings.bloodworkIntervalDays;
  $("rangeEditor").innerHTML = Object.keys(DEFAULT_RANGES).map((k) => {
    const r = state.settings.ranges[k];
    return `<div class="range-row"><label>${esc(r.label)} (${esc(r.unit)})<input value="${esc(r.label)}" disabled /></label>
      <label>Min<input id="rng_${k}_min" type="number" step="0.1" value="${r.min}" /></label>
      <label>Max<input id="rng_${k}_max" type="number" step="0.1" value="${r.max}" /></label></div>`;
  }).join("");
}

function render() {
  $("sampleBanner").classList.toggle("hide", !state.sample);
  if (currentSection === "overview") renderOverview();
  if (currentSection === "food") renderFood();
  if (currentSection === "weight") renderWeight();
  if (currentSection === "body") renderBody();
  if (currentSection === "training") renderTraining();
  if (currentSection === "healthlog") renderHealthLog();
  if (currentSection === "settings") renderSettings();
}

function persistAndRender(msg) {
  saveState();
  render();
  if (msg) toast(msg);
}

window.quickAddFood = function (id) {
  const food = state.foods.find((f) => f.id === id);
  if (!food) return;
  state.foodLog.push({
    id: uid(),
    date: $("foodDate").value || localISODate(),
    time: $("foodTime").value || localTime(),
    name: food.name + (food.serving ? " (" + food.serving + ")" : ""),
    kcal: n(food.kcal), protein: n(food.protein), carbs: n(food.carbs), fat: n(food.fat)
  });
  persistAndRender("Added " + food.name);
};
window.editLibrary = function (id) {
  const food = state.foods.find((f) => f.id === id);
  if (!food) return;
  $("libraryId").value = food.id;
  $("libName").value = food.name;
  $("libServing").value = food.serving || "";
  $("libKcal").value = food.kcal;
  $("libProtein").value = food.protein;
  $("libCarbs").value = food.carbs || 0;
  $("libFat").value = food.fat || 0;
};
window.deleteLibrary = function (id) {
  if (!confirm("Delete this saved food?")) return;
  state.foods = state.foods.filter((f) => f.id !== id);
  persistAndRender("Food removed from library");
};
window.deleteFood = function (id) { state.foodLog = state.foodLog.filter((f) => f.id !== id); persistAndRender("Food entry deleted"); };
window.deleteWeight = function (id) { state.weights = state.weights.filter((w) => w.id !== id); persistAndRender("Weigh-in deleted"); };
window.deleteScan = function (id) { state.scans = state.scans.filter((s) => s.id !== id); persistAndRender("Scan deleted"); };
window.deleteTrain = function (id) { state.training = state.training.filter((t) => t.id !== id); persistAndRender("Training entry deleted"); };
window.startTemplate = startTemplate;
window.saveActiveSession = saveActiveSession;
window.updateSessionSet = function (exIdx, setIdx, key, value) {
  if (!state.activeSession?.exercises?.[exIdx]?.sets?.[setIdx]) return;
  state.activeSession.exercises[exIdx].sets[setIdx][key] = n(value);
  saveState();
};
window.discardSession = function () {
  if (!state.activeSession || !confirm("Discard this session without saving?")) return;
  state.activeSession = null;
  persistAndRender("Session discarded");
};
window.updateTemplateRow = function (idx, key, value) {
  const tpl = state.templates.find((t) => t.id === $("editTemplate").value);
  if (!tpl || !tpl.exercises[idx]) return;
  tpl.exercises[idx][key] = key === "note" ? value : n(value);
  saveState();
};
window.deleteMed = function (id) { state.meds = state.meds.filter((m) => m.id !== id); persistAndRender("Dose deleted"); };
window.deleteBp = function (id) { state.bp = state.bp.filter((r) => r.id !== id); persistAndRender("Reading deleted"); };
window.deleteBlood = function (id) { state.bloodwork = state.bloodwork.filter((r) => r.id !== id); persistAndRender("Bloodwork deleted"); };

function exportData() {
  const payload = { app: "Nelson Command Centre Health Dashboard", exportedAt: new Date().toISOString(), data: state };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "ncc-health-backup-" + localISODate() + ".json";
  a.click();
  URL.revokeObjectURL(a.href);
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      const data = parsed.data && parsed.data.foodLog ? parsed.data : parsed;
      state = mergeState(data);
      persistAndRender("Health backup imported");
    } catch {
      alert("Invalid backup file.");
    }
  };
  reader.readAsText(file);
}

function loadSampleData() {
  if (!confirm("Load fictional sample data? This replaces the current health log in this browser.")) return;
  const today = localISODate();
  const sample = defaultState();
  sample.sample = true;
  sample.settings.heightCm = 175;
  sample.settings.nextBloodwork = addDays(today, 21);
  sample.foodLog = [
    { id: uid(), date: today, time: "07:30", name: "Sample oats bowl", kcal: 420, protein: 28, carbs: 58, fat: 9 },
    { id: uid(), date: today, time: "12:40", name: "Sample chicken rice", kcal: 710, protein: 48, carbs: 82, fat: 16 },
    { id: uid(), date: today, time: "16:10", name: "Sample gainer shake", kcal: 189, protein: 17.4, carbs: 23.7, fat: 2.2 }
  ];
  for (let i = 20; i >= 0; i--) {
    sample.weights.push({ id: uid(), date: addDays(today, -i), kg: Math.round((80 + (20 - i) * 0.08 + ((i % 3) - 1) * 0.15) * 10) / 10, note: "sample" });
  }
  sample.scans = [
    { id: uid(), date: addDays(today, -28), weightKg: 80.4, bodyFatPct: 18.8, skeletalMuscleKg: 34.2, leanMassKg: 65.3, tbwL: 47.1, bmi: 26.2 },
    { id: uid(), date: addDays(today, -7), weightKg: 81.3, bodyFatPct: 18.5, skeletalMuscleKg: 34.8, leanMassKg: 66.3, tbwL: 47.8, bmi: 26.5 }
  ];
  const demoLifts = [
    ["ex-bench", 3, 8, 60], ["ex-bench", 3, 8, 62.5],
    ["ex-squat", 3, 6, 80], ["ex-squat", 3, 6, 82.5],
    ["ex-pulldown", 3, 10, 45], ["ex-ohp", 3, 8, 18]
  ];
  demoLifts.forEach((row, idx) => {
    const ex = sample.exercises.find((e) => e.id === row[0]);
    sample.training.push({
      id: uid(), date: addDays(today, idx < 3 ? -10 : -3), exerciseId: ex.id, exerciseName: ex.name, group: ex.group,
      sets: row[1], reps: row[2], weightKg: row[3]
    });
  });
  sample.training.push({ id: uid(), date: addDays(today, -7), exerciseId: "ex-bench", exerciseName: "Barbell / Smith bench", group: "Chest", sets: 1, reps: 8, weightKg: 47.5 });
  sample.training.push({ id: uid(), date: addDays(today, -7), exerciseId: "ex-bench", exerciseName: "Barbell / Smith bench", group: "Chest", sets: 1, reps: 8, weightKg: 47.5 });
  sample.training.push({ id: uid(), date: addDays(today, -7), exerciseId: "ex-bench", exerciseName: "Barbell / Smith bench", group: "Chest", sets: 1, reps: 8, weightKg: 47.5 });
  sample.training.push({ id: uid(), date: addDays(today, -7), exerciseId: "ex-bench", exerciseName: "Barbell / Smith bench", group: "Chest", sets: 1, reps: 8, weightKg: 47.5 });
  sample.training.push({ id: uid(), date: today, exerciseId: "ex-fly", exerciseName: "Pec fly", group: "Chest", sets: 3, reps: 12, weightKg: 12 });
  sample.training.push({ id: uid(), date: today, exerciseId: "ex-latraise", exerciseName: "Cable lateral raise", group: "Shoulders", sets: 4, reps: 15, weightKg: 8 });
  sample.meds = [
    { id: uid(), date: addDays(today, -10), name: "Sample Compound A", dose: "demo dose", site: "left delt", type: "Injection" },
    { id: uid(), date: addDays(today, -3), name: "Sample Compound A", dose: "demo dose", site: "right delt", type: "Injection" }
  ];
  sample.bp = [
    { id: uid(), date: addDays(today, -2), time: "07:10", systolic: 118, diastolic: 74, pulse: 62 },
    { id: uid(), date: today, time: "07:05", systolic: 121, diastolic: 76, pulse: 64 }
  ];
  sample.bloodwork = [{
    id: uid(), date: addDays(today, -40),
    hct: 45, hb: 15.1, hdl: 48, ldl: 110, alt: 28, ast: 24, tt: 620, e2: 28, psa: 0.8
  }];
  state = sample;
  persistAndRender("Fictional sample data loaded");
}

function bind() {
  document.querySelectorAll("[data-section]").forEach((btn) => btn.addEventListener("click", () => setSection(btn.dataset.section)));
  $("themeBtn").onclick = () => applyTheme(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light");
  $("exportBtn").onclick = exportData;
  $("exportBtn2").onclick = exportData;
  $("importBtn").onclick = () => $("importFile").click();
  $("importBtn2").onclick = () => $("importFile").click();
  $("importFile").onchange = (e) => { if (e.target.files[0]) importData(e.target.files[0]); e.target.value = ""; };
  $("sampleBtn").onclick = loadSampleData;
  $("clearBtn").onclick = () => {
    if (!confirm("Clear all health dashboard data in this browser? Export a backup first if you need it.")) return;
    state = defaultState();
    persistAndRender("Health data cleared");
  };

  $("foodDate").value = localISODate();
  $("foodTime").value = localTime();
  $("foodDate").onchange = renderFood;
  $("foodForm").onsubmit = (e) => {
    e.preventDefault();
    state.foodLog.push({
      id: uid(), date: $("foodDate").value || localISODate(), time: $("foodTime").value || localTime(),
      name: $("foodName").value.trim(), kcal: n($("foodKcal").value), protein: n($("foodProtein").value),
      carbs: n($("foodCarbs").value), fat: n($("foodFat").value)
    });
    $("foodForm").reset();
    $("foodTime").value = localTime();
    persistAndRender("Food logged");
  };
  $("libraryForm").onsubmit = (e) => {
    e.preventDefault();
    const id = $("libraryId").value || uid();
    const item = {
      id, name: $("libName").value.trim(), serving: $("libServing").value.trim(),
      kcal: n($("libKcal").value), protein: n($("libProtein").value), carbs: n($("libCarbs").value), fat: n($("libFat").value)
    };
    const idx = state.foods.findIndex((f) => f.id === id);
    if (idx >= 0) state.foods[idx] = item; else state.foods.push(item);
    $("libraryForm").reset();
    $("libraryId").value = "";
    persistAndRender("Library saved");
  };
  $("resetLibrary").onclick = () => { $("libraryForm").reset(); $("libraryId").value = ""; };

  $("weightDate").value = localISODate();
  $("weightForm").onsubmit = (e) => {
    e.preventDefault();
    const date = $("weightDate").value;
    state.weights = state.weights.filter((w) => w.date !== date);
    state.weights.push({ id: uid(), date, kg: n($("weightKg").value), note: $("weightNote").value.trim() });
    $("weightKg").value = "";
    $("weightNote").value = "";
    persistAndRender("Weigh-in saved");
  };

  $("scanDate").value = localISODate();
  $("scanForm").onsubmit = (e) => {
    e.preventDefault();
    const heightM = n(state.settings.heightCm) / 100;
    const weight = n($("scanWeight").value);
    const bmi = n($("scanBmi").value) || (heightM && weight ? Math.round(weight / (heightM * heightM) * 10) / 10 : "");
    state.scans.push({
      id: uid(), date: $("scanDate").value, weightKg: weight, bodyFatPct: n($("scanBf").value),
      skeletalMuscleKg: n($("scanSmm").value), leanMassKg: n($("scanLean").value), tbwL: n($("scanTbw").value), bmi
    });
    persistAndRender("Scan saved");
  };

  $("trainDate").value = localISODate();
  $("trainForm").onsubmit = (e) => {
    e.preventDefault();
    const ex = state.exercises.find((x) => x.id === $("trainExercise").value);
    if (!ex) return;
    state.training.push({
      id: uid(), date: $("trainDate").value, exerciseId: ex.id, exerciseName: ex.name, group: ex.group,
      sets: n($("trainSets").value), reps: n($("trainReps").value), weightKg: n($("trainWeight").value)
    });
    persistAndRender("Training saved");
  };
  $("exerciseForm").onsubmit = (e) => {
    e.preventDefault();
    const name = $("exName").value.trim();
    const existing = state.exercises.find((x) => x.name.toLowerCase() === name.toLowerCase());
    if (existing) existing.group = $("exGroup").value;
    else state.exercises.push({ id: uid(), name, group: $("exGroup").value });
    $("exName").value = "";
    persistAndRender("Exercise list updated");
  };
  $("progressExercise").onchange = renderTraining;
  $("editTemplate").onchange = renderTemplateEditor;
  $("saveTemplateName").onclick = () => {
    const tpl = state.templates.find((t) => t.id === $("editTemplate").value);
    if (!tpl) return;
    tpl.name = $("templateName").value.trim() || tpl.name;
    persistAndRender("Template updated");
  };
  $("resetTemplates").onclick = () => {
    if (!confirm("Restore the built-in templates? Your template edits will be replaced.")) return;
    state.templates = structuredClone(SEED_TEMPLATES);
    persistAndRender("Built-in templates restored");
  };

  $("medDate").value = localISODate();
  $("medForm").onsubmit = (e) => {
    e.preventDefault();
    state.meds.push({
      id: uid(), date: $("medDate").value, name: $("medName").value.trim(), dose: $("medDose").value.trim(),
      site: $("medSite").value.trim(), type: $("medType").value
    });
    $("medName").value = ""; $("medDose").value = ""; $("medSite").value = "";
    persistAndRender("Dose saved");
  };
  $("bpDate").value = localISODate();
  $("bpTime").value = localTime();
  $("bpForm").onsubmit = (e) => {
    e.preventDefault();
    state.bp.push({
      id: uid(), date: $("bpDate").value, time: $("bpTime").value, systolic: n($("bpSys").value),
      diastolic: n($("bpDia").value), pulse: n($("bpPulse").value)
    });
    persistAndRender("Blood pressure saved");
  };
  $("bloodDate").value = localISODate();
  $("bloodForm").onsubmit = (e) => {
    e.preventDefault();
    state.bloodwork.push({
      id: uid(), date: $("bloodDate").value,
      hct: $("bwHct").value, hb: $("bwHb").value, hdl: $("bwHdl").value, ldl: $("bwLdl").value,
      alt: $("bwAlt").value, ast: $("bwAst").value, tt: $("bwTt").value, e2: $("bwE2").value, psa: $("bwPsa").value
    });
    persistAndRender("Bloodwork saved");
  };

  $("settingsForm").onsubmit = (e) => {
    e.preventDefault();
    state.settings.kcalTarget = n($("setKcal").value) || 3400;
    state.settings.proteinTarget = n($("setProtein").value) || 200;
    state.settings.gainMin = n($("setGainMin").value) || 0.5;
    state.settings.gainMax = n($("setGainMax").value) || 0.75;
    state.settings.heightCm = $("setHeight").value;
    state.settings.nextBloodwork = $("setBloodwork").value;
    state.settings.bloodworkIntervalDays = n($("setBloodInterval").value) || 90;
    persistAndRender("Settings saved");
  };
  $("saveRanges").onclick = () => {
    Object.keys(DEFAULT_RANGES).forEach((k) => {
      state.settings.ranges[k].min = n($("rng_" + k + "_min").value);
      state.settings.ranges[k].max = n($("rng_" + k + "_max").value);
    });
    persistAndRender("Reference ranges saved");
  };
}

function init() {
  const storedTheme = localStorage.getItem(THEME_KEY);
  applyTheme(storedTheme === "light" ? "light" : "dark");
  bind();
  render();
}

init();
