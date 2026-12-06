const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const STORAGE = "elan-academy-v1";
const COURSE_IDS = ["math", "physics", "chemistry", "biology", "literature", "english", "history", "it"];
const DEFAULT_STATE = { completed: 0, sessions: [], documents: [], saved: [], dark: false, profile: { name: "Học viên", grade: "" }, attempts: [] };

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE);
    const saved = raw ? JSON.parse(raw) : null;
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return { ...DEFAULT_STATE };
    return {
      completed: Number.isFinite(Number(saved.completed))
        ? Math.max(0, Math.min(5, Math.floor(Number(saved.completed)))) : 0,
      sessions: Array.isArray(saved.sessions) ? saved.sessions.filter((item) =>
        item && typeof item.name === "string" && typeof item.date === "string" &&
        typeof item.time === "string" && /^\d{4}-\d{2}-\d{2}$/.test(item.date) &&
        /^\d{2}:\d{2}$/.test(item.time)
      ).slice(0, 200) : [],
      documents: Array.isArray(saved.documents) ? saved.documents.filter((item) =>
        item && typeof item.name === "string" && typeof item.size === "string" &&
        typeof item.type === "string"
      ).slice(0, 100) : [],
      saved: Array.isArray(saved.saved) ? [...new Set(saved.saved.filter((id) =>
        typeof id === "string" && COURSE_IDS.includes(id)
      ))] : [],
      dark: saved.dark === true
    };
  } catch (error) {
    console.warn("Không thể đọc dữ liệu SmartStudy đã lưu:", error);
    return { ...DEFAULT_STATE };
  }
}

const state = loadState();

function persist(showError = true) {
  try {
    localStorage.setItem(STORAGE, JSON.stringify(state));
    return true;
  } catch (error) {
    console.warn("Không thể lưu dữ liệu SmartStudy:", error);
    if (showError) toast("Không thể lưu dữ liệu. Hãy kiểm tra dung lượng hoặc quyền lưu trữ của trình duyệt.");
    return false;
  }
}

function toast(message) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2600);
}

function updateStats() {
  const percent = Math.min(100, Math.round(state.completed / 5 * 100));
  $("#progressValue").textContent = percent + "%";
  $("#progressBar").style.width = percent + "%";
  $("#lessonCount").textContent = state.completed;
  $("#bigProgress").textContent = percent + "%";
  if ($("#profileLessons")) $("#profileLessons").textContent = state.completed;
  if ($("#profileTests")) $("#profileTests").textContent = state.attempts.length;
  const average = state.attempts.length
    ? Math.round(state.attempts.reduce((sum, item) => sum + item.score / item.total * 10, 0) / state.attempts.length * 10) / 10
    : null;
  if ($("#profileAverage")) $("#profileAverage").textContent = average === null ? "—" : average.toFixed(1);
  if ($("#goalCaption")) $("#goalCaption").textContent = state.completed >= 5
    ? "Đã hoàn thành mục tiêu tuần"
    : "Còn " + (5 - state.completed) + " bài học để đạt mục tiêu";
  const completeButton = $("#completeLesson");
  completeButton.disabled = state.completed >= 5;
  completeButton.textContent = state.completed >= 5 ? "Đã đạt mục tiêu tuần" : "+ Hoàn thành bài học";
}

$("#year").textContent = new Date().getFullYear();
$("#todayDate").textContent = new Intl.DateTimeFormat("vi-VN", {
  weekday: "long", day: "2-digit", month: "long"
}).format(new Date());

if (state.dark) document.body.classList.add("dark");

$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  state.dark = document.body.classList.contains("dark");
  persist();
});

const sidebar = $("#sidebar");
const menuButton = $("#menuButton");
const sidebarBackdrop = $("#sidebarBackdrop");

function closeSidebar() {
  sidebar.classList.remove("open");
  document.body.classList.remove("menu-open");
  menuButton.setAttribute("aria-expanded", "false");
}
function toggleSidebar() {
  const isOpen = sidebar.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
}
menuButton.setAttribute("aria-expanded", "false");
menuButton.addEventListener("click", toggleSidebar);
sidebarBackdrop.addEventListener("click", closeSidebar);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeSidebar();
});

function syncActiveNav() {
  const hash = location.hash || "#home";
  $$(".nav-link").forEach((link) => {
    const active = link.getAttribute("href") === hash;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}
$$(".nav-link").forEach((link) => link.addEventListener("click", closeSidebar));
window.addEventListener("hashchange", syncActiveNav);
syncActiveNav();

$("#notificationButton").addEventListener("click", () => {
  toast("Bạn chưa có thông báo mới.");
});

const cards = $$(".course-card");
cards.forEach((card) => {
  const id = card.dataset.courseId;
  const wrapper = document.createElement("div");
  wrapper.className = "course-card-wrap";
  card.parentNode.insertBefore(wrapper, card);
  wrapper.append(card);

  const saveButton = document.createElement("button");
  saveButton.type = "button";
  saveButton.className = "course-save";
  saveButton.dataset.courseId = id;
  saveButton.addEventListener("click", () => {
    if (state.saved.includes(id)) state.saved = state.saved.filter((item) => item !== id);
    else state.saved.push(id);
    persist();
    renderSaved();
  });
  wrapper.append(saveButton);
});

function renderSaved() {
  const list = $("#savedList");
  list.replaceChildren();
  cards.forEach((card) => {
    const id = card.dataset.courseId;
    const saved = state.saved.includes(id);
    const button = $(".course-save[data-course-id='" + id + "']");
    button.textContent = saved ? "★" : "☆";
    button.setAttribute("aria-label", saved ? "Bỏ lưu " + card.querySelector("h3").textContent : "Lưu " + card.querySelector("h3").textContent);
    button.setAttribute("aria-pressed", String(saved));
    if (!saved) return;

    const row = document.createElement("div");
    row.className = "saved-item";
    const link = document.createElement("a");
    link.href = card.getAttribute("href");
    link.textContent = card.querySelector("h3").textContent;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-item";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Bỏ lưu " + link.textContent);
    remove.addEventListener("click", () => {
      state.saved = state.saved.filter((item) => item !== id);
      persist();
      renderSaved();
    });
    row.append(link, remove);
    list.append(row);
  });
  if (!state.saved.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Bạn chưa lưu môn học nào. Nhấn biểu tượng ngôi sao trên thẻ môn học để lưu nhanh.";
    list.append(empty);
  }
}

const search = $("#globalSearch");
let lastNoResults = false;
search.addEventListener("input", () => {
  const query = search.value.trim().toLocaleLowerCase("vi");
  let found = 0;
  const filterElements = [
    ...cards.map((card) => card.closest(".course-card-wrap")),
    ...$$(".resource-list > a"),
    ...$$("#scheduleList .schedule-item"),
    ...$$("#documentList .document-item")
  ];

  filterElements.forEach((element) => {
    const matches = !query || element.textContent.toLocaleLowerCase("vi").includes(query) ||
      (element.dataset.search || "").toLocaleLowerCase("vi").includes(query);
    element.hidden = Boolean(query) && !matches;
    if (matches) found++;
  });

  $("#courseSearchStatus").textContent = query
    ? "Tìm thấy " + found + " mục phù hợp trên trang."
    : "Chọn lĩnh vực bạn muốn khám phá hôm nay.";
  if (query && found === 0 && !lastNoResults) toast("Không tìm thấy nội dung phù hợp.");
  lastNoResults = Boolean(query && found === 0);
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    search.focus();
  }
});

const quiz = [
  { q: "Thành phần nào chiếm tỉ lệ lớn nhất trong máu?", a: ["Hồng cầu", "Huyết tương", "Bạch cầu", "Tiểu cầu"], correct: 1, why: "Huyết tương chiếm khoảng 55% thể tích máu." },
  { q: "Đơn vị đo cường độ dòng điện là gì?", a: ["Vôn (V)", "Oát (W)", "Ampe (A)", "Jun (J)"], correct: 2, why: "Cường độ dòng điện được đo bằng ampe (A)." },
  { q: "Quá trình quang hợp của thực vật sử dụng khí nào?", a: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], correct: 1, why: "Thực vật hấp thụ carbon dioxide và nước để tổng hợp chất hữu cơ khi có ánh sáng." },
  { q: "Tổng ba góc trong một tam giác bằng bao nhiêu?", a: ["90°", "180°", "270°", "360°"], correct: 1, why: "Tổng ba góc trong một tam giác bằng 180°." },
  { q: "Từ nào là dạng quá khứ của động từ 'go'?", a: ["Goed", "Gone", "Went", "Going"], correct: 2, why: "Go là động từ bất quy tắc; dạng quá khứ đơn là went." }
];

let quizIndex = 0;
let quizScore = 0;
let quizChoice = null;
let answered = false;

function renderQuiz() {
  const item = quiz[quizIndex];
  $("#quizTitle").textContent = "Câu hỏi " + (quizIndex + 1) + " / " + quiz.length;
  $("#quizContent").innerHTML = '<p class="quiz-question"></p><div class="quiz-options"></div><div class="quiz-feedback" hidden></div>';
  $("#quizContent .quiz-question").textContent = item.q;

  const options = $("#quizContent .quiz-options");
  item.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "quiz-option";
    button.textContent = String.fromCharCode(65 + index) + ". " + answer;
    button.addEventListener("click", () => {
      if (answered) return;
      quizChoice = index;
      $$(".quiz-option").forEach((option) => option.classList.remove("selected"));
      button.classList.add("selected");
    });
    options.append(button);
  });

  $("#quizNext").textContent = "Kiểm tra đáp án";
  answered = false;
  quizChoice = null;
}

$("#startQuiz").addEventListener("click", () => {
  quizIndex = 0;
  quizScore = 0;
  $("#quizNext").hidden = false;
  renderQuiz();
  $("#quizModal").showModal();
});

$("#quizNext").addEventListener("click", () => {
  if (!answered) {
    if (quizChoice === null) {
      toast("Hãy chọn một đáp án trước.");
      return;
    }

    answered = true;
    const item = quiz[quizIndex];
    const feedback = $("#quizContent .quiz-feedback");
    feedback.hidden = false;
    feedback.textContent = (quizChoice === item.correct
      ? "Chính xác! "
      : "Chưa chính xác. Đáp án đúng: " + String.fromCharCode(65 + item.correct) + ". ") + item.why;

    if (quizChoice === item.correct) quizScore++;
    $("#quizNext").textContent = quizIndex === quiz.length - 1 ? "Xem kết quả" : "Câu tiếp theo";
    return;
  }

  if (quizIndex < quiz.length - 1) {
    quizIndex++;
    renderQuiz();
    return;
  }

  $("#quizTitle").textContent = "Bạn đã hoàn thành!";
  $("#quizContent").innerHTML = '<p class="quiz-question">Kết quả: <b></b> câu trả lời đúng. Hãy tiếp tục luyện tập để củng cố kiến thức.</p>';
  $("#quizContent .quiz-question b").textContent = quizScore + "/" + quiz.length;
  $("#quizNext").hidden = true;
  state.attempts.unshift({ score: quizScore, total: quiz.length, date: new Date().toISOString() });
  state.attempts = state.attempts.slice(0, 100);
  persist();
  renderAttempts();
  updateStats();
  toast("Đã lưu kết quả kiểm tra trên thiết bị này.");
});

$("#quizModal").addEventListener("close", () => {
  $("#quizNext").hidden = false;
});

function renderSessions() {
  const list = $("#scheduleList");
  list.replaceChildren();

  if (!state.sessions.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Chưa có lịch học. Hãy thêm buổi học đầu tiên.";
    list.append(empty);
    return;
  }

  [...state.sessions]
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
    .forEach((session) => {
      const row = document.createElement("div");
      row.className = "schedule-item";
      const date = new Date(session.date + "T00:00:00");
      const validDate = !Number.isNaN(date.getTime());

      const stamp = document.createElement("div");
      stamp.className = "schedule-date";
      stamp.textContent = validDate
        ? new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit" }).format(date)
        : "—";

      const info = document.createElement("div");
      const name = document.createElement("b");
      name.textContent = session.name;
      const time = document.createElement("small");
      const weekday = validDate
        ? new Intl.DateTimeFormat("vi-VN", { weekday: "short" }).format(date)
        : "Ngày chưa xác định";
      time.textContent = weekday + " · " + session.time;
      info.append(name, time);

      const remove = document.createElement("button");
      remove.className = "remove-item";
      remove.type = "button";
      remove.textContent = "×";
      remove.setAttribute("aria-label", "Xóa buổi học " + session.name);
      remove.addEventListener("click", () => {
        const originalIndex = state.sessions.indexOf(session);
        if (originalIndex !== -1) state.sessions.splice(originalIndex, 1);
        persist();
        renderSessions();
        toast("Đã xóa buổi học.");
      });

      row.append(stamp, info, remove);
      list.append(row);
    });
}

$("#addSession").addEventListener("click", () => $("#sessionModal").showModal());
$("#sessionForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#sessionName").value.trim();
  const date = $("#sessionDate").value;
  const time = $("#sessionTime").value;

  if (!name || !date || !time) {
    toast("Vui lòng nhập đầy đủ thông tin buổi học.");
    return;
  }
  if (state.sessions.length >= 200) {
    toast("Bạn đã đạt giới hạn 200 buổi học trên thiết bị này.");
    return;
  }
  state.sessions.push({ name: name.slice(0, 120), date, time });
  persist();
  renderSessions();
  $("#sessionModal").close();
  event.target.reset();
  toast("Đã lưu buổi học vào kế hoạch.");
});

function renderDocuments() {
  const list = $("#documentList");
  list.replaceChildren();

  if (!state.documents.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Chưa có tài liệu nào được thêm.";
    list.append(empty);
    return;
  }

  state.documents.forEach((doc) => {
    const row = document.createElement("div");
    row.className = "document-item";

    const icon = document.createElement("span");
    icon.className = "doc-icon";
    icon.textContent = "▤";

    const info = document.createElement("div");
    const name = document.createElement("b");
    name.textContent = doc.name;
    const meta = document.createElement("small");
    meta.textContent = doc.size + " · " + doc.type;
    info.append(name, meta);

    const remove = document.createElement("button");
    remove.className = "remove-item";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Xóa " + doc.name + " khỏi danh sách");
    remove.addEventListener("click", () => {
      const originalIndex = state.documents.indexOf(doc);
      if (originalIndex !== -1) state.documents.splice(originalIndex, 1);
      persist();
      renderDocuments();
      toast("Đã xóa tài liệu khỏi danh sách.");
    });

    row.append(icon, info, remove);
    list.append(row);
  });
}

$("#fileInput").addEventListener("change", (event) => {
  const files = [...event.target.files];
  let added = 0;
  files.forEach((file) => {
    if (state.documents.length >= 100) return;
    const type = file.name.includes(".") ? file.name.split(".").pop().toUpperCase() : "TỆP";
    const size = file.size < 1024 * 1024
      ? Math.max(1, Math.round(file.size / 1024)) + " KB"
      : (file.size / 1024 / 1024).toFixed(1) + " MB";
    const duplicate = state.documents.some((doc) => doc.name === file.name && doc.size === size && doc.type === type);
    if (duplicate) return;
    state.documents.push({ name: file.name.slice(0, 240), size, type });
    added++;
  });

  persist();
  renderDocuments();
  if (added) toast("Đã thêm " + added + " tài liệu vào danh sách trên thiết bị.");
  else if (files.length) toast("Không có tài liệu mới được thêm. Có thể danh sách đã đủ 100 mục.");
  event.target.value = "";
});

$("#completeLesson").addEventListener("click", () => {
  if (state.completed >= 5) return;
  state.completed++;
  persist();
  updateStats();
  toast("Đã cập nhật tiến độ học tập.");
});

renderSaved();
updateStats();
renderSessions();
renderDocuments();

/* SmartStudy profile and assessment history */
function renderProfile() {
  const name = state.profile.name || "Học viên";
  const grade = state.profile.grade || "Chưa cập nhật lớp học";
  if ($("#studentNameHeading")) $("#studentNameHeading").textContent = name + ".";
  if ($("#studentNameSmall")) $("#studentNameSmall").textContent = name;
  if ($("#studentGradeSmall")) $("#studentGradeSmall").textContent = grade === "Chưa cập nhật lớp học" ? "Hồ sơ trên thiết bị" : grade;
  if ($("#profileName")) $("#profileName").textContent = name;
  if ($("#profileGrade")) $("#profileGrade").textContent = grade;
  if ($("#profileAvatar")) $("#profileAvatar").textContent = [...name.trim()][0]?.toLocaleUpperCase("vi") || "H";
  if ($(".profile-shortcut")) $(".profile-shortcut").textContent = [...name.trim()][0]?.toLocaleUpperCase("vi") || "H";
}
function renderAttempts() {
  const list = $("#attemptList");
  if (!list) return;
  list.replaceChildren();
  $("#attemptCount").textContent = state.attempts.length + " lượt làm";
  if (!state.attempts.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "Chưa có kết quả. Hoàn thành bài kiểm tra đầu tiên để xem lịch sử.";
    list.append(empty);
    return;
  }
  state.attempts.forEach((attempt) => {
    const row = document.createElement("div");
    row.className = "attempt-row";
    const score = document.createElement("div");
    score.className = "attempt-score";
    score.textContent = attempt.score + "/" + attempt.total;
    const info = document.createElement("div");
    const title = document.createElement("b");
    title.textContent = "Bài kiểm tra kiến thức tổng hợp";
    const date = document.createElement("small");
    const parsed = new Date(attempt.date);
    date.textContent = Number.isNaN(parsed.getTime()) ? "Ngày không xác định" :
      new Intl.DateTimeFormat("vi-VN", { dateStyle: "medium", timeStyle: "short" }).format(parsed);
    info.append(title, date);
    row.append(score, info);
    list.append(row);
  });
}
$("#startExam")?.addEventListener("click", () => $("#startQuiz").click());
$("#editProfile")?.addEventListener("click", () => {
  $("#profileNameInput").value = state.profile.name || "";
  $("#profileGradeInput").value = state.profile.grade || "";
  $("#profileModal").showModal();
});
$("#profileForm")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = $("#profileNameInput").value.trim();
  const grade = $("#profileGradeInput").value.trim();
  if (!name) {
    toast("Vui lòng nhập tên hiển thị.");
    return;
  }
  state.profile = { name: name.slice(0, 40), grade: grade.slice(0, 30) };
  if (persist()) {
    renderProfile();
    $("#profileModal").close();
    toast("Đã cập nhật hồ sơ trên thiết bị.");
  }
});
renderProfile();
renderAttempts();
