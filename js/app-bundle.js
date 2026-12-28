const { JOBS, DEFAULT_MARKS, GULF, TRAINING, GLOBAL, EXTRAS, LEVEL_LABEL } = window.__CONTENT;

/* ---------------- UI strings ---------------- */
const T = {
    'a11y.skip': { ar: 'تخطَّ إلى المحتوى', en: 'Skip to content' },
    'brand.name': { ar: 'إسلام سليم', en: 'Islam Selim' },
    'brand.tag': { ar: 'برمجة وقواعد بيانات وتحليل بيانات', en: 'Programming, databases & data analysis' },
    'jobs.chip1': { ar: 'خبرة تدريس 20+ سنة', en: '20+ years teaching' },
    'jobs.chip2': { ar: 'Excel · Python · SQL · Power BI', en: 'Excel · Python · SQL · Power BI' },
    'jobs.chip3': { ar: 'عربي وإنجليزي', en: 'Arabic & English' },
    'jobs.chip4': { ar: 'بيشتغل أونلاين من مصر', en: 'Works online from Egypt' },
    'nav.label': { ar: 'الأقسام', en: 'Sections' },
    'nav.jobs': { ar: 'الوظائف المطلوبة الآن', en: 'Jobs open now' },
    'nav.gulf': { ar: 'الجامعات الخليجية', en: 'Gulf universities' },
    'nav.training': { ar: 'التدريب والشركات', en: 'Training & companies' },
    'nav.global': { ar: 'العالمية', en: 'Worldwide' },

    'jobs.eyebrow': { ar: 'اتفحصت 22 ديسمبر 2026', en: 'Checked 22 December 2026' },
    'jobs.h1': { ar: 'الوظائف المطلوبة الآن', en: 'Jobs open now' },
    'jobs.lead': { ar: 'وظائف محاضرة وتدريب في البرمجة وقواعد البيانات وتحليل البيانات والذكاء الاصطناعي، مفتوحة النهارده، في مصر والخليج وأونلاين. كل واحدة معاها لينك بيفتح، والميعاد اللي المصدر بيقوله.', en: 'Lecturing and training roles in programming, databases, data analysis and AI that are open today, in Egypt, the Gulf and online. Every one has a link that opens, and the closing date where the source gives one.' },
    'jobs.card.title': { ar: 'اللي بيدوّروا عليه', en: 'What they look for' },
    'jobs.list': { ar: 'الوظائف المفتوحة', en: 'Open roles' },
    'gulf.note': { ar: 'اللي مكتوب عليه «منشور» ده رقم المنصة نفسها، واللي مكتوب «مش منشور» يعني مش بتنشر أجرها. تقديري للساعة الجامعية بالعربي من 100 لـ400 جنيه، وبالإنجليزي للطلاب الخليجيين أعلى — والمرجع المنشور الوحيد في القايمة Educrest (50–275 درهم للساعة).', en: 'Where it says published, that is the platform\'s own figure; not published means they do not publish tutor pay. My estimate for a university hour in Arabic is EGP 100–400, higher in English for Gulf students. The only published reference on the list is Educrest (AED 50–275 an hour).' },
    'training.note': { ar: 'مفيش جهة في القايمة دي بتنشر أجر المدرب. التقدير المتعارف عليه لليوم التدريبي التقني المستقل في الخليج بين 400 و1200 دولار، وده تقدير مش رقم منشور — الأرقام الحقيقية بتتحدد بالدورة والاعتماد واللغة. اسأل عن السعر في أول مكالمة.', en: 'No organisation on this list publishes trainer pay. The going estimate for an independent technical training day in the Gulf is USD 400–1200; that is an estimate, not a published figure, and the real number depends on the course, the accreditation and the language. Ask about the fee in the first call.' },
    'global.note': { ar: 'مفيش جهة من دول بتنشر رقم أجر المدرّس — اللي مكتوب عليه «مش منشور» معناه كده بالحرف. والمنصات اللي بتشتغل بالنسبة (Udemy وalmentor وأمثالهم) الرقم بيتحدد بعد أول كورس، مش قبله.', en: 'None of these publishes a tutor pay figure; "not published" means exactly that. Revenue-share platforms such as Udemy and almentor settle the number after the first course, not before.' },
    'jobs.listSub': { ar: 'الكروت مرتبة في مجموعات: المفتوح الأول، وبعده اللي قدمت عليه، وفي الآخر اللي انتهى أو فيه مشكلة أو رفضته. جوه كل مجموعة الأكمل والأقرب لتخصصك (برمجة، قواعد بيانات، تحليل بيانات) بيطلع فوق، والناقص مكتوب عليه ناقص إيه. دوس «التفاصيل» يفتح الباقي، واسحب من ⠿ تغيّر الترتيب، والترقيم بيتظبط لوحده.', en: 'Cards are grouped: open first, then the ones you applied to, and last the expired, the ones with an application problem, and the ones you rejected. Inside each group the more complete card, and the one closest to your field (programming, databases, data analysis), rises to the top, and a card that is missing something says what. Tap Details to open the rest, drag from ⠿ to reorder, and the numbering fixes itself.' },
    'jobs.sinceTitle': { ar: 'اتقفلت من آخر فحص', en: 'Closed since the last check' },
    'jobs.sinceSub': { ar: 'دول كانوا مفتوحين ساعة ما اتضافوا يوم 20–21 ديسمبر، والنهارده مقفولين. مكتوب جنب كل واحد فين ده ظاهر.', en: 'These were open when they were added on 20–21 December and are closed today. Each one says where that shows.' },
    'jobs.rejTitle': { ar: 'اتفحصت واترفضت — مش مفتوحة ليك', en: 'Checked and set aside — not open to you' },
    'jobs.rejSub': { ar: 'دول إعلانات حقيقية اتفحصت واترفضت، وكل كارت مكتوب جنبه سبب الرفض بالظبط ومعاه لينكه عشان تشوفه بنفسك. مفيش واحد فيهم وظيفة مفتوحة ليك.', en: 'Real adverts that were checked and rejected. Each card carries the exact reason it was rejected and its link, so you can look at it yourself. None of these is a live opening for you.' },
    'jobs.degreeTitle': { ar: 'وكمان جامعات مقفولة بشرط الشهادة', en: 'And universities closed by a degree condition' },
    'lbl.reason': { ar: 'سبب الرفض', en: 'Why it was rejected' },
    'lbl.closedWhy': { ar: 'سبب الإغلاق', en: 'Why it closed' },
    'lbl.blockedWhy': { ar: 'سبب الاستبعاد', en: 'Why it was set aside' },
    'lbl.req': { ar: 'الشروط', en: 'Requirements' },
    'lbl.cv': { ar: 'نسخة السيرة', en: 'CV version' },
    'lbl.gap': { ar: 'الفجوة', en: 'The gap' },
    'lbl.missing': { ar: 'ناقص', en: 'Missing' },
    'miss.pay': { ar: 'الراتب', en: 'salary' },
    'miss.deadline': { ar: 'الموعد النهائي', en: 'deadline' },
    'miss.apply': { ar: 'طريقة التقديم', en: 'how to apply' },
    'miss.link': { ar: 'اللينك', en: 'link' },
    'miss.place': { ar: 'المكان', en: 'place' },
    'f.prog': { ar: 'برمجة', en: 'Programming' },
    'f.db': { ar: 'قواعد بيانات', en: 'Databases' },
    'f.data': { ar: 'تحليل بيانات', en: 'Data analysis' },
    'lbl.matchStrong': { ar: 'مطابق', en: 'Matches' },
    'lbl.matchLoose': { ar: 'قريب من', en: 'Related to' },
    'lbl.sourceAd': { ar: 'الإعلان الأصلي:', en: 'The original advert:' },
    'jobs.closedTitle': { ar: 'إعلانات حقيقية، بس مقفولة عليك', en: 'Real adverts, closed to you' },
    'jobs.closedSub': { ar: 'دول اتفحصوا كمان: الإعلان حقيقي ومفتوح، بس شرط الشهادة أو المكان بيقفلها.', en: 'These were checked too: the advert is real and open, but a degree condition or the place closes it.' },

    'gulf.eyebrow': { ar: 'الخليج · تدريس أونلاين', en: 'Gulf · online teaching' },
    'gulf.h1': { ar: 'المنصات التعليمية الجامعية الخليجية', en: 'Gulf university teaching platforms' },
    'gulf.lead': { ar: 'منصات بتدرّس مقررات جامعية وبتاخد مدرّسين مقيمين في مصر. كل واحدة لازم تعدّي تلاتة: الحصص أونلاين، والمواد جامعية، وعلوم الحاسب تصنيف حقيقي عندها.', en: 'Platforms that teach university subjects and take instructors who live in Egypt. Each had to pass three tests: classes online, university-level subjects, and computer science as a real category.' },

    'training.eyebrow': { ar: 'مصر والخليج · أونلاين', en: 'Egypt & the Gulf · online' },
    'training.h1': { ar: 'شركات ومراكز التدريب', en: 'Training companies and centres' },
    'training.lead': { ar: 'شركات ومراكز تدريب بتوظّف مدربين في البرمجة وقواعد البيانات والبيانات والذكاء الاصطناعي، وبتشتغل أونلاين، في مصر والخليج. اللي بياخدوا مدربين مستقلين دلوقتي الأول.', en: 'Companies and training centres that hire trainers in programming, databases, data and AI, and work online, in Egypt and the Gulf. The ones taking freelance trainers today come first.' },

    'global.eyebrow': { ar: 'العالمية · إنجليزي', en: 'Worldwide · English' },
    'global.h1': { ar: 'المنظمات والمنصات العالمية', en: 'Worldwide platforms and organisations' },
    'global.lead': { ar: 'منصات ومنظمات دولية بتنشر كورسات أو بتوظّف مدربين. اللي بتاخد فرد لوحده معلَّم، واللي بتشتغل بجامعة بس معلَّم كمان، عشان متضيّعش وقتك.', en: 'International platforms and organisations that publish courses or hire instructors. The ones that take an individual are marked, and so are the ones that only work through a university, so you do not lose time.' },

    'foot.left': { ar: 'كل لينك وشرط اتفحص يوم 22 ديسمبر 2026.', en: 'Every link and condition was checked on 22 December 2026.' },
    'foot.right': { ar: 'الوظائف بتتقفل من غير إعلان: لو لينك وقف، قوللي وأنا أدوّر على بديل.', en: 'Jobs close without notice: tell me when a link stops working and I will find a replacement.' },

    'lbl.why': { ar: 'ليه يناسبك', en: 'Why it fits' },
    'lbl.online': { ar: 'أونلاين', en: 'Online' },
    'lbl.onsite': { ar: 'من المكتب', en: 'On site' },
    'lbl.hybrid': { ar: 'هايبرد', en: 'Hybrid' },
    'lbl.checked': { ar: 'آخر تحقق', en: 'Last checked' },
    'lbl.jobsCount': { ar: 'وظيفة مفتوحة', en: 'open roles' },
    'lbl.onlineCount': { ar: 'أونلاين بالكامل', en: 'fully online' },
    'lbl.orgCount': { ar: 'جهة', en: 'organisations' },
    'lbl.openCount': { ar: 'مفتوحة للتقديم', en: 'open to apply' },
    'lbl.closedCount': { ar: 'مقفولة أو بمقابل', en: 'closed or unpaid' },
    'lbl.pay': { ar: 'الأجر', en: 'Pay' },
    'lbl.timing': { ar: 'الموعد', en: 'Timing' },
    'lbl.applyHow': { ar: 'طريقة التقديم', en: 'How to apply' },
    'lbl.difficulty': { ar: 'صعوبة التقديم', en: 'How hard' },
    'lbl.onlineQ': { ar: 'أونلاين؟', en: 'Online?' },
    'lbl.details': { ar: 'التفاصيل', en: 'Details' },
    'lbl.hide': { ar: 'إخفاء', en: 'Hide' },
    'lbl.done': { ar: 'قدمت بالفعل', en: 'Applied' },
    'lbl.refused': { ar: 'رفضته', en: 'Rejected' },
    'grp.open': { ar: 'مفتوحة الآن', en: 'Open now' },
    'grp.openSub': { ar: 'اللي تقدر تقدم عليه النهارده.', en: 'What you can apply to today.' },
    'grp.applied': { ar: 'قدّمت عليها', en: 'Applied to' },
    'grp.appliedSub': { ar: 'اللي علّمت عليه «قدمت بالفعل».', en: 'Marked as applied.' },
    'grp.expired': { ar: 'انتهت مدتها', en: 'Expired' },
    'grp.expiredSub': { ar: 'كانت مفتوحة واتقفلت — مكتوب سبب الإغلاق على كل كارت.', en: 'Were open and have closed; each card says why.' },
    'grp.blocked': { ar: 'فيها مشكلة في التقديم', en: 'Application problem' },
    'grp.blockedSub': { ar: 'إعلانات حقيقية، بس فيها شرط أو مشكلة بتمنع التقديم — السبب مكتوب على الكارت.', en: 'Real adverts with a condition or problem that blocks applying; the reason is on the card.' },
    'grp.reqfail': { ar: 'لم تحقق الشروط', en: 'Requirements not met' },
    'grp.reqfailSub': { ar: 'إعلانات حقيقية بس بتطلب حاجة مش عندك — دكتوراه، أو وجود في بلد معيّن، أو خبرة سنين. دوس 🗑 على الكارت لو مبقاش يهمك.', en: 'Real adverts that ask for something you do not have: a PhD, being in a certain country, or years of experience. Tap 🗑 on a card to remove it.' },
    'grp.refused': { ar: 'تم رفضه', en: 'Rejected' },
    'grp.refusedSub': { ar: 'اللي رفضته أنت — أجر ضعيف أو مش مناسب. دوس 🗑 على الكارت لو مبقاش يهمك.', en: 'The ones you turned down. Tap 🗑 on a card to remove it.' },
    'lbl.delete': { ar: 'حذف', en: 'Delete' },
    'lbl.imp': { ar: 'مهم', en: 'Important' },
    'lbl.low': { ar: 'غير مهم', en: 'Not important' },
    'lbl.drag': { ar: 'اسحب لإعادة الترتيب', en: 'Drag to reorder' },
    'lbl.saved': { ar: 'العلامات والترتيب محفوظين على جهازك.', en: 'Marks and order are saved on your device.' },
    'lbl.reset': { ar: 'إعادة ضبط الترتيب والعلامات', en: 'Reset order and marks' },
    'lbl.savedNo': { ar: 'العلامات هتفضل في الصفحة بس، مش هتتحفظ بعد ما تقفلها.', en: 'Marks stay on this page only and will not be saved after you close it.' }
};

let lang = 'ar';
const tr = (v) => (v && typeof v === 'object' ? (v[lang] || v.en || '') : v || '');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const el = (id) => document.getElementById(id);

/* ---------------- saved board state ---------------- */
const EMPTY = { marks: {}, order: {}, hidden: {}, ts: {} };
let board = JSON.parse(JSON.stringify(EMPTY));
let boardReady = false;
let saveMode = 'memory';

function clone(o) { return JSON.parse(JSON.stringify(o)); }

async function loadBoard() {
    const local = window.__STORE.local();
    board = Object.assign(clone(EMPTY), local || {});
    if (!board.ts) board.ts = {};
    try {
        const remote = await window.__STORE.get();
        if (remote) board = window.__STORE.merge(board, remote);
    } catch (e) {
        window.__STORE_ERROR = String(e && e.message || e);
    }
    window.__STORE.save(board);
}

let saveTimer = null;
function persist() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => { window.__STORE.save(board); }, 250);
}

function touch(kind, id) {
    board.ts = board.ts || {};
    board.ts[kind + ':' + id] = Date.now();
}

function markOf(key) {
    if (Object.prototype.hasOwnProperty.call(board.marks, key)) return board.marks[key] || {};
    return DEFAULT_MARKS[key] || {};
}

function geoChip(entry) {
    const g = entry.geo;
    if (!g) return '';
    return '<span class="geo-chip">' + esc(lang === 'ar' ? g.ar : g.en) + '</span>';
}

function matchChip(entry) {
    const m = entry.match;
    if (!m || !T['f.' + m.f]) return '';
    const word = esc(T[m.s ? 'lbl.matchStrong' : 'lbl.matchLoose'][lang]) + ' ' + esc(T['f.' + m.f][lang]);
    return '<span class="match-chip' + (m.s ? ' is-strong' : '') + '">' + word + '</span>';
}

function plain(f) {
    if (!f) return '';
    return (typeof f === 'object' ? tr(f) : String(f)).trim();
}

const VAGUE = /مش معلن|غير معلن|مش محدد|غير محدد|مش متاح|not published|not specified|unknown/i;

function missingList(entry, kind) {
    const out = [];
    if (!plain(entry.place)) out.push('place');
    if (kind === 'job') {
        const pay = plain(entry.pay);
        if (!pay || VAGUE.test(pay)) out.push('pay');
        const timing = plain(entry.timing);
        if (!timing || VAGUE.test(timing)) out.push('deadline');
    } else {
        const fact = plain(entry.fact);
        if (!fact || !/الدفع|براتب|بفلوس|مجان|مقابل|اشتراك|عمول|نسبة|free|paid|subscription/i.test(fact)) out.push('pay');
    }
    const ex = EXTRAS[entry.id];
    const factTxt = plain(entry.fact) + ' ' + plain(entry.why);
    const applyKnown = ex ? !!plain(ex.apply) : /التقديم|قدّم|سجّل|apply|فورم|استمارة/i.test(factTxt);
    if (!applyKnown) out.push('apply');
    if (!(entry.links || []).some((l) => l && l.href)) out.push('link');
    return out;
}

function missingLine(entry, kind) {
    const miss = missingList(entry, kind);
    if (!miss.length) return { html: '', count: 0 };
    const names = miss.map((k) => esc(T['miss.' + k][lang])).join(' · ');
    return {
        html: '<p class="missing-line"><b>' + esc(T['lbl.missing'][lang]) + ': </b>' + names + '</p>',
        count: miss.length
    };
}

const GROUPS = [
    { key: 'open', title: 'grp.open', sub: 'grp.openSub' },
    { key: 'applied', title: 'grp.applied', sub: 'grp.appliedSub' },
    { key: 'expired', title: 'grp.expired', sub: 'grp.expiredSub' },
    { key: 'blocked', title: 'grp.blocked', sub: 'grp.blockedSub' },
    { key: 'reqfail', title: 'grp.reqfail', sub: 'grp.reqfailSub', deletable: true },
    { key: 'refused', title: 'grp.refused', sub: 'grp.refusedSub', deletable: true }
];

function groupOf(entry) {
    const m = markOf(entry.id);
    if (m.refused) return 'refused';
    if (m.done) return 'applied';
    if (entry.status === 'expired' || entry.status === 'blocked' || entry.status === 'reqfail') return entry.status;
    return 'open';
}

function setMark(key, patch) {
    const tab = key.split(':')[0];
    if (board.pinned) delete board.pinned[tab];
    const next = Object.assign({}, board.marks[key] || {}, patch);
    if (!next.done) delete next.done;
    if (!next.imp) delete next.imp;
    if (!next.refused) delete next.refused;
    if (next.done || next.imp || next.refused) board.marks[key] = next;
    else if (DEFAULT_MARKS[key]) board.marks[key] = { cleared: true };
    else delete board.marks[key];
    persist();
}

function sortIndex(key) {
    const m = markOf(key);
    let score = 1;
    if (m.imp === 'high') score = 0;
    if (m.imp === 'low') score = 2;
    if (m.done) score += 3;
    return score;
}

function orderedEntries(tab, entries) {
    const keys = entries.map((e) => tab + ':' + e.n);
    const manual = board.order[tab] || [];
    const rank = (key) => {
        const i = manual.indexOf(key);
        return i === -1 ? 1000 + keys.indexOf(key) : i;
    };
    const pinned = board.pinned && board.pinned[tab];
    return entries.slice().sort((a, b) => {
        const ka = tab + ':' + a.n, kb = tab + ':' + b.n;
        if (!pinned) {
            const d = sortIndex(ka) - sortIndex(kb);
            if (d !== 0) return d;
        }
        return rank(ka) - rank(kb);
    });
}

/* ---------------- helpers ---------------- */
function kindLabel(kind) {
    return kind === 'online' ? T['lbl.online'][lang] : kind === 'hybrid' ? T['lbl.hybrid'][lang] : T['lbl.onsite'][lang];
}

function linkButtons(links) {
    return (links || []).map((l) => {
        const cls = l.primary ? 'btn btn-sm btn-primary' : 'btn btn-sm btn-ghost';
        const ext = /^https?:/i.test(l.href) ? ' target="_blank" rel="noopener noreferrer"' : '';
        return '<a class="' + cls + '" href="' + esc(l.href) + '"' + ext + '>' + esc(tr(l.label)) + '</a>';
    }).join('');
}

function metaStrip(key) {
    const x = EXTRAS[key];
    if (!x) return '';
    const lvl = LEVEL_LABEL[x.level] ? LEVEL_LABEL[x.level][lang] : '';
    return '<div class="job-meta">' +
        '<div class="meta"><span class="meta-label">' + esc(T['lbl.applyHow'][lang]) + '</span><span class="meta-value">' + esc(tr(x.apply)) + '</span></div>' +
        '<div class="meta"><span class="meta-label">' + esc(T['lbl.difficulty'][lang]) + '</span><span class="meta-value"><span class="lvl is-' + x.level + '">' + esc(lvl) + '</span> ' + esc(tr(x.difficulty)) + '</span></div>' +
        '<div class="meta"><span class="meta-label">' + esc(T['lbl.onlineQ'][lang]) + '</span><span class="meta-value">' + esc(tr(x.online)) + '</span></div>' +
        '</div>';
}

function statTile(num, label) {
    return '<div class="stat-tile"><span class="stat-num">' + num + '</span><span class="stat-label">' + esc(label) + '</span></div>';
}

function toolsBar(key, canDelete) {
    const m = markOf(key);
    return '<div class="card-tools">' +
        '<button type="button" class="mark-btn is-done' + (m.done ? ' is-on' : '') + '" data-mark="done" data-key="' + key + '" aria-pressed="' + (!!m.done) + '">✓ ' + esc(T['lbl.done'][lang]) + '</button>' +
        '<button type="button" class="mark-btn is-imp' + (m.imp === 'high' ? ' is-on' : '') + '" data-mark="high" data-key="' + key + '" aria-pressed="' + (m.imp === 'high') + '">★ ' + esc(T['lbl.imp'][lang]) + '</button>' +
        '<button type="button" class="mark-btn is-low' + (m.imp === 'low' ? ' is-on' : '') + '" data-mark="low" data-key="' + key + '" aria-pressed="' + (m.imp === 'low') + '">⊘ ' + esc(T['lbl.low'][lang]) + '</button>' +
        '<button type="button" class="mark-btn is-refused' + (m.refused ? ' is-on' : '') + '" data-mark="refused" data-key="' + key + '" aria-pressed="' + (!!m.refused) + '">✕ ' + esc(T['lbl.refused'][lang]) + '</button>' +
        '<button type="button" class="expand-btn" data-expand="' + key + '" aria-expanded="false"><span class="expand-label">' + esc(T['lbl.details'][lang]) + '</span> <span class="caret">▾</span></button>' +
        (canDelete ? '<button type="button" class="del-btn" data-del="' + key + '">🗑 ' + esc(T['lbl.delete'][lang]) + '</button>' : '') +
        '</div>';
}

function cardShell(key, tone, head, body, reason, canDelete) {
    const m = markOf(key);
    const cls = 'job-card is-collapsed' + (m.done ? ' is-done' : '') + (m.imp === 'high' ? ' is-imp' : '') + (m.imp === 'low' ? ' is-low' : '') + (m.refused ? ' is-refused' : '');
    return '<article class="' + cls + '" data-key="' + key + '" data-tone="' + (tone || '') + '">' +
        '<div class="job-top">' +
        '<button type="button" class="drag-handle" data-drag="' + key + '" aria-label="' + esc(T['lbl.drag'][lang]) + '">⠿</button>' +
        head +
        '</div>' + (reason || '') + toolsBar(key, canDelete) +
        '<div class="job-body" id="body-' + key.replace(':', '-') + '" hidden>' + body + '</div>' +
        '</article>';
}

function jobCard(job, tab, pos, canDelete) {
    const key = job.id;
    const tag = (job.tag ? '<span class="job-tag is-' + job.tagTone + '">' + esc(tr(job.tag)) + '</span>' : '') + matchChip(job);
    const head = '<span class="job-num" aria-hidden="true">' + (pos || job.n) + '</span>' +
        '<div class="job-id"><span class="job-org">' + esc(job.org) + '</span>' +
        '<h3 class="job-role">' + esc(tr(job.title)) + '</h3>' +
        '<span class="job-place">' + esc(kindLabel(job.kind)) + ' · ' + esc(tr(job.place)) + '</span>' +
        (tag ? '<div class="job-tags">' + tag + '</div>' : '') + '</div>';
    const facts = [];
    if (job.req) facts.push('<div class="job-fact"><span class="f-label">' + esc(T['lbl.req'][lang]) + '</span><span class="f-value">' + esc(tr(job.req)) + '</span></div>');
    if (job.cv) facts.push('<div class="job-fact"><span class="f-label">' + esc(T['lbl.cv'][lang]) + '</span><span class="f-value">' + esc(tr(job.cv)) + '</span></div>');
    if (job.gap) facts.push('<div class="job-fact"><span class="f-label">' + esc(T['lbl.gap'][lang]) + '</span><span class="f-value">' + esc(tr(job.gap)) + '</span></div>');
    if (job.pay) facts.push('<div class="job-fact"><span class="f-label">' + esc(T['lbl.pay'][lang]) + '</span><span class="f-value">' + esc(tr(job.pay)) + '</span></div>');
    if (job.timing) facts.push('<div class="job-fact"><span class="f-label">' + esc(T['lbl.timing'][lang]) + '</span><span class="f-value">' + esc(tr(job.timing)) + '</span></div>');
    const body = '<p class="job-why"><b>' + esc(T['lbl.why'][lang]) + ': </b>' + esc(tr(job.why)) + '</p>' +
        metaStrip(key) +
        (facts.length ? '<dl class="job-facts">' + facts.join('') + '</dl>' : '') +
        '<div class="job-links">' + linkButtons(job.links) + '</div>';
    const miss = missingLine(job, 'job');
    const reason = (job.status && job.status !== 'open'
        ? '<p class="rej-reason"><b>' + esc(job.status === 'expired' ? T['lbl.closedWhy'][lang] : T['lbl.blockedWhy'][lang]) + ': </b>' + esc(tr(job.why)) + '</p>'
        : '') + miss.html;
    return cardShell(key, job.tagTone, head, body, reason, canDelete);
}

function orgCard(item, tab, pos, canDelete) {
    const key = item.id;
    const tag = (item.tag ? '<span class="job-tag is-' + item.tagTone + '">' + esc(tr(item.tag)) + '</span>' : '') + matchChip(item);
    const head = '<span class="job-num" aria-hidden="true">' + (pos || item.n) + '</span>' +
        '<div class="job-id"><span class="job-org">' + esc(tr(item.place)) + '</span>' +
        '<h3 class="job-role">' + esc(item.name) + '</h3>' +
        (tag || geoChip(item) ? '<div class="job-tags">' + tag + geoChip(item) + '</div>' : '') + '</div>';
    const body = '<p class="org-what">' + esc(tr(item.what)) + '</p>' +
        '<p class="job-why"><b>' + esc(T['lbl.why'][lang]) + ': </b>' + esc(tr(item.why)) + '</p>' +
        metaStrip(key) +
        (item.fact ? '<p class="org-fact">' + esc(tr(item.fact)) + '</p>' : '') +
        '<div class="job-links">' + linkButtons(item.links) + '</div>';
    const miss = missingLine(item, 'org');
    const reason = (item.status && item.status !== 'open'
        ? '<p class="rej-reason"><b>' + esc(item.status === 'expired' ? T['lbl.closedWhy'][lang] : T['lbl.blockedWhy'][lang]) + ': </b>' + esc(tr(item.why)) + '</p>'
        : '') + miss.html;
    return cardShell(key, item.tagTone, head, body, reason, canDelete);
}

/* ---------------- render ---------------- */
const LISTS = [
    { tab: 'jobs', id: 'jobsList', data: JOBS, render: jobCard },
    { tab: 'gulf', id: 'gulfList', data: GULF, render: orgCard },
    { tab: 'training', id: 'trainingList', data: TRAINING, render: orgCard },
    { tab: 'global', id: 'globalList', data: GLOBAL, render: orgCard }
];

function sortGroup(tab, entries) {
    const manual = board.order[tab] || [];
    const rank = (id) => { const i = manual.indexOf(id); return i === -1 ? 1000 + entries.findIndex((e) => e.id === id) : i; };
    const impRank = (id) => { const m = markOf(id); return m.imp === 'high' ? 0 : m.imp === 'low' ? 2 : 1; };
    const missRank = (e) => missingList(e, e.pay !== undefined || e.timing !== undefined ? 'job' : 'org').length;
    const matchRank = (e) => (e.match && e.match.s ? 0 : 1);
    return entries.slice().sort((a, b) => {
        const ma = missRank(a) - missRank(b);
        if (ma !== 0) return ma;
        const ca = matchRank(a) - matchRank(b);
        if (ca !== 0) return ca;
        const ia = impRank(a.id) - impRank(b.id);
        if (ia !== 0) return ia;
        return rank(a.id) - rank(b.id);
    });
}

function renderList(spec) {
    const buckets = { open: [], applied: [], expired: [], blocked: [], reqfail: [], refused: [] };
    spec.data.forEach((e) => { if (!board.hidden[e.id]) buckets[groupOf(e)].push(e); });
    let pos = 0;
    let html = '';
    GROUPS.forEach((g) => {
        const list = sortGroup(spec.tab, buckets[g.key]);
        if (!list.length) return;
        html += '<section class="group" data-group="' + g.key + '">' +
            '<div class="group-head"><h3 class="group-title">' + esc(T[g.title][lang]) + '</h3>' +
            '<span class="group-count">' + list.length + '</span></div>' +
            '<p class="group-sub">' + esc(T[g.sub][lang]) + '</p>' +
            list.map((e) => { pos += 1; return spec.render(e, spec.tab, pos, !!g.deletable); }).join('') +
            '</section>';
    });
    el(spec.id).innerHTML = html +
        '<button type="button" class="reset-btn" data-reset="' + spec.tab + '">↺ ' + esc(T['lbl.reset'][lang]) + '</button>';
}

function render() {
    LISTS.forEach(renderList);


    const visJobs = JOBS.filter((j) => !board.hidden[j.id]);
    const onlineJobs = visJobs.filter((j) => j.kind === 'online').length;
    el('jobsStats').innerHTML =
        statTile(visJobs.length, T['lbl.jobsCount'][lang]) +
        statTile(onlineJobs, T['lbl.onlineCount'][lang]) +
        '<div class="stat-tile"><span class="stat-num stat-date">' + (lang === 'ar' ? '22 ديسمبر' : '22 Dec') + '</span><span class="stat-label">' + esc(T['lbl.checked'][lang]) + ' 2026</span></div>';

    const vis = (arr) => arr.filter((i) => !board.hidden[i.id]);
    const openGulf = vis(GULF).filter((i) => i.status === 'open').length;
    el('gulfStats').innerHTML = statTile(vis(GULF).length, T['lbl.orgCount'][lang]) + statTile(openGulf, T['lbl.openCount'][lang]);
    const openTraining = vis(TRAINING).filter((i) => i.status === 'open').length;
    el('trainingStats').innerHTML = statTile(vis(TRAINING).length, T['lbl.orgCount'][lang]) + statTile(openTraining, T['lbl.openCount'][lang]);
    const openGlobal = vis(GLOBAL).filter((i) => i.status === 'open').length;
    el('globalStats').innerHTML = statTile(vis(GLOBAL).length, T['lbl.orgCount'][lang]) + statTile(openGlobal, T['lbl.openCount'][lang]) + statTile(vis(GLOBAL).length - openGlobal, T['lbl.closedCount'][lang]);

    const note = el('saveNote');
    if (note) note.textContent = saveMode === 'memory' ? T['lbl.savedNo'][lang] : T['lbl.saved'][lang];
}

/* ---------------- card interactions ---------------- */
function toggleExpand(card, btn) {
    const body = card.querySelector('.job-body');
    const open = card.classList.toggle('is-open');
    card.classList.toggle('is-collapsed', !open);
    body.hidden = !open;
    if (btn) {
        btn.setAttribute('aria-expanded', String(open));
        btn.querySelector('.expand-label').textContent = open ? T['lbl.hide'][lang] : T['lbl.details'][lang];
        btn.querySelector('.caret').textContent = open ? '▴' : '▾';
    }
}

function onClick(ev) {
    const markBtn = ev.target.closest('.mark-btn');
    if (markBtn) {
        const key = markBtn.dataset.key;
        const kind = markBtn.dataset.mark;
        const m = Object.assign({}, markOf(key));
        if (kind === 'done') { if (m.done) delete m.done; else m.done = true; }
        if (kind === 'high') { if (m.imp === 'high') delete m.imp; else m.imp = 'high'; }
        if (kind === 'low') { if (m.imp === 'low') delete m.imp; else m.imp = 'low'; }
        if (kind === 'refused') { if (m.refused) delete m.refused; else m.refused = true; }
        touch('m', key);
        setMark(key, m);
        render();
        return;
    }
    const del = ev.target.closest('.del-btn');
    if (del) {
        board.hidden[del.dataset.del] = true;
        touch('h', del.dataset.del);
        persist();
        render();
        return;
    }
    const reset = ev.target.closest('.reset-btn');
    if (reset) {
        const tab = reset.dataset.reset;
        delete board.order[tab];
        if (board.pinned) delete board.pinned[tab];
        const spec = LISTS.find((sp) => sp.tab === tab);
        (spec ? spec.data : []).forEach((e) => { delete board.marks[e.id]; delete board.hidden[e.id]; touch('m', e.id); touch('h', e.id); });
        delete board.order[tab]; touch('o', tab);
        persist();
        render();
        return;
    }
    const exp = ev.target.closest('.expand-btn');
    if (exp) { toggleExpand(exp.closest('.job-card'), exp); return; }
}

function renumber(list) {
    [...list.querySelectorAll('.job-card')].forEach((card, i) => {
        const num = card.querySelector('.job-num');
        if (num) num.textContent = String(i + 1);
    });
}

/* pointer drag: works with touch and mouse */
let drag = null;

function onPointerDown(ev) {
    const handle = ev.target.closest('.drag-handle');
    if (!handle) return;
    const card = handle.closest('.job-card');
    if (!card) return;
    ev.preventDefault();
    drag = { card, list: card.closest('.group') || card.parentElement, startY: ev.clientY, moved: false };
    card.classList.add('is-dragging');
    try { handle.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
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
function onPointerMove(ev) {
    if (!drag) return;
    if (Math.abs(ev.clientY - drag.startY) > 6) drag.moved = true;
    if (!drag.moved) return;
    const follow = Math.max(-26, Math.min(26, (ev.clientY - drag.startY) * 0.12));
    drag.card.style.setProperty('--drag-y', follow + 'px');
    const cards = [...drag.list.querySelectorAll('.job-card')].filter((c) => c !== drag.card);
    let target = null;
    for (const c of cards) {
        const r = c.getBoundingClientRect();
        if (ev.clientY < r.top + r.height / 2) { target = c; break; }
    }
    const next = target || null;
    if (next === drag.card.nextElementSibling || (!next && drag.card === drag.list.lastElementChild)) return;
    const before = new Map([...drag.list.querySelectorAll('.job-card')].map((c) => [c, c.getBoundingClientRect().top]));
    if (next) drag.list.insertBefore(drag.card, next); else drag.list.appendChild(drag.card);
    flipShift(drag.list, before, drag.card);
    if (ev.clientY < 90) window.scrollBy(0, -12);
    else if (ev.clientY > window.innerHeight - 90) window.scrollBy(0, 12);
}
function onPointerUp() {
    if (!drag) return;
    const { card, list, moved } = drag;
    card.classList.remove('is-dragging');
    card.style.removeProperty('--drag-y');
    drag = null;
    if (!moved) return;
    const spec = LISTS.find((s) => document.getElementById(s.id).contains(list));
    if (!spec) return;
    board.order[spec.tab] = [...document.getElementById(spec.id).querySelectorAll('.job-card')].map((c) => c.dataset.key);
    touch('o', spec.tab);
    board.pinned = board.pinned || {};
    board.pinned[spec.tab] = true;
    renumber(list);
    persist();
}

/* ---------------- language + router ---------------- */
function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach((node) => {
        const key = node.getAttribute('data-i18n');
        if (T[key]) node.textContent = T[key][lang];
    });
    el('langLabel').textContent = lang === 'ar' ? 'English' : 'العربية';
    el('langBtn').setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    render();
}

const ROUTES = ['jobs', 'gulf', 'training', 'global'];

function go() {
    const want = (location.hash || '').replace('#/', '').trim();
    const route = ROUTES.includes(want) ? want : 'jobs';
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
window.addEventListener('board-ready', () => { loadBoard(); render(); });
document.addEventListener('click', onClick);
document.addEventListener('pointerdown', onPointerDown);
document.addEventListener('pointermove', onPointerMove);
document.addEventListener('pointerup', onPointerUp);
document.addEventListener('pointercancel', onPointerUp);

const q = new URLSearchParams(location.search).get('lang');
loadBoard().then(() => {
    applyLang(q === 'en' ? 'en' : 'ar');
    go();
    window.__APP_READY = true;
});
