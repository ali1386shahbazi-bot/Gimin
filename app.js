const state = {
  view: "dashboard",
  level: "ALL",
  search: "",
  selectedLessonId: LESSONS[0].id,
  completed: JSON.parse(localStorage.getItem("ga_completed") || "[]"),
  bookmarks: JSON.parse(localStorage.getItem("ga_bookmarks") || "[]"),
  xp: Number(localStorage.getItem("ga_xp") || 0),
  theme: localStorage.getItem("ga_theme") || "light",
  quiz: { questions: [], index: 0, score: 0 },
  fcIndex: 0
};

document.documentElement.setAttribute("data-theme", state.theme);

// Init
function init() {
  populateQuizCategories();
  bindEvents();
  updateStats();
  renderCategories();
  renderLessonsList();
  renderLessonDetail(state.selectedLessonId);
  renderBookmarks();
  renderFlashcard();
}

function bindEvents() {
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      switchView(btn.dataset.view);
      document.getElementById("sidebar").classList.remove("open");
    });
  });

  document.getElementById("openSidebar").onclick = () => document.getElementById("sidebar").classList.add("open");
  document.getElementById("closeSidebar").onclick = () => document.getElementById("sidebar").classList.remove("open");

  document.getElementById("themeToggle").onclick = () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("ga_theme", state.theme);
    document.getElementById("themeIcon").textContent = state.theme === "light" ? "🌙" : "☀️";
  };

  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.search = e.target.value.trim().toLowerCase();
    if (state.view !== "lessons") switchView("lessons");
    renderLessonsList();
  });

  document.querySelectorAll("#topLevelFilters .chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#topLevelFilters .chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      state.level = chip.dataset.level;
      renderLessonsList();
    });
  });

  // Quiz
  document.getElementById("startQuizBtn").onclick = startQuiz;
  document.getElementById("nextQuestionBtn").onclick = nextQuizQuestion;
  document.getElementById("quitQuizBtn").onclick = () => {
    document.getElementById("quizPlay").classList.add("hidden");
    document.getElementById("quizSetup").classList.remove("hidden");
  };
  document.getElementById("retryQuizBtn").onclick = () => {
    document.getElementById("quizResult").classList.add("hidden");
    document.getElementById("quizSetup").classList.remove("hidden");
  };

  // Flashcards
  document.getElementById("flashcard").onclick = () => {
    document.getElementById("flashcard").classList.toggle("flipped");
  };
  document.getElementById("nextCardBtn").onclick = () => {
    state.fcIndex = (state.fcIndex + 1) % LESSONS.length;
    renderFlashcard();
  };
  document.getElementById("prevCardBtn").onclick = () => {
    state.fcIndex = (state.fcIndex - 1 + LESSONS.length) % LESSONS.length;
    renderFlashcard();
  };
}

function switchView(viewName) {
  state.view = viewName;
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(`view-${viewName}`).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === viewName));
  if (viewName === "bookmarks") renderBookmarks();
}

function updateStats() {
  const total = LESSONS.length;
  const done = state.completed.length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  document.getElementById("progressPercent").textContent = `${pct}%`;
  document.getElementById("progressFill").style.width = `${pct}%`;
  document.getElementById("completedCount").textContent = `${done} از ${total} درس`;
  document.getElementById("xpBadge").textContent = `⭐ ${state.xp} امتیاز`;

  document.getElementById("statTotalLessons").textContent = total;
  document.getElementById("statTotalQuestions").textContent = QUIZ_QUESTIONS.length;
  document.getElementById("statStreak").textContent = state.xp;
  document.getElementById("statBookmarks").textContent = state.bookmarks.length;
}

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  grid.innerHTML = CATEGORIES.map(cat => {
    const count = LESSONS.filter(l => l.category === cat.id).length;
    return `
      <div class="cat-card" onclick="openCategory('${cat.id}')">
        <div class="cat-icon">${cat.icon}</div>
        <h4>${cat.name}</h4>
        <p>${cat.desc}</p>
        <div style="margin-top:10px;"><span class="badge badge-soft">${count} درس کامل</span></div>
      </div>
    `;
  }).join("");
}

function openCategory(catId) {
  const first = LESSONS.find(l => l.category === catId);
  if (first) state.selectedLessonId = first.id;
  switchView("lessons");
  renderLessonsList();
  renderLessonDetail(state.selectedLessonId);
}

function getFilteredLessons() {
  return LESSONS.filter(l => {
    const matchLevel = state.level === "ALL" || l.level === state.level;
    const matchSearch = !state.search || (
      l.title.toLowerCase().includes(state.search) ||
      l.enTitle.toLowerCase().includes(state.search) ||
      l.summary.toLowerCase().includes(state.search) ||
      l.formula.toLowerCase().includes(state.search)
    );
    return matchLevel && matchSearch;
  });
}

function renderLessonsList() {
  const list = getFilteredLessons();
  const pane = document.getElementById("lessonsListPane");
  if (!list.length) {
    pane.innerHTML = `<div class="empty-state">هیچ درسی با این فیلتر پیدا نشد.</div>`;
    return;
  }
  pane.innerHTML = list.map(l => {
    const isDone = state.completed.includes(l.id);
    const isBook = state.bookmarks.includes(l.id);
    return `
      <div class="lesson-list-item ${l.id === state.selectedLessonId ? "active" : ""}" onclick="selectLesson('${l.id}')">
        <div class="meta-row">
          <span class="badge">${l.level}</span>
          <span>${isBook ? "🔖" : ""} ${isDone ? "✅" : ""}</span>
        </div>
        <h4>${l.title}</h4>
        <p>${l.enTitle}</p>
      </div>
    `;
  }).join("");
}

function selectLesson(id) {
  state.selectedLessonId = id;
  renderLessonsList();
  renderLessonDetail(id);
}

function renderLessonDetail(id) {
  const lesson = LESSONS.find(l => l.id === id);
  const pane = document.getElementById("lessonDetailPane");
  if (!lesson) return;

  const isDone = state.completed.includes(lesson.id);
  const isBook = state.bookmarks.includes(lesson.id);

  pane.innerHTML = `
    <div class="lesson-header">
      <div>
        <span class="badge">${lesson.level}</span>
        <h2>${lesson.title}</h2>
        <span class="lesson-en-title">${lesson.enTitle}</span>
      </div>
      <div style="display:flex; gap:8px;">
        <button class="btn-outline" onclick="toggleBookmark('${lesson.id}')">
          ${isBook ? "🔖 حذف نشان" : "🔖 نشان کردن"}
        </button>
        <button class="${isDone ? "btn-success" : "btn-primary"}" onclick="toggleComplete('${lesson.id}')">
          ${isDone ? "تکمیل‌شده ✓" : "یاد گرفتم"}
        </button>
      </div>
    </div>

    <p>${lesson.summary}</p>

    <div class="block-title">فرمول و ساختار</div>
    <div class="formula-box">${lesson.formula.replace(/\n/g, "<br>")}</div>

    <div class="block-title">نکات کلیدی</div>
    <ul class="tips-list">
      ${lesson.tips.map(t => `<li>${t}</li>`).join("")}
    </ul>

    <div class="block-title">مثال‌های کاربردی با ترجمه</div>
    ${lesson.examples.map(ex => `
      <div class="example-card">
        <div class="example-en">${ex.en}</div>
        <div class="example-fa">${ex.fa}</div>
      </div>
    `).join("")}

    ${lesson.mistakes && lesson.mistakes.length ? `
      <div class="block-title">اشتباهات رایج</div>
      ${lesson.mistakes.map(m => `
        <div class="mistake-box">
          <span class="mistake-wrong">✘ ${m.wrong}</span>
          <span class="mistake-right">✔ ${m.right}</span>
        </div>
      `).join("")}
    ` : ""}
  `;
}

function toggleComplete(id) {
  if (state.completed.includes(id)) {
    state.completed = state.completed.filter(x => x !== id);
  } else {
    state.completed.push(id);
    state.xp += 15;
  }
  localStorage.setItem("ga_completed", JSON.stringify(state.completed));
  localStorage.setItem("ga_xp", state.xp);
  updateStats();
  renderLessonsList();
  renderLessonDetail(id);
}

function toggleBookmark(id) {
  if (state.bookmarks.includes(id)) {
    state.bookmarks = state.bookmarks.filter(x => x !== id);
  } else {
    state.bookmarks.push(id);
  }
  localStorage.setItem("ga_bookmarks", JSON.stringify(state.bookmarks));
  updateStats();
  renderLessonsList();
  renderLessonDetail(id);
  renderBookmarks();
}

function renderBookmarks() {
  const grid = document.getElementById("bookmarksGrid");
  const items = LESSONS.filter(l => state.bookmarks.includes(l.id));
  if (!items.length) {
    grid.innerHTML = `<div class="empty-state">هنوز درسی را نشان نکرده‌اید.</div>`;
    return;
  }
  grid.innerHTML = items.map(l => `
    <div class="cat-card" onclick="selectLesson('${l.id}'); switchView('lessons');">
      <span class="badge">${l.level}</span>
      <h4 style="margin-top:8px;">${l.title}</h4>
      <p>${l.enTitle}</p>
    </div>
  `).join("");
}

// Quiz
function populateQuizCategories() {
  const sel = document.getElementById("quizCategorySelect");
  CATEGORIES.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.id;
    opt.textContent = c.name;
    sel.appendChild(opt);
  });
}

function startQuiz() {
  const cat = document.getElementById("quizCategorySelect").value;
  const lvl = document.getElementById("quizLevelSelect").value;

  let pool = QUIZ_QUESTIONS.filter(q =>
    (cat === "ALL" || q.category === cat) &&
    (lvl === "ALL" || q.level === lvl)
  );
  if (!pool.length) {
    alert("برای این ترکیب سوالی موجود نیست. فیلتر را تغییر دهید.");
    return;
  }

  pool = [...pool].sort(() => Math.random() - 0.5);
  state.quiz = { questions: pool, index: 0, score: 0 };

  document.getElementById("quizSetup").classList.add("hidden");
  document.getElementById("quizResult").classList.add("hidden");
  document.getElementById("quizPlay").classList.remove("hidden");
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const q = state.quiz.questions[state.quiz.index];
  document.getElementById("quizProgressText").textContent = `سوال ${state.quiz.index + 1} از ${state.quiz.questions.length}`;
  document.getElementById("quizCurrentScore").textContent = `امتیاز: ${state.quiz.score}`;
  document.getElementById("quizQLevel").textContent = q.level;
  document.getElementById("quizQTopic").textContent = q.category.toUpperCase();
  document.getElementById("quizQuestionText").textContent = q.q;
  document.getElementById("quizFeedback").classList.add("hidden");
  document.getElementById("nextQuestionBtn").classList.add("hidden");

  const optsDiv = document.getElementById("quizOptions");
  optsDiv.innerHTML = q.options.map((opt, idx) => `
    <button class="option-btn" onclick="answerQuiz(${idx}, this)">${opt}</button>
  `).join("");
}

function answerQuiz(idx, btn) {
  const q = state.quiz.questions[state.quiz.index];
  const all = document.querySelectorAll("#quizOptions .option-btn");
  all.forEach(b => b.disabled = true);

  const fb = document.getElementById("quizFeedback");
  fb.classList.remove("hidden");

  if (idx === q.answer) {
    btn.classList.add("correct");
    state.quiz.score += 1;
    state.xp += 10;
    localStorage.setItem("ga_xp", state.xp);
    updateStats();
    fb.innerHTML = `<strong>آفرین! پاسخ درست بود.</strong><br>${q.exp}`;
  } else {
    btn.classList.add("wrong");
    all[q.answer].classList.add("correct");
    fb.innerHTML = `<strong>اشتباه بود.</strong><br>${q.exp}`;
  }
  document.getElementById("quizCurrentScore").textContent = `امتیاز: ${state.quiz.score}`;
  document.getElementById("nextQuestionBtn").classList.remove("hidden");
}

function nextQuizQuestion() {
  state.quiz.index++;
  if (state.quiz.index < state.quiz.questions.length) {
    renderQuizQuestion();
  } else {
    const pct = Math.round((state.quiz.score / state.quiz.questions.length) * 100);
    document.getElementById("quizPlay").classList.add("hidden");
    document.getElementById("quizResult").classList.remove("hidden");
    document.getElementById("finalPercent").textContent = `${pct}%`;
    document.getElementById("finalSummary").textContent = `شما به ${state.quiz.score} سوال از ${state.quiz.questions.length} سوال پاسخ درست دادید.`;
  }
}

// Flashcards
function renderFlashcard() {
  const card = document.getElementById("flashcard");
  card.classList.remove("flipped");
  const item = LESSONS[state.fcIndex];
  document.getElementById("fcLevel").textContent = item.level;
  document.getElementById("fcTitle").textContent = `${item.title} (${item.enTitle})`;
  document.getElementById("fcFormula").innerHTML = item.formula.replace(/\n/g, "<br>");
  document.getElementById("fcDesc").textContent = item.summary;
  document.getElementById("fcExample").textContent = item.examples[0] ? item.examples[0].en : "";
  document.getElementById("fcCounter").textContent = `${state.fcIndex + 1} / ${LESSONS.length}`;
}

init();
