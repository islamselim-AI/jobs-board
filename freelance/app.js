const { PLATFORMS, EXTRAS, DEFAULT_MARKS, LEVEL_LABEL } = window.__CONTENT;
const UPWORK = window.__CONTENT_UPWORK || [];

const T = {
  'a11y.skip': { ar: 'تخطَّ إلى المحتوى', en: 'Skip to content' },
  'brand.name': { ar: 'إسلام سليم', en: 'Islam Selim' },
  'brand.tag': { ar: 'عمل حر عن بعد', en: 'Remote freelance work' },
  'nav.label': { ar: 'الأقسام', en: 'Sections' },
  'nav.ar': { ar: 'بالعربي', en: 'Arabic' },
  'nav.gl': { ar: 'عالمي', en: 'Global' },
  'nav.other': { ar: 'الوظايف', en: 'Jobs' },
  'lbl.done': { ar: 'قدمت بالفعل', en: 'Account opened' },
  'lbl.imp': { ar: 'مهم', en: 'Important' },
  'lbl.low': { ar: 'غير مهم', en: 'Not important' },
  'lbl.drag': { ar: 'اسحب لإعادة الترتيب', en: 'Drag to reorder' },
  'lbl.details': { ar: 'التفاصيل', en: 'Details' },
  'lbl.hide': { ar: 'اقفل', en: 'Close' },
  'lbl.reset': { ar: 'إعادة ضبط الترتيب والعلامات', en: 'Reset order and marks' },
  'lbl.saved': { ar: 'العلامات والترتيب محفوظين ومتزامنين.', en: 'Marks and order are saved and synced.' },
  'lbl.savedNo': { ar: 'العلامات محفوظة على الجهاز ده بس.', en: 'Marks are saved on this device only.' },
  'lbl.missing': { ar: 'ناقص', en: 'Missing' },
  'lbl.applyHow': { ar: 'إزاي تبدأ', en: 'How to start' },
  'lbl.difficulty': { ar: 'الصعوبة', en: 'Difficulty' },
  'lbl.onlineQ': { ar: 'عن بعد', en: 'Remote' },
  'lbl.why': { ar: 'ليه تهمك', en: 'Why it fits' },
  'lbl.fees': { ar: 'العمولة والقبض', en: 'Fees & payout' },
  'lbl.jobFacts': { ar: 'البيانات', en: 'The facts' },
  'lbl.closedWhy': { ar: 'اترفضت لأن', en: 'Set aside because' },
  'miss.place': { ar: 'المكان', en: 'place' },
  'miss.pay': { ar: 'الفلوس', en: 'pay' },
  'miss.apply': { ar: 'طريقة التقديم', en: 'how to apply' },
  'miss.link': { ar: 'اللينك', en: 'link' },
  'lbl.matchStrong': { ar: 'مطابق لـ', en: 'Matches' },
  'lbl.matchLoose': { ar: 'قريب من', en: 'Near' },
  'f.excel': { ar: 'إكسل تحليلي', en: 'Analytical Excel' },
  'f.powerbi': { ar: 'Power BI', en: 'Power BI' },
  'f.sql': { ar: 'SQL وقواعد بيانات', en: 'SQL & databases' },
  'f.python': { ar: 'بايثون', en: 'Python' },
  'f.data': { ar: 'تحليل بيانات', en: 'Data analysis' },
  'f.teaching': { ar: 'تدريس وشرح', en: 'Teaching' },
  'f.video': { ar: 'صور وفيديو AI', en: 'AI visuals' },
  'f.arabic': { ar: 'العربي مع AI', en: 'Arabic & AI' },
  'f.web': { ar: 'تطوير ويب', en: 'Web development' },
  'st.platforms': { ar: 'منصة وفرصة', en: 'platforms & openings' },
  'st.start': { ar: 'ابدأ بيها', en: 'start here' },
  'st.checked': { ar: 'آخر فحص', en: 'checked' },
  'st.setaside': { ar: 'اترفضت', en: 'set aside' },
  "nav.uw": { ar: "Upwork", en: "Upwork" },
  "uw.eyebrow": { ar: "من حسابك على Upwork — اتفحص 25 و27 ديسمبر 2026", en: "From your Upwork account — checked 25 and 27 December 2026" },
  "uw.h1": { ar: "Upwork", en: "Upwork" },
  "uw.lead": { ar: "المنصة الأولى في الفلوس، ومكانها لوحدها. تحت فيها الإعلانات الحقيقية اللي شوفتها من حسابك، مرتبة بالأهم والأحدث، وكل إعلان معاه مسودة عرض إنجليزي مكتوبة على مقاسه — انت بتقراها وتعدّلها وتبعتها بنفسك.", en: "The platform with the most money, on its own. Below are the real ads I saw from your account, ordered by importance and recency, and each ad comes with an English proposal draft written for it: you read it, edit it, and send it yourself." },
  "uw.card.title": { ar: "قبل ما تصرف Connects", en: "Before you spend Connects" },
  "uw.chip1": { ar: "اقرا سطر الدولة تحت العنوان", en: "Read the country line under the title" },
  "uw.chip2": { ar: "عرض قصير مكتوب على الإعلان", en: "A short proposal written for that ad" },
  "uw.chip3": { ar: "ابعت على اللي انت شايف إنك تكسبه", en: "Bid only on what you think you can win" },
  "uw.list": { ar: "Upwork — الفرص والمسودات", en: "Upwork — openings and drafts" },
  "uw.listSub": { ar: "كل كارت مقفول؛ دوس «التفاصيل» تفتح المطلوب والسبب ومسودة العرض. علّم «مهم» للأولوية، و«قدمت بالفعل» بعد ما تبعت.", en: "Every card is closed; press «Details» to open the ask, the reason and the proposal draft. Mark «Important» for priority, and «Account opened» once you have applied." },
  "ar.eyebrow": { ar: "اتفحصت 23–27 ديسمبر 2026", en: "Checked 23-27 December 2026" },
  "ar.h1": { ar: "العمل الحر بالعربي", en: "Freelance work in Arabic" },
  "ar.lead": { ar: "المنصات العربية اللي بيجيلها شغل عن بعد، مقسومة بطريقتين: منصة تبيع عليها خدمة جاهزة، ومنصة بتزايد فيها على طلب حد نشر مشروعه. كل كارت فيه: بتاخد كام، وبتقبض إزاي من مصر، وبتعمل إيه أول ما تفتح حساب.", en: "The Arabic platforms where remote work actually arrives, split two ways: a platform where you sell a ready-made service, and a platform where you bid on a project someone posted. Every card says what you earn, how you get paid from Egypt, and what to do the moment you open an account." },
  "ar.card.title": { ar: "اللي هتبيعه هنا", en: "What you sell here" },
  "ar.chip1": { ar: "إكسل تحليلي وتقارير", en: "Analytical Excel and reports" },
  "ar.chip2": { ar: "Power BI · SQL · Python", en: "Power BI · SQL · Python" },
  "ar.chip3": { ar: "شرح وتدريب بالعربي", en: "Explaining and training in Arabic" },
  "ar.chip4": { ar: "تنفيذ عن بعد من مصر", en: "Delivered remotely from Egypt" },
  "ar.note": { ar: "السوق العربي في العمل الحر أغلبه منصتين لشركة حسوب: خمسات لبيع خدمة جاهزة، ومستقل للمزايدة على مشروع. الباقي شغل مباشر مع عملاء خليجيين، ووظايف شركات مش فريلانس.", en: "The Arabic freelance market is mostly two platforms from the Hsoub company: Khamsat for selling a ready service, and Mostaql for bidding on projects. The rest is direct work with Gulf clients, and company jobs rather than freelance." },
  "ar.list": { ar: "المنصات بالعربي", en: "The platforms, in Arabic" },
  "ar.listSub": { ar: "مرتبة من الأعلى قيمة ليك. الكارت مقفول وبين اسم المنصة وطريقتها؛ دوس «التفاصيل» تفتح العمولة والقبض والتقديم. علّم «قدمت بالفعل» لما تفتح حساب، و«مهم» لللي هتعمله الأول.", en: "Ordered from the highest value to you. Each card is closed and shows the platform and its method; press «Details» to open the commission, the payout and how to apply. Mark «Account opened» when you sign up, and «Important» for what you will do first." },
  "gl.eyebrow": { ar: "اتفحصت 23 ديسمبر 2026", en: "Checked 23 December 2026" },
  "gl.h1": { ar: "العمل الحر عالميًا", en: "Freelance work worldwide" },
  "gl.lead": { ar: "المنصات العالمية اللي بتدفع بالدولار، وبرضه مقسومة بطريقتين: تبيع خدمة، أو تزايد على طلب. الفلوس هنا أعلى بكتير من العربي، والمنافسة أشد — وكل كارت بيقولك بتفتح حساب إزاي وبتقبض إزاي من مصر.", en: "The global platforms that pay in dollars, also split two ways: sell a service, or bid on a request. The money here is much higher than the Arabic side and the competition is harder, and every card tells you how to open an account and how to get paid from Egypt." },
  "gl.card.title": { ar: "اللي بيتدفع فيه هناك", en: "What gets paid there" },
  "gl.chip1": { ar: "داشبوردات Power BI", en: "Power BI dashboards" },
  "gl.chip2": { ar: "إكسل وسكريبتات بايثون", en: "Excel and Python scripts" },
  "gl.chip3": { ar: "جلسات شرح برمجة وقواعد بيانات", en: "Live sessions on programming and databases" },
  "gl.chip4": { ar: "25–75 دولار للساعة في البيانات", en: "$25-75 an hour in data work" },
  "gl.note": { ar: "أهم حاجة تعرفها: أب ورك فيه أعلى أسعار، بس كتير من إعلانات البيانات والـBI مكتوب عليها «للمقيمين في أمريكا فقط» — السطر ده تحت عنوان الإعلان، ولو موجود مش هتقدر تبعت عرض. اتفحصت النهارده وشوفتها بعيني.", en: "The most important thing to know: Upwork carries the highest rates, but many data and BI ads say «US residents only». That line sits under the ad title, and when it is there you cannot send a proposal. Checked today and seen with my own eyes." },
  "gl.list": { ar: "المنصات العالمية", en: "The global platforms" },
  "gl.listSub": { ar: "مرتبة من الأعلى قيمة ليك. كل كارت بيقولك العمولة والقبض وطريقة الاشتراك، وكمان اللي بيتطلب فيها من مجالك.", en: "Ordered from the highest value to you. Every card gives the commission, the payout and how to sign up, plus what gets asked for in your field." },
  "foot.left": { ar: "كل عمولة وطريقة قبض اتفحصت من صفحة المنصة نفسها في 23 ديسمبر 2026.", en: "Every commission and payout method was checked on the platform's own page on 23 December 2026." },
  "foot.right": { ar: "الأرقام بتتغير: لو لقيت رقم مختلف على المنصة، هو الصح.", en: "The numbers change: if you see a different figure on the platform, the platform is right." },
  "uw.warn": { ar: "الإعلانات تحت اتفحصت واحدة واحدة من حسابك في 25 ديسمبر، واتعاد فحصها النهارده 27 ديسمبر: 28 إعلان لسه مفتوح، و4 اتقفلوا أو مش اتأكدوا فاتبدلوا بإعلانات مفتوحة. الإعلانات المقفولة على بلد تاني في قسم «اتفحصت واترفضت» بسببها.", en: "The ads below were checked one by one from your account on 25 December and re-checked today, 27 December: 28 are still open, and 4 had closed or could not be confirmed, so they were replaced with open ones. The ones locked to another country are in «Checked and set aside», with the reason." }
};

let lang = 'ar';
const tr = (v) => (v && typeof v === 'object' ? (v[lang] || v.ar || v.en || '') : v || '');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const el = (id) => document.getElementById(id);

const EMPTY = { marks: {}, order: {}, hidden: {}, ts: {} };
let board = JSON.parse(JSON.stringify(EMPTY));

async function loadBoard() {
  board = Object.assign(JSON.parse(JSON.stringify(EMPTY)), window.__STORE.local() || {});
  if (!board.ts) board.ts = {};
  try {
    const remote = await window.__STORE.get();
    if (remote) board = window.__STORE.merge(board, remote);
  } catch (e) { window.__STORE_ERROR = String((e && e.message) || e); }
  window.__STORE.save(board);
}
let saveTimer = null;
function persist() { clearTimeout(saveTimer); saveTimer = setTimeout(() => window.__STORE.save(board), 250); }
function touch(kind, id) { board.ts = board.ts || {}; board.ts[kind + ':' + id] = Date.now(); }
function markOf(id) { return Object.prototype.hasOwnProperty.call(board.marks, id) ? (board.marks[id] || {}) : (DEFAULT_MARKS[id] || {}); }

function missingList(e) {
  const out = [];
  if (!tr(e.place)) out.push('place');
  if (!tr(e.fact)) out.push('pay');
  if (!(EXTRAS[e.id] && tr(EXTRAS[e.id].apply))) out.push('apply');
  if (!(e.links || []).some((l) => l && l.href)) out.push('link');
  return out;
}

const SECTIONS = {
  uw: [
    { key: 'platform', title: { ar: 'المنصة', en: 'The platform' }, sub: { ar: 'حسابك، عمولتك، وطريقة قبضك من مصر.', en: 'Your account, fee and payout.' } },
    { key: 'excel', title: { ar: 'Excel', en: 'Excel' }, sub: { ar: 'ملفات ومعادلات وموديلات وتقارير — أقرب حاجة لخبرتك اليومية.', en: 'Spreadsheets and models.' } },
    { key: 'sql', title: { ar: 'SQL وقواعد البيانات', en: 'SQL & databases' }, sub: { ar: 'استعلامات وتنضيف بيانات وقواعد.', en: 'Queries and databases.' } },
    { key: 'python', title: { ar: 'Python', en: 'Python' }, sub: { ar: 'سكريبتات وأتمتة وواجهات API.', en: 'Scripts and automation.' } },
    { key: 'entry', title: { ar: 'إدخال البيانات', en: 'Data entry' }, sub: { ar: 'شغل إدخال وتنظيم بيانات — أقل سعر بس أسرع أول تقييم.', en: 'Data entry work.' } },
    { key: 'aivideo', title: { ar: 'فيديو AI', en: 'AI video' }, sub: { ar: 'توليد فيديو بالذكاء الاصطناعي — خط السوق اللي بيكبر.', en: 'AI generated video.' } },
    { key: 'web', title: { ar: 'الويب', en: 'Web' }, sub: { ar: 'ووردبريس وشوبيفاي وصفحات ومتاجر — شغل ويب مفتوح على أب ورك دلوقتي.', en: 'WordPress, Shopify and web builds open on Upwork now.' } },
    { key: 'aside', title: { ar: 'اتفحصت واترفضت', en: 'Checked and set aside' }, sub: { ar: 'إعلانات حقيقية اتفحصت واترفضت، والسبب مكتوب على كل واحد.', en: 'Real posts checked and set aside, each with its reason.' } }
  ],
  ar: [
    { key: 'sell', title: { ar: 'بيع خدمة جاهزة', en: 'Selling a service' }, sub: { ar: 'بتنشر خدمة بسعر، والمشتري بيشتريها من غير مفاوضات. أسرع طريق لأول دخل، وسقف السعر محدود.', en: 'You publish a service at a price and the buyer takes it.' } },
    { key: 'bid', title: { ar: 'مزايدة على طلب', en: 'Bidding on a request' }, sub: { ar: 'حد عنده مشروع بينشره، وأنت بتقدّم عرض. الفلوس أعلى، والمنافسة على العرض موجودة.', en: 'Someone posts a project and you bid.' } },
    { key: 'jobs', title: { ar: 'وظايف شركات عن بعد', en: 'Remote employment' }, sub: { ar: 'دي مش فريلانس: وظايف بعقد من شركات ومنظمات، والتقديم بسيرة.', en: 'Employment, not freelance.' } },
    { key: 'aside', title: { ar: 'اتفحصت واترفضت', en: 'Checked and set aside' }, sub: { ar: 'حاجات حقيقية اتفحصت واترفضت، وكل واحد مكتوب جنبه السبب بالظبط.', en: 'Real listings checked and set aside, with the exact reason.' } }
  ],
  gl: [
    { key: 'sell', title: { ar: 'بيع خدمة جاهزة', en: 'Selling a service' }, sub: { ar: 'منصات بتشتري منك خدمة جاهزة بالدولار. أول شغل أسرع، لكن السعر محدود بالمنافسة.', en: 'Sell a packaged service for dollars.' } },
    { key: 'bid', title: { ar: 'مزايدة على طلب', en: 'Bidding on a request' }, sub: { ar: 'إعلانات مشاريع بتقدّم عليها بعرض. أعلى فلوس في السوق، وأصعب بداية.', en: 'Bid on posted projects.' } },
    { key: 'arabic', title: { ar: 'العربي مع AI', en: 'Arabic with AI' }, sub: { ar: 'شغل بيتباع فيه لغتك العربية نفسها: تقييم وتدريب موديلات AI — أعلى سعر في الساعة على الصفحة.', en: 'Work where your Arabic is the product: evaluating and training AI models.' } },
    { key: 'aside', title: { ar: 'اتفحصت واترفضت', en: 'Checked and set aside' }, sub: { ar: 'إعلانات ومنصات حقيقية اتفحصت واترفضت، والسبب مكتوب على كل واحد.', en: 'Checked and set aside, with the reason.' } }
  ]
};

function linkButtons(links) {
  return (links || []).map((l) => {
    const cls = l.primary ? 'btn btn-sm btn-primary' : 'btn btn-sm btn-ghost';
    return '<a class="' + cls + '" href="' + esc(l.href) + '" target="_blank" rel="noopener noreferrer">' + esc(tr(l.label)) + '</a>';
  }).join('');
}

function matchChip(e) {
  const m = e.match;
  if (!m || !T['f.' + m.f]) return '';
  const word = esc(T[m.s ? 'lbl.matchStrong' : 'lbl.matchLoose'][lang]) + ' ' + esc(T['f.' + m.f][lang]);
  return '<span class="match-chip' + (m.s ? ' is-strong' : '') + '">' + word + '</span>';
}

function metaStrip(id) {
  const x = EXTRAS[id];
  if (!x) return '';
  const lvl = LEVEL_LABEL[x.level] ? tr(LEVEL_LABEL[x.level]) : '';
  return '<div class="job-meta">' +
    '<div class="meta"><span class="meta-label">' + esc(T['lbl.applyHow'][lang]) + '</span><span class="meta-value">' + esc(tr(x.apply)) + '</span></div>' +
    '<div class="meta"><span class="meta-label">' + esc(T['lbl.difficulty'][lang]) + '</span><span class="meta-value"><span class="lvl is-' + x.level + '">' + esc(lvl) + '</span> ' + esc(tr(x.difficulty)) + '</span></div>' +
    '<div class="meta"><span class="meta-label">' + esc(T['lbl.onlineQ'][lang]) + '</span><span class="meta-value">' + esc(tr(x.online)) + '</span></div>' +
    '</div>';
}

function toolsBar(id) {
  const m = markOf(id);
  return '<div class="card-tools">' +
    '<button type="button" class="mark-btn is-done' + (m.done ? ' is-on' : '') + '" data-mark="done" data-key="' + id + '" aria-pressed="' + (!!m.done) + '">✓ ' + esc(T['lbl.done'][lang]) + '</button>' +
    '<button type="button" class="mark-btn is-imp' + (m.imp === 'high' ? ' is-on' : '') + '" data-mark="high" data-key="' + id + '" aria-pressed="' + (m.imp === 'high') + '">★ ' + esc(T['lbl.imp'][lang]) + '</button>' +
    '<button type="button" class="mark-btn is-low' + (m.imp === 'low' ? ' is-on' : '') + '" data-mark="low" data-key="' + id + '" aria-pressed="' + (m.imp === 'low') + '">⊘ ' + esc(T['lbl.low'][lang]) + '</button>' +
    '<button type="button" class="expand-btn" data-expand="' + id + '" aria-expanded="false"><span class="expand-label">' + esc(T['lbl.details'][lang]) + '</span> <span class="caret">▾</span></button>' +
    '</div>';
}

function card(e, pos) {
  const m = markOf(e.id);
  const blocked = e.status === 'blocked';
  const cls = 'job-card is-collapsed' + (m.done ? ' is-done' : '') + (m.imp === 'high' ? ' is-imp' : '') + (m.imp === 'low' ? ' is-low' : '') + (blocked ? ' is-rejected' : '');
  const tag = (e.tag ? '<span class="job-tag is-' + (e.tone || 'open') + '">' + esc(tr(e.tag)) + '</span>' : '') + matchChip(e);
  const head = '<span class="job-num" aria-hidden="true">' + pos + '</span>' +
    '<div class="job-id"><span class="job-org">' + esc(tr(e.place)) + '</span>' +
    '<h3 class="job-role">' + esc(tr(e.name)) + '</h3>' +
    (tag ? '<div class="job-tags">' + tag + '</div>' : '') + '</div>';
  const reason = blocked ? '<p class="rej-reason"><b>' + esc(T['lbl.closedWhy'][lang]) + ': </b>' + esc(tr(e.why)) + '</p>' : '';
  const body = (blocked ? '' : '<p class="org-what">' + esc(tr(e.what)) + '</p><p class="job-why"><b>' + esc(T['lbl.why'][lang]) + ': </b>' + esc(tr(e.why)) + '</p>') +
    (e.fact ? '<p class="org-fact"><b>' + esc(T[e.side === 'uw' ? 'lbl.jobFacts' : 'lbl.fees'][lang]) + ': </b>' + esc(tr(e.fact)) + '</p>' : '') +
    (blocked ? '' : metaStrip(e.id)) +
    (e.proposal ? '<div class="proposal"><div class="prop-head">' + (lang === 'ar' ? 'مسودة العرض — إنجليزي، جاهزة تبعتها من حسابك' : 'Proposal draft') + '</div>' +
      '<pre class="prop-body">' + esc(e.proposal) + '</pre>' +
      '<button type="button" class="copy-btn" data-copy="' + e.id + '">' + (lang === 'ar' ? 'انسخ النص' : 'Copy') + '</button></div>' : '') +
    '<div class="job-links">' + linkButtons(e.links) + '</div>';
  return '<article class="' + cls + '" data-key="' + e.id + '">' +
    '<div class="job-top"><button type="button" class="drag-handle" data-drag="' + e.id + '" aria-label="' + esc(T['lbl.drag'][lang]) + '">⠿</button>' + head + '</div>' +
    reason + toolsBar(e.id) +
    '<div class="job-body" id="body-' + e.id + '" hidden>' + body + '</div></article>';
}

function sortList(tab, list) {
  const manual = board.order[tab] || [];
  const rank = (id) => { const i = manual.indexOf(id); return i === -1 ? 1000 + list.findIndex((e) => e.id === id) : i; };
  const impRank = (id) => { const m = markOf(id); return m.imp === 'high' ? 0 : m.imp === 'low' ? 2 : 1; };
  const doneRank = (id) => (markOf(id).done ? 1 : 0);
  return list.slice().sort((a, b) => {
    const d = doneRank(a.id) - doneRank(b.id);
    if (d !== 0) return d;
    const ma = missingList(a).length - missingList(b).length;
    if (ma !== 0) return ma;
    const ca = (a.match && a.match.s ? 0 : 1) - (b.match && b.match.s ? 0 : 1);
    if (ca !== 0) return ca;
    const ia = impRank(a.id) - impRank(b.id);
    if (ia !== 0) return ia;
    return rank(a.id) - rank(b.id);
  });
}

function renderTab(side) {
  const list = el(side + 'List');
  let pos = 0, html = '';
  const pool = (side === 'uw') ? PLATFORMS.concat(UPWORK) : PLATFORMS;
  SECTIONS[side].forEach((sec) => {
    const items = pool.filter((e) => e.side === side && e.mode === sec.key && !board.hidden[e.id]);
    if (!items.length) return;
    const sorted = sortList(side + '-' + sec.key, items);
    html += '<section class="group" data-group="' + sec.key + '">' +
      '<div class="group-head"><h3 class="group-title">' + esc(tr(sec.title)) + '</h3><span class="group-count">' + sorted.length + '</span></div>' +
      (sec.sub ? '<p class="group-sub">' + esc(tr(sec.sub)) + '</p>' : '') +
      sorted.map((e) => { pos += 1; return card(e, pos); }).join('') + '</section>';
  });
  list.innerHTML = html + '<button type="button" class="reset-btn" data-reset="' + side + '">↺ ' + esc(T['lbl.reset'][lang]) + '</button>';
  const note = el(side + 'SaveNote');
  if (note) note.textContent = T['lbl.saved'][lang];
}

function statTile(num, label) {
  return '<div class="stat-tile"><span class="stat-num">' + num + '</span><span class="stat-label">' + esc(label) + '</span></div>';
}

function render() {
  renderTab('uw'); renderTab('ar'); renderTab('gl');
  ['uw', 'ar', 'gl'].forEach((side) => {
    const pool2 = (side === 'uw') ? PLATFORMS.concat(UPWORK) : PLATFORMS;
    const items = pool2.filter((e) => e.side === side && !board.hidden[e.id]);
    if (side === 'uw') {
      const cnt = (m) => items.filter((e) => e.mode === m).length;
      el('uwStats').innerHTML =
        statTile(items.filter((e) => e.mode !== 'platform').length, lang === 'ar' ? 'طلب مفتوح' : 'open requests') +
        statTile(cnt('excel'), 'Excel') + statTile(cnt('sql'), 'SQL') + statTile(cnt('python'), 'Python') +
        statTile(cnt('entry'), lang === 'ar' ? 'إدخال بيانات' : 'Data entry') + statTile(cnt('aivideo'), 'AI video');
      return;
    }
    const live = items.filter((e) => e.mode !== 'aside');
    const aside = items.filter((e) => e.mode === 'aside');
    el(side + 'Stats').innerHTML =
      statTile(live.length, T['st.platforms'][lang]) +
      statTile(live.filter((e) => markOf(e.id).done).length, T['lbl.done'][lang]) +
      statTile(aside.length, T['st.setaside'][lang]) +
      '<div class="stat-tile"><span class="stat-num stat-date">' + (lang === 'ar' ? '27 ديسمبر' : '27 Dec') + '</span><span class="stat-label">' + esc(T['st.checked'][lang]) + ' 2026</span></div>';
  });
}

function toggleExpand(cardEl, btn) {
  const body = cardEl.querySelector('.job-body');
  const open = cardEl.classList.toggle('is-open');
  cardEl.classList.toggle('is-collapsed', !open);
  body.hidden = !open;
  btn.setAttribute('aria-expanded', String(open));
  btn.querySelector('.expand-label').textContent = open ? T['lbl.hide'][lang] : T['lbl.details'][lang];
  btn.querySelector('.caret').textContent = open ? '▴' : '▾';
}

function onClick(ev) {
  const markBtn = ev.target.closest('.mark-btn');
  if (markBtn) {
    const key = markBtn.dataset.key, kind = markBtn.dataset.mark;
    const next = Object.assign({}, board.marks[key] || {});
    if (kind === 'done') { if (next.done) delete next.done; else next.done = true; }
    if (kind === 'high') { if (next.imp === 'high') delete next.imp; else next.imp = 'high'; }
    if (kind === 'low') { if (next.imp === 'low') delete next.imp; else next.imp = 'low'; }
    touch('m', key);
    if (next.done || next.imp) board.marks[key] = next; else delete board.marks[key];
    persist(); render(); return;
  }
  const reset = ev.target.closest('.reset-btn');
  if (reset) {
    const side = reset.dataset.reset;
    SECTIONS[side].forEach((sec) => { delete board.order[side + '-' + sec.key]; touch('o', side + '-' + sec.key); });
    PLATFORMS.filter((e) => e.side === side).forEach((e) => { delete board.marks[e.id]; delete board.hidden[e.id]; touch('m', e.id); touch('h', e.id); });
    persist(); render(); return;
  }
  const cp = ev.target.closest('.copy-btn');
  if (cp) {
    const item = UPWORK.find((j) => j.id === cp.dataset.copy);
    if (item && navigator.clipboard) navigator.clipboard.writeText(item.proposal).then(() => { cp.textContent = '✓'; setTimeout(() => { cp.textContent = (lang === 'ar' ? 'انسخ النص' : 'Copy'); }, 1500); });
    return;
  }
  const exp = ev.target.closest('.expand-btn');
  if (exp) { toggleExpand(exp.closest('.job-card'), exp); }
}

let drag = null;
function onDown(ev) {
  const handle = ev.target.closest('.drag-handle');
  if (!handle) return;
  const cardEl = handle.closest('.job-card');
  if (!cardEl) return;
  ev.preventDefault();
  drag = { card: cardEl, list: cardEl.closest('.group'), startY: ev.clientY, moved: false };
  cardEl.classList.add('is-dragging');
  try { handle.setPointerCapture(ev.pointerId); } catch (e) {}
}

function flipShift(list, before, skip) {
  [...list.querySelectorAll('.job-card')].forEach((c) => {
    if (c === skip) return;
    const b = before.get(c);
    if (b == null) return;
    const d = b - c.getBoundingClientRect().top;
    if (Math.abs(d) < 1) return;
    c.style.transition = 'none';
    c.style.transform = 'translateY(' + d + 'px)';
    requestAnimationFrame(() => { c.style.transition = ''; c.style.transform = ''; });
  });
}
function onMove(ev) {
  if (!drag) return;
  if (Math.abs(ev.clientY - drag.startY) > 6) drag.moved = true;
  if (!drag.moved) return;
  const follow = Math.max(-26, Math.min(26, (ev.clientY - drag.startY) * 0.12));
  drag.card.style.setProperty('--drag-y', follow + 'px');
  const cards = [...drag.list.querySelectorAll('.job-card')].filter((c) => c !== drag.card);
  let target = null;
  for (const c of cards) { const r = c.getBoundingClientRect(); if (ev.clientY < r.top + r.height / 2) { target = c; break; } }
  const next = target || null;
  if (next === drag.card.nextElementSibling || (!next && drag.card === drag.list.lastElementChild)) return;
  const before = new Map([...drag.list.querySelectorAll('.job-card')].map((c) => [c, c.getBoundingClientRect().top]));
  if (next) drag.list.insertBefore(drag.card, next); else drag.list.appendChild(drag.card);
  flipShift(drag.list, before, drag.card);
  if (ev.clientY < 90) window.scrollBy(0, -12);
  else if (ev.clientY > window.innerHeight - 90) window.scrollBy(0, 12);
}
function onUp() {
  if (!drag) return;
  const { card: cardEl, list, moved } = drag;
  cardEl.classList.remove('is-dragging');
  cardEl.style.removeProperty('--drag-y');
  drag = null;
  if (!moved) return;
  const side = list.closest('.page').dataset.page;
  const groupKey = list.dataset.group;
  board.order[side + '-' + groupKey] = [...list.querySelectorAll('.job-card')].map((c) => c.dataset.key);
  touch('o', side + '-' + groupKey);
  [...list.querySelectorAll('.job-card')].forEach((c, i) => { const n = c.querySelector('.job-num'); if (n) n.textContent = String(i + 1); });
  persist();
}

function applyLang(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((node) => { const k = node.getAttribute('data-i18n'); if (T[k]) node.textContent = T[k][lang]; });
  el('langLabel').textContent = lang === 'ar' ? 'English' : 'العربية';
  render();
}

const ROUTES = ['uw', 'ar', 'gl'];
function go() {
  const want = (location.hash || '').replace('#/', '').trim();
  const route = ROUTES.includes(want) ? want : 'uw';
  document.querySelectorAll('.page').forEach((p) => p.classList.toggle('is-live', p.dataset.page === route));
  document.querySelectorAll('.tab').forEach((t) => {
    const on = t.dataset.route === route;
    t.classList.toggle('is-active', on);
    if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

el('langBtn').addEventListener('click', () => applyLang(lang === 'ar' ? 'en' : 'ar'));
window.addEventListener('hashchange', go);
document.addEventListener('click', onClick);
document.addEventListener('pointerdown', onDown);
document.addEventListener('pointermove', onMove);
document.addEventListener('pointerup', onUp);
document.addEventListener('pointercancel', onUp);

const q = new URLSearchParams(location.search).get('lang');
loadBoard().then(() => { applyLang(q === 'en' ? 'en' : 'ar'); go(); window.__APP_READY = true; });
