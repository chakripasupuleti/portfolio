/* ---------- Projects data (confirmed facts only) ---------- */
const PROJECTS = [
  {
    title: "AI Content Reviewer",
    cat: ["ai"],
    icon: "fa-wand-magic-sparkles",
    tag: "Claude API · Internal NxtWave project",
    short: "An agent that checks aptitude questions against 25+ rules and catches mistakes humans miss.",
    metric: "F1 score 0.73 on the test set",
    problem: "Aptitude content needed to be checked against a long list of rules, and some mistakes were being missed.",
    built: [
      "Wrote the rules, prompts and the train and test sets. The Python code was written by Claude.",
      "Used separate train and test sets, with extra unseen mistakes in the test set.",
      "Added hallucination examples to the prompts and compared Claude, Gemini, GPT and Grok.",
      "Started with free API keys to prove the idea, then moved to the paid Claude API after stakeholders approved the budget."
    ],
    result: "The agent caught errors humans missed, such as he/she not matching the name, wrong units and wrong option mapping. When it missed something humans caught, I updated the prompts and the train and test sets.",
    chips: ["Claude API", "Python", "Prompt design", "Evaluation"]
  },
  {
    title: "Instructor Data Dashboard",
    cat: ["analytics", "ai"],
    icon: "fa-chart-column",
    tag: "Claude artifact · BigQuery · MS Teams",
    short: "A Claude artifact on BigQuery data, shared with 21 instructors through MS Teams.",
    metric: "Used by 21 instructors",
    problem: "Share instructor data with 21 instructors in a tool they already use.",
    built: [
      "Queried the data in BigQuery with SQL.",
      "Built the dashboard as a Claude artifact and shared it through MS Teams."
    ],
    result: "21 instructors get the data through MS Teams.",
    chips: ["BigQuery", "SQL", "Claude artifacts", "MS Teams"]
  },
  {
    title: "Daily Deviation Monitor",
    cat: ["automation", "analytics"],
    icon: "fa-bell",
    tag: "Claude scheduled task · BigQuery · Google Sheets",
    short: "A daily Claude task that reads BigQuery and flags deviations into a Google Sheet.",
    metric: "Runs every day, no manual checking",
    problem: "Deviations needed to be spotted every day without checking manually.",
    built: [
      "Set up a Claude scheduled task that runs daily.",
      "It reads data from BigQuery and writes the deviations into a Google Sheet."
    ],
    result: "Deviations are collected in one Google Sheet every day.",
    chips: ["Claude scheduled tasks", "BigQuery", "Google Sheets"]
  },
  {
    title: "Instructor Feedback Automation",
    cat: ["automation"],
    icon: "fa-gears",
    tag: "n8n · Google Apps Script",
    short: "Automated instructor feedback reporting across 34 instructors, 18 branches and 8 states.",
    metric: "About 3 hours down to about 30 minutes (~83%)",
    problem: "Instructor feedback reporting took about 3 hours each time.",
    built: [
      "Built the workflow with n8n and Google Apps Script.",
      "Covers 34 instructors across 18 branches in 8 states."
    ],
    result: "The same job now takes about 30 minutes, roughly 83% less time.",
    chips: ["n8n", "Google Apps Script", "Google Sheets"]
  },
  {
    title: "Multi-Campus Escalation System",
    cat: ["product", "automation"],
    icon: "fa-triangle-exclamation",
    tag: "Lovable · Supabase",
    short: "A role-based issue tracking app for 18 campuses that replaced WhatsApp tracking.",
    metric: "18 campuses on one system",
    problem: "Campus issues were being tracked on WhatsApp.",
    built: [
      "Built the app with Lovable and Supabase, with role-based access.",
      "Gave each campus one place to raise and follow issues."
    ],
    result: "Escalations moved from chat messages into a single tracked system.",
    chips: ["Lovable", "Supabase", "Role-based access"],
    link: "https://github.com/chakripasupuleti/esclating-system"
  },
  {
    title: "Apti Flashcards and Aptitude Playground",
    cat: ["product"],
    icon: "fa-clone",
    tag: "Product contribution · built on Vercel by the product team",
    short: "A daily flashcard practice feature for students, plus the Aptitude Playground used by around 1,000 students.",
    metric: "18 campuses · Playground used by ~1,000 students",
    problem: "Give students a simple daily way to practise aptitude.",
    built: [
      "Flashcards: 6 cards a day, students rate themselves, and the next question matches their difficulty.",
      "The pedagogy team set up FSRS for spacing. I proposed the formula hint.",
      "Checked adoption by comparing 500 students with and without the feature.",
      "The product team built both on Vercel."
    ],
    result: "Flashcards run across 18 campuses, and the Playground is used by around 1,000 students.",
    chips: ["Product thinking", "Content design", "Adoption tracking"]
  },
  {
    title: "Teachos: Instructor Demo Review",
    cat: ["ai"],
    icon: "fa-microphone-lines",
    tag: "ElevenLabs · Claude",
    short: "Turns instructor demo audio into a transcript and a scored report.",
    metric: "5 metrics × 5 sub-rubrics",
    problem: "Turn instructor demo recordings into structured feedback.",
    built: [
      "Compared transcription tools and chose ElevenLabs over Gemini and others, checking the output against an existing transcript.",
      "Wrote prompts for 5 metrics, each with 5 sub-rubrics, using few-shot examples and validation.",
      "Claude produces the final report from the transcript."
    ],
    result: "A demo recording becomes a transcript and a scored report.",
    chips: ["ElevenLabs", "Claude", "Few-shot prompting", "Rubric design"]
  },
  {
    title: "Trainer Onboarding Handbook",
    cat: ["product"],
    icon: "fa-book",
    tag: "Notion · Documentation",
    short: "A Notion handbook written for newly joined trainers.",
    metric: "One home for new-trainer information",
    problem: "Give newly joined trainers a guide to get started.",
    built: ["Wrote and organised the handbook in Notion for newly joined trainers."],
    result: "New trainers have one handbook to start from.",
    chips: ["Notion", "SOPs", "Documentation"]
  },
  {
    title: "Vrinda Store Annual Report",
    cat: ["analytics"],
    icon: "fa-store",
    tag: "Excel dashboard",
    short: "An Excel analytics dashboard with data cleaning and charts for store trends.",
    metric: "Cleaning, pivots and visuals in Excel",
    problem: "Turn raw store sales data into readable trends.",
    built: ["Cleaned the data and built an Excel dashboard to visualise store trends."],
    result: "An Excel dashboard of the store's annual trends.",
    chips: ["Excel", "Data cleaning", "Dashboards"],
    link: "https://github.com/chakripasupuleti/Vrinda-Store-Annual-Report-2022"
  },
  {
    title: "E-Commerce Sales Analysis",
    cat: ["analytics"],
    icon: "fa-cart-shopping",
    tag: "Excel analysis",
    short: "Walmart sales data analysed in Excel for trends, top products and customer behaviour.",
    metric: "Trends, top products, customer behaviour",
    problem: "Understand trends, top products and customer behaviour in the data.",
    built: ["Analysed Walmart data in Excel for trends, top products and customer behaviour."],
    result: "Findings on trends, top products and customer behaviour.",
    chips: ["Excel", "Analysis"],
    link: "https://github.com/chakripasupuleti/Ecommerce-Sales-Analysis"
  },
  {
    title: "Data Professional Survey Report",
    cat: ["analytics"],
    icon: "fa-chart-pie",
    tag: "Power BI",
    short: "A Power BI breakdown of a data professional survey, with insights and visuals.",
    metric: "Survey insights in Power BI",
    problem: "Break down a data professional survey into insights.",
    built: ["Used Power BI to break down the survey and present insights with visuals."],
    result: "A visual report of the survey findings.",
    chips: ["Power BI", "Data visualisation"],
    link: "https://github.com/chakripasupuleti/Data-Professional-Survey-Breakdown-Report"
  }
];

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- Theme (with safe storage) ---------- */
const root = document.documentElement;
const themeBtn = $('#themeToggle');
function setTheme(t) {
  root.setAttribute('data-theme', t);
  themeBtn.innerHTML = t === 'dark' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
  try { localStorage.setItem('theme', t); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved === 'light' ? 'light' : 'dark');
themeBtn.addEventListener('click', () => setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));

/* ---------- Mobile menu ---------- */
const navLinks = $('#navLinks');
$('#menuBtn').addEventListener('click', () => navLinks.classList.toggle('open'));
$$('#navLinks a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

/* ---------- Typed text ---------- */
const words = ['EdTech operations', 'AI-assisted tools', 'process automation', 'SQL and dashboards'];
const typedEl = $('#typed');
let wi = 0, ci = 0, del = false;
function typeLoop() {
  const w = words[wi];
  typedEl.textContent = w.slice(0, ci);
  if (!del && ci < w.length) { ci++; setTimeout(typeLoop, 80); }
  else if (!del) { del = true; setTimeout(typeLoop, 1400); }
  else if (ci > 0) { ci--; setTimeout(typeLoop, 40); }
  else { del = false; wi = (wi + 1) % words.length; setTimeout(typeLoop, 300); }
}
typeLoop();

/* ---------- Project cards ---------- */
const grid = $('#projectGrid');
function renderProjects(filter) {
  grid.innerHTML = '';
  PROJECTS.filter(p => filter === 'all' || p.cat.includes(filter)).forEach((p, i) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.style.animationDelay = (i * 60) + 'ms';
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="c-icon"><i class="fas ${p.icon}"></i></div>
      <h3>${p.title}</h3>
      <p>${p.short}</p>
      <div class="c-metric">${p.metric}</div>
      <div class="c-foot"><span class="badge">${p.cat[0]}</span><span class="more">View details <i class="fas fa-arrow-right"></i></span></div>`;
    card.addEventListener('click', () => openModal(p));
    card.addEventListener('keydown', e => { if (e.key === 'Enter') openModal(p); });
    grid.appendChild(card);
  });
}
renderProjects('all');
$$('#filters .f').forEach(b => b.addEventListener('click', () => {
  $$('#filters .f').forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  renderProjects(b.dataset.f);
}));

/* ---------- Modal ---------- */
const modal = $('#modal');
function openModal(p) {
  $('#mIcon').innerHTML = `<i class="fas ${p.icon}"></i>`;
  $('#mTitle').textContent = p.title;
  $('#mTag').textContent = p.tag;
  $('#mBody').innerHTML = `
    <h4>The problem</h4><p>${p.problem}</p>
    <h4>What I built</h4><ul>${p.built.map(b => `<li>${b}</li>`).join('')}</ul>
    <h4>Result</h4><p>${p.result}</p>`;
  $('#mChips').innerHTML = p.chips.map(c => `<span>${c}</span>`).join('');
  $('#mLink').innerHTML = p.link ? `<a class="btn primary" href="${p.link}" target="_blank" rel="noopener"><i class="fab fa-github"></i> View on GitHub</a>` : '';
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
$('#modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ---------- Scroll reveal and counters ---------- */
function countUp(el) {
  const target = +el.dataset.count, suffix = el.dataset.suffix || '';
  const start = performance.now(), dur = 1400;
  (function tick(now) {
    const t = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3))) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  })(start);
}
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in');
    const n = $('.num', en.target);
    if (n && !n.dataset.done) { n.dataset.done = 1; countUp(n); }
    io.unobserve(en.target);
  });
}, { threshold: 0.15 });
$$('.reveal').forEach(el => io.observe(el));

/* ---------- Scroll progress and active nav ---------- */
const bar = $('#progress');
const links = $$('#navLinks a');
const secs = links.map(a => $(a.getAttribute('href')));
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
  const y = window.scrollY + 140;
  secs.forEach((s, i) => { if (s) links[i].classList.toggle('active', s.offsetTop <= y && s.offsetTop + s.offsetHeight > y); });
}, { passive: true });

$('#year').textContent = new Date().getFullYear();
