/* ===================================================
   PORTFOLIO — Nandito Adrian Reswara
   script.js
   =================================================== */

// ===== SELECTORS =====
const pages    = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll(".nav-link");
const hamburger   = document.getElementById("hamburger");
const mobileMenu  = document.getElementById("mobileMenu");
const mobLinks    = document.querySelectorAll(".mob-link");

// ===== ROUTING =====
function showPage(pageId) {
  pages.forEach(p => p.classList.remove("active"));
  navLinks.forEach(a => a.classList.remove("active"));

  const target = document.getElementById(pageId);
  if (target) target.classList.add("active");

  const activeLink = document.querySelector(`.nav-link[data-page="${pageId}"]`);
  if (activeLink) activeLink.classList.add("active");

  // Close mobile menu
  mobileMenu.classList.remove("open");

  // Run page-specific effects
  if (pageId === "about")     initSkillBars();
}

function handleRouting() {
  const hash = window.location.hash.replace("#", "") || "home";
  showPage(hash);
  window.scrollTo(0, 0);
}

// Nav link clicks
navLinks.forEach(link => {
  link.addEventListener("click", e => {
    const page = link.getAttribute("data-page");
    if (page) {
      e.preventDefault();
      window.location.hash = page;
    }
  });
});

// Mobile link clicks
mobLinks.forEach(link => {
  link.addEventListener("click", e => {
    const page = link.getAttribute("data-page");
    if (page) {
      e.preventDefault();
      window.location.hash = page;
    }
  });
});

window.addEventListener("load", handleRouting);
window.addEventListener("hashchange", handleRouting);

// Hero contact button
document.querySelector(".btn-outline.nav-link")?.addEventListener("click", e => {
  e.preventDefault();
  window.location.hash = "contact";
});

// ===== HAMBURGER =====
hamburger.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

// ===== THEME TOGGLE (3 modes: pagi → sore → malam) =====
const themeBtn   = document.getElementById("themeToggle");
const themeIcon  = themeBtn.querySelector(".theme-icon");
const themeLabel = themeBtn.querySelector(".theme-label");

const themes = [
  { name: "pagi",   icon: "☀️",  label: "Pagi",  body: [] },
  { name: "sore",   icon: "🌅",  label: "Sore",  body: ["sunset"] },
  { name: "malam",  icon: "🌙",  label: "Malam", body: ["dark"] },
];

let currentTheme = 0;

function applyTheme(index) {
  const t = themes[index];
  // Remove all theme classes
  document.body.classList.remove("sunset", "dark");
  // Apply new ones
  t.body.forEach(cls => document.body.classList.add(cls));
  // Update button
  themeIcon.textContent  = t.icon;
  themeLabel.textContent = t.label;
  // Save
  localStorage.setItem("theme", t.name);
  currentTheme = index;
}

function loadTheme() {
  const saved = localStorage.getItem("theme") || "pagi";
  const idx   = themes.findIndex(t => t.name === saved);
  applyTheme(idx >= 0 ? idx : 0);
}

themeBtn.addEventListener("click", () => {
  applyTheme((currentTheme + 1) % themes.length);
});

loadTheme();

// ===== SKILL BARS =====
let skillsAnimated = false;

function initSkillBars() {
  if (skillsAnimated) return;
  skillsAnimated = true;

  const fills = document.querySelectorAll(".skill-fill");
  // Small delay so CSS transition is visible
  requestAnimationFrame(() => {
    fills.forEach((el, i) => {
      setTimeout(() => {
        el.style.width = el.getAttribute("data-w") + "%";
      }, i * 60);
    });
  });
}

// ===== COPY TO CLIPBOARD =====
function copyText(id) {
  const el = document.getElementById(id);
  if (!el) return;

  navigator.clipboard.writeText(el.innerText).then(() => {
    showToast("Copied!");
  }).catch(() => {
    // Fallback for older browsers
    const range = document.createRange();
    range.selectNode(el);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    document.execCommand("copy");
    window.getSelection().removeAllRanges();
    showToast("Copied!");
  });
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

// ===== PROJECT DATA =====
const projects = [
  {
    title: "Antrian Farmasi BPJS",
    cat: "UI/UX Design",
    desc: "A UI/UX design project for hospital pharmacy queue system that allows patients to track the status of their prescriptions in real time. The design focuses on providing clear queue updates, reducing waiting uncertainty, and improving the overall patient experience during the medication pickup process.",
    images: ["assets/Desain Status Farmasi 1.jpg", "assets/Desain Status Farmasi.jpg"],
    tools: ["Figma"]
  },
  {
    title: "Informasi Kamar Rawat Inap",
    cat: "UI/UX Design",
    desc: "A UI/UX design project that provides real-time information on inpatient bed availability across hospital units. The interface displays total beds occupied beds, room classes, occupancy per class, and patient gender distribution, helping staff and patient access clear and structured inpatient room information.",
    images: ["assets/IKRI 1.png", "assets/IKRI 2.jpg", "assets/IKRI 3.png", "assets/informasi_kamar_ranap_collage.jpeg"],
    tools: ["Figma"]
  },
  {
    title: "Supervisi Unit HD",
    cat: "Business Analysis · UI/UX Design",
    desc: "A system feature designed to digitize patient condition monitoring in the hemodialysis unit. Previously recorded manually in spreadsheets, in the future integrates supervision forms into the hospital information system to improve usability, data consistency, and operational efficiency. In this project I was involved in requirement gathering, BRD development, ERD design, and UI/UX design.",
    images: ["assets/HD 1.png", "assets/HD 2.png", "assets/HD 3.png"],
    tools: ["Google Docs", "Visual Paradigm", "Figma"]
  },
  {
    title: "Public Training Unit SDM",
    cat: "Business Analysis · UI/UX Design",
    desc: "A web-based training management application designed to streamline end-to-end training processes within the HR unit. This project covers the full workflow, including training submission, aproval, document management, and status tracking. I was involved in requirement gathering with users, business process analysis, BRD development, flowchart and ERD design, as well as UI/UX design to ensure the system is structured, efficient, and user-friendly.",
    images: ["assets/SDM 1.png", "assets/SDM 2.png", "assets/SDM 3.png"],
    tools: ["Google Docs", "Draw.io", "Visual Paradigm", "Figma", "Google Sheets"]
  },
  {
    title: "Pemesanan Makan Unit Gizi",
    cat: "Business Analysis · UI/UX Design",
    desc: "A tablet-based food ordering application designed to support the inpatient meal program managed by the hospital nutrition unit. The application is used by nutrition attendants to collect patient meal orders directly in each ward for breakfast, lunch, dinner, and supper. Key features include a menu with two meal options, an order list to manage patient requests, and user profile, aiming to streamline the ordering process and reduce manual coordinations.",
    images: ["assets/Gizi 1.png", "assets/Gizi 2.png", "assets/Gizi 3.png"],
    tools: ["Google Docs", "Draw.io", "Figma"]
  }
];

let currentProject = 0;
let currentSlide   = 0;

function openModal(index) {
  const p = projects[index];
  currentProject = index;
  currentSlide   = 0;

  document.getElementById("modalCat").textContent   = p.cat;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalDesc").textContent  = p.desc;
  document.getElementById("modalImage").src         = p.images[0];
  document.getElementById("modalImage").alt         = p.title;
  
  const toolsEl = document.getElementById("modalTools");
  toolsEl.innerHTML = p.tools.map(t => `<span>${t}</span>`).join("");
  
  updateSliderCounter();

  document.getElementById("projectModal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("projectModal").classList.remove("open");
  document.body.style.overflow = "";
}

function handleOverlayClick(e) {
  if (e.target === document.getElementById("projectModal")) closeModal();
}

function updateSliderCounter() {
  const total = projects[currentProject].images.length;
  document.getElementById("slideNum").textContent   = currentSlide + 1;
  document.getElementById("slideTotal").textContent = total;
}

function nextSlide() {
  const imgs = projects[currentProject].images;
  currentSlide = (currentSlide + 1) % imgs.length;
  document.getElementById("modalImage").src = imgs[currentSlide];
  updateSliderCounter();
}

function prevSlide() {
  const imgs = projects[currentProject].images;
  currentSlide = (currentSlide - 1 + imgs.length) % imgs.length;
  document.getElementById("modalImage").src = imgs[currentSlide];
  updateSliderCounter();
}

// Close modal on Escape key
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});