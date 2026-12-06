const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const STORAGE = "elan-academy-v1";
const DEFAULT_STATE = { completed: 0, sessions: [], documents: [], dark: false };

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE) || "null");
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return { ...DEFAULT_STATE };
    return {
      completed: Number.isFinite(Number(saved.completed)) ? Math.max(0, Math.min(5, Math.floor(Number(saved.completed)))) : 0,
      sessions: Array.isArray(saved.sessions) ? saved.sessions.filter((item) =>
        item && typeof item.name === "string" && typeof item.date === "string" && typeof item.time === "string"
      ) : [],
      documents: Array.isArray(saved.documents) ? saved.documents.filter((item) =>
        item && typeof item.name === "string" && typeof item.size === "string" && typeof item.type === "string"
      ) : [],
      dark: saved.dark === true
    };
  } catch (error) {
    console.warn("Không thể đọc dữ liệu SmartStudy đã lưu:", error);
    return { ...DEFAULT_STATE };
  }
}

const state = loadState();

function persist() {
  try {
    localStorage.setItem(STORAGE, JSON.stringify(state));
  } catch (error) {
    console.warn("Không thể lưu dữ liệu SmartStudy:", error);
    toast("Không thể lưu dữ liệu. Hãy kiểm tra dung lượng trình duyệt.");
  }
}

function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2400);
}

function updateStats() {
  const percent = Math.min(100, Math.round(state.completed / 5 * 100));
  $("#progressValue").textContent = percent + "%";
  $("#progressBar").style.width = percent + "%";
  $("#lessonCount").textContent = state.completed;
  $("#bigProgress").textContent = percent + "%";
  $("#goalCaption").textContent = state.completed >= 5
    ? "Đã hoàn thành mục tiêu tuần"
    : "Còn " + (5 - state.completed) + " bài học để đạt mục tiêu";
  persist();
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

$("#menuButton").addEventListener("click", () => $("#sidebar").classList.toggle("open"));

$$(".nav-link").forEach((link) => link.addEventListener("click", () => {
  $$(".nav-link").forEach((item) => item.classList.remove("active"));
  link.classList.add("active");
  $("#sidebar").classList.remove("open");
}));

const search = $("#globalSearch");
search.addEventListener("input", () => {
  const query = search.value.trim().toLocaleLowerCase("vi");
  let found = 0;

  $$(".course-card").forEach((card) => {
    const searchableText = (card.innerText + " " + (card.dataset.search || "")).toLocaleLowerCase("vi");
    const matches = searchableText.includes(query);
    card.hidden = Boolean(query) && !matches;
    if (matches) found++;
  });

  if (query && found === 0) toast("Không tìm thấy môn học phù hợp.");
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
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
});

$("#quizModal").addEventListener("close", () => {
  $("#quizNext").hidden = false;
});

function renderSessions() {
  const list = $("#scheduleList");
  list.replaceChildren();

  if (!state.sessions.length) {
    list.innerHTML = '<div class="empty-state">Chưa có lịch học. Hãy thêm buổi học đầu tiên.</div>';
    return;
  }

  [...state.sessions]
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
    .forEach((session) => {
      const row = document.createElement("div");
      row.className = "schedule-item";

      const date = new Date(session.date + "T00:00:00");
      const stamp = document.createElement("div");
      stamp.className = "schedule-date";
      stamp.textContent = Number.isNaN(date.getTime())
        ? "—"
        : new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit" }).format(date);

      const info = document.createElement("div");
      const name = document.createElement("b");
      name.textContent = session.name;
      const time = document.createElement("small");
      const weekday = Number.isNaN(date.getTime())
        ? "Ngày chưa xác định"
        : new Intl.DateTimeFormat("vi-VN", { weekday: "short" }).format(date);
      time.textContent = weekday + " · " + session.time;
      info.append(name, time);

      const remove = document.createElement("button");
      remove.className = "remove-item";
      remove.type = "button";
      remove.textContent = "×";
      remove.setAttribute("aria-label", "Xóa buổi học");
      remove.addEventListener("click", () => {
        const originalIndex = state.sessions.indexOf(session);
        if (originalIndex !== -1) state.sessions.splice(originalIndex, 1);
        persist();
        renderSessions();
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

  state.sessions.push({ name, date, time });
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
    list.innerHTML = '<div class="empty-state">Chưa có tài liệu nào được thêm.</div>';
    return;
  }

  state.documents.forEach((doc, index) => {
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
    remove.setAttribute("aria-label", "Xóa khỏi danh sách");
    remove.addEventListener("click", () => {
      state.documents.splice(index, 1);
      persist();
      renderDocuments();
    });

    row.append(icon, info, remove);
    list.append(row);
  });
}

$("#fileInput").addEventListener("change", (event) => {
  const files = [...event.target.files];

  files.forEach((file) => {
    state.documents.push({
      name: file.name,
      size: file.size < 1024 * 1024
        ? Math.max(1, Math.round(file.size / 1024)) + " KB"
        : (file.size / 1024 / 1024).toFixed(1) + " MB",
      type: file.name.includes(".") ? file.name.split(".").pop().toUpperCase() : "TỆP"
    });
  });

  persist();
  renderDocuments();
  if (files.length) toast("Đã thêm " + files.length + " tài liệu vào danh sách trên thiết bị.");
  event.target.value = "";
});

updateStats();
renderSessions();
renderDocuments();
