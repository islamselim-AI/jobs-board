/* Board storage: localStorage cache plus an encrypted document in Firestore.
   Config comes from window.__SITE_CONFIG = { projectId, apiKey, docId, contentDoc }. */
const CACHE = 'jobs-board.v2';
const EMPTY = { marks: {}, order: {}, hidden: {}, ts: {} };
const clone = (o) => JSON.parse(JSON.stringify(o));

function config() { return window.__SITE_CONFIG || {}; }
function remoteReady() { const c = config(); return Boolean(c.projectId && c.apiKey && c.docId); }

function docUrl(id) {
    const c = config();
    const base = c.base || 'https://firestore.googleapis.com';
    return base + '/v1/projects/' + c.projectId +
        '/databases/(default)/documents/boards/' + id + '?key=' + c.apiKey;
}

async function readDoc(id) {
    const res = await fetch(docUrl(id), { cache: 'no-store' });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error('read ' + res.status);
    const json = await res.json();
    const f = (json.fields || {});
    if (!f.iv || !f.ct) return null;
    return { iv: f.iv.stringValue, ct: f.ct.stringValue };
}

async function writeDoc(id, box) {
    const body = { fields: { iv: { stringValue: box.iv }, ct: { stringValue: box.ct }, ts: { integerValue: String(Date.now()) } } };
    const res = await fetch(docUrl(id), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error('write ' + res.status);
}

export function merge(a, b) {
    const out = clone(EMPTY);
    const A = a || EMPTY, B = b || EMPTY;
    const tsA = A.ts || {}, tsB = B.ts || {};
    const ts = Object.assign({}, tsA);
    Object.keys(tsB).forEach((k) => { ts[k] = Math.max(ts[k] || 0, tsB[k] || 0); });
    ['marks', 'hidden'].forEach((group) => {
        const kind = group === 'marks' ? 'm' : 'h';
        const ids = new Set([...Object.keys(A[group] || {}), ...Object.keys(B[group] || {})]);
        ids.forEach((id) => {
            const ta = tsA[kind + ':' + id] || 0, tb = tsB[kind + ':' + id] || 0;
            const src = tb > ta ? B[group] || {} : A[group] || {};
            if (src[id]) out[group][id] = clone(src[id]); else delete out[group][id];
        });
    });
    const tabs = new Set([...Object.keys(A.order || {}), ...Object.keys(B.order || {})]);
    tabs.forEach((tab) => {
        const ta = tsA['o:' + tab] || 0, tb = tsB['o:' + tab] || 0;
        const src = tb > ta ? (B.order || {}) : (A.order || {});
        if (src[tab]) out.order[tab] = src[tab].slice();
    });
    out.ts = ts;
    return out;
}

let keyRef = null;
let lastRemote = 0;

export function initStore(key) { keyRef = key; }

export function local() {
    try { const raw = localStorage.getItem(CACHE); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
}

export async function get() {
    if (!remoteReady() || !keyRef) return null;
    const box = await readDoc(config().docId);
    if (!box) return null;
    const { decryptJson } = await import('./crypto.js');
    return decryptJson(keyRef, box);
}

let timer = null;
export function save(state) {
    try { localStorage.setItem(CACHE, JSON.stringify(state)); } catch (e) { /* ignore */ }
    if (!remoteReady() || !keyRef) return;
    clearTimeout(timer);
    timer = setTimeout(async () => {
        try {
            const { encryptJson } = await import('./crypto.js');
            const box = await encryptJson(keyRef, state);
            await writeDoc(config().docId, box);
            lastRemote = Date.now();
            window.__STORE_STATE = 'synced';
        } catch (e) {
            window.__STORE_STATE = 'offline';
        }
    }, 400);
}

/* Content: encrypted JSON uploaded once by the owner through admin.html. */
export async function getContent() {
    if (!remoteReady() || !keyRef) return null;
    const box = await readDoc(config().contentDoc || (config().docId + '-content'));
    if (!box) return null;
    const { decryptJson } = await import('./crypto.js');
    return decryptJson(keyRef, box);
}

export async function putContent(value) {
    const { encryptJson } = await import('./crypto.js');
    const box = await encryptJson(keyRef, value);
    await writeDoc(config().contentDoc || (config().docId + '-content'), box);
}
