'use strict';

/* ================= language ================= */

const LANG_KEY = 'cost-per-day.lang';

const I18N = {
  zh: {
    htmlLang: 'zh-CN',
    locale: 'zh-CN',
    title: '日均成本 · 每样东西每天花你多少钱',
    installBtn: '📲 安装到桌面 / 手机',
    installTitle: '安装到桌面 / 主屏幕',
    installNote: '装好后可以像 App 一样从图标打开，没网也能用。数据仍然只保存在这台设备上。',
    installOk: '知道了',
    installDone: '已安装，可以从桌面或主屏幕的图标打开',
    themeSystem: '🖥️ 跟随系统',
    themeLight: '☀️ 浅色',
    themeDark: '🌙 深色',
    themeTitle: '外观：{name}（点一下切换）',
    installIOS: ['用 Safari 打开这个网页（在微信等 App 里打开的话，先点右上角「…」选「在 Safari 中打开」）', '点屏幕下方的「分享」按钮（方框加向上的箭头）', '往下找到「添加到主屏幕」，点「添加」'],
    installAndroid: ['用 Chrome 打开这个网页', '点右上角的「⋮」菜单', '选「添加到主屏幕」或「安装应用」'],
    installDesktop: ['用 Chrome 或 Edge 打开这个网页', '点地址栏右侧的「安装」图标（一个电脑加向下箭头），或者右上角「⋮」菜单 →「投放、保存和分享」→「将页面作为应用安装」', '点「安装」，之后就能从桌面或开始菜单打开'],
    eyebrow: '日均成本',
    h1: '这样东西，每天花你多少钱？',
    lead: '记下买的东西和价格，用得越久，每天的成本越低。买之前先算一笔账，用久了帮你判断该换还是该留。',
    tabItems: '我的物品',
    tabPlan: '买前算账',
    tabUpgrade: '该换吗',
    addItem: '+ 添加物品',
    compareToggle: '和另一个选择对比',
    optionA: '选择 A',
    optionB: '选择 B',
    fieldThing: '东西',
    phThingA: '比如：新手机',
    phThingB: '比如：便宜一点的手机',
    fieldPrice: '价格（{cur}）',
    fieldDuration: '打算用多久',
    unitYears: '年',
    fieldResalePlan: '到时候大概能卖多少（{cur}，可不填）',
    pickItem: '选一样你现在用的东西',
    satLabel: '现在好不好用',
    sat5: '很好用，没毛病',
    sat4: '挺好，偶尔小问题',
    sat3: '一般，能用',
    sat2: '经常卡/坏，有点烦',
    sat1: '很难用，影响生活',
    repairsSoFar: '至今修理花了多少（{cur}，可不填）',
    newPrice: '想换的新东西价格（{cur}，可不填）',
    newYears: '新东西打算用几年',
    showIn: '显示货币',
    export: '导出备份',
    import: '导入备份',
    footNote: '数据只保存在这台设备的浏览器里，不会上传到任何地方。换设备或清理浏览器前，记得先“导出备份”。',
    addTitle: '添加物品',
    editTitle: '编辑物品',
    fName: '名称',
    phName: '比如：iPhone、耳机、跑鞋',
    fCategory: '类别',
    fDate: '购买日期',
    fPrice: '价格',
    fCurrency: '货币',
    fYears: '预计用几年',
    fMore: '更多（可不填）',
    fResale: '现在大概能卖多少',
    fRepairs: '修理花了多少',
    fNote: '备注',
    phNote: '比如：黑五买的',
    delete: '删除',
    cancel: '取消',
    save: '保存',

    photoHint: '可以上传一张这样东西的照片（可不填），照片只存在你的浏览器里。',
    lookupRemove: '移除',
    uploadPhoto: '上传照片',
    photoBad: '这张图片打不开，换一张试试。',
    curUSD: '$ 美元', curCNY: '¥ 人民币', curEUR: '€ 欧元',

    statCount: '样东西',
    statTotal: '一共花了',
    statDaily: '它们每天花你',
    perDay: '/ 天',
    emptyTitle: '还没有记录',
    emptyText: '把最近买的比较贵的东西加进来，看看它每天花你多少钱。',
    emptyBtn: '+ 添加第一样东西',
    edit: '编辑',
    boughtOn: '{date} 买入',
    notStarted: '还没开始用',
    overLife: '超期服役中',
    lifeUsed: '已用 {pct}% 寿命',
    usedLine: '已用 {days} 天 · 预计 {years} 年',
    atEnd: '用满预计寿命时：{v} / 天',
    progressTitle: '已用 {days} 天 / 预计 {total} 天',
    msGreat: '每天只要 {v}，已经非常划算了 🎉',
    msNext: '再用 {time}，每天就降到 {v} 以下',
    planEmpty: '填上价格和使用年数，马上算出每天多少钱',
    planPerMonthYear: '约 {m} / 月 · {y} / 年',
    planResale: '卖掉能拿回 {r}，实际花 {n}',
    verdictSame: '两个选择每天花的钱差不多（约 {v}），按喜欢的选就好。',
    verdictPricier: '虽然买的时候更贵，',
    verdict: '{pre}「{cheap}」每天更省 {diff}，一年能省 {year}。前提是「{cheap}」真能用满 {years} 年。',
    upgradeNone: '（先在「我的物品」里添加东西）',
    advNotStarted: '还没开始用，先用起来再说',
    advChange: '可以考虑换了',
    advKeep: '建议继续用',
    advThink: '可以再观察一阵',
    rUsed: '已经用了 {time}，是预计寿命的 {pct}%，现在每天约 {v}。',
    rCheaperLater: '用满 {years} 年的话，每天会降到 {v}。现在换掉，等于这部分“便宜的日子”没享受到。',
    rOver: '已经超过预计寿命，每多用一天，日均成本都在继续下降。',
    rLikeIt: '你觉得它还很好用，这是继续用最好的理由。',
    rDislike: '你觉得它不太好用了，体验差也是实实在在的成本。',
    rRepairsHigh: '修理已经花了买价的 {pct}%，再坏的话不一定值得修。',
    rRepairsLow: '修理花了 {v}，还不算多。',
    rNew: '换新的话：{credit}新东西用 {years} 年，每天新增约 {v} 的开销。',
    rNewCredit: '卖掉旧的抵 {v} 后，',
    rSunk: '旧的已经花掉的钱，换不换都回不来；所以真正要想的是：每天多花这些钱，换来的体验值不值。',
    toastSaved: '已保存',
    toastAdded: '已添加「{name}」',
    toastDeleted: '已删除',
    toastExported: '备份已下载',
    toastImported: '导入成功',
    confirmDelete: '确定删除「{name}」吗？删除后不能恢复。',
    confirmImport: '备份里有 {n} 样东西{skip}。导入会替换现在的 {cur} 样，确定吗？',
    importSkip: '（有 {n} 条记录格式不对，会跳过）',
    importBad: '这个文件不是有效的备份，没有导入。',
    saveFailed: '保存失败：浏览器存储空间不足或被禁用。请先“导出备份”，以免数据丢失。',
    backupName: '日均成本备份',
    rateLive: '汇率：1 USD = {cny} CNY = {eur} EUR（{date} 更新）',
    rateOffline: '汇率：1 USD ≈ {cny} CNY ≈ {eur} EUR（暂时连不上汇率服务，用的是估算值）',
    approx: '≈ {v}',
    tabStats: '统计',
    fRetired: '已经卖掉 / 不用了',
    fEndDate: '哪天开始不用的',
    fSoldPrice: '卖了多少（没卖就填 0）',
    retiredBadge: '已结算',
    perDayFinal: '/ 天（最终）',
    usedFor: '一共用了 {time}',
    soldFor: '卖了 {v}',
    notSold: '没有卖',
    historyTitle: '历史：已卖掉或不用的（{n}）',
    endBeforeStart: '“不用的日期”不能早于购买日期。',
    endFuture: '“不用的日期”不能是将来的日子。',
    searchPh: '搜索名称…',
    sortDailyDesc: '每天最贵的在前',
    sortDailyAsc: '每天最省的在前',
    sortNewest: '最近买的在前',
    sortOldest: '最早买的在前',
    sortPrice: '价格最高的在前',
    sortName: '按名称',
    noMatch: '没有找到「{q}」',
    backupNever: '你还没有备份过。数据只存在这个浏览器里，建议现在备份一份。',
    backupStale: '上次备份是 {time}前，之后的改动还没有备份。',
    backupNow: '立即备份',
    backupLater: '稍后',
    repairQuote: '这次修理报价（{cur}，可不填）',
    repairYears: '修好后还能用几年',
    cmpRepair: '修好继续用',
    cmpReplace: '买新的',
    cmpRepairCheaper: '修更划算：每天少花 {v}。',
    cmpReplaceCheaper: '换新更划算：每天少花 {v}。',
    cmpSame: '修和换每天花的钱差不多，看你更喜欢哪个。',
    cmpHint: '填上「修理报价」和「新东西价格」，就能并排比较修和换。',
    statsByGroup: '现在每天花在哪些类别上',
    statsSpentByGroup: '各类别一共花了多少',
    statsByMonth: '最近 12 个月每月买了多少',
    statsEmpty: '先添加一些物品，这里会显示图表。',
    msPaidOff: '能卖的钱已经比花的多了，相当于白用 🎉',
    days: n => `${n} 天`,
    months: n => `${n} 个月`,
    years: n => `${n} 年`,
  },
  en: {
    htmlLang: 'en',
    locale: 'en-US',
    title: 'Cost per Day · What your things really cost',
    installBtn: '📲 Install app',
    installTitle: 'Install to your desktop or home screen',
    installNote: 'Once installed, open it from its icon like an app. It works offline, and your data still stays on this device only.',
    installOk: 'Got it',
    installDone: 'Installed. Open it from the icon on your desktop or home screen.',
    themeSystem: '🖥️ Auto',
    themeLight: '☀️ Light',
    themeDark: '🌙 Dark',
    themeTitle: 'Appearance: {name} (tap to change)',
    installIOS: ['Open this page in Safari (if it opened inside another app, tap ··· and choose "Open in Safari")', 'Tap the Share button at the bottom (a square with an up arrow)', 'Scroll down, tap "Add to Home Screen", then "Add"'],
    installAndroid: ['Open this page in Chrome', 'Tap the ⋮ menu at the top right', 'Choose "Add to Home screen" or "Install app"'],
    installDesktop: ['Open this page in Chrome or Edge', 'Click the Install icon at the right of the address bar (a screen with a down arrow), or the ⋮ menu → "Cast, save, and share" → "Install page as app"', 'Click "Install"; then open it from your desktop or Start menu'],
    eyebrow: 'Cost per Day',
    h1: 'What does it cost you per day?',
    lead: 'Log what you buy and what you paid. The longer you use it, the less it costs per day. Check the math before you buy, and get a hint on when to replace it.',
    tabItems: 'My Items',
    tabPlan: 'Before You Buy',
    tabUpgrade: 'Replace It?',
    addItem: '+ Add item',
    compareToggle: 'Compare with another option',
    optionA: 'Option A',
    optionB: 'Option B',
    fieldThing: 'Item',
    phThingA: 'e.g. new phone',
    phThingB: 'e.g. cheaper phone',
    fieldPrice: 'Price ({cur})',
    fieldDuration: 'How long will you use it',
    unitYears: 'years',
    fieldResalePlan: 'Resale value at the end ({cur}, optional)',
    pickItem: 'Pick something you use now',
    satLabel: 'How well does it work',
    sat5: 'Great, no issues',
    sat4: 'Good, minor hiccups',
    sat3: 'OK, it works',
    sat2: 'Often slow or broken',
    sat1: 'Barely usable',
    repairsSoFar: 'Repair costs so far ({cur}, optional)',
    newPrice: 'Price of the replacement ({cur}, optional)',
    newYears: 'Years you’d use the new one',
    showIn: 'Show in',
    export: 'Export backup',
    import: 'Import backup',
    footNote: 'Your data stays in this browser on this device and is never uploaded. Export a backup before switching devices or clearing your browser.',
    addTitle: 'Add item',
    editTitle: 'Edit item',
    fName: 'Name',
    phName: 'e.g. iPhone, headphones, sneakers',
    fCategory: 'Category',
    fDate: 'Bought on',
    fPrice: 'Price',
    fCurrency: 'Currency',
    fYears: 'Expected years of use',
    fMore: 'More (optional)',
    fResale: 'Resale value now',
    fRepairs: 'Spent on repairs',
    fNote: 'Note',
    phNote: 'e.g. Black Friday deal',
    delete: 'Delete',
    cancel: 'Cancel',
    save: 'Save',

    photoHint: 'Optionally add a photo of it. Photos stay in your browser.',
    lookupRemove: 'Remove',
    uploadPhoto: 'Upload photo',
    photoBad: 'Couldn’t open that image. Try another one.',
    curUSD: '$ USD', curCNY: '¥ CNY', curEUR: '€ EUR',

    statCount: 'items',
    statTotal: 'spent in total',
    statDaily: 'per day, all together',
    perDay: '/ day',
    emptyTitle: 'Nothing here yet',
    emptyText: 'Add something you bought recently and see what it costs you each day.',
    emptyBtn: '+ Add your first item',
    edit: 'Edit',
    boughtOn: 'bought {date}',
    notStarted: 'Not in use yet',
    overLife: 'Past expected life',
    lifeUsed: '{pct}% of expected life',
    usedLine: 'Used {days} days · expected {years} yrs',
    atEnd: 'At end of expected life: {v} / day',
    progressTitle: '{days} of {total} expected days',
    msGreat: 'Only {v} a day — that’s a great deal 🎉',
    msNext: 'In {time}, it drops below {v} a day',
    planEmpty: 'Enter a price and how many years you’ll use it',
    planPerMonthYear: 'about {m} / month · {y} / year',
    planResale: 'Sell it for {r} later, so it really costs {n}',
    verdictSame: 'Both cost about the same per day ({v}). Pick the one you like.',
    verdictPricier: 'It costs more up front, but ',
    verdict: '{pre}“{cheap}” saves you {diff} a day, or {year} a year — if it really lasts {years} years.',
    upgradeNone: '(Add something under “My Items” first)',
    advNotStarted: 'Not in use yet — start using it first',
    advChange: 'Time to think about replacing it',
    advKeep: 'Keep using it',
    advThink: 'Give it a bit more time',
    rUsed: 'You’ve used it for {time}, {pct}% of its expected life. Right now it costs about {v} a day.',
    rCheaperLater: 'If it lasts the full {years} years, that drops to {v} a day. Keeping it longer lowers the average daily cost.',
    rOver: 'It’s past its expected life, so every extra day lowers the daily cost even more.',
    rLikeIt: 'You say it still works well — the best reason to keep it.',
    rDislike: 'You say it’s frustrating to use. A bad experience is a real cost too.',
    rRepairsHigh: 'Repairs already add up to {pct}% of the price. Another repair may not be worth it.',
    rRepairsLow: 'You’ve spent {v} on repairs — not much.',
    rNew: 'If you replace it: {credit}a new one used for {years} years adds about {v} a day.',
    rNewCredit: 'after selling the old one for {v}, ',
    rSunk: 'What you already spent on the old one is gone either way. The real question: is the better experience worth that extra daily cost?',
    toastSaved: 'Saved',
    toastAdded: 'Added “{name}”',
    toastDeleted: 'Deleted',
    toastExported: 'Backup downloaded',
    toastImported: 'Import complete',
    confirmDelete: 'Delete “{name}”? This can’t be undone.',
    confirmImport: 'The backup has {n} items{skip}. Importing replaces your current {cur} items. Continue?',
    importSkip: ' ({n} malformed records will be skipped)',
    importBad: 'That file isn’t a valid backup. Nothing was imported.',
    saveFailed: 'Couldn’t save: browser storage is full or disabled. Export a backup so you don’t lose data.',
    backupName: 'cost-per-day-backup',
    rateLive: 'Rates: 1 USD = {cny} CNY = {eur} EUR (updated {date})',
    rateOffline: 'Rates: 1 USD ≈ {cny} CNY ≈ {eur} EUR (rate service unreachable, using estimates)',
    approx: '≈ {v}',
    tabStats: 'Stats',
    fRetired: 'Sold or no longer used',
    fEndDate: 'Stopped using on',
    fSoldPrice: 'Sold for (0 if not sold)',
    retiredBadge: 'Settled',
    perDayFinal: '/ day (final)',
    usedFor: 'Used for {time}',
    soldFor: 'Sold for {v}',
    notSold: 'Not sold',
    historyTitle: 'History: sold or retired ({n})',
    endBeforeStart: 'The “stopped using” date can’t be before the purchase date.',
    endFuture: 'The “stopped using” date can’t be in the future.',
    searchPh: 'Search by name…',
    sortDailyDesc: 'Highest daily cost',
    sortDailyAsc: 'Lowest daily cost',
    sortNewest: 'Newest first',
    sortOldest: 'Oldest first',
    sortPrice: 'Highest price',
    sortName: 'By name',
    noMatch: 'Nothing matches “{q}”',
    backupNever: 'You haven’t backed up yet. Your data lives only in this browser — save a backup now.',
    backupStale: 'Your last backup was {time} ago, and newer changes aren’t backed up.',
    backupNow: 'Back up now',
    backupLater: 'Later',
    repairQuote: 'Repair quote ({cur}, optional)',
    repairYears: 'Years it would last after repair',
    cmpRepair: 'Repair it',
    cmpReplace: 'Buy new',
    cmpRepairCheaper: 'Repairing is cheaper by {v} a day.',
    cmpReplaceCheaper: 'Buying new is cheaper by {v} a day.',
    cmpSame: 'Repairing and replacing cost about the same per day. Go with what you prefer.',
    cmpHint: 'Enter a repair quote and a replacement price to compare the two side by side.',
    statsByGroup: 'What you spend per day, by category',
    statsSpentByGroup: 'Total spent by category',
    statsByMonth: 'Spending by month (last 12 months)',
    statsEmpty: 'Add some items and charts will show up here.',
    msPaidOff: 'Its resale value is more than you paid — it’s free to use 🎉',
    days: n => `${n} ${n === 1 ? 'day' : 'days'}`,
    months: n => `${n} ${n === 1 ? 'month' : 'months'}`,
    years: n => `${n} years`,
  },
};

let lang = (() => {
  const saved = localStorage.getItem(LANG_KEY);
  if (saved === 'zh' || saved === 'en') return saved;
  return (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
})();

function t(key, vars = {}) {
  const s = I18N[lang][key] ?? I18N.zh[key] ?? key;
  return String(s).replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
}

/* ================= currency & rates ================= */

const RATE_KEY = 'cost-per-day.rates';
const CURRENCIES = { USD: '$', CNY: '¥', EUR: '€' };
const FALLBACK_RATES = { USD: 1, CNY: 7.1, EUR: 0.86 };
const RATE_MAX_AGE = 6 * 3600 * 1000;

let rates = { ...FALLBACK_RATES };
let rateInfo = { live: false, date: '' };

(function loadCachedRates() {
  try {
    const c = JSON.parse(localStorage.getItem(RATE_KEY));
    if (c && c.rates && c.rates.CNY > 0 && c.rates.EUR > 0) {
      rates = { USD: 1, CNY: c.rates.CNY, EUR: c.rates.EUR };
      rateInfo = { live: true, date: c.date || '', fetchedAt: c.fetchedAt || 0 };
    }
  } catch (e) { /* use fallback */ }
})();

async function fetchJSON(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(res.status);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

const RATE_SOURCES = [
  async () => {
    const d = await fetchJSON('https://api.frankfurter.dev/v1/latest?base=USD&symbols=CNY,EUR');
    return { CNY: d.rates.CNY, EUR: d.rates.EUR, date: d.date };
  },
  async () => {
    const d = await fetchJSON('https://open.er-api.com/v6/latest/USD');
    return { CNY: d.rates.CNY, EUR: d.rates.EUR, date: new Date(d.time_last_update_unix * 1000).toISOString().slice(0, 10) };
  },
];

async function refreshRates() {
  if (rateInfo.live && Date.now() - (rateInfo.fetchedAt || 0) < RATE_MAX_AGE) return;
  for (const source of RATE_SOURCES) {
    try {
      const r = await source();
      if (!(r.CNY > 0 && r.EUR > 0)) continue;
      rates = { USD: 1, CNY: r.CNY, EUR: r.EUR };
      rateInfo = { live: true, date: r.date, fetchedAt: Date.now() };
      localStorage.setItem(RATE_KEY, JSON.stringify({ rates, date: r.date, fetchedAt: rateInfo.fetchedAt }));
      renderAll();
      return;
    } catch (e) { /* try the next source */ }
  }
}

function convert(v, from, to) {
  if (from === to) return v;
  return v / rates[from] * rates[to];
}

/* ================= data ================= */

const STORE_KEY = 'cost-per-day.v1';

/**
 * Categories, grouped: [id, emoji, typical years of use, Chinese, English].
 * The first 12 ids (phone, laptop, audio, shoes, clothes, game, appliance, furniture,
 * instrument, camera, vehicle, other) were the original ones; keep them so old saves still match.
 */
const CATEGORY_GROUPS = [
  { zh: '数码电子', en: 'Electronics', items: [
    ['phone', '📱', 3, '手机', 'Phone'],
    ['tablet', '📲', 4, '平板', 'Tablet'],
    ['laptop', '💻', 4, '笔记本电脑', 'Laptop'],
    ['desktop', '🖥️', 6, '台式电脑', 'Desktop PC'],
    ['monitor', '🖥️', 6, '显示器', 'Monitor'],
    ['keyboard', '⌨️', 5, '键盘', 'Keyboard'],
    ['mouse', '🖱️', 3, '鼠标', 'Mouse'],
    ['audio', '🎧', 2, '耳机', 'Headphones'],
    ['speaker', '🔊', 5, '音响', 'Speaker'],
    ['smartwatch', '⌚', 3, '智能手表 / 手环', 'Smartwatch'],
    ['camera', '📷', 5, '相机', 'Camera'],
    ['lens', '🔭', 8, '镜头', 'Camera lens'],
    ['drone', '🚁', 4, '无人机', 'Drone'],
    ['game', '🎮', 5, '游戏机', 'Game console'],
    ['vr', '🥽', 3, 'VR 眼镜', 'VR headset'],
    ['ereader', '📖', 5, '电子书阅读器', 'E-reader'],
    ['tv', '📺', 7, '电视', 'TV'],
    ['projector', '📽️', 6, '投影仪', 'Projector'],
    ['printer', '🖨️', 5, '打印机', 'Printer'],
    ['router', '📡', 4, '路由器', 'Router'],
    ['storage', '💾', 5, '硬盘 / U 盘', 'Storage drive'],
    ['charger', '🔋', 3, '充电器 / 充电宝', 'Charger / power bank'],
  ] },
  { zh: '家用电器', en: 'Appliances', items: [
    ['appliance', '🔌', 6, '其他家电', 'Other appliance'],
    ['fridge', '🧊', 12, '冰箱', 'Fridge'],
    ['washer', '🧺', 10, '洗衣机 / 烘干机', 'Washer / dryer'],
    ['aircon', '❄️', 10, '空调', 'Air conditioner'],
    ['heater', '🔥', 6, '取暖器', 'Heater'],
    ['fan', '🌀', 6, '风扇', 'Fan'],
    ['purifier', '🌬️', 6, '空气净化器', 'Air purifier'],
    ['vacuum', '🧹', 5, '吸尘器 / 拖把', 'Vacuum / mop'],
    ['robotvac', '🤖', 4, '扫地机器人', 'Robot vacuum'],
    ['microwave', '♨️', 8, '微波炉 / 烤箱', 'Microwave / oven'],
    ['airfryer', '🍟', 4, '空气炸锅', 'Air fryer'],
    ['ricecooker', '🍚', 6, '电饭煲', 'Rice cooker'],
    ['coffee', '☕', 6, '咖啡机', 'Coffee maker'],
    ['kettle', '🫖', 5, '电水壶', 'Kettle'],
    ['blender', '🥤', 5, '榨汁机 / 料理机', 'Blender'],
    ['hairdryer', '💨', 4, '吹风机 / 卷发棒', 'Hair dryer'],
    ['shaver', '🪒', 4, '剃须刀', 'Shaver'],
    ['toothbrush', '🪥', 3, '电动牙刷', 'Electric toothbrush'],
    ['lamp', '💡', 6, '台灯 / 灯具', 'Lamp'],
  ] },
  { zh: '家具家居', en: 'Home', items: [
    ['furniture', '🛋️', 8, '沙发 / 其他家具', 'Sofa / furniture'],
    ['bed', '🛏️', 10, '床', 'Bed'],
    ['mattress', '💤', 8, '床垫', 'Mattress'],
    ['bedding', '🛌', 3, '床品 / 枕头', 'Bedding / pillow'],
    ['chair', '🪑', 6, '椅子', 'Chair'],
    ['desk', '🪵', 8, '桌子', 'Desk / table'],
    ['wardrobe', '🚪', 12, '衣柜 / 柜子', 'Wardrobe / cabinet'],
    ['curtain', '🪟', 6, '窗帘', 'Curtains'],
    ['rug', '🧶', 6, '地毯', 'Rug'],
    ['decor', '🖼️', 8, '装饰品', 'Decor'],
    ['plant', '🪴', 3, '绿植', 'Plant'],
    ['cookware', '🍳', 5, '锅具', 'Cookware'],
    ['knife', '🔪', 8, '刀具', 'Knives'],
    ['tableware', '🍽️', 6, '餐具 / 杯子', 'Tableware'],
    ['tools', '🧰', 10, '工具', 'Tools'],
  ] },
  { zh: '服饰配件', en: 'Clothing & accessories', items: [
    ['clothes', '👕', 2, '衣服', 'Clothes'],
    ['coat', '🧥', 4, '外套 / 羽绒服', 'Coat / jacket'],
    ['pants', '👖', 2, '裤子', 'Pants'],
    ['dress', '👗', 3, '裙子', 'Dress'],
    ['shoes', '👟', 1, '运动鞋', 'Sneakers'],
    ['boots', '🥾', 3, '靴子', 'Boots'],
    ['heels', '👠', 3, '皮鞋 / 高跟鞋', 'Dress shoes / heels'],
    ['bag', '👜', 4, '包', 'Bag'],
    ['backpack', '🎒', 3, '双肩包', 'Backpack'],
    ['suitcase', '🧳', 6, '行李箱', 'Suitcase'],
    ['watch', '🕰️', 10, '手表', 'Watch'],
    ['glasses', '👓', 3, '眼镜', 'Glasses'],
    ['sunglasses', '🕶️', 3, '墨镜', 'Sunglasses'],
    ['jewelry', '💍', 10, '首饰', 'Jewelry'],
    ['hat', '🧢', 2, '帽子', 'Hat'],
    ['scarf', '🧣', 3, '围巾 / 手套', 'Scarf / gloves'],
  ] },
  { zh: '交通出行', en: 'Getting around', items: [
    ['vehicle', '🚗', 8, '汽车', 'Car'],
    ['suv', '🚙', 8, 'SUV', 'SUV'],
    ['motorcycle', '🏍️', 8, '摩托车', 'Motorcycle'],
    ['ebike', '🛵', 4, '电动车 / 电动自行车', 'E-bike / moped'],
    ['bike', '🚲', 6, '自行车', 'Bicycle'],
    ['scooter', '🛴', 3, '滑板车', 'Scooter'],
    ['skateboard', '🛹', 3, '滑板', 'Skateboard'],
    ['helmet', '⛑️', 4, '头盔', 'Helmet'],
    ['carparts', '🛞', 4, '轮胎 / 汽车配件', 'Tires / car parts'],
  ] },
  { zh: '运动户外', en: 'Sports & outdoors', items: [
    ['fitness', '🏋️', 6, '健身器材', 'Gym equipment'],
    ['treadmill', '🏃', 6, '跑步机', 'Treadmill'],
    ['yoga', '🧘', 3, '瑜伽用品', 'Yoga gear'],
    ['ball', '⚽', 2, '足球', 'Soccer'],
    ['basketball', '🏀', 2, '篮球', 'Basketball'],
    ['tennis', '🎾', 4, '网球 / 羽毛球', 'Tennis / badminton'],
    ['golf', '⛳', 6, '高尔夫', 'Golf'],
    ['ski', '🎿', 6, '滑雪', 'Ski / snowboard'],
    ['surf', '🏄', 5, '冲浪 / 水上', 'Surf / water sports'],
    ['swim', '🏊', 2, '游泳', 'Swimming'],
    ['tent', '⛺', 5, '露营装备', 'Camping gear'],
    ['fishing', '🎣', 6, '钓鱼', 'Fishing'],
  ] },
  { zh: '爱好娱乐', en: 'Hobbies', items: [
    ['instrument', '🎸', 8, '吉他 / 其他乐器', 'Guitar / instrument'],
    ['piano', '🎹', 15, '钢琴 / 电子琴', 'Piano / keyboard'],
    ['drum', '🥁', 10, '鼓', 'Drums'],
    ['violin', '🎻', 10, '小提琴', 'Violin'],
    ['art', '🎨', 3, '画画用品', 'Art supplies'],
    ['books', '📚', 5, '书', 'Books'],
    ['boardgame', '🎲', 5, '桌游', 'Board games'],
    ['lego', '🧱', 10, '乐高 / 积木', 'LEGO / blocks'],
    ['toy', '🧸', 3, '玩具 / 手办', 'Toys / figures'],
    ['sewing', '🧵', 8, '缝纫 / 手工', 'Sewing / crafts'],
  ] },
  { zh: '个护健康', en: 'Personal care & health', items: [
    ['skincare', '🧴', 1, '护肤品', 'Skincare'],
    ['makeup', '💄', 1, '化妆品', 'Makeup'],
    ['perfume', '🌸', 2, '香水', 'Perfume'],
    ['massage', '💆', 4, '按摩仪', 'Massager'],
    ['medical', '🩺', 5, '医疗 / 健康设备', 'Health device'],
  ] },
  { zh: '宠物母婴', en: 'Pets & baby', items: [
    ['pet', '🐾', 3, '宠物用品', 'Pet supplies'],
    ['stroller', '👶', 3, '婴儿车', 'Stroller'],
    ['baby', '🍼', 2, '母婴用品', 'Baby gear'],
  ] },
  { zh: '其他', en: 'Other', items: [
    ['gift', '🎁', 3, '礼物', 'Gift'],
    ['other', '📦', 3, '其他', 'Other'],
  ] },
];
const CATEGORIES = CATEGORY_GROUPS.flatMap(g => g.items.map(([id, emoji, years, zh, en]) => ({ id, emoji, years, zh, en })));
const catById = id => CATEGORIES.find(c => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
const catLabel = c => (lang === 'zh' ? c.zh : c.en);
const groupOf = id => CATEGORY_GROUPS.findIndex(g => g.items.some(([gid]) => gid === id));

/* ---------- category picker: groups first, tap a group to unfold its categories ---------- */

const openGroups = new Set();

function setCategory(id, fireChange = true) {
  const c = catById(id);
  const input = $('#categoryInput');
  const changed = input.value !== c.id;
  input.value = c.id;
  const g = CATEGORY_GROUPS[groupOf(c.id)];
  $('#catCurrent').innerHTML = `<span>${c.emoji} ${esc(catLabel(c))}</span><small>${g ? esc(lang === 'zh' ? g.zh : g.en) : ''}</small>`;
  if (changed && fireChange) input.dispatchEvent(new Event('change'));
}

function renderCatPanel() {
  const current = $('#categoryInput').value;
  $('#catPanel').innerHTML = CATEGORY_GROUPS.map((g, i) => {
    const open = openGroups.has(i);
    const hasCurrent = g.items.some(([id]) => id === current);
    return `
      <div class="cat-group${open ? ' open' : ''}">
        <button type="button" class="cat-group-head${hasCurrent ? ' has-current' : ''}" data-group="${i}" aria-expanded="${open}">
          <span class="cat-group-emoji">${g.items[0][1]}</span>
          <span class="cat-group-name">${esc(lang === 'zh' ? g.zh : g.en)}</span>
          <span class="cat-group-count">${g.items.length}</span>
          <span class="cat-arrow" aria-hidden="true">▸</span>
        </button>
        <div class="cat-items"${open ? '' : ' hidden'}>
          ${g.items.map(([id]) => {
            const c = catById(id);
            return `<button type="button" class="cat-item${id === current ? ' selected' : ''}" data-cat="${id}">${c.emoji} ${esc(catLabel(c))}</button>`;
          }).join('')}
        </div>
      </div>`;
  }).join('');
}

function toggleCatPanel(show) {
  const panel = $('#catPanel');
  const open = show ?? panel.hidden;
  if (open) {
    openGroups.clear();
    const g = groupOf($('#categoryInput').value);
    if (g >= 0) openGroups.add(g); // unfold the group of what's picked now
    renderCatPanel();
  }
  panel.hidden = !open;
  $('#catCurrent').setAttribute('aria-expanded', String(open));
}

// ($ is defined further down, so these two use getElementById.)
document.getElementById('catCurrent').addEventListener('click', e => { e.preventDefault(); toggleCatPanel(); });

document.getElementById('catPanel').addEventListener('click', e => {
  const head = e.target.closest('[data-group]');
  if (head) {
    const i = +head.dataset.group;
    if (openGroups.has(i)) openGroups.delete(i); else openGroups.add(i);
    renderCatPanel();
    return;
  }
  const item = e.target.closest('[data-cat]');
  if (item) {
    setCategory(item.dataset.cat);
    toggleCatPanel(false);
  }
});

/** Older saves used '$' / '¥' symbols. */
function normCur(c, fallback = 'USD') {
  if (typeof c === 'string' && Object.prototype.hasOwnProperty.call(CURRENCIES, c)) return c;
  if (c === '$') return 'USD';
  if (c === '¥') return 'CNY';
  if (c === '€') return 'EUR';
  return fallback;
}

let state = load();

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY));
    if (raw && Array.isArray(raw.items)) {
      const currency = normCur(raw.currency);
      return { items: sanitizeItems(raw.items, currency), currency };
    }
  } catch (e) { /* start fresh */ }
  return { items: [], currency: lang === 'zh' ? 'CNY' : 'USD' };
}

function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
    markChanged();
    return true;
  } catch (e) {
    alert(t('saveFailed'));
    return false;
  }
}

/* ---------- backup reminder: when the data last changed and was last exported ---------- */

const BACKUP_KEY = 'cost-per-day.backup';

function backupInfo() {
  try { return JSON.parse(localStorage.getItem(BACKUP_KEY)) || {}; } catch (e) { return {}; }
}

function setBackupInfo(patch) {
  try { localStorage.setItem(BACKUP_KEY, JSON.stringify({ ...backupInfo(), ...patch })); } catch (e) { /* not critical */ }
}

function markChanged() { setBackupInfo({ lastChange: Date.now() }); }

function num(v, fallback = 0) {
  const n = parseFloat(v);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

function isRealDate(s) {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const [y, m, d] = s.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
}

function sanitizeItem(it, defaultCur) {
  if (!it || typeof it !== 'object' || typeof it.name !== 'string' || !it.name.trim() || !isRealDate(it.date)) return null;
  return {
    id: String(it.id || uid()),
    name: it.name.trim().slice(0, 80),
    category: catById(it.category).id,
    price: num(it.price),
    currency: normCur(it.currency, defaultCur),
    date: it.date,
    years: Math.max(0.1, num(it.years, 3)),
    resale: num(it.resale),
    repairs: num(it.repairs),
    satisfaction: [1, 2, 3, 4, 5].includes(+it.satisfaction) ? +it.satisfaction : 3,
    note: String(it.note || '').slice(0, 120),
    image: safeImage(it.image),
    desc: typeof it.desc === 'string' ? it.desc.slice(0, 160) : '',
    // Sold / no longer used: the day it stopped and what it sold for. '' = still in use.
    endDate: isRealDate(it.endDate) && it.endDate >= it.date ? it.endDate : '',
    soldPrice: num(it.soldPrice),
  };
}

const isRetired = item => !!item.endDate;

/**
 * Only Wikimedia image URLs and photos the person uploaded (small JPEG data URLs) are kept,
 * so an imported file can't point the page anywhere else.
 * Wikimedia serves thumbnails only at standard widths, so any width is moved to 250px.
 */
function safeImage(url) {
  if (typeof url !== 'string') return '';
  if (/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(url) && url.length < 200000) return url;
  if (!/^https:\/\/(thumb|upload)\.wikimedia\.org\/[^\s"'<>]+$/.test(url)) return '';
  return url.replace(/\/\d+px-/, '/250px-');
}

/** Shrinks a photo the person picked to at most 320px and returns a JPEG data URL. */
function photoToDataURL(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const src = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, 320 / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(src);
      resolve(canvas.toDataURL('image/jpeg', 0.8));
    };
    img.onerror = () => { URL.revokeObjectURL(src); reject(new Error('bad image')); };
    img.src = src;
  });
}

/** Cleans a list of items; gives any duplicate id a fresh one. */
function sanitizeItems(list, defaultCur) {
  const seen = new Set();
  return list.map(it => sanitizeItem(it, defaultCur)).filter(Boolean).map(it => {
    if (seen.has(it.id)) it.id = uid();
    seen.add(it.id);
    return it;
  });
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

/**
 * Days in use, counting the purchase day as day 1. 0 if bought in the future.
 * A retired item stops counting on its end date.
 */
function daysUsed(item) {
  const n = new Date();
  const today = new Date(n.getFullYear(), n.getMonth(), n.getDate());
  const start = parseDate(item.date);
  // "Stopped using on" is the first day it wasn't used, so that day doesn't count (minimum 1 day).
  if (item.endDate) return Math.max(1, Math.round((parseDate(item.endDate) - start) / DAY));
  const diff = Math.round((today - start) / DAY);
  return diff < 0 ? 0 : diff + 1;
}

/**
 * All money values in the display currency.
 * In use: price + repairs − what it could sell for now. Retired: price + repairs − what it sold for.
 * paidOff: the money back is at least what was spent, so it cost nothing (net shows as 0).
 */
function stats(item) {
  const days = daysUsed(item);
  const back = isRetired(item) ? item.soldPrice : item.resale;
  const raw = item.price + item.repairs - back;
  const net = convert(Math.max(0, raw), item.currency, state.currency);
  const expectedDays = Math.max(1, Math.round(item.years * 365));
  return {
    days,
    net,
    paidOff: raw <= 0 && back > 0,
    expectedDays,
    daily: days > 0 ? net / days : null,
    dailyAtEnd: net / expectedDays,
    progress: days / expectedDays,
  };
}

/* ================= formatting ================= */

function money(v, cur = state.currency) {
  if (v == null || !Number.isFinite(v)) return '—';
  const digits = Math.abs(v) >= 1000 ? 0 : 2;
  return CURRENCIES[cur] + v.toLocaleString(I18N[lang].locale, { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function duration(days) {
  const L = I18N[lang];
  if (days >= 730) return L.years((days / 365).toFixed(1));
  if (days >= 60) return L.months(Math.round(days / 30.44));
  return L.days(days);
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));

/* ================= static text ================= */

function applyStaticText() {
  document.documentElement.lang = I18N[lang].htmlLang;
  document.title = t('title');
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$('[data-cur-label]').forEach(el => { el.textContent = t(el.dataset.curLabel, { cur: CURRENCIES[state.currency] }); });
  $('#langBtn').textContent = lang === 'zh' ? 'EN' : '中文';
  $('#langBtn').setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换到中文');
  renderThemeBtn();

  const curOptions = Object.keys(CURRENCIES).map(c => `<option value="${c}">${t('cur' + c)}</option>`).join('');
  $('#currency').innerHTML = curOptions;
  $('#currency').value = state.currency;
  const itemCur = $('#itemCurrencySelect');
  const keep = itemCur.value;
  itemCur.innerHTML = curOptions;
  itemCur.value = keep || state.currency;

  setCategory($('#categoryInput').value, false);
  if (!$('#catPanel').hidden) renderCatPanel();
  $('#dialogTitle').textContent = t(editingId ? 'editTitle' : 'addTitle');
  $$('.lookup').forEach(box => { if (picks.has(box)) renderPick(box); });
}

function renderRateNote() {
  const vars = { cny: rates.CNY.toFixed(2), eur: rates.EUR.toFixed(3), date: rateInfo.date };
  $('#rateNote').textContent = t(rateInfo.live ? 'rateLive' : 'rateOffline', vars);
  // on computer screens the footer notes are cut to one line; hovering shows the whole text
  $$('.foot-note').forEach(el => { el.title = el.textContent; });
}

/* ================= items tab ================= */

function nextMilestone(s) {
  if (s.paidOff) return t('msPaidOff');
  if (s.daily == null || s.net === 0) return '';
  const steps = [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1, 0.5, 0.2, 0.1];
  const target = steps.find(x => x < s.daily - 1e-9);
  if (target == null) return t('msGreat', { v: money(s.daily) });
  const needDays = Math.ceil(s.net / target) - s.days;
  if (needDays <= 0) return '';
  return t('msNext', { time: duration(needDays), v: money(target) });
}

const SORTS = {
  dailyDesc: (a, b) => (stats(b).daily ?? Infinity) - (stats(a).daily ?? Infinity),
  dailyAsc: (a, b) => (stats(a).daily ?? Infinity) - (stats(b).daily ?? Infinity),
  newest: (a, b) => b.date.localeCompare(a.date),
  oldest: (a, b) => a.date.localeCompare(b.date),
  price: (a, b) => convert(b.price, b.currency, 'USD') - convert(a.price, a.currency, 'USD'),
  name: (a, b) => a.name.localeCompare(b.name, I18N[lang].locale),
};
let listQuery = '';
let listSort = 'dailyDesc';
let backupSnoozed = false;

function itemCard(item) {
  const s = stats(item);
  const cat = catById(item.category);
  const retired = isRetired(item);
  const pct = Math.min(100, Math.round(s.progress * 100));
  const over = s.progress >= 1;
  const priceText = money(item.price, item.currency)
    + (item.currency !== state.currency ? ` (${t('approx', { v: money(convert(item.price, item.currency, state.currency)) })})` : '');
  const top = `
    <div class="item-top">
      ${item.image
        ? `<div class="item-emoji has-img" data-emoji="${cat.emoji}"><img src="${esc(item.image)}" alt="" loading="lazy"></div>`
        : `<div class="item-emoji">${cat.emoji}</div>`}
      <div>
        <div class="item-name">${esc(item.name)}</div>
        <div class="item-meta">${priceText} · ${t('boughtOn', { date: item.date })}</div>
        ${item.desc ? `<div class="item-desc">${esc(item.desc)}</div>` : ''}
      </div>
      <button class="btn ghost small item-edit" data-action="edit" data-id="${esc(item.id)}">${t('edit')}</button>
    </div>`;

  if (retired) {
    return `
      <article class="card item retired">
        ${top}
        <div class="daily"><b>${money(s.daily)}</b><span>${t('perDayFinal')}</span></div>
        <div class="item-foot">
          <span>${t('usedFor', { time: duration(s.days) })} · ${item.soldPrice ? t('soldFor', { v: money(item.soldPrice, item.currency) }) : t('notSold')}</span>
          <span class="badge accent">${t('retiredBadge')}</span>
        </div>
        ${s.paidOff ? `<div class="milestone">${t('msPaidOff')}</div>` : ''}
      </article>`;
  }

  const badge = s.days === 0
    ? `<span class="badge accent">${t('notStarted')}</span>`
    : over
      ? `<span class="badge amber">${t('overLife')}</span>`
      : `<span class="badge teal">${t('lifeUsed', { pct })}</span>`;
  const milestone = nextMilestone(s);
  return `
    <article class="card item">
      ${top}
      <div class="daily">
        <b>${s.days === 0 ? '—' : money(s.daily)}</b><span>${t('perDay')}</span>
      </div>
      <div class="progress ${over ? 'over' : ''}" title="${esc(t('progressTitle', { days: s.days, total: s.expectedDays }))}"><i style="width:${pct}%"></i></div>
      <div class="item-foot">
        <span>${t('usedLine', { days: s.days, years: item.years })}</span>
        ${badge}
      </div>
      <div class="item-foot">
        <span>${t('atEnd', { v: money(s.dailyAtEnd) })}</span>
      </div>
      ${milestone ? `<div class="milestone">${milestone}</div>` : ''}
    </article>`;
}

function renderBackupBanner() {
  const el = $('#backupBanner');
  const info = backupInfo();
  const changedSince = (info.lastChange || 0) > (info.lastExport || 0);
  const staleDays = info.lastExport ? Math.floor((Date.now() - info.lastExport) / DAY) : Infinity;
  // Never backed up at all, or changed since the last backup and that was 3+ days ago.
  const show = state.items.length > 0 && !backupSnoozed && (!info.lastExport || (changedSince && staleDays >= 3));
  el.hidden = !show;
  if (!show) return;
  el.innerHTML = `
    <span>💾 ${info.lastExport ? t('backupStale', { time: duration(staleDays) }) : t('backupNever')}</span>
    <span class="banner-actions">
      <button class="btn small primary" data-backup="now">${t('backupNow')}</button>
      <button class="btn small ghost" data-backup="later">${t('backupLater')}</button>
    </span>`;
}

function renderItems() {
  const list = $('#itemList');
  const history = $('#historySection');
  const toolbar = $('#listToolbar');
  renderBackupBanner();

  if (state.items.length === 0) {
    toolbar.hidden = true;
    history.hidden = true;
    list.innerHTML = `
      <div class="empty card">
        <div class="big">🧾</div>
        <h3>${t('emptyTitle')}</h3>
        <p>${t('emptyText')}</p>
        <button class="btn primary" data-action="add">${t('emptyBtn')}</button>
      </div>`;
    return;
  }

  toolbar.hidden = state.items.length < 2 && !listQuery.trim(); // never hide an active search
  const q = listQuery.trim().toLowerCase();
  const shown = state.items
    .filter(i => !q || i.name.toLowerCase().includes(q) || catLabel(catById(i.category)).toLowerCase().includes(q))
    .sort(SORTS[listSort] || SORTS.dailyDesc);
  const active = shown.filter(i => !isRetired(i));
  const retired = shown.filter(isRetired);

  list.innerHTML = active.length
    ? active.map(itemCard).join('')
    : (q && !retired.length ? `<div class="empty card"><p>${t('noMatch', { q: esc(listQuery.trim()) })}</p></div>` : '');

  history.hidden = retired.length === 0;
  if (retired.length) {
    $('#historyTitle').textContent = t('historyTitle', { n: retired.length });
    $('#historyList').innerHTML = retired.map(itemCard).join('');
  }
}

function renderHeroStats() {
  const items = state.items;
  const active = items.filter(i => !isRetired(i));
  const total = items.reduce((sum, it) => sum + convert(it.price, it.currency, state.currency), 0);
  const dailyTotal = active.reduce((sum, it) => sum + (stats(it).daily || 0), 0);
  $('#heroStats').innerHTML = `
    <div class="stat"><b>${active.length}</b><span>${t('statCount')}</span></div>
    <div class="stat"><b>${money(total)}</b><span>${t('statTotal')}</span></div>
    <div class="stat"><b>${money(dailyTotal)}</b><span>${t('statDaily')}</span></div>`;
}

/* ================= item photo ================= */
function thumbHTML(image, emoji = '📦') {
  return `<div class="thumb" data-emoji="${emoji}">${image ? `<img src="${esc(image)}" alt="" loading="lazy">` : emoji}</div>`;
}

/** The pick made in each lookup box: the dialog's and each plan card's. */
const picks = new WeakMap();

function renderPick(box) {
  const pick = picks.get(box);
  const el = box.querySelector('.lookup-pick');
  el.innerHTML = pick && (pick.image || pick.desc)
    ? `<div class="pick">${thumbHTML(pick.image)}<div><b>${esc(pick.title)}</b><span>${esc(pick.desc)}</span></div>
       <button type="button" class="btn small ghost" data-unpick>${t('lookupRemove')}</button></div>`
    : '';
}

function setPick(box, pick) {
  if (pick) picks.set(box, pick); else picks.delete(box);
  renderPick(box);
}

document.addEventListener('click', e => {
  const box = e.target.closest('.lookup');
  if (box && e.target.closest('[data-unpick]')) setPick(box, null);
});

// "Upload photo": the person's own picture of the item.
document.addEventListener('change', async e => {
  if (!e.target.matches('.photo-input')) return;
  const box = e.target.closest('.lookup');
  const file = e.target.files[0];
  e.target.value = '';
  if (!file || !box) return;
  try {
    const image = await photoToDataURL(file);
    const input = box.querySelector('input[type="text"]');
    const prev = picks.get(box) || {};
    setPick(box, { title: input.value.trim() || prev.title || '', desc: prev.desc || '', image });
  } catch (err) {
    alert(t('photoBad'));
  }
});

// A photo that fails to load falls back to the category icon.
document.addEventListener('error', e => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement)) return;
  const holder = img.closest('.item-emoji, .thumb');
  if (!holder) return;
  holder.classList.remove('has-img');
  holder.textContent = holder.dataset.emoji || '📦';
}, true);

/* ================= dialog ================= */

const dialog = $('#itemDialog');
const form = $('#itemForm');
let editingId = null;
let yearsTouched = false;

function openDialog(item) {
  editingId = item ? item.id : null;
  yearsTouched = !!item;
  form.reset();
  applyStaticText();
  $('#deleteItemBtn').hidden = !item;
  const f = form.elements;
  f.itemName.value = item ? item.name : '';
  setCategory(item ? item.category : 'phone', false);
  toggleCatPanel(false);
  f.price.value = item ? item.price : '';
  f.itemCurrency.value = item ? item.currency : state.currency;
  f.date.value = item ? item.date : todayStr();
  f.years.value = item ? item.years : catById(f.category.value).years;
  f.resale.value = item && item.resale ? item.resale : '';
  f.repairs.value = item && item.repairs ? item.repairs : '';
  f.itemNote.value = item ? item.note : '';
  form.querySelector('details').open = !!(item && (item.resale || item.repairs || item.note));
  f.retired.checked = !!(item && item.endDate);
  f.endDate.value = item && item.endDate ? item.endDate : todayStr();
  f.soldPrice.value = item && item.soldPrice ? item.soldPrice : '';
  $('#retireFields').hidden = !f.retired.checked;
  $('#formError').hidden = true;
  const box = form.querySelector('.lookup');
  setPick(box, item && (item.image || item.desc) ? { title: item.name, image: item.image, desc: item.desc } : null);
  dialog.showModal();
  if (!item) f.itemName.focus();
}

form.elements.category.addEventListener('change', () => {
  if (!yearsTouched) form.elements.years.value = catById(form.elements.category.value).years;
});
form.elements.years.addEventListener('input', () => { yearsTouched = true; });
form.elements.retired.addEventListener('change', () => {
  $('#retireFields').hidden = !form.elements.retired.checked;
  $('#formError').hidden = true;
});

form.addEventListener('submit', e => {
  e.preventDefault();
  const f = form.elements;
  const retired = f.retired.checked;
  const endErr = !retired ? '' : (f.endDate.value && f.endDate.value < f.date.value) ? 'endBeforeStart'
    : (f.endDate.value > todayStr()) ? 'endFuture' : '';
  if (endErr) {
    $('#formError').textContent = t(endErr);
    $('#formError').hidden = false;
    return;
  }
  const existing = state.items.find(i => i.id === editingId);
  const before = existing ? { ...existing } : null;
  const item = sanitizeItem({
    ...(existing || {}),
    id: editingId || uid(),
    name: f.itemName.value,
    category: f.category.value,
    price: f.price.value,
    currency: f.itemCurrency.value,
    date: f.date.value,
    years: f.years.value,
    resale: f.resale.value,
    repairs: f.repairs.value,
    note: f.itemNote.value.trim(),
    image: (picks.get(form.querySelector('.lookup')) || {}).image || '',
    desc: (picks.get(form.querySelector('.lookup')) || {}).desc || '',
    endDate: retired ? (f.endDate.value || todayStr()) : '',
    soldPrice: retired ? f.soldPrice.value : 0,
  }, state.currency);
  if (!item) return;
  if (existing) Object.assign(existing, item);
  else state.items.push(item);
  if (!save()) {
    // Not saved: undo the change and keep the form open.
    if (existing) Object.assign(existing, before); else state.items.pop();
    return;
  }
  dialog.close();
  renderAll();
  toast(existing ? t('toastSaved') : t('toastAdded', { name: item.name }));
});

$('#cancelBtn').addEventListener('click', () => dialog.close());
$('#deleteItemBtn').addEventListener('click', () => {
  const item = state.items.find(i => i.id === editingId);
  if (!item || !confirm(t('confirmDelete', { name: item.name }))) return;
  const before = state.items;
  state.items = state.items.filter(i => i.id !== editingId);
  if (!save()) { state.items = before; return; }
  dialog.close();
  renderAll();
  toast(t('toastDeleted'));
});
dialog.addEventListener('close', () => { editingId = null; });

document.addEventListener('click', e => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  if (btn.dataset.action === 'add') openDialog(null);
  if (btn.dataset.action === 'edit') openDialog(state.items.find(i => i.id === btn.dataset.id));
});
$('#addItemBtn').addEventListener('click', () => openDialog(null));

/* ================= plan tab (amounts in display currency) ================= */

function readPlan(card) {
  const get = f => card.querySelector(`[data-field="${f}"]`).value;
  const price = num(get('price'));
  const years = num(get('years'));
  const resale = Math.min(num(get('resale')), price);
  if (!price || !years) return null;
  return { name: get('name').trim(), price, years, resale, daily: (price - resale) / (years * 365) };
}

function renderPlan() {
  const compare = $('#compareToggle').checked;
  $('[data-plan="b"]').hidden = !compare;

  const results = {};
  $$('.plan-card').forEach(card => {
    const box = card.querySelector('[data-result]');
    const r = readPlan(card);
    results[card.dataset.plan] = r;
    if (!r) {
      box.className = 'plan-result placeholder';
      box.textContent = t('planEmpty');
      return;
    }
    box.className = 'plan-result';
    box.innerHTML = `
      <div class="big">${money(r.daily)} <small style="font-size:15px;font-weight:600">${t('perDay')}</small></div>
      <div class="sub">${t('planPerMonthYear', { m: money(r.daily * 30.44), y: money(r.daily * 365) })}</div>
      ${r.resale ? `<div class="sub">${t('planResale', { r: money(r.resale), n: money(r.price - r.resale) })}</div>` : ''}`;
  });

  const verdict = $('#compareVerdict');
  const a = results.a, b = results.b;
  if (compare && a && b) {
    const nameA = a.name || t('optionA'), nameB = b.name || t('optionB');
    if (Math.abs(a.daily - b.daily) < 0.005) {
      verdict.textContent = t('verdictSame', { v: money(a.daily) });
    } else {
      const [cheap, dear, cheapName] = a.daily < b.daily ? [a, b, nameA] : [b, a, nameB];
      const diff = dear.daily - cheap.daily;
      verdict.textContent = t('verdict', {
        pre: cheap.price > dear.price ? t('verdictPricier') : '',
        cheap: cheapName, diff: money(diff), year: money(diff * 365), years: cheap.years,
      });
    }
    verdict.hidden = false;
  } else {
    verdict.hidden = true;
  }
}

$('#panel-plan').addEventListener('input', renderPlan);
$('#compareToggle').addEventListener('change', renderPlan);

/* ================= upgrade tab ================= */

function upgradeItem() {
  return state.items.find(i => i.id === $('#upgradeItem').value);
}

function renderUpgradeSelect() {
  const sel = $('#upgradeItem');
  const prev = sel.value;
  const active = state.items.filter(i => !isRetired(i));
  if (active.length === 0) {
    sel.innerHTML = `<option value="">${t('upgradeNone')}</option>`;
    sel.disabled = true;
  } else {
    sel.disabled = false;
    sel.innerHTML = active.map(i => `<option value="${esc(i.id)}">${catById(i.category).emoji} ${esc(i.name)}</option>`).join('');
    if (active.some(i => i.id === prev)) sel.value = prev;
  }
  syncUpgradeInputs();
}

/** Repairs are entered in the item's own currency. */
function syncUpgradeInputs() {
  const item = upgradeItem();
  $('#upgradeRepairsLabel').textContent = t('repairsSoFar', { cur: CURRENCIES[item ? item.currency : state.currency] });
  if (!item) return;
  $('#upgradeSatisfaction').value = String(item.satisfaction);
  $('#upgradeRepairs').value = item.repairs || '';
}

function renderUpgrade() {
  const out = $('#upgradeResult');
  const item = upgradeItem();
  if (!item) { out.innerHTML = ''; return; }

  const s = stats(item);
  const sat = item.satisfaction;
  // A free item with repair costs counts as fully "repaired away".
  const repairRatio = item.price ? item.repairs / item.price : (item.repairs > 0 ? 1 : 0);
  const usage = s.progress;
  const newPrice = num($('#upgradeNewPrice').value);
  const newYears = num($('#upgradeNewYears').value, 3) || 3;

  let level, title;
  if (s.days === 0) {
    level = 'keep'; title = t('advNotStarted');
  } else if (sat <= 1 || (sat <= 2 && usage >= 0.5) || (repairRatio >= 0.3 && usage >= 0.6)) {
    level = 'change'; title = t('advChange');
  } else if (sat >= 4 || (usage < 0.5 && sat >= 3)) {
    level = 'keep'; title = t('advKeep');
  } else {
    level = 'think'; title = t('advThink');
  }

  const reasons = [];
  if (s.days > 0) {
    reasons.push(t('rUsed', { time: duration(s.days), pct: Math.round(usage * 100), v: money(s.daily) }));
    reasons.push(usage < 1 ? t('rCheaperLater', { years: item.years, v: money(s.dailyAtEnd) }) : t('rOver'));
  }
  if (sat >= 4) reasons.push(t('rLikeIt'));
  if (sat <= 2) reasons.push(t('rDislike'));
  if (repairRatio >= 0.3) reasons.push(t('rRepairsHigh', { pct: Math.round(repairRatio * 100) }));
  else if (item.repairs > 0) reasons.push(t('rRepairsLow', { v: money(item.repairs, item.currency) }));

  let newDaily = null;
  if (newPrice > 0) {
    const credit = Math.min(convert(item.resale, item.currency, state.currency), newPrice);
    newDaily = (newPrice - credit) / (newYears * 365);
    reasons.push(t('rNew', { credit: credit ? t('rNewCredit', { v: money(credit) }) : '', years: newYears, v: money(newDaily) }));
    reasons.push(t('rSunk'));
  }

  // Repair vs. replace, side by side (amounts in the display currency).
  const quote = num($('#upgradeRepairQuote').value);
  const repairYears = num($('#upgradeRepairYears').value, 1) || 1;
  let compare = '';
  if (quote > 0 && newDaily != null) {
    const repairDaily = quote / (repairYears * 365);
    const diff = Math.abs(repairDaily - newDaily);
    const verdict = diff < 0.005 ? t('cmpSame')
      : repairDaily < newDaily ? t('cmpRepairCheaper', { v: money(diff) }) : t('cmpReplaceCheaper', { v: money(diff) });
    const win = repairDaily <= newDaily ? 'repair' : 'replace';
    compare = `
      <div class="compare">
        <div class="cmp ${win === 'repair' ? 'win' : ''}"><span>🔧 ${t('cmpRepair')}</span><b>${money(repairDaily)}</b><small>${t('perDay')}</small></div>
        <div class="cmp ${win === 'replace' ? 'win' : ''}"><span>🛒 ${t('cmpReplace')}</span><b>${money(newDaily)}</b><small>${t('perDay')}</small></div>
        <p class="cmp-verdict">${esc(verdict)}</p>
      </div>`;
  } else if (quote > 0 || newPrice > 0) {
    compare = `<p class="hint">${t('cmpHint')}</p>`;
  }

  out.innerHTML = `
    <div class="advice ${level}">
      <h4>${title}</h4>
      <ul>${reasons.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
    </div>
    ${compare}`;
}

$('#upgradeItem').addEventListener('change', () => { syncUpgradeInputs(); renderUpgrade(); });
$('#upgradeSatisfaction').addEventListener('change', () => {
  const item = upgradeItem();
  if (item) { item.satisfaction = +$('#upgradeSatisfaction').value; save(); }
  renderUpgrade();
});
$('#upgradeRepairs').addEventListener('input', () => {
  const item = upgradeItem();
  if (item) { item.repairs = num($('#upgradeRepairs').value); save(); renderItems(); renderHeroStats(); }
  renderUpgrade();
});
$('#upgradeNewPrice').addEventListener('input', renderUpgrade);
$('#upgradeNewYears').addEventListener('input', renderUpgrade);
$('#upgradeRepairQuote').addEventListener('input', renderUpgrade);
$('#upgradeRepairYears').addEventListener('input', renderUpgrade);

/* ================= stats tab ================= */

/** A list of horizontal bars: [{ label, value }], biggest first. */
function barList(rows, fmt) {
  const max = Math.max(...rows.map(r => r.value), 0) || 1;
  return `<div class="bars">${rows.map(r => `
    <div class="bar-row">
      <span class="bar-label">${r.label}</span>
      <span class="bar-track"><i style="width:${Math.max(2, (r.value / max) * 100).toFixed(1)}%"></i></span>
      <span class="bar-value">${fmt(r.value)}</span>
    </div>`).join('')}</div>`;
}

function renderStats() {
  const body = $('#statsBody');
  if (!state.items.length) {
    body.innerHTML = `<div class="empty card"><div class="big">📊</div><p>${t('statsEmpty')}</p></div>`;
    return;
  }
  const groupName = g => `${g.items[0][1]} ${esc(lang === 'zh' ? g.zh : g.en)}`;
  const byGroup = (items, value) => CATEGORY_GROUPS
    .map((g, i) => ({ label: groupName(g), value: items.filter(it => groupOf(it.category) === i).reduce((s, it) => s + value(it), 0) }))
    .filter(r => r.value > 0)
    .sort((a, b) => b.value - a.value);

  const active = state.items.filter(i => !isRetired(i));
  const daily = byGroup(active, it => stats(it).daily || 0);
  const spent = byGroup(state.items, it => convert(it.price, it.currency, state.currency));

  // Last 12 months, oldest first.
  const now = new Date();
  const months = Array.from({ length: 12 }, (_, k) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 11 + k, 1);
    return { key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`, label: `${d.getMonth() + 1}`, value: 0 };
  });
  state.items.forEach(it => {
    const m = months.find(x => x.key === it.date.slice(0, 7));
    if (m) m.value += convert(it.price, it.currency, state.currency);
  });
  const mMax = Math.max(...months.map(m => m.value), 0) || 1;
  const monthChart = `<div class="cols">${months.map(m => `
    <div class="col" title="${m.key}: ${money(m.value)}">
      <span class="col-value">${m.value ? money(m.value) : ''}</span>
      <span class="col-bar"><i style="height:${m.value ? Math.max(3, (m.value / mMax) * 100).toFixed(1) : 0}%"></i></span>
      <span class="col-label">${m.label}${lang === 'zh' ? '月' : ''}</span>
    </div>`).join('')}</div>`;

  body.innerHTML = `
    ${daily.length ? `<div class="card"><h3>${t('statsByGroup')}</h3>${barList(daily, v => `${money(v)} ${t('perDay')}`)}</div>` : ''}
    <div class="card"><h3>${t('statsSpentByGroup')}</h3>${barList(spent, v => money(v))}</div>
    <div class="card stats-wide"><h3>${t('statsByMonth')}</h3>${monthChart}</div>`;
}

/* ================= list toolbar & backup banner ================= */

$('#listSearch').addEventListener('input', e => { listQuery = e.target.value; renderItems(); });
$('#listSort').addEventListener('change', e => { listSort = e.target.value; renderItems(); });
$('#backupBanner').addEventListener('click', e => {
  const b = e.target.closest('[data-backup]');
  if (!b) return;
  if (b.dataset.backup === 'now') $('#exportBtn').click();
  else { backupSnoozed = true; renderBackupBanner(); }
});

/* ================= tabs ================= */

$$('.tab').forEach(tab => tab.addEventListener('click', () => {
  $$('.tab').forEach(x => { x.classList.toggle('active', x === tab); x.setAttribute('aria-selected', x === tab); });
  $$('.panel').forEach(p => p.classList.toggle('active', p.id === `panel-${tab.dataset.tab}`));
  if (tab.dataset.tab === 'upgrade') renderUpgrade();
  if (tab.dataset.tab === 'stats') renderStats();
}));

/* ================= language, currency, backup ================= */

$('#langBtn').addEventListener('click', () => {
  lang = lang === 'zh' ? 'en' : 'zh';
  localStorage.setItem(LANG_KEY, lang);
  const old = $('.toast');
  if (old) old.hidden = true;
  renderAll();
});

/* Appearance: follow the system (default), always light, or always dark.
   index.html sets data-theme before the first paint; this keeps it in step afterwards. */
const THEME_KEY = 'cost-per-day.theme';
const THEMES = ['system', 'light', 'dark'];
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
let themePref = (() => {
  try { const v = localStorage.getItem(THEME_KEY); return THEMES.includes(v) ? v : 'system'; } catch (e) { return 'system'; }
})();

function applyTheme() {
  const dark = themePref === 'dark' || (themePref === 'system' && darkQuery.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = dark ? '#1b1714' : '#e8704a';
}

function renderThemeBtn() {
  const key = { system: 'themeSystem', light: 'themeLight', dark: 'themeDark' }[themePref];
  const name = t(key);
  const btn = $('#themeBtn');
  btn.innerHTML = `<span class="theme-icon">${esc(name.split(' ')[0])}</span><span class="theme-label">${esc(name.split(' ').slice(1).join(' '))}</span>`;
  btn.title = t('themeTitle', { name: name.split(' ').slice(1).join(' ') });
  btn.setAttribute('aria-label', btn.title);
}

$('#themeBtn').addEventListener('click', () => {
  themePref = THEMES[(THEMES.indexOf(themePref) + 1) % THEMES.length];
  try { localStorage.setItem(THEME_KEY, themePref); } catch (e) { /* still switches for this visit */ }
  applyTheme();
  renderThemeBtn();
});
darkQuery.addEventListener('change', () => { if (themePref === 'system') applyTheme(); });
applyTheme();

/** Amounts typed in the calculators are in the display currency; convert them when it changes. */
function convertDrafts(from, to) {
  if (from === to) return;
  $$('#panel-plan [data-field="price"], #panel-plan [data-field="resale"], #upgradeNewPrice, #upgradeRepairQuote').forEach(input => {
    const v = parseFloat(input.value);
    if (Number.isFinite(v)) input.value = Math.round(convert(v, from, to) * 100) / 100;
  });
}

$('#currency').addEventListener('change', e => {
  const to = e.target.value;
  convertDrafts(state.currency, to);
  state.currency = to;
  save();
  renderAll();
});

$('#exportBtn').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify({ app: 'cost-per-day', version: 2, ...state }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${t('backupName')}-${todayStr()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  setBackupInfo({ lastExport: Date.now() });
  renderBackupBanner();
  toast(t('toastExported'));
});

$('#importFile').addEventListener('change', async e => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!data || data.app !== 'cost-per-day' || !Array.isArray(data.items)) throw new Error('bad file');
    const currency = normCur(data.currency, state.currency);
    const items = sanitizeItems(data.items, currency);
    const skipped = data.items.length - items.length;
    const skip = skipped ? t('importSkip', { n: skipped }) : '';
    if (!confirm(t('confirmImport', { n: items.length, skip, cur: state.items.length }))) return;
    const previous = state;
    state = { items, currency };
    if (!save()) { state = previous; return; }
    convertDrafts(previous.currency, state.currency);
    renderAll();
    toast(t('toastImported'));
  } catch (err) {
    alert(t('importBad'));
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
  applyStaticText();
  renderRateNote();
  renderHeroStats();
  renderItems();
  renderPlan();
  renderUpgradeSelect();
  renderUpgrade();
  renderStats();
}

renderAll();
refreshRates();
setInterval(refreshRates, RATE_MAX_AGE);

// Installable app + works offline (see sw.js).
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => { /* the site still works without it */ });
}

// Install button: one tap where the browser supports it, otherwise step-by-step instructions.
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let installPrompt = null;
$('#installBtn').hidden = isStandalone(); // already opened as the installed app: nothing to install
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installPrompt = e; });
window.addEventListener('appinstalled', () => { $('#installBtn').hidden = true; installPrompt = null; toast(t('installDone')); });
$('#installBtn').addEventListener('click', async () => {
  if (installPrompt) {
    installPrompt.prompt();
    try { await installPrompt.userChoice; } catch (e) { /* ignore */ }
    installPrompt = null;
    return;
  }
  const key = isIOS ? 'installIOS' : /android/i.test(navigator.userAgent) ? 'installAndroid' : 'installDesktop';
  const steps = I18N[lang][key] || I18N.zh[key];
  $('#installSteps').innerHTML = '<ol>' + steps.map(s => `<li>${esc(s)}</li>`).join('') + '</ol>';
  $('#installDialog').showModal();
});

// Days change at midnight and rates go stale: refresh when the page comes back into view.
let lastDay = todayStr();
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  refreshRates();
  if (todayStr() !== lastDay) {
    lastDay = todayStr();
    renderAll();
  }
});
