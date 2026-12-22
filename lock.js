/* Unlock screen, key handling and boot. */
import { deriveKey, decryptJson } from './crypto.js';
import * as store from './store.js';

const KEY_CACHE = 'jobs-key.v1';
const cfg = () => window.__SITE_CONFIG || {};
const $ = (id) => document.getElementById(id);

function setStatus(text, tone) {
    const el = $('lockStatus');
    el.textContent = text || '';
    el.className = 'lock-status' + (tone ? ' is-' + tone : '');
}

function cacheKey(rawB64) {
    try { localStorage.setItem(KEY_CACHE, rawB64); } catch (e) { /* ignore */ }
}

function cachedKey() {
    try { return localStorage.getItem(KEY_CACHE); } catch (e) { return null; }
}

async function importKey(rawB64) {
    return crypto.subtle.importKey('raw', Uint8Array.from(atob(rawB64), (c) => c.charCodeAt(0)), { name: 'AES-GCM' }, true, ['encrypt', 'decrypt']);
}

async function startWithKey(key, remember) {
    store.initStore(key);
    let content = window.__DEV_CONTENT || null;
    if (!content) {
        try {
            content = await store.getContent();
        } catch (e) {
            setStatus('مش قادر أوصل للمخزن. جرّب تاني بعد شوية.', 'bad');
            return false;
        }
    }
    if (!content) {
        setStatus('مفيش محتوى مرفوع على المخزن لسه. افتح admin.html وارفع ملف المحتوى.', 'bad');
        return false;
    }
    window.__CONTENT = content;
    if (remember) {
        const raw = await crypto.subtle.exportKey('raw', key);
        cacheKey(btoa(String.fromCharCode(...new Uint8Array(raw))));
    }
    showApp();
    wireBar();
    return true;
}

function showApp() {
    $('lock').hidden = true;
    $('app').hidden = false;
    if (!window.__APP_LOADED) {
        window.__APP_LOADED = true;
        import('./app-bundle.js').catch((err) => {
            document.getElementById('app').innerHTML = '<pre style="padding:24px;color:#b00020;white-space:pre-wrap">' + String(err) + '</pre>';
        });
    }
}

async function submit() {
    const pw = $('lockPass').value;
    if (!pw) { setStatus('اكتب كلمة السر.', 'bad'); return; }
    setStatus('بفتح…');
    try {
        const key = await deriveKey(pw, cfg().salt, cfg().iterations || 250000);
        const ok = await startWithKey(key, $('lockRemember').checked);
        if (!ok) return;
        setStatus('');
    } catch (e) {
        setStatus('كلمة السر غلط، أو حصل خطأ في الفتح.', 'bad');
    }
}

async function boot() {
    if (new URLSearchParams(location.search).get('dev')) {
        try { await import('./content.dev.js'); } catch (e) { /* ignore */ }
    }
    window.__STORE = { local: store.local, get: store.get, save: store.save, merge: store.merge };
    $('lockForm').addEventListener('submit', (ev) => { ev.preventDefault(); submit(); });
    if (window.__TEST_KEY) {
        try {
            const key = await importKey(window.__TEST_KEY);
            if (await startWithKey(key, true)) return;
        } catch (e) { /* fall through */ }
    }
    const raw = cachedKey();
    if (raw) {
        try {
            const key = await importKey(raw);
            const ok = await startWithKey(key, false);
            if (ok) return;
        } catch (e) { /* fall through to the password form */ }
    }
    $('lockPass').focus();
}

function wireBar() {
    const btn = document.getElementById('lockDevice');
    if (btn) btn.addEventListener('click', () => window.__lockDevice());
    const dot = document.getElementById('syncDot');
    const text = document.getElementById('syncText');
    if (!dot) return;
    const paint = () => {
        const cfgOk = Boolean((window.__SITE_CONFIG || {}).projectId);
        const state = window.__STORE_STATE || (cfgOk ? 'synced' : 'local');
        dot.className = 'sync-dot' + (state === 'synced' ? ' is-ok' : state === 'offline' ? ' is-off' : '');
        text.textContent = state === 'synced' ? 'محفوظ ومتزامن' : state === 'offline' ? 'محفوظ على الجهاز — المزامنة واقفة' : 'محفوظ على الجهاز';
    };
    paint();
    setInterval(paint, 2000);
}

window.__lockDevice = function () {
    try { localStorage.removeItem(KEY_CACHE); } catch (e) { /* ignore */ }
    location.reload();
};

boot();
