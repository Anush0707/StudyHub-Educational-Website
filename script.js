/* =========================================
   StudyHub — Shared Multi-Page JavaScript
   ========================================= */

// ---------- Sample Data ----------
const NOTES_DATA = [
  {
    id: 1,
    title: "Data Structures & Algorithms Cheatsheet",
    subject: "Computer Science",
    uploader: "Aarav Sharma",
    icon: "💻",
    pages: "18 pages"
  },
  {
    id: 2,
    title: "Linear Algebra: Eigenvalues & Matrices",
    subject: "Mathematics",
    uploader: "Priya Nair",
    icon: "📐",
    pages: "14 pages"
  },
  {
    id: 3,
    title: "Electromagnetism & Maxwell's Equations",
    subject: "Physics",
    uploader: "Rohan Verma",
    icon: "⚡",
    pages: "22 pages"
  },
  {
    id: 4,
    title: "Organic Chemistry Reaction Mechanisms",
    subject: "Chemistry",
    uploader: "Meera Iyer",
    icon: "🧪",
    pages: "16 pages"
  },
  {
    id: 5,
    title: "Cellular Respiration & ATP Cycle",
    subject: "Biology",
    uploader: "Kabir Patel",
    icon: "🧬",
    pages: "12 pages"
  },
  {
    id: 6,
    title: "Operating Systems: Scheduling & Deadlocks",
    subject: "Computer Science",
    uploader: "Sneha Kulkarni",
    icon: "🖥️",
    pages: "20 pages"
  }
];

const INITIAL_DOUBTS = [
  {
    id: 1,
    author: "Ananya Desai",
    question: "How do I decide between using BFS and DFS when solving shortest-path problems on an unweighted graph?",
    tags: ["Computer Science", "Graphs"],
    replies: 6
  },
  {
    id: 2,
    author: "Vikram Joshi",
    question: "Can someone explain why integration by parts works best when choosing 'u' with the LIATE rule?",
    tags: ["Mathematics", "Calculus"],
    replies: 4
  },
  {
    id: 3,
    author: "Neha Gupta",
    question: "What is the intuitive difference between SN1 and SN2 reactions in terms of solvent choice?",
    tags: ["Chemistry", "Organic"],
    replies: 5
  },
  {
    id: 4,
    author: "Siddharth Rao",
    question: "Why does Faraday's law include a negative sign (Lenz's law) in electromagnetic induction?",
    tags: ["Physics", "Electromagnetism"],
    replies: 3
  },
  {
    id: 5,
    author: "Riya Menon",
    question: "How do mitochondria maintain the proton gradient during oxidative phosphorylation?",
    tags: ["Biology", "Cell Bio"],
    replies: 7
  }
];

const QUIZ_QUESTIONS = [
  {
    question: "Which UN Sustainable Development Goal focuses on 'Quality Education'?",
    options: ["SDG 2", "SDG 4", "SDG 7", "SDG 13"],
    correctIndex: 1
  },
  {
    question: "What is the worst-case time complexity of Binary Search on a sorted array of n elements?",
    options: ["O(n)", "O(n log n)", "O(log n)", "O(1)"],
    correctIndex: 2
  },
  {
    question: "In calculus, what is the derivative of sin(x) with respect to x?",
    options: ["cos(x)", "-cos(x)", "-sin(x)", "tan(x)"],
    correctIndex: 0
  },
  {
    question: "Which study technique involves alternating focused work intervals (e.g., 25 min) with short breaks?",
    options: ["Feynman Technique", "Pomodoro Technique", "Spaced Repetition", "Mind Mapping"],
    correctIndex: 1
  },
  {
    question: "Which organelle is primarily responsible for producing ATP in eukaryotic cells?",
    options: ["Golgi apparatus", "Ribosome", "Mitochondrion", "Lysosome"],
    correctIndex: 2
  }
];

const LEADERBOARD_DATA = [
  { name: "Aarav Sharma", notes: 28, points: 1420 },
  { name: "Priya Nair", notes: 24, points: 1290 },
  { name: "Rohan Verma", notes: 21, points: 1150 },
  { name: "Meera Iyer", notes: 17, points: 980 },
  { name: "Kabir Patel", notes: 15, points: 860 }
];

// ---------- Shared Utilities ----------
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Build initials locally so a student's name stays in the browser.
function avatar(name, color, className) {
  const initials = name.trim().split(/\s+/).slice(0, 2)
    .map(part => Array.from(part)[0]).join("").toUpperCase();
  return `<span class="${className} initials" style="background:#${color}" aria-hidden="true">${escapeHtml(initials)}</span>`;
}

function localAvatar(name) {
  const image = document.createElement("canvas");
  image.width = image.height = 96;
  const ctx = image.getContext("2d");
  ctx.fillStyle = "#0d9488";
  ctx.fillRect(0, 0, 96, 96);
  ctx.font = "bold 38px sans-serif";
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.fillText(name.trim().slice(0, 1).toUpperCase(), 48, 62);
  return image.toDataURL();
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}

// ---------- Shared Student Auth (client-side demo only) ----------
// NOTE: This is a static front-end project with no server, so "accounts"
// are stored in the browser's localStorage. It demonstrates a login/logout
// flow for the microproject; it is not secure storage for real passwords.
function getStudents() {
  try {
    return JSON.parse(localStorage.getItem("studyhub-students")) || [];
  } catch {
    return [];
  }
}

function saveStudents(students) {
  localStorage.setItem("studyhub-students", JSON.stringify(students));
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem("studyhub-session"));
  } catch {
    return null;
  }
}

function setSession(user) {
  localStorage.setItem("studyhub-session", JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem("studyhub-session");
}

function ensureDemoStudent() {
  const students = getStudents();
  if (!students.some((s) => s.email === "demo@studyhub.com")) {
    students.push({ name: "Demo Student", email: "demo@studyhub.com", password: "demo123" });
    saveStudents(students);
  }
}

// ---------- Shared Nav Auth Slot (Login button / User chip) ----------
function renderAuthSlot() {
  const slot = document.getElementById("authSlot");
  if (!slot) return;

  const session = getSession();

  if (session) {
    slot.innerHTML = `
      <div class="user-chip">
        <img class="user-chip-avatar" src="${localAvatar(session.name)}" alt="${escapeHtml(session.name)}" />
        <span class="user-chip-name">${escapeHtml(session.name.split(" ")[0])}</span>
        <button type="button" class="user-chip-logout" id="navLogoutBtn" title="Log out" aria-label="Log out">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
        </button>
      </div>
    `;

    document.getElementById("navLogoutBtn")?.addEventListener("click", () => {
      clearSession();
      showToast("You have been logged out");
      if (document.getElementById("authLoggedIn")) window.location.reload();
      else renderAuthSlot();
    });
  } else {
    slot.innerHTML = `<a href="login.html" class="btn btn-secondary btn-sm">Log In</a>`;
  }
}

// ---------- Shared Theme Toggle ----------
function initTheme() {
  const htmlEl = document.documentElement;
  const savedTheme = localStorage.getItem("studyhub-theme") || "light";
  htmlEl.setAttribute("data-theme", savedTheme);

  const toggleBtn = document.getElementById("themeToggle");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", next);
    localStorage.setItem("studyhub-theme", next);
    showToast(`Switched to ${next} mode`);
  });
}

// ---------- Shared Mobile Hamburger Menu ----------
function initMobileMenu() {
  const hamburger = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });
}

// ---------- Shared Scroll Reveal ----------
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;

  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

// ---------- Notes Page ----------
function initNotesPage() {
  const grid = document.getElementById("notesGrid");
  const searchInput = document.getElementById("notesSearch");
  const subjectFilter = document.getElementById("subjectFilter");
  const emptyState = document.getElementById("notesEmptyState");
  if (!grid || !searchInput || !subjectFilter) return;

  function renderNotes() {
    const query = searchInput.value.trim().toLowerCase();
    const subject = subjectFilter.value;

    const filtered = NOTES_DATA.filter((note) => {
      const matchesSubject = subject === "all" || note.subject === subject;
      const matchesQuery =
        !query ||
        note.title.toLowerCase().includes(query) ||
        note.subject.toLowerCase().includes(query) ||
        note.uploader.toLowerCase().includes(query);
      return matchesSubject && matchesQuery;
    });

    if (!filtered.length) {
      grid.innerHTML = "";
      emptyState?.classList.remove("hidden");
      return;
    }

    emptyState?.classList.add("hidden");
    grid.innerHTML = filtered
      .map(
        (note) => `
        <article class="note-card">
          <div>
            <div class="note-top">
              <div class="note-subject-icon" aria-hidden="true">${note.icon}</div>
              <span class="note-subject-tag">${escapeHtml(note.subject)}</span>
            </div>
            <h3 class="note-title">${escapeHtml(note.title)}</h3>
            <p class="note-meta">Shared by <strong>${escapeHtml(note.uploader)}</strong> &bull; ${escapeHtml(note.pages)}</p>
          </div>
          <button class="note-download-btn" type="button" data-note-title="${escapeHtml(note.title)}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Download PDF
          </button>
        </article>
      `
      )
      .join("");
  }

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".note-download-btn");
    if (!btn) return;
    const title = btn.getAttribute("data-note-title");
    showToast(`Demo only. No PDF is attached to "${title}".`);
  });

  searchInput.addEventListener("input", renderNotes);
  subjectFilter.addEventListener("change", renderNotes);
  renderNotes();
}

// ---------- Forum Page ----------
function initForumPage() {
  const list = document.getElementById("doubtsList");
  const modal = document.getElementById("doubtModal");
  const openBtn = document.getElementById("openDoubtModalBtn");
  const closeBtn = document.getElementById("closeDoubtModalBtn");
  const cancelBtn = document.getElementById("cancelDoubtBtn");
  const form = document.getElementById("doubtForm");
  if (!list || !modal || !openBtn || !form) return;

  const doubts = [...INITIAL_DOUBTS];
  const avatarColors = ["4f46e5", "0d9488", "7c3aed", "d97706", "2563eb"];

  function renderDoubts() {
    list.innerHTML = doubts
      .map((item, idx) => {
        const bg = avatarColors[idx % avatarColors.length];
        const tagsHtml = item.tags
          .map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`)
          .join("");

        return `
          <article class="doubt-card">
            ${avatar(item.author, bg, "doubt-avatar")}
            <div class="doubt-body">
              <div class="doubt-header">
                <span class="doubt-author">${escapeHtml(item.author)}</span>
                <span class="doubt-replies">${item.replies} ${item.replies === 1 ? "reply" : "replies"}</span>
              </div>
              <p class="doubt-question">${escapeHtml(item.question)}</p>
              <div class="doubt-tags">${tagsHtml}</div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function openModal() {
    modal.classList.remove("hidden");
    document.getElementById("doubtAuthor")?.focus();
  }

  function closeModal() {
    modal.classList.add("hidden");
  }

  openBtn.addEventListener("click", openModal);
  closeBtn?.addEventListener("click", closeModal);
  cancelBtn?.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const author = document.getElementById("doubtAuthor").value.trim();
    const question = document.getElementById("doubtQuestion").value.trim();
    const tagsRaw = document.getElementById("doubtTags").value.trim();

    if (!author || !question) return;

    const tags = tagsRaw
      ? tagsRaw.split(",").map((t) => t.trim()).filter(Boolean)
      : ["General"];

    doubts.unshift({
      id: Date.now(),
      author,
      question,
      tags,
      replies: 0
    });

    renderDoubts();
    form.reset();
    closeModal();
    showToast("Question added for this page visit.");
  });

  renderDoubts();
}

// ---------- Quiz Page ----------
function initQuizPage() {
  const playScreen = document.getElementById("quizPlayScreen");
  const resultScreen = document.getElementById("quizResultScreen");
  const counterEl = document.getElementById("quizCounter");
  const liveScoreEl = document.getElementById("quizLiveScore");
  const progressBar = document.getElementById("quizProgressBar");
  const questionText = document.getElementById("quizQuestionText");
  const optionsEl = document.getElementById("quizOptions");
  const feedbackEl = document.getElementById("quizFeedback");
  const nextBtn = document.getElementById("quizNextBtn");
  const retakeBtn = document.getElementById("retakeQuizBtn");
  if (!playScreen || !resultScreen || !optionsEl || !nextBtn || !retakeBtn) return;

  let currentIdx = 0;
  let score = 0;
  let answered = false;

  function loadQuestion() {
    answered = false;
    const current = QUIZ_QUESTIONS[currentIdx];
    const total = QUIZ_QUESTIONS.length;

    counterEl.textContent = `Question ${currentIdx + 1} of ${total}`;
    liveScoreEl.textContent = `Score: ${score}`;
    progressBar.style.width = `${((currentIdx + 1) / total) * 100}%`;
    questionText.textContent = current.question;
    feedbackEl.textContent = "";
    feedbackEl.className = "quiz-feedback";
    nextBtn.classList.add("hidden");
    nextBtn.textContent = currentIdx === total - 1 ? "See Results" : "Next Question";

    optionsEl.innerHTML = current.options
      .map(
        (opt, i) => `
        <button type="button" class="quiz-option" data-index="${i}">
          ${escapeHtml(opt)}
        </button>
      `
      )
      .join("");
  }

  optionsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".quiz-option");
    if (!btn || answered) return;

    answered = true;
    const selected = Number(btn.getAttribute("data-index"));
    const correct = QUIZ_QUESTIONS[currentIdx].correctIndex;
    const allButtons = optionsEl.querySelectorAll(".quiz-option");

    allButtons.forEach((b, idx) => {
      b.disabled = true;
      if (idx === correct) b.classList.add("correct");
    });

    if (selected === correct) {
      score += 1;
      liveScoreEl.textContent = `Score: ${score}`;
      feedbackEl.textContent = "Correct! Great job.";
      feedbackEl.classList.add("is-correct");
    } else {
      btn.classList.add("incorrect");
      feedbackEl.textContent = `Not quite — the correct answer is "${QUIZ_QUESTIONS[currentIdx].options[correct]}".`;
      feedbackEl.classList.add("is-incorrect");
    }

    nextBtn.classList.remove("hidden");
  });

  nextBtn.addEventListener("click", () => {
    currentIdx += 1;
    if (currentIdx < QUIZ_QUESTIONS.length) {
      loadQuestion();
    } else {
      showResults();
    }
  });

  function showResults() {
    playScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    const total = QUIZ_QUESTIONS.length;
    document.getElementById("finalScoreText").textContent = `${score} / ${total}`;

    const badgeEl = document.getElementById("resultBadge");
    const msgEl = document.getElementById("resultMessage");
    if (score >= 4) {
      badgeEl.textContent = "🏆";
      msgEl.textContent = "Outstanding work! You have a strong grasp of these concepts.";
    } else if (score >= 2) {
      badgeEl.textContent = "👏";
      msgEl.textContent = "Nice effort! Review the shared notes to push for a perfect score.";
    } else {
      badgeEl.textContent = "📚";
      msgEl.textContent = "Good start! Check out the Notes page and try again.";
    }
  }

  retakeBtn.addEventListener("click", () => {
    currentIdx = 0;
    score = 0;
    resultScreen.classList.add("hidden");
    playScreen.classList.remove("hidden");
    loadQuestion();
    showToast("Quiz restarted!");
  });

  loadQuestion();
}

// ---------- Leaderboard Page ----------
function initLeaderboardPage() {
  const list = document.getElementById("leaderboardList");
  if (!list) return;

  const medals = ["🥇", "🥈", "🥉"];
  const colors = ["f59e0b", "64748b", "b45309", "4f46e5", "0d9488"];

  list.innerHTML = LEADERBOARD_DATA.map((user, idx) => {
    const rankDisplay = medals[idx] || `#${idx + 1}`;
    const topClass = idx === 0 ? "top-1" : "";

    return `
      <article class="leader-card ${topClass}">
        <div class="leader-left">
          <div class="leader-rank" aria-label="Rank ${idx + 1}">${rankDisplay}</div>
          ${avatar(user.name, colors[idx], "leader-avatar")}
          <div>
            <div class="leader-name">${escapeHtml(user.name)}</div>
            <div class="leader-sub">${user.notes} notes shared</div>
          </div>
        </div>
        <div class="leader-points">
          <strong>${user.points} pts</strong>
          <span>Peer Score</span>
        </div>
      </article>
    `;
  }).join("");
}

// ---------- Contact Page ----------
function initContactPage() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    form.reset();
    showToast(`Thanks ${name || "friend"}! This is a demo. No message was sent.`);
  });
}

// ---------- Login Page ----------
function initLoginPage() {
  const signInForm = document.getElementById("signInForm");
  const signUpForm = document.getElementById("signUpForm");
  const loggedInView = document.getElementById("authLoggedIn");
  const tabSignIn = document.getElementById("tabSignIn");
  const tabSignUp = document.getElementById("tabSignUp");
  const authTabs = document.querySelector(".auth-tabs");
  if (!signInForm || !signUpForm) return;

  // Already signed in — show account state instead of the forms
  const existingSession = getSession();
  if (existingSession) {
    authTabs?.classList.add("hidden");
    signInForm.classList.add("hidden");
    signUpForm.classList.add("hidden");
    loggedInView?.classList.remove("hidden");

    document.getElementById("authLoggedInAvatar").src = localAvatar(existingSession.name);
    document.getElementById("authLoggedInName").textContent = existingSession.name;

    document.getElementById("authLoggedInLogout")?.addEventListener("click", () => {
      clearSession();
      showToast("You have been logged out");
      setTimeout(() => window.location.reload(), 400);
    });
    return;
  }

  function showTab(tab) {
    const isSignIn = tab === "signin";
    tabSignIn.classList.toggle("active", isSignIn);
    tabSignUp.classList.toggle("active", !isSignIn);
    signInForm.classList.toggle("hidden", !isSignIn);
    signUpForm.classList.toggle("hidden", isSignIn);
  }

  tabSignIn.addEventListener("click", () => showTab("signin"));
  tabSignUp.addEventListener("click", () => showTab("signup"));

  signInForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("signInEmail").value.trim().toLowerCase();
    const password = document.getElementById("signInPassword").value;
    const errorEl = document.getElementById("signInError");
    errorEl.textContent = "";

    const student = getStudents().find(
      (s) => s.email.toLowerCase() === email && s.password === password
    );

    if (!student) {
      errorEl.textContent = "Incorrect email or password. Try again, or create an account below.";
      return;
    }

    setSession({ name: student.name, email: student.email });
    showToast(`Welcome back, ${student.name.split(" ")[0]}!`);
    setTimeout(() => {
      window.location.href = "index.html";
    }, 500);
  });

  signUpForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("signUpName").value.trim();
    const email = document.getElementById("signUpEmail").value.trim().toLowerCase();
    const password = document.getElementById("signUpPassword").value;
    const errorEl = document.getElementById("signUpError");
    errorEl.textContent = "";

    if (!name || !email || password.length < 6) {
      errorEl.textContent = "Please fill every field — password needs at least 6 characters.";
      return;
    }

    const students = getStudents();
    if (students.some((s) => s.email.toLowerCase() === email)) {
      errorEl.textContent = "An account with this email already exists. Try signing in instead.";
      return;
    }

    students.push({ name, email, password });
    saveStudents(students);
    setSession({ name, email });
    showToast(`Account created! Welcome, ${name.split(" ")[0]}.`);
    setTimeout(() => {
      window.location.href = "index.html";
    }, 500);
  });
}

// ---------- Initialize ----------
document.addEventListener("DOMContentLoaded", () => {
  ensureDemoStudent();
  renderAuthSlot();
  initTheme();
  initMobileMenu();
  initScrollReveal();
  initNotesPage();
  initForumPage();
  initQuizPage();
  initLeaderboardPage();
  initContactPage();
  initLoginPage();
});
