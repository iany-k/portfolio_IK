/* ===== Dados ===== */
let inView = false;
const GITHUB = "https://github.com/iany-k";

const stacks = [
  { icon: "terminal", name: "Python" }, { icon: "database", name: "SQL" },
  { icon: "code", name: "JavaScript" }, { icon: "code", name: "C" },
  { icon: "server", name: "APIs" }, { icon: "bot", name: "OpenAI API" },
  { icon: "workflow", name: "PyAutoGUI" }, { icon: "github", name: "Git & GitHub" },
  { icon: "code", name: "HTML" }, { icon: "code", name: "CSS" },
];

const skills = [
  { name: "Python", level: 70, label: "Intermediário", cat: "Linguagens" },
  { name: "SQL", level: 65, label: "Intermediário", cat: "Linguagens" },
  { name: "JavaScript", level: 45, label: "Em prática", cat: "Linguagens" },
  { name: "C", level: 40, label: "Básico", cat: "Linguagens" },
  { name: "HTML & CSS", level: 60, label: "Em prática", cat: "Web" },
  { name: "APIs REST", level: 55, label: "Em prática", cat: "Back-end" },
  { name: "Automação (PyAutoGUI)", level: 70, label: "Intermediário", cat: "Back-end" },
  { name: "Análise de Dados", level: 55, label: "Em prática", cat: "Dados & IA" },
  { name: "Agentes de IA", level: 60, label: "Em prática", cat: "Dados & IA" },
  { name: "Machine Learning", level: 35, label: "Fundamentos", cat: "Dados & IA" },
  { name: "Lógica de Programação", level: 75, label: "Avançando", cat: "Base" },
  { name: "Inglês (B2)", level: 70, label: "Intermediário", cat: "Base" },
];

const projects = [
  { n: "01", title: "API de Gerenciamento de Dados", tags: ["Python", "API", "Back-end"], desc: "API em Python para manipulação e gerenciamento de dados, com organização e estruturação de informações." },
  { n: "02", title: "Chatbot com IA", tags: ["Python", "OpenAI", "ML"], desc: "Chatbot integrado à API do ChatGPT, gerando respostas automatizadas com conceitos de IA e Machine Learning." },
  { n: "03", title: "Banco de Dados de Mercado", tags: ["SQL", "Modelagem"], desc: "Modelagem e relacionamento de tabelas com cadastro de produtos e clientes em cenário simulado." },
  { n: "04", title: "Automação de Tarefas", tags: ["Python", "PyAutoGUI"], desc: "Scripts que automatizam tarefas repetitivas, economizando tempo e reduzindo erros." },
  { n: "05", title: "TCC — Ética em IA", tags: ["Pesquisa", "IA"], desc: "Impactos sociais e éticos da IA, futuro do trabalho e mitigação de vieses em chatbots." },
];

const timeline = [
  { when: "2026 — 2029", title: "Tecnólogo em Análise e Desenvolvimento de Sistemas", where: "FATEC-SP · cursando" },
  { when: "Em andamento", title: "Python Impressionador", where: "Hashtag Treinamentos" },
  { when: "2025", title: "Ensino Médio Completo", where: "Colégio Dom Bosco" },
  { when: "2024", title: "Técnico em Informática para Internet", where: "Dom Bosco · HTML, JS, CSS, SQL" },
  { when: "Certificações", title: "Back-end, Front-end, Python p/ Dados, SO, Lógica", where: "Alura · CISCO · Trybe" },
];

const contacts = [
  { icon: "mail", label: "ianykelly86@gmail.com", href: "mailto:ianykelly86@gmail.com" },
  { icon: "phone", label: "(11) 97034-7139", href: "https://wa.me/5511970347139" },
  { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/iany-kelly-alves-dos-santos/" },
  { icon: "github", label: "github.com/iany-k", href: GITHUB },
  { icon: "mappin", label: "São Paulo / SP", href: null },
];

/* ===== Ícones (SVG) ===== */
const ICONS = {
  terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  server: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
  bot: '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  workflow: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
  github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
  mappin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  cap: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
};

function icon(name, cls) {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ""}</svg>`;
}

/* ===== Render: Stacks ===== */
document.getElementById("stacks-grid").innerHTML = stacks
  .map((s) => `<div class="stack-tile">${icon(s.icon, "icon")}<span>${s.name}</span></div>`)
  .join("");

/* ===== Render: Habilidades ===== */
const filtersEl = document.getElementById("filters");
const skillsEl = document.getElementById("skills-grid");
const cats = ["Todas", ...new Set(skills.map((s) => s.cat))];

function renderSkills(cat) {
  skillsEl.innerHTML = skills
    .filter((s) => cat === "Todas" || s.cat === cat)
    .map(
      (s) => `
      <div class="skill-card">
        <div class="skill-head">
          <span class="skill-name">${s.name}</span>
          <span class="skill-meta"><span class="skill-label">${s.label}</span><span class="skill-pct">${s.level}%</span></span>
        </div>
        <div class="bar"><div class="bar-fill" data-level="${s.level}"></div></div>
      </div>`
    )
    .join("");
  animateBars();
}

filtersEl.innerHTML = cats
  .map((c, i) => `<button class="filter${i === 0 ? " active" : ""}" data-cat="${c}">${c}</button>`)
  .join("");
filtersEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  filtersEl.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderSkills(btn.dataset.cat);
});
renderSkills("Todas");

/* Barras animam quando a seção entra na tela */
const barObserver = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting) {
      inView = true;
      animateBars();
      barObserver.disconnect();
    }
  },
  { threshold: 0.2 }
);
barObserver.observe(document.getElementById("habilidades"));

function animateBars() {
  if (!inView) return;
  document.querySelectorAll(".bar-fill").forEach((el) => {
    requestAnimationFrame(() => { el.style.width = el.dataset.level + "%"; });
  });
}

/* ===== Render: Projetos ===== */
document.getElementById("projects-grid").innerHTML = projects
  .map(
    (p) => `
    <a href="${GITHUB}" target="_blank" rel="noreferrer" class="project-card reveal">
      <div class="project-top"><span class="project-n">${p.n}</span><span class="arrow">↗</span></div>
      <h3 class="project-title">${p.title}</h3>
      <p class="project-desc">${p.desc}</p>
      <div class="project-tags">${p.tags.map((t) => `<span class="badge">${t}</span>`).join("")}</div>
    </a>`
  )
  .join("");

/* ===== Render: Formação ===== */
document.getElementById("timeline").innerHTML = timeline
  .map(
    (t) => `
    <li class="tl-item">
      <p class="tl-when">${t.when}</p>
      <p class="tl-title">${icon("cap", "")}${t.title}</p>
      <p class="tl-where">${t.where}</p>
    </li>`
  )
  .join("");

/* ===== Render: Contato ===== */
document.getElementById("contact-grid").innerHTML = contacts
  .map((c) =>
    c.href
      ? `<a class="contact-item" href="${c.href}" target="_blank" rel="noreferrer">${icon(c.icon, "icon")}<span>${c.label}</span></a>`
      : `<div class="contact-item">${icon(c.icon, "icon")}<span>${c.label}</span></div>`
  )
  .join("");

/* ===== Efeito de digitação ===== */
const words = ["back-end developer", "python lover", "apis & dados", "agentes de IA"];
const typedEl = document.getElementById("typed");
let w = 0, i = 0, deleting = false;
setInterval(() => {
  const word = words[w] ?? "";
  i += deleting ? -1 : 1;
  typedEl.textContent = word.slice(0, i);
  if (!deleting && i >= word.length + 8) deleting = true;
  if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; }
}, 90);

/* ===== Animação de entrada (reveal) ao rolar ===== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        revealObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));