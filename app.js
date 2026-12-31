'use strict';

const el = id => document.getElementById(id);
const storageKey = STORAGE_KEYS.lang;
const stateKey = STORAGE_KEYS.stateV1;
const stateStorage = {
  getItem(key) { try { return localStorage.getItem(key); } catch { return null; } },
  setItem(key, val) { try { localStorage.setItem(key, val); } catch {} },
  removeItem(key) { try { localStorage.removeItem(key); } catch {} }
};
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  balance: 8000,
  salary: 5000,
  monthsToBirthday: 6,
  depositMode: 'clt8',
  yieldMode: 'base'
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  const result = migrateState(stateStorage, DEFAULT_STATE);
  return result.config;
}

function saveState() {
  saveStateDual(stateStorage, state);
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatBrl(amount, decimals = 2) {
  const num = Number.isFinite(amount) ? amount : 0;
  const fixed = num.toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return decimals > 0 ? `R$ ${grouped},${decPart}` : `R$ ${grouped}`;
}

function formatCompactK(amount) {
  if (amount >= 1000) {
    const k = amount / 1000;
    return 'R$ ' + (Number.isInteger(k) ? String(k) : k.toFixed(1).replace('.', ',')) + 'k';
  }
  return 'R$ ' + Math.round(amount);
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const reviewNotice = el('reviewNotice');
  if (reviewNotice) {
    reviewNotice.hidden = !checkReviewDue().due;
  }
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'br-fgts-saque', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderChart(proj) {
  const svg = el('fgtsSvg');
  if (!svg) return;
  const W = 640;
  const H = 220;
  const pad = { top: 24, right: 20, bottom: 28, left: 66 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const allVals = [
    ...proj.rescisaoPoints.map(p => p.balance),
    ...proj.aniversarioPoints.map(p => p.balance)
  ];
  const rawMax = Math.max(1000, ...allVals);
  const step = rawMax <= 5000 ? 1000 : rawMax <= 20000 ? 5000 : rawMax <= 60000 ? 10000 : 25000;
  const maxY = Math.ceil((rawMax * 1.1) / step) * step;

  const xOf = m => pad.left + (m / HORIZON_MONTHS) * plotW;
  const yOf = v => pad.top + (1 - Math.min(maxY, Math.max(0, v)) / maxY) * plotH;

  const nodes = [];
  const t = messages[currentLang()];

  // Horizontal gridlines (4 divisions)
  for (let i = 0; i <= 4; i++) {
    const val = (maxY / 4) * i;
    const y = yOf(val);
    nodes.push(svgEl('line', {
      x1: pad.left, y1: y, x2: W - pad.right, y2: y,
      stroke: '#e2e0d5', 'stroke-width': 1
    }));
    nodes.push(svgEl('text', {
      x: pad.left - 8, y: y + 4,
      'text-anchor': 'end', fill: '#5b665e', 'font-size': 11
    }, formatCompactK(val)));
  }

  // X-axis month markers (0m, 3m, 6m, 9m, 12m)
  for (let m = 0; m <= 12; m += 3) {
    const x = xOf(m);
    nodes.push(svgEl('text', {
      x, y: H - 8, 'text-anchor': 'middle', fill: '#5b665e', 'font-size': 11
    }, m === 0 ? '0m' : `${m}m`));
  }

  // Birthday vertical marker
  const bm = proj.config.monthsToBirthday;
  const bx = xOf(bm);
  nodes.push(svgEl('line', {
    x1: bx, y1: pad.top, x2: bx, y2: H - pad.bottom,
    stroke: '#9a5b13', 'stroke-width': 1.3, 'stroke-dasharray': '3 3', 'stroke-opacity': 0.7
  }));
  nodes.push(svgEl('text', {
    x: Math.min(W - pad.right - 4, Math.max(pad.left + 4, bx)),
    y: 14,
    'text-anchor': bm === 0 ? 'start' : bm === 12 ? 'end' : 'middle',
    fill: '#9a5b13', 'font-size': 11, 'font-weight': 700
  }, t.legendBirthday));

  // Saque-Rescisao (uninterrupted) dashed curve
  const rPts = proj.rescisaoPoints.map(p => `${xOf(p.month).toFixed(1)},${yOf(p.balance).toFixed(1)}`).join(' ');
  nodes.push(svgEl('polyline', {
    fill: 'none', stroke: '#8a8676', 'stroke-width': 2, 'stroke-dasharray': '5 4',
    'stroke-linejoin': 'round', points: rPts
  }));

  // Saque-Aniversario curve (draw pre-drop, vertical drop at birthday, post-drop cleanly)
  const aPts = [];
  for (let i = 0; i <= HORIZON_MONTHS; i++) {
    if (i === bm) {
      aPts.push(`${bx.toFixed(1)},${yOf(proj.birthdayBalance).toFixed(1)}`);
      aPts.push(`${bx.toFixed(1)},${yOf(proj.saque.remaining).toFixed(1)}`);
    } else {
      aPts.push(`${xOf(i).toFixed(1)},${yOf(proj.aniversarioPoints[i].balance).toFixed(1)}`);
    }
  }
  nodes.push(svgEl('polyline', {
    fill: 'none', stroke: '#2f5746', 'stroke-width': 2.6,
    'stroke-linejoin': 'round', points: aPts.join(' ')
  }));

  // Highlighted dots at birthday pre-withdrawal and post-withdrawal
  nodes.push(svgEl('circle', {
    cx: bx, cy: yOf(proj.birthdayBalance), r: 5,
    fill: '#fffef9', stroke: '#9a5b13', 'stroke-width': 2.2
  }));
  nodes.push(svgEl('circle', {
    cx: bx, cy: yOf(proj.saque.remaining), r: 5,
    fill: '#2f5746', stroke: '#fffef9', 'stroke-width': 1.8
  }));

  svg.replaceChildren(...nodes);
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const proj = projectFgts(state);
  state = proj.config;

  const { saque } = proj;
  const pctStr = Math.round(saque.rate * 100);
  const fixedStr = saque.fixed > 0 ? formatBrl(saque.fixed, 0) : 'R$ 0';
  el('tierPill').textContent = t.tierPillTemplate
    .replace('{tier}', String(saque.tier))
    .replace('{pct}', String(pctStr))
    .replace('{fixed}', fixedStr);

  el('withdrawalValue').textContent = formatBrl(saque.withdrawal, 2);
  el('effectiveShare').textContent = t.effectiveShare
    .replace('{pct}', (saque.effectiveRate * 100).toFixed(1).replace('.', code === 'pt' ? ',' : '.'));
  el('remainingValue').textContent = formatBrl(saque.remaining, 2);

  el('monthlyDepositLabel').textContent = t.monthlyDepositLabel
    .replace('{rate}', String(Math.round(proj.depositRate * 100)));
  el('monthlyDepositValue').textContent = formatBrl(proj.monthlyDeposit, 2);

  // Inputs sync (avoid overwriting active typing)
  const balInput = el('balance');
  if (document.activeElement !== balInput) balInput.value = String(state.balance);
  syncAmountRange(el('balanceRange'), state.balance, 0, 50000, 100);

  const salInput = el('salary');
  if (document.activeElement !== salInput) salInput.value = String(state.salary);

  const mInput = el('months');
  if (document.activeElement !== mInput) mInput.value = String(state.monthsToBirthday);

  // Active pill states
  for (const btn of document.querySelectorAll('[data-salary]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.salary) === state.salary));
  }
  for (const btn of document.querySelectorAll('[data-months]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.months) === state.monthsToBirthday));
  }
  for (const btn of document.querySelectorAll('[data-deposit]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.deposit === state.depositMode));
  }
  for (const btn of document.querySelectorAll('[data-yield]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.yield === state.yieldMode));
  }
  for (const row of document.querySelectorAll('[data-tier]')) {
    const active = Number(row.dataset.tier) === saque.tier;
    row.setAttribute('aria-current', active ? 'true' : 'false');
  }

  // Breakdown cells
  el('bdProjBalance').textContent = formatBrl(proj.birthdayBalance, 0);
  el('bdDepositsLabel').textContent = t.bdDeposits.replace('{m}', String(state.monthsToBirthday));
  el('bdDeposits').textContent = formatBrl(proj.totalDepositToBirthday, 0);
  el('bdInterestLabel').textContent = t.bdInterest.replace('{m}', String(state.monthsToBirthday));
  el('bdInterest').textContent = formatBrl(proj.totalInterestToBirthday, 0);
  el('bdFine40').textContent = formatBrl(proj.fine40, 0);

  renderChart(proj);
}

// Event wiring
function updateBalance(next) {
  state = normalizeConfig({ ...state, balance: next });
  saveState();
  render();
}

el('balanceDown').onclick = () => updateBalance(Math.max(0, state.balance - 500));
el('balanceUp').onclick = () => updateBalance(state.balance + 500);
el('balance').oninput = () => {
  const v = Number(el('balance').value);
  if (Number.isFinite(v) && v >= 0) updateBalance(v);
};
el('balance').onblur = () => { el('balance').value = String(state.balance); };
el('balanceRange').oninput = () => updateBalance(Number(el('balanceRange').value));

function updateSalary(next) {
  state = normalizeConfig({ ...state, salary: next });
  saveState();
  render();
}

el('salaryDown').onclick = () => updateSalary(Math.max(0, state.salary - 200));
el('salaryUp').onclick = () => updateSalary(state.salary + 200);
el('salary').oninput = () => {
  const v = Number(el('salary').value);
  if (Number.isFinite(v) && v >= 0) updateSalary(v);
};
el('salary').onblur = () => { el('salary').value = String(state.salary); };

for (const btn of document.querySelectorAll('[data-salary]')) {
  btn.onclick = () => updateSalary(Number(btn.dataset.salary));
}

function updateMonths(next) {
  state = normalizeConfig({ ...state, monthsToBirthday: next });
  saveState();
  render();
}

el('monthsDown').onclick = () => updateMonths(Math.max(0, state.monthsToBirthday - 1));
el('monthsUp').onclick = () => updateMonths(Math.min(12, state.monthsToBirthday + 1));
el('months').oninput = () => {
  const v = Number(el('months').value);
  if (Number.isFinite(v) && v >= 0) updateMonths(v);
};
el('months').onblur = () => { el('months').value = String(state.monthsToBirthday); };

for (const btn of document.querySelectorAll('[data-months]')) {
  btn.onclick = () => updateMonths(Number(btn.dataset.months));
}

for (const btn of document.querySelectorAll('[data-deposit]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, depositMode: btn.dataset.deposit });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-yield]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, yieldMode: btn.dataset.yield });
    saveState();
    render();
  };
}

for (const row of document.querySelectorAll('[data-tier]')) {
  row.onclick = () => {
    const tierObj = SAQUE_TIERS.find(item => item.tier === Number(row.dataset.tier));
    if (!tierObj) return;
    state = normalizeConfig({ ...state, balance: tierObj.sample, monthsToBirthday: 0 });
    saveState();
    render();
    showToast(messages[currentLang()].tierPreviewed.replace('{tier}', String(tierObj.tier)));
  };
}

el('copySummary').onclick = async () => {
  const code = currentLang();
  const t = messages[code];
  const proj = projectFgts(state);
  const text = t.summaryTemplate
    .replace('{months}', String(state.monthsToBirthday))
    .replace('{current}', formatBrl(state.balance, 2))
    .replace('{salary}', formatBrl(state.salary, 2))
    .replace('{rate}', String(Math.round(proj.depositRate * 100)))
    .replace('{deposit}', formatBrl(proj.monthlyDeposit, 2))
    .replace('{proj}', formatBrl(proj.birthdayBalance, 2))
    .replace('{tier}', String(proj.saque.tier))
    .replace('{withdrawal}', formatBrl(proj.saque.withdrawal, 2))
    .replace('{remaining}', formatBrl(proj.saque.remaining, 2))
    .replace('{fine40}', formatBrl(proj.fine40, 2));
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
      return;
    }
  } catch {}
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? t.copied : t.copyFallback);
  } catch {
    showToast(t.copyFallback);
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

// Global keyboard shortcut '?' to open Help when not typing in an input
document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

// Global error boundary fallback
window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();

// Anchor the original step at the accepted amount. Keep the window while
// dragging so the opposite arrow can return to the starting amount.
function syncAmountRange(range, value, low, high, step) {
  const ticks = n => Math.floor(n / step + 1e-8);
  const offset = (value - Number(range.min)) / step;
  if (Number(range.step) !== step || value < Number(range.min) ||
      value > Number(range.max) || Math.abs(offset - Math.round(offset)) > 1e-8) {
    range.step = String(step);
    range.min = String(+(value - Math.max(0, ticks(value - low)) * step).toFixed(8));
    range.max = String(+(value + Math.max(0, ticks(high - value)) * step).toFixed(8));
  }
  range.value = String(value);
}
