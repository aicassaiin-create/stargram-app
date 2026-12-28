const ZODIAC = [
  {
    id: "aries",
    name: "Aries",
    glyph: "♈",
    dates: "Mar 21 – Apr 19",
    element: "Fire",
    modality: "Cardinal",
    ruler: "Mars",
    start: [3, 21],
    end: [4, 19],
    trait: "Bold, pioneering, and quick to turn instinct into action."
  },
  {
    id: "taurus",
    name: "Taurus",
    glyph: "♉",
    dates: "Apr 20 – May 20",
    element: "Earth",
    modality: "Fixed",
    ruler: "Venus",
    start: [4, 20],
    end: [5, 20],
    trait: "Grounded, sensual, and steadily devoted to lasting quality."
  },
  {
    id: "gemini",
    name: "Gemini",
    glyph: "♊",
    dates: "May 21 – Jun 20",
    element: "Air",
    modality: "Mutable",
    ruler: "Mercury",
    start: [5, 21],
    end: [6, 20],
    trait: "Curious, articulate, and energized by fresh connections."
  },
  {
    id: "cancer",
    name: "Cancer",
    glyph: "♋",
    dates: "Jun 21 – Jul 22",
    element: "Water",
    modality: "Cardinal",
    ruler: "Moon",
    start: [6, 21],
    end: [7, 22],
    trait: "Intuitive, protective, and deeply attuned to emotional currents."
  },
  {
    id: "leo",
    name: "Leo",
    glyph: "♌",
    dates: "Jul 23 – Aug 22",
    element: "Fire",
    modality: "Fixed",
    ruler: "Sun",
    start: [7, 23],
    end: [8, 22],
    trait: "Radiant, generous, and driven to create with heart."
  },
  {
    id: "virgo",
    name: "Virgo",
    glyph: "♍",
    dates: "Aug 23 – Sep 22",
    element: "Earth",
    modality: "Mutable",
    ruler: "Mercury",
    start: [8, 23],
    end: [9, 22],
    trait: "Discerning, practical, and skilled at refining complex details."
  },
  {
    id: "libra",
    name: "Libra",
    glyph: "♎",
    dates: "Sep 23 – Oct 22",
    element: "Air",
    modality: "Cardinal",
    ruler: "Venus",
    start: [9, 23],
    end: [10, 22],
    trait: "Diplomatic, aesthetic, and drawn toward harmony and fairness."
  },
  {
    id: "scorpio",
    name: "Scorpio",
    glyph: "♏",
    dates: "Oct 23 – Nov 21",
    element: "Water",
    modality: "Fixed",
    ruler: "Pluto",
    start: [10, 23],
    end: [11, 21],
    trait: "Perceptive, magnetic, and fearless about deep transformation."
  },
  {
    id: "sagittarius",
    name: "Sagittarius",
    glyph: "♐",
    dates: "Nov 22 – Dec 21",
    element: "Fire",
    modality: "Mutable",
    ruler: "Jupiter",
    start: [11, 22],
    end: [12, 21],
    trait: "Expansive, candid, and guided by a quest for meaning."
  },
  {
    id: "capricorn",
    name: "Capricorn",
    glyph: "♑",
    dates: "Dec 22 – Jan 19",
    element: "Earth",
    modality: "Cardinal",
    ruler: "Saturn",
    start: [12, 22],
    end: [1, 19],
    trait: "Strategic, resilient, and built for long-horizon mastery."
  },
  {
    id: "aquarius",
    name: "Aquarius",
    glyph: "♒",
    dates: "Jan 20 – Feb 18",
    element: "Air",
    modality: "Fixed",
    ruler: "Uranus",
    start: [1, 20],
    end: [2, 18],
    trait: "Inventive, independent, and focused on the bigger picture."
  },
  {
    id: "pisces",
    name: "Pisces",
    glyph: "♓",
    dates: "Feb 19 – Mar 20",
    element: "Water",
    modality: "Mutable",
    ruler: "Neptune",
    start: [2, 19],
    end: [3, 20],
    trait: "Empathetic, imaginative, and receptive to subtle inspiration."
  }
];

const OVERVIEWS = [
  "A clarifying transit highlights what deserves your undivided energy today. Trim one distraction early and your momentum compounds.",
  "Quiet confidence outperforms urgency. Conversations carry extra weight, especially when you listen for what goes unsaid.",
  "A subtle shift in perspective turns a stalled plan into an opening. Trust steady preparation over dramatic gestures.",
  "Creative intuition runs high—capture rough ideas before judging them. Someone nearby notices your consistency.",
  "Today rewards clean boundaries and honest pacing. Finish an overdue loose end to clear space for something new.",
  "Unexpected alignment arrives through a routine exchange. Stay curious and keep your schedule flexible after midday."
];

const LOVE_LINES = [
  "Lead with warmth rather than guesswork; a direct check-in deepens trust.",
  "Shared humor eases lingering tension—plan something simple and unhurried.",
  "Give space for honesty without rushing to fix every feeling.",
  "A thoughtful gesture speaks louder than a long explanation tonight."
];

const CAREER_LINES = [
  "Prioritize your single highest-leverage task before checking messages.",
  "A collaborative review brings a sharper angle you hadn't considered.",
  "Document your progress clearly; visibility now pays off next week.",
  "Step back from busywork and focus on work that compounds."
];

const WEALTH_LINES = [
  "Review recurring commitments before saying yes to a new expense.",
  "Patience protects your margin—sleep on any impulse purchase.",
  "A practical conversation about value or pricing goes in your favor.",
  "Small, disciplined adjustments today strengthen your month-end cushion."
];

const WELLNESS_LINES = [
  "Swap one screen break for sunlight and ten slow breaths.",
  "Hydration and an earlier wind-down restore your focus fastest.",
  "Gentle movement unlocks mental clarity better than pushing harder.",
  "Protect a quiet hour this evening to reset your nervous system."
];

const MANTRAS = [
  "Clarity arrives when I stop rushing the signal.",
  "I build with patience, and the right doors recognize me.",
  "What is meant for my path does not require force.",
  "Steady attention turns ordinary hours into gold.",
  "I trust my timing and honor my energy.",
  "Small deliberate steps outlast sudden bursts."
];

const COLORS = ["Burnished Gold", "Warm Terracotta", "Midnight Ink", "Sage Leaf", "Saffron Ochre", "Ivory Pearl"];
const PEAK_WINDOWS = ["09:30 – 11:15", "11:00 – 13:00", "14:15 – 16:00", "17:30 – 19:15", "19:00 – 20:45"];

const state = {
  selectedSign: localStorage.getItem("stargram_sign") || "leo",
  proPreview: false
};

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function getSignByDate(month, day) {
  for (const sign of ZODIAC) {
    const [sm, sd] = sign.start;
    const [em, ed] = sign.end;
    if (sm <= em) {
      if ((month === sm && day >= sd) || (month === em && day <= ed)) {
        return sign;
      }
    } else {
      if ((month === sm && day >= sd) || (month === em && day <= ed)) {
        return sign;
      }
    }
  }
  return ZODIAC[0];
}

function getMoonPhase(date) {
  const knownNewMoon = new Date(Date.UTC(2000, 0, 6, 18, 14, 0));
  const synodicMonth = 29.53058867;
  const diffDays = (date.getTime() - knownNewMoon.getTime()) / 86400000;
  const age = ((diffDays % synodicMonth) + synodicMonth) % synodicMonth;
  if (age < 1.85) return "New Moon";
  if (age < 5.54) return "Waxing Crescent";
  if (age < 9.23) return "First Quarter";
  if (age < 12.92) return "Waxing Gibbous";
  if (age < 16.61) return "Full Moon";
  if (age < 20.30) return "Waning Gibbous";
  if (age < 23.99) return "Last Quarter";
  if (age < 27.68) return "Waning Crescent";
  return "New Moon";
}

function initBanner() {
  const now = new Date();
  const formatted = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric"
  });
  const sunSign = getSignByDate(now.getMonth() + 1, now.getDate());
  const phase = getMoonPhase(now);

  document.getElementById("todayDateLabel").textContent = `CELESTIAL ALMANAC · ${formatted.toUpperCase()}`;
  document.getElementById("moonPhaseValue").textContent = phase;
  document.getElementById("sunTransitValue").textContent = `${sunSign.glyph} ${sunSign.name}`;
  document.getElementById("moonSummary").textContent =
    `The Sun travels through ${sunSign.name} while the ${phase} sets a reflective, grounded tone for decisions and creative work.`;
}

function initNavigation() {
  const buttons = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".view-section");

  function switchView(viewId) {
    buttons.forEach((b) => b.classList.toggle("active", b.dataset.view === viewId));
    sections.forEach((s) => s.classList.toggle("active", s.id === `view-${viewId}`));
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.getElementById("makeSignPosterBtn").addEventListener("click", () => {
    document.getElementById("posterSignSelect").value = state.selectedSign;
    renderPoster();
    switchView("poster");
  });
}

function getDailyReading(signId) {
  const todayKey = new Date().toISOString().slice(0, 10);
  const seed = hashString(`${todayKey}-${signId}`);
  const score = 74 + (seed % 23);
  return {
    overview: OVERVIEWS[seed % OVERVIEWS.length],
    love: LOVE_LINES[(seed >> 2) % LOVE_LINES.length],
    career: CAREER_LINES[(seed >> 4) % CAREER_LINES.length],
    wealth: WEALTH_LINES[(seed >> 6) % WEALTH_LINES.length],
    wellness: WELLNESS_LINES[(seed >> 8) % WELLNESS_LINES.length],
    luckyNumber: (seed % 9) + 1,
    luckyColor: COLORS[(seed >> 3) % COLORS.length],
    peakHour: PEAK_WINDOWS[(seed >> 5) % PEAK_WINDOWS.length],
    score: `${score}%`,
    mantra: MANTRAS[(seed >> 7) % MANTRAS.length]
  };
}

function renderZodiacStrip() {
  const strip = document.getElementById("zodiacStrip");
  strip.innerHTML = "";
  ZODIAC.forEach((sign) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `zodiac-pill${sign.id === state.selectedSign ? " active" : ""}`;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(sign.id === state.selectedSign));
    btn.innerHTML = `<span class="glyph">${sign.glyph}</span><span class="name">${sign.name}</span>`;
    btn.addEventListener("click", () => {
      state.selectedSign = sign.id;
      localStorage.setItem("stargram_sign", sign.id);
      renderZodiacStrip();
      renderDailyReading();
    });
    strip.appendChild(btn);
  });
}

function renderDailyReading() {
  const sign = ZODIAC.find((s) => s.id === state.selectedSign) || ZODIAC[0];
  const reading = getDailyReading(sign.id);

  document.getElementById("selectedGlyph").textContent = sign.glyph;
  document.getElementById("selectedSignName").textContent = sign.name;
  document.getElementById("selectedSignMeta").textContent =
    `${sign.dates} · ${sign.element} · Ruled by ${sign.ruler}`;
  document.getElementById("dailyOverview").textContent = reading.overview;
  document.getElementById("dailyLove").textContent = reading.love;
  document.getElementById("dailyCareer").textContent = reading.career;
  document.getElementById("dailyWealth").textContent = reading.wealth;
  document.getElementById("dailyWellness").textContent = reading.wellness;
  document.getElementById("luckyNumber").textContent = String(reading.luckyNumber);
  document.getElementById("luckyColor").textContent = reading.luckyColor;
  document.getElementById("peakHour").textContent = reading.peakHour;
  document.getElementById("overallScore").textContent = reading.score;
  document.getElementById("dailyMantra").textContent = `“${reading.mantra}”`;
}

/* Birth Chart Logic & SVG Wheel */
function calcLifePath(dateStr) {
  let sum = dateStr.replace(/\D/g, "").split("").reduce((acc, d) => acc + Number(d), 0);
  while (sum > 9 && sum !== 11 && sum !== 22) {
    sum = String(sum).split("").reduce((acc, d) => acc + Number(d), 0);
  }
  return sum;
}

function drawNatalWheel(sunIdx, moonIdx, risingIdx) {
  const svg = document.getElementById("natalWheelSvg");
  const cx = 180;
  const cy = 180;
  const rOuter = 164;
  const rMid = 128;
  const rInner = 64;
  const parts = [];

  parts.push(`<circle cx="${cx}" cy="${cy}" r="${rOuter}" fill="#FFF9DB" stroke="#1E2329" stroke-width="1.5" />`);
  parts.push(`<circle cx="${cx}" cy="${cy}" r="${rMid}" fill="#FFFFFF" stroke="#E6E8EC" stroke-width="1" />`);
  parts.push(`<circle cx="${cx}" cy="${cy}" r="${rInner}" fill="#FFF4BF" stroke="#F0D058" stroke-width="1" />`);

  for (let i = 0; i < 12; i++) {
    const angleDeg = i * 30 - 90;
    const rad = (angleDeg * Math.PI) / 180;
    const x1 = cx + rInner * Math.cos(rad);
    const y1 = cy + rInner * Math.sin(rad);
    const x2 = cx + rOuter * Math.cos(rad);
    const y2 = cy + rOuter * Math.sin(rad);
    parts.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#D0D5DD" stroke-width="1" />`);

    const midRad = ((angleDeg + 15) * Math.PI) / 180;
    const gx = cx + 146 * Math.cos(midRad);
    const gy = cy + 146 * Math.sin(midRad);
    parts.push(
      `<text x="${gx.toFixed(1)}" y="${(gy + 5).toFixed(1)}" text-anchor="middle" font-size="14" fill="#1E2329">${ZODIAC[i].glyph}</text>`
    );
  }

  const markers = [
    { idx: sunIdx, label: "☉", color: "#F4C414", textColor: "#1E2329", radius: 102 },
    { idx: moonIdx, label: "☽", color: "#1E2329", textColor: "#FFFFFF", radius: 84 },
    { idx: risingIdx, label: "AC", color: "#9A7400", textColor: "#FFFFFF", radius: 112 }
  ];

  markers.forEach((m) => {
    const rad = ((m.idx * 30 - 75) * Math.PI) / 180;
    const px = cx + m.radius * Math.cos(rad);
    const py = cy + m.radius * Math.sin(rad);
    parts.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="12" fill="${m.color}" />`);
    parts.push(
      `<text x="${px.toFixed(1)}" y="${(py + 4).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="${m.textColor}">${m.label}</text>`
    );
  });

  parts.push(`<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#1E2329">KUNDLI</text>`);
  parts.push(`<text x="${cx}" y="${cy + 13}" text-anchor="middle" font-size="9" font-weight="700" letter-spacing="1.5" fill="#5E6673">WHEEL</text>`);

  svg.innerHTML = parts.join("");
}

function calculateAndRenderChart(save = false) {
  const name = document.getElementById("birthName").value.trim() || "Explorer";
  const dateStr = document.getElementById("birthDate").value || "1998-08-14";
  const timeStr = document.getElementById("birthTime").value || "07:30";
  const city = document.getElementById("birthCity").value.trim() || "Mumbai";

  if (save) {
    localStorage.setItem("stargram_chart", JSON.stringify({ name, dateStr, timeStr, city }));
  }

  const [y, m, d] = dateStr.split("-").map(Number);
  const [hh, mm] = timeStr.split(":").map(Number);

  const sunSign = getSignByDate(m, d);
  const sunIdx = ZODIAC.findIndex((s) => s.id === sunSign.id);

  const birthDateObj = new Date(Date.UTC(y, m - 1, d, hh, mm));
  const refNewMoon = new Date(Date.UTC(2000, 0, 6, 18, 14, 0));
  const daysSince = (birthDateObj.getTime() - refNewMoon.getTime()) / 86400000;
  const moonStep = Math.floor((((daysSince % 27.32166) + 27.32166) % 27.32166) / 2.2768);
  const moonIdx = (sunIdx + moonStep) % 12;
  const moonSign = ZODIAC[moonIdx];

  const hourOffset = Math.floor(((hh + mm / 60 - 6 + 24) % 24) / 2);
  const risingIdx = (sunIdx + hourOffset) % 12;
  const risingSign = ZODIAC[risingIdx];

  const lifePath = calcLifePath(dateStr);

  const nakshatras = [
    ["Ashwini", "Ketu"], ["Bharani", "Venus"], ["Krittika", "Sun"], ["Rohini", "Moon"],
    ["Mrigashira", "Mars"], ["Ardra", "Rahu"], ["Punarvasu", "Jupiter"], ["Pushya", "Saturn"],
    ["Ashlesha", "Mercury"], ["Magha", "Ketu"], ["Purva Phalguni", "Venus"], ["Uttara Phalguni", "Sun"],
    ["Hasta", "Moon"], ["Chitra", "Mars"], ["Swati", "Rahu"], ["Vishakha", "Jupiter"],
    ["Anuradha", "Saturn"], ["Jyeshtha", "Mercury"], ["Mula", "Ketu"], ["Purva Ashadha", "Venus"],
    ["Uttara Ashadha", "Sun"], ["Shravana", "Moon"], ["Dhanishta", "Mars"], ["Shatabhisha", "Rahu"],
    ["Purva Bhadrapada", "Jupiter"], ["Uttara Bhadrapada", "Saturn"], ["Revati", "Mercury"]
  ];
  const nakIdx = Math.floor((((daysSince % 27.32166) + 27.32166) % 27.32166) / (27.32166 / 27));
  const [nakName, dashaLord] = nakshatras[nakIdx % 27];
  const pada = (Math.floor(daysSince * 4) % 4) + 1;

  document.getElementById("chartOwnerTitle").textContent = `${name}'s Free Kundli`;
  document.getElementById("lifePathBadge").textContent = `Life Path ${lifePath}`;
  document.getElementById("chartSunSign").textContent = `${sunSign.glyph} ${sunSign.name}`;
  document.getElementById("chartSunDesc").textContent = sunSign.trait;
  document.getElementById("chartMoonSign").textContent = `${moonSign.glyph} ${moonSign.name}`;
  document.getElementById("chartMoonDesc").textContent =
    `Emotional rhythm shaped by ${moonSign.element} energy and ${moonSign.ruler}.`;
  document.getElementById("chartRisingSign").textContent = `${risingSign.glyph} ${risingSign.name}`;
  document.getElementById("chartRisingDesc").textContent =
    `First impression in ${city}: ${risingSign.modality.toLowerCase()} ${risingSign.element.toLowerCase()} presence.`;
  document.getElementById("chartNakshatra").textContent = `${nakName} (Pada ${pada})`;
  document.getElementById("chartDashaDesc").textContent =
    `Nakshatra Lord: ${dashaLord} · Vimshottari cycle begins under ${dashaLord} influence.`;

  const counts = { Fire: 1, Earth: 1, Air: 1, Water: 1 };
  counts[sunSign.element] += 2;
  counts[moonSign.element] += 2;
  counts[risingSign.element] += 1;

  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const barWrap = document.getElementById("elementBalanceWrap");
  barWrap.innerHTML = Object.entries(counts)
    .map(([el, val]) => `<div class="element-chip"><span>${el}</span><strong>${Math.round((val / total) * 100)}%</strong></div>`)
    .join("");

  drawNatalWheel(sunIdx, moonIdx, risingIdx);
}

function initBirthChart() {
  const saved = localStorage.getItem("stargram_chart");
  if (saved) {
    try {
      const data = JSON.parse(saved);
      if (data.name) document.getElementById("birthName").value = data.name;
      if (data.dateStr) document.getElementById("birthDate").value = data.dateStr;
      if (data.timeStr) document.getElementById("birthTime").value = data.timeStr;
      if (data.city) document.getElementById("birthCity").value = data.city;
    } catch (_) {
      // ignore invalid saved data
    }
  }

  document.getElementById("birthChartForm").addEventListener("submit", (e) => {
    e.preventDefault();
    calculateAndRenderChart(true);
  });

  calculateAndRenderChart(false);
}

/* Compatibility (36-Guna Ashtakoota Milan) */
function populateSignSelect(selectEl, defaultId) {
  selectEl.innerHTML = "";
  ZODIAC.forEach((s) => {
    const opt = document.createElement("option");
    opt.value = s.id;
    opt.textContent = `${s.glyph} ${s.name}`;
    selectEl.appendChild(opt);
  });
  selectEl.value = defaultId;
}

function renderCompatibility() {
  const aId = document.getElementById("matchSignA").value;
  const bId = document.getElementById("matchSignB").value;
  const a = ZODIAC.find((s) => s.id === aId) || ZODIAC[0];
  const b = ZODIAC.find((s) => s.id === bId) || ZODIAC[4];

  const complementary = {
    Fire: ["Fire", "Air"],
    Air: ["Air", "Fire"],
    Earth: ["Earth", "Water"],
    Water: ["Water", "Earth"]
  };

  const sameEl = a.element === b.element;
  const compEl = complementary[a.element].includes(b.element);
  const seed = hashString(`${a.id}-${b.id}`);

  const kootas = [
    { name: "Varna", max: 1, val: sameEl || compEl ? 1 : seed % 2 },
    { name: "Vashya", max: 2, val: sameEl ? 2 : compEl ? 1.5 : 1 },
    { name: "Tara", max: 3, val: 1.5 + (seed % 4) * 0.5 },
    { name: "Yoni", max: 4, val: 2 + ((seed >> 2) % 3) },
    { name: "Graha Maitri", max: 5, val: sameEl ? 5 : compEl ? 4 : 2.5 },
    { name: "Gana", max: 6, val: sameEl ? 6 : compEl ? 5 : 3 },
    { name: "Bhakoot", max: 7, val: compEl ? 7 : 3.5 },
    { name: "Nadi", max: 8, val: a.id === b.id ? 4 : 8 }
  ];

  const totalGuna = kootas.reduce((acc, k) => acc + k.val, 0);
  let verdict = "Moderate Match (Needs Care)";
  if (totalGuna >= 28) verdict = "Highly Auspicious Milan";
  else if (totalGuna >= 22) verdict = "Strong & Harmonious";
  else if (totalGuna >= 18) verdict = "Workable Alignment";

  document.getElementById("matchScoreValue").textContent = `${totalGuna} / 36`;
  document.getElementById("matchVerdict").textContent = verdict;
  document.getElementById("matchSummary").textContent =
    `${a.name} (${a.element}) and ${b.name} (${b.element}) score ${totalGuna} out of 36 Gunas—a ${verdict.toLowerCase()} ruled by ${a.ruler} and ${b.ruler}.`;
  document.getElementById("gunaGrid").innerHTML = kootas
    .map((k) => `<div class="guna-chip"><span>${k.name}</span><strong>${k.val} / ${k.max}</strong></div>`)
    .join("");
  document.getElementById("matchStrengths").textContent =
    `${a.name}'s ${a.modality.toLowerCase()} drive pairs naturally with ${b.name}'s ${b.element.toLowerCase()} perspective when you share clear goals.`;
  document.getElementById("matchChallenges").textContent =
    `Watch for pacing differences between ${a.ruler} and ${b.ruler}; slow down during big decisions so both voices feel heard.`;
}

function initCompatibility() {
  const selA = document.getElementById("matchSignA");
  const selB = document.getElementById("matchSignB");
  populateSignSelect(selA, "leo");
  populateSignSelect(selB, "libra");
  selA.addEventListener("change", renderCompatibility);
  selB.addEventListener("change", renderCompatibility);
  renderCompatibility();
}

/* Poster Studio */
const POSTER_THEMES = {
  parchment: {
    bg: "#FAF6EE",
    panel: "#F2EADC",
    ink: "#141A26",
    muted: "#555E6E",
    accent: "#B58328",
    border: "rgba(20, 26, 38, 0.18)"
  },
  observatory: {
    bg: "#101726",
    panel: "#182236",
    ink: "#FAF6EE",
    muted: "#B4BECE",
    accent: "#E0B354",
    border: "rgba(250, 246, 238, 0.2)"
  },
  solar: {
    bg: "#F6EBCD",
    panel: "#EBD8AA",
    ink: "#1A1510",
    muted: "#5E503F",
    accent: "#9E4735",
    border: "rgba(26, 21, 16, 0.2)"
  }
};

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let currY = y;
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + " ";
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currY);
      line = words[i] + " ";
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currY);
}

function renderPoster() {
  const canvas = document.getElementById("posterCanvas");
  const ctx = canvas.getContext("2d");
  const signId = document.getElementById("posterSignSelect").value || "leo";
  const themeKey = document.getElementById("posterThemeSelect").value || "parchment";
  const customNote = document.getElementById("posterCustomNote").value.trim();

  const sign = ZODIAC.find((s) => s.id === signId) || ZODIAC[4];
  const reading = getDailyReading(sign.id);
  const theme = POSTER_THEMES[themeKey] || POSTER_THEMES.parchment;
  const quote = customNote || reading.mantra;

  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, w - 56, h - 56);

  ctx.fillStyle = theme.accent;
  ctx.font = "700 16px 'Plus Jakarta Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("STARGRAM CELESTIAL ALMANAC", w / 2, 86);

  ctx.beginPath();
  ctx.arc(w / 2, 270, 122, 0, Math.PI * 2);
  ctx.fillStyle = theme.panel;
  ctx.fill();
  ctx.strokeStyle = theme.accent;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = theme.accent;
  ctx.font = "112px Georgia, serif";
  ctx.fillText(sign.glyph, w / 2, 308);

  ctx.fillStyle = theme.ink;
  ctx.font = "600 62px 'Cormorant Garamond', Georgia, serif";
  ctx.fillText(sign.name.toUpperCase(), w / 2, 466);

  ctx.fillStyle = theme.muted;
  ctx.font = "600 18px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(`${sign.dates}  ·  ${sign.element.toUpperCase()}  ·  ${sign.ruler.toUpperCase()}`, w / 2, 504);

  ctx.strokeStyle = theme.border;
  ctx.beginPath();
  ctx.moveTo(140, 546);
  ctx.lineTo(w - 140, 546);
  ctx.stroke();

  ctx.fillStyle = theme.ink;
  ctx.font = "italic 500 34px 'Cormorant Garamond', Georgia, serif";
  wrapCanvasText(ctx, `“${quote}”`, w / 2, 622, 540, 46);

  ctx.fillStyle = theme.muted;
  ctx.font = "600 15px 'Plus Jakarta Sans', sans-serif";
  const footerText = `LUCKY ${reading.luckyNumber}  ·  ${reading.luckyColor.toUpperCase()}  ·  STARGRAM FREE`;
  ctx.fillText(footerText, w / 2, h - 68);
}

function initPosterStudio() {
  const selectEl = document.getElementById("posterSignSelect");
  populateSignSelect(selectEl, state.selectedSign);

  selectEl.addEventListener("change", renderPoster);
  document.getElementById("posterThemeSelect").addEventListener("change", renderPoster);
  document.getElementById("posterCustomNote").addEventListener("input", renderPoster);

  document.getElementById("downloadPosterBtn").addEventListener("click", () => {
    const canvas = document.getElementById("posterCanvas");
    const link = document.createElement("a");
    link.download = `stargram-${selectEl.value}-poster.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    document.getElementById("posterStatusNote").textContent = "Free HD Poster PNG downloaded.";
  });

  document.getElementById("copyCaptionBtn").addEventListener("click", async () => {
    const sign = ZODIAC.find((s) => s.id === selectEl.value) || ZODIAC[0];
    const reading = getDailyReading(sign.id);
    const text = `${sign.glyph} ${sign.name} Daily Mantra: "${reading.mantra}" — via Stargram Astrology`;
    try {
      await navigator.clipboard.writeText(text);
      document.getElementById("posterStatusNote").textContent = "Share caption copied to clipboard.";
    } catch (_) {
      document.getElementById("posterStatusNote").textContent = text;
    }
  });

  renderPoster();
}

/* Today's Panchang */
function initPanchang() {
  const now = new Date();
  const knownNewMoon = new Date(Date.UTC(2000, 0, 6, 18, 14, 0));
  const synodic = 29.53058867;
  const diffDays = (now.getTime() - knownNewMoon.getTime()) / 86400000;
  const age = ((diffDays % synodic) + synodic) % synodic;
  const tithiNum = Math.floor(age / (synodic / 30)) + 1;
  const paksha = tithiNum <= 15 ? "Shukla Paksha (Waxing)" : "Krishna Paksha (Waning)";
  const tithiNames = [
    "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
    "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
    "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima / Amavasya"
  ];
  const tithiName = tithiNames[(tithiNum - 1) % 15];

  const varas = [
    { day: "Ravivara (Sunday)", ruler: "Sun · Vitality & Leadership", rahu: "04:30 PM – 06:00 PM", color: "Gold / Saffron", tip: "Offer gratitude at sunrise; good for planning." },
    { day: "Somavara (Monday)", ruler: "Moon · Mind & Peace", rahu: "07:30 AM – 09:00 AM", color: "Ivory / Silver", tip: "Stay hydrated; focus on family & creative flow." },
    { day: "Mangalvara (Tuesday)", ruler: "Mars · Courage & Action", rahu: "03:00 PM – 04:30 PM", color: "Warm Coral / Red", tip: "Clear pending tasks and physical exercise." },
    { day: "Budhavara (Wednesday)", ruler: "Mercury · Trade & Intellect", rahu: "12:00 PM – 01:30 PM", color: "Emerald / Sage", tip: "Ideal for writing, accounting, and negotiations." },
    { day: "Guruvara (Thursday)", ruler: "Jupiter · Wisdom & Growth", rahu: "01:30 PM – 03:00 PM", color: "Bright Yellow", tip: "Best day for learning, mentoring, and investments." },
    { day: "Shukravara (Friday)", ruler: "Venus · Harmony & Art", rahu: "10:30 AM – 12:00 PM", color: "Cream / White", tip: "Nurture relationships, design, and rest." },
    { day: "Shanivara (Saturday)", ruler: "Saturn · Discipline & Service", rahu: "09:00 AM – 10:30 AM", color: "Deep Navy / Slate", tip: "Serve others, organize, and honor commitments." }
  ];
  const v = varas[now.getDay()];

  const nakshatras = [
    "Ashwini (Ketu)", "Bharani (Venus)", "Krittika (Sun)", "Rohini (Moon)",
    "Mrigashira (Mars)", "Ardra (Rahu)", "Punarvasu (Jupiter)", "Pushya (Saturn)",
    "Ashlesha (Mercury)", "Magha (Ketu)", "Purva Phalguni (Venus)", "Uttara Phalguni (Sun)",
    "Hasta (Moon)", "Chitra (Mars)", "Swati (Rahu)", "Vishakha (Jupiter)",
    "Anuradha (Saturn)", "Jyeshtha (Mercury)", "Mula (Ketu)", "Purva Ashadha (Venus)",
    "Uttara Ashadha (Sun)", "Shravana (Moon)", "Dhanishta (Mars)", "Shatabhisha (Rahu)",
    "Purva Bhadrapada (Jupiter)", "Uttara Bhadrapada (Saturn)", "Revati (Mercury)"
  ];
  const nakIdx = Math.floor((((diffDays % 27.32166) + 27.32166) % 27.32166) / (27.32166 / 27));

  document.getElementById("panchangTithi").textContent = `${tithiName} (Day ${((tithiNum - 1) % 15) + 1})`;
  document.getElementById("panchangPaksha").textContent = paksha;
  document.getElementById("panchangVara").textContent = v.day;
  document.getElementById("panchangVaraTip").textContent = v.ruler;
  document.getElementById("panchangNakshatra").textContent = nakshatras[nakIdx % 27].split(" (")[0];
  document.getElementById("panchangNakshatraLord").textContent = `Ruled by ${nakshatras[nakIdx % 27].split(" (")[1].replace(")", "")}`;
  document.getElementById("panchangRahu").textContent = v.rahu;
  document.getElementById("panchangColor").textContent = v.color;
  document.getElementById("panchangRemedy").textContent = v.tip;
}

/* Free Tarot */
const TAROT_DECK = [
  { num: "ARCANA I", name: "The Magician", answer: "YES · TAKE ACTION", keys: "Skill · Initiative · Focus", meaning: "You already hold the tools needed. Move from planning into a concrete first step today." },
  { num: "ARCANA III", name: "The Empress", answer: "YES · ABUNDANCE", keys: "Growth · Nurturing · Creativity", meaning: "Projects and relationships flourish with patience, warmth, and steady care." },
  { num: "ARCANA VI", name: "The Lovers", answer: "YES · ALIGNMENT", keys: "Choice · Harmony · Values", meaning: "Choose what aligns with your deeper values rather than short-term convenience." },
  { num: "ARCANA VII", name: "The Chariot", answer: "YES · MOMENTUM", keys: "Drive · Direction · Victory", meaning: "Keep both hands on the reins—disciplined focus carries you past obstacles." },
  { num: "ARCANA IX", name: "The Hermit", answer: "PAUSE · REFLECT", keys: "Wisdom · Solitude · Clarity", meaning: "Step back from outside noise. The right answer emerges in quiet reflection." },
  { num: "ARCANA X", name: "Wheel of Fortune", answer: "SHIFTING · STAY READY", keys: "Cycles · Timing · Opportunity", meaning: "A turning point is underway. Stay adaptable and welcome unexpected openings." },
  { num: "ARCANA XVII", name: "The Star", answer: "YES · HOPE & HEALING", keys: "Renewal · Inspiration · Trust", meaning: "A calm, encouraging sign that your long-term path is clearing." },
  { num: "ARCANA XIX", name: "The Sun", answer: "YES · CLEAR SUCCESS", keys: "Vitality · Clarity · Warmth", meaning: "A period of clear visibility and honest momentum. Step forward openly." }
];

function initTarot() {
  const btn = document.getElementById("drawTarotBtn");
  const draw = () => {
    const q = document.getElementById("tarotQuestion").value.trim();
    const idx = Math.floor(Math.random() * TAROT_DECK.length);
    const card = TAROT_DECK[idx];
    document.getElementById("tarotAnswerTag").textContent = card.answer;
    document.getElementById("tarotNumeral").textContent = card.num;
    document.getElementById("tarotCardName").textContent = card.name;
    document.getElementById("tarotKeywords").textContent = card.keys;
    document.getElementById("tarotMeaning").textContent = q
      ? `For “${q}”: ${card.meaning}`
      : card.meaning;
  };
  btn.addEventListener("click", draw);
}

/* Classical Sage Bot (Grounded in 30 Historical Books) */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function queryBooksCorpus(question) {
  const books = typeof HISTORICAL_BOOKS !== "undefined" ? HISTORICAL_BOOKS : [];
  const q = question.toLowerCase().trim();
  const rawTokens = q.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((t) => t.length > 2);

  const synonyms = {
    job: ["career", "profession", "10th"],
    work: ["career", "profession", "10th"],
    money: ["wealth", "fortune", "2nd", "11th"],
    finance: ["wealth", "fortune"],
    relationship: ["love", "marriage", "7th", "compatibility"],
    partner: ["love", "marriage", "7th"],
    timing: ["dasha", "profections", "gochara", "transits", "electional"],
    remedy: ["remedies", "ficino", "agrippa", "prasna"],
    chart: ["natal", "houses", "ascendant", "lagna"],
    kundli: ["natal", "houses", "dasha", "vargas"],
    history: ["babylon", "mul.apin", "enuma", "hellenistic"],
    question: ["horary", "prasna", "interrogations"]
  };

  const expanded = new Set(rawTokens);
  rawTokens.forEach((tok) => {
    if (synonyms[tok]) {
      synonyms[tok].forEach((s) => expanded.add(s));
    }
  });

  const scored = books.map((book) => {
    let score = 0;
    const hayTitle = `${book.title} ${book.author} ${book.tradition}`.toLowerCase();
    const hayIdea = book.coreIdea.toLowerCase();
    const hayRules = book.rules.join(" ").toLowerCase();

    expanded.forEach((tok) => {
      if (hayTitle.includes(tok)) score += 6;
      if (book.tags.some((tag) => tag.includes(tok) || tok.includes(tag))) score += 5;
      if (hayIdea.includes(tok)) score += 3;
      if (hayRules.includes(tok)) score += 2;
    });

    const matchedRules = book.rules.filter((rule) => {
      const rLower = rule.toLowerCase();
      return Array.from(expanded).some((tok) => rLower.includes(tok));
    });

    return { book, score, matchedRules };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((item) => item.score > 0).slice(0, 3);
  if (top.length > 0) return top;

  return scored.slice(0, 3).map((item) => ({
    book: item.book,
    score: 1,
    matchedRules: item.book.rules.slice(0, 1)
  }));
}

function buildSageReply(question) {
  const matches = queryBooksCorpus(question);
  const sunText = document.getElementById("chartSunSign")?.textContent || "";
  const moonText = document.getElementById("chartMoonSign")?.textContent || "";
  const risingText = document.getElementById("chartRisingSign")?.textContent || "";

  const lead = matches[0];
  const secondary = matches[1];

  const paragraphs = [];
  paragraphs.push(
    `Based strictly on the 30 historical texts in Stargram's library, ${lead.book.title} (${lead.book.author}, ${lead.book.era}) addresses this directly: ${lead.book.coreIdea}`
  );

  const highlightRule = lead.matchedRules[0] || lead.book.rules[0];
  if (highlightRule) {
    paragraphs.push(`Classical Principle: “${highlightRule}”`);
  }

  if (secondary) {
    const secRule = secondary.matchedRules[0] || secondary.book.rules[0];
    paragraphs.push(
      `Cross-tradition view from ${secondary.book.tradition} (${secondary.book.title}): ${secRule}`
    );
  }

  if (sunText && sunText !== "—" && moonText && moonText !== "—") {
    paragraphs.push(
      `Applied to your current Free Kundli (${sunText} Sun · ${moonText} Moon · ${risingText} Rising): weigh both your ${sunText} core drive and ${moonText} lunar rhythm when applying this rule.`
    );
  }

  return { paragraphs, matches };
}

function appendBotMessage(role, paragraphs, matches = []) {
  const box = document.getElementById("botMessages");
  const msg = document.createElement("div");
  msg.className = `bot-msg ${role}`;

  if (role === "user") {
    msg.textContent = paragraphs[0];
  } else {
    const bodyHtml = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    const citesHtml = matches.length
      ? `<div class="bot-citations"><strong>Sources Cited (30-Book Corpus)</strong><ul>${matches
          .map(
            (m) =>
              `<li><b>${escapeHtml(m.book.title)}</b> — ${escapeHtml(m.book.author)} (${escapeHtml(m.book.era)}, ${escapeHtml(m.book.tradition)})</li>`
          )
          .join("")}</ul></div>`
      : "";
    msg.innerHTML = bodyHtml + citesHtml;
  }

  box.appendChild(msg);
  box.scrollTop = box.scrollHeight;
}

function renderBookLibrary(tradition = "all") {
  const books = typeof HISTORICAL_BOOKS !== "undefined" ? HISTORICAL_BOOKS : [];
  const listEl = document.getElementById("libraryList");
  const filtered = tradition === "all" ? books : books.filter((b) => b.tradition === tradition);

  listEl.innerHTML = filtered
    .map(
      (b) => `
      <article class="book-item">
        <div class="book-item-title">${escapeHtml(b.title)}</div>
        <div class="book-item-meta">${escapeHtml(b.author)} · ${escapeHtml(b.era)} · ${escapeHtml(b.tradition)}</div>
        <p class="book-item-idea">${escapeHtml(b.coreIdea)}</p>
      </article>`
    )
    .join("");
}

function initSageBot() {
  const books = typeof HISTORICAL_BOOKS !== "undefined" ? HISTORICAL_BOOKS : [];
  const badge = document.getElementById("botCorpusBadge");
  if (badge) badge.textContent = `${books.length} Books Loaded`;

  renderBookLibrary("all");
  document.getElementById("libraryTraditionFilter").addEventListener("change", (e) => {
    renderBookLibrary(e.target.value);
  });

  appendBotMessage("sage", [
    `Namaste! I am the Stargram Sage Bot, grounded exclusively in ${books.length} historical astrology books (Vedic Jyotisha, Babylonian & Hellenistic, Persian-Arabic, and Medieval/Renaissance).`,
    "Ask any question about houses, Dashas, love, career, Saturn, horary, or electional timing—and I will cite the exact classical texts."
  ]);

  const ask = (q) => {
    const clean = q.trim();
    if (!clean) return;
    appendBotMessage("user", [clean]);
    const { paragraphs, matches } = buildSageReply(clean);
    appendBotMessage("sage", paragraphs, matches);
  };

  document.getElementById("botForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("botInput");
    ask(input.value);
    input.value = "";
  });

  document.querySelectorAll(".prompt-chip").forEach((chip) => {
    chip.addEventListener("click", () => ask(chip.dataset.q || chip.textContent));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initBanner();
  initNavigation();
  renderZodiacStrip();
  renderDailyReading();
  initBirthChart();
  initPanchang();
  initCompatibility();
  initTarot();
  initPosterStudio();
  initSageBot();
});
