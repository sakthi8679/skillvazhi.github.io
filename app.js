const I18N = {
  en: {
    brandSubtitle: "Your free roadmap from zero to job-ready",
    langToggle: "தமிழ்",
    themeLight: "Light",
    themeDark: "Dark",
    heroTitle: "Learn core skills for free, one focused step at a time.",
    heroDesc:
      "Curated YouTube playlists, CS fundamentals, non-tech career paths, and verified free certificates — built for students and freshers in English and Tamil.",
    quoteLabel: "Daily Motivation",
    nextQuote: "Next prompt",
    timerHeading: "Focus Timer",
    modeFocus: "Focus (25m)",
    modeBreak: "Break (5m)",
    start: "Start",
    pause: "Pause",
    reset: "Reset",
    remindersOff: "Enable Reminders",
    remindersOn: "Reminders On",
    statusFocusIdle: "Stay focused for 25 minutes, then take a short break.",
    statusBreakIdle: "Stretch, hydrate, and rest your eyes for 5 minutes.",
    statusRunning: "Session running — keep going!",
    statusPaused: "Paused. Click Start whenever you're ready.",
    statusFocusDone: "Focus session complete! Time for a 5-minute break.",
    statusBreakDone: "Break finished! Ready for your next focus session.",
    dirHeading: "Learning Directory",
    searchPlaceholder: "Search Python, SQL, DBMS, certificates...",
    results: (n) => `${n} resource${n === 1 ? "" : "s"}`,
    categories: {
      all: "All",
      languages: "Languages",
      cs: "CS Fundamentals",
      nontech: "Non-Tech Roles",
      certificates: "Free Certificates",
      saved: "Saved"
    },
    plangs: {
      all: "All Langs",
      ta: "தமிழ்",
      en: "English",
      both: "Both"
    },
    openResource: "Open Resource ↗",
    save: "Save",
    saved: "Saved",
    emptyState: "No matching resources found. Try another keyword or filter.",
    loadError:
      "Could not load data.json. Open this page via GitHub Pages or VS Code Live Server (double-clicking index.html directly blocks fetch).",
    footer: "SkillVazhi · Free open learning roadmap in English & Tamil."
  },
  ta: {
    brandSubtitle: "இலவசமாகக் கற்றுக்கொள்ள, உங்கள் திறன் வழி",
    langToggle: "EN",
    themeLight: "வெளிச்சம்",
    themeDark: "இருள்",
    heroTitle: "முக்கிய திறன்களை இலவசமாக, ஒருமுகத்துடன் படிப்படியாகக் கற்கலாம்.",
    heroDesc:
      "மாணவர்களுக்கும் புதிய பட்டதாரிகளுக்கும் தேவையான YouTube பிளேலிஸ்ட்கள், CS அடிப்படைகள், தொழில்நுட்பமல்லாத பாதைகள் மற்றும் இலவச சான்றிதழ்கள்.",
    quoteLabel: "இன்றைய ஊக்கம்",
    nextQuote: "அடுத்த வாக்கியம்",
    timerHeading: "கவன நேரம் (Focus Timer)",
    modeFocus: "கவனம் (25 நிமி)",
    modeBreak: "இடைவேளை (5 நிமி)",
    start: "தொடங்கு",
    pause: "இடைநிறுத்து",
    reset: "மீட்டமை",
    remindersOff: "நினைவூட்டல் இயக்கு",
    remindersOn: "நினைவூட்டல் இயக்கத்தில்",
    statusFocusIdle: "25 நிமிடங்கள் கவனம் செலுத்திப் படியுங்கள், பின்னர் சிறிய இடைவேளை எடுங்கள்.",
    statusBreakIdle: "5 நிமிடங்கள் தண்ணீர் அருந்தி கண்களுக்கு ஓய்வு கொடுங்கள்.",
    statusRunning: "பயிற்சி நேரம் ஓடிக்கொண்டிருக்கிறது — தொடர்ந்து செல்லுங்கள்!",
    statusPaused: "இடைநிறுத்தப்பட்டது. தயாரானதும் தொடங்கு என்பதை அழுத்தவும்.",
    statusFocusDone: "கவன நேரம் முடிந்தது! 5 நிமிட இடைவேளை எடுத்துக்கொள்ளுங்கள்.",
    statusBreakDone: "இடைவேளை முடிந்தது! அடுத்த கவன நேரத்திற்குத் தயாரா?",
    dirHeading: "கற்றல் பட்டியல்",
    searchPlaceholder: "Python, SQL, DBMS, சான்றிதழ்கள் தேடு...",
    results: (n) => `${n} வளங்கள்`,
    categories: {
      all: "அனைத்தும்",
      languages: "நிரலாக்க மொழிகள்",
      cs: "CS அடிப்படைகள்",
      nontech: "தொழில்நுட்பமல்லாதவை",
      certificates: "இலவச சான்றிதழ்கள்",
      saved: "சேமித்தவை"
    },
    plangs: {
      all: "அனைத்து மொழிகள்",
      ta: "தமிழ்",
      en: "English",
      both: "இரண்டும்"
    },
    openResource: "வளத்தைத் திற ↗",
    save: "சேமி",
    saved: "சேமிக்கப்பட்டது",
    emptyState: "பொருந்தும் வளங்கள் இல்லை. வேறு சொல் அல்லது வடிகட்டியை முயலவும்.",
    loadError:
      "data.json ஏற்ற முடியவில்லை. இந்தப் பக்கத்தை GitHub Pages அல்லது VS Code Live Server மூலம் திறக்கவும்.",
    footer: "SkillVazhi · தமிழ் மற்றும் ஆங்கிலத்தில் இலவசக் கற்றல் வழி."
  }
};

const MODES = {
  focus: 25 * 60,
  break: 5 * 60
};

let state = {
  lang: localStorage.getItem("sv_lang") || "en",
  theme: localStorage.getItem("sv_theme") || "light",
  savedIds: JSON.parse(localStorage.getItem("sv_saved") || "[]"),
  remindersEnabled: localStorage.getItem("sv_reminders") === "true",
  category: "all",
  plang: "all",
  search: "",
  quotes: [],
  resources: [],
  quoteIndex: 0,
  timerMode: "focus",
  secondsLeft: MODES.focus,
  timerId: null,
  timerEnd: null
};

const el = {
  brandSubtitle: document.getElementById("brand-subtitle"),
  themeToggle: document.getElementById("theme-toggle"),
  langToggle: document.getElementById("lang-toggle"),
  heroTitle: document.getElementById("hero-title"),
  heroDesc: document.getElementById("hero-desc"),
  quoteLabel: document.getElementById("quote-label"),
  quoteText: document.getElementById("quote-text"),
  nextQuoteBtn: document.getElementById("next-quote-btn"),
  timerHeading: document.getElementById("timer-heading"),
  timerStatus: document.getElementById("timer-status"),
  modeFocus: document.getElementById("mode-focus"),
  modeBreak: document.getElementById("mode-break"),
  timerDisplay: document.getElementById("timer-display"),
  timerProgress: document.getElementById("timer-progress"),
  timerStart: document.getElementById("timer-start"),
  timerReset: document.getElementById("timer-reset"),
  reminderToggle: document.getElementById("reminder-toggle"),
  dirHeading: document.getElementById("dir-heading"),
  resultCount: document.getElementById("result-count"),
  searchInput: document.getElementById("search-input"),
  categoryTabs: document.getElementById("category-tabs"),
  playlistLangFilters: document.getElementById("playlist-lang-filters"),
  resourceGrid: document.getElementById("resource-grid"),
  emptyState: document.getElementById("empty-state"),
  errorBanner: document.getElementById("error-banner"),
  footerText: document.getElementById("footer-text")
};

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (char) => {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    return map[char];
  });
}

function t() {
  return I18N[state.lang] || I18N.en;
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  el.themeToggle.textContent = state.theme === "dark" ? t().themeLight : t().themeDark;
}

function applyLanguage() {
  const dict = t();
  document.documentElement.lang = state.lang;
  el.brandSubtitle.textContent = dict.brandSubtitle;
  el.langToggle.textContent = dict.langToggle;
  el.themeToggle.textContent = state.theme === "dark" ? dict.themeLight : dict.themeDark;
  el.heroTitle.textContent = dict.heroTitle;
  el.heroDesc.textContent = dict.heroDesc;
  el.quoteLabel.textContent = dict.quoteLabel;
  el.nextQuoteBtn.textContent = dict.nextQuote;
  el.timerHeading.textContent = dict.timerHeading;
  el.modeFocus.textContent = dict.modeFocus;
  el.modeBreak.textContent = dict.modeBreak;
  el.timerStart.textContent = state.timerId ? dict.pause : dict.start;
  el.timerReset.textContent = dict.reset;
  el.reminderToggle.textContent = state.remindersEnabled ? dict.remindersOn : dict.remindersOff;
  el.dirHeading.textContent = dict.dirHeading;
  el.searchInput.placeholder = dict.searchPlaceholder;
  el.emptyState.textContent = dict.emptyState;
  el.footerText.textContent = dict.footer;

  if (!state.timerId && state.secondsLeft === MODES[state.timerMode]) {
    el.timerStatus.textContent =
      state.timerMode === "focus" ? dict.statusFocusIdle : dict.statusBreakIdle;
  }

  el.categoryTabs.querySelectorAll("button").forEach((btn) => {
    const key = btn.dataset.category;
    btn.textContent = dict.categories[key] || key;
  });

  el.playlistLangFilters.querySelectorAll("button").forEach((btn) => {
    const key = btn.dataset.plang;
    btn.textContent = dict.plangs[key] || key;
  });

  renderQuote();
  renderResources();
}

function renderQuote() {
  if (!state.quotes.length) return;
  const quote = state.quotes[state.quoteIndex % state.quotes.length];
  el.quoteText.textContent = quote[state.lang] || quote.en;
}

function renderResources() {
  const dict = t();
  const query = state.search.trim().toLowerCase();

  const filtered = state.resources.filter((item) => {
    const matchCategory =
      state.category === "all" ||
      (state.category === "saved"
        ? state.savedIds.includes(item.id)
        : item.category === state.category);

    const matchLang =
      state.plang === "all" ||
      item.playlistLang === state.plang ||
      (state.plang !== "both" && item.playlistLang === "both");

    const haystack = [
      item.title.en,
      item.title.ta,
      item.description.en,
      item.description.ta,
      item.tag
    ]
      .join(" ")
      .toLowerCase();

    const matchSearch = !query || haystack.includes(query);
    return matchCategory && matchLang && matchSearch;
  });

  el.resultCount.textContent = dict.results(filtered.length);
  el.emptyState.hidden = filtered.length > 0;

  el.resourceGrid.innerHTML = filtered
    .map((item) => {
      const isSaved = state.savedIds.includes(item.id);
      const title = escapeHtml(item.title[state.lang] || item.title.en);
      const desc = escapeHtml(item.description[state.lang] || item.description.en);
      const tag = escapeHtml(item.tag);
      const langBadge = escapeHtml(dict.plangs[item.playlistLang] || item.playlistLang);
      const url = escapeHtml(item.url);

      return `
        <article class="resource-card">
          <div class="card-badges">
            <span class="badge">${tag}</span>
            <span class="badge badge-lang">${langBadge}</span>
          </div>
          <h3>${title}</h3>
          <p>${desc}</p>
          <div class="card-footer">
            <a class="card-link" href="${url}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(dict.openResource)}
            </a>
            <button
              class="btn btn-outline save-btn ${isSaved ? "saved" : ""}"
              type="button"
              data-save-id="${escapeHtml(item.id)}"
            >
              ${escapeHtml(isSaved ? dict.saved : dict.save)}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

/* Focus Timer */
function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function updateTimerDisplay() {
  el.timerDisplay.textContent = formatTime(state.secondsLeft);
  const total = MODES[state.timerMode];
  const pct = ((total - state.secondsLeft) / total) * 100;
  el.timerProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
}

function playChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 528;
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.65);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.65);
  } catch {
    // Ignore audio block errors on restricted browsers
  }
}

function notifyUser(message) {
  if (!state.remindersEnabled) return;
  playChime();
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification("SkillVazhi", { body: message });
  }
}

function switchTimerMode(mode) {
  clearInterval(state.timerId);
  state.timerId = null;
  state.timerEnd = null;
  state.timerMode = mode;
  state.secondsLeft = MODES[mode];
  el.modeFocus.classList.toggle("active", mode === "focus");
  el.modeBreak.classList.toggle("active", mode === "break");
  el.timerStart.textContent = t().start;
  el.timerStatus.textContent = mode === "focus" ? t().statusFocusIdle : t().statusBreakIdle;
  updateTimerDisplay();
}

function toggleTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
    state.timerEnd = null;
    el.timerStart.textContent = t().start;
    el.timerStatus.textContent = t().statusPaused;
    return;
  }

  state.timerEnd = Date.now() + state.secondsLeft * 1000;
  el.timerStart.textContent = t().pause;
  el.timerStatus.textContent = t().statusRunning;

  state.timerId = setInterval(() => {
    state.secondsLeft = Math.max(0, Math.ceil((state.timerEnd - Date.now()) / 1000));
    updateTimerDisplay();

    if (state.secondsLeft === 0) {
      clearInterval(state.timerId);
      state.timerId = null;
      state.timerEnd = null;
      const doneMsg =
        state.timerMode === "focus" ? t().statusFocusDone : t().statusBreakDone;
      notifyUser(doneMsg);
      const nextMode = state.timerMode === "focus" ? "break" : "focus";
      switchTimerMode(nextMode);
      el.timerStatus.textContent = doneMsg;
    }
  }, 250);
}

/* Events */
el.themeToggle.addEventListener("click", () => {
  state.theme = state.theme === "light" ? "dark" : "light";
  localStorage.setItem("sv_theme", state.theme);
  applyTheme();
});

el.langToggle.addEventListener("click", () => {
  state.lang = state.lang === "en" ? "ta" : "en";
  localStorage.setItem("sv_lang", state.lang);
  applyLanguage();
});

el.nextQuoteBtn.addEventListener("click", () => {
  if (!state.quotes.length) return;
  state.quoteIndex = (state.quoteIndex + 1) % state.quotes.length;
  renderQuote();
});

el.modeFocus.addEventListener("click", () => switchTimerMode("focus"));
el.modeBreak.addEventListener("click", () => switchTimerMode("break"));
el.timerStart.addEventListener("click", toggleTimer);
el.timerReset.addEventListener("click", () => switchTimerMode(state.timerMode));

el.reminderToggle.addEventListener("click", async () => {
  state.remindersEnabled = !state.remindersEnabled;
  if (state.remindersEnabled && "Notification" in window && Notification.permission === "default") {
    await Notification.requestPermission();
  }
  localStorage.setItem("sv_reminders", String(state.remindersEnabled));
  el.reminderToggle.textContent = state.remindersEnabled
    ? t().remindersOn
    : t().remindersOff;
});

el.searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderResources();
});

el.categoryTabs.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-category]");
  if (!btn) return;
  state.category = btn.dataset.category;
  el.categoryTabs.querySelectorAll("button").forEach((b) => {
    b.classList.toggle("active", b === btn);
  });
  renderResources();
});

el.playlistLangFilters.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-plang]");
  if (!btn) return;
  state.plang = btn.dataset.plang;
  el.playlistLangFilters.querySelectorAll("button").forEach((b) => {
    b.classList.toggle("active", b === btn);
  });
  renderResources();
});

el.resourceGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-save-id]");
  if (!btn) return;
  const id = btn.dataset.saveId;
  if (state.savedIds.includes(id)) {
    state.savedIds = state.savedIds.filter((item) => item !== id);
  } else {
    state.savedIds.push(id);
  }
  localStorage.setItem("sv_saved", JSON.stringify(state.savedIds));
  renderResources();
});

/* Init */
async function init() {
  applyTheme();
  updateTimerDisplay();
  applyLanguage();

  try {
    const res = await fetch("./data.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.quotes = Array.isArray(data.quotes) ? data.quotes : [];
    state.resources = Array.isArray(data.resources) ? data.resources : [];

    // Rotate quote automatically by day of year
    const startOfYear = new Date(new Date().getFullYear(), 0, 0);
    const dayOfYear = Math.floor((Date.now() - startOfYear) / 86400000);
    state.quoteIndex = state.quotes.length ? dayOfYear % state.quotes.length : 0;

    renderQuote();
    renderResources();
  } catch {
    el.errorBanner.hidden = false;
    el.errorBanner.textContent = t().loadError;
    el.quoteText.textContent = "—";
  }
}

init();