'use strict';

/* ================= data ================= */

const STORE_KEY = 'cost-per-day.v1';

const CATEGORIES = [
  { id: 'phone', label: '手机', emoji: '📱', years: 3 },
  { id: 'laptop', label: '电脑', emoji: '💻', years: 4 },
  { id: 'audio', label: '耳机 / 音响', emoji: '🎧', years: 2 },
  { id: 'shoes', label: '鞋', emoji: '👟', years: 1 },
  { id: 'clothes', label: '衣服 / 包', emoji: '👕', years: 2 },
  { id: 'game', label: '游戏 / 数码', emoji: '🎮', years: 4 },
  { id: 'appliance', label: '家电', emoji: '🔌', years: 6 },
  { id: 'furniture', label: '家具', emoji: '🛋️', years: 8 },
  { id: 'instrument', label: '乐器', emoji: '🎸', years: 8 },
  { id: 'camera', label: '相机', emoji: '📷', years: 5 },
  { id: 'vehicle', label: '车 / 出行', emoji: '🚗', years: 8 },
  { id: 'other', label: '其他', emoji: '📦', years: 3 },
];
const catById = id => CATEGORIES.find(c => c.id === id) || CATEGORIES[CATEGORIES.length - 1];

let state = load();

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY));
    if (raw && Array.isArray(raw.items)) {
      return { items: sanitizeItems(raw.items), currency: raw.currency === '¥' ? '¥' : '$' };
    }
  } catch (e) { /* ignore and start fresh */ }
  return { items: [], currency: '$' };
}

function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
    return true;
  } catch (e) {
    alert('保存失败：浏览器存储空间不足或被禁用。请先“导出备份”，以免数据丢失。');
    return false;
  }
}

function isRealDate(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

/** Cleans a list of items; gives any duplicate id a fresh one. */
function sanitizeItems(list) {
  const seen = new Set();
  return list.map(sanitizeItem).filter(Boolean).map(it => {
    if (seen.has(it.id)) it.id = uid();
    seen.add(it.id);
    return it;
  });
}

function num(v, fallback = 0) {
  const n = parseFloat(v);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

function sanitizeItem(it) {
  if (!it || typeof it !== 'object' || typeof it.name !== 'string' || !it.name.trim() || !isRealDate(it.date)) return null;
  return {
    id: String(it.id || uid()),
    name: String(it.name).slice(0, 80),
    category: catById(it.category).id,
    price: num(it.price),
    date: it.date,
    years: Math.max(0.1, num(it.years, 3)),
    resale: num(it.resale),
    repairs: num(it.repairs),
    satisfaction: [1, 2, 3, 4, 5].includes(+it.satisfaction) ? +it.satisfaction : 3,
    note: String(it.note || '').slice(0, 120),
  };
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/* ================= math ================= */

const DAY = 86400000;

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function parseDate(s) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** Days in use, counting the purchase day as day 1. 0 if bought in the future. */
function daysUsed(item) {
  const t = new Date();
  const today = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  const diff = Math.round((today - parseDate(item.date)) / DAY);
  return diff < 0 ? 0 : diff + 1;
}

/** What the item has really cost: price + repairs − what it could be sold for now. */
function netCost(item) {
  return Math.max(0, item.price + item.repairs - item.resale);
}

function stats(item) {
  const days = daysUsed(item);
  const net = netCost(item);
  const expectedDays = Math.max(1, Math.round(item.years * 365));
  return {
    days,
    net,
    expectedDays,
    daily: days > 0 ? net / days : null,
    dailyAtEnd: net / expectedDays,
    progress: days / expectedDays,
  };
}

/* ================= formatting ================= */

function money(v) {
  const c = state.currency;
  if (v == null || !Number.isFinite(v)) return '—';
  const abs = Math.abs(v);
  const digits = abs >= 1000 ? 0 : 2;
  return c + v.toLocaleString('zh-CN', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function plural(days) {
  if (days >= 730) return `${(days / 365).toFixed(1)} 年`;
  if (days >= 60) return `${Math.round(days / 30.44)} 个月`;
  return `${days} 天`;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

/* ================= items tab ================= */

const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));

function nextMilestone(item, s) {
  if (s.daily == null || s.net === 0) return '';
  const steps = [100, 50, 20, 10, 5, 2, 1, 0.5, 0.2, 0.1];
  const target = steps.find(t => t < s.daily - 1e-9);
  if (target == null) return `每天只要 ${money(s.daily)}，已经非常划算了 🎉`;
  const needDays = Math.ceil(s.net / target) - s.days;
  if (needDays <= 0) return '';
  return `再用 ${plural(needDays)}，每天就降到 ${money(target)} 以下`;
}

function renderItems() {
  const list = $('#itemList');
  if (state.items.length === 0) {
    list.innerHTML = `
      <div class="empty card">
        <div class="big">🧾</div>
        <h3>还没有记录</h3>
        <p>把最近买的比较贵的东西加进来，看看它每天花你多少钱。</p>
        <button class="btn primary" data-action="add">+ 添加第一样东西</button>
      </div>`;
    return;
  }

  const sorted = [...state.items].sort((a, b) => (stats(b).daily ?? Infinity) - (stats(a).daily ?? Infinity));
  list.innerHTML = sorted.map(item => {
    const s = stats(item);
    const cat = catById(item.category);
    const pct = Math.min(100, Math.round(s.progress * 100));
    const over = s.progress >= 1;
    const badge = s.days === 0
      ? '<span class="badge accent">还没开始用</span>'
      : over
        ? '<span class="badge amber">超期服役中</span>'
        : `<span class="badge teal">已用 ${pct}% 寿命</span>`;
    const milestone = nextMilestone(item, s);
    return `
      <article class="card item">
        <div class="item-top">
          <div class="item-emoji">${cat.emoji}</div>
          <div>
            <div class="item-name">${esc(item.name)}</div>
            <div class="item-meta">${money(item.price)} · ${item.date} 买入</div>
          </div>
          <button class="btn ghost small item-edit" data-action="edit" data-id="${esc(item.id)}">编辑</button>
        </div>
        <div class="daily">
          <b>${s.days === 0 ? '—' : money(s.daily)}</b><span>/ 天</span>
        </div>
        <div class="progress ${over ? 'over' : ''}" title="已用 ${s.days} 天 / 预计 ${s.expectedDays} 天"><i style="width:${pct}%"></i></div>
        <div class="item-foot">
          <span>已用 ${s.days} 天 · 预计 ${item.years} 年</span>
          ${badge}
        </div>
        <div class="item-foot">
          <span>用满预计寿命时：${money(s.dailyAtEnd)} / 天</span>
        </div>
        ${milestone ? `<div class="milestone">${milestone}</div>` : ''}
      </article>`;
  }).join('');
}

function renderHeroStats() {
  const items = state.items;
  const total = items.reduce((sum, it) => sum + it.price, 0);
  const dailyTotal = items.reduce((sum, it) => sum + (stats(it).daily || 0), 0);
  $('#heroStats').innerHTML = `
    <div class="stat"><b>${items.length}</b><span>样东西</span></div>
    <div class="stat"><b>${money(total)}</b><span>一共花了</span></div>
    <div class="stat"><b>${money(dailyTotal)}</b><span>它们每天花你</span></div>`;
}

/* ================= dialog ================= */

const dialog = $('#itemDialog');
const form = $('#itemForm');
let editingId = null;
let yearsTouched = false;

$('#categorySelect').innerHTML = CATEGORIES.map(c => `<option value="${c.id}">${c.emoji} ${c.label}</option>`).join('');

function openDialog(item) {
  editingId = item ? item.id : null;
  yearsTouched = !!item;
  $('#dialogTitle').textContent = item ? '编辑物品' : '添加物品';
  $('#deleteItemBtn').hidden = !item;
  form.reset();
  const f = form.elements;
  f.name.value = item ? item.name : '';
  f.category.value = item ? item.category : 'phone';
  f.price.value = item ? item.price : '';
  f.date.value = item ? item.date : todayStr();
  f.years.value = item ? item.years : catById(f.category.value).years;
  f.resale.value = item && item.resale ? item.resale : '';
  f.repairs.value = item && item.repairs ? item.repairs : '';
  f.note.value = item ? item.note : '';
  form.querySelector('details').open = !!(item && (item.resale || item.repairs || item.note));
  dialog.showModal();
  if (!item) f.name.focus();
}

form.elements.category.addEventListener('change', () => {
  if (!yearsTouched) form.elements.years.value = catById(form.elements.category.value).years;
});
form.elements.years.addEventListener('input', () => { yearsTouched = true; });

form.addEventListener('submit', e => {
  e.preventDefault();
  const f = form.elements;
  const existing = state.items.find(i => i.id === editingId);
  const item = sanitizeItem({
    ...(existing || {}),
    id: editingId || uid(),
    name: f.name.value.trim(),
    category: f.category.value,
    price: f.price.value,
    date: f.date.value,
    years: f.years.value,
    resale: f.resale.value,
    repairs: f.repairs.value,
    note: f.note.value.trim(),
  });
  if (!item) return;
  if (existing) Object.assign(existing, item);
  else state.items.push(item);
  save();
  dialog.close();
  renderAll();
  toast(existing ? '已保存' : `已添加「${item.name}」`);
});

$('#cancelBtn').addEventListener('click', () => dialog.close());
$('#deleteItemBtn').addEventListener('click', () => {
  const item = state.items.find(i => i.id === editingId);
  if (!item || !confirm(`确定删除「${item.name}」吗？删除后不能恢复。`)) return;
  state.items = state.items.filter(i => i.id !== editingId);
  save();
  dialog.close();
  renderAll();
  toast('已删除');
});

document.addEventListener('click', e => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  if (btn.dataset.action === 'add') openDialog(null);
  if (btn.dataset.action === 'edit') openDialog(state.items.find(i => i.id === btn.dataset.id));
});
$('#addItemBtn').addEventListener('click', () => openDialog(null));

/* ================= plan tab ================= */

function readPlan(card) {
  const get = f => card.querySelector(`[data-field="${f}"]`).value;
  const price = num(get('price'));
  const years = num(get('years'));
  const resale = Math.min(num(get('resale')), price);
  if (!price || !years) return null;
  const days = years * 365;
  const daily = (price - resale) / days;
  return { name: get('name').trim(), price, years, resale, daily };
}

function renderPlan() {
  const compare = $('#compareToggle').checked;
  const cardB = $('[data-plan="b"]');
  cardB.hidden = !compare;

  const results = {};
  $$('.plan-card').forEach(card => {
    const key = card.dataset.plan;
    const box = card.querySelector('[data-result]');
    const r = readPlan(card);
    results[key] = r;
    if (!r) {
      box.className = 'plan-result placeholder';
      box.innerHTML = '填上价格和使用年数，马上算出每天多少钱';
      return;
    }
    box.className = 'plan-result';
    box.innerHTML = `
      <div class="big">${money(r.daily)} <small style="font-size:15px;font-weight:600">/ 天</small></div>
      <div class="sub">约 ${money(r.daily * 30.44)} / 月 · ${money(r.daily * 365)} / 年</div>
      ${r.resale ? `<div class="sub">卖掉能拿回 ${money(r.resale)}，实际花 ${money(r.price - r.resale)}</div>` : ''}`;
  });

  const verdict = $('#compareVerdict');
  const a = results.a, b = results.b;
  if (compare && a && b) {
    const nameA = a.name || '选择 A', nameB = b.name || '选择 B';
    if (Math.abs(a.daily - b.daily) < 0.005) {
      verdict.textContent = `两个选择每天花的钱差不多（约 ${money(a.daily)}），按喜欢的选就好。`;
    } else {
      const [cheap, dear, cheapName, dearName] = a.daily < b.daily ? [a, b, nameA, nameB] : [b, a, nameB, nameA];
      const diff = dear.daily - cheap.daily;
      const priceNote = cheap.price > dear.price ? '虽然买的时候更贵，' : '';
      verdict.textContent = `${priceNote}「${cheapName}」每天更省 ${money(diff)}，一年能省 ${money(diff * 365)}。前提是「${cheapName}」真能用满 ${cheap.years} 年。`;
    }
    verdict.hidden = false;
  } else {
    verdict.hidden = true;
  }
}

$('#panel-plan').addEventListener('input', renderPlan);
$('#compareToggle').addEventListener('change', renderPlan);

/* ================= upgrade tab ================= */

function renderUpgradeSelect() {
  const sel = $('#upgradeItem');
  const prev = sel.value;
  if (state.items.length === 0) {
    sel.innerHTML = '<option value="">（先在「我的物品」里添加东西）</option>';
    sel.disabled = true;
  } else {
    sel.disabled = false;
    sel.innerHTML = state.items.map(i => `<option value="${esc(i.id)}">${catById(i.category).emoji} ${esc(i.name)}</option>`).join('');
    if (state.items.some(i => i.id === prev)) sel.value = prev;
  }
  syncUpgradeInputs();
}

function syncUpgradeInputs() {
  const item = state.items.find(i => i.id === $('#upgradeItem').value);
  if (!item) return;
  $('#upgradeSatisfaction').value = String(item.satisfaction);
  $('#upgradeRepairs').value = item.repairs || '';
}

function renderUpgrade() {
  const out = $('#upgradeResult');
  const item = state.items.find(i => i.id === $('#upgradeItem').value);
  if (!item) { out.innerHTML = ''; return; }

  const s = stats(item);
  const sat = item.satisfaction;
  const repairRatio = item.price ? item.repairs / item.price : 0;
  const usage = s.progress;
  const newPrice = num($('#upgradeNewPrice').value);
  const newYears = num($('#upgradeNewYears').value, 3) || 3;

  let level, title;
  if (s.days === 0) {
    level = 'keep'; title = '还没开始用，先用起来再说';
  } else if (sat <= 1 || (sat <= 2 && usage >= 0.5) || (repairRatio >= 0.3 && usage >= 0.6)) {
    level = 'change'; title = '可以考虑换了';
  } else if (sat >= 4 || (usage < 0.5 && sat >= 3)) {
    level = 'keep'; title = '建议继续用';
  } else {
    level = 'think'; title = '可以再观察一阵';
  }

  const reasons = [];
  if (s.days > 0) {
    reasons.push(`已经用了 ${plural(s.days)}，是预计寿命的 ${Math.round(usage * 100)}%，现在每天约 ${money(s.daily)}。`);
    if (usage < 1) {
      reasons.push(`用满 ${item.years} 年的话，每天会降到 ${money(s.dailyAtEnd)}。现在换掉，等于这部分“便宜的日子”没享受到。`);
    } else {
      reasons.push('已经超过预计寿命，每多用一天，日均成本都在继续下降。');
    }
  }
  if (sat >= 4) reasons.push('你觉得它还很好用，这是继续用最好的理由。');
  if (sat <= 2) reasons.push('你觉得它不太好用了，体验差也是实实在在的成本。');
  if (repairRatio >= 0.3) reasons.push(`修理已经花了买价的 ${Math.round(repairRatio * 100)}%，再坏的话不一定值得修。`);
  else if (item.repairs > 0) reasons.push(`修理花了 ${money(item.repairs)}，还不算多。`);

  if (newPrice > 0) {
    const credit = Math.min(item.resale, newPrice);
    const newDaily = (newPrice - credit) / (newYears * 365);
    reasons.push(`换新的话：${credit ? `卖掉旧的抵 ${money(credit)} 后，` : ''}新东西用 ${newYears} 年，每天新增约 ${money(newDaily)} 的开销。`);
    reasons.push('旧的已经花掉的钱，换不换都回不来；所以真正要想的是：每天多花这些钱，换来的体验值不值。');
  }

  out.innerHTML = `
    <div class="advice ${level}">
      <h4>${title}</h4>
      <ul>${reasons.map(r => `<li>${r}</li>`).join('')}</ul>
    </div>`;
}

$('#upgradeItem').addEventListener('change', () => { syncUpgradeInputs(); renderUpgrade(); });
$('#upgradeSatisfaction').addEventListener('change', () => {
  const item = state.items.find(i => i.id === $('#upgradeItem').value);
  if (item) { item.satisfaction = +$('#upgradeSatisfaction').value; save(); }
  renderUpgrade();
});
$('#upgradeRepairs').addEventListener('input', () => {
  const item = state.items.find(i => i.id === $('#upgradeItem').value);
  if (item) { item.repairs = num($('#upgradeRepairs').value); save(); renderItems(); }
  renderUpgrade();
});
$('#upgradeNewPrice').addEventListener('input', renderUpgrade);
$('#upgradeNewYears').addEventListener('input', renderUpgrade);

/* ================= tabs ================= */

$$('.tab').forEach(tab => tab.addEventListener('click', () => {
  $$('.tab').forEach(t => { t.classList.toggle('active', t === tab); t.setAttribute('aria-selected', t === tab); });
  $$('.panel').forEach(p => p.classList.toggle('active', p.id === `panel-${tab.dataset.tab}`));
  if (tab.dataset.tab === 'upgrade') renderUpgrade();
}));

/* ================= currency, backup ================= */

$('#currency').value = state.currency;
$('#currency').addEventListener('change', e => {
  state.currency = e.target.value;
  save();
  renderAll();
});

$('#exportBtn').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify({ app: 'cost-per-day', version: 1, ...state }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `日均成本备份-${todayStr()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast('备份已下载');
});

$('#importFile').addEventListener('change', async e => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!data || data.app !== 'cost-per-day' || !Array.isArray(data.items)) throw new Error('bad file');
    const items = sanitizeItems(data.items);
    const skipped = data.items.length - items.length;
    const skipNote = skipped ? `（有 ${skipped} 条记录格式不对，会跳过）` : '';
    if (!confirm(`备份里有 ${items.length} 样东西${skipNote}。导入会替换现在的 ${state.items.length} 样，确定吗？`)) return;
    const previous = state;
    state = { items, currency: data.currency === '¥' ? '¥' : '$' };
    if (!save()) { state = previous; return; }
    $('#currency').value = state.currency;
    renderAll();
    toast('导入成功');
  } catch (err) {
    alert('这个文件不是有效的备份，没有导入。');
  }
});

/* ================= misc ================= */

let toastTimer;
function toast(msg) {
  let el = $('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
}

function renderAll() {
  renderHeroStats();
  renderItems();
  renderPlan();
  renderUpgradeSelect();
  renderUpgrade();
}

renderAll();

// Days change at midnight: refresh when the page comes back into view on a new day.
let lastDay = todayStr();
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && todayStr() !== lastDay) {
    lastDay = todayStr();
    renderAll();
  }
});
