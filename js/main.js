// ============================================================
// Utilities
// ============================================================
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ============================================================
// Canvas background — amber dot matrix (status board)
// Dots form a regular grid; random ones flare and fade,
// like pings returning on a network monitoring display.
// ============================================================
function initCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let dots = [], raf;
  const SPACING = 38;

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    buildDots();
  }

  function buildDots() {
    dots = [];
    const cols = Math.ceil(canvas.width  / SPACING) + 1;
    const rows = Math.ceil(canvas.height / SPACING) + 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const base = Math.random() * 0.055 + 0.01;
        dots.push({ x: c * SPACING, y: r * SPACING, a: base, target: base, speed: Math.random() * 0.025 + 0.008 });
      }
    }
  }

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dots.forEach(d => {
      if (Math.random() < 0.0015) {
        // Occasional flare: most stay dim, a few flash bright
        d.target = Math.random() < 0.07
          ? Math.random() * 0.45 + 0.30  // rare bright ping
          : Math.random() * 0.055 + 0.008; // return to dim
      }
      d.a += (d.target - d.a) * d.speed;
      ctx.beginPath();
      ctx.arc(d.x, d.y, 1.2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(240,163,10,${d.a})`;
      ctx.fill();
    });
    raf = requestAnimationFrame(frame);
  }

  resize(); frame();

  const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); resize(); frame(); });
  ro.observe(canvas.parentElement);
}

// ============================================================
// Terminal animation
// ============================================================
const SEQUENCES = [
  {
    cmd: 'gcloud container clusters list',
    lines: [
      { t: 'NAME         LOCATION    STATUS   NODES', c: 't-out' },
      { t: 'gke-prod     europe-w1   RUNNING  6',     c: 't-ok'  },
      { t: 'gke-staging  europe-w1   RUNNING  3',     c: 't-ok'  },
    ]
  },
  {
    cmd: 'kubectl get pods -n production',
    lines: [
      { t: 'NAME                   READY   STATUS    RESTARTS', c: 't-out' },
      { t: 'api-7d6f9b-xvk2p       1/1     Running   0',        c: 't-ok'  },
      { t: 'worker-5c8b4d-9qrtn    1/1     Running   0',        c: 't-ok'  },
      { t: 'gateway-6fb2c-lm4wz    1/1     Running   0',        c: 't-ok'  },
    ]
  },
  {
    cmd: 'terraform plan -target=aws_organizations_account',
    lines: [
      { t: '  Refreshing state…',              c: 't-out' },
      { t: '+ aws_organizations_account.dev',  c: 't-ok'  },
      { t: '  Plan: 1 to add, 0 to destroy',   c: 't-out' },
      { t: '✓ No breaking changes detected',   c: 't-ok'  },
    ]
  },
  {
    cmd: 'curl -s spotter.local/masivas | jq .masivas',
    lines: [
      { t: '[{ "codigo_postal": "28005",',      c: 't-out' },
      { t: '   "tipo": "fibra", "incidencias": 30 }]', c: 't-out' },
      { t: '⚠ CaidaMasiva → alerta enviada por SES', c: 't-ok'  },
    ]
  },
  {
    cmd: 'az account show --query name',
    lines: [
      { t: '"lab-sandbox"',          c: 't-ok'  },
      { t: '> AZ-900 certified',     c: 't-inf' },
    ]
  },
  {
    cmd: './portfolio --interactive',
    lines: [
      { t: 'iniciando modo interactivo…',              c: 't-out' },
      { t: '→ pulsa / o haz clic aquí para probarlo',   c: 't-inf' },
    ]
  },
];

let seqIdx = 0;

async function runTerminal() {
  const cmdEl    = document.getElementById('tCmd');
  const outputEl = document.getElementById('tOutput');
  const cursorEl = document.getElementById('tCursor');
  if (!cmdEl) return;

  while (true) {
    const seq = SEQUENCES[seqIdx % SEQUENCES.length];
    seqIdx++;

    // Type command
    for (const ch of seq.cmd) {
      cmdEl.textContent += ch;
      await sleep(62);
    }
    cursorEl.style.display = 'none';
    await sleep(380);

    // Output lines
    for (const { t, c } of seq.lines) {
      await sleep(160);
      const div = document.createElement('div');
      div.className = c;
      div.textContent = t;
      outputEl.appendChild(div);
    }

    await sleep(2800);

    // Fade & clear
    outputEl.style.transition = 'opacity .35s';
    outputEl.style.opacity = '0';
    await sleep(360);
    cmdEl.textContent = '';
    outputEl.innerHTML = '';
    outputEl.style.opacity = '1';
    cursorEl.style.display = 'inline';
    await sleep(500);
  }
}

// ============================================================
// Hero role rotator
// ============================================================
const ROLES = ['Cloud Engineer', 'GCP · Kubernetes', 'Terraform · IaC', 'CI/CD · Jenkins', 'Azure · AZ-900', 'AWS · S3 · Orgs', 'AWS · CloudFront'];
let roleIdx = 0;

async function rotateRole() {
  const el = document.getElementById('heroRole');
  if (!el) return;
  while (true) {
    await sleep(3200);
    el.style.opacity = '0';
    el.style.transform = 'translateY(-7px)';
    await sleep(300);
    roleIdx = (roleIdx + 1) % ROLES.length;
    el.textContent = ROLES[roleIdx];
    el.style.opacity = '1';
    el.style.transform = 'none';
  }
}

// ============================================================
// Navigation
// ============================================================
function initNav() {
  const nav    = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  toggle?.addEventListener('click', () => links.classList.toggle('open'));
  links?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
}

// ============================================================
// Scroll-reveal (fade-in)
// ============================================================
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: .1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => io.observe(el));
}

// ============================================================
// Counter animation
// ============================================================
function initCounters() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el     = e.target;
      const target = parseInt(el.dataset.target);
      const suffix = el.dataset.suffix ?? '+';
      const dur    = 1400;
      const step   = target / (dur / 16);
      let cur = 0;
      const tick = () => {
        cur = Math.min(cur + step, target);
        el.textContent = Math.floor(cur) + (cur >= target ? suffix : '');
        if (cur < target) requestAnimationFrame(tick);
      };
      tick();
      io.unobserve(el);
    });
  }, { threshold: .5 });

  document.querySelectorAll('.stat-val[data-target]').forEach(el => io.observe(el));
}

// ============================================================
// Theme toggle
// ============================================================
const THEME_COLORS = { dark: '#09090f', light: '#f3f3f9' };

function syncThemeColorTag(theme) {
  document.getElementById('themeColorTag')?.setAttribute('content', THEME_COLORS[theme]);
}

function initTheme() {
  const saved = localStorage.getItem('cc-theme') || 'dark';
  document.documentElement.dataset.theme = saved;
  updateThemeIcon(saved);
  syncThemeColorTag(saved);

  document.getElementById('themeToggle')?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('cc-theme', next);
    updateThemeIcon(next);
    syncThemeColorTag(next);
  });
}

function updateThemeIcon(theme) {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  if (theme === 'dark') {
    btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>`;
  } else {
    btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
    </svg>`;
  }
}

// ============================================================
// Contact form (demo feedback)
// ============================================================
function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const TO = 'cclementerentero@gmail.com';
  // To send without leaving the page, put a Formspree endpoint in the
  // form's data-endpoint attribute (https://formspree.io/f/xxxx).
  const endpoint = form.dataset.endpoint;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn  = form.querySelector('button[type="submit"]');
    const span = btn.querySelector('[data-i18n]');
    const orig = span.textContent;
    const show = (key, fallback) => { span.textContent = window.t?.(key) || fallback; };
    const data = Object.fromEntries(new FormData(form));
    btn.disabled = true;

    if (endpoint) {
      show('contact.form.sending', 'Enviando…');
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: new FormData(form),
        });
        if (!res.ok) throw new Error(res.status);
        show('contact.form.sent', '✓ Mensaje enviado');
        form.reset();
      } catch {
        show('contact.form.error', 'No se pudo enviar. Escríbeme a ' + TO);
      }
    } else {
      // No backend: open the visitor's email app with the message ready
      const subject = `Portfolio — ${data.name}`;
      const body = `${data.message}\n\n— ${data.name} (${data.email})`;
      window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      show('contact.form.opening', 'Abriendo tu correo…');
    }

    await sleep(4000);
    span.textContent = orig;
    btn.disabled = false;
  });
}

// ============================================================
// Skill bars — animate on scroll into view
// ============================================================
function initSkillBars() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('.metric-fill').forEach(bar => bar.classList.add('animated'));
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.metrics-panel').forEach(el => io.observe(el));
}

// ============================================================
// Hero terminal → opens the interactive command palette
// ============================================================
function initHeroTerminalLink() {
  const term = document.querySelector('.bento-term .terminal');
  term?.addEventListener('click', () => {
    document.getElementById('cmdkTrigger')?.click();
  });
}

// ============================================================
// Command palette — interactive terminal navigation
// ============================================================
const CMDK_COMMANDS = [
  { n: '1', id: 'about',      run: () => cmdkGo('#about') },
  { n: '2', id: 'skills',     run: () => cmdkGo('#skills') },
  { n: '3', id: 'experience', run: () => cmdkGo('#experience') },
  { n: '4', id: 'education',  run: () => cmdkGo('#education') },
  { n: '5', id: 'projects',   run: () => cmdkGo('#projects') },
  { n: '6', id: 'certs', aliases: ['certifications', 'certificaciones'], run: () => cmdkGo('#certifications') },
  { n: '7', id: 'contact',    run: () => cmdkGo('#contact') },
  { n: '8', id: 'cv',         run: () => cmdkDownloadCV() },
  { id: 'github',   run: () => cmdkOpen('https://github.com/ccleren') },
  { id: 'linkedin', run: () => cmdkOpen('https://www.linkedin.com/in/carmen-clemente-rentero/') },
  { id: 'email',    run: () => cmdkOpen('mailto:cclementerentero@gmail.com', false) },
  { id: 'theme',    run: () => cmdkToggleTheme() },
  { id: 'lang', aliases: ['es', 'en'], run: () => cmdkToggleLang() },
  { id: 'whoami',   run: () => cmdkPrint(window.t?.('cmdk.out.whoami'), 't-out') },
  { id: 'clear', aliases: ['cls'], run: () => { document.getElementById('cmdkLog').innerHTML = ''; } },
  { id: 'help', aliases: ['cmds', '?'], run: () => cmdkPrintHelp() },
];

function cmdkGo(hash) {
  cmdkClosePalette();
  document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function cmdkOpen(url, newTab = true) {
  cmdkPrint(window.t?.(`cmdk.out.${url.startsWith('mailto') ? 'email' : url.includes('github') ? 'github' : 'linkedin'}`), 't-out');
  setTimeout(() => {
    if (newTab) window.open(url, '_blank', 'noopener');
    else window.location.href = url;
  }, 300);
}
function cmdkDownloadCV() {
  cmdkPrint(window.t?.('cmdk.out.cv'), 't-out');
  document.querySelector('a[download]')?.click();
}
function cmdkToggleTheme() {
  document.getElementById('themeToggle')?.click();
  const theme = document.documentElement.dataset.theme;
  cmdkPrint(`${window.t?.('cmdk.out.theme')} ${theme}`, 't-ok');
}
function cmdkToggleLang() {
  document.getElementById('langToggle')?.click();
  cmdkPrint(`${window.t?.('cmdk.out.lang')} ${document.documentElement.lang}`, 't-ok');
}
function cmdkPrint(text, cls = 't-out') {
  const log = document.getElementById('cmdkLog');
  if (!log || !text) return;
  const div = document.createElement('div');
  div.className = cls;
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}
function cmdkPrintHelp() {
  const log = document.getElementById('cmdkLog');
  if (!log) return;
  cmdkPrint(window.t?.('cmdk.helphead'), 't-out');
  CMDK_COMMANDS.forEach(c => {
    const row = document.createElement('div');
    row.className = 'cmdk-row';
    row.innerHTML = `<span class="cmdk-num">${c.n ?? ''}</span><span class="cmdk-id">${c.id}</span><span class="cmdk-desc">${window.t?.(`cmdk.cmd.${c.id}`) ?? ''}</span>`;
    log.appendChild(row);
  });
  log.scrollTop = log.scrollHeight;
}
function cmdkEcho(text) {
  const log = document.getElementById('cmdkLog');
  if (!log) return;
  const line = document.createElement('div');
  line.className = 't-line';
  line.innerHTML = `<span class="t-prompt">$&nbsp;</span><span>${text}</span>`;
  log.appendChild(line);
  log.scrollTop = log.scrollHeight;
}

let cmdkHistory = [];
let cmdkHistoryIdx = -1;

function cmdkClosePalette() {
  const box = document.getElementById('cmdk');
  if (!box || box.hidden) return;
  box.hidden = true;
  document.body.style.overflow = '';
}

function initCommandPalette() {
  const box     = document.getElementById('cmdk');
  const trigger = document.getElementById('cmdkTrigger');
  const close   = document.getElementById('cmdkClose');
  const input   = document.getElementById('cmdkInput');
  if (!box) return;

  function open() {
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    if (!document.getElementById('cmdkLog').dataset.greeted) {
      cmdkPrint(window.t?.('cmdk.welcome'), 't-out');
      cmdkPrintHelp();
      document.getElementById('cmdkLog').dataset.greeted = '1';
    }
    input.value = '';
    input.focus();
  }

  trigger?.addEventListener('click', open);
  close?.addEventListener('click', cmdkClosePalette);
  box.addEventListener('click', e => { if (e.target === box) cmdkClosePalette(); });

  document.addEventListener('keydown', e => {
    const typing = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName) && document.activeElement !== input;
    if (!box.hidden && e.key === 'Escape') { cmdkClosePalette(); return; }
    if (box.hidden && !typing && (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'))) {
      e.preventDefault();
      open();
    }
  });

  input?.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const raw = input.value.trim();
      if (!raw) return;
      cmdkEcho(raw);
      cmdkHistory.push(raw);
      cmdkHistoryIdx = cmdkHistory.length;
      const query = raw.toLowerCase();
      const cmd = CMDK_COMMANDS.find(c => c.n === query || c.id === query || c.aliases?.includes(query));
      if (cmd) cmd.run();
      else cmdkPrint(window.t?.('cmdk.notfound'), 't-err');
      input.value = '';
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdkHistoryIdx > 0) { cmdkHistoryIdx--; input.value = cmdkHistory[cmdkHistoryIdx] ?? ''; }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdkHistoryIdx < cmdkHistory.length - 1) { cmdkHistoryIdx++; input.value = cmdkHistory[cmdkHistoryIdx] ?? ''; }
      else { cmdkHistoryIdx = cmdkHistory.length; input.value = ''; }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const match = CMDK_COMMANDS.find(c => c.id.startsWith(input.value.trim().toLowerCase()));
      if (match) input.value = match.id;
    }
  });
}

// ============================================================
// Diagram lightbox — full architecture image behind the ASCII diagram
// ============================================================
function initDiagramLightbox() {
  const box   = document.getElementById('lightbox');
  const img   = document.getElementById('lightboxImg');
  const close = document.getElementById('lightboxClose');
  if (!box) return;

  function open(src, alt) {
    img.src = src;
    img.alt = alt;
    box.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function shut() {
    box.hidden = true;
    img.src = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.diagram-link[data-img]').forEach(btn => {
    btn.addEventListener('click', () => {
      const title = btn.closest('.project-card')?.querySelector('.proj-title')?.textContent ?? '';
      open(btn.dataset.img, title);
    });
  });

  close.addEventListener('click', shut);
  box.addEventListener('click', e => { if (e.target === box) shut(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) shut(); });
}

// ============================================================
// Project status — live from GitHub API
// Classifies each project as active / stable / archived based on
// the repo's `archived` flag and how long ago it was last pushed to.
// Cached in localStorage to stay well under GitHub's unauth rate limit.
// ============================================================
const GH_STATUS_TTL_MS   = 60 * 60 * 1000; // 1h
const GH_ACTIVE_WINDOW_D = 60;              // days since last push to count as "active"

async function fetchRepoStatus(repo) {
  const cacheKey = `gh-status:${repo}`;
  const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
  if (cached && Date.now() - cached.ts < GH_STATUS_TTL_MS) return cached.data;

  const res = await fetch(`https://api.github.com/repos/${repo}`);
  if (!res.ok) throw new Error(`GitHub API ${res.status}`);
  const json = await res.json();
  const data = { archived: json.archived, pushedAt: json.pushed_at };
  localStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), data }));
  return data;
}

function classifyRepoStatus({ archived, pushedAt }) {
  if (archived) return 'archived';
  const days = (Date.now() - new Date(pushedAt).getTime()) / 86400000;
  return days <= GH_ACTIVE_WINDOW_D ? 'active' : 'stable';
}

function renderProjectStatus(el) {
  const status = el.dataset.ghStatus;
  if (!status) return;
  el.classList.toggle('is-stable', status === 'stable');
  el.classList.toggle('is-archived', status === 'archived');
  const label = el.querySelector('.proj-status-label');
  if (label) label.textContent = window.t?.(`proj.status.${status}`) ?? label.textContent;
}

function renderAllProjectStatuses() {
  document.querySelectorAll('.proj-status[data-gh-status]').forEach(renderProjectStatus);
}
window.renderAllProjectStatuses = renderAllProjectStatuses;

async function initProjectStatus() {
  const nodes = document.querySelectorAll('.proj-status[data-repo]');
  await Promise.all([...nodes].map(async el => {
    try {
      const data = await fetchRepoStatus(el.dataset.repo);
      const status = classifyRepoStatus(data);
      el.dataset.ghStatus = status;
      const dot = el.querySelector('.pulse-dot');
      dot.classList.toggle('dot-stable', status === 'stable');
      dot.classList.toggle('dot-archived', status === 'archived');
      renderProjectStatus(el);
    } catch {
      // Rate-limited or offline: leave the static fallback already in the HTML.
    }
  }));
}

// ============================================================
// Boot
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initCanvas();
  initNav();
  initReveal();
  initCounters();
  initForm();
  initSkillBars();
  initHeroTerminalLink();
  initCommandPalette();
  initDiagramLightbox();
  initProjectStatus();
  runTerminal();
  rotateRole();
});
