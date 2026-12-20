let initializeApp, getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, setPersistence, browserLocalPersistence, sendEmailVerification, GoogleAuthProvider, signInWithPopup, signInWithCredential, signInAnonymously, getFirestore, doc, getDoc, setDoc, updateDoc, addDoc, collection, query, where, orderBy, limit, onSnapshot, serverTimestamp, getDocs, increment, runTransaction;
try {
  const [__A, __Au, __F] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js"),
    import("https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js")
  ]);
  ({ initializeApp } = __A);
  ({ getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, setPersistence, browserLocalPersistence, sendEmailVerification, GoogleAuthProvider, signInWithPopup, signInWithCredential, signInAnonymously } = __Au);
  ({ getFirestore, doc, getDoc, setDoc, updateDoc, addDoc, collection, query, where, orderBy, limit, onSnapshot, serverTimestamp, getDocs, increment, runTransaction } = __F);
} catch (err) {
  window.__fbLoadError = (err && (err.name + ': ' + err.message)) || String(err);
  window.dispatchEvent(new CustomEvent('fbloadfail'));
  throw err;
}

const firebaseConfig = {
  apiKey: "AIzaSyDZWHHSGkbdN5NLRdBKwecHHf7m2yu5cAk",
  authDomain: "yuki-820b3.firebaseapp.com",
  projectId: "yuki-820b3",
  storageBucket: "yuki-820b3.firebasestorage.app",
  messagingSenderId: "1055284096143",
  appId: "1:1055284096143:web:f9463859371eb606db14fa"
};

const fb = initializeApp(firebaseConfig);
const auth = getAuth(fb);
const db = getFirestore(fb);
setPersistence(auth, browserLocalPersistence).catch(()=>{});

const $ = id => document.getElementById(id);
const appShell = $('appShell');
const msgsBox = $('messagesContainer');
const YUKI_BOT_UID = '__yuki_ai__';
const UPDATES_UID = '__updates__';
const UPDATES_CHAT_ID = 'updates_channel';
const UPDATES_PFP = 'data:image/jpeg;base64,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';
const UPDATES_ADMIN_UIDS = ['i2mKbJUdnSSWTCVsIxIbg8Bg1q22'];
function isUpdatesAdmin() { return !!(currentUser && UPDATES_ADMIN_UIDS.includes(currentUser.uid)); }
function setChannelComposer(isChannel) {
  const ro = document.getElementById('channelReadOnly');
  const ci = document.querySelector('.composer-inner');
  const canPost = !isChannel || isUpdatesAdmin();
  if (ci) ci.style.display = canPost ? '' : 'none';
  if (ro) ro.style.display = (isChannel && !canPost) ? 'block' : 'none';
  const pb = document.getElementById('btnUpdatePhoto');
  if (pb) pb.hidden = !(isChannel && isUpdatesAdmin());
}

const AV_COLORS = ['#f59e0b', '#3b82f6', '#10b981', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316'];
const getInitials = (n = '?') => String(n).replace(/^[@]/,'').slice(0, 2).toUpperCase();
const getAvColor = (n = '') => AV_COLORS[[...n].reduce((a,c)=>a+c.charCodeAt(0),0) % AV_COLORS.length];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const PRESET_PFPS = Array.isArray(window.PRESET_PFPS) && window.PRESET_PFPS.length ? window.PRESET_PFPS : [];
const pfpSrc = u => { const m = /^preset:(\d+)$/.exec(u || ''); return m ? (PRESET_PFPS[(+m[1]-1) % PRESET_PFPS.length] || PRESET_PFPS[0]) : u; };
window.pfpSrc = pfpSrc;
const pfpHash = s => { s = String(s || ''); let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return Math.abs(h); };
const presetIdxFor = p => {
  const N = PRESET_PFPS.length;
  if (typeof p === 'string') return (pfpHash(p) % N) + 1;
  try {
    if (p && typeof currentProfile !== 'undefined' && p === currentProfile) {
      const k = 'yuki_own_preset_' + ((typeof currentUser !== 'undefined' && currentUser && currentUser.uid) || 'local');
      let v = +localStorage.getItem(k);
      if (!(v >= 1 && v <= N)) { v = (pfpHash((typeof currentUser !== 'undefined' && currentUser && currentUser.uid) || p.uid || p.username || p.display) % N) + 1; localStorage.setItem(k, v); }
      return v;
    }
  } catch (e) {}
  return (pfpHash(p && (p.uid || p.username || p.display)) % N) + 1;
};
const pfpFallback = p => PRESET_PFPS[presetIdxFor(p) - 1];
window.pfpFallback = pfpFallback;
const PFP_FORCE_FROM = Date.UTC(2026, 11, 12, 4, 0, 0);
const isNewProfile = p => {
  const c = p && p.createdAt;
  if (c === undefined) return false;
  if (c === null) return true;
  const t = c.toMillis ? c.toMillis() : (c.seconds ? c.seconds * 1000 : null);
  return t == null ? true : t >= PFP_FORCE_FROM;
};
const PFP_ERR = `onerror="this.onerror=null;var k=this.dataset.pfpKey||(this.closest&&((this.closest('[data-uid]')&&this.closest('[data-uid]').dataset.uid)||(this.closest('[data-by]')&&this.closest('[data-by]').dataset.by)||(this.closest('[data-fwd]')&&this.closest('[data-fwd]').dataset.fwd)||(this.closest('.pc-wrap')&&this.closest('.pc-wrap').dataset.uid)))||'';this.src=window.pfpFallback(k)"`;
const avatarInner = (p, fallbackName = '?') => {
  const key = (p && (p.uid || p.username || p.display)) || fallbackName || '';
  return (p && p.photoURL)
    ? `<img src="${esc(pfpSrc(p.photoURL))}" data-pfp-key="${esc(key)}" alt="" decoding="async" ${PFP_ERR}>`
    : `<img src="${pfpFallback(p && (p.uid || p.username || p.display) ? p : { username: fallbackName })}" alt="" decoding="async">`;
};

const profileCache = new Map();
function cacheProfile(uid, p) {
  const norm = (p && typeof p === 'object') ? (uid && !p.uid ? { ...p, uid } : p) : (uid ? { uid } : {});
  if (uid) profileCache.set(uid, norm);
  return norm;
}
const profileUnsubs = new Map();
let rdRaf = 0;
const scheduleRenderDirects = () => {
  if (rdRaf) return;
  rdRaf = requestAnimationFrame(() => { rdRaf = 0; renderDirectsList(); });
};
function watchProfile(uid) {
  if (!uid || uid === YUKI_BOT_UID || profileUnsubs.has(uid)) return;
  const unsub = onSnapshot(doc(db, 'users', uid), snap => {
    if (!snap.exists()) return;
    const p = cacheProfile(uid, snap.data());
    conversationList.forEach(it => { if (it.otherUid === uid) it.profile = p; });
    if (activePeer && activePeer.uid === uid) applyPeerProfile(p);
    scheduleRenderDirects();
  }, () => {});
  profileUnsubs.set(uid, unsub);
}
function unwatchProfiles() {
  profileUnsubs.forEach(u => { try { u(); } catch(e) {} });
  profileUnsubs.clear();
  profileCache.clear();
}

function patchList(container, entries) {
  const existing = new Map();
  [...container.children].forEach(el => { if (el.dataset && el.dataset.uid) existing.set(el.dataset.uid, el); });
  const seen = new Set();
  const firstTops = new Map();
  const finalEls = new Map();
  try { existing.forEach((el, uid) => firstTops.set(uid, el.getBoundingClientRect().top)); } catch(e) {}
  let prev = null;
  entries.forEach(({ uid, html }) => {
    seen.add(uid);
    let el = existing.get(uid);
    if (!el || el.__html !== html) {
      const tpl = document.createElement('template');
      tpl.innerHTML = html.trim();
      const fresh = tpl.content.firstElementChild;
      fresh.__html = html;
      if (el) el.replaceWith(fresh); else fresh.classList.add('card-enter');
      el = fresh;
    }
    const expected = prev ? prev.nextElementSibling : container.firstElementChild;
    if (expected !== el) container.insertBefore(el, expected);
    finalEls.set(uid, el);
    prev = el;
  });
  existing.forEach((el, uid) => { if (!seen.has(uid)) el.remove(); });

  try { finalEls.forEach((el, uid) => {
    const f = firstTops.get(uid);
    if (f === undefined || !el.animate) return;
    const d = f - el.getBoundingClientRect().top;
    if (Math.abs(d) > 1 && Math.abs(d) < 900) {
      el.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }],
                 { duration: 340, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    }
  }); } catch(e) {}
}

let currentUser = null;
let currentProfile = null;
window.__yShareMyProfile = async () => {
  try {
    const u = currentProfile && currentProfile.username;
    if (!u) return showToast('Profile is still loading');
    const url = location.origin + '/u/' + encodeURIComponent(u);
    if (navigator.share) { await navigator.share({ title: currentProfile.display || u, url }).catch(() => {}); return; }
    try { await navigator.clipboard.writeText(url); showToast('Link copied'); } catch (e) { prompt('Copy link', url); }
  } catch (e) { console.error(e); }
};
let activePeer = null;
let selectedCardUid = null;
let activeChatId = null;
let conversationList = [];
let unsubscribeMessages = null;
let unsubscribeChatMeta = null;
let unsubscribeUser = null;
let unsubscribeRoster = null;
let rosterRetryTimer = null;
let rosterRetryCount = 0;
let rosterSeq = 0;
let isSignUpMode = false;
let searchDebounce = null;
let typingTimeout = null;
let lastTypingTime = 0;
let yukiHistory = [];
const YUKI_API_URL = window.YUKI_API_URL || '/api/yuki';

const THEME_STORAGE_KEY = 'yuki_app_theme';
let currentTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'light';

function setTheme(theme, instant) {
  currentTheme = theme;
  const root = document.documentElement;
  const apply = () => {
    root.setAttribute('data-theme', theme);
    $('switchTheme')?.classList.toggle('on', theme === 'dark');
    $('switchContextTheme')?.classList.toggle('on', theme === 'dark');
  };
  const done = () => root.classList.remove('no-theme-anim');
  const reduce = (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) || root.getAttribute('data-p-rm') === '1';
  root.classList.add('no-theme-anim');
  let vtUsed = false;
  if (!instant && !reduce && document.startViewTransition) {
    try {
      vtUsed = true;
      const src = window.__themeSrc && Date.now() - window.__themeSrc.t < 1500 ? window.__themeSrc.el : null;
      const box = src && src.getBoundingClientRect();
      const x = box && box.width ? box.left + box.width / 2 : innerWidth - 80, y = box && box.width ? box.top + box.height / 2 : 40;
      const vt = document.startViewTransition(apply);
      vt.ready.then(() => {
        let vw = innerWidth, vh = innerHeight;
        try {
          const pr = document.createElement('div');
          pr.style.cssText = 'position:fixed;left:0;top:0;width:100lvw;height:100lvh;visibility:hidden;pointer-events:none';
          document.body.appendChild(pr);
          const q = pr.getBoundingClientRect(); pr.remove();
          vw = Math.max(vw, q.width, document.documentElement.clientWidth); vh = Math.max(vh, q.height, document.documentElement.clientHeight);
          if (window.visualViewport) { vw = Math.max(vw, visualViewport.width); vh = Math.max(vh, visualViewport.height); }
        } catch (e) {}
        const end = Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y)) + 2;
        const d = Math.ceil(end * 2 / .7), soft = 'radial-gradient(circle closest-side, #000 70%, transparent 100%)';
        const at = (s, px, py) => ({ maskImage: soft, webkitMaskImage: soft, maskRepeat: 'no-repeat', webkitMaskRepeat: 'no-repeat', maskSize: s + 'px ' + s + 'px', webkitMaskSize: s + 'px ' + s + 'px', maskPosition: px + 'px ' + py + 'px', webkitMaskPosition: px + 'px ' + py + 'px' });
        root.animate([at(0, x, y), at(d, x - d / 2, y - d / 2)], { duration: 600, easing: 'ease-in-out', fill: 'both', pseudoElement: '::view-transition-new(root)' });
      }).catch(() => {});
      vt.finished.then(done, done);
    } catch(e) { apply(); done(); }
  } else {
    apply();
    requestAnimationFrame(() => requestAnimationFrame(done));
  }
  setTimeout(done, vtUsed ? 3000 : 700);
  setTimeout(() => { try { localStorage.setItem(THEME_STORAGE_KEY, theme); } catch(e) {} }, 0);
}
setTheme(currentTheme, true);
document.addEventListener('pointerdown', e => {
  const el = e.target && e.target.closest ? e.target.closest('#btnToggleTheme, #rowToggleTheme, #btnContextTheme') : null;
  window.__themeSrc = el ? { el, t: Date.now() } : null;
}, true);

$('rowToggleTheme')?.addEventListener('click', () => {
  const next = currentTheme === 'dark' ? 'light' : 'dark';
  setTheme(next);
});
$('btnContextTheme')?.addEventListener('click', () => {
  const next = currentTheme === 'dark' ? 'light' : 'dark';
  setTheme(next);
});

function showToast(msg) {
  const t = $('appToast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove('show'), 2400);
}

const toDate = ts => ts ? (ts.toDate ? ts.toDate() : new Date(ts)) : null;
const formatRelTime = ts => {
  const d = toDate(ts);
  if (!d) return '';
  const sec = Math.floor((Date.now() - d) / 1000);
  if (sec < 60) return 'now';
  if (sec < 3600) return `${Math.floor(sec / 60)}m`;
  if (sec < 86400) return `${Math.floor(sec / 3600)}h`;
  return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
};
const formatClock = ts => {
  const d = toDate(ts);
  return d ? d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
};
const getChatId = (a, b) => [a, b].sort().join('__');

const __yDelMap = u => {
  try { return (currentProfile && currentProfile.uid === u && currentProfile.deletedChats) || {}; } catch (e) { return {}; }
};
const getDeletedList = u => {
  let local = [];
  try { local = JSON.parse(localStorage.getItem('yuki_deleted_' + u) || '[]'); } catch (e) {}
  return [...new Set([...local, ...Object.keys(__yDelMap(u))])];
};
const __yProfSave = (u, patch) => {
  try { return setDoc(doc(db, 'users', u), patch, { merge: true }).catch(e => console.warn('profile save failed', e)); } catch (e) {}
};
const yukiClearedCutoff = chatId => {
  let v = 0;
  try { v = Number(((currentProfile && currentProfile.clearedChats) || {})[chatId]) || 0; } catch (e) {}
  try { v = Math.max(v, Number(localStorage.getItem('yukiCleared:' + chatId)) || 0); } catch (e) {}
  return v;
};
const yukiAfterCleared = (chatId, items) => {
  const cut = yukiClearedCutoff(chatId);
  if (!cut) return items;
  return items.filter(i => {
    const d = i && i.msg && i.msg.at ? toDate(i.msg.at) : null;
    return !d || d.getTime() > cut;
  });
};
const addDeletedChat = (u, o) => {
  const list = getDeletedList(u);
  if (!list.includes(o)) {
    list.push(o);
    try { localStorage.setItem('yuki_deleted_' + u, JSON.stringify(list)); } catch (e) {}
  }
  const chatId = getChatId(u, o);
  let cut = Date.now();
  try {
    const ent = conversationList.find(c => c.otherUid === o);
    const t = ent && ent.data && (ent.data.lastMsgAt || ent.data.touchAt);
    const tm = t && (t.toMillis ? t.toMillis() : +new Date(t));
    if (tm && tm > cut) cut = tm;
  } catch (e) {}
  try { localStorage.setItem('yukiCleared:' + chatId, String(cut)); } catch (e) {}
  if (currentProfile && currentProfile.uid === u) {
    currentProfile.deletedChats = { ...(currentProfile.deletedChats || {}), [o]: cut };
    currentProfile.clearedChats = { ...(currentProfile.clearedChats || {}), [chatId]: cut };
  }
  __yProfSave(u, { deletedChats: { [o]: cut }, clearedChats: { [chatId]: cut } });
};
const restoreChat = (u, o) => {
  const wasDeleted = getDeletedList(u).includes(o);
  try { localStorage.setItem('yuki_deleted_' + u, JSON.stringify(getDeletedList(u).filter(x => x !== o))); } catch (e) {}
  if (!wasDeleted) return;
  if (currentProfile && currentProfile.uid === u && currentProfile.deletedChats) {
    const m = { ...currentProfile.deletedChats }; delete m[o]; currentProfile.deletedChats = m;
  }
  import(FB_FS_URL).then(F => __yProfSave(u, { deletedChats: { [o]: F.deleteField() } })).catch(() => {});
};

async function __handleAuthState(user) {
  window.__chatBooted = true;
  document.getElementById('bootDiag')?.remove();
  if (!user) {
    localStorage.removeItem('ready');
    localStorage.removeItem('yuki_me_photo');
      location.replace('./login.html');
    document.documentElement.classList.add('yuki-locked');
    currentUser = null;
    currentProfile = null;
    activePeer = null;
    activeChatId = null;
    conversationList = [];
    stopAllListeners();
    unwatchProfiles();
    msgCache.clear();
    renderedChatId = null;
    appShell.classList.remove('in-chat');
    toggleDrawer(false);
    renderDirectsList();
    return;
  }

  if (user.isAnonymous) {
    let gSnap = null;
    try {
      gSnap = await Promise.race([
        getDoc(doc(db, 'users', user.uid)),
        new Promise((_, rej) => setTimeout(() => rej(new Error('Firestore timeout')), 8000))
      ]);
    } catch (e) { console.warn('Guest profile check failed:', e); }
    if (!gSnap || !gSnap.exists() || !gSnap.data().username) {
      localStorage.removeItem('ready');
      location.replace('./login.html');
      return;
    }
  }

  if (!user.emailVerified && !user.isAnonymous) {
    await signOut(auth);
    localStorage.removeItem('ready');
      location.replace('./login.html');
    return;
  }

  currentUser = user;
  document.documentElement.classList.remove('yuki-locked');
  try {
    const uSnap = await Promise.race([
      getDoc(doc(db, 'users', user.uid)),
      new Promise((_, rej) => setTimeout(() => rej(new Error('Firestore timeout')), 8000))
    ]);
    if (uSnap.exists()) {
      currentProfile = { ...uSnap.data(), uid: user.uid };
    } else {
      const h = (user.email ? user.email.split('@')[0] : 'operator').replace(/[^a-zA-Z0-9_]/g, '_').toLowerCase();
      currentProfile = {
        uid: user.uid,
        username: h,
        display: h.toUpperCase() + '_UNIT',
        email: user.email || '',
        createdAt: serverTimestamp(),
        lastSeen: serverTimestamp(),
        emailVerified: true
      };
      setDoc(doc(db, 'users', user.uid), currentProfile, { merge: true }).catch(()=>{});
      setDoc(doc(db, 'usernames', h), { uid: user.uid }, { merge: true }).catch(()=>{});
    }

    updateDoc(doc(db, 'users', user.uid), { lastSeen: serverTimestamp(), emailVerified: true }).catch(()=>{});
    syncDeviceInfo(user.uid);
    syncGeoMeta(user.uid);
    watchBan(user.uid);

    $('authScreen')?.classList.remove('active');
    updateProfileBadges();
    initRosterListener();
    renderDirectsList();
    ensureProfilePhoto();
  } catch(err) {
    console.error('Profile load error:', err);
    const h = (user.email ? user.email.split('@')[0] : 'operator').replace(/[^a-zA-Z0-9_]/g, '_');
    currentProfile = { uid: user.uid, username: h, display: h.toUpperCase(), email: user.email || '' };
    $('authScreen')?.classList.remove('active');
    updateProfileBadges();
    try { initRosterListener(); renderDirectsList(); } catch(e2) { console.error(e2); }
  }
}
onAuthStateChanged(auth, async user => {
  try { await __handleAuthState(user); }
  finally { window.__appReady && window.__appReady('auth'); }
});

let sharedBusy = false;
async function openSharedProfile() {
  let want = null;
  try { want = JSON.parse(localStorage.getItem('yk_open_profile')); } catch (e) {}
  if (!want || !want.u || sharedBusy) return;
  if (Date.now() - want.t > 30 * 60 * 1000) return localStorage.removeItem('yk_open_profile');
  sharedBusy = true;
  try {
    for (let i = 0; i < 100 && !(currentUser && currentProfile && window.__yProfile); i++) await new Promise(r => setTimeout(r, 200));
    if (!currentUser || !window.__yProfile) return;
    const u = String(want.u).trim().replace(/^@/, '');
    const cands = [...new Set([u.toLowerCase(), u, u.charAt(0).toUpperCase() + u.slice(1).toLowerCase(), u.toUpperCase()])];
    let uid = null;
    try { const h = await getDoc(doc(db, 'usernames', u.toLowerCase())); if (h.exists()) uid = h.data().uid || null; } catch (e) { console.warn('usernames lookup failed', e); }
    for (let k = 0; k < cands.length && !uid; k++) {
      try { const q = await getDocs(query(collection(db, 'users'), where('username', '==', cands[k]), limit(1))); uid = q.docs[0]?.id || null; } catch (e) { console.warn('users lookup failed', e); }
    }
    if (!uid) {
      for (let k = 0; k < 2 && !uid; k++) {
        const base = cands[k === 0 ? 0 : 2];
        try {
          const q = await getDocs(query(collection(db, 'users'), where('username', '>=', base), where('username', '<=', base + '\uf8ff'), limit(10)));
          const hit = q.docs.find(d => String(d.data().username || '').toLowerCase() === u.toLowerCase());
          uid = hit?.id || null;
        } catch (e) { console.warn('prefix lookup failed', e); }
      }
    }
    localStorage.removeItem('yk_open_profile');
    if (!uid) { showToast('Profile not found'); return; }
    for (let i = 0; i < 40 && document.documentElement.classList.contains('app-booting'); i++) await new Promise(r => setTimeout(r, 150));
    await new Promise(r => setTimeout(r, 250));
    window.__yProfile(uid);
  } catch (e) { console.warn('shared profile link failed', e); showToast('Could not open profile'); }
  finally { sharedBusy = false; }
}
onAuthStateChanged(auth, user => { if (user) openSharedProfile(); });
addEventListener('yk-profile-link', openSharedProfile);

function updateProfileBadges() {
  if (!currentProfile) return;
  const initial = getInitials(currentProfile.display || currentProfile.username);
  const color = getAvColor(currentProfile.username);

  const avHtml = currentProfile.photoURL 
    ? `<img src="${esc(pfpSrc(currentProfile.photoURL))}" alt="Avatar">` 
    : `<img src="${pfpFallback(currentProfile)}" alt="Avatar">`;

  const _hSig = (currentProfile.photoURL || '') + '|default';
  const _hChanged = $('btnHeaderProfile') && $('btnHeaderProfile').__sig !== _hSig;
  if (_hChanged) $('btnHeaderProfile').__sig = _hSig;
  if (_hChanged) $('btnHeaderProfile').innerHTML = currentProfile.photoURL
    ? `<img id="headerProfileAvatar" src="${esc(pfpSrc(currentProfile.photoURL))}" alt="Avatar" decoding="async">`
    : `<img id="headerProfileAvatar" src="${pfpFallback(currentProfile)}" alt="Avatar" decoding="async">`;
  if ($('subviewProfileAvatar') && $('subviewProfileAvatar').__sig !== avHtml) {
    $('subviewProfileAvatar').__sig = avHtml;
    $('subviewProfileAvatar').innerHTML = avHtml;
  }
  try { localStorage.setItem('yuki_me_photo', currentProfile.photoURL ? pfpSrc(currentProfile.photoURL) : pfpFallback(currentProfile)); } catch (e) {}
  if ($('inputDisplayName')) $('inputDisplayName').value = currentProfile.display || '';
  if ($('inputUsername')) $('inputUsername').value = currentProfile.username || '';
  if ($('inputEmail')) $('inputEmail').value = currentUser?.email || currentProfile.email || (currentUser?.isAnonymous ? 'Guest account' : '');
  if ($('inputCountry')) $('inputCountry').value = currentProfile.country || '';
  if ($('menuProfileAvatar') && $('menuProfileAvatar').__sig !== avHtml) { $('menuProfileAvatar').__sig = avHtml; $('menuProfileAvatar').innerHTML = avHtml; }
  if ($('menuProfileName')) $('menuProfileName').textContent = currentProfile.display || currentProfile.username || 'Your profile';
  if ($('menuProfileUser')) $('menuProfileUser').textContent = currentProfile.username ? '@' + currentProfile.username : '';
}

function initRosterListener() {
  if (!currentUser) return;
  if (unsubscribeRoster) { try { unsubscribeRoster(); } catch(e) {} }
  unsubscribeRoster = null;
  if (rosterRetryTimer) { clearTimeout(rosterRetryTimer); rosterRetryTimer = null; }

  const processRoster = async snap => {
    const mySeq = ++rosterSeq;
    const list = [];
    const delList = getDeletedList(currentUser.uid);
    const __g = [];

    snap.docs.forEach(d => {
      const data = d.data({ serverTimestamps: 'estimate' }) || {};
      if (data.isGroup) { __g.push({ id: d.id, data }); return; }
      const other = (Array.isArray(data.users) ? data.users : []).find(u => u !== currentUser.uid);
      if (!other || other === YUKI_BOT_UID || delList.includes(other)) return;
      list.push({ chatId: d.id, data, otherUid: other });
    });

    window.__yGroups = __g; window.__yRenderGroups && window.__yRenderGroups();
    await Promise.all(list.map(async item => {
      const cached = profileCache.get(item.otherUid);
      if (cached) { item.profile = cached; return; }
      try {
        const u = await getDoc(doc(db, 'users', item.otherUid));
        item.profile = u.exists() ? cacheProfile(item.otherUid, u.data()) : { uid: item.otherUid, username: 'operator', display: 'Operator' };
      } catch(e) {
        item.profile = { uid: item.otherUid, username: 'operator', display: 'Operator' };
      }
    }));

    if (mySeq !== rosterSeq) return;
    try { list.forEach(it => watchProfile(it.otherUid)); } catch(e) { console.error(e); }
    const getTimeMillis = it => {
      const t = it.data.lastMsgAt || it.data.touchAt;
      return t && t.toMillis ? t.toMillis() : 0;
    };
    list.sort((a, b) => getTimeMillis(b) - getTimeMillis(a));
    list.forEach(it => {
      if (currentUser && activeChatId && it.chatId === activeChatId && it.data.unread && it.data.unread[currentUser.uid] > 0) {
        it.data = { ...it.data, unread: { ...it.data.unread, [currentUser.uid]: 0 } };
        updateDoc(doc(db, 'chats', it.chatId), { [`unread.${currentUser.uid}`]: 0 }).catch(()=>{});
      }
    });
    try { window.yukiNotifyCheck && window.yukiNotifyCheck(list, currentUser.uid, activeChatId, (typeof getMutedList === 'function' ? getMutedList() : []), currentProfile?.blockedUids || []); } catch(e) {}
    conversationList = list;
    window.__yRosterReady = true;
    rosterRetryCount = 0;
    renderDirectsList();
  };

  const retry = err => {
    console.error('Roster error:', err);
    if (!currentUser || rosterRetryCount >= 4) return;
    const delay = Math.min(5000, 700 * Math.pow(2, rosterRetryCount++));
    rosterRetryTimer = setTimeout(() => { rosterRetryTimer = null; initRosterListener(); }, delay);
  };

  try {
    unsubscribeRoster = onSnapshot(
      query(collection(db, 'chats'), where('users', 'array-contains', currentUser.uid)),
      processRoster,
      retry
    );
  } catch (e) {
    retry(e);
  }
}

function yukiLivePreview(c) {
  try {
    const ml = msgCache.get(c.chatId);
    if (ml && ml.length) {
      const ms = t => (t && (t.toMillis ? t.toMillis() : +new Date(t))) || 0;
      const lastAt = ms(ml[ml.length - 1] && ml[ml.length - 1].msg && ml[ml.length - 1].msg.at), docAt = ms(c.data.lastMsgAt || c.data.touchAt);
      if (activeChatId === c.chatId || lastAt >= docAt) {
        const hs = hiddenSet(c.chatId);
        for (let i = ml.length - 1; i >= 0; i--) {
          const it = ml[i]; if (!it || !it.msg || hs.has(it.id)) continue;
          const m = it.msg;
          if (m.deleted) return 'This message was deleted';
          const t = plainText(m.text || '').trim();
          if (t) return t;
          if (m.img) return '\ud83d\udcf7 Photo';
        }
        return '';
      }
    }
  } catch (e) {}
  return plainText(c.data.lastMsg || '').trim();
}

function renderDirectsList() {
  const container = $('directsListContainer');
  if (!container) return;

  const blocked = currentProfile?.blockedUids || [];
  let visible = conversationList.filter(c => !blocked.includes(c.otherUid));
  const _pinned = getPinnedList(), _muted = getMutedList();
  if (_pinned.length) visible = [..._pinned.map(u => visible.find(c => c.otherUid === u)).filter(Boolean), ...visible.filter(c => !_pinned.includes(c.otherUid))];
  
  const totalUnread = visible.reduce((acc, c) => _muted.includes(c.otherUid) ? acc : acc + ((c.data.unread && currentUser && c.data.unread[currentUser.uid]) || 0), 0);
  const badgeEl = $('directsUnreadBadge');
  if (badgeEl) {
    badgeEl.textContent = totalUnread > 9 ? '9+' : totalUnread;
    badgeEl.style.display = totalUnread > 0 ? 'inline-block' : 'none';
  }



  const entries = visible.map(c => {
    const prof = c.profile && c.profile.uid ? c.profile : { ...(c.profile || {}), uid: c.otherUid };
    const name = esc(prof.display || prof.username || 'Operator');
    const __lm = (() => { const t = c.data.lastMsgAt || c.data.touchAt; const tm = t && (t.toMillis ? t.toMillis() : +new Date(t)); const cut = yukiClearedCutoff(c.chatId || getChatId(currentUser.uid, c.otherUid)); return (cut && tm && tm <= cut) ? '' : yukiLivePreview(c); })();
    const preview = esc(__lm || 'No messages yet');
    const time = esc(formatRelTime(c.data.lastMsgAt || c.data.touchAt));
    const unread = (c.data.unread && currentUser && c.data.unread[currentUser.uid]) || 0;
    const initial = getInitials(name);
    const color = getAvColor(prof.username || name);
    const isSelected = false;
    const _isPin = _pinned.includes(c.otherUid), _isMute = _muted.includes(c.otherUid);

    const avHtml = prof.photoURL 
      ? `<img src="${esc(pfpSrc(prof.photoURL))}" data-pfp-key="${esc(c.otherUid)}" alt="Avatar" ${PFP_ERR}>` 
      : `<img src="${pfpFallback(prof)}" alt="Avatar">`;

    return { uid: c.otherUid, html: `
      <div class="chat-card ${isSelected ? 'highlighted-blue' : ''}${_isPin ? ' is-pinned' : ''}${_isMute ? ' is-muted' : ''}" data-uid="${esc(c.otherUid)}">
        <div class="chat-card-avatar" style="background:${color}">
          ${avHtml}
        </div>
        <div class="chat-card-body">
          <div class="chat-card-header">
            <span class="chat-card-name">${name}</span>
            <span class="chat-card-time">${_isMute ? miniIcon('mute') : ''}${_isPin ? miniIcon('pin') : ''}${time}</span>
          </div>
          <div class="chat-card-preview">${preview}</div>
        </div>
        ${unread > 0 ? `<span class="tab-badge${_isMute ? ' badge-muted' : ''}">${unread > 9 ? '9+' : unread}</span>` : ''}
      </div>` };
  });
  try { patchList(container, entries); }
  catch(e) { console.error(e); container.innerHTML = entries.map(x => x.html).join(''); }
  try {
    const _he = $('homeEmptyState'), _none = (!!window.__yRosterReady || !!window.__yCatT) && entries.length === 0;
    if (_he) _he.hidden = !_none;
    container.style.display = _none ? 'none' : '';
  } catch (e) {}
  updateSeenIndicator();
}

$('searchInput')?.addEventListener('input', () => {
  const q = $('searchInput').value.trim().toLowerCase().replace(/^(@|u\/)/, '');
  $('searchBoxWrap')?.classList.toggle('has-value', q.length > 0);

  clearTimeout(searchDebounce);
  if (q.length < 2) {
    $('searchResultsView').classList.remove('active');
    $('searchResultsView').innerHTML = '';
    return;
  }

  $('searchResultsView').classList.add('active');
  $('searchResultsView').innerHTML = '<p style="text-align:center;padding:16px;color:var(--text-muted)">Searching...</p>';

  searchDebounce = setTimeout(() => executeSearch(q), 320);
});

$('searchClear')?.addEventListener('click', () => {
  $('searchInput').value = '';
  $('searchBoxWrap')?.classList.remove('has-value');
  $('searchResultsView').classList.remove('active');
  $('searchResultsView').innerHTML = '';
});

async function executeSearch(queryStr) {
  const results = new Map();
  try {
    const handleSnap = await getDoc(doc(db, 'usernames', queryStr));
    if (handleSnap.exists()) {
      const uSnap = await getDoc(doc(db, 'users', handleSnap.data().uid));
      if (uSnap.exists()) results.set(uSnap.id, cacheProfile(uSnap.id, uSnap.data()));
    }
  } catch(e) {}

  try {
    const qSnap = await getDocs(query(
      collection(db, 'users'),
      where('username', '>=', queryStr),
      where('username', '<=', queryStr + '\uf8ff'),
      limit(10)
    ));
    qSnap.forEach(d => results.set(d.id, cacheProfile(d.id, d.data())));
  } catch(e) {}

  if (currentUser) results.delete(currentUser.uid);

  const groups = await findGroups(queryStr, ($('searchInput').value || '').trim().replace(/^(@|u\/)/, ''));
  if ($('searchInput').value.trim().replace(/^(@|u\/)/, '').toLowerCase() !== queryStr) return;
  const container = $('searchResultsView');
  if (!results.size && !groups.length) {
    container.innerHTML = `<p style="text-align:center;padding:16px;color:var(--text-muted)">Nothing found for "${esc(queryStr)}"</p>`;
    return;
  }
  const gHtml = groups.length ? `<div class="settings-sec-label">Groups</div>` + groups.map(({ id, g }) => {
    const joined = (g.users || []).includes(currentUser?.uid);
    return `<div class="chat-card yg-sr" data-gid="${esc(id)}" data-joined="${joined ? 1 : 0}">
      <div class="chat-card-avatar yg-av yg-gring" style="background:${g.photo ? 'transparent' : getAvColor(g.name || 'G')}">${window.__yGroupImg(g)}</div>
      <div class="chat-card-body"><div class="chat-card-header"><span class="chat-card-name">${esc(g.name || 'Group')}</span></div>
      <div class="chat-card-preview">${g.public && g.handle ? '@' + esc(g.handle) + ' · ' : ''}${(g.users || []).length} members</div></div>
      <button class="profile-pill-btn" style="font-size:12px;padding:6px 12px">${joined ? 'Open' : 'Join'}</button></div>`;
  }).join('') : '';
  container.innerHTML = gHtml + (results.size ? `<div class="settings-sec-label">People</div>` : '') + [...results.entries()].map(([uid, u]) => {
    const name = esc(u.display || u.username || 'User');
    const color = getAvColor(u.username);
    u = cacheProfile(uid, u);
    return `
      <div class="chat-card" data-uid="${esc(uid)}">
        <div class="chat-card-avatar" style="background:${color}">${avatarInner(u, name)}</div>
        <div class="chat-card-body">
          <div class="chat-card-header"><span class="chat-card-name">${name}</span></div>
          <div class="chat-card-preview">@${esc(u.username)}</div>
        </div>
        <button class="profile-pill-btn" style="font-size:12px;padding:6px 12px">Chat</button>
      </div>`;
  }).join('');
}

async function findGroups(q, raw) {
  const out = new Map();
  if (!currentUser) return [];
  const me = currentUser.uid;
  try {
    const fs = await import(FB_FS_URL);
    const ok = g => g && g.isGroup && !(g.banned || []).includes(me);
    const h = await fs.getDocs(fs.query(fs.collection(db, 'chats'), fs.where('isGroup', '==', true), fs.where('public', '==', true), fs.where('handle', '>=', q), fs.where('handle', '<=', q + '\uf8ff'), fs.limit(8)));
    h.forEach(d => { if (ok(d.data())) out.set(d.id, d.data()); });
    if (/^[A-Za-z0-9]{20}$/.test(raw)) {
      const d = await fs.getDoc(fs.doc(db, 'chats', raw)).catch(() => null);
      if (d && d.exists() && ok(d.data())) out.set(d.id, d.data());
    }
  } catch (e) { console.error(e); }
  (window.__yGroups || []).forEach(x => { const g = x.data; if (g.handle && g.public && g.handle.toLowerCase().startsWith(q) || x.id === raw) out.set(x.id, g); });
  return [...out.entries()].map(([id, g]) => ({ id, g }));
}
document.addEventListener('click', async e => {
  const c = e.target.closest?.('#searchResultsView .yg-sr'); if (!c) return;
  e.stopImmediatePropagation(); e.preventDefault();
  const id = c.dataset.gid;
  if (c.dataset.joined === '1') return window.__yOpenGroup(id);
  const btn = c.querySelector('button');
  if (btn.disabled) return; btn.disabled = true; btn.textContent = '...';
  await window.__yJoinGroup(id);
  btn.disabled = false; btn.textContent = 'Join';
}, true);

function stopAllListeners() {
  unsubscribeMessages && unsubscribeMessages();
  unsubscribeChatMeta && unsubscribeChatMeta();
  unsubscribeUser && unsubscribeUser();
  unsubscribeRoster && unsubscribeRoster();
  unsubscribeMessages = null;
  unsubscribeChatMeta = null;
  unsubscribeUser = null;
  unsubscribeRoster = null;
  if (rosterRetryTimer) { clearTimeout(rosterRetryTimer); rosterRetryTimer = null; }
  rosterRetryCount = 0;
}

function stopChatListeners() {
  unsubscribeMessages && unsubscribeMessages();
  unsubscribeChatMeta && unsubscribeChatMeta();
  unsubscribeUser && unsubscribeUser();
  unsubscribeMessages = null;
  unsubscribeChatMeta = null;
  unsubscribeUser = null;
}

function clearSearchStateDeferred(immediate = false) {
  const hadSearch = $('searchResultsView')?.classList.contains('active') || $('appHeader')?.classList.contains('mode-search');
  const clearNow = () => {
    const inp = $('searchInput');
    if (inp) inp.value = '';
    $('searchBoxWrap')?.classList.remove('has-value', 'search-open');
    $('searchResultsView')?.classList.remove('active');
    const hdr = $('appHeader');
    if (hdr?.classList.contains('mode-search')) {
      hdr.classList.remove('mode-search');
      $('hdrSearchLayer')?.setAttribute('aria-hidden', 'true');
      $('btnToggleSearch')?.setAttribute('aria-expanded', 'false');
    }
  };
  if (immediate || !hadSearch || window.innerWidth >= 900) {
    clearNow();
  } else {
    $('searchInput')?.blur();
    clearTimeout(window.__nySearchClearT);
    window.__nySearchClearT = setTimeout(() => {
      if (appShell.classList.contains('in-chat')) clearNow();
    }, 270);
  }
}

function openChatView(peerUid, profile = null) {
  window.__yGroupLeave && window.__yGroupLeave();
  _seenMarkKey = '';
  window.__nyForceScrollAt = 0;
  window.__nyChatJump?.reset();
  setChannelComposer(false);
  cancelComposerMode();
  stopChatListeners();
  const _wasInChat = appShell.classList.contains('in-chat');
  chatSettleAt = _wasInChat ? 0 : Date.now() + 250;
  appShell.classList.add('in-chat');

  if (peerUid === UPDATES_UID) {
    activePeer = { uid: UPDATES_UID, username: 'updates', display: 'Updates', photoURL: UPDATES_PFP, isChannel: true };
    activeChatId = UPDATES_CHAT_ID;
    $('chatHeaderTitle').textContent = 'Updates';
    $('chatHeaderSubtitle').textContent = 'Official announcements';
    $('chatHeaderAvatar').innerHTML = `<img src="${UPDATES_PFP}" alt="Updates" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`;
    $('chatHeaderAvatar').style.background = '#2f6fed';
    clearSearchStateDeferred();
    setChannelComposer(true);
    subscribeToMessages(UPDATES_CHAT_ID);
    renderDirectsList();
    return;
  }

  if (peerUid === 'demo_leslie' || peerUid === 'demo_marvin' || peerUid === 'demo_jacob') {
    activePeer = {
      uid: peerUid,
      display: peerUid === 'demo_leslie' ? 'Leslie Alexander' : peerUid === 'demo_marvin' ? 'Marvin McKinney' : 'Jacob Jones',
      username: peerUid.replace('demo_', ''),
      isDemo: true
    };
    activeChatId = `demo_${peerUid}`;
    $('chatHeaderTitle').textContent = activePeer.display;
    $('chatHeaderSubtitle').textContent = 'Web Designer · Active now';
    $('chatHeaderAvatar').textContent = getInitials(activePeer.display);
    $('chatHeaderAvatar').style.background = getAvColor(activePeer.display);
    clearSearchStateDeferred();
    return;
  }

  if (currentUser) restoreChat(currentUser.uid, peerUid);

  const existingChannel = conversationList.find(c => c.otherUid === peerUid);
  profile = profile || (existingChannel && existingChannel.profile) || profileCache.get(peerUid) || {};

  activePeer = {
    uid: peerUid,
    username: profile.username || 'operator',
    display: profile.display || profile.username || 'Operator',
    photoURL: profile.photoURL || '',
    isYuki: peerUid === YUKI_BOT_UID
  };

  activeChatId = getChatId(currentUser ? currentUser.uid : 'anon', peerUid);

  $('chatHeaderTitle').textContent = activePeer.display;
  $('chatHeaderSubtitle').textContent = activePeer.isYuki ? 'AI Companion' : `@${activePeer.username}`;
  
  if (activePeer.isYuki && window.YUKI_PFP) {
    $('chatHeaderAvatar').innerHTML = `<img class="yuki-pfp-img" src="${window.YUKI_PFP}" alt="Nyktara">`;
    $('chatHeaderAvatar').style.background = '#f6efe6';
  } else if (activePeer.photoURL) {
    $('chatHeaderAvatar').innerHTML = `<img src="${esc(pfpSrc(activePeer.photoURL))}" data-pfp-key="${esc(activePeer.uid)}" alt="Avatar" ${PFP_ERR}>`;
  } else {
    $('chatHeaderAvatar').innerHTML = `<img src="${pfpFallback(activePeer)}" alt="Avatar">`;
    $('chatHeaderAvatar').style.background = getAvColor(activePeer.username);
  }

  clearSearchStateDeferred();

  if (activePeer.isYuki && currentUser) {
    const _yid = activeChatId;
    seedYukiMessages(_yid);
    scaffoldMessages(_yid);
    const _yc = msgCache.get(_yid);
    if (_yc) renderMessages(_yid, _yc);
    setDoc(doc(db, 'chats', _yid), {
      users: [currentUser.uid, peerUid],
      [`participants.${currentUser.uid}`]: true,
      [`participants.${peerUid}`]: true,
      touchAt: serverTimestamp()
    }, { merge: true }).catch(e => console.warn('Yuki chat init:', e)).then(() => {
      if (activeChatId === _yid && !unsubscribeMessages) subscribeToMessages(_yid);
    });
    if (!unsubscribeMessages) subscribeToMessages(_yid);
  } else {
    subscribeToMessages(activeChatId);
  }
  if (!activePeer.isYuki) watchProfile(peerUid);

  if (currentUser && !activePeer.isYuki) {
    const _ex = conversationList.find(c => c.otherUid === peerUid);
    if (_ex && _ex.data && _ex.data.unread && _ex.data.unread[currentUser.uid] > 0) {
      _ex.data = { ..._ex.data, unread: { ..._ex.data.unread, [currentUser.uid]: 0 } };
    }
    updateDoc(doc(db, 'chats', activeChatId), {
      [`unread.${currentUser.uid}`]: 0
    }).catch(()=>{});

    setDoc(doc(db, 'chats', activeChatId), {
      users: [currentUser.uid, peerUid],
      [`participants.${currentUser.uid}`]: true,
      [`participants.${peerUid}`]: true,
      unread: { [currentUser.uid]: 0 },
      ...(_ex ? {} : { touchAt: serverTimestamp() })
    }, { merge: true }).catch(()=>{});
  }

  renderDirectsList();
}

function openYukiBotChat() {
  openChatView(YUKI_BOT_UID, {
    username: 'yuki_ai',
    display: 'BoBo',
    isYuki: true
  });
}

function applyPeerProfile(p) {
  if (!activePeer || activePeer.isYuki || activePeer.isDemo || !p) return;
  const oldPhoto = activePeer.photoURL || '';
  const oldName = activePeer.display;
  activePeer.username = p.username || activePeer.username;
  activePeer.display = p.display || p.username || activePeer.display;
  activePeer.photoURL = p.photoURL || '';

  $('chatHeaderTitle').textContent = activePeer.display;
  $('chatHeaderSubtitle').textContent = `@${activePeer.username}`;
  const ha = $('chatHeaderAvatar');
  $('chatHeaderAvatar')?.removeAttribute('data-grp');
  if (activePeer.photoURL) {
    if (oldPhoto !== activePeer.photoURL || !ha.querySelector('img')) {
      ha.innerHTML = `<img src="${esc(pfpSrc(activePeer.photoURL))}" data-pfp-key="${esc(activePeer.uid)}" alt="Avatar" decoding="async" ${PFP_ERR}>`;
    }
  } else {
    if (!ha.querySelector('img[src^="data:"]')) ha.innerHTML = `<img src="${pfpFallback(activePeer)}" alt="Avatar">`;
    ha.style.background = getAvColor(activePeer.username);
  }

  if (oldPhoto !== activePeer.photoURL || oldName !== activePeer.display) {
    const bg = getAvColor(activePeer.username || 'Peer');
    $('messagesContainer').querySelectorAll('.chat-message-row:not(.is-mine)').forEach(row => {
      const av = row.querySelector('.msg-avatar');
      if (av) { av.innerHTML = avatarInner(activePeer, activePeer.display); av.style.background = bg; }
      const nm = row.querySelector('.msg-sender-name');
      if (nm) nm.textContent = activePeer.display;
    });
  }
}

const msgCache = new Map();
let renderedRows = new Map();
let renderedChatId = null;
let chatLoaded = false;
let chatSettleAt = 0;

function scaffoldMessages(chatId) {
  const box = $('messagesContainer');
  if (renderedChatId === chatId && $('typingIndicator') && box.contains($('typingIndicator'))) return false;
  renderedChatId = chatId;
  renderedRows = new Map();
  chatLoaded = false;
  box.innerHTML = chatSkelHtml() + `
    <div class="typing-bar" id="typingIndicator">
      <div class="typing-dots"><span></span><span></span><span></span></div>
      <span id="typingLabel">${esc(activePeer?.display || 'Someone')} is typing...</span>
    </div>`;
  clearTimeout(window.__skelT);
  window.__skelT = setTimeout(() => { const k = document.getElementById('chatSkel'); if (k) k.remove(); }, 1000);
  return true;
}
function chatSkelHtml() {
  const w = [[26, 70], [20, 52, 38], [32, 80], [22, 46], [28, 66, 44]];
  return '<div class="chat-skel" id="chatSkel" aria-hidden="true">' + w.map(r =>
    '<div class="sk-row"><span class="sk-av"></span><span class="sk-col"><i class="sk-l" style="width:' + r[0] + '%"></i>' +
    r.slice(1).map(x => '<i class="sk-l" style="width:' + x + '%"></i>').join('') + '</span></div>').join('') + '</div>';
}

function messageDayKey(ts) {
  const d = toDate(ts);
  if (!d) return 'unknown';
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}
function formatMessageDate(ts) {
  const d = toDate(ts);
  if (!d) return '';
  const now = new Date();
  const todayKey = messageDayKey(now);
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const yesterdayKey = messageDayKey(yesterday);
  const key = messageDayKey(d);
  if (key === todayKey) return 'Today';
  if (key === yesterdayKey) return 'Yesterday';
  return `${d.getDate()}/${d.getMonth() + 1}/${String(d.getFullYear()).slice(-2)}`;
}
function makeDateDivider(ts) {
  const el = document.createElement('div');
  el.className = 'date-divider message-date-divider';
  el.dataset.day = messageDayKey(ts);
  el.innerHTML = `<span class="date-pill">${esc(formatMessageDate(ts))}</span>`;
  return el;
}

function dcReplyHtml(msg) {
  if (!msg || !msg.replyTo || msg.deleted) return '';
  const by = msg.replyTo.by;
  const mine = !!(currentUser && by === currentUser.uid);
  const p = mine ? currentProfile : ((by && profileCache.get(by)) || (activePeer?.uid === by ? activePeer : { uid: by, username: senderLabel(by) }));
  const nm = mine ? ((currentProfile && (currentProfile.display || currentProfile.username)) || 'You') : ((p && (p.display || p.username)) || (activePeer && activePeer.display) || senderLabel(by));
  const y = !mine && !!(activePeer && activePeer.isYuki && window.YUKI_PFP);
  const av = y ? `<img class="yuki-pfp-img" src="${window.YUKI_PFP}" alt="">` : avatarInner(p, nm);
  const bg = y ? '#f6efe6' : getAvColor((p && p.username) || nm);
  return `<span class="dc-conn" aria-hidden="true"></span><div class="msg-quote dc-reply" data-reply-id="${esc(msg.replyTo.id)}"><span class="dc-qav" style="background:${bg}">${av}</span><span class="dc-qcontent"><b class="dc-qn">${esc(nm)}</b> <span class="dc-qt">${esc(replyFullText(msg.replyTo))}</span></span></div>`;
}

function igReplyHtml(msg) {
  if (!msg || !msg.replyTo || msg.deleted) return '';
  const mineMsg = !!(currentUser && msg.by === currentUser.uid);
  const quotedMine = !!(currentUser && msg.replyTo.by === currentUser.uid);
  const peerName = (activePeer && activePeer.display) || senderLabel(msg.replyTo.by);
  let lbl;
  if (mineMsg) lbl = quotedMine ? 'You replied to yourself' : 'You replied to ' + peerName;
  else lbl = quotedMine ? 'Replied to you' : 'Replied to themselves';
  return `<div class="ig-reply"><div class="ig-lbl">${ICONS.reply}<span>${esc(lbl)}</span></div><div class="ig-qrow"><span class="ig-bar"></span><div class="ig-q ${quotedMine ? 'q-mine' : 'q-peer'}" data-reply-id="${esc(msg.replyTo.id)}">${esc(replyFullText(msg.replyTo))}</div></div></div>`;
}

const NAME_COLORS = [['#ef4444','#dc2626'], ['#3b82f6','#2563eb'], ['#ca8a04','#eab308'], ['#22c55e','#16a34a'], ['#a855f7','#9333ea'], ['#f97316','#ea580c'], ['#ec4899','#db2777'], ['#06b6d4','#0891b2']];
function nameColor(uid) {
  const idx = k => [...String(k || '')].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % NAME_COLORS.length;
  const me = currentUser?.uid;
  let i = idx(uid);
  if (uid !== me && i === idx(me)) i = (i + 1) % NAME_COLORS.length;
  return NAME_COLORS[i];
}

function buildMessageRow(id, msg, animate) {
  const isMine = msg.by === currentUser?.uid;
  const _gp = (!isMine && activePeer?.isGroup) ? (profileCache.get(msg.by) || { uid: msg.by }) : null;
  const senderName = isMine ? (currentProfile?.display || 'You') : (_gp ? (_gp.display || _gp.username || 'Member') : (activePeer?.display || 'Operator'));
  const timeStr = formatClock(msg.at);

  const hdrPeer = isMine ? currentProfile : (_gp || activePeer || { uid: msg.by });
  const hdrYuki = !isMine && !!(activePeer && activePeer.isYuki && window.YUKI_PFP);
  const hdrAv = hdrYuki ? `<img class="yuki-pfp-img" src="${window.YUKI_PFP}" alt="Nyktara">` : avatarInner(hdrPeer, senderName);
  const hdrBg = hdrYuki ? '#f6efe6' : getAvColor((hdrPeer && hdrPeer.username) || senderName);

  const row = document.createElement('div');
  row.className = 'chat-message-row dc-row' + (isMine ? ' is-mine' : '') + (animate ? '' : ' no-anim');
  row.dataset.id = id;
  row.dataset.by = msg.by || '';
  const nc = nameColor(msg.by);
  row.style.setProperty('--nc-l', nc[0]);
  row.style.setProperty('--nc-d', nc[1]);
  if (activePeer?.isGroup) row.dataset.grp = '1';
  row.innerHTML = `
    <div class="msg-bubble-wrap">
      ${dcReplyHtml(msg)}
      ${igReplyHtml(msg)}
      <div class="msg-avatar dc-av" style="background:${hdrBg}">${hdrAv}</div>
      <div class="dc-name"><span class="msg-sender-name dc-name-t">${esc(senderName)}</span><span class="dc-time">${esc(timeStr)}</span></div>
      ${msgBubbleHtml(msg, timeStr)}
    </div>`;
  row.addEventListener('animationend', () => row.classList.add('no-anim'), { once: true });
  return row;
}

function renderMessages(chatId, items) {
  if (activeChatId !== chatId) return;
  { const _hid = hiddenSet(chatId); if (_hid.size) items = items.filter(i => !_hid.has(i.id)); }
  items = items.filter(i => !(i.msg && i.msg.deleted));
  const box = $('messagesContainer');
  scaffoldMessages(chatId);
  const typing = $('typingIndicator');
  const initial = !chatLoaded;
  chatLoaded = true;
  { const _sk = document.getElementById('chatSkel'); if (_sk) _sk.remove(); }

  let hint = $('emptyMsgHint');
  if (!items.length) {
    renderedRows.forEach(r => r.remove());
    renderedRows.clear();
    box.querySelectorAll('.message-date-divider').forEach(d => d.remove());
    if (!hint && !activePeer?.isDemo) {
      hint = document.createElement('p');
      hint.id = 'emptyMsgHint';
      hint.style.cssText = 'text-align:center;color:var(--text-muted);padding:30px 10px;font-size:13.5px';
      hint.textContent = activePeer?.isChannel ? 'No updates yet.' : activePeer?.isYuki ? 'Say hello to BoBo.' : 'No messages yet. Send the first message below.';
      typing.before(hint);
    }
    return;
  }
  if (hint) hint.remove();

  const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 140;
  const ids = new Set(items.map(i => i.id));
  renderedRows.forEach((el, id) => { if (!ids.has(id)) { el.remove(); renderedRows.delete(id); } });
  const oldDividers = new Map();
  box.querySelectorAll('.message-date-divider').forEach(d => oldDividers.set(d.dataset.day, d));

  const frag = initial ? document.createDocumentFragment() : null;
  let anchor = null;
  let addedNew = false;
  let addedPeerCount = 0;
  let addedMine = false;
  let lastDay = null;

  items.forEach(({ id, msg }) => {
    const day = messageDayKey(msg.at);
    if (day !== lastDay) {
      let divider = oldDividers.get(day);
      if (divider) {
        oldDividers.delete(day);
        const pill = divider.querySelector('.date-pill');
        const label = formatMessageDate(msg.at);
        if (pill && pill.textContent !== label) pill.textContent = label;
        if (initial) frag.appendChild(divider);
        else {
          const expected = anchor ? anchor.nextElementSibling : box.firstElementChild;
          if (expected !== divider) { anchor ? anchor.after(divider) : box.insertBefore(divider, box.firstElementChild); }
        }
      } else {
        divider = makeDateDivider(msg.at);
        if (initial) frag.appendChild(divider); else (anchor ? anchor.after(divider) : box.insertBefore(divider, box.firstElementChild));
      }
      anchor = divider;
      lastDay = day;
    }

    const timeStr = formatClock(msg.at);
    const sig = (msg.text || '') + '|' + (msg.edited ? 1 : 0) + (msg.deleted ? 1 : 0) + (msg.forwarded ? 1 : 0) + (msg.replyTo ? msg.replyTo.id : '');
    let row = renderedRows.get(id);
    if (!row) {
      row = buildMessageRow(id, msg, !initial);
      row.__sig = sig; row.__time = timeStr;
      renderedRows.set(id, row);
      addedNew = true;
      if (row.classList.contains('is-mine')) addedMine = true;
      else addedPeerCount++;
      if (initial) frag.appendChild(row); else anchor.after(row);
    } else {
      if (row.__sig === sig && row.__time !== timeStr) {
        row.__time = timeStr;
        const dt = row.querySelector('.dc-time'); if (dt) dt.textContent = timeStr;
        const mt = row.querySelector('.msg-time');
        if (mt) { if (mt.querySelector('.msg-ed')) mt.lastChild.textContent = timeStr; else mt.textContent = timeStr; }
      }
      if (row.__sig !== sig) {
        const nr = buildMessageRow(id, msg, false);
        nr.__sig = sig; nr.__time = timeStr;
        row.replaceWith(nr);
        renderedRows.set(id, nr);
        row = nr;
      }
      if (!initial && anchor.nextElementSibling !== row) anchor.after(row);
    }
    anchor = row;
  });
  if (initial) typing.before(frag);
  oldDividers.forEach(d => d.remove());

  const forceSend = addedMine || (Date.now() < (window.__nyForceScrollAt || 0) && addedPeerCount === 0);
  if (initial) {
    window.__nyChatJump?.scrollToBottom(false);
    requestAnimationFrame(() => window.__nyChatJump?.scrollToBottom(false));
    window.__nyChatJump?.setUnreadCount(0);
  } else if (addedNew) {
    if (addedMine || nearBottom || forceSend) {
      window.__nyChatJump?.setUnreadCount(0);
      requestAnimationFrame(() => window.__nyChatJump?.scrollToBottom(true));
    } else if (addedPeerCount > 0) {
      window.__nyChatJump?.addUnread(addedPeerCount);
    }
  }
  updateSeenIndicator();
}

let _seenMarkKey = '';
function markChatSeen() {
  return;
  try {
    if (!currentUser || !activePeer || activePeer.isYuki || activePeer.isDemo || activePeer.isChannel || !activeChatId) return;
    if (document.hidden || !appShell.classList.contains('in-chat')) return;
    const items = msgCache.get(activeChatId) || [];
    if (!items.length) return;
    let lastPeer = null;
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      if (it.msg.by !== currentUser.uid && !String(it.id).startsWith('local_')) { lastPeer = it; break; }
    }
    const key = activeChatId + '|' + (lastPeer ? lastPeer.id : '');
    if (_seenMarkKey === key) return;
    _seenMarkKey = key;
    const cId = activeChatId, me = currentUser.uid;
    updateDoc(doc(db, 'chats', cId), { ['seenAt.' + me]: serverTimestamp() }).catch(() => {
      setDoc(doc(db, 'chats', cId), { seenAt: { [me]: serverTimestamp() } }, { merge: true }).catch(() => {});
    });
    items.filter(it => it.msg.by !== me && it.msg.seen === false && !String(it.id).startsWith('local_')).slice(-50).forEach(it => {
      updateDoc(doc(db, 'chats', cId, 'messages', it.id), { seen: true }).catch(() => {});
    });
  } catch (e) { console.warn('markChatSeen', e); }
}
function updateSeenIndicator() {
  try { document.querySelectorAll('.seen-tag').forEach(t => t.remove()); } catch (e) {}
  return;
  try {
    const box = $('messagesContainer');
    if (!box) return;
    let target = null, show = false;
    if (currentUser && activePeer && !activePeer.isYuki && !activePeer.isDemo && !activePeer.isChannel && activeChatId) {
      let items = msgCache.get(activeChatId) || [];
      const hid = hiddenSet(activeChatId);
      if (hid.size) items = items.filter(i => !hid.has(i.id));
      items = items.filter(i => !i.msg.deleted);
      const last = items[items.length - 1];
      if (last && last.msg.by === currentUser.uid && !String(last.id).startsWith('local_')) {
        const conv = conversationList.find(c => c.chatId === activeChatId || c.otherUid === activePeer.uid);
        const pSeen = conv && conv.data && conv.data.seenAt ? toDate(conv.data.seenAt[activePeer.uid]) : null;
        const mAt = toDate(last.msg.at);
        const bySeenAt = !!(pSeen && mAt && pSeen.getTime() >= mAt.getTime());
        show = last.msg.seen === true || bySeenAt;
        target = renderedRows.get(last.id) || null;
      }
    }
    const wrap = show && target ? target.querySelector('.msg-bubble-wrap') : null;
    box.querySelectorAll('.seen-tag').forEach(t => { if (!wrap || t.parentNode !== wrap) t.remove(); });
    if (wrap && !wrap.querySelector('.seen-tag')) {
      const t = document.createElement('div');
      t.className = 'seen-tag';
      t.textContent = 'Seen';
      wrap.appendChild(t);
    }
  } catch (e) { console.warn('updateSeenIndicator', e); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) { _seenMarkKey = ''; markChatSeen(); } });

function subscribeToMessages(chatId) {
  if (!chatId) return;
  const box = $('messagesContainer');

  const fresh = scaffoldMessages(chatId);
  const cached = msgCache.get(chatId);
  if (cached) renderMessages(chatId, cached);
  else if (!fresh) box.scrollTop = box.scrollHeight;

  unsubscribeMessages = onSnapshot(query(
    collection(db, 'chats', chatId, 'messages'),
    orderBy('at', 'asc'),
    limit(200)
  ), snap => {
    if (activeChatId !== chatId) return;
    window.__msgSubOk = chatId; window.__msgSubRetry = 0;
    msgCache.set(chatId, yukiMergeLocal(chatId, yukiAfterCleared(chatId, snap.docs.map(d => ({ id: d.id, msg: d.data({ serverTimestamps: 'estimate' }) })))));

    const lastMsgDoc = snap.docs[snap.docs.length - 1];
    if (lastMsgDoc && activePeer && !activePeer.isYuki) {
      const lastData = lastMsgDoc.data({ serverTimestamps: 'estimate' });
      const localEntry = conversationList.find(c => c.otherUid === activePeer.uid);
      if (localEntry && lastData) {
        localEntry.data = { ...localEntry.data, lastMsg: plainText(lastData.deleted ? 'This message was deleted' : (lastData.text || '')).slice(0, 80), lastMsgAt: lastData.at || new Date(), touchAt: lastData.at || new Date(), lastMsgBy: lastData.by || localEntry.data.lastMsgBy };
        renderDirectsList();
      }
    }

    const run = () => { if (activeChatId === chatId) renderMessages(chatId, msgCache.get(chatId) || []); };
    const wait = chatSettleAt - Date.now();
    if (wait > 0 && !chatLoaded) setTimeout(run, wait); else run();
    markChatSeen();

    const last = snap.docs[snap.docs.length - 1];
    if (last && currentUser && !activePeer?.isYuki && !activePeer?.isDemo && last.data().by !== currentUser.uid) {
      const it = conversationList.find(c => c.chatId === chatId);
      if (it && it.data.unread && it.data.unread[currentUser.uid] > 0) {
        it.data = { ...it.data, unread: { ...it.data.unread, [currentUser.uid]: 0 } };
        renderDirectsList();
        updateDoc(doc(db, 'chats', chatId), { [`unread.${currentUser.uid}`]: 0 }).catch(()=>{});
      }
    }
  }, err => {
    console.error('Messages sync error:', err);
    window.__msgSubOk = null;
    if (activePeer && activePeer.isYuki && activeChatId === chatId && (window.__msgSubRetry || 0) < 4) {
      window.__msgSubRetry = (window.__msgSubRetry || 0) + 1;
      setTimeout(() => {
        if (activeChatId === chatId && window.__msgSubOk !== chatId) {
          unsubscribeMessages && unsubscribeMessages();
          unsubscribeMessages = null;
          subscribeToMessages(chatId);
        }
      }, 1500 * window.__msgSubRetry);
    }
  });
}

function yukiLocalKey(chatId) { return 'yukiLocalMsgs:' + chatId; }
function yukiLocalLoad(chatId) { try { return JSON.parse(localStorage.getItem(yukiLocalKey(chatId)) || '[]'); } catch (e) { return []; } }
function yukiLocalAdd(chatId, text) {
  const arr = yukiLocalLoad(chatId).slice(-50);
  arr.push({ id: 'local_' + Date.now(), text, by: YUKI_BOT_UID, at: Date.now(), seen: true });
  try { localStorage.setItem(yukiLocalKey(chatId), JSON.stringify(arr)); } catch (e) {}
}
function yukiMergeLocal(chatId, items) {
  if (!activePeer || !activePeer.isYuki) return items;
  const local = yukiLocalLoad(chatId);
  if (!local.length) return items;
  const have = new Set(items.filter(i => i.msg && i.msg.by === YUKI_BOT_UID).map(i => i.msg.text));
  const extra = local.filter(l => !have.has(l.text)).map(l => ({ id: l.id, msg: { ...l, seen: true } }));
  if (!extra.length) return items;
  const ms = i => { const d = toDate(i.msg.at); return d ? d.getTime() : Date.now(); };
  return items.concat(extra).sort((a, b) => ms(a) - ms(b));
}

const EDIT_WINDOW_MS = 24 * 60 * 60 * 1000;
const ICONS = {
  reply: '<svg viewBox="0 0 24 24"><path d="M9.5 6.5 4 12l5.5 5.5"/><path d="M4 12h9.5a6.5 6.5 0 0 1 6.5 6.5V19"/></svg>',
  forward: '<svg viewBox="0 0 24 24"><path d="m14.5 6.5 5.5 5.5-5.5 5.5"/><path d="M20 12h-9.5A6.5 6.5 0 0 0 4 18.5V19"/></svg>',
  edit: '<svg viewBox="0 0 24 24"><path d="M4 20h3.6L19 8.6a2.1 2.1 0 0 0 0-3L18.4 5a2.1 2.1 0 0 0-3 0L4 16.4z"/><path d="m13.5 6.9 3.6 3.6"/></svg>',
  del: '<svg viewBox="0 0 24 24"><path d="M4.5 7h15"/><path d="M9.5 7V4.8c0-.4.3-.8.8-.8h3.4c.5 0 .8.4.8.8V7"/><path d="M6.5 7l.8 11.6c.1 1 .9 1.9 1.9 1.9h5.6c1 0 1.8-.9 1.9-1.9L17.5 7"/><path d="M10 11v6M14 11v6"/></svg>'
};
ICONS.delall = ICONS.del;
ICONS.copy = '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2.4"/><path d="M5.5 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v.5"/></svg>';
const ICON_FWD = '<svg viewBox="0 0 24 24"><path d="M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z"/></svg>';

let replyTarget = null;
let editTarget = null;
let menuMsgId = null;
let menuOpenedAt = 0;
let fwdMsg = null;
const fwdSel = new Set();

const MSG_COLORS = ['red', 'orange', 'green', 'blue', 'purple'];
const plainText = t => String(t || '').replace(/\[\/?(?:red|orange|green|blue|purple)\]|\*\*|__(?=\S)|(?<=\S)__/g, '').replace(/^#{1,3} /gm, '');
function fmtMsg(text) {
  const links = [];
  const src = String(text || '').replace(/[\u0001\u0002]/g, '').replace(/(?:https?:\/\/|www\.)[^\s<>\[\]]+/gi, m => {
    const tail = (/(?:\*\*|__|[.,!?;:)'"])+$/.exec(m) || [''])[0], url = m.slice(0, m.length - tail.length);
    links.push(url); return '\u0001' + (links.length - 1) + '\u0002' + tail;
  });
  const inline = line => {
    let h = esc(line).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/__(.+?)__/g, '<i>$1</i>');
    MSG_COLORS.forEach(c => { h = h.replace(new RegExp('\\[' + c + '\\](.+?)\\[/' + c + '\\]', 'g'), '<span class="fc-' + c + '">$1</span>'); });
    return h;
  };
  let out = '';
  const lines = src.split('\n');
  lines.forEach((line, i) => {
    const hd = /^#{1,3} (.*)$/.exec(line);
    if (hd) out += '<span class="msg-h">' + inline(hd[1]) + '</span>';
    else out += inline(line) + (i < lines.length - 1 ? '\n' : '');
  });
  return out.replace(/\u0001(\d+)\u0002/g, (m, n) => {
    const u = links[+n], href = /^www\./i.test(u) ? 'https://' + u : u;
    return '<a class="msg-link" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + esc(u) + '</a>';
  });
}
const snippet = t => plainText(t).replace(/\s+/g, ' ').trim().slice(0, 120);
const fullText = t => String(t || '').trim().slice(0, 2000);
function replyFullText(r) {
  try {
    const it = (msgCache.get(activeChatId) || []).find(i => i.id === r.id);
    if (it && !it.msg.deleted && it.msg.text) return replyCap(it.msg.text);
  } catch (e) {}
  return replyCap(r.text);
}
function replyCap(t) {
  t = plainText(t);
  return t.length > 500 ? t.slice(0, 500).trimEnd() + '…' : t;
}
const canEdit = msg => {
  if (!msg || msg.deleted || !currentUser || msg.by !== currentUser.uid) return false;
  const d = toDate(msg.at);
  return !!d && (Date.now() - d.getTime()) < EDIT_WINDOW_MS;
};
function senderLabel(by) {
  if (currentUser && by === currentUser.uid) return 'You';
  if (by === YUKI_BOT_UID) return 'BoBo';
  return (activePeer && activePeer.display) || 'Operator';
}
function msgBubbleHtml(msg, timeStr) {
  if (msg.deleted) {
    return `<div class="msg-bubble is-deleted"><span class="msg-text">This message was deleted</span><span class="msg-time">${esc(timeStr)}</span></div>`;
  }
  let h = '<div class="msg-bubble">';
  if (msg.forwarded) h += `<div class="msg-fwd">${ICON_FWD}<span>Forwarded</span></div>`;
  if (msg.replyTo) h += `<div class="msg-quote" data-reply-id="${esc(msg.replyTo.id)}"><span class="msg-quote-content"><b>${esc(senderLabel(msg.replyTo.by))}</b> <span>${esc(replyFullText(msg.replyTo))}</span></span></div>`;
  if (msg.img && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(msg.img)) h += `<img class="msg-photo" src="${msg.img}" alt="Photo">`;
  h += `<span class="msg-text">${fmtMsg(msg.text)}</span><span class="msg-time">${msg.edited ? '<span class="msg-ed">edited \u00b7 </span>' : ''}${esc(timeStr)}</span></div>`;
  return h;
}

const hiddenKey = c => 'yukiHidden:' + c;
function hiddenSet(c) {
  const out = new Set();
  try { JSON.parse(localStorage.getItem(hiddenKey(c)) || '[]').forEach(x => out.add(x)); } catch (e) {}
  try { (((currentProfile && currentProfile.hiddenMsgs) || {})[c] || []).forEach(x => out.add(x)); } catch (e) {}
  return out;
}
function saveHidden(c, set) {
  const arr = [...set].slice(-500);
  try { localStorage.setItem(hiddenKey(c), JSON.stringify(arr)); } catch (e) {}
  try {
    if (currentUser && currentProfile) {
      currentProfile.hiddenMsgs = { ...(currentProfile.hiddenMsgs || {}), [c]: arr };
      __yProfSave(currentUser.uid, { hiddenMsgs: { [c]: arr } });
    }
  } catch (e) {}
}

function seedYukiMessages(chatId) {
  if (!currentUser) return;
  const flag = 'yukiSeeded:' + chatId;
  try { if (localStorage.getItem(flag)) return; } catch (e) { return; }
  const now = Date.now();
  const arr = yukiLocalLoad(chatId);
  arr.push({ id: 'local_seed_1', text: 'hello', by: YUKI_BOT_UID, at: now - 120000, seen: true });
  arr.push({ id: 'local_seed_2', text: 'how are you', by: currentUser.uid, at: now - 60000, seen: true });
  try { localStorage.setItem(yukiLocalKey(chatId), JSON.stringify(arr)); localStorage.setItem(flag, '1'); } catch (e) {}
}
function yukiLocalPatch(chatId, id, patch) {
  const arr = yukiLocalLoad(chatId);
  const i = arr.findIndex(x => x.id === id);
  if (i < 0) return false;
  arr[i] = { ...arr[i], ...patch };
  try { localStorage.setItem(yukiLocalKey(chatId), JSON.stringify(arr)); } catch (e) {}
  return true;
}
function refreshYukiLocal(chatId) {
  const base = (msgCache.get(chatId) || []).filter(i => !String(i.id).startsWith('local_'));
  msgCache.set(chatId, yukiMergeLocal(chatId, base));
  if (activeChatId === chatId) renderMessages(chatId, msgCache.get(chatId));
}

function showComposerBar(label, text) {
  $('replyBarLabel').textContent = label;
  $('replyBarText').textContent = text;
  $('replyBar').classList.add('show');
}
function clearComposerMode() {
  replyTarget = null;
  editTarget = null;
  $('replyBar')?.classList.remove('show');
}
function cancelComposerMode() {
  if (editTarget) {
    const i = $('chatInputText');
    if (i) { i.value = ''; i.style.height = '36px'; }
    $('btnSendMessage')?.classList.remove('can-send');
  }
  clearComposerMode();
}
$('replyBarClose')?.addEventListener('click', cancelComposerMode);

function startReply(id, msg) {
  if (activePeer?.isChannel && !isUpdatesAdmin()) return;
  cancelComposerMode();
  replyTarget = { id, by: msg.by, text: fullText(msg.text) };
  showComposerBar('Replying to ' + senderLabel(msg.by), replyTarget.text);
  $('chatInputText')?.focus();
}
function startEdit(id, msg) {
  cancelComposerMode();
  editTarget = { id };
  showComposerBar('Edit message', snippet(msg.text));
  const i = $('chatInputText');
  i.value = msg.text || '';
  i.style.height = '36px';
  i.style.height = Math.min(i.scrollHeight, 120) + 'px';
  $('btnSendMessage')?.classList.add('can-send');
  i.focus();
  try { i.setSelectionRange(i.value.length, i.value.length); } catch (e) {}
}

function syncLastMsg(cId, id, text) {
  const list = msgCache.get(cId) || [];
  const last = list[list.length - 1];
  if (!last || last.id !== id || String(id).startsWith('local_')) return;
  const t = plainText(text).slice(0, 80);
  setDoc(doc(db, 'chats', cId), { lastMsg: t }, { merge: true }).catch(() => {});
  const le = conversationList.find(c => c.chatId === cId);
  if (le) { le.data = { ...le.data, lastMsg: t }; renderDirectsList(); }
}

async function submitEdit(text) {
  const t = editTarget;
  const cId = activeChatId;
  if (!t || !cId) return;
  const cur = (msgCache.get(cId) || []).find(i => i.id === t.id);
  if (!cur || cur.msg.deleted) { cancelComposerMode(); showToast('Message is no longer available'); return; }
  if (!canEdit(cur.msg)) { cancelComposerMode(); showToast('Edit time (24 hours) is over'); return; }
  if (text === cur.msg.text) { cancelComposerMode(); return; }
  cancelComposerMode();
  try {
    if (String(t.id).startsWith('local_')) {
      yukiLocalPatch(cId, t.id, { text, edited: true });
      refreshYukiLocal(cId);
    } else {
      await updateDoc(doc(db, 'chats', cId, 'messages', t.id), { text, edited: true, editedAt: serverTimestamp() });
      syncLastMsg(cId, t.id, text);
    }
    showToast('Message edited');
  } catch (e) {
    console.error('Edit error:', e);
    showToast('Could not edit message');
  }
}

function deleteForMe(id) {
  const cId = activeChatId;
  if (!cId) return;
  const set = hiddenSet(cId);
  set.add(id);
  saveHidden(cId, set);
  renderMessages(cId, msgCache.get(cId) || []);
  try { renderDirectsList(); } catch (e) {}
  showToast('Deleted for you');
}
async function deleteForEveryone(id) {
  const cId = activeChatId;
  if (!cId) return;
  const patch = { deleted: true, text: '', replyTo: null, forwarded: false, edited: false };
  try {
    if (String(id).startsWith('local_')) {
      yukiLocalPatch(cId, id, patch);
      refreshYukiLocal(cId);
    } else {
      await updateDoc(doc(db, 'chats', cId, 'messages', id), patch);
      syncLastMsg(cId, id, 'This message was deleted');
    }
    showToast('Message deleted');
  } catch (e) {
    console.error('Delete error:', e);
    showToast('Could not delete message');
  }
}

function updateFwdBtn() {
  const b = $('btnFwdSend');
  if (!b) return;
  b.disabled = !fwdSel.size;
  b.textContent = fwdSel.size ? 'Send (' + fwdSel.size + ')' : 'Send';
}
function openForward(msg) {
  fwdMsg = { text: msg.text };
  fwdSel.clear();
  const blocked = (currentProfile && currentProfile.blockedUids) || [];
  const list = conversationList.filter(c => !blocked.includes(c.otherUid));
  $('fwdList').innerHTML = list.length ? list.map(c => {
    const p = c.profile && c.profile.uid ? c.profile : { ...(c.profile || {}), uid: c.otherUid };
    const name = p.display || p.username || 'Operator';
    return `<button class="fwd-item" data-fwd="${esc(c.otherUid)}"><div class="chat-card-avatar" style="background:${getAvColor(p.username || name)}">${avatarInner(p, name)}</div><span class="fwd-name">${esc(name)}</span><span class="fwd-check"></span></button>`;
  }).join('') : '<p style="text-align:center;color:var(--text-muted);padding:24px 10px;font-size:13.5px">No contacts yet. Start a chat first.</p>';
  updateFwdBtn();
  const m = $('forwardModal');
  m.classList.remove('active');
  void m.offsetWidth;
  requestAnimationFrame(() => m.classList.add('active'));
  $('masterScrim')?.classList.add('active');
}
function closeForward() {
  $('forwardModal')?.classList.remove('active');
  $('masterScrim')?.classList.remove('active');
}
async function sendForward() {
  if (!fwdMsg || !fwdSel.size || !currentUser) return;
  const text = fwdMsg.text;
  const uids = [...fwdSel];
  closeForward();
  let ok = 0;
  for (const uid of uids) {
    const cId = getChatId(currentUser.uid, uid);
    try {
      await addDoc(collection(db, 'chats', cId, 'messages'), {
        text, by: currentUser.uid, at: serverTimestamp(), seen: false, forwarded: true
      });
      await setDoc(doc(db, 'chats', cId), {
        users: [currentUser.uid, uid],
        [`participants.${currentUser.uid}`]: true,
        [`participants.${uid}`]: true,
        lastMsg: plainText(text).slice(0, 80),
        lastMsgAt: serverTimestamp(),
        lastMsgBy: currentUser.uid,
        touchAt: serverTimestamp(),
        unread: { [uid]: increment(1), [currentUser.uid]: 0 }
      }, { merge: true });
      ok++;
    } catch (e) { console.error('Forward error:', e); }
  }
  showToast(ok ? 'Forwarded to ' + ok + ' chat' + (ok > 1 ? 's' : '') : 'Could not forward');
}
$('fwdList')?.addEventListener('click', e => {
  const b = e.target.closest('.fwd-item');
  if (!b) return;
  const uid = b.dataset.fwd;
  if (fwdSel.has(uid)) { fwdSel.delete(uid); b.classList.remove('sel'); }
  else { fwdSel.add(uid); b.classList.add('sel'); }
  updateFwdBtn();
});
$('btnFwdCancel')?.addEventListener('click', closeForward);
$('btnFwdSend')?.addEventListener('click', sendForward);
$('masterScrim')?.addEventListener('click', () => $('forwardModal')?.classList.remove('active'));

const msgMenuEl = $('msgMenu');
const msgMenuScrim = $('msgMenuScrim');
function closeMsgMenu() {
  msgMenuEl?.classList.remove('open');
  msgMenuScrim?.classList.remove('open');
  msgsBox.querySelectorAll('.chat-message-row.menu-active').forEach(r => r.classList.remove('menu-active'));
  msgsBox.classList.remove('menu-open');
  menuMsgId = null;
}
function copyText(t) {
  const fb = () => { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0;top:0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (e) {} a.remove(); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).catch(fb); else fb();
  showToast('Copied');
}
function openMsgMenu(row, pt) {
  if (!row || !activePeer || activePeer.isDemo || !currentUser || !msgMenuEl) return;
  const id = row.dataset.id;
  const item = (msgCache.get(activeChatId) || []).find(i => i.id === id);
  if (!item) return;
  const msg = item.msg;
  const mine = msg.by === currentUser.uid;
  const acts = [];
  if (!msg.deleted) {
    if (!(activePeer.isChannel && !isUpdatesAdmin())) acts.push(['reply', ICONS.reply, 'Reply']);
    acts.push(['forward', ICONS.forward, 'Forward']);
    if (msg.text) acts.push(['copy', ICONS.copy, 'Copy']);
    if (!activePeer.isChannel || isUpdatesAdmin()) if (mine && canEdit(msg) && !(activePeer.isGroup && window.__yGroupOff && window.__yGroupOff('edit'))) acts.push(['edit', ICONS.edit, 'Edit']);
  }
  const grp = activePeer.isGroup && window.__yMemberActs;
  acts.push(['delme', ICONS.del, 'Delete for me', 1]);
  if (!msg.deleted && ((mine && !(grp && window.__yGroupOff('delOwn'))) || (grp && window.__yCanDelete(msg.by)))) acts.push(['delall', ICONS.delall, 'Delete for everyone', 1]);
  if (grp && !msg.deleted && window.__yCanPin()) acts.splice(Math.min(acts.length, 3), 0, ['pinmsg', window.__yPinIcon, ((activePeer.group.pins || []).some(p => p.id === id) ? 'Unpin message' : 'Pin message')]);
  if (grp && !mine && msg.by) window.__yMemberActs(msg.by).forEach(a => acts.push(['g:' + a[0], '', a[1], a[2], msg.by]));

  msgsBox.querySelectorAll('.chat-message-row.menu-active').forEach(r => r.classList.remove('menu-active'));
  const _d = toDate(msg.at);
  const _hdr = _d ? `<div class="msg-menu-time">${esc(formatMessageDate(msg.at).toUpperCase() + ' ' + formatClock(msg.at))}</div>` : '';
  msgMenuEl.innerHTML = _hdr + acts.map(a => `<button class="msg-menu-row${a[3] ? ' danger' : ''}" data-act="${a[0]}" data-uid="${esc(a[4] || '')}">${a[1]}<span>${a[2]}</span></button>`).join('');
  menuMsgId = id;
  row.classList.add('menu-active');

  const shell = appShell.getBoundingClientRect();
  const br = row.querySelector('.msg-bubble').getBoundingClientRect();
  const W = msgMenuEl.offsetWidth || 252, H = msgMenuEl.offsetHeight || (acts.length * 48 + 52);
  let left = mine ? br.right - shell.left - W : br.left - shell.left;
  left = Math.max(10, Math.min(left, shell.width - W - 10));
  let top = br.bottom - shell.top + 8, below = true;
  if (top + H > shell.height - 8) { top = br.top - shell.top - H - 8; below = false; }
  top = Math.max(8, Math.min(top, shell.height - H - 8));
  if (pt) {
    const x = pt.x - shell.left, y = pt.y - shell.top;
    left = mine ? x - W : x;
    if (left < 10) left = x; else if (left + W > shell.width - 10) left = x - W;
    left = Math.max(10, Math.min(left, shell.width - W - 10));
    below = y + 8 + H <= shell.height - 8;
    top = Math.max(8, Math.min(below ? y + 8 : y - H - 8, shell.height - H - 8));
  }
  msgMenuEl.style.transformOrigin = (below ? 'top ' : 'bottom ') + (mine ? 'right' : 'left');
  msgsBox.classList.add('menu-open');
  msgMenuEl.style.left = left + 'px';
  msgMenuEl.style.top = top + 'px';
  msgMenuScrim.classList.add('open');
  void msgMenuEl.offsetWidth;
  msgMenuEl.classList.add('open');
  menuOpenedAt = Date.now();
  try { if (navigator.vibrate) navigator.vibrate(10); } catch (e) {}
}
msgMenuEl?.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const id = menuMsgId;
  const act = b.dataset.act;
  const item = (msgCache.get(activeChatId) || []).find(i => i.id === id);
  closeMsgMenu();
  if (!item) return;
  if (act.startsWith('g:')) window.__yMemberDo(act.slice(2), b.dataset.uid);
  else if (act === 'pinmsg') window.__yPinMsg(id, item.msg);
  else if (act === 'reply') startReply(id, item.msg);
  else if (act === 'forward') openForward(item.msg);
  else if (act === 'copy') copyText(item.msg.text || '');
  else if (act === 'edit') startEdit(id, item.msg);
  else if (act === 'delme') deleteForMe(id);
  else if (act === 'delall') deleteForEveryone(id);
});
(function () {
  const editable = n => { const el = n && (n.nodeType === 1 ? n : n.parentElement); return !!(el && el.closest && el.closest('input,textarea,[contenteditable="true"],[contenteditable=""]')); };
  ['copy', 'cut'].forEach(ev => document.addEventListener(ev, e => { if (!editable(e.target)) e.preventDefault(); }, true));
  document.addEventListener('selectstart', e => { if (!editable(e.target)) e.preventDefault(); }, true);
  document.addEventListener('contextmenu', e => { if (!editable(e.target)) e.preventDefault(); }, true);
  if (!(window.Highlight && window.CSS && CSS.highlights) || !msgsBox) return;
  const hl = new Highlight(); CSS.highlights.set('yk-sel', hl);
  let range = null, textEl = null, bar = null, lastT = 0, lastX = 0, lastY = 0, hideT = 0;
  const caretAt = (x, y) => {
    try {
      if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); if (r) return { n: r.startContainer, o: r.startOffset }; }
      if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); if (p) return { n: p.offsetNode, o: p.offset }; }
    } catch (e) {}
    return null;
  };
  const wordRange = (el, x, y) => {
    const r = document.createRange(), c = caretAt(x, y);
    if (c && c.n && c.n.nodeType === 3 && el.contains(c.n)) {
      const d = c.n.data, W = /[\p{L}\p{N}_'\u2019]/u; let a = Math.min(c.o, d.length), b = a;
      while (a > 0 && W.test(d[a - 1])) a--; while (b < d.length && W.test(d[b])) b++;
      if (b > a) { r.setStart(c.n, a); r.setEnd(c.n, b); return r; }
    }
    r.selectNodeContents(el); return r;
  };
  const getBar = () => {
    if (bar) return bar;
    bar = document.createElement('div'); bar.className = 'yk-selbar';
    bar.addEventListener('pointerdown', e => e.preventDefault());
    bar.addEventListener('mousedown', e => e.preventDefault());
    bar.addEventListener('click', e => {
      const b = e.target.closest('[data-k]'); if (!b || !range) return;
      const k = b.dataset.k, el = textEl;
      if (k === 'copy') { copyText(range.toString()); clear(); }
      else if (k === 'all') { range = document.createRange(); range.selectNodeContents(el); hl.clear(); hl.add(range); place(); }
      else if (k === 'reply') {
        const row = el.closest('.chat-message-row'), id = row && row.dataset.id;
        const item = (msgCache.get(activeChatId) || []).find(i => i.id === id);
        clear(); if (item) startReply(id, item.msg);
      }
    });
    document.body.appendChild(bar); return bar;
  };
  const place = () => {
    if (!range || !bar) return;
    const rc = range.getBoundingClientRect(), bw = bar.offsetWidth, bh = bar.offsetHeight;
    let top = rc.top - bh - 10; if (top < 8) top = rc.bottom + 10;
    const left = Math.max(8, Math.min(innerWidth - bw - 8, rc.left + rc.width / 2 - bw / 2));
    bar.style.left = left + 'px'; bar.style.top = top + 'px';
  };
  const clear = () => {
    hl.clear(); range = null; textEl = null;
    if (bar) { bar.classList.remove('on'); clearTimeout(hideT); }
  };
  const select = (el, x, y) => {
    const b = getBar(), canReply = !(activePeer && activePeer.isChannel && !isUpdatesAdmin());
    range = wordRange(el, x, y); textEl = el;
    b.innerHTML = '<button type="button" data-k="copy">Copy</button><button type="button" data-k="all">Select all</button>' + (canReply ? '<button type="button" data-k="reply">Reply</button>' : '');
    hl.clear(); hl.add(range); place();
    requestAnimationFrame(() => { place(); b.classList.add('on'); });
  };
  msgsBox.addEventListener('pointerup', e => {
    if (e.pointerType === 'mouse' && e.button) return;
    const t = e.target.closest && e.target.closest('.msg-text');
    if (!t || !t.closest('.msg-bubble') || t.closest('.is-deleted')) { lastT = 0; return; }
    const now = Date.now();
    if (now - lastT < 320 && Math.hypot(e.clientX - lastX, e.clientY - lastY) < 28) { lastT = 0; select(t, e.clientX, e.clientY); }
    else { lastT = now; lastX = e.clientX; lastY = e.clientY; }
  }, true);
  document.addEventListener('pointerdown', e => { if (range && !(bar && bar.contains(e.target))) clear(); }, true);
  msgsBox.addEventListener('scroll', () => { if (range) clear(); }, { passive: true });
  window.addEventListener('resize', () => { if (range) clear(); });
  new MutationObserver(() => { if (range && !range.startContainer.isConnected) clear(); }).observe(msgsBox, { childList: true, subtree: true });
})();
msgMenuScrim?.addEventListener('click', () => { if (Date.now() - menuOpenedAt > 350) closeMsgMenu(); });
msgMenuScrim?.addEventListener('contextmenu', e => e.preventDefault());
msgsBox.addEventListener('scroll', () => { if (menuMsgId) closeMsgMenu(); }, { passive: true });

let lpTimer = 0, lpX = 0, lpY = 0, lpFiredAt = 0;
let lpRow = null;
const lpCancel = () => { clearTimeout(lpTimer); lpTimer = 0; if (lpRow) { lpRow.classList.remove('lp-hold'); lpRow = null; } };
msgsBox.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  const bubble = e.target.closest('.msg-bubble');
  if (!bubble) return;
  const row = bubble.closest('.chat-message-row');
  if (!row) return;
  lpX = e.clientX; lpY = e.clientY;
  lpCancel();
  lpRow = row; row.classList.add('lp-hold');
  lpTimer = setTimeout(() => { lpTimer = 0; lpFiredAt = Date.now(); if (lpRow) lpRow.classList.remove('lp-hold'); openMsgMenu(row, { x: lpX, y: lpY }); }, 420);
});
msgsBox.addEventListener('pointermove', e => {
  if (lpTimer && Math.hypot(e.clientX - lpX, e.clientY - lpY) > 10) lpCancel();
}, { passive: true });
['pointerup', 'pointercancel', 'pointerleave'].forEach(t => msgsBox.addEventListener(t, lpCancel));
msgsBox.addEventListener('contextmenu', e => {
  const bubble = e.target.closest('.msg-bubble');
  if (!bubble) return;
  e.preventDefault();
  lpCancel();
  if (Date.now() - lpFiredAt > 600) { lpFiredAt = Date.now(); openMsgMenu(bubble.closest('.chat-message-row'), { x: e.clientX, y: e.clientY }); }
});

msgsBox.addEventListener('click', e => {
  const q = e.target.closest('.msg-quote, .ig-q');
  if (!q || Date.now() - lpFiredAt < 600) return;
  const tgt = [...msgsBox.querySelectorAll('.chat-message-row')].find(r => r.dataset.id === q.dataset.replyId);
  if (!tgt) { showToast('Original message not found'); return; }
  tgt.scrollIntoView({ block: 'center', behavior: 'smooth' });
  tgt.classList.remove('flash');
  void tgt.offsetWidth;
  tgt.classList.add('flash');
  setTimeout(() => tgt.classList.remove('flash'), 2400);
});


(function () {
  const box = $('messagesContainer');
  if (!box) return;
  let row = null, wrap = null, ic = null, sx = 0, sy = 0, dx = 0, mode = 0, pid = null, fired = false, raf = 0, want = 0;
  const TRIG = 58, MAXPULL = 96;
  const rubber = x => MAXPULL * (1 - Math.exp(-x / (MAXPULL * 0.9)));
  const paint = () => {
    raf = 0;
    if (!wrap) return;
    wrap.style.transform = 'translate3d(' + want + 'px,0,0)';
    if (ic) {
      const a = Math.abs(want), k = Math.min(1, a / TRIG);
      ic.style.opacity = String(k);
    }
  };
  const reset = (animate) => {
    cancelAnimationFrame(raf); raf = 0;
    const w = wrap, r = row, i = ic;
    if (w) {
      w.style.transition = animate ? 'transform 0.42s cubic-bezier(0.22, 1.25, 0.36, 1)' : 'none';
      w.style.transform = 'translate3d(0,0,0)';
      setTimeout(() => { w.style.transition = ''; w.style.transform = ''; w.style.willChange = ''; }, animate ? 440 : 0);
    }
    if (i) { i.style.transition = 'opacity .2s ease'; i.style.opacity = '0'; }
    if (r) setTimeout(() => { r.classList.remove('swiping'); if (i) i.remove(); }, animate ? 260 : 0);
    row = wrap = ic = null; mode = 0; dx = 0; pid = null; fired = false; want = 0;
  };
  box.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (!activePeer || activePeer.isDemo || !currentUser) return;
    const r = e.target.closest('.chat-message-row');
    if (!r || r.querySelector('.msg-bubble.is-deleted')) return;
    if (row) reset(false);
    row = r; wrap = r.querySelector('.msg-bubble-wrap');
    sx = e.clientX; sy = e.clientY; dx = 0; mode = 0; pid = e.pointerId; fired = false;
  }, { passive: true });
  box.addEventListener('pointermove', e => {
    if (!row || e.pointerId !== pid) return;
    const mx = e.clientX - sx, my = e.clientY - sy;
    if (mode === 0) {
      if (Math.abs(my) > 10 && Math.abs(my) > Math.abs(mx)) { reset(false); return; }
      const mineR = row.classList.contains('is-mine');
      if (Math.abs(mx) > 12 && ((mineR && mx > 0) || (!mineR && mx < 0))) { reset(false); return; }
      if (Math.abs(mx) > 12 && Math.abs(mx) > Math.abs(my) * 1.4) {
        mode = 1;
        row.classList.add('swiping');
        wrap.style.willChange = 'transform';
        wrap.style.transition = 'none';
        ic = document.createElement('div');
        ic.className = 'swipe-reply-ic';
        ic.style.transform = 'translateY(-50%)';
        ic.innerHTML = ICONS.reply;
        ic.style[row.classList.contains('is-mine') ? 'right' : 'left'] = '14px';
        row.appendChild(ic);
        sx = e.clientX - Math.sign(mx) * 4;
      } else return;
    }
    const mine = row.classList.contains('is-mine');
    const raw = Math.abs(e.clientX - sx);
    dx = (mine ? -1 : 1) * rubber(raw);
    if ((mine && e.clientX - sx > 0) || (!mine && e.clientX - sx < 0)) dx = 0;
    want = dx;
    if (!raf) raf = requestAnimationFrame(paint);
    const ready = Math.abs(dx) >= TRIG;
    if (ic && ic.classList.contains('ready') !== ready) ic.classList.toggle('ready', ready);
    if (!fired && ready) { fired = true; try { if (navigator.vibrate) navigator.vibrate(12); } catch (x) {} }
    else if (fired && !ready) fired = false;
  }, { passive: true });
  const finish = (e) => {
    if (!row || (e && e.pointerId !== pid)) return;
    const id = row.dataset.id, ok = mode === 1 && Math.abs(dx) >= TRIG;
    if (mode === 1) lpFiredAt = Date.now();
    reset(true);
    if (ok) {
      const item = (msgCache.get(activeChatId) || []).find(i => i.id === id);
      if (item && !item.msg.deleted) startReply(id, item.msg);
    }
  };
  box.addEventListener('pointerup', finish);
  box.addEventListener('pointercancel', () => reset(true));
})();

async function handleSendMessage() {
  const input = $('chatInputText');
  const text = input.value.replace(/^(?:[ \t]*\n)+|\s+$/g, '');
  if (!text) return;
  if (plainText(text).length > 1000) { showToast('Max 1000 characters allowed'); return; }
  if (activePeer?.local) { window.__nyForceScrollAt = Date.now() + 2600; window.__yTest.send(text); input.value = ''; window.__nyChatJump?.scrollToBottom(true); return; }
  if (editTarget) { await submitEdit(text); return; }
  const replyRef = replyTarget ? { id: replyTarget.id, by: replyTarget.by, text: replyTarget.text } : null;
  clearComposerMode();

  if (activePeer?.isDemo) {
    const container = $('messagesContainer');
    const newRow = document.createElement('div');
    newRow.className = 'chat-message-row is-mine';
    newRow.innerHTML = `
      <div class="msg-bubble-wrap">
        <div class="msg-bubble">${esc(text)}<span class="msg-time">Just now</span></div>
      </div>`;
    container.appendChild(newRow);
    input.value = '';
    input.style.height = '36px';
    $('btnSendMessage')?.classList.remove('can-send');
    window.__nyForceScrollAt = Date.now() + 2600;
    window.__nyChatJump?.setUnreadCount(0);
    window.__nyChatJump?.scrollToBottom(true);

    setTimeout(() => {
      const near = (container.scrollHeight - container.scrollTop - container.clientHeight) < 140;
      const replyRow = document.createElement('div');
      replyRow.className = 'chat-message-row';
      replyRow.innerHTML = `
        <div class="msg-bubble-wrap">
          <div class="msg-bubble">Thanks for reaching out! I've noted this in our project review file.<span class="msg-time">Just now</span></div>
        </div>`;
      container.appendChild(replyRow);
      if (near) window.__nyChatJump?.scrollToBottom(true);
      else window.__nyChatJump?.addUnread(1);
    }, 900);
    return;
  }

  if (!currentUser || !activeChatId || !activePeer) {
    showToast('Please sign in to send messages');
    return;
  }

  if (activePeer.isChannel) {
    if (!isUpdatesAdmin()) { showToast('Only admin can post here'); return; }
    input.value = '';
    input.style.height = '36px';
    $('btnSendMessage')?.classList.remove('can-send');
    window.__nyForceScrollAt = Date.now() + 2600;
    window.__nyChatJump?.setUnreadCount(0);
    window.__nyChatJump?.scrollToBottom(true);
    try {
      await addDoc(collection(db, 'chats', UPDATES_CHAT_ID, 'messages'), {
        text, by: currentUser.uid, at: serverTimestamp(), seen: false,
        ...(replyRef ? { replyTo: replyRef } : {})
      });
      await setDoc(doc(db, 'chats', UPDATES_CHAT_ID), {
        lastMsg: plainText(text).slice(0, 80), lastMsgAt: serverTimestamp(), lastMsgBy: currentUser.uid, touchAt: serverTimestamp()
      }, { merge: true });
    } catch (e) {
      console.warn('Updates post failed:', e);
      showToast('Post failed. Please check the Firestore rules.');
    }
    return;
  }

  if (activePeer.isGroup) {
    const g = activePeer.group || {}, cId = activeChatId, me_ = currentUser.uid;
    { const why = window.__yGroupSendBlock && window.__yGroupSendBlock(text); if (why) { showToast(why); return; } }
    input.value = '';
    input.style.height = '36px';
    $('btnSendMessage')?.classList.remove('can-send');
    input.focus();
    window.__nyForceScrollAt = Date.now() + 2600;
    window.__nyChatJump?.setUnreadCount(0);
    window.__nyChatJump?.scrollToBottom(true);
    const unread = { [me_]: 0 };
    (g.users || []).forEach(u => { if (u !== me_) unread[u] = increment(1); });
    try {
      await addDoc(collection(db, 'chats', cId, 'messages'), {
        text, by: me_, at: serverTimestamp(), seen: false,
        ...(replyRef ? { replyTo: replyRef } : {})
      });
      await setDoc(doc(db, 'chats', cId), {
        lastMsg: plainText(text).slice(0, 80), lastMsgAt: serverTimestamp(), lastMsgBy: me_, touchAt: serverTimestamp(), unread
      }, { merge: true });
      window.__yGroupSent && window.__yGroupSent();
    } catch (e) { console.error('Group send:', e); showToast('Message could not be sent'); }
    return;
  }

  if (activePeer.uid !== YUKI_BOT_UID && (currentProfile?.blockedUids || []).includes(activePeer.uid)) {
    showToast('Unblock this user before sending messages');
    return;
  }

  input.value = '';
  input.style.height = '36px';
  $('btnSendMessage')?.classList.remove('can-send');
  input.focus();
  window.__nyForceScrollAt = Date.now() + 2600;
  window.__nyChatJump?.setUnreadCount(0);
  window.__nyChatJump?.scrollToBottom(true);

  const cId = activeChatId;
  const peer = activePeer;

  try {
    if (peer.isYuki) {
      await setDoc(doc(db, 'chats', cId), {
        users: [currentUser.uid, peer.uid],
        [`participants.${currentUser.uid}`]: true,
        [`participants.${peer.uid}`]: true,
        touchAt: serverTimestamp()
      }, { merge: true });
      if (activeChatId === cId && !unsubscribeMessages) subscribeToMessages(cId);
    }
    await addDoc(collection(db, 'chats', cId, 'messages'), {
      text,
      by: currentUser.uid,
      at: serverTimestamp(),
      seen: false,
      ...(replyRef ? { replyTo: replyRef } : {})
    });
    if (peer.isYuki && activeChatId === cId && window.__msgSubOk !== cId) {
      unsubscribeMessages && unsubscribeMessages();
      unsubscribeMessages = null;
      subscribeToMessages(cId);
    }

    await setDoc(doc(db, 'chats', cId), {
      users: [currentUser.uid, peer.uid],
      [`participants.${currentUser.uid}`]: true,
      [`participants.${peer.uid}`]: true,
      lastMsg: plainText(text).slice(0, 80),
      lastMsgAt: serverTimestamp(),
      lastMsgBy: currentUser.uid,
      touchAt: serverTimestamp(),
      unread: peer.isYuki ? {} : { [peer.uid]: increment(1), [currentUser.uid]: 0 },
      typing: { [currentUser.uid]: false }
    }, { merge: true });

    const localEntry = conversationList.find(c => c.otherUid === peer.uid);
    const localNow = new Date();
    if (localEntry) {
      localEntry.data = { ...localEntry.data, lastMsg: plainText(text).slice(0, 80), lastMsgAt: localNow, touchAt: localNow, lastMsgBy: currentUser.uid };
    } else if (!peer.isYuki) {
      conversationList.push({ chatId: cId, data: { users: [currentUser.uid, peer.uid], lastMsg: plainText(text).slice(0, 80), lastMsgAt: localNow, touchAt: localNow, lastMsgBy: currentUser.uid, unread: { [currentUser.uid]: 0, [peer.uid]: 0 } }, otherUid: peer.uid, profile: { username: peer.username, display: peer.display, photoURL: peer.photoURL || '' } });
    }
    renderDirectsList();

    if (peer.isYuki) {
      setTimeout(async () => {
        let reply = '...';
        try {
          let __tk = ''; try { __tk = await auth.currentUser.getIdToken(); } catch (e) {}
          const res = await fetch(YUKI_API_URL, {
            method: 'POST',
            headers: Object.assign({ 'Content-Type': 'application/json' }, __tk ? { Authorization: 'Bearer ' + __tk } : {}),
            body: JSON.stringify({ message: text, history: yukiHistory })
          });
          if (res.ok) {
            const data = await res.json();
            reply = data.reply || data.response || data.message || data.text || data.answer || data.output ||
              (data.choices && data.choices[0] && ((data.choices[0].message && data.choices[0].message.content) || data.choices[0].text)) ||
              (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0] && data.candidates[0].content.parts[0].text) ||
              '...';
            if (typeof reply !== 'string') reply = JSON.stringify(reply);
          } else {
            console.warn('Yuki API HTTP', res.status);
            reply = "Could not connect to BoBo (server error " + res.status + "). Please try again later.";
          }
        } catch(e) {
          console.warn('Yuki API call failed:', e);
          reply = "Could not connect to BoBo. Check your internet connection or API URL and try again.";
        }

        yukiHistory.push({ role: 'user', content: text }, { role: 'assistant', content: reply });
        yukiHistory = yukiHistory.slice(-20);

        try {
          await addDoc(collection(db, 'chats', cId, 'messages'), {
            text: reply,
            by: YUKI_BOT_UID,
            at: serverTimestamp(),
            seen: true
          });

          await setDoc(doc(db, 'chats', cId), {
            lastMsg: reply.slice(0, 80),
            lastMsgAt: serverTimestamp(),
            lastMsgBy: YUKI_BOT_UID,
            touchAt: serverTimestamp()
          }, { merge: true });
        } catch(e) {
          console.error('Yuki reply save error:', e);
          yukiLocalAdd(cId, reply);
          if (activeChatId === cId) {
            const base = (msgCache.get(cId) || []).filter(i => !String(i.id).startsWith('local_'));
            msgCache.set(cId, yukiMergeLocal(cId, base));
            renderMessages(cId, msgCache.get(cId));
          }
        }
      }, 650);
    }
  } catch(err) {
    console.error('Send error:', err);
    showToast('Failed to send message' + (err && err.code ? ' (' + err.code + ')' : ''));
  }
}

$('btnSendMessage')?.addEventListener('click', handleSendMessage);
const TOUCH_KB = !(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches);
if (!TOUCH_KB) $('chatInputText')?.setAttribute('enterkeyhint', 'send');
$('chatInputText')?.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey && !TOUCH_KB) {
    e.preventDefault();
    handleSendMessage();
  }
});

$('chatInputText')?.addEventListener('input', () => {
  const input = $('chatInputText');
  const hold = input.closest('.composer-dock');
  if (hold) hold.style.height = hold.offsetHeight + 'px';
  input.style.height = '36px';
  input.style.height = Math.min(input.scrollHeight, 120) + 'px';
  if (hold) hold.style.height = '';
  const hasText = !!input.value.trim();
  $('btnSendMessage')?.classList.toggle('can-send', hasText);

  const match = input.value.match(/(?:^|\s)u\/([\w]*)$/);
  const mentionsBox = $('mentionsBox');
  if (match) {
    const term = match[1].toLowerCase();
    const matches = conversationList
      .map(c => c.profile)
      .filter(p => p && p.username && p.username.toLowerCase().includes(term));

    if (matches.length > 0) {
      mentionsBox.innerHTML = matches.slice(0, 5).map(p => `
        <button class="mention-item" data-username="${esc(p.username)}">
          <div class="chat-card-avatar" style="width:26px;height:26px;font-size:11px;background:${getAvColor(p.username)}">${avatarInner(p)}</div>
          <span>u/${esc(p.username)}</span>
        </button>`).join('');
      mentionsBox.classList.add('open');
    } else {
      mentionsBox.classList.remove('open');
    }
  } else {
    mentionsBox?.classList.remove('open');
  }
});

function toggleDrawer(open, isChatContext = false) {
  const drawer = $('settingsDrawer');
  const scrim = $('masterScrim');
  const chatActions = $('chatContextActions');
  const main = $('drawerMainView');
  if (open) {
    const chatMode = !!isChatContext;
    drawer?.classList.remove('dp-ctx');
    showDrawerSubView('main');
    drawer?.classList.toggle('chat-context', chatMode);
    drawer?.classList.toggle('menu-context', !chatMode);
    if (chatActions) chatActions.style.display = chatMode ? 'block' : 'none';
    if (main) main.dataset.context = chatMode ? 'chat' : 'menu';
    $('drawerTitle').textContent = chatMode ? 'Chat Settings' : 'Settings';
    drawer?.classList.add('active');
    scrim?.classList.add('active');
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(() => updateProfileBadges());
  } else {
    drawer?.classList.remove('active');
    scrim?.classList.remove('active');
    document.documentElement.style.overflow = '';
  }
}

function showDrawerSubView(view) {
  const main = $('drawerMainView');
  if (view !== 'more') delete main.dataset.page;
  const prof = $('drawerProfileView');
  const blk = $('drawerBlockView');
  const backBtn = $('btnDrawerBack');
  const title = $('drawerTitle');

  if (view === 'profile') {
    main.classList.add('hidden');
    prof.classList.add('active');
    blk.classList.remove('active');
    backBtn.style.display = 'grid';
    title.textContent = 'Edit Profile';
    updateProfileBadges();
  } else if (view === 'block') {
    main.classList.add('hidden');
    prof.classList.remove('active');
    blk.classList.add('active');
    backBtn.style.display = 'grid';
    title.textContent = 'Blocked Accounts';
    renderBlockedAccounts();
  } else if (view === 'more') {
    main.classList.remove('hidden');
    main.dataset.page = 'more';
    prof.classList.remove('active');
    blk.classList.remove('active');
    backBtn.style.display = 'grid';
    title.textContent = 'More settings';
  } else {
    main.classList.remove('hidden');
    prof.classList.remove('active');
    blk.classList.remove('active');
    backBtn.style.display = 'none';
    title.textContent = 'Settings';
  }
}

$('btnDrawerBack')?.addEventListener('click', () => {
  if ($('settingsDrawer')?.classList.contains('dp-ctx')) toggleDrawer(false);
  else showDrawerSubView('main');
});
if (!$('btnOpenSettings')?.dataset.yukiSettingsBound) {
  $('btnOpenSettings')?.addEventListener('click', () => toggleDrawer(true, false));
}
if (!$('btnNavSettings')?.dataset.yukiSettingsBound) {
  $('btnNavSettings')?.addEventListener('click', () => toggleDrawer(true, false));
}
$('btnChatSettingsGear')?.addEventListener('click', () => toggleDrawer(true, true));
if (!$('btnDrawerClose')?.dataset.yukiSettingsBound) {
  $('btnDrawerClose')?.addEventListener('click', () => toggleDrawer(false));
}
$('masterScrim')?.addEventListener('click', () => {
  toggleDrawer(false);
  document.documentElement.style.overflow = '';
});

$('rowOpenProfile')?.addEventListener('click', () => showDrawerSubView('profile'));
$('rowOpenBlockList')?.addEventListener('click', () => showDrawerSubView('block'));
$('rowOpenMore')?.addEventListener('click', () => showDrawerSubView('more'));

$('btnSaveDisplayName')?.addEventListener('click', async () => {
  const name = $('inputDisplayName').value.trim();
  if (!name) return showToast('Please enter a valid name');
  if (!currentUser) return showToast('Please sign in first');

  try {
    await updateDoc(doc(db, 'users', currentUser.uid), { display: name });
    currentProfile.display = name;
    updateProfileBadges();
    renderDirectsList();
    showToast('Display name saved');
  } catch(e) {
    showToast('Could not update display name');
  }
});

$('btnSaveUsername')?.addEventListener('click', async () => {
  const handle = $('inputUsername').value.trim().toLowerCase().replace(/[^a-z0-9_]/g, '');
  if (!handle || handle.length < 3) return showToast('Username must be 3-20 characters');
  if (handle === currentProfile?.username?.toLowerCase()) return showToast('This is already your username');
  if (!currentUser) return showToast('Please sign in first');

  const oldHandle = currentProfile.username ? currentProfile.username.toLowerCase() : '';

  try {
    await runTransaction(db, async txn => {
      const newRef = doc(db, 'usernames', handle);
      const snap = await txn.get(newRef);
      if (snap.exists()) {
        throw new Error('TAKEN');
      }
      txn.set(newRef, { uid: currentUser.uid, at: serverTimestamp() });
      txn.update(doc(db, 'users', currentUser.uid), { username: handle });
      if (oldHandle) {
        txn.delete(doc(db, 'usernames', oldHandle));
      }
    });

    currentProfile.username = handle;
    updateProfileBadges();
    renderDirectsList();
    showToast(`Username updated to @${handle}`);
  } catch(err) {
    if (err.message === 'TAKEN') {
      showToast(`@${handle} is already taken!`);
    } else {
      showToast('Could not update username');
    }
  }
});

$('tipUsernameCopy')?.addEventListener('click', async () => {
  const u = currentProfile?.username;
  if (!u) return;
  try {
    await navigator.clipboard.writeText(u);
    showToast(`Copied ID: @${u}`);
  } catch(e) {
    showToast(`ID: @${u}`);
  }
});

async function processUploadPhoto(file, storageDir, maxChars = 880000) {
  if (currentUser && firebaseConfig && firebaseConfig.storageBucket) {
    try {
      const __S = await import('https://www.gstatic.com/firebasejs/12.19.0/firebase-storage.js');
      const st = __S.getStorage(fb);
      st.maxUploadRetryTime = 2500;
      st.maxOperationRetryTime = 2500;
      const ext = ((file.name || '').split('.').pop() || '').toLowerCase().replace(/[^a-z0-9]/g, '') || (file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg');
      const path = `${storageDir}/${currentUser.uid}_${Date.now()}.${ext}`;
      const r = __S.ref(st, path);
      const upTask = __S.uploadBytes(r, file, { contentType: file.type || 'image/jpeg', cacheControl: 'public,max-age=31536000' })
        .then(snap => __S.getDownloadURL(snap.ref));
      const url = await Promise.race([
        upTask,
        new Promise((_, rej) => setTimeout(() => rej(new Error('storage-timeout')), 5000))
      ]);
      if (url && typeof url === 'string') return url;
    } catch (e) {
      console.warn('Storage upload skipped, using high-quality local fallback:', e && (e.code || e.message || e));
    }
  }
  if (file.size <= 650 * 1024) {
    try {
      const rawUrl = await new Promise((resolve, reject) => {
        const fr = new FileReader();
        fr.onload = () => resolve(fr.result);
        fr.onerror = () => reject(new Error('Read failed'));
        fr.readAsDataURL(file);
      });
      if (typeof rawUrl === 'string' && rawUrl.length <= maxChars) return rawUrl;
    } catch (_) {}
  }
  return await encodePhotoCrisp(file, maxChars);
}
function encodePhotoCrisp(file, maxChars = 880000) {
  return new Promise((resolve, reject) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      try {
        const nw = img.naturalWidth || img.width || 1, nh = img.naturalHeight || img.height || 1;
        const drawCrisp = (maxDim) => {
          const scale = Math.min(1, maxDim / Math.max(nw, nh));
          const tw = Math.max(1, Math.round(nw * scale));
          const th = Math.max(1, Math.round(nh * scale));
          let curW = nw, curH = nh;
          let src = img;
          while (curW * 0.5 > tw * 1.15 && curH * 0.5 > th * 1.15) {
            const nw2 = Math.max(tw, Math.round(curW * 0.5));
            const nh2 = Math.max(th, Math.round(curH * 0.5));
            const stepC = document.createElement('canvas');
            stepC.width = nw2; stepC.height = nh2;
            const sctx = stepC.getContext('2d');
            sctx.imageSmoothingEnabled = true;
            sctx.imageSmoothingQuality = 'high';
            sctx.drawImage(src, 0, 0, curW, curH, 0, 0, nw2, nh2);
            src = stepC;
            curW = nw2; curH = nh2;
          }
          const outC = document.createElement('canvas');
          outC.width = tw; outC.height = th;
          const octx = outC.getContext('2d');
          octx.imageSmoothingEnabled = true;
          octx.imageSmoothingQuality = 'high';
          octx.drawImage(src, 0, 0, curW, curH, 0, 0, tw, th);
          return outC;
        };
        const encodeBest = (canvas, q) => {
          const webp = canvas.toDataURL('image/webp', q);
          if (webp && webp.startsWith('data:image/webp')) {
            const jpg = canvas.toDataURL('image/jpeg', q);
            return webp.length <= jpg.length ? webp : jpg;
          }
          return canvas.toDataURL('image/jpeg', q);
        };
        const tries = [
          [2048, 0.94],
          [2048, 0.88],
          [1600, 0.90],
          [1360, 0.88],
          [1120, 0.86],
          [920, 0.84],
          [720, 0.82]
        ];
        let out = '';
        for (const [dim, q] of tries) {
          const c = drawCrisp(dim);
          out = encodeBest(c, q);
          if (out.length <= maxChars) break;
        }
        URL.revokeObjectURL(url);
        resolve(out);
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Invalid image')); };
    img.src = url;
  });
}

function openPfpPicker(required, onPick) {
  if (!currentUser && auth.currentUser) currentUser = auth.currentUser;
  const req = required === true;
  document.getElementById('pfpPicker')?.remove();
  const ov = document.createElement('div');
  ov.id = 'pfpPicker';
  const cur = (currentProfile && currentProfile.photoURL) || '';
  const tiles = PRESET_PFPS.map((u, i) => ['preset:' + (i + 1), u]);
  ov.innerHTML = '<div class="pfp-sheet"><div class="pfp-title">' + (req ? 'Choose your profile picture to continue' : 'Choose your avatar') + '</div>' +
    '<button type="button" class="pfp-gallery" data-gallery>Choose from gallery</button><input type="file" accept="image/*" data-pfp-file hidden>' +
    '<div class="pfp-grid">' + tiles.map(([v, u]) => '<button type="button" class="pfp-tile' + (v === cur ? ' sel' : '') + '" data-v="' + v + '"><img src="' + u + '" alt="" decoding="async"></button>').join('') + '</div>' + (req ? '<button type="button" data-logout style="display:block;width:100%;margin-top:14px;padding:8px;font-size:13px;color:var(--text-muted)">Log out</button>' : '') + '</div>';
  document.body.appendChild(ov);
  ov.classList.add('open');
  const close = () => ov.remove();
  const refreshSheet = () => document.querySelectorAll('.pc-sh-av span').forEach(el => { el.innerHTML = avatarInner(currentProfile, currentProfile.display || '?'); });
  const save = async (v, srcFile) => {
    if (!currentUser) {
      currentProfile = currentProfile || { uid: 'me' };
      currentProfile.photoURL = v;
      updateProfileBadges(); refreshSheet();
      showToast('Sirf preview. Save karne ke liye login karo');
      return true;
    }
    try {
      await updateDoc(doc(db, 'users', currentUser.uid), { photoURL: v });
      currentProfile.photoURL = v;
      updateProfileBadges(); renderDirectsList(); refreshSheet();
      document.dispatchEvent(new Event('yg-changed'));
      showToast('Profile photo updated!');
      return true;
    } catch (err) {
      if (srcFile && typeof v === 'string' && v.length > 600000) {
        try {
          const compact = await encodePhotoCrisp(srcFile, 560000);
          await updateDoc(doc(db, 'users', currentUser.uid), { photoURL: compact });
          currentProfile.photoURL = compact;
          updateProfileBadges(); renderDirectsList(); refreshSheet();
          document.dispatchEvent(new Event('yg-changed'));
          showToast('Profile photo updated!');
          return true;
        } catch (err2) { console.error(err2); }
      }
      console.error(err); showToast('Failed to update photo'); return false;
    }
  };
  ov.addEventListener('click', async e => {
    if (e.target.closest('[data-logout]')) { close(); $('btnLogout')?.click(); return; }
    if (e.target.closest('[data-gallery]')) { ov.querySelector('[data-pfp-file]').click(); return; }
    const t = e.target.closest('.pfp-tile');
    if (!t) { if (!req && !e.target.closest('.pfp-sheet')) close(); return; }
    const v = t.dataset.v;
    if (req) { if (await save(v)) close(); return; }
    close(); if (onPick) return onPick(v, () => save(v));
    await save(v);
  });
  ov.querySelector('[data-pfp-file]').addEventListener('change', async e => {
    const file = e.target.files?.[0]; if (!file) return;
    if (!file.type.startsWith('image/')) { showToast('Please choose an image'); e.target.value = ''; return; }
    if (file.size > 5 * 1024 * 1024) { showToast('Photo must be 5 MB or smaller'); e.target.value = ''; return; }
    try {
      showToast('Updating photo...');
      const data = await processUploadPhoto(file, 'pfps', 880000);
      e.target.value = '';
      if (req) { if (await save(data, file)) close(); } else { close(); if (onPick) onPick(data, () => save(data, file)); else await save(data, file); }
    } catch (err) { e.target.value = ''; console.error(err); showToast('Could not process this photo'); }
  });
}
$('btnTriggerPhotoUpload')?.addEventListener('click', () => openPfpPicker());
async function ensureProfilePhoto() {
  const p = currentProfile;
  if (!p || !currentUser || p.photoURL) return;
  if (isNewProfile(p)) { openPfpPicker(true); return; }
  const v = 'preset:' + presetIdxFor(p);
  p.photoURL = v;
  try { await updateDoc(doc(db, 'users', currentUser.uid), { photoURL: v }); } catch (e) { console.warn(e); }
  try { updateProfileBadges(); renderDirectsList(); document.dispatchEvent(new Event('yg-changed')); } catch (e) {}
}

$('btnLogout')?.addEventListener('click', async () => {
  toggleDrawer(false);
  if (currentUser) {
    updateDoc(doc(db, 'users', currentUser.uid), { lastSeen: serverTimestamp() }).catch(()=>{});
  }
  const gu = auth.currentUser;
  if (gu && gu.isAnonymous) {
    try {
      const { deleteDoc } = await import(FB_FS_URL);
      const { deleteUser } = await import(FB_AUTH_URL);
      const gh = (currentProfile?.username || '').toLowerCase();
      stopAllListeners();
      unwatchProfiles();
      try { if (gh) await deleteDoc(doc(db, 'usernames', gh)); } catch (e) {}
      try { await deleteDoc(doc(db, 'users', gu.uid)); } catch (e) {}
      await deleteUser(gu);
      showToast('Guest session ended');
      return;
    } catch (e) { console.warn('Guest cleanup failed, signing out:', e); }
  }
  await signOut(auth);
  showToast('Logged out');
});

function renderBlockedAccounts() {
  const container = $('blockedUsersContainer');
  const blockedIds = currentProfile?.blockedUids || [];

  if (!blockedIds.length) {
    container.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:30px 10px;font-size:13.5px">No blocked accounts.</p>';
    return;
  }

  container.innerHTML = blockedIds.map(uid => {
    const ch = conversationList.find(c => c.otherUid === uid);
    const prof = ch?.profile || profileCache.get(uid) || { uid };
    const name = esc(prof.display || prof.username || 'Blocked User');
    return `
      <div class="settings-row">
        <div style="display:flex;align-items:center;gap:10px">
          <div class="chat-card-avatar" style="width:34px;height:34px;font-size:12px;background:${getAvColor(prof.username || name)}">
            ${avatarInner(prof, name)}
          </div>
          <div>
            <b style="font-size:13.5px;display:block">${name}</b>
            <span style="font-size:12px;color:var(--text-muted)">@${esc(prof.username || 'operator')}</span>
          </div>
        </div>
        <button class="profile-pill-btn outline" data-unblock="${esc(uid)}" style="font-size:12px;padding:4px 12px">Unblock</button>
      </div>`;
  }).join('');
}

async function toggleBlockUser(targetUid, shouldBlock) {
  if (!targetUid || !currentUser || targetUid === YUKI_BOT_UID) return;
  const setIds = new Set(currentProfile?.blockedUids || []);
  shouldBlock ? setIds.add(targetUid) : setIds.delete(targetUid);
  const blockedUids = [...setIds];

  try {
    await updateDoc(doc(db, 'users', currentUser.uid), { blockedUids });
    currentProfile.blockedUids = blockedUids;
    renderDirectsList();
    renderBlockedAccounts();
    showToast(shouldBlock ? 'User blocked' : 'User unblocked');
  } catch(e) {
    showToast('Could not update block list');
  }
}

document.addEventListener('click', e => {
  const unblockBtn = e.target.closest('[data-unblock]');
  if (unblockBtn) {
    toggleBlockUser(unblockBtn.dataset.unblock, false);
    return;
  }

  const mentionBtn = e.target.closest('.mention-item');
  if (mentionBtn) {
    const input = $('chatInputText');
    input.value = input.value.replace(/u\/[\w]*$/, 'u/' + mentionBtn.dataset.username + ' ');
    input.focus();
    $('mentionsBox')?.classList.remove('open');
    return;
  }

  const chatRow = e.target.closest('.chat-card');
  if (chatRow && chatRow.dataset.uid) {
    if (chatRow.__opening) return;
    const _uid = chatRow.dataset.uid;
    if (chatRow.closest('#searchResultsView')) {
      $('searchInput')?.blur();
      openChatView(_uid);
      return;
    }
    chatRow.__opening = true;
    setTimeout(() => { chatRow.__opening = false; openChatView(_uid); }, 60);
    return;
  }

  const navTab = e.target.closest('.inbox-tab');
  if (navTab) {
    const tabIdx = +navTab.dataset.tab;
    document.querySelectorAll('.inbox-tab').forEach((t, i) => t.classList.toggle('active', i === tabIdx));
    $('panesTrack').dataset.active = tabIdx;
    $('panesTrack').style.transform = `translateX(${-50 * tabIdx}%)`;
    $('tabIndicator').style.transform = `translateX(${100 * tabIdx}%)`;
    return;
  }

  
});

$('btnChatBack')?.addEventListener('click', () => {
  _seenMarkKey = '';
  window.__nyForceScrollAt = 0;
  window.__nyChatJump?.reset();
  clearSearchStateDeferred(true);
  appShell.classList.remove('in-chat');
  activePeer = null;
  activeChatId = null;
  stopChatListeners();
  renderDirectsList();
});

$('btnOpenYukiRoom')?.addEventListener('click', openYukiBotChat);
$('btnOpenUpdatesRoom')?.addEventListener('click', () => openChatView(UPDATES_UID));

window.__nyChatJump = (function(){
  const box = $('messagesContainer');
  const btn = $('btnChatJumpBottom');
  const dot = btn?.querySelector('.chat-jump-dot');
  let unreadCount = 0;
  let followT = 0;
  function renderDot(){
    if (!dot) return;
    dot.textContent = unreadCount > 4 ? '4+' : (unreadCount > 0 ? String(unreadCount) : '');
  }
  function setUnreadCount(n){
    unreadCount = Math.max(0, n | 0);
    renderDot();
    if (!btn) return;
    btn.classList.toggle('has-unread', unreadCount > 0);
    if (unreadCount > 0) btn.classList.add('visible');
    else syncJumpBtn();
  }
  function addUnread(n = 1){
    setUnreadCount(unreadCount + Math.max(1, n | 0));
  }
  function setUnreadDot(on){
    if (on) addUnread(1);
    else setUnreadCount(0);
  }
  function syncJumpBtn(){
    if (!box || !btn) return;
    const dist = box.scrollHeight - box.scrollTop - box.clientHeight;
    if (dist < 110) {
      unreadCount = 0;
      renderDot();
      btn.classList.remove('visible', 'has-unread');
    } else if (unreadCount > 0 || dist > 260) {
      btn.classList.add('visible');
      btn.classList.toggle('has-unread', unreadCount > 0);
    } else {
      btn.classList.remove('visible');
    }
  }
  function scrollToBottom(smooth = true){
    if (!box) return;
    window.__nyCancelResizeAnim?.();
    const target = box.scrollHeight;
    if (!smooth) {
      const prev = box.style.scrollBehavior;
      box.style.scrollBehavior = 'auto';
      box.scrollTop = target;
      box.style.scrollBehavior = prev;
    } else {
      box.scrollTo({ top: target, behavior: 'smooth' });
      clearTimeout(followT);
      followT = setTimeout(() => {
        if (!box) return;
        const rem = box.scrollHeight - box.scrollTop - box.clientHeight;
        if (rem > 24 && Date.now() < (window.__nyForceScrollAt || 0)) {
          box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
        }
      }, 170);
    }
    setUnreadCount(0);
  }
  function reset(){
    unreadCount = 0;
    renderDot();
    clearTimeout(followT);
    btn?.classList.remove('visible', 'has-unread');
  }
  const clearForce = () => { window.__nyForceScrollAt = 0; };
  box?.addEventListener('touchstart', clearForce, { passive: true });
  box?.addEventListener('wheel', clearForce, { passive: true });
  box?.addEventListener('mousedown', clearForce, { passive: true });
  box?.addEventListener('scroll', syncJumpBtn, { passive: true });
  btn?.addEventListener('click', () => {
    window.__nyForceScrollAt = Date.now() + 800;
    scrollToBottom(true);
  });
  return { scrollToBottom, setUnreadCount, addUnread, setUnreadDot, syncJumpBtn, reset };
})();

(function(){
  const box = $('messagesContainer');
  if (!box || !window.ResizeObserver) return;
  const OMEGA = 24;
  let prevH = box.clientHeight, lastTop = box.scrollTop, stuck = true;
  let anim = false, raf = 0, last = 0, cur = 0, tgt = 0, vel = 0, basePad = 0, extra = 0;
  const dock = document.querySelector('.composer-dock');
  let kbShift = false;
  let marginOn = false, ignoreH = -1;
  let cx = 0, cvel = 0;
  const isStuck = () => (box.scrollHeight - extra - box.scrollTop - box.clientHeight) < 90;

  function endAnim(toTarget){
    if (raf) cancelAnimationFrame(raf);
    raf = 0; last = 0; vel = 0; cx = 0; cvel = 0;
    if (dock) dock.style.transform = '';
    const hadMargin = marginOn;
    if (kbShift) { box.style.transform = ''; kbShift = false; }
    if (marginOn) { box.style.marginTop = ''; marginOn = false; ignoreH = -1; }
    const keep = (toTarget || hadMargin) ? tgt : box.scrollTop;
    anim = false; extra = 0;
    box.style.paddingBottom = '';
    box.scrollTop = keep;
    lastTop = box.scrollTop;
    stuck = isStuck();
  }
  window.__nyCancelResizeAnim = () => {
    if (anim) { anim = false; if (raf) cancelAnimationFrame(raf); raf = 0; extra = 0; box.style.paddingBottom = ''; if (dock) dock.style.transform = ''; }
    stuck = true;
  };
  function step(now){
    raf = 0;
    let dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
    if (!(dt > 0)) dt = 0.016;
    last = now;
    const W = kbShift ? (window.__kbOmega || 22) : OMEGA;
    const x = cur - tgt, B = vel + W * x, e = Math.exp(-W * dt);
    const nx = (x + B * dt) * e;
    vel = (vel - W * B * dt) * e;
    cur = tgt + nx;
    const cB = cvel + W * cx;
    cx = (cx + cB * dt) * e;
    cvel = (cvel - OMEGA * cB * dt) * e;
    if (Math.abs(nx) < 0.4 && Math.abs(vel) < 10 && Math.abs(cx) < 0.4 && Math.abs(cvel) < 10) { endAnim(true); return; }
    if (!kbShift) box.scrollTop = cur;
    if (dock) dock.style.transform = 'translate3d(0,' + cx.toFixed(2) + 'px,0)';
    if (kbShift) box.style.transform = 'translate3d(0,' + cx.toFixed(2) + 'px,0)';
    raf = requestAnimationFrame(step);
  }

  box.addEventListener('scroll', () => {
    if (anim) return;
    lastTop = box.scrollTop;
    stuck = isStuck();
  }, { passive: true });
  box.addEventListener('touchstart', () => { window.__nyForceScrollAt = 0; if (anim) endAnim(false); }, { passive: true });
  box.addEventListener('wheel', () => { window.__nyForceScrollAt = 0; if (anim) endAnim(false); }, { passive: true });

  new ResizeObserver(() => {
    if (window.__kbDriving) { prevH = box.clientHeight; return; }
    let h = box.clientHeight;
    if (h === ignoreH) { ignoreH = -1; return; }
    if (marginOn) {
      box.style.marginTop = ''; marginOn = false;
      box.scrollTop = tgt;
      h = box.clientHeight;
    }
    const old = prevH;
    prevH = h;
    if (!old || !h || old === h) return;
    if (Date.now() < (window.__nyForceScrollAt || 0)) {
      if (anim) endAnim(false);
      box.scrollTop = box.scrollHeight;
      lastTop = box.scrollTop;
      stuck = true;
      return;
    }
    const d = old - h;
    const kb = Math.abs(d) > 100;
    if (kb) {
      const wasStuck = stuck;
      const base = anim ? tgt : lastTop;
      if (anim) endAnim(false);
      const max = Math.max(0, box.scrollHeight - h);
      const prevBehavior = box.style.scrollBehavior;
      box.style.scrollBehavior = 'auto';
      box.scrollTop = wasStuck ? max : Math.max(0, Math.min(max, base + d));
      box.style.scrollBehavior = prevBehavior;
      lastTop = box.scrollTop;
      stuck = isStuck();
      return;
    }
    const start = anim ? cur : lastTop;
    const max = Math.max(0, box.scrollHeight - extra - h);
    tgt = stuck ? max : Math.max(0, Math.min(max, start + d));
    if (!anim) basePad = parseFloat(getComputedStyle(box).paddingBottom) || 0;
    extra = Math.max(0, start - max);
    box.style.paddingBottom = (basePad + extra) + 'px';
    box.scrollTop = start;
    cur = box.scrollTop;
    if (Math.abs(cur - tgt) < 1) { cur = tgt; vel = 0; }
    anim = true;
    if (!raf) { last = 0; raf = requestAnimationFrame(step); }
  }).observe(box);
})();

(function(){
  /* ============ Nyktara Groups ============
     Firestore: chats/{gid}  (isGroup:true)
     roles: owner (full) > admin (per-permission, set by owner) > member
  ======================================= */
  const F = () => import(FB_FS_URL);
  const me = () => currentUser ? currentUser.uid : '';
  const ms = d => { const t = d.lastMsgAt || d.touchAt; return t && t.toMillis ? t.toMillis() : 0; };
  const I = (d, c = '') => `<svg class="gp-i ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    back: '<path d="M15 18.5 8.5 12 15 5.5"/>',
    dots: '<circle cx="12" cy="5.4" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="18.6" r="1.5" fill="currentColor" stroke="none"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m20 20-4.7-4.7"/>',
    share: '<circle cx="6.5" cy="12" r="2.4"/><circle cx="17.5" cy="6" r="2.4"/><circle cx="17.5" cy="18" r="2.4"/><path d="m8.6 10.8 6.8-3.6M8.6 13.2l6.8 3.6"/>',
    users: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3 19.5c.4-3 2.8-4.7 6-4.7s5.6 1.7 6 4.7"/><path d="M16 5.6a3 3 0 0 1 0 5.8M18 14.9c1.8.5 2.8 2 3 4.6"/>',
    bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
    bellOff: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/><path d="M4 4l16 16"/>',
    palette: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.3 0 2-.8 2-1.7 0-1.4-1.2-1.6-1.2-2.8 0-.9.8-1.5 1.7-1.5H17a3.5 3.5 0 0 0 3.5-3.5C20.5 6.7 16.7 3.5 12 3.5z"/><circle cx="8" cy="11" r=".8" fill="currentColor"/><circle cx="11" cy="7.6" r=".8" fill="currentColor"/><circle cx="15.2" cy="8.4" r=".8" fill="currentColor"/>',
    out: '<path d="M10 4.5H5.5A1.5 1.5 0 0 0 4 6v12a1.5 1.5 0 0 0 1.5 1.5H10M10 12h10M16.5 8.5 20 12l-3.5 3.5"/>',
    pen: '<path d="M4 20h3.6L19 8.6a2.1 2.1 0 0 0 0-3L18.4 5a2.1 2.1 0 0 0-3 0L4 16.4z"/><path d="m13.5 6.9 3.6 3.6"/>',
    cam: '<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2l1.3-2h6.4l1.3 2h2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.4"/>',
    text: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5s1.1-6.1 3.5-8.5z"/>',
    link: '<path d="M10 13.5a4.5 4.5 0 0 0 6.4 0l2.6-2.6a4.5 4.5 0 0 0-6.4-6.4l-1.3 1.3M14 10.5a4.5 4.5 0 0 0-6.4 0L5 13.1a4.5 4.5 0 0 0 6.4 6.4l1.3-1.3"/>',
    shield: '<path d="M12 3.2 19 6v5.2c0 4.4-2.9 7.9-7 9.6-4.1-1.7-7-5.2-7-9.6V6z"/>',
    shieldOk: '<path d="M12 3.2 19 6v5.2c0 4.4-2.9 7.9-7 9.6-4.1-1.7-7-5.2-7-9.6V6z"/><path d="m9.2 12 2.1 2.1 3.6-3.8"/>',
    userCog: '<circle cx="9.5" cy="8.5" r="3.3"/><path d="M3.5 19.5c.4-3 2.8-4.7 6-4.7 1.4 0 2.6.3 3.6.9"/><circle cx="18" cy="17" r="1.9"/><path d="M18 13.6v.9M18 19.5v.9M15.1 15.3l.8.5M20.1 18.2l.8.5M15.1 18.7l.8-.5M20.1 15.8l.8-.5"/>',
    userAdd: '<circle cx="9.5" cy="8.5" r="3.3"/><path d="M3.5 19.5c.4-3 2.8-4.7 6-4.7s5.6 1.7 6 4.7"/><path d="M19 8v6M16 11h6"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.8 19.2c0-3.2 3.2-5.2 7.2-5.2s7.2 2 7.2 5.2c0 .5-.4.8-.9.8H5.7c-.5 0-.9-.3-.9-.8z"/>',
    pin: '<path d="M15 4.5l-1 5.5 3.2 3.2V15H6.8v-1.8L10 10 9 4.5z"/><path d="M12 15v5.5"/>',
    msg: '<path d="M20 12a8 8 0 0 1-11.7 7.1L4 20l1-4.1A8 8 0 1 1 20 12z"/>',
    img: '<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m20 16-5-5-8 8"/>',
    file: '<path d="M7.5 3.5H14l4.5 4.5v11A1.5 1.5 0 0 1 17 20.5H7.5A1.5 1.5 0 0 1 6 19V5a1.5 1.5 0 0 1 1.5-1.5z"/><path d="M14 3.5V8h4.5"/>',
    trash: '<path d="M4 7h16M9.5 7V4.8c0-.4.3-.8.8-.8h3.4c.5 0 .8.4.8.8V7M6.5 7l.8 12a1.5 1.5 0 0 0 1.5 1.4h6.4a1.5 1.5 0 0 0 1.5-1.4l.8-12M10 11v6M14 11v6"/>',
    eraser: '<path d="M15 4.5l4.5 4.5M13 6.5l4.5 4.5-6.8 6.8H6.2v-4.5z"/><path d="M4.5 20h6"/>',
    chev: '<path d="m9 6 6 6-6 6"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.6V12l3 1.9"/>',
    copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5V6A1.5 1.5 0 0 0 14 4.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>',
    up: '<path d="m6 15 6-6 6 6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    ban: '<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
    more: '<circle cx="12" cy="12" r="8.5"/><path d="M8 12h.01M12 12h.01M16 12h.01" stroke-width="2.4"/>'
  };
  const ic = (k, c) => I(P[k], c);
  const CHEV = I(P.chev, 'gp-ch');

  /* ---------- roles & permissions ---------- */
  const PERMS = [
    ['del', 'Delete messages', "Remove other members' messages"],
    ['pin', 'Pin messages', 'Pin and unpin in the chat'],
    ['timeout', 'Timeout members', 'Temporarily mute a member'],
    ['ban', 'Remove & ban members', 'Remove people from the group'],
    ['approve', 'Approve join requests', 'Accept or decline new members'],
    ['invite', 'Manage invite link', 'Reset or turn off the link'],
    ['info', 'Edit group info', 'Name, photo and description'],
    ['admins', 'Add new admins', 'Promote members to admin']
  ];
  const DEF = { del: true, pin: true, timeout: true, ban: true, approve: true, invite: false, info: false, admins: false };
  const MP = { photos: true, links: true, edit: true, delOwn: true, invite: true, slow: 0 };
  const rankOf = (g, u) => u === g.owner ? 2 : (g.admins || []).includes(u) ? 1 : 0;
  const permOf = (g, u) => ({ ...DEF, ...((g.perms || {})[u] || {}) });
  const can = (g, k, u = me()) => u === g.owner || (rankOf(g, u) === 1 && !!permOf(g, u)[k]);
  const mp = g => ({ ...MP, ...(g.mp || {}) });
  const staff = (g, u = me()) => rankOf(g, u) > 0;
  const above = (g, u) => u !== me() && rankOf(g, me()) > rankOf(g, u);
  const timed = (g, u) => ((g.timeouts || {})[u] || 0) > Date.now();
  const curG = () => activePeer && activePeer.isGroup ? activePeer.group : null;
  const nameOf = u => { const p = (u === me() && currentProfile) || profileCache.get(u) || {}; return p.display || p.username || (u === me() ? 'You' : 'Member'); };
  const profOf = u => (u === me() && currentProfile) || profileCache.get(u) || {};
  const memberCount = g => (g.users || []).length;
  const typeLabel = g => g.public ? 'Public' : 'Private';

  /* ---------- small helpers ---------- */
  const gImg = d => d.photo && /^(data:image\/|https:\/\/)/.test(d.photo) ? `<img src="${esc(d.photo)}" alt="" draggable="false">` : esc(getInitials(d.name || 'G'));
  const gAv = d => `<div class="chat-card-avatar yg-av" style="background:${d.photo ? 'transparent' : getAvColor(d.name || 'G')};overflow:hidden;border:0;box-shadow:none">${gImg(d)}</div>`;
  const hdrAv = d => { const av = $('chatHeaderAvatar'); if (!av) return; av.innerHTML = gImg(d); av.style.background = d.photo ? 'transparent' : getAvColor(d.name); av.style.border = d.photo ? '0' : ''; av.style.boxShadow = d.photo ? 'none' : ''; av.style.color = '#fff'; };
  window.__yGroupImg = gImg;
  const prof = uids => Promise.all(uids.filter(u => !profileCache.get(u)).map(u =>
    getDoc(doc(db, 'users', u)).then(s => { if (s.exists()) cacheProfile(u, s.data()); }).catch(() => {})));
  const token = () => { const a = new Uint8Array(9); crypto.getRandomValues(a); return [...a].map(b => 'abcdefghijkmnpqrstuvwxyz23456789'[b % 32]).join(''); };
  const linkOf = g => g.inv ? location.origin + '/g/' + g.inv : '';
  const copyText2 = async t => { try { await navigator.clipboard.writeText(t); } catch (x) { const e = document.createElement('textarea'); e.value = t; document.body.appendChild(e); e.select(); try { document.execCommand('copy'); } catch (y) {} e.remove(); } };
  const mutedHas = gid => getMutedList().includes(gid);
  const APP = k => { try { return localStorage.getItem('yuki_gapp:' + k) || ''; } catch (e) { return ''; } };
  const ACCENTS = [['', 'System default'], ['#2563eb', 'Blue'], ['#7c3aed', 'Violet'], ['#0d9488', 'Teal'], ['#16a34a', 'Green'], ['#f59e0b', 'Amber'], ['#e11d48', 'Rose'], ['#475569', 'Slate']];
  const applyAccent = gid => { const c = gid ? APP(gid) : ''; c ? appShell.style.setProperty('--gp-ac', c) : appShell.style.removeProperty('--gp-ac'); };

  /* ---------- confirm dialog ---------- */
  function ask(title, text, ok, danger = true){
    return new Promise(res => {
      const w = document.createElement('div'); w.className = 'gs-cf';
      w.innerHTML = `<div class="gs-cf-scrim"></div><div class="gs-cf-card"><h4>${esc(title)}</h4><p>${esc(text)}</p><div class="gs-cf-btns"><button data-r="0">Cancel</button><button data-r="1" class="${danger ? 'red' : 'ok'}">${esc(ok)}</button></div></div>`;
      const done = v => { w.classList.remove('on'); setTimeout(() => w.remove(), 260); res(v); };
      w.addEventListener('click', e => { if (e.target.classList.contains('gs-cf-scrim')) return done(false); const b = e.target.closest('[data-r]'); if (b) done(b.dataset.r === '1'); });
      appShell.appendChild(w); requestAnimationFrame(() => requestAnimationFrame(() => w.classList.add('on')));
    });
  }

  /* ---------- firestore write helper ---------- */
  async function upd(build, ok){
    const gid = activeChatId; if (!gid || !curG()) return false;
    try { const fs = await F(); await fs.updateDoc(doc(db, 'chats', gid), build(fs)); if (ok) showToast(ok); return true; }
    catch (e) { console.error(e); showToast(e && e.code === 'permission-denied' ? 'You do not have permission for this' : 'Update failed'); return false; }
  }
  async function wipeMessages(gid){
    const { writeBatch } = await F();
    for (;;) {
      const snap = await getDocs(query(collection(db, 'chats', gid, 'messages'), limit(400)));
      if (snap.empty) break;
      const b = writeBatch(db); snap.docs.forEach(d => b.delete(d.ref)); await b.commit();
      if (snap.size < 400) break;
    }
  }

  /* ---------- list cards (Directs) ---------- */
  const card = g => {
    const d = g.data, u = (d.unread && d.unread[me()]) || 0, mu = mutedHas(g.id);
    return `<div class="chat-card${mu ? ' is-muted' : ''}" data-gid="${esc(g.id)}">${gAv(d)}<div class="chat-card-body"><div class="chat-card-header"><span class="chat-card-name">${esc(d.name)}</span><span class="chat-card-time">${esc(formatRelTime(d.lastMsgAt || d.touchAt))}</span></div><div class="chat-card-preview">${esc(d.lastMsg || 'No messages yet')}</div></div>${u > 0 ? `<span class="tab-badge${mu ? ' badge-muted' : ''}">${u > 9 ? '9+' : u}</span>` : ''}</div>`;
  };
  const dash = document.createElement('div'); dash.id = 'groupsDash';
  const dl = $('directsListContainer'); if (dl) dl.before(dash);
  window.__yRenderGroups = () => {
    const gs = (window.__yGroups || []).slice().sort((a, b) => ms(b.data) - ms(a.data));
    dash.innerHTML = gs.map(card).join('');
  };
  dash.addEventListener('click', e => { const c = e.target.closest('[data-gid]'); if (!c) return; e.stopPropagation(); openGroup(c.dataset.gid); });
  window.__yOpenGroup = gid => openGroup(gid);

  /* ---------- message-menu / moderation hooks used elsewhere ---------- */
  window.__yCanDelete = u => { const g = curG(); return !!g && above(g, u) && can(g, 'del'); };
  window.__yRole = u => { const g = curG(); return g ? rankOf(g, u) : 0; };
  window.__yGroupOff = k => { const g = curG(); return !!g && !staff(g) && mp(g)[k] === false; };
  window.__yCanPin = () => { const g = curG(); return !!g && can(g, 'pin'); };
  window.__yPinIcon = ic('pin', 'gp-mi');
  window.__yMemberActs = u => {
    const g = curG(); if (!g || !above(g, u)) return [];
    const out = [], own = g.owner === me(), his = rankOf(g, u);
    if ((g.banned || []).includes(u)) return can(g, 'ban') ? [['unban', 'Unban']] : [];
    if (!(g.users || []).includes(u)) return [];
    if (!his && can(g, 'admins')) out.push(['admin', 'Make admin']);
    if (own && his) out.push(['unadmin', 'Remove admin'], ['perms', 'Admin permissions']);
    if (own) out.push(['owner', 'Make owner']);
    if (can(g, 'timeout')) out.push(...(timed(g, u) ? [['untime', 'Remove timeout']] : [['t10', 'Timeout 10 minutes'], ['t60', 'Timeout 1 hour'], ['t1440', 'Timeout 1 day']]));
    if (can(g, 'ban')) out.push(['kick', 'Remove from group', 1], ['ban', 'Ban', 1]);
    return out;
  };
  window.__yMemberDo = async (a, u) => {
    const g = curG(); if (!g || !window.__yMemberActs(u).some(x => x[0] === a)) return;
    if (a === 'perms') return openSettings('aperm:' + u);
    if (a === 'kick' && !await ask('Remove member?', nameOf(u) + ' will be removed from the group. They can join again.', 'Remove')) return;
    if (a === 'ban' && !await ask('Ban member?', nameOf(u) + ' will be removed and cannot join again.', 'Ban')) return;
    if (a === 'owner' && !await ask('Transfer ownership?', nameOf(u) + ' becomes the owner. You will become an admin.', 'Transfer')) return;
    const ok = await upd(fs => {
      const x = {};
      const rm = () => { x.users = fs.arrayRemove(u); x.admins = fs.arrayRemove(u); x['participants.' + u] = false; };
      if (a === 'unban') x.banned = fs.arrayRemove(u);
      else if (a === 'ban') { x.banned = fs.arrayUnion(u); rm(); }
      else if (a === 'kick') rm();
      else if (a === 'untime') x['timeouts.' + u] = 0;
      else if (a === 'admin') { x.admins = fs.arrayUnion(u); x['perms.' + u] = { ...DEF }; }
      else if (a === 'unadmin') x.admins = fs.arrayRemove(u);
      else if (a === 'owner') { x.owner = u; x.admins = fs.arrayUnion(u, me()); }
      else x['timeouts.' + u] = Date.now() + Number(a.slice(1)) * 60000;
      return x;
    });
    if (ok) showToast('Done');
  };

  /* ---------- sending rules (used by composer / send) ---------- */
  const lastSent = {};
  window.__yGroupSendBlock = text => {
    const g = curG(); if (!g) return '';
    if (timed(g, me())) return 'You are timed out';
    if (staff(g)) return '';
    if (g.adminOnly) return 'Only admins can message here';
    const m = mp(g);
    if (!m.links && /(https?:\/\/|www\.)\S+/i.test(text || '')) return 'Links are not allowed in this group';
    const left = (+m.slow || 0) - (Date.now() - (lastSent[activeChatId] || 0)) / 1000;
    if (left > 0) return 'Slow mode is on. Wait ' + Math.ceil(left) + 's';
    return '';
  };
  window.__yGroupSent = () => { lastSent[activeChatId] = Date.now(); };
  function composer(g){
    const until = (g.timeouts || {})[me()] || 0, out = until > Date.now();
    clearTimeout(composer.t);
    if (out) composer.t = setTimeout(() => { if (activePeer?.isGroup) composer(activePeer.group); }, until - Date.now() + 500);
    const ro = out || (!!g.adminOnly && !staff(g)), ci = document.querySelector('.composer-inner'), r = $('channelReadOnly');
    if (ci) ci.style.display = ro ? 'none' : '';
    if (r) { r.style.display = ro ? 'block' : 'none'; r.textContent = out ? 'You are timed out' : 'Only admins can message here'; }
    const pb = $('btnUpdatePhoto'); if (pb) pb.hidden = ro || !(staff(g) || mp(g).photos);
  }

  /* ---------- photo messages ---------- */
  const shrinkImg = f => new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(f);
    img.onload = () => {
      let side = 1280, q = .82, out;
      do {
        const k = Math.min(1, side / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
        const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
        out = c.toDataURL('image/jpeg', q); side *= .8; q -= .06;
      } while (out.length > 700000 && side > 300);
      URL.revokeObjectURL(url); res(out);
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('bad image')); };
    img.src = url;
  });
  $('fileUpdatePhoto')?.addEventListener('change', async () => {
    const g = curG(), file = $('fileUpdatePhoto'), f = file.files[0];
    if (!g || !f || !currentUser) return;
    const why = window.__yGroupSendBlock('') || (!staff(g) && !mp(g).photos ? 'Photos are turned off in this group' : '');
    if (why) return showToast(why);
    const input = $('chatInputText'), caption = input.value.replace(/^(?:[ \t]*\n)+|\s+$/g, ''), cId = activeChatId, u = me();
    try {
      showToast('Sending photo...');
      const data = await shrinkImg(f), unread = { [u]: 0 };
      (g.users || []).forEach(x => { if (x !== u) unread[x] = increment(1); });
      await addDoc(collection(db, 'chats', cId, 'messages'), { text: caption, img: data, by: u, at: serverTimestamp(), seen: false });
      await setDoc(doc(db, 'chats', cId), { lastMsg: plainText(caption).slice(0, 80) || '\ud83d\udcf7 Photo', lastMsgAt: serverTimestamp(), lastMsgBy: u, touchAt: serverTimestamp(), unread }, { merge: true });
      window.__yGroupSent(); input.value = ''; input.dispatchEvent(new Event('input', { bubbles: true }));
    } catch (e) { console.warn('Group photo failed', e); showToast('Photo could not be sent'); }
  });

  /* ---------- pinned messages ---------- */
  const pinsOf = g => Array.isArray(g.pins) ? g.pins : [];
  window.__yPinMsg = async (id, msg) => {
    const g = curG(); if (!g || !can(g, 'pin')) return;
    const list = pinsOf(g), has = list.some(p => p.id === id);
    const next = has ? list.filter(p => p.id !== id) : [...list, { id, by: msg.by || '', text: (msg.img && !msg.text ? '\ud83d\udcf7 Photo' : plainText(msg.text || '')).slice(0, 140) }].slice(-20);
    if (await upd(() => ({ pins: next }))) showToast(has ? 'Unpinned' : 'Pinned');
  };
  function jumpTo(id){
    const row = msgsBox.querySelector(`[data-id="${CSS.escape(id)}"]`);
    if (!row) { showToast('Message is not loaded'); return false; }
    row.scrollIntoView({ block: 'center', behavior: 'smooth' });
    row.classList.add('gp-flash'); setTimeout(() => row.classList.remove('gp-flash'), 1500);
    return true;
  }

  /* ============ sheet (same look as the profile edit sheet) ============ */
  let sheet = null;
  const sheetState = { view: 'main', stack: [], file: null };
  function closeSheet(){
    const s = sheet; if (!s) return; sheet = null;
    s.el.classList.remove('on'); setTimeout(() => s.el.remove(), 480);
  }
  function openSettings(view = 'main'){
    const g = curG(); if (!g) return;
    if (!sheet) {
      const el = document.createElement('div'); el.className = 'gs-wrap';
      el.innerHTML = '<div class="gs-scrim"></div><div class="gs-sheet"><div class="gs-handle"></div><button class="gs-x" data-x="1" aria-label="Close">' + ic('x') + '</button><div class="gs-top"></div><div class="gs-body"></div></div>';
      el.addEventListener('click', e => {
        if (e.target.classList.contains('gs-scrim') || e.target.closest('[data-x]')) return closeSheet();
        if (e.target.closest('[data-bk]')) return back();
        handle(e);
      });
      el.addEventListener('change', onChange);
      el.addEventListener('input', onInput);
      appShell.appendChild(el); sheet = { el }; sheetState.stack = [];
      requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on')));
    }
    sheetState.view = view; if (view !== 'main' && !sheetState.stack.length) sheetState.stack = [];
    drawSheet(true);
  }
  const go = v => { sheetState.stack.push(sheetState.view); sheetState.view = v; drawSheet(true); };
  const back = () => { if (!sheetState.stack.length) return closeSheet(); sheetState.view = sheetState.stack.pop(); drawSheet(true); };
  window.__yOpenGroupSettings = v => openSettings(v || 'main');

  /* ---- row builders ---- */
  const row = (id, icon, title, sub, o = {}) => `<button class="gp-row${o.red ? ' red' : ''}" data-go="${id}">${icon ? ic(icon) : ''}<span class="gp-rt">${title}${sub ? `<small>${sub}</small>` : ''}</span>${o.badge ? `<em class="gp-badge">${o.badge}</em>` : ''}${o.val ? `<span class="gp-rv">${o.val}</span>` : ''}${o.noChev ? '' : CHEV}</button>`;
  const sw = (key, icon, title, sub, on, dis) => `<label class="gp-row gp-swr${dis ? ' dis' : ''}">${icon ? ic(icon) : ''}<span class="gp-rt">${title}${sub ? `<small>${sub}</small>` : ''}</span><input type="checkbox" class="gp-sw" data-sw="${key}" ${on ? 'checked' : ''} ${dis ? 'disabled' : ''}><i class="gp-sw-ui"></i></label>`;
  const opt = (key, val, title, sub, on) => `<button class="gp-row gp-opt${on ? ' on' : ''}" data-opt="${key}" data-v="${val}"><span class="gp-rt">${title}${sub ? `<small>${sub}</small>` : ''}</span><i class="gp-radio">${on ? ic('check') : ''}</i></button>`;
  const sec = t => `<div class="gp-sec">${t}</div>`;
  const person = (g, u, o = {}) => {
    const p = profOf(u), nm = nameOf(u), r = rankOf(g, u), tag = o.tag || 'button', at = o.attr || 'data-mem';
    return `<${tag} class="gp-mem" ${at}="${esc(u)}"><span class="gp-ma" data-role="${r}" style="background:${getAvColor(p.username || nm)}">${avatarInner(p, nm)}</span><span class="gp-mt"><b>${esc(nm)}</b><small>${p.username ? '@' + esc(p.username) : ''}${timed(g, u) ? ' \u00b7 Timed out' : ''}${o.sub || ''}</small></span>${r ? `<em class="gp-role r${r}">${r === 2 ? 'Owner' : 'Admin'}</em>` : ''}${o.right || ''}</${tag}>`;
  };
  const empty = (icon, t, s) => `<div class="gp-none">${ic(icon)}<b>${t}</b>${s ? `<span>${s}</span>` : ''}</div>`;

  /* ---- main settings list (role aware) ---- */
  function mainHtml(g){
    const own = g.owner === me(), st = staff(g), reqN = (g.requests || []).length, pins = pinsOf(g).length;
    const info = can(g, 'info'), approve = can(g, 'approve'), inv = can(g, 'invite');
    let h = '';
    const grp = [];
    if (info) grp.push(row('name', 'pen', 'Edit Group Name', esc(g.name)), row('photo', 'cam', 'Change Group Photo', ''), row('desc', 'text', 'Edit Description', esc((g.desc || 'No description').slice(0, 48))));
    if (own) grp.push(row('privacy', g.public ? 'globe' : 'lock', 'Group Privacy', g.public ? 'Anyone can find and join' : 'Invite only', { val: typeLabel(g) }));
    if (inv) grp.push(row('invite', 'link', 'Invite Link Management', g.inv && g.invOn !== false ? 'Link is on' : 'Link is off'));
    if (grp.length) h += sec('Group') + grp.join('');
    const ppl = [];
    if (st) ppl.push(row('members', 'users', 'Manage Members', memberCount(g) + (memberCount(g) === 1 ? ' member' : ' members')));
    if (own) ppl.push(row('aperms', 'shieldOk', 'Admin Permissions', 'What admins can do'), row('mperms', 'userCog', 'Member Permissions', 'What members can do'));
    if (approve) ppl.push(row('requests', 'userAdd', 'Approve Join Requests', g.joinApproval ? 'Approval is on' : 'Approval is off', { badge: reqN || '' }));
    if (ppl.length) h += sec('People') + ppl.join('');
    const mu = mutedHas(activeChatId);
    const chat = [sw('mute', mu ? 'bellOff' : 'bell', 'Mute Notifications', 'Silence this group on this device', mu), row('pins', 'pin', 'Pinned Messages', pins ? pins + ' pinned' : 'Nothing pinned')];
    if (own) chat.push(row('msgperms', 'msg', 'Message Permissions', g.adminOnly ? 'Only admins can send' : 'Everyone can send'), row('mediaperms', 'img', 'Media & File Sharing', 'Photos, links and files'));
    chat.push(row('clear', 'eraser', 'Clear Chat History', 'Delete messages from this chat'));
    h += sec('Chat') + chat.join('');
    h += `<div class="gp-sep"></div>` + row('leave', 'out', 'Leave Group', '', { red: 1, noChev: 1 }) + (own ? row('delete', 'trash', 'Delete Group', 'Owner only. Deletes it for everyone', { red: 1, noChev: 1 }) : '');
    return h;
  }

  /* ---- views ---- */
  function views(g, key){
    const [v, arg] = key.split(':');
    const own = g.owner === me();
    if (v === 'main') return { t: 'Group settings', s: esc(g.name), h: mainHtml(g) };
    if (v === 'name') return { t: 'Group name', s: 'Shown to every member', h: `<label class="gs-f">${ic('pen')}<span><em>Name</em><input data-f="name" maxlength="40" value="${esc(g.name)}" autocomplete="off"></span></label><button class="gs-save" data-save="name">Save</button>` };
    if (v === 'desc') return { t: 'Description', s: 'Tell people what this group is about', h: `<label class="gs-f">${ic('text')}<span><em>Description \u00b7 ${(g.desc || '').length}/200</em><textarea data-f="desc" maxlength="200" rows="4" placeholder="Add description">${esc(g.desc || '')}</textarea></span></label><button class="gs-save" data-save="desc">Save</button>` };
    if (v === 'privacy') return { t: 'Group privacy', s: 'Who can find and join', h:
      opt('type', 0, 'Private', 'Only people with the invite link can join', !g.public) + opt('type', 1, 'Public', 'Anyone can find it by username', !!g.public) +
      (g.public ? `<label class="gs-f">${ic('link')}<span><em>Username</em><input data-f="handle" maxlength="32" value="${esc(g.handle || '')}" placeholder="group_username" autocapitalize="off" autocomplete="off" spellcheck="false"></span></label><button class="gs-save" data-save="handle">Save username</button>` : '') };
    if (v === 'invite') {
      const url = linkOf(g), on = g.invOn !== false;
      return { t: 'Invite link', s: 'Share it to add people', h: url
        ? `<div class="gs-link">${esc(url)}</div><div class="gs-two"><button class="gs-btn" data-do="copylink">${ic('copy')}Copy</button><button class="gs-btn pri" data-do="sharelink">${ic('share')}Share</button></div>` + sw('invOn', 'link', 'Link enabled', 'Turn off to stop new joins by link', on) + `<div class="gp-sep"></div>` + row('resetlink', 'eraser', 'Reset link', 'The old link stops working', { noChev: 1 })
        : empty('link', 'No invite link yet', 'Create one to let people join.') + `<button class="gs-save" data-do="newlink">Create invite link</button>` };
    }
    if (v === 'members') {
      const list = [...(g.users || [])].sort((a, b) => rankOf(g, b) - rankOf(g, a));
      return { t: 'Members', s: memberCount(g) + (memberCount(g) === 1 ? ' member' : ' members'), h: `<div class="gp-list">${list.map(u => person(g, u, { right: above(g, u) ? ic('dots', 'gp-md') : '' })).join('')}</div>` + (staff(g) && (g.banned || []).length ? sec('Banned') + (g.banned || []).map(u => person(g, u, { sub: ' \u00b7 Tap to unban' })).join('') : '') };
    }
    if (v === 'aperms') {
      const ads = (g.admins || []).filter(u => u !== g.owner && (g.users || []).includes(u));
      return { t: 'Admin permissions', s: 'Pick an admin to change what they can do', h: ads.length ? ads.map(u => person(g, u, { right: CHEV, attr: 'data-ap' })).join('') : empty('shieldOk', 'No admins yet', 'Open a member and choose Make admin.') };
    }
    if (v === 'aperm') {
      const p = permOf(g, arg);
      return { t: esc(nameOf(arg)), s: 'Admin permissions', h: PERMS.map(([k, t, s]) => sw('ap:' + k, '', t, s, p[k])).join('') + `<div class="gp-sep"></div>` + row('rmadmin:' + arg, 'ban', 'Remove admin', '', { red: 1, noChev: 1 }) };
    }
    if (v === 'mperms') { const m = mp(g); return { t: 'Member permissions', s: 'What regular members can do', h:
      sw('mp:invite', 'link', 'Share invite link', 'Members can invite others', m.invite) + sw('mp:edit', 'pen', 'Edit own messages', 'Within the edit time limit', m.edit) + sw('mp:delOwn', 'trash', 'Delete own messages', 'Delete for everyone', m.delOwn) }; }
    if (v === 'msgperms') { const slow = +mp(g).slow || 0; return { t: 'Message permissions', s: 'Who can send messages', h:
      opt('send', 1, 'Everyone', 'All members can send messages', !g.adminOnly) + opt('send', 0, 'Only admins', 'Members can read, not write', !!g.adminOnly) +
      sec('Slow mode') + [[0, 'Off'], [10, '10 seconds'], [30, '30 seconds'], [60, '1 minute'], [300, '5 minutes']].map(([s, l]) => opt('slow', s, l, '', slow === s)).join('') }; }
    if (v === 'mediaperms') { const m = mp(g); return { t: 'Media & file sharing', s: 'What members can send', h:
      sw('mp:photos', 'img', 'Photos', 'Members can send photos', m.photos) + sw('mp:links', 'link', 'Links', 'Members can post links', m.links) + sw('', 'file', 'Files & documents', 'Coming soon', false, true) }; }
    if (v === 'requests') {
      const rq = g.requests || [];
      return { t: 'Join requests', s: rq.length ? rq.length + ' waiting' : 'No one is waiting', h: sw('joinApproval', 'userAdd', 'Require approval', 'New members must be accepted', !!g.joinApproval) +
        (rq.length ? sec('Requests') + rq.map(u => person(g, u, { tag: 'div', attr: 'data-u', right: `<span class="gp-rq"><button data-rq="no" data-u="${esc(u)}" aria-label="Decline">${ic('x')}</button><button data-rq="yes" data-u="${esc(u)}" class="ok" aria-label="Approve">${ic('check')}</button></span>` })).join('') : empty('userAdd', 'No requests', g.joinApproval ? 'New requests will show up here.' : 'Turn on approval to review new members.')) };
    }
    if (v === 'pins') {
      const ps = pinsOf(g).slice().reverse(), cp = can(g, 'pin');
      return { t: 'Pinned messages', s: ps.length ? ps.length + ' pinned' : '', h: ps.length ? ps.map(p => `<div class="gp-pin"><button class="gp-pin-t" data-jump="${esc(p.id)}"><b>${esc(nameOf(p.by))}</b><span>${esc(p.text)}</span></button>${cp ? `<button class="gp-pin-x" data-unpin="${esc(p.id)}" aria-label="Unpin">${ic('x')}</button>` : ''}</div>`).join('') : empty('pin', 'Nothing pinned', cp ? 'Press and hold a message, then choose Pin.' : '') };
    }
    if (v === 'clear') return { t: 'Clear chat history', s: 'Choose what to clear', h: row('clearme', 'eraser', 'Clear for me', 'Only on your account', { noChev: 1 }) + (can(g, 'del') ? row('clearall', 'trash', 'Clear for everyone', 'Deletes every message permanently', { red: 1, noChev: 1 }) : '') };
    if (v === 'more') return { t: 'More', s: esc(g.name), h:
      row('pins', 'pin', 'Pinned Messages', pinsOf(g).length ? pinsOf(g).length + ' pinned' : '') + (g.inv && g.invOn !== false && (staff(g) || mp(g).invite) ? row('sharelink', 'link', 'Copy invite link', '', { noChev: 1 }) : '') +
      sw('mute', mutedHas(activeChatId) ? 'bellOff' : 'bell', 'Mute Notifications', '', mutedHas(activeChatId)) + row('clear', 'eraser', 'Clear Chat History', '') + (staff(g) || own ? row('main', 'shield', 'All group settings', '') : '') };
    if (v === 'look') { const cur = APP(activeChatId); return { t: 'Appearance', s: 'Accent colour in this group, on this device', h: ACCENTS.map(([c, l]) => `<button class="gp-row gp-opt${cur === c ? ' on' : ''}" data-acc="${c}"><span class="gp-dot" style="background:${c || 'var(--primary-blue)'}"></span><span class="gp-rt">${l}</span><i class="gp-radio">${cur === c ? ic('check') : ''}</i></button>`).join('') }; }
    return { t: 'Group settings', s: '', h: mainHtml(g) };
  }
  function drawSheet(anim){
    if (!sheet) return;
    const g = curG(); if (!g) return closeSheet();
    const el = sheet.el, body = el.querySelector('.gs-body'), top = el.querySelector('.gs-top');
    const act = document.activeElement;
    if (!anim && act && el.contains(act) && /^(INPUT|TEXTAREA)$/.test(act.tagName) && act.type !== 'checkbox') return;
    const key = sheetState.view, V = views(g, key), sc = el.querySelector('.gs-sheet').scrollTop;
    top.innerHTML = `${key !== 'main' && sheetState.stack.length ? `<button class="gs-back" data-bk="1" aria-label="Back">${ic('back')}</button>` : ''}<div><h3>${V.t}</h3>${V.s ? `<p>${V.s}</p>` : ''}</div>`;
    body.innerHTML = V.h;
    body.classList.remove('gs-in'); if (anim) { void body.offsetWidth; body.classList.add('gs-in'); }
    el.querySelector('.gs-sheet').scrollTop = anim ? 0 : sc;
    const ta = body.querySelector('textarea'); if (ta) ta.style.height = 'auto';
  }

  /* ---- actions ---- */
  async function pickPhoto(){
    const f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*';
    f.onchange = async () => {
      const file = f.files[0]; if (!file) return;
      if (file.size > 5 * 1024 * 1024) return showToast('Photo must be 5 MB or smaller');
      try { const url = await processUploadPhoto(file, 'group_pfps', 760000); await upd(() => ({ photo: url }), 'Photo updated'); }
      catch (e) { console.error(e); showToast('Could not load photo'); }
    };
    f.click();
  }
  async function leaveGroup(){
    const g = curG(), gid = activeChatId; if (!g) return;
    const rest = (g.users || []).filter(x => x !== me()), own = g.owner === me();
    const next = own ? ((g.admins || []).find(a => a !== me() && rest.includes(a)) || rest[0]) : null;
    if (!await ask('Leave group?', own && next ? `You are the owner. ${nameOf(next)} will become the new owner.` : 'You will stop getting messages from this group.', 'Leave')) return;
    try {
      const fs = await F(), ref = doc(db, 'chats', gid);
      if (!rest.length) { await wipeMessages(gid).catch(() => {}); await fs.deleteDoc(ref); }
      else {
        if (own) await fs.updateDoc(ref, { owner: next, admins: fs.arrayUnion(next) });
        await fs.updateDoc(ref, { users: fs.arrayRemove(me()), ['participants.' + me()]: false, admins: fs.arrayRemove(me()) });
      }
      closeAll(); $('btnChatBack').click(); showToast('You left the group');
    } catch (e) { console.error(e); showToast('Could not leave group'); }
  }
  async function deleteGroup(){
    const g = curG(), gid = activeChatId; if (!g || g.owner !== me()) return;
    if (!await ask('Delete group?', 'This removes the group and all its messages for everyone. This cannot be undone.', 'Delete')) return;
    try { const fs = await F(); closeAll(); $('btnChatBack').click(); await wipeMessages(gid).catch(() => {}); await fs.deleteDoc(doc(db, 'chats', gid)); showToast('Group deleted'); }
    catch (e) { console.error(e); showToast('Could not delete group'); }
  }
  function clearForMe(){
    const gid = activeChatId, set = hiddenSet(gid); (msgCache.get(gid) || []).forEach(i => set.add(i.id));
    saveHidden(gid, set); renderMessages(gid, msgCache.get(gid) || []); showToast('Chat cleared for you'); closeSheet();
  }
  async function clearForAll(){
    const gid = activeChatId; if (!can(curG(), 'del')) return;
    if (!await ask('Clear for everyone?', 'Every message will be deleted permanently for all members.', 'Clear')) return;
    try { await wipeMessages(gid); await upd(() => ({ lastMsg: '', pins: [] })); showToast('Chat cleared'); closeSheet(); }
    catch (e) { console.error(e); showToast('Could not clear chat'); }
  }
  function shareLink(){
    const g = curG(), url = g && linkOf(g); if (!url) return showToast('No invite link yet');
    if (navigator.share) navigator.share({ title: g.name, url }).catch(() => {}); else copyText2(url).then(() => showToast('Link copied'));
  }
  async function saveField(k){
    const g = curG(), el = sheet && sheet.el.querySelector('[data-f="' + k + '"]'); if (!g || !el) return;
    let v = el.value.trim();
    if (k === 'name') { if (!v) return showToast('Name cannot be empty'); if (v === g.name) return back(); }
    if (k === 'desc') v = v.slice(0, 200);
    if (k === 'handle') {
      v = v.replace(/^@/, '').toLowerCase();
      if (!/^[a-z0-9_]{4,32}$/.test(v)) return showToast('Use 4-32 letters, numbers or _');
      try { const fs = await F(); const q = await fs.getDocs(fs.query(fs.collection(db, 'chats'), fs.where('isGroup', '==', true), fs.where('public', '==', true), fs.where('handle', '==', v))); if (q.docs.some(d => d.id !== activeChatId)) return showToast('Username is already taken'); }
      catch (e) { console.error(e); return showToast('Could not check username'); }
    }
    if (await upd(() => ({ [k]: v }), 'Saved') && k !== 'handle') back();
  }
  async function handle(e){
    const g = curG(); if (!g) return;
    const t = e.target;
    let b;
    if ((b = t.closest('[data-go]'))) {
      const v = b.dataset.go;
      if (v === 'photo') return pickPhoto();
      if (v === 'leave') return leaveGroup();
      if (v === 'delete') return deleteGroup();
      if (v === 'clearme') return clearForMe();
      if (v === 'clearall') return clearForAll();
      if (v === 'sharelink') return shareLink();
      if (v === 'resetlink') { if (await ask('Reset link?', 'The current link stops working. Anyone who has it will need the new one.', 'Reset')) upd(() => ({ inv: token(), invOn: true }), 'New link created'); return; }
      if (v.startsWith('rmadmin:')) { const u = v.slice(8); if (await upd(fs => ({ admins: fs.arrayRemove(u) }), 'Admin removed')) back(); return; }
      if (v === 'main') { sheetState.stack = []; sheetState.view = 'main'; return drawSheet(true); }
      return go(v);
    }
    if ((b = t.closest('[data-do]'))) {
      const a = b.dataset.do;
      if (a === 'copylink') { copyText2(linkOf(g)).then(() => showToast('Link copied')); return; }
      if (a === 'sharelink') return shareLink();
      if (a === 'newlink') return void upd(() => ({ inv: token(), invOn: true }), 'Invite link created');
    }
    if ((b = t.closest('[data-save]'))) return saveField(b.dataset.save);
    if ((b = t.closest('[data-opt]'))) {
      const k = b.dataset.opt, v = Number(b.dataset.v);
      if (k === 'type') { if (!!v === !!g.public) return; return void upd(() => ({ public: !!v }), 'Saved'); }
      if (k === 'send') return void upd(() => ({ adminOnly: !v }), 'Saved');
      if (k === 'slow') return void upd(() => ({ 'mp.slow': v }), 'Saved');
    }
    if ((b = t.closest('[data-acc]'))) { try { b.dataset.acc ? localStorage.setItem('yuki_gapp:' + activeChatId, b.dataset.acc) : localStorage.removeItem('yuki_gapp:' + activeChatId); } catch (x) {} applyAccent(activeChatId); drawSheet(); drawPage(); return; }
    if ((b = t.closest('[data-mem]'))) return memberSheet(b.dataset.mem);
    if ((b = t.closest('[data-ap]'))) return go('aperm:' + b.dataset.ap);
    if ((b = t.closest('[data-rq]'))) {
      const u = b.dataset.u, yes = b.dataset.rq === 'yes';
      if (!can(g, 'approve')) return;
      return void upd(fs => ({ requests: fs.arrayRemove(u), ...(yes ? { users: fs.arrayUnion(u), ['participants.' + u]: true } : {}) }), yes ? 'Approved' : 'Declined');
    }
    if ((b = t.closest('[data-jump]'))) { closeSheet(); closePage(); setTab('chat'); setTimeout(() => jumpTo(b.dataset.jump), 120); return; }
    if ((b = t.closest('[data-unpin]'))) { const id = b.dataset.unpin; return void upd(() => ({ pins: pinsOf(g).filter(p => p.id !== id) }), 'Unpinned'); }
  }
  function onChange(e){
    const g = curG(), t = e.target; if (!g || !t.dataset.sw) return;
    const k = t.dataset.sw, on = t.checked;
    if (k === 'mute') { const l = getMutedList(), id = activeChatId; saveCardList('muted', on ? [...new Set([...l, id])] : l.filter(x => x !== id)); showToast(on ? 'Group muted' : 'Group unmuted'); window.__yRenderGroups(); drawSheet(); drawPage(); drawPane(); return; }
    const done = ok => { if (!ok) t.checked = !on; };
    if (k === 'invOn') return void upd(() => ({ invOn: on }), on ? 'Link turned on' : 'Link turned off').then(done);
    if (k === 'joinApproval') return void upd(() => ({ joinApproval: on }), 'Saved').then(done);
    if (k.startsWith('mp:')) return void upd(() => ({ ['mp.' + k.slice(3)]: on }), 'Saved').then(done);
    if (k.startsWith('ap:')) { const u = sheetState.view.split(':')[1], next = { ...permOf(g, u), [k.slice(3)]: on }; return void upd(() => ({ ['perms.' + u]: next }), 'Saved').then(done); }
  }
  function onInput(e){
    const t = e.target;
    if (t.tagName === 'TEXTAREA') { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }
    if (t.dataset.f === 'desc') { const em = t.closest('label')?.querySelector('em'); if (em) em.textContent = 'Description \u00b7 ' + t.value.length + '/200'; }
  }

  /* ---- member action sheet ---- */
  let pop = null;
  const closePop = () => { if (!pop) return; const p = pop; pop = null; p.classList.remove('on'); setTimeout(() => p.remove(), 300); };
  function memberSheet(u){
    const g = curG(); if (!g) return;
    const acts = window.__yMemberActs(u), p = profOf(u);
    closePop();
    pop = document.createElement('div'); pop.className = 'gs-wrap gs-pop';
    pop.innerHTML = `<div class="gs-scrim"></div><div class="gs-sheet"><div class="gs-handle"></div><div class="gs-ph"><span class="gp-ma lg" data-role="${rankOf(g, u)}" style="background:${getAvColor(p.username || nameOf(u))}">${avatarInner(p, nameOf(u))}</span><div><b>${esc(nameOf(u))}</b><small>${p.username ? '@' + esc(p.username) : ''}</small></div></div>
      <button class="gp-row" data-a="profile">${ic('user')}<span class="gp-rt">View profile</span></button>
      ${u !== me() && !(g.banned || []).includes(u) ? `<button class="gp-row" data-a="msg">${ic('msg')}<span class="gp-rt">Send message</span></button>` : ''}
      ${acts.map(a => `<button class="gp-row${a[2] ? ' red' : ''}" data-a="${a[0]}">${ic(a[0] === 'ban' || a[0] === 'kick' ? 'ban' : a[0].startsWith('t') || a[0] === 'untime' ? 'clock' : 'shieldOk')}<span class="gp-rt">${a[1]}</span></button>`).join('')}</div>`;
    pop.addEventListener('click', ev => {
      if (ev.target.classList.contains('gs-scrim')) return closePop();
      const b = ev.target.closest('[data-a]'); if (!b) return;
      const a = b.dataset.a; closePop();
      if (a === 'profile') window.__yProfile(u);
      else if (a === 'msg') { closeAll(); openChatView(u, profOf(u)); }
      else window.__yMemberDo(a, u);
    });
    appShell.appendChild(pop); requestAnimationFrame(() => requestAnimationFrame(() => pop && pop.classList.add('on')));
  }

  /* ============ group profile page ============ */
  let page = null;
  function closePage(){ if (!page) return; const p = page; page = null; p.classList.add('out'); setTimeout(() => p.remove(), 280); }
  function closeAll(){ closeSheet(); closePop(); closePage(); document.querySelectorAll('.gs-cf').forEach(x => x.remove()); }
  function pageHtml(g){
    const own = g.owner === me(), cb = g.createdBy || g.owner, cp = profOf(cb), cn = nameOf(cb), ap = APP(activeChatId), mu = mutedHas(activeChatId);
    const act = (a, icon, l) => `<button class="gp-act" data-pa="${a}"><span>${ic(icon)}</span>${l}</button>`;
    const canShare = !!g.inv && g.invOn !== false && (staff(g) || mp(g).invite) || (g.public && !!g.handle);
    return `<div class="gp-bar"><button class="gp-circ" data-pa="back" aria-label="Back">${ic('back')}</button><button class="gp-circ" data-pa="settings" aria-label="Group settings">${ic('dots')}</button></div>
    <div class="gp-scroll"><div class="gp-hero">
      <div class="gp-ava${can(g, 'info') ? ' edit' : ''}" ${can(g, 'info') ? 'data-pa="photo"' : ''} style="background:${g.photo ? 'transparent' : getAvColor(g.name)}">${gImg(g)}${can(g, 'info') ? `<span class="gp-cam">${ic('cam')}</span>` : ''}</div>
      <h1 class="gp-name">${esc(g.name)}</h1>
      <div class="gp-meta">${memberCount(g)} ${memberCount(g) === 1 ? 'member' : 'members'} \u2022 ${typeLabel(g)}</div>
      ${g.desc ? `<p class="gp-desc">${esc(g.desc)}</p>` : can(g, 'info') ? `<button class="gp-add" data-pa="desc">Add description</button>` : ''}
      <div class="gp-acts">${act('search', 'search', 'Search')}${canShare ? act('share', 'share', 'Share') : ''}${act('more', 'dots', 'More')}</div>
    </div>
    <div class="gp-list gp-lines">
      <button class="gp-row" data-pa="members">${ic('users')}<span class="gp-rt">Members</span><span class="gp-rv">${memberCount(g)}</span>${CHEV}</button>
      <label class="gp-row gp-swr">${ic(mu ? 'bellOff' : 'bell')}<span class="gp-rt">Notifications</span><input type="checkbox" class="gp-sw" data-pa-sw="mute" ${mu ? '' : 'checked'}><i class="gp-sw-ui"></i></label>
      <button class="gp-row" data-pa="look">${ic('palette')}<span class="gp-rt">Appearance</span><span class="gp-rv">${esc((ACCENTS.find(a => a[0] === ap) || ACCENTS[0])[1])}</span>${CHEV}</button>
    </div>
    <div class="gp-list gp-lines gp-top-line">
      <button class="gp-row gp-by" data-pa="creator"><span class="gp-ma" style="background:${getAvColor(cp.username || cn)}">${avatarInner(cp, cn)}</span><span class="gp-rt"><small>Created by</small>${esc(cn)}</span>${CHEV}</button>
    </div>
    <button class="gp-leave" data-pa="leave">${ic('out')}<span>Leave Group</span></button></div>`;
  }
  function drawPage(){
    if (!page) return; const g = curG(); if (!g) return closePage();
    const sc = page.querySelector('.gp-scroll'), y = sc ? sc.scrollTop : 0;
    page.innerHTML = pageHtml(g);
    const n = page.querySelector('.gp-scroll'); if (n) n.scrollTop = y;
  }
  function openPage(){
    const g = curG(); if (!g) return;
    closeAll();
    page = document.createElement('div'); page.className = 'gp-page';
    page.addEventListener('click', e => {
      const sw = e.target.closest('[data-pa-sw]'); if (sw) return;
      const b = e.target.closest('[data-pa]'); if (!b) return;
      const a = b.dataset.pa, g2 = curG(); if (!g2) return;
      if (a === 'back') return closePage();
      if (a === 'settings') return openSettings('main');
      if (a === 'more') return openSettings('more');
      if (a === 'look') return openSettings('look');
      if (a === 'desc') return openSettings('desc');
      if (a === 'photo') return pickPhoto();
      if (a === 'leave') return leaveGroup();
      if (a === 'share') return shareLink();
      if (a === 'members') { closePage(); return setTab('members'); }
      if (a === 'search') { closePage(); setTab('chat'); return setTimeout(() => startSearch(), 160); }
      if (a === 'creator') { const u = g2.createdBy || g2.owner; if (u) window.__yProfile(u); }
    });
    page.addEventListener('change', e => {
      const t = e.target; if (t.dataset.paSw !== 'mute') return;
      const l = getMutedList(), id = activeChatId, on = !t.checked;
      saveCardList('muted', on ? [...new Set([...l, id])] : l.filter(x => x !== id)); showToast(on ? 'Group muted' : 'Notifications on'); window.__yRenderGroups();
    });
    appShell.appendChild(page); drawPage();
    prof([...(g.users || []), g.createdBy || g.owner].filter(Boolean)).then(() => { drawPage(); });
  }

  /* ============ chat screen: tabs, panes, pinned bar, search ============ */
  const scr = $('screenChat'), hdr = scr && scr.querySelector('.chat-top-header');
  let sub = null, pane = null, tab = 'chat', sbar = null, sHits = [], sIdx = 0;
  if (scr && hdr) {
    sub = document.createElement('div'); sub.className = 'gp-sub';
    sub.innerHTML = `<div class="gp-tabs" role="tablist">${['chat', 'media', 'members', 'settings'].map(k => `<button role="tab" data-tab="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}<i class="gp-tab-ind"></i></div><div class="gp-pinbar" hidden><button class="gp-pin-main" data-pin="jump">${ic('pin')}<span><b>Pinned Message</b><em></em></span></button><button class="gp-pin-all" data-pin="all" aria-label="All pinned messages">${ic('chev')}</button></div>`;
    hdr.after(sub);
    const sb = document.createElement('button'); sb.className = 'action-btn-circle gp-hs'; sb.id = 'gpHdrSearch'; sb.setAttribute('aria-label', 'Search in group'); sb.innerHTML = ic('search');
    $('btnChatSettingsGear')?.before(sb);
    sb.addEventListener('click', e => { e.stopPropagation(); setTab('chat'); startSearch(); });
    const emptyEl = document.createElement('div'); emptyEl.className = 'gp-empty'; emptyEl.id = 'gpEmpty';
    emptyEl.innerHTML = `<svg viewBox="0 0 120 96" aria-hidden="true"><g stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"><path class="a" d="M20 14h46a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H42l-14 12V52h-8a8 8 0 0 1-8-8V22a8 8 0 0 1 8-8z"/><path d="M28 27h30M28 37h20" /><path class="b" d="M62 46h32a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8h-4v10L78 78H62a8 8 0 0 1-8-8V54a8 8 0 0 1 8-8z"/><path d="M69 62h.01M78 62h.01M87 62h.01" stroke-width="3"/></g></svg><h4>No messages yet</h4><p>Be the first to send a message in this group.</p>`;
    scr.appendChild(emptyEl);
    sub.addEventListener('click', e => {
      const t = e.target.closest('[data-tab]'); if (t) return setTab(t.dataset.tab);
      const p = e.target.closest('[data-pin]'); if (!p) return;
      const g = curG(); if (!g) return; const list = pinsOf(g);
      if (p.dataset.pin === 'all' || !list.length) return openSettings('pins');
      if (!jumpTo(list[list.length - 1].id)) openSettings('pins');
    });
    if (window.ResizeObserver) new ResizeObserver(() => scr.style.setProperty('--gp-sub-h', sub.offsetHeight + 'px')).observe(sub);
  }
  function placeInd(){
    const t = sub && sub.querySelector(`[data-tab="${tab}"]`), ind = sub && sub.querySelector('.gp-tab-ind'); if (!t || !ind) return;
    ind.style.width = t.offsetWidth + 'px'; ind.style.transform = `translateX(${t.offsetLeft}px)`;
    sub.querySelectorAll('[data-tab]').forEach(b => { b.classList.toggle('on', b === t); b.setAttribute('aria-selected', b === t); });
  }
  function setTab(k){
    tab = k; endSearch(); placeInd(); scr.dataset.gpTab = k;
    if (k === 'chat') { if (pane) { const p = pane; pane = null; p.classList.remove('in'); setTimeout(() => p.remove(), 220); } return; }
    if (!pane) { pane = document.createElement('div'); pane.className = 'gp-pane'; pane.addEventListener('click', paneClick); pane.addEventListener('change', onChange); scr.appendChild(pane); requestAnimationFrame(() => pane && pane.classList.add('in')); }
    pane.dataset.k = k; drawPane(true);
    if (k === 'members') { const g = curG(); g && prof(g.users || []).then(drawPane); }
  }
  function paneClick(e){
    const g = curG(); if (!g) return;
    const m = e.target.closest('[data-mem]'); if (m) return memberSheet(m.dataset.mem);
    const q = e.target.closest('[data-go]'); if (q) { const v = q.dataset.go; if (v === 'leave') return leaveGroup(); if (v === 'delete') return deleteGroup(); if (v === 'photo') return pickPhoto(); if (v === 'clearme') return clearForMe(); return openSettings(v); }
    const ph = e.target.closest('[data-ph]'); if (ph) return photoView(ph.dataset.ph);
    const lk = e.target.closest('[data-lk]'); if (lk) return void window.open(lk.dataset.lk, '_blank', 'noopener');
    const mt = e.target.closest('[data-mt]'); if (mt) { mediaTab = mt.dataset.mt; return drawPane(); }
    const jp = e.target.closest('[data-pa2]'); if (jp) { const a = jp.dataset.pa2; if (a === 'invite') return openSettings('invite'); if (a === 'share') return shareLink(); if (a === 'requests') return openSettings('requests'); }
  }
  let mediaTab = 'photos';
  const URL_RE = /\bhttps?:\/\/[^\s<>"']+/gi;
  function mediaHtml(){
    const items = (msgCache.get(activeChatId) || []).filter(i => i.msg && !i.msg.deleted && !hiddenSet(activeChatId).has(i.id));
    const photos = items.filter(i => i.msg.img && /^data:image\//.test(i.msg.img)).reverse();
    const links = []; items.forEach(i => { (String(i.msg.text || '').match(URL_RE) || []).forEach(u => links.push({ u: u.replace(/[.,)]+$/, ''), by: i.msg.by })); }); links.reverse();
    const seg = `<div class="gp-seg"><button data-mt="photos" class="${mediaTab === 'photos' ? 'on' : ''}">Photos <em>${photos.length}</em></button><button data-mt="links" class="${mediaTab === 'links' ? 'on' : ''}">Links <em>${links.length}</em></button></div>`;
    if (mediaTab === 'photos') return seg + (photos.length ? `<div class="gp-grid">${photos.map(i => `<button class="gp-th" data-ph="${esc(i.id)}"><img src="${i.msg.img}" alt="" loading="lazy"></button>`).join('')}</div>` : empty('img', 'No media yet', 'Photos shared in this group appear here.'));
    return seg + (links.length ? links.map(l => `<button class="gp-row" data-lk="${esc(l.u)}">${ic('link')}<span class="gp-rt">${esc(l.u.replace(/^https?:\/\//, '').slice(0, 60))}<small>Shared by ${esc(nameOf(l.by))}</small></span></button>`).join('') : empty('link', 'No links yet', 'Links shared in this group appear here.'));
  }
  function photoView(id){
    const it = (msgCache.get(activeChatId) || []).find(i => i.id === id); if (!it || !it.msg.img) return;
    const ov = document.createElement('div'); ov.id = 'photoView'; const big = new Image(); big.src = it.msg.img; ov.append(big); ov.onclick = () => ov.remove(); document.body.append(ov);
  }
  function membersPaneHtml(g){
    const list = [...(g.users || [])].sort((a, b) => rankOf(g, b) - rankOf(g, a) || nameOf(a).localeCompare(nameOf(b)));
    const reqN = (g.requests || []).length;
    let h = '';
    if (can(g, 'approve') && reqN) h += `<button class="gp-row" data-pa2="requests">${ic('userAdd')}<span class="gp-rt">Join requests<small>${reqN} waiting for approval</small></span><em class="gp-badge">${reqN}</em>${CHEV}</button>`;
    const inv = g.inv && g.invOn !== false && (staff(g) || mp(g).invite);
    if (inv) h += `<button class="gp-row" data-pa2="share">${ic('userAdd')}<span class="gp-rt">Invite people<small>Share the invite link</small></span>${CHEV}</button>`;
    h += sec(memberCount(g) + (memberCount(g) === 1 ? ' member' : ' members')) + `<div class="gp-list">${list.map(u => person(g, u, { right: above(g, u) ? ic('dots', 'gp-md') : '' })).join('')}</div>`;
    if (staff(g) && (g.banned || []).length) h += sec('Banned') + (g.banned || []).map(u => person(g, u, { sub: ' \u00b7 Tap to unban' })).join('');
    return h;
  }
  function drawPane(first){
    if (!pane) return; const g = curG(); if (!g) return;
    const k = pane.dataset.k, y = pane.scrollTop;
    pane.innerHTML = `<div class="gp-pane-in">${k === 'media' ? mediaHtml() : k === 'members' ? membersPaneHtml(g) : mainHtml(g)}</div>`;
    pane.scrollTop = first ? 0 : y;
  }
  function drawBar(){
    const g = curG(); if (!sub) return;
    const bar = sub.querySelector('.gp-pinbar'), list = g ? pinsOf(g) : [];
    bar.hidden = !list.length;
    if (list.length) { const last = list[list.length - 1]; bar.querySelector('em').textContent = last.text || ''; bar.querySelector('b').textContent = list.length > 1 ? 'Pinned Message \u00b7 ' + list.length : 'Pinned Message'; }
    sub.classList.toggle('has-pin', !!list.length);
  }
  function hdrInfo(g){
    $('chatHeaderTitle').textContent = g.name;
    $('chatHeaderSubtitle').textContent = memberCount(g) + (memberCount(g) === 1 ? ' member' : ' members') + ' \u2022 ' + typeLabel(g);
    hdrAv(g);
  }

  /* ---- search inside the group chat ---- */
  function startSearch(){
    if (sbar) { sbar.querySelector('input').focus(); return; }
    sbar = document.createElement('div'); sbar.className = 'gp-sbar';
    sbar.innerHTML = `<button class="gp-circ" data-s="close" aria-label="Close search">${ic('back')}</button><input type="text" placeholder="Search in group" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"><span class="gp-sc"></span><button class="gp-circ" data-s="up" aria-label="Previous">${ic('up')}</button><button class="gp-circ" data-s="down" aria-label="Next">${ic('down')}</button>`;
    hdr.appendChild(sbar); requestAnimationFrame(() => sbar && sbar.classList.add('on'));
    const inp = sbar.querySelector('input'); inp.focus();
    inp.addEventListener('input', runSearch);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); stepSearch(e.shiftKey ? -1 : 1); } });
    sbar.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; const a = b.dataset.s; if (a === 'close') endSearch(); else stepSearch(a === 'up' ? -1 : 1); });
  }
  function clearHits(){ msgsBox.querySelectorAll('.gp-hit,.gp-hit-cur').forEach(r => r.classList.remove('gp-hit', 'gp-hit-cur')); sHits = []; }
  function runSearch(){
    clearHits(); const q = sbar.querySelector('input').value.trim().toLowerCase(), sc = sbar.querySelector('.gp-sc');
    if (!q) { sc.textContent = ''; return; }
    sHits = [...msgsBox.querySelectorAll('.chat-message-row')].filter(r => (r.querySelector('.msg-text')?.textContent || '').toLowerCase().includes(q));
    sHits.forEach(r => r.classList.add('gp-hit'));
    sIdx = sHits.length - 1; showHit();
  }
  function showHit(){
    const sc = sbar && sbar.querySelector('.gp-sc'); if (!sc) return;
    msgsBox.querySelectorAll('.gp-hit-cur').forEach(r => r.classList.remove('gp-hit-cur'));
    if (!sHits.length) { sc.textContent = sbar.querySelector('input').value.trim() ? 'None' : ''; return; }
    const r = sHits[sIdx]; r.classList.add('gp-hit-cur'); r.scrollIntoView({ block: 'center', behavior: 'smooth' });
    sc.textContent = (sIdx + 1) + '/' + sHits.length;
  }
  function stepSearch(d){ if (!sHits.length) return; sIdx = (sIdx + d + sHits.length) % sHits.length; showHit(); }
  function endSearch(){ if (!sbar) return; clearHits(); const s = sbar; sbar = null; s.classList.remove('on'); setTimeout(() => s.remove(), 220); }

  /* ============ open / close a group chat ============ */
  function openGroup(gid){
    const g = (window.__yGroups || []).find(x => x.id === gid); if (!g || !currentUser) return;
    window.__yGroupLeave();
    _seenMarkKey = ''; setChannelComposer(false); cancelComposerMode(); stopChatListeners();
    chatSettleAt = appShell.classList.contains('in-chat') ? 0 : Date.now() + 300;
    appShell.classList.add('in-chat');
    activePeer = { uid: gid, isGroup: true, username: 'group', display: g.data.name, group: g.data };
    activeChatId = gid;
    scr.classList.add('grp-chat'); tab = 'chat'; scr.dataset.gpTab = 'chat'; applyAccent(gid);
    hdrInfo(g.data); drawBar(); composer(g.data); requestAnimationFrame(placeInd);
    $('searchInput').value = ''; $('searchResultsView').classList.remove('active');
    prof(g.data.users || []).then(() => { if (activeChatId === gid) subscribeToMessages(gid); });
    unsubscribeChatMeta = onSnapshot(doc(db, 'chats', gid), s => {
      if (activeChatId !== gid) return;
      const d = s.data();
      if (!s.exists() || !(d.users || []).includes(me())) { closeAll(); $('btnChatBack').click(); showToast(s.exists() ? 'You are no longer in this group' : 'This group was deleted'); return; }
      activePeer.group = d; activePeer.display = d.name;
      hdrInfo(d); composer(d); drawBar(); window.__yGroupChanged();
      prof([...(d.users || []), ...(d.requests || []), ...(d.banned || [])]).then(() => { if (activeChatId === gid) { paint(); window.__yGroupChanged(); } });
      if (d.unread && d.unread[me()] > 0) setDoc(doc(db, 'chats', gid), { unread: { [me()]: 0 } }, { merge: true }).catch(() => {});
    });
    setDoc(doc(db, 'chats', gid), { unread: { [me()]: 0 } }, { merge: true }).catch(() => {});
  }
  window.__yGroupChanged = () => { drawPage(); drawSheet(); drawPane(); paint(); };
  window.__yGroupLeave = () => {
    if (!scr || !scr.classList.contains('grp-chat')) return;
    closeAll(); endSearch(); setTab('chat'); scr.classList.remove('grp-chat'); delete scr.dataset.gpTab; applyAccent('');
    const ci = document.querySelector('.composer-inner'); if (ci) ci.style.display = '';
    const pb = $('btnUpdatePhoto'); if (pb) pb.hidden = true;
  };
  $('btnOpenContactDetails')?.addEventListener('click', e => { if (activePeer && activePeer.isGroup) { e.stopImmediatePropagation(); e.preventDefault(); openPage(); } }, true);
  $('btnChatBack')?.addEventListener('click', () => window.__yGroupLeave(), true);
  window.addEventListener('resize', () => requestAnimationFrame(placeInd));

  /* ---- group-aware message rows (colours, roles, names) ---- */
  const mbox = $('messagesContainer');
  const paint = () => {
    const isG = !!(activePeer && activePeer.isGroup);
    if (!mbox) return;
    mbox.querySelectorAll('.chat-message-row').forEach(r => {
      r.classList.toggle('grp-uc', isG); if (!isG) return;
      const name = r.querySelector('.dc-name-t')?.textContent || '';
      const key = r.classList.contains('is-mine') ? me() || name : name;
      let h = 0; for (const c of key) h = (h * 31 + c.codePointAt(0)) >>> 0;
      r.dataset.uc = h % 6;
      const av = r.querySelector('.msg-avatar'), by = r.dataset.by;
      if (av) {
        av.dataset.role = window.__yRole(by);
        const pr = by === me() ? currentProfile : profileCache.get(by);
        if (pr) {
          const k2 = (pr.photoURL || '') + '|' + (pr.display || pr.username || '');
          if (av.dataset.pk !== k2) {
            av.dataset.pk = k2; const nm = pr.display || pr.username || 'Member';
            av.innerHTML = avatarInner(pr, nm); av.style.background = getAvColor(pr.username || nm);
            if (by !== me()) { const t = r.querySelector('.msg-sender-name'); if (t) t.textContent = nm; }
          }
        }
      }
    });
    if (isG) {
      scr.classList.toggle('gp-is-empty', !!$('emptyMsgHint'));
      if (pane && pane.dataset.k === 'media') { clearTimeout(paint.t); paint.t = setTimeout(drawPane, 120); }
    }
  };
  if (mbox) new MutationObserver(paint).observe(mbox, { childList: true, subtree: true });
  $('btnChatSettingsGear')?.addEventListener('click', () => {
    const isG = !!(activePeer && activePeer.isGroup), danger = $('btnContextBlock')?.closest('.settings-card');
    if (danger) danger.style.display = isG ? 'none' : '';
  });

  /* ============ create / join / invite links ============ */
  async function waitFor(gid){ for (let i = 0; i < 30 && !(window.__yGroups || []).some(x => x.id === gid); i++) await new Promise(r => setTimeout(r, 150)); return (window.__yGroups || []).some(x => x.id === gid); }
  window.__yCreateGroup = () => {
    if (!currentUser) return showToast('Please sign in first');
    const el = document.createElement('div'); el.className = 'gs-wrap';
    let pub = false;
    el.innerHTML = `<div class="gs-scrim"></div><div class="gs-sheet"><div class="gs-handle"></div><button class="gs-x" data-x="1" aria-label="Close">${ic('x')}</button>
      <div class="gs-top"><div><h3>New group</h3><p>Create a space to chat with people</p></div></div><div class="gs-body gs-in">
      <label class="gs-f">${ic('users')}<span><em>Group name</em><input data-c="name" maxlength="40" placeholder="Group name" autocomplete="off"></span></label>
      <label class="gs-f">${ic('text')}<span><em>Description (optional)</em><textarea data-c="desc" maxlength="200" rows="2" placeholder="What is this group about?"></textarea></span></label>
      <div class="gp-seg gs-seg"><button data-pt="0" class="on">${ic('lock')}Private</button><button data-pt="1">${ic('globe')}Public</button></div>
      <p class="gs-hint" data-hint>Only people with the invite link can join.</p>
      <label class="gs-f" data-h hidden>${ic('link')}<span><em>Username</em><input data-c="handle" maxlength="32" placeholder="group_username" autocapitalize="off" autocomplete="off" spellcheck="false"></span></label>
      <button class="gs-save" data-create>Create group</button></div></div>`;
    const close = () => { el.classList.remove('on'); setTimeout(() => el.remove(), 480); };
    el.addEventListener('click', async e => {
      if (e.target.classList.contains('gs-scrim') || e.target.closest('[data-x]')) return close();
      const pt = e.target.closest('[data-pt]');
      if (pt) { pub = pt.dataset.pt === '1'; el.querySelectorAll('[data-pt]').forEach(b => b.classList.toggle('on', b === pt)); el.querySelector('[data-h]').hidden = !pub; el.querySelector('[data-hint]').textContent = pub ? 'Anyone can find it by username and join.' : 'Only people with the invite link can join.'; return; }
      if (!e.target.closest('[data-create]')) return;
      const btn = e.target.closest('[data-create]'), v = k => el.querySelector(`[data-c="${k}"]`).value.trim();
      const name = v('name'), desc = v('desc').slice(0, 200), handle = v('handle').replace(/^@/, '').toLowerCase();
      if (!name) return showToast('Enter a group name');
      if (pub && handle && !/^[a-z0-9_]{4,32}$/.test(handle)) return showToast('Username: 4-32 letters, numbers or _');
      btn.disabled = true; btn.textContent = 'Creating...';
      try {
        const fs = await F(), u = currentUser.uid;
        if (pub && handle) { const q = await fs.getDocs(fs.query(fs.collection(db, 'chats'), fs.where('isGroup', '==', true), fs.where('public', '==', true), fs.where('handle', '==', handle))); if (q.docs.length) { btn.disabled = false; btn.textContent = 'Create group'; return showToast('Username is already taken'); } }
        const ref = await fs.addDoc(fs.collection(db, 'chats'), {
          isGroup: true, name, desc, owner: u, createdBy: u, admins: [u], users: [u], participants: { [u]: true },
          public: pub, ...(pub && handle ? { handle } : {}), adminOnly: false, joinApproval: false, requests: [], banned: [], perms: {}, mp: {},
          inv: token(), invOn: true, pins: [{ id: 'welcome', by: u, text: 'Welcome to ' + name + '!' }],
          createdAt: fs.serverTimestamp(), touchAt: fs.serverTimestamp(), lastMsg: 'Group created', lastMsgAt: fs.serverTimestamp(), unread: { [u]: 0 }
        });
        close(); showToast('Group created');
        if (await waitFor(ref.id)) { document.querySelector('.inbox-tab[data-tab="0"]')?.click(); openGroup(ref.id); }
      } catch (err) { console.error(err); btn.disabled = false; btn.textContent = 'Create group'; showToast(err && err.code === 'permission-denied' ? 'Not allowed. Check Firestore rules' : 'Could not create group'); }
    });
    appShell.appendChild(el); requestAnimationFrame(() => requestAnimationFrame(() => { el.classList.add('on'); el.querySelector('[data-c="name"]').focus({ preventScroll: true }); }));
  };
  window.__yJoinGroup = async (id, g, done) => {
    if (!currentUser) return showToast('Please sign in first');
    const u = currentUser.uid;
    try {
      const fs = await F();
      if (!g) { const s = await fs.getDoc(fs.doc(db, 'chats', id)); if (!s.exists()) return showToast('Group not found'); g = s.data(); }
      if (!g.isGroup) return showToast('Group not found');
      if ((g.banned || []).includes(u)) return showToast('You cannot join this group');
      if ((g.users || []).includes(u)) { done && done(); return openGroup(id); }
      if (g.joinApproval) {
        if ((g.requests || []).includes(u)) return showToast('Request already sent');
        await fs.updateDoc(fs.doc(db, 'chats', id), { requests: fs.arrayUnion(u) });
        done && done(); return showToast('Request sent. Wait for an admin to approve');
      }
      await fs.updateDoc(fs.doc(db, 'chats', id), { users: fs.arrayUnion(u), ['participants.' + u]: true });
      done && done(); showToast('Joined ' + (g.name || 'group'));
      if (await waitFor(id)) openGroup(id);
    } catch (e) { console.error(e); showToast(e && e.code === 'permission-denied' ? 'Not allowed. Check Firestore rules' : 'Could not join'); }
  };
  async function byInvite(code){
    const fs = await F();
    const q = await fs.getDocs(fs.query(fs.collection(db, 'chats'), fs.where('inv', '==', code), fs.limit(1)));
    const d = q.docs[0]; if (!d) return null;
    const g = d.data(); return g.isGroup && g.invOn !== false ? { id: d.id, g } : { id: d.id, g, off: true };
  }
  window.__yInviteLookup = byInvite;
  async function openInvite(){
    let want = null; try { want = JSON.parse(localStorage.getItem('yk_open_group')); } catch (e) {}
    if (!want || !want.c || openInvite.busy) return;
    if (Date.now() - want.t > 30 * 60 * 1000) return localStorage.removeItem('yk_open_group');
    openInvite.busy = true;
    try {
      for (let i = 0; i < 100 && !(currentUser && currentProfile); i++) await new Promise(r => setTimeout(r, 200));
      if (!currentUser) return;
      for (let i = 0; i < 40 && document.documentElement.classList.contains('app-booting'); i++) await new Promise(r => setTimeout(r, 150));
      localStorage.removeItem('yk_open_group');
      const r = await byInvite(String(want.c));
      if (!r || r.off) return showToast(r ? 'This invite link is turned off' : 'Invite link is not valid');
      if ((r.g.users || []).includes(currentUser.uid)) { await waitFor(r.id); return openGroup(r.id); }
      if ((r.g.banned || []).includes(currentUser.uid)) return showToast('You cannot join this group');
      const el = document.createElement('div'); el.className = 'gs-wrap';
      el.innerHTML = `<div class="gs-scrim"></div><div class="gs-sheet"><div class="gs-handle"></div><div class="gs-join"><div class="gp-ava sm" style="background:${r.g.photo ? 'transparent' : getAvColor(r.g.name)}">${gImg(r.g)}</div><h3>${esc(r.g.name)}</h3><p>${memberCount(r.g)} ${memberCount(r.g) === 1 ? 'member' : 'members'} \u2022 ${typeLabel(r.g)}</p>${r.g.desc ? `<span class="gs-jd">${esc(r.g.desc)}</span>` : ''}<button class="gs-save" data-j>${r.g.joinApproval ? 'Request to join' : 'Join group'}</button><button class="gs-ghost" data-x>Not now</button></div></div>`;
      const close = () => { el.classList.remove('on'); setTimeout(() => el.remove(), 480); };
      el.addEventListener('click', e => { if (e.target.classList.contains('gs-scrim') || e.target.closest('[data-x]')) return close(); if (e.target.closest('[data-j]')) window.__yJoinGroup(r.id, r.g, close); });
      appShell.appendChild(el); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('on')));
    } catch (e) { console.warn('invite link failed', e); showToast('Could not open invite link'); }
    finally { openInvite.busy = false; }
  }
  addEventListener('yk-group-link', openInvite);
  setTimeout(openInvite, 400);

  window.__yTest = undefined;
  window.__yRenderGroups();
})();

(function(){
  const online = p => (p.lastSeen?.toMillis?.() || 0) > Date.now() - 5 * 60000;
  window.__yProfile = async uid => {
    if (!uid || uid === UPDATES_UID || uid === YUKI_BOT_UID) return;
    if (uid === currentUser?.uid) { try { return myPage(); } catch (e) { console.error(e); showToast('Could not open profile'); return; } }
    let p = profileCache.get(uid) || {};
    if (!p.display && !p.username) { try { const x = await getDoc(doc(db, 'users', uid)); if (x.exists()) { p = cacheProfile(uid, x.data()); } } catch (e) { console.error(e); } }
    const self = false;
    const name = p.display || p.username || 'Member', on = self || online(p);
    const pg = document.createElement('div'); pg.className = 'yg-pg yu-pg';
    pg.innerHTML = `<div class="gx-hero"><button class="gx-back" aria-label="Back">←</button>
      <div class="yu-av" data-role="${window.__yRole ? window.__yRole(uid) : 0}"><div class="yg-pfp" style="background:${getAvColor(p.username || name)}">${avatarInner(p, name)}</div></div>
      <div class="gi-name">${esc(name)}</div><div class="gx-sub">${p.username ? '@' + esc(p.username) : ''}</div></div>
      <div class="gx-sheet"><button class="yu-msg">Message</button>
      <div class="gi-card"><div class="gi-row"><span class="gi-t">Country<small>${esc(p.country || 'Not shared')}</small></span></div>
      <div class="gi-row"><span class="gi-t">Status<small>${on ? 'Online' : 'Offline'}</small></span></div></div></div>`;
    pg.style.setProperty('--gcol', activePeer?.group?.heroColor || '#5b5bd6');
    pg.querySelector('.gx-back').onclick = () => pg.remove();
    const m = pg.querySelector('.yu-msg');
    if (m) m.onclick = () => { document.querySelectorAll('.yg-pg,.yg-pop,.yg-ov').forEach(e => e.remove()); openChatView(uid, p); };
    appShell.appendChild(pg);
  };
  window.__yMyPage = () => myPage();
  function myPage(){
    document.querySelector('.yu-me')?.remove();
    const pg = document.createElement('div'); pg.className = 'yg-pg yu-pg yu-me';
    let editing = false, timer = 0;
    const I = d => `<svg class="gi-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
    const IC = { edit: I('<path d="M4 20l1-5L16 4l4 4L9 19z"/>'), photo: I('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'), out: I('<path d="M10 4H4v16h6M9 12h12M17 8l4 4-4 4"/>') };
    const act = (a, ic, t, main) => `<button class="gx-act${main ? ' main' : ''}" data-a="${a}"><span>${ic}</span>${t}</button>`;
    const kv = (k, v) => `<div class="gi-row gx-info"><span class="gi-t"><span class="gx-k">${k}</span><span class="gx-v">${v}</span></span></div>`;
    const field = (k, id, v, max) => `<label class="gi-row gx-info"><span class="gi-t"><span class="gx-k">${k}</span><input class="gi-edit no-af-field" data-d="${id}" maxlength="${max}" value="${esc(v)}" autocomplete="off" spellcheck="false"></span></label>`;
    function draw(){
      const p = currentProfile || {}, name = p.display || p.username || 'You';
      pg.innerHTML = `<div class="gx-hero"><button class="gx-back" data-a="back" aria-label="Back">←</button>
        <div class="yu-av"><div class="yg-pfp" style="background:${getAvColor(p.username || name)}">${avatarInner(p, name)}</div></div>
        <div class="gi-name">${esc(name)}</div><div class="gx-sub">${p.username ? '@' + esc(p.username) : ''}</div>
        <div class="gx-chips"><span>Online</span>${p.country ? `<span>${esc(p.country)}</span>` : ''}</div></div>
        <div class="gx-sheet"><div class="gx-acts">${act('edit', IC.edit, 'Edit', true)}${act('photo', IC.photo, 'Photo')}${act('logout', IC.out, 'Logout')}</div>
        <div class="gx-sec">Info</div><div class="gi-card">${editing ? field('Name', 'name', p.display || '', 40) + field('Username', 'user', p.username || '', 30) : kv('Name', esc(name)) + kv('Username', p.username ? '@' + esc(p.username) : 'Not set')}
        ${currentUser?.email ? kv('Email', esc(currentUser.email)) : ''}${kv('Country', esc(p.country || 'Not shared'))}${kv('Status', 'Online')}</div>
        ${editing ? '<div class="gx-btns"><button class="gx-btn ghost" data-a="cancel">Cancel</button><button class="gx-btn" data-a="save">Save</button></div>' : '<button class="yu-del" data-a="delete">Delete Account</button>'}</div>`;
    }
    function save(){
      const n = pg.querySelector('[data-d=name]').value.trim(), u = pg.querySelector('[data-d=user]').value.trim().replace(/^@/, '').toLowerCase();
      if (!n) return showToast('Name cannot be empty');
      if (n !== currentProfile?.display) { $('inputDisplayName').value = n; $('btnSaveDisplayName').click(); }
      if (u && u !== currentProfile?.username) { $('inputUsername').value = u; $('btnSaveUsername').click(); }
      clearInterval(timer); let tries = 0;
      timer = setInterval(() => {
        const ok = currentProfile?.display === n && (!u || currentProfile?.username === u);
        if (ok || ++tries > 25 || !pg.isConnected) { clearInterval(timer); if (ok && pg.isConnected) { editing = false; draw(); } }
      }, 200);
    }
    pg.addEventListener('click', e => {
      const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
      if (a === 'back') pg.remove();
      if (a === 'edit') { editing = true; draw(); }
      if (a === 'cancel') { editing = false; draw(); }
      if (a === 'save') save();
      if (a === 'photo') openPfpPicker();
      if (a === 'logout' && confirm('Log out?')) { pg.remove(); $('btnLogout').click(); }
      if (a === 'delete') { pg.remove(); openDeleteAccount(); }
    });
    new MutationObserver((m, o) => { if (!pg.isConnected) return o.disconnect(); if (!editing) draw(); }).observe($('btnHeaderProfile'), { childList: true, subtree: true });
    draw(); appShell.appendChild(pg);
  }
  document.addEventListener('click', e => {
    const t = e.target.closest?.('[data-pf], #messagesContainer .msg-avatar, #chatHeaderAvatar, .chat-card[data-uid] .chat-card-avatar');
    if (!t) return;
    const uid = t.dataset.pf || (t.matches('.msg-avatar') ? t.closest('.chat-message-row')?.dataset.by
      : t.id === 'chatHeaderAvatar' ? (activePeer && !activePeer.isGroup ? activePeer.uid : '') : t.closest('.chat-card').dataset.uid);
    if (!uid || uid === UPDATES_UID || uid === YUKI_BOT_UID) return;
    e.preventDefault(); e.stopImmediatePropagation(); window.__yProfile(uid);
  }, true);
})();

(function(){
  const host = $('screenInbox'); if (!host) return;
  const ic = d => `<svg viewBox="0 0 24 24">${d}</svg>`;
  const nav = document.createElement('nav'); nav.id = 'botNav';
  nav.innerHTML = [['home', 'Home', ic('<path d="M3.8 10.6 12 3.9l8.2 6.7V19a1.6 1.6 0 0 1-1.6 1.6h-4.4v-5.6H9.8v5.6H5.4A1.6 1.6 0 0 1 3.8 19z"/>')],
    ['search', 'Search', ic('<circle cx="10.8" cy="10.8" r="6.6"/><path d="m15.7 15.7 4.4 4.4"/>')],
    ['bot', 'BoBo', ic('<path d="M12 4.5v3.1"/><rect x="4.8" y="7.6" width="14.4" height="11.2" rx="4.5"/><circle cx="9.6" cy="13.2" r="1.25" fill="currentColor" stroke="none"/><circle cx="14.4" cy="13.2" r="1.25" fill="currentColor" stroke="none"/>')],
    ['square', 'Rooms', ic('<rect x="4.2" y="4.2" width="7" height="7" rx="2.5"/><rect x="12.8" y="4.2" width="7" height="7" rx="2.5"/><rect x="4.2" y="12.8" width="7" height="7" rx="2.5"/><rect x="12.8" y="12.8" width="7" height="7" rx="2.5"/>')],
    ['me', 'Profile', '<span class="bn-av"></span>']].map(([k, l, i]) => `<button data-n="${k}" aria-label="${l}">${i}</button>`).join('');
  host.appendChild(nav);
  const mark = k => nav.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.n === k));
  const tab = n => document.querySelector(`.inbox-tab[data-tab="${n}"]`)?.click();
  const closeSearch = () => $('btnSearchToSlide')?.click();
  nav.addEventListener('click', e => {
    e.stopPropagation();
    const k = e.target.closest('button')?.dataset.n; if (!k) return;
    if (k === 'bot') { closeSearch(); return openYukiBotChat(); }
    if (k === 'me') { try { window.__yProfileNavOrigin = true; window.__yMyPage(); } catch (err) { window.__yProfileNavOrigin = false; console.error(err); showToast('Could not open profile'); } return; }
    mark(k);
    if (k === 'search') { $('btnToggleSearch').click(); $('searchInput').focus(); return; }
    closeSearch(); tab(k === 'square' ? 1 : 0);
  });
  mark('home');
  const src = $('btnHeaderProfile'), dst = nav.querySelector('.bn-av');
  const copy = () => { const img = src.querySelector('img'); dst.innerHTML = img ? `<img src="${esc(img.getAttribute('src'))}" alt="">` : src.textContent.trim(); dst.style.background = img ? 'transparent' : '#8884'; };
  new MutationObserver(copy).observe(src, { childList: true, subtree: true, attributes: true }); copy();
})();


(function(){
  const CODES = 'AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI KH CM CA CV CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KW KG LA LV LB LS LR LY LI LT LU MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG KP MK NO OM PK PW PS PA PG PY PE PH PL PT QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA KR SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW HK'.split(' ');
  let COUNTRIES = [];
  try { const dn = new Intl.DisplayNames(['en'], { type: 'region' }); COUNTRIES = CODES.map(c => dn.of(c)).filter(Boolean).sort(); } catch (e) {}
  const I = d => `<svg class="pc-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const IC = {
    globe: I('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14.5 14.5 0 0 1 0 18M12 3a14.5 14.5 0 0 0 0 18"/>'),
    cal: I('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v3.5M16 3v3.5M3.5 9.5h17"/>'),
    send: I('<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>'),
    dots: '<svg class="pc-i" viewBox="0 0 24 24" fill="currentColor" stroke="none"><circle cx="12" cy="5.2" r="1.65"/><circle cx="12" cy="12" r="1.65"/><circle cx="12" cy="18.8" r="1.65"/></svg>',
    x: I('<path d="M6 6l12 12M18 6 6 18"/>'),
    back: I('<path d="M15 18.5 8.5 12 15 5.5"/>'),
    link: I('<path d="M10 13.5a4.5 4.5 0 0 0 6.4 0l2.6-2.6a4.5 4.5 0 0 0-6.4-6.4l-1.3 1.3M14 10.5a4.5 4.5 0 0 0-6.4 0L5 13.1a4.5 4.5 0 0 0 6.4 6.4l1.3-1.3"/>'),
    up: I('<path d="M7 17 17 7M8.5 7H17v8.5"/>'),
    user: I('<circle cx="12" cy="8" r="3.8"/><path d="M4.5 19.5c.8-3.6 3.7-5.5 7.5-5.5s6.7 1.9 7.5 5.5"/>'),
    at: I('<circle cx="12" cy="12" r="3.8"/><path d="M15.8 8.5v4.5a2.8 2.8 0 0 0 5.6 0V12a9.4 9.4 0 1 0-3.8 7.5"/>'),
    mail: I('<rect x="3.5" y="5.5" width="17" height="13" rx="3"/><path d="m4 7.5 8 5.8 8-5.8"/>'),
    pen: I('<path d="M4 20h3.6L19 8.6a2.1 2.1 0 0 0 0-3L18.4 5a2.1 2.1 0 0 0-3 0L4 16.4z"/><path d="m13.5 6.9 3.6 3.6"/>'),
    text: I('<path d="M4 7h16M4 12h16M4 17h10"/>'),
    chev: I('<path d="m6 9.5 6 6 6-6"/>'),
    share: I('<path d="M12 4v11M8 8l4-4 4 4M5 14v4.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V14"/>'),
    out: I('<path d="M10 4.5H5.5A1.5 1.5 0 0 0 4 6v12a1.5 1.5 0 0 0 1.5 1.5H10M10 12h10M16.5 8.5 20 12l-3.5 3.5"/>'),
    trash: I('<path d="M4 7h16M9.5 7V4.8c0-.4.3-.8.8-.8h3.4c.5 0 .8.4.8.8V7M6.5 7l.8 12a1.5 1.5 0 0 0 1.5 1.4h6.4a1.5 1.5 0 0 0 1.5-1.4l.8-12M10 11v6M14 11v6"/>')
  };
  const PLAT = {
    github: ['GitHub', '#000000', '<path fill="#fff" transform="translate(3 3) scale(1.125)" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>'],
    youtube: ['YouTube', '#ffffff', '<path fill="#FF0000" transform="translate(.6 .6) scale(.95)" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"/><path fill="#fff" transform="translate(.6 .6) scale(.95)" d="M9.545 15.568V8.432L15.818 12z"/>'],
    discord: ['Discord', '#5865F2', '<path fill="#fff" transform="translate(2.4 2.4) scale(.8)" d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>'],
    instagram: ['Instagram', 'radial-gradient(circle at 28% 102%, #feda75 0%, #fa7e1e 28%, #d62976 58%, #962fbf 82%, #4f5bd5 100%)', '<rect x="4.6" y="4.6" width="14.8" height="14.8" rx="4.4" fill="none" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="3.45" fill="none" stroke="#fff" stroke-width="2"/><circle cx="16.35" cy="7.65" r="1.15" fill="#fff"/>'],
    x: ['X', '#000000', '<path fill="#fff" transform="translate(4.2 4.2) scale(.65)" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/>'],
    reddit: ['Reddit', '#ffffff', ''],
    website: ['Website', '#0ea5e9', '<g fill="none" stroke="#fff" stroke-width="1.75" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><path d="M4.8 12h14.4M12 4.5a11.5 11.5 0 0 1 0 15M12 4.5a11.5 11.5 0 0 0 0 15"/></g>']
  };
  const badge = k => `<span class="pc-b" data-plat="${k}" style="background:${PLAT[k][1]}"><svg viewBox="0 0 24 24">${PLAT[k][2]}</svg></span>`;
  const urlOf = (k, v) => {
    v = (v || '').trim(); if (!v) return '';
    if (!/^https?:\/\//i.test(v)) {
      v = v.replace(/^\/+/, '');
      v = k === 'website' ? 'https://' + v : k === 'github' ? 'https://github.com/' + v.replace(/^@/, '')
        : k === 'youtube' ? 'https://youtube.com/' + (v.startsWith('@') ? v : '@' + v) : k === 'discord' ? 'https://discord.gg/' + v
        : k === 'reddit' ? 'https://reddit.com/user/' + v.replace(/^(@|u\/)/i, '')
        : k === 'instagram' ? 'https://instagram.com/' + v.replace(/^@/, '') : 'https://x.com/' + v.replace(/^@/, '');
    }
    return /^https?:\/\/[^\s<>"']+$/i.test(v) ? v : '';
  };
  const joined = p => { const d = p.createdAt?.toDate?.() || (p.createdAt?.seconds ? new Date(p.createdAt.seconds * 1000) : null); return d ? 'Joined ' + d.toLocaleDateString('en', { month: 'short', year: 'numeric' }) : ''; };
  const online = p => (p.lastSeen?.toMillis?.() || 0) > Date.now() - 5 * 60000;
  const shareLink = p => location.origin + '/u/' + encodeURIComponent(p.username || '');
  const copy = async t => { try { await navigator.clipboard.writeText(t); showToast('Link copied'); } catch (e) { prompt('Copy link', t); } };

  function open(uid, own){
    const viewState = {
      screens: [...document.querySelectorAll('.screen')].map(el => [el, el.classList.contains('active')]),
      tabs: [...document.querySelectorAll('.inbox-tab')].map(el => [el, el.classList.contains('active')]),
      track: $('panesTrack'),
      activePane: $('panesTrack')?.dataset.active,
      trackTransform: $('panesTrack')?.style.transform,
      indicator: $('tabIndicator'),
      indicatorTransform: $('tabIndicator')?.style.transform,
      shellClasses: appShell ? [...appShell.classList] : []
    };
    const restoreView = () => {
      viewState.screens.forEach(([el, active]) => el.classList.toggle('active', active));
      viewState.tabs.forEach(([el, active]) => el.classList.toggle('active', active));
      if (viewState.track) {
        if (viewState.activePane == null) delete viewState.track.dataset.active;
        else viewState.track.dataset.active = viewState.activePane;
        viewState.track.style.transform = viewState.trackTransform || '';
      }
      if (viewState.indicator) viewState.indicator.style.transform = viewState.indicatorTransform || '';
      if (appShell) {
        [...appShell.classList].forEach(c => { if (!viewState.shellClasses.includes(c)) appShell.classList.remove(c); });
        viewState.shellClasses.forEach(c => appShell.classList.add(c));
      }
    };
    document.querySelector('.pc-wrap')?.remove();
    const wrap = document.createElement('div'); wrap.className = 'pc-wrap';
    const navOrigin = !!window.__yProfileNavOrigin; window.__yProfileNavOrigin = false;
    if (navOrigin) { wrap.classList.add('nav-origin'); document.getElementById('botNav')?.classList.add('profile-dock-open'); }
    wrap.dataset.uid = uid || '';
    let p = own
      ? (currentProfile || { uid })
      : (profileCache.get(uid) || (conversationList.find(c => c.otherUid === uid)?.profile) || (activePeer && activePeer.uid === uid ? activePeer : null) || { uid });
    let full = false, timer = 0;
    const get = () => own ? (currentProfile || { uid }) : p;
    function draw(){
      p = get();
      const name = p.display || p.username || (own ? 'You' : 'Member'), photo = p.photoURL ? pfpSrc(p.photoURL) : pfpFallback(p);
      const pKey = (p && (p.uid || p.username || p.display)) || uid || '';
      const links = Object.entries(p.links || {}).filter(([k, v]) => PLAT[k] && v);
      const chipsHTML = '';
      const bioT = String(p.bio || '').trim(), metaText = !!(p.country || joined(p)), lean = !bioT;
      const xh = metaText ? 41 : 0, xt = (metaText || chipsHTML) ? 14 + (metaText ? 27 : 0) + (chipsHTML ? 40 : 0) : 0;
      const eCls = (bioT || metaText) ? '' : (chipsHTML ? ' pc-e1' : ' pc-e0');
      wrap.innerHTML = `<div class="pc-scrim"></div><div class="pc-card${lean ? ' pc-lean' : ''}" style="--pc-xh:${xh}px;--pc-xt:${xt}px">
        <div class="pc-bg">${photo ? `<img class="pc-fg" src="${esc(photo)}" data-pfp-key="${esc(pKey)}" alt="" ${PFP_ERR}>` : '<div class="pc-ph"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="74" r="36"/><path d="M26 200c4-52 36-76 74-76s70 24 74 76z"/></svg></div>'}</div>
        <div class="pc-grab"></div><button class="pc-x" data-a="close" aria-label="Back">${IC.back}</button>
        <div class="pc-body"><div class="pc-sp"></div><div class="pc-head"><span class="pc-av">${photo ? `<img src="${esc(photo)}" data-pfp-key="${esc(pKey)}" alt="" ${PFP_ERR}>` : ''}</span><div class="pc-id"><div class="pc-name">${esc(name)}</div>
          ${p.username ? `<div class="pc-user">@${esc(p.username)}</div>` : ''}</div></div>
          <div class="pc-scroll${eCls}">${bioT ? `<div class="pc-bio">${esc(bioT.slice(0, 200))}</div>` : ''}
          ${navOrigin ? '' : chipsHTML}
          <div class="pc-meta">${p.country ? `<span>${IC.globe}${esc(p.country)}</span>` : ''}${p.country && joined(p) ? '<b></b>' : ''}${joined(p) ? `<span>${IC.cal}${esc(joined(p))}</span>` : ''}</div>
          ${navOrigin ? chipsHTML : ''}
          </div>
          <div class="pc-btns">${own ? `<button class="pc-main" data-a="share" aria-label="Share profile">${IC.share}<span>Share profile</span></button>` : `<button class="pc-main" data-a="msg" aria-label="Message">${IC.share}<span>Message</span></button>`}<button class="pc-dots" data-a="dots" aria-label="More">${IC.dots}</button></div>
          ${own ? `<div class="pc-btns pc-linkbtn"><button class="pc-main" data-a="links" aria-label="My links">${IC.link}</button></div>` : ''}
        </div></div>`;
      wrap.classList.toggle('tall', full || matchMedia('(min-width:900px)').matches);
      wrap._links = links;
      requestAnimationFrame(markOv);
    }
    function markOv(){ wrap.querySelectorAll('.pc-scroll').forEach(el => el.classList.toggle('ov', el.scrollHeight > el.clientHeight + 1)); }
    function close(){ wrap.querySelectorAll('.pc-pop').forEach(x => x.remove()); window.__pcCircle?.(wrap); wrap.classList.remove('pc-done'); void wrap.offsetWidth; wrap.classList.remove('in'); wrap.classList.add('out'); clearInterval(timer); setTimeout(() => { wrap.remove(); if (navOrigin) document.getElementById('botNav')?.classList.remove('profile-dock-open'); }, 560); }
    function expand(card){
    }
    let avatarHomeRect = null, photoFlight = null;
    function setFull(next){
      if (full === next) return;
      photoFlight?.cancel?.();
      const card = wrap.querySelector('.pc-card');
      const cardBeforeFlight = card?.getBoundingClientRect();
      const bg = wrap.querySelector('.pc-card .pc-bg');
      const avatar = wrap.querySelector('.pc-card .pc-av > img');
      const cover = wrap.querySelector('.pc-card .pc-bg > img');
      const from = next ? avatar?.getBoundingClientRect() : bg?.getBoundingClientRect();
      if (next && from && from.width > 0 && from.height > 0) avatarHomeRect = { left:from.left, top:from.top, width:from.width, height:from.height };
      full = next;
      wrap.querySelector('.pc-pop')?.remove();
      wrap.classList.add('pc-flight');
      wrap.classList.toggle('tall', next);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const to = next ? bg?.getBoundingClientRect() : avatarHomeRect;
        const source = next ? avatar : cover;
        if (!from || !to || !source || !from.width || !from.height || !to.width || !to.height || !source.src || !source.animate) {
          wrap.classList.remove('pc-flight'); requestAnimationFrame(markOv); return;
        }
        const dx = to.left - from.left, dy = to.top - from.top;
        const sx = to.width / from.width, sy = to.height / from.height;
        const fromCardRect = cardBeforeFlight;
        const toCardRect = card?.getBoundingClientRect();
        const remainingPanelTravel = next && fromCardRect && toCardRect ? Math.max(0, fromCardRect.top - toCardRect.top) : 0;
        const halfwayImageY = dy + remainingPanelTravel * .5;
        const ghost = new Image();
        ghost.src = source.currentSrc || source.src;
        Object.assign(ghost.style, {
          position:'fixed', left:from.left+'px', top:from.top+'px', width:from.width+'px', height:from.height+'px',
          margin:'0', padding:'0', display:'block', objectFit:'cover', objectPosition: next ? 'center' : '50% 30%',
          borderRadius:next ? '50%' : '24px', zIndex:'2147483000', pointerEvents:'none',
          transformOrigin:'top left', transform:'translate3d(0,0,0) scale(1)',
          willChange:'transform,border-radius', backfaceVisibility:'hidden',
          boxShadow:'0 4px 18px rgba(0,0,0,.14)'
        });
        document.body.appendChild(ghost);
        if (bg) bg.style.setProperty('opacity','0','important');
        if (avatar) avatar.style.setProperty('opacity','0','important');
        const animation = ghost.animate(next ? [
          { transform:'translate3d(0,0,0) scale(1)', borderRadius:'50%', offset:0, easing:'cubic-bezier(.16,1,.3,1)' },
          { transform:`translate3d(${dx}px,${halfwayImageY}px,0) scale(${sx},${sy})`, borderRadius:'24px', offset:.5, easing:'linear' },
          { transform:`translate3d(${dx}px,${dy}px,0) scale(${sx},${sy})`, borderRadius:'24px', offset:1 }
        ] : [
          { transform:'translate3d(0,0,0) scale(1)', borderRadius:'24px', offset:0, easing:'cubic-bezier(.16,1,.3,1)' },
          { transform:`translate3d(${dx}px,${halfwayImageY}px,0) scale(${sx},${sy})`, borderRadius:'50%', offset:.5, easing:'cubic-bezier(.22,1,.36,1)' },
          { transform:`translate3d(${dx}px,${dy}px,0) scale(${sx},${sy})`, borderRadius:'50%', offset:1 }
        ], { duration:620, easing:'linear', fill:'forwards' });
        photoFlight = animation;
        const cleanup = () => {
          ghost.remove();
          if (bg) bg.style.removeProperty('opacity');
          if (avatar) avatar.style.removeProperty('opacity');
          if (photoFlight === animation) { photoFlight = null; wrap.classList.remove('pc-flight'); }
        };
        animation.onfinish = cleanup;
        animation.oncancel = cleanup;
        requestAnimationFrame(markOv);
      }));
    }
    function linksPop(){
      wrap.querySelector('.pc-pop')?.remove();
      const links = wrap._links, pop = document.createElement('div'); pop.className = 'pc-pop';
      pop.innerHTML = `<div class="pc-pop-h">${IC.link}<b>Links</b></div>` +
        (links.length ? links.map(([k, v]) => `<a class="pc-lrow" data-a="go" data-u="${esc(v)}">${badge(k)}<span>${PLAT[k][0]}</span>${IC.up}</a>`).join('') : '<div class="pc-none">No links added</div>') +
        `<div class="pc-sep"></div><button class="pc-lrow" data-a="copy">${IC.link}<span>Copy Profile Link</span></button>`;
      wrap.appendChild(pop);
      { const wr = wrap.getBoundingClientRect(), br = wrap.querySelector(own ? '.pc-linkbtn' : '.pc-dots').getBoundingClientRect();
        pop.style.right = own ? 'auto' : Math.max(10, wr.right - br.right) + 'px';
        if (own) pop.style.left = Math.max(10, br.left - wr.left) + 'px';
        const above = br.top - wr.top - 20, below = wr.bottom - br.bottom - 20, h = pop.scrollHeight;
        const up = h <= above || (h > below && above > below);
        pop.style.top = up ? 'auto' : (br.bottom - wr.top + 10) + 'px';
        pop.style.bottom = up ? (wr.bottom - br.top + 10) + 'px' : 'auto';
        pop.style.maxHeight = Math.max(0, up ? above : below) + 'px';
        pop.style.overflowY = 'auto'; }
      requestAnimationFrame(() => pop.classList.add('on'));
    }
    function edit(){
      wrap.querySelectorAll('.pc-pop').forEach(x => x.remove());
      const pr = get(), sh = document.createElement('div'); sh.className = 'pc-sheet-wrap';
      const L = pr.links || {};
      const f = (ic, k, inner) => `<label class="pc-f">${ic}<span><em>${k}</em>${inner}</span></label>`;
      sh.innerHTML = `<div class="pc-sheet-scrim"></div><div class="pc-sheet"><div class="pc-handle"></div><button class="pc-sx" data-a="sx" aria-label="Close">${IC.x}</button>
        <div class="pc-sh-top"><button class="pc-sh-av" type="button" aria-label="Profile photo"><span>${avatarInner(pr, pr.display || '?')}</span><i data-a="photo" role="button" aria-label="Change photo">${IC.pen}</i></button><div><h3>Edit Profile</h3><p>Update your profile details</p></div></div>
        <div class="pc-grid">
          <div class="pc-g">${f(IC.user, 'Name', `<input data-k="name" maxlength="40" value="${esc(pr.display || '')}" autocomplete="off">`)}
          ${f(IC.at, 'Username', `<input data-k="user" maxlength="20" value="${esc(pr.username || '')}" autocomplete="off" autocapitalize="off" spellcheck="false">`)}</div>
          ${f(IC.text, 'Description', `<textarea data-k="bio" maxlength="200" rows="3" placeholder="Add description">${esc(String(pr.bio || '').slice(0, 200))}</textarea>`).replace('class="pc-f"', 'class="pc-f wide"')}
          <div class="pc-g">${f(IC.mail, 'Email', `<input value="${esc(currentUser?.email || pr.email || 'Not added')}" disabled>`)}
          ${f(IC.globe, 'Country', `<select data-k="country"><option value="">Not shared</option>${pr.country ? `<option selected>${esc(pr.country)}</option>` : ''}</select>${IC.chev}`)}</div>
          <button class="pc-f wide pc-lk" data-a="lk">${IC.link}<span><em>Links</em><b class="pc-lc">${Object.values(L).filter(Boolean).length ? Object.values(L).filter(Boolean).length + ' added' : 'Add links'}</b></span>${IC.chev}</button>
          <div class="pc-lbox wide">${Object.keys(PLAT).map(k => `<label class="pc-l">${badge(k)}<textarea class="no-af-field" data-l="${k}" name="yk-link-${k}" rows="1" wrap="off" enterkeyhint="done" placeholder="${PLAT[k][0]} link or username" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">${esc(L[k] || '')}</textarea></label>`).join('')}</div>
        </div>
        <button class="pc-save" data-a="save">Save Changes</button>
        <div class="pc-foot"><button data-a="logout">${IC.out}Logout</button><button data-a="del" class="red">${IC.trash}Delete account</button></div></div>`;
      wrap.appendChild(sh);
      sh.querySelector('.pc-sh-av img')?.setAttribute('decoding', 'async');
      requestAnimationFrame(() => requestAnimationFrame(() => sh.classList.add('on')));
      setTimeout(() => {
        const sel = sh.querySelector('[data-k=country]'), cur = sel.value;
        const all = cur && !['India', 'Nepal', 'Bangladesh', 'Bhutan', 'Sri Lanka'].includes(cur) ? ['India', 'Nepal', 'Bangladesh', 'Bhutan', 'Sri Lanka', cur] : ['India', 'Nepal', 'Bangladesh', 'Bhutan', 'Sri Lanka'];
        sel.replaceChildren(new Option('Not shared', ''), ...all.map(c => new Option(c)));
        sel.value = cur;
      }, 420);
      sh.querySelectorAll('.pc-l').forEach(row => row.addEventListener('mousedown', e => { if (e.target.closest('textarea')) return; e.preventDefault(); row.querySelector('textarea').focus({ preventScroll: true }); }));
      { const ta = sh.querySelector('[data-k=bio]'), em = ta && ta.closest('label').querySelector('em'); if (ta && em) { const cnt = () => { em.textContent = 'Description \u00b7 ' + ta.value.length + '/200'; }; ta.addEventListener('input', cnt); cnt(); } }
      const shut = () => { sh.classList.remove('on'); setTimeout(() => sh.remove(), 580); };
      const glide = (el, to, dur = 650) => {
        cancelAnimationFrame(el._gl); const from = el.scrollTop, d = to - from; if (Math.abs(d) < 2) return;
        const t0 = performance.now();
        el.style.setProperty('scroll-behavior', 'auto', 'important');
        const tick = now => { const t = Math.min(1, (now - t0) / dur); el.scrollTop = from + d * (1 - Math.pow(1 - t, 4)); if (t < 1) el._gl = requestAnimationFrame(tick); else el.style.removeProperty('scroll-behavior'); };
        el._gl = requestAnimationFrame(tick);
      };
      { const pane = sh.querySelector('.pc-sheet'); pane.addEventListener('touchstart', () => cancelAnimationFrame(pane._gl), { passive: true }); }
      const PICK = ['India', 'Nepal', 'Bangladesh', 'Bhutan', 'Sri Lanka'];
      const openCountry = () => {
        if (sh.querySelector('.pc-cp')) return;
        const sel = sh.querySelector('[data-k=country]'); try { document.activeElement && document.activeElement.blur(); } catch (e) {}
        const cur = sel.value, cp = document.createElement('div'); cp.className = 'pc-cp';
        const tick = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
        cp.innerHTML = '<div class="pc-cp-scrim"></div><div class="pc-cp-sheet"><div class="pc-cp-grab"></div><h4>Country</h4>' +
          ['', ...PICK].map(c => `<button type="button" class="pc-cp-o${c === cur ? ' on' : ''}" data-c="${esc(c)}"><span>${c ? esc(c) : 'Not shared'}</span>${tick}</button>`).join('') + '</div>';
        sh.appendChild(cp); sh.classList.add('cp-on');
        requestAnimationFrame(() => requestAnimationFrame(() => cp.classList.add('on')));
        const close = () => { cp.classList.remove('on'); sh.classList.remove('cp-on'); setTimeout(() => cp.remove(), 480); };
        cp.addEventListener('click', ev => {
          if (ev.target.classList.contains('pc-cp-scrim')) return close();
          const b = ev.target.closest('[data-c]'); if (!b) return;
          const v = b.dataset.c; if (![...sel.options].some(o => o.value === v)) sel.add(new Option(v, v));
          sel.value = v; sel.dispatchEvent(new Event('input', { bubbles: true })); close();
        });
      };
      let pendingPhoto = null;
      const fail = (k, msg) => {
        const input = sh.querySelector(`[data-k=${k}]`), box = input.closest('.pc-f');
        box.classList.add('pc-err', 'pc-flash'); clearTimeout(box._fl); box._fl = setTimeout(() => box.classList.remove('pc-flash'), 1600);
        let m = box.querySelector('.pc-msg');
        if (!m) { m = document.createElement('small'); m.className = 'pc-msg'; input.after(m); }
        m.textContent = msg;
        box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      };
      sh.addEventListener('input', e => { e.target.classList.remove('bad'); const box = e.target.closest('.pc-err'); if (box) { clearTimeout(box._fl); box.classList.remove('pc-err', 'pc-flash'); box.querySelector('.pc-msg')?.remove(); } });
      sh.addEventListener('click', async e => {
        if (e.target.classList.contains('pc-sheet-scrim')) return shut();
        { const cf = e.target.closest('.pc-f'); if (cf && cf.querySelector('[data-k=country]')) { e.preventDefault(); return openCountry(); } }
        const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
        if (a === 'sx') shut();
        if (a === 'photo') openPfpPicker(false, (v, commit) => {
          pendingPhoto = commit;
          sh.querySelector('.pc-sh-av span').innerHTML = avatarInner(Object.assign({}, pr, { photoURL: v }), pr.display || '?');
          showToast('Press Save Changes to update');
        });
        if (a === 'lk') {
          const box = sh.querySelector('.pc-lbox'), lkb = sh.querySelector('.pc-lk'), pane = sh.querySelector('.pc-sheet');
          box.style.setProperty('--lh', box.scrollHeight + 'px');
          const opening = !box.classList.contains('open');
          box.classList.toggle('open', opening); lkb.classList.toggle('open', opening);
          if (opening) {
            setTimeout(() => {
              const add = Math.max(0, box.scrollHeight - box.offsetHeight);
              glide(pane, Math.max(pane.scrollTop, pane.scrollHeight + add - pane.clientHeight), 800);
            }, 60);
          }
        }
        if (a === 'logout' && confirm('Log out?')) { wrap.remove(); if (navOrigin) document.getElementById('botNav')?.classList.remove('profile-dock-open'); $('btnLogout').click(); }
        if (a === 'del') { wrap.remove(); if (navOrigin) document.getElementById('botNav')?.classList.remove('profile-dock-open'); openDeleteAccount(); }
        if (a === 'save') {
          const btn = e.target.closest('.pc-save'); if (btn.disabled) return;
          const v = k => sh.querySelector(`[data-k=${k}]`).value.trim();
          const name = v('name'), user = v('user').replace(/^@/, '').toLowerCase().replace(/[^a-z0-9_]/g, '');
          if (!name) fail('name', 'Please fill in your name');
          if (!user) fail('user', 'Please fill in a username');
          else if (user.length < 3) fail('user', 'Please enter at least 3 characters');
          if (!name || user.length < 3) return showToast('Please fill in the red fields');
          const links = {}; sh.querySelectorAll('[data-l]').forEach(i => { const u = urlOf(i.dataset.l, i.value); if (u) links[i.dataset.l] = u; else if (i.value.trim()) i.classList.add('bad'); });
          if (sh.querySelector('.bad')) { sh.querySelector('.pc-lbox').classList.add('open'); return showToast('Check the highlighted link'); }
          btn.disabled = true; btn.textContent = 'Saving...';
          try {
            if (pendingPhoto) { if (!(await pendingPhoto())) { btn.disabled = false; btn.textContent = 'Save Changes'; return; } pendingPhoto = null; }
            const extra = { bio: v('bio').slice(0, 200), country: v('country'), links };
            currentProfile = currentProfile || {}; Object.assign(currentProfile, extra);
            if (currentUser) await updateDoc(doc(db, 'users', currentUser.uid), extra);
            if (name !== currentProfile.display) { $('inputDisplayName').value = name; $('btnSaveDisplayName').click(); }
            if (user && user !== currentProfile.username) { $('inputUsername').value = user; $('btnSaveUsername').click(); }
            let tries = 0;
            await new Promise(res => { const t = setInterval(() => { if ((currentProfile.display === name && (!user || currentProfile.username === user)) || !currentUser || ++tries > 25) { clearInterval(t); res(); } }, 200); });
            if (!currentUser) { currentProfile.display = name; if (user) currentProfile.username = user; }
            const ok = currentProfile.display === name && (!user || currentProfile.username === user);
            btn.disabled = false; btn.textContent = 'Save Changes';
            if (ok) { document.getElementById('pfpPicker')?.remove(); sh.classList.remove('on'); close(); showToast('Profile updated'); }
            else if (user && currentProfile.username !== user) fail('user', 'Could not save this username. Please try another one');
            else fail('name', 'Could not save your name. Please try again');
          } catch (err) { console.error(err); btn.disabled = false; btn.textContent = 'Save Changes'; showToast('Could not save'); }
        }
      });
    }
    let sy = 0, dy = 0, drag = false, moved = false, dragRaf = 0, curOffset = 0, smallH = 0, lockMax = 0;
    let xDown = false;
    wrap.addEventListener('pointerdown', e => {
      xDown = !!e.target.closest('.pc-x');
      if (xDown) return;
      if (wrap.classList.contains('hx')) return;
      if (!e.target.closest('.pc-card') || e.target.closest('.pc-sheet-wrap, .pc-pop, .pc-btns, .pc-chip, .pc-scroll')) return;
      sy = e.clientY; dy = 0; curOffset = 0; drag = true; moved = false;
      if (!full) wrap.querySelector('.pc-card .pc-bg').style.maxHeight = '';
      const h = wrap.querySelector('.pc-card').offsetHeight;
      lockMax = full ? Math.max(0, h - (smallH || h * 0.5)) : Infinity;
    });
    const paintDrag = () => {
      dragRaf = 0;
      if (!drag || !moved) return;
      const c = wrap.querySelector('.pc-card'), sc = wrap.querySelector('.pc-scrim');
      if (!c) return;
      c.classList.add('pc-drag');
      c.style.transition = 'none';
      if (full) {
        curOffset = Math.max(0, Math.min(dy * 0.72, lockMax));
        const sp = c.querySelector('.pc-sp'), bg = c.querySelector('.pc-bg');
        if (sp) {
          if (!sp.dataset.h) { sp.dataset.h = sp.offsetHeight; bg.dataset.h = bg.offsetHeight; }
          sp.style.setProperty('transition', 'none', 'important');
          sp.style.height = Math.max(0, sp.dataset.h - curOffset) + 'px';
          bg.style.maxHeight = Math.max(0, bg.dataset.h - curOffset) + 'px';
        }
      } else if (dy > 0) {
        curOffset = Math.min(dy * 0.72, lockMax);
        c.style.transform = `translate3d(0, ${curOffset.toFixed(1)}px, 0)`;
        if (sc && !full) { sc.style.transition = 'none'; sc.style.opacity = String(Math.max(0.08, 1 - curOffset / 320)); }
      } else {
        curOffset = 0;
        c.style.transform = '';
      }
    };
    wrap.addEventListener('pointermove', e => {
      if (!drag) return;
      dy = e.clientY - sy;
      if (!moved && Math.abs(dy) > 6) moved = true;
      if (moved && !dragRaf) dragRaf = requestAnimationFrame(paintDrag);
    }, { passive: true });
    const unshrink = keepBg => {
      const sp = wrap.querySelector('.pc-sp'), bg = wrap.querySelector('.pc-card .pc-bg');
      if (!sp || !sp.dataset.h) return;
      sp.style.removeProperty('transition'); void sp.offsetHeight;
      sp.style.height = ''; delete sp.dataset.h; delete bg.dataset.h;
      if (keepBg) setTimeout(() => { if (!wrap.classList.contains('tall')) bg.style.maxHeight = ''; }, 420); else bg.style.maxHeight = '';
    };
    const endDrag = () => {
      if (!drag) return;
      drag = false;
      if (dragRaf) { cancelAnimationFrame(dragRaf); dragRaf = 0; }
      const c = wrap.querySelector('.pc-card'), sc = wrap.querySelector('.pc-scrim');
      if (c) c.classList.remove('pc-drag');
      if (sc) { sc.style.transition = ''; sc.style.opacity = ''; }
      if (!moved) {
        if (c) { c.style.transition = ''; c.style.transform = ''; }
        return;
      }
      wrap._drag = Date.now();
      if (dy < -40 && !full) {
        if (c) { c.style.transition = ''; c.style.transform = ''; }
        if (c) smallH = c.offsetHeight;
        setFull(true); requestAnimationFrame(markOv);
      } else if (dy > 30) {
        if (full) {
          setFull(false);
          unshrink(true);
          if (c) { c.style.transition = ''; c.style.transform = ''; }
        } else {
          if (c && curOffset > 0) {
            c.style.transform = `translate3d(0, ${curOffset.toFixed(1)}px, 0)`;
            c.style.transition = '';
            void c.offsetWidth;
          }
          close();
          if (c) c.style.transform = '';
        }
      } else {
        unshrink();
        if (c) { c.style.transition = ''; c.style.transform = ''; }
      }
    };
    wrap.addEventListener('pointerup', e => {
      if (xDown && e.target.closest && e.target.closest('.pc-x')) { xDown = false; drag = false; wrap._drag = Date.now(); if (full) { setFull(false); } else close(); return; }
      xDown = false; endDrag();
    });
    wrap.addEventListener('pointercancel', endDrag);
    wrap.addEventListener('click', e => {
      if (Date.now() - (wrap._drag || 0) < 350) return;
      const t = e.target, a = t.closest('[data-a]')?.dataset.a, card = wrap.querySelector('.pc-card');
      if (t.classList.contains('pc-scrim')) return close();
      if (!t.closest('.pc-pop') && !a) wrap.querySelector('.pc-pop')?.remove();
      if (a === 'close') return full ? setFull(false) : close();
      if (a === 'msg') { close(); document.querySelectorAll('.yg-pg,.yg-pop,.yg-ov').forEach(x => x.remove()); return openChatView(uid, p); }
      if (a === 'share') return navigator.share ? navigator.share({ title: p.display, url: shareLink(p) }).catch(() => {}) : copy(shareLink(p));
      if (a === 'dots') {
        if (own) { wrap.querySelectorAll('.pc-pop').forEach(x => x.remove()); return edit(); }
        const op = wrap.querySelector('.pc-pop');
        if (op && !op.dataset.closing) { op.dataset.closing = '1'; op.classList.remove('on'); setTimeout(() => op.remove(), 220); return; }
        return linksPop();
      }
      if (a === 'links') {
        const op = wrap.querySelector('.pc-pop');
        return op ? op.remove() : linksPop();
      }
      if (a === 'popx') return wrap.querySelector('.pc-pop')?.remove();
      if (a === 'copy') return copy(shareLink(p));
      if (a === 'go') return void window.open(t.closest('[data-u]').dataset.u, '_blank', 'noopener');
      if (!a && card.contains(t) && !t.closest('.pc-pop')) expand(card);
    });
    wrap.addEventListener('pointerdown', e => {
      if (!e.target.closest('.pc-pop, .pc-linkbtn') && !(!own && e.target.closest('.pc-dots'))) wrap.querySelectorAll('.pc-pop').forEach(x => x.remove());
    }, true);
    wrap._close = close;
    draw(); appShell.appendChild(wrap);
    window.__pcCircle?.(wrap);
    const fitBg = () => {
      if (wrap.querySelector('.pc-sheet-wrap')) return;
      wrap.style.setProperty('--pc-h', wrap.clientHeight + 'px');
      const fg = wrap.querySelector('.pc-fg'); let ih = 0;
      if (fg && fg.naturalWidth) ih = Math.min(wrap.clientWidth * fg.naturalHeight / fg.naturalWidth, wrap.clientHeight);
      wrap.style.setProperty('--pc-img-h', ih + 'px');
      markOv();
    };
    wrap.addEventListener('transitionend', markOv);
    fitBg(); wrap.addEventListener('load', fitBg, true);
    if (window.ResizeObserver) new ResizeObserver(fitBg).observe(wrap);
    restoreView();
    requestAnimationFrame(() => { restoreView(); requestAnimationFrame(() => { restoreView(); wrap.classList.add('in'); setTimeout(() => { if (wrap.classList.contains('in')) { wrap.classList.add('pc-done'); window.__pcAvatar?.(wrap); } }, 520); }); });
    wrap.addEventListener('pointerdown', () => window.__pcAvatar?.(wrap), true);
    if (own) { const src = $('btnHeaderProfile'); const mo = new MutationObserver(() => { if (!wrap.isConnected) return mo.disconnect(); if (!wrap.querySelector('.pc-sheet-wrap')) draw(); }); mo.observe(src, { childList: true, subtree: true, attributes: true }); }
    else if (!p.display && !p.username) getDoc(doc(db, 'users', uid)).then(x => { if (x.exists()) { p = cacheProfile(uid, x.data()); if (wrap.isConnected) draw(); } }).catch(() => {});
  }
  window.__yMyPage = () => open(currentUser?.uid || 'me', true);
  window.__yProfile = async uid => {
    if (!uid || uid === UPDATES_UID || uid === YUKI_BOT_UID) return;
    if (uid === currentUser?.uid) return open(uid, true);
    open(uid, false);
  };
})();

(function(){
  const anchor = $('btnOpenYukiRoom');
  if (!anchor) return;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; e.textContent = text || ''; return e; };
  const root = el('div'); root.id = 'roomGroups';
  const form = el('div'), input = el('input'), create = el('button', '', 'Create');
  input.id = 'rgName'; input.placeholder = 'New group name'; input.maxLength = 40;
  const note = el('div', 'rg-note'), list = el('div'), found = el('div');
  const groupsLockedText = 'Group creation and joining are temporarily unavailable because the Groups system is currently under development. We are working on it and will make it available once everything is ready. Thank you for your patience.';
  function showGroupsLocked(){
    const open = note.classList.toggle('groups-lock-notice');
    note.textContent = open ? groupsLockedText : '';
    found.replaceChildren();
  }
  const bar = el('div', 'rg-bar'), tabs = el('div', 'rg-layer on'), search = el('div', 'rg-layer'), find = el('textarea', 'no-af-field');
  const openCreate = el('button', '', '+ Create group'), openJoin = el('button', '', 'Join group');
  find.id = 'rgFind'; find.placeholder = '@username or invite code'; find.autocomplete = 'off'; find.rows = 1; find.wrap = 'off'; find.setAttribute('enterkeyhint', 'search');
  form.className = 'rg-layer';
  function mode(layer){
    [tabs, form, search].forEach(l => { l.classList.toggle('on', l === layer); l.inert = l !== layer; });
    input.value = ''; find.value = ''; filter();
  }
  let timer = 0, seq = 0;
  const clean = () => find.value.trim().replace(/^@/, '');
  function filter(){
    const q = clean().toLowerCase();
    [...list.children].forEach(r => { r.style.display = r.dataset.name.includes(q) ? '' : 'none'; });
    note.classList.remove('groups-lock-notice');
    note.textContent = '';
    found.replaceChildren(); clearTimeout(timer); if (q) timer = setTimeout(lookup, 350);
  }
  function item(id, g, joined){
    const row = el('div', 'ai-companion-card rg-row'), info = el('div', 'rg-info', g.name || 'Group'), icon = el('div', 'ai-companion-icon');
    info.append(el('small', '', (g.handle && g.public ? '@' + g.handle + ' · ' : '') + (g.users || []).length + ' members'));
    icon.style.cssText = 'overflow:hidden;color:#fff;font-weight:700;display:grid;place-items:center;background:' + (g.photo ? 'transparent' : getAvColor(g.name || 'G'));
    icon.innerHTML = window.__yGroupImg(g);
    row.dataset.name = ((g.name || 'Group') + ' ' + (g.handle || '')).toLowerCase();
    row.append(icon, info);
    if (joined) row.onclick = () => window.__yOpenGroup(id);
    return row;
  }
  async function lookup(){
    const q = clean(), mine = ++seq;
    if (!q || !currentUser) { if (q && ![...list.children].some(r => r.style.display !== 'none')) note.textContent = 'No group found.'; return; }
    try {
      const fs = await import(FB_FS_URL), u = currentUser.uid;
      let d = (await fs.getDocs(fs.query(fs.collection(db, 'chats'), fs.where('isGroup', '==', true), fs.where('public', '==', true), fs.where('handle', '==', q.toLowerCase())))).docs[0];
      { const mm = q.match(/\/g\/([a-z0-9]{6,20})/i), code = (mm ? mm[1] : q).toLowerCase(); if (!d && /^[a-z0-9]{6,12}$/.test(code)) { const iv = await window.__yInviteLookup(code).catch(() => null); if (iv && !iv.off) d = { id: iv.id, data: () => iv.g, ref: fs.doc(db, 'chats', iv.id) }; } }
      if (!d && /^[A-Za-z0-9]{20}$/.test(q)) d = await fs.getDoc(fs.doc(db, 'chats', q)).catch(() => null);
      if (mine !== seq || q !== clean()) return;
      const g = d?.data?.();
      if (!g || !g.isGroup || (g.banned || []).includes(u)) { if (![...list.children].some(r => r.style.display !== 'none')) note.textContent = 'No group found.'; return; }
      if ((g.users || []).includes(u)) return;
      const row = item(d.id, g, false), join = el('button', '', 'Join');
      join.onclick = () => { join.disabled = true; window.__yJoinGroup(d.id, g, () => { find.value = ''; mode(tabs); }).finally(() => { join.disabled = false; }); };
      row.append(join); found.replaceChildren(row);
    } catch (e) { console.error(e); note.textContent = 'Search failed.'; }
  }
  const back = () => { const b = el('button', '', '✕'); b.setAttribute('aria-label', 'Close'); b.onclick = () => mode(tabs); return b; };
  tabs.append(openCreate, openJoin); form.append(input, create, back()); search.append(find, back());
  form.inert = search.inert = true;
  openCreate.onclick = () => window.__yCreateGroup();
  openJoin.onclick = () => { mode(search); find.focus(); };
  find.oninput = filter;
  bar.append(tabs, form, search); root.append(bar, note, list, found); anchor.after(root);
  function load(){
    const groups = currentUser ? (window.__yGroups || []).map(x => [x.id, x.data]) : (window.__yTest?.list() || []).map(g => [g.id, g]);
    list.replaceChildren(...groups.map(([id, g]) => item(id, g, true)));
    filter();
  }
  window.__yLoadRooms = load;
  setTimeout(load, 0);
  create.onclick = () => window.__yCreateGroup();
  document.addEventListener('click', e => { if (e.target.closest?.('#btnToggleSlide, #btnSearchToSlide, .inbox-tab')) load(); });
  setInterval(() => { if (currentUser && !document.hidden) updateDoc(doc(db, 'users', currentUser.uid), { lastSeen: serverTimestamp() }).catch(()=>{}); }, 120000);
})();

setInterval(() => { if (currentUser) scheduleRenderDirects(); }, 30000);


function detectDevice() {
  const ua = navigator.userAgent || '';
  const iPadOS = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  return (/Android|iPhone|iPad|iPod|Mobile|Windows Phone/i.test(ua) || iPadOS) ? 'Mobile' : 'Desktop';
}
async function detectCountry() {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 4000);
    const r = await fetch('https://ipapi.co/json/', { signal: ctrl.signal });
    clearTimeout(t);
    if (r.ok) { const d = await r.json(); if (d && d.country_name) return d.country_name; }
  } catch(e) {}
  try {
    const reg = (navigator.language || '').split('-')[1];
    if (reg) return new Intl.DisplayNames(['en'], { type: 'region' }).of(reg.toUpperCase()) || '';
  } catch(e) {}
  return '';
}
/* ---- admin-only security info (IP, state, city) -> userMeta/{uid}; never put in the public users doc ---- */
async function syncGeoMeta(uid) {
  try {
    const r = await fetch('/api/geo', { cache: 'no-store' });
    if (!r.ok) return;
    const g = await r.json();
    if (!g || !g.ip) return;
    const key = String(g.ip).replace(/[^A-Za-z0-9]/g, '_');
    await setDoc(doc(db, 'userMeta', uid), {
      ip: g.ip, region: g.region || '', regionCode: g.regionCode || '', city: g.city || '',
      countryCode: g.countryCode || '', timezone: g.timezone || '',
      userAgent: (navigator.userAgent || '').slice(0, 300),
      ips: { [key]: { ip: g.ip, last: Date.now() } },
      updatedAt: serverTimestamp()
    }, { merge: true });
  } catch (e) {}
}

/* ---- ban lock: admin writes bans/{uid}; temporary bans lift by themselves ---- */
let __banUnsub = null, __banTimer = null;
function watchBan(uid) {
  try { __banUnsub && __banUnsub(); } catch (e) {}
  __banUnsub = onSnapshot(doc(db, 'bans', uid), snap => applyBan(snap.exists() ? snap.data() : null), () => {});
}
function applyBan(b) {
  clearTimeout(__banTimer);
  let el = document.getElementById('banOverlay');
  const until = (b && b.until && b.until.toMillis) ? b.until.toMillis() : 0;
  const active = !!b && b.active !== false && (b.permanent === true || until > Date.now());
  const shell = document.getElementById('appShell');
  if (!active) { if (el) el.remove(); if (shell) shell.inert = false; return; }
  if (!el) {
    el = document.createElement('div');
    el.id = 'banOverlay';
    el.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#07070a;color:#f4f4f4;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;font-family:Inter,-apple-system,Segoe UI,Roboto,sans-serif';
    el.innerHTML = '<div style="max-width:340px"><div style="font-size:44px">🚫</div><h2 style="margin:12px 0 8px;font-size:22px">Account suspended</h2><p data-w style="margin:0 0 6px;color:#b9b9b9;font-size:14px;line-height:1.5"></p><p data-r style="margin:0 0 18px;color:#8a8a8a;font-size:13px;line-height:1.5"></p><button data-o style="height:44px;padding:0 26px;border-radius:22px;background:#f4f4f4;color:#0b0b0d;font:600 14px Inter,sans-serif;border:0;cursor:pointer">Sign out</button></div>';
    el.querySelector('[data-o]').onclick = () => { try { signOut(auth); } catch (e) {} };
    document.body.appendChild(el);
  }
  el.querySelector('[data-w]').textContent = b.permanent ? 'Your account has been permanently banned for violating our rules.' : 'Your account is banned until ' + new Date(until).toLocaleString() + '.';
  el.querySelector('[data-r]').textContent = b.reason ? 'Reason: ' + b.reason : '';
  if (shell) shell.inert = true;
  if (!b.permanent) __banTimer = setTimeout(() => applyBan(b), Math.min(Math.max(until - Date.now() + 500, 1000), 2147000000));
}

async function syncDeviceInfo(uid) {
  try {
    const device = detectDevice();
    const country = await detectCountry();
    const data = { device };
    if (country) data.country = country;
    await updateDoc(doc(db, 'users', uid), data);
    if (currentProfile) { currentProfile.device = device; if (country) currentProfile.country = country; }
  } catch(e) {}
}

const FB_AUTH_URL = 'https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js';
const FB_FS_URL = 'https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js';

$('btnContextClearChat')?.addEventListener('click', async () => {
  if (!activePeer) return;
  if (!confirm('Clear all messages in this chat? The contact will stay in your list.')) return;
  toggleDrawer(false);
  if (activePeer.isDemo) {
    $('messagesContainer').querySelectorAll('.chat-message-row').forEach(r => r.remove());
    showToast('Chat cleared');
    return;
  }
  if (!currentUser || !activeChatId) return;
  const cId = activeChatId;
  const peer = activePeer;
  try {
    const { writeBatch } = await import(FB_FS_URL);
    while (true) {
      const snap = await getDocs(query(collection(db, 'chats', cId, 'messages'), limit(400)));
      if (snap.empty) break;
      const batch = writeBatch(db);
      snap.docs.forEach(d => batch.delete(d.ref));
      await batch.commit();
      if (snap.size < 400) break;
    }
    const meta = { lastMsg: '' };
    if (!peer.isYuki) meta.unread = { [currentUser.uid]: 0, [peer.uid]: 0 };
    await setDoc(doc(db, 'chats', cId), meta, { merge: true });
    try { localStorage.removeItem(hiddenKey(cId)); } catch(e2) {}
    if (peer.isYuki) {
      yukiHistory = [];
      try { localStorage.removeItem(yukiLocalKey(cId)); localStorage.removeItem('yukiSeeded:' + cId); } catch(e2) {}
      seedYukiMessages(cId);
      msgCache.set(cId, yukiMergeLocal(cId, []));
      renderMessages(cId, msgCache.get(cId));
    }
    const _le = conversationList.find(c => c.chatId === cId);
    if (_le) {
      _le.data = { ..._le.data, lastMsg: '', unread: { ...(_le.data.unread || {}), [currentUser.uid]: 0 } };
      renderDirectsList();
    }
    showToast('Chat cleared');
  } catch(e) {
    console.error('Clear chat error:', e);
    showToast('Could not clear chat');
  }
});

const deleteModal = $('deleteAccountModal');
function openDeleteAccount() {
  toggleDrawer(false);
  $('inputDeletePassword').value = '';
  $('deleteAccountError').textContent = '';
  const _isGuest = !!auth.currentUser?.isAnonymous;
  $('inputDeletePassword').style.display = _isGuest ? 'none' : '';
  if (deleteModal) {
    deleteModal.classList.remove('active');
    void deleteModal.offsetWidth;
    requestAnimationFrame(() => deleteModal.classList.add('active'));
  }
  $('masterScrim')?.classList.add('active');
}
function closeDeleteAccount() {
  deleteModal?.classList.remove('active');
  $('masterScrim')?.classList.remove('active');
}
$('rowDeleteAccount')?.addEventListener('click', openDeleteAccount);
$('btnDeleteCancel')?.addEventListener('click', closeDeleteAccount);
$('masterScrim')?.addEventListener('click', () => deleteModal?.classList.remove('active'));
$('btnDeleteConfirm')?.addEventListener('click', async () => {
  const errEl = $('deleteAccountError');
  const pw = $('inputDeletePassword').value;
  const user = auth.currentUser;
  if (!user) return;
  if (!pw && !user.isAnonymous) { errEl.textContent = 'Enter your password to continue.'; return; }
  const btn = $('btnDeleteConfirm');
  btn.disabled = true;
  errEl.textContent = '';
  try {
    const { reauthenticateWithCredential, EmailAuthProvider, deleteUser } = await import(FB_AUTH_URL);
    const { deleteDoc } = await import(FB_FS_URL);
    if (!user.isAnonymous) await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, pw));
    const uid = user.uid;
    const handle = (currentProfile?.username || '').toLowerCase();
    stopAllListeners();
    unsubscribeRoster && unsubscribeRoster();
    unwatchProfiles();
    try { if (handle) await deleteDoc(doc(db, 'usernames', handle)); } catch(e) {}
    try { await deleteDoc(doc(db, 'users', uid)); } catch(e) {}
    await deleteUser(user);
    closeDeleteAccount();
    showToast('Account deleted');
  } catch(err) {
    console.error('Delete account error:', err);
    const code = err.code || '';
    errEl.textContent = /wrong-password|invalid-credential/.test(code) ? 'Incorrect password.'
      : code === 'auth/too-many-requests' ? 'Too many attempts. Try again later.'
      : 'Could not delete account. Please try again.';
  } finally {
    btn.disabled = false;
  }
});

$('btnContextBlock')?.addEventListener('click', () => {
  if (activePeer && !activePeer.isYuki && !activePeer.isChannel) {
    const isBlocked = (currentProfile?.blockedUids || []).includes(activePeer.uid);
    toggleBlockUser(activePeer.uid, !isBlocked);
    toggleDrawer(false);
  }
});

$('btnContextDeleteChat')?.addEventListener('click', () => {
  if (activePeer && currentUser) {
    addDeletedChat(currentUser.uid, activePeer.uid);
    conversationList = conversationList.filter(c => c.otherUid !== activePeer.uid);
    toggleDrawer(false);
    appShell.classList.remove('in-chat');
    renderDirectsList();
    showToast('Conversation hidden');
  }
});

function getPinnedList() { try { return currentUser ? JSON.parse(localStorage.getItem('yuki_pinned_' + currentUser.uid) || '[]') : []; } catch (e) { return []; } }
function getMutedList() { try { return currentUser ? JSON.parse(localStorage.getItem('yuki_muted_' + currentUser.uid) || '[]') : []; } catch (e) { return []; } }
function saveCardList(kind, list) { try { if (currentUser) localStorage.setItem('yuki_' + kind + '_' + currentUser.uid, JSON.stringify(list)); } catch (e) {} }
function cardIcon(kind) {
  const m = {
    block: '<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
    mute: '<path d="M13.73 21a2 2 0 0 1-3.46 0"/><path d="M18.63 13A17.89 17.89 0 0 1 18 8"/><path d="M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14"/><path d="M18 8a6 6 0 0 0-9.33-5"/><path d="M1 1l22 22"/>',
    unmute: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    pin: '<path d="M15 4.5l-1 5.5 3.2 3.2V15H6.8v-1.8L10 10 9 4.5z"/><path d="M12 15v5.5"/>',
    unpin: '<path d="M15 4.5l-1 5.5 3.2 3.2V15H6.8v-1.8L10 10 9 4.5z"/><path d="M12 15v5.5"/><path d="M4 4l16 16"/>',
    exp: '<path d="M12 4v11"/><path d="M7.5 10.5L12 15l4.5-4.5"/><path d="M5 19h14"/>'
  };
  return '<svg viewBox="0 0 24 24">' + (m[kind] || '') + '</svg>';
}
function miniIcon(kind) { return cardIcon(kind).replace('<svg ', '<svg class="cc-mini" '); }

let cardMenuUid = null, cardLpTimer = 0, cardLpX = 0, cardLpY = 0, cardLpFiredAt = 0, cardLpCard = null;
const cardList = $('directsListContainer');

function closeCardMenu() {
  cardMenuUid = null;
  closeMsgMenu();
  cardList?.querySelectorAll('.chat-card.menu-active').forEach(c => c.classList.remove('menu-active'));
}
function openCardMenu(card, px) {
  const uid = card && card.dataset.uid;
  if (!uid || !currentUser || !msgMenuEl) return;
  const pinned = getPinnedList().includes(uid), muted = getMutedList().includes(uid);
  const acts = [
    ['block', cardIcon('block'), 'Block', 1],
    ['delete', ICONS.del, 'Delete', 1],
    ['mute', cardIcon(muted ? 'unmute' : 'mute'), muted ? 'Unmute' : 'Mute'],
    ['pin', cardIcon(pinned ? 'unpin' : 'pin'), pinned ? 'Unpin' : 'Pin']
  ];
  msgMenuEl.innerHTML = acts.map(a => `<button class="msg-menu-row${a[3] ? ' danger' : ''}" data-cact="${a[0]}">${a[1]}<span>${a[2]}</span></button>`).join('');
  cardMenuUid = uid; menuMsgId = null;
  cardList.querySelectorAll('.chat-card.menu-active').forEach(c => c.classList.remove('menu-active'));
  card.classList.add('menu-active');
  const shell = appShell.getBoundingClientRect(), cr = card.getBoundingClientRect();
  const W = msgMenuEl.offsetWidth || 200, H = msgMenuEl.offsetHeight || (acts.length * 38 + 12);
  let left = (px || cr.left + cr.width / 2) - shell.left - W / 2;
  left = Math.max(10, Math.min(left, shell.width - W - 10));
  let top = cr.bottom - shell.top + 4, below = true;
  if (top + H > shell.height - 8) { top = cr.top - shell.top - H - 4; below = false; }
  top = Math.max(8, Math.min(top, shell.height - H - 8));
  msgMenuEl.style.transformOrigin = (below ? 'top ' : 'bottom ') + 'center';
  msgMenuEl.style.left = left + 'px';
  msgMenuEl.style.top = top + 'px';
  msgMenuScrim.classList.add('open');
  void msgMenuEl.offsetWidth;
  msgMenuEl.classList.add('open');
  menuOpenedAt = Date.now();
  try { if (navigator.vibrate) navigator.vibrate(10); } catch (e) {}
}
function togglePinned(uid) {
  const l = getPinnedList(), was = l.includes(uid);
  saveCardList('pinned', was ? l.filter(x => x !== uid) : [uid, ...l]);
  renderDirectsList(); showToast(was ? 'Unpinned' : 'Pinned');
}
function toggleMuted(uid) {
  const l = getMutedList(), was = l.includes(uid);
  saveCardList('muted', was ? l.filter(x => x !== uid) : [...l, uid]);
  renderDirectsList(); showToast(was ? 'Chat unmuted' : 'Chat muted');
}

msgMenuEl?.addEventListener('click', e => {
  const b = e.target.closest('[data-cact]');
  if (!b) return;
  const uid = cardMenuUid, act = b.dataset.cact;
  closeCardMenu();
  if (!uid || !currentUser) return;
  if (act === 'block') toggleBlockUser(uid, true);
  else if (act === 'delete') {
    addDeletedChat(currentUser.uid, uid);
    saveCardList('pinned', getPinnedList().filter(x => x !== uid));
    conversationList = conversationList.filter(c => c.otherUid !== uid);
    renderDirectsList();
    showToast('Conversation hidden');
  }
  else if (act === 'mute') toggleMuted(uid);
  else if (act === 'pin') togglePinned(uid);
  else if (act === 'export') exportChatPdf(conversationList.find(c => c.otherUid === uid));
});
msgMenuScrim?.addEventListener('click', () => { if (cardMenuUid && Date.now() - menuOpenedAt > 350) closeCardMenu(); });
document.querySelector('.inbox-scroll-body')?.addEventListener('scroll', () => { if (cardMenuUid) closeCardMenu(); }, { passive: true });

const cardLpCancel = () => { clearTimeout(cardLpTimer); cardLpTimer = 0; cardLpCard = null; };
cardList?.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  const card = e.target.closest('.chat-card[data-uid]');
  if (!card || e.target.closest('button')) return;
  cardLpX = e.clientX; cardLpY = e.clientY; cardLpCancel(); cardLpCard = card;
  cardLpTimer = setTimeout(() => {
    cardLpTimer = 0; cardLpFiredAt = Date.now();
    const c = cardLpCard; cardLpCard = null;
    if (c && c.isConnected) openCardMenu(c, cardLpX);
  }, 420);
});
cardList?.addEventListener('pointermove', e => { if (cardLpTimer && Math.hypot(e.clientX - cardLpX, e.clientY - cardLpY) > 10) cardLpCancel(); }, { passive: true });
['pointerup', 'pointercancel', 'pointerleave'].forEach(t => cardList?.addEventListener(t, cardLpCancel));
cardList?.addEventListener('contextmenu', e => {
  const card = e.target.closest('.chat-card[data-uid]');
  if (!card) return;
  e.preventDefault(); cardLpCancel();
  if (Date.now() - cardLpFiredAt > 600) { cardLpFiredAt = Date.now(); openCardMenu(card, e.clientX); }
});
cardList?.addEventListener('click', e => { if (Date.now() - cardLpFiredAt < 700) { e.stopPropagation(); e.preventDefault(); } }, true);

async function exportChatPdf(entry) {
  if (!entry || !currentUser) return;
  const peer = entry.profile || {};
  const peerName = peer.display || peer.username || 'Operator';
  const meName = (currentProfile && (currentProfile.display || currentProfile.username)) || 'You';
  showToast('Preparing PDF...');
  let items = [];
  try {
    const { startAfter } = await import(FB_FS_URL);
    let cursor = null;
    while (true) {
      const parts = [collection(db, 'chats', entry.chatId, 'messages'), orderBy('at', 'asc')];
      if (cursor) parts.push(startAfter(cursor));
      parts.push(limit(500));
      const snap = await getDocs(query(...parts));
      snap.docs.forEach(d => items.push({ id: d.id, msg: d.data({ serverTimestamps: 'estimate' }) }));
      if (snap.size < 500) break;
      cursor = snap.docs[snap.docs.length - 1];
    }
  } catch (e) { console.error(e); showToast('Could not load the chat'); return; }
  const hid = hiddenSet(entry.chatId);
  items = yukiAfterCleared(entry.chatId, items);
  items = items.filter(i => i.msg && !i.msg.deleted && !hid.has(i.id) && String(i.msg.text || '').trim() !== '');
  if (!items.length) { showToast('No messages to export'); return; }
  try {
    const blob = await buildChatPdf(items, { peerName, peerUser: peer.username || '', meName, myUid: currentUser.uid });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = ('Chat with ' + peerName).replace(/[\\/:*?"<>|]+/g, '').trim() + '.pdf';
    document.body.appendChild(a); a.click();
    setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 5000);
    showToast('PDF downloaded');
  } catch (e) { console.error(e); showToast('Could not create the PDF'); }
}

async function buildChatPdf(items, info) {
  const PW = 595, PH = 842, K = 2.4, M = 36, BOT = 44, CW = PW - 2 * M;
  const FF = getComputedStyle(document.body).fontFamily || 'sans-serif';
  const BLUE = (getComputedStyle(document.documentElement).getPropertyValue('--primary-blue') || '').trim() || '#2563eb';
  const BF = `400 10.5px ${FF}`, TF = `400 7.5px ${FF}`, QF = `400 8.5px ${FF}`, QN = `600 8.5px ${FF}`, FWF = `italic 400 8px ${FF}`;
  const LH = 14, PADX = 9, PADY = 6, R = 10, MAXB = CW * 0.66, TH = 11;
  const mctx = document.createElement('canvas').getContext('2d');
  const mw = (t, f) => { mctx.font = f; return mctx.measureText(t).width; };
  const tick = () => new Promise(r => setTimeout(r, 0));
  function wrap(text, f, maxW) {
    const out = [];
    String(text).replace(/\r/g, '').split('\n').forEach(par => {
      if (par === '') { out.push(''); return; }
      let line = '';
      par.split(' ').forEach(word => {
        const test = line ? line + ' ' + word : word;
        if (mw(test, f) <= maxW) { line = test; return; }
        if (line) { out.push(line); line = ''; }
        if (mw(word, f) <= maxW) { line = word; return; }
        let chunk = '';
        for (const ch of Array.from(word)) {
          if (chunk && mw(chunk + ch, f) > maxW) { out.push(chunk); chunk = ch; } else chunk += ch;
        }
        line = chunk;
      });
      out.push(line);
    });
    return out;
  }
  function cut(t, f, maxW) {
    t = String(t).replace(/\s+/g, ' ');
    if (mw(t, f) <= maxW) return t;
    const ch = Array.from(t);
    while (ch.length > 1 && mw(ch.join('') + '...', f) > maxW) ch.pop();
    return ch.join('') + '...';
  }
  const rr = (c, x, y, w, h, r) => {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  };

  const pages = [[]];
  let page = pages[0], y = 0;
  const newPage = () => { page = []; pages.push(page); y = 56; };
  const add = fn => page.push(fn);
  const dstr = new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

  const first = toDate(items[0].msg.at), last = toDate(items[items.length - 1].msg.at);
  const fmtD = d => d ? d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '';
  const initial = (Array.from(info.peerName)[0] || '?').toUpperCase();
  const sub = (info.peerUser ? '@' + info.peerUser + '  ·  ' : '') + items.length + ' messages' + (first ? '  ·  ' + fmtD(first) + (fmtD(last) !== fmtD(first) ? ' - ' + fmtD(last) : '') : '');
  add(c => {
    c.fillStyle = BLUE; c.beginPath(); c.arc(M + 18, 54, 18, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#fff'; c.font = `600 16px ${FF}`; c.textAlign = 'center'; c.fillText(initial, M + 18, 59.5);
    c.textAlign = 'left'; c.fillStyle = '#111827'; c.font = `700 18px ${FF}`; c.fillText(cut('Chat with ' + info.peerName, `700 18px ${FF}`, CW - 50), M + 46, 51);
    c.fillStyle = '#6b7280'; c.font = `400 9.5px ${FF}`; c.fillText(cut(sub, `400 9.5px ${FF}`, CW - 50), M + 46, 66);
    c.fillText('Exported by ' + info.meName + ' on ' + dstr, M + 46, 79);
    c.strokeStyle = '#e5e7eb'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(M, 92); c.lineTo(PW - M, 92); c.stroke();
  });
  y = 108;

  let lastBy = null, lastDay = null;
  for (let n = 0; n < items.length; n++) {
    if (n % 150 === 149) await tick();
    const msg = items[n].msg, mine = msg.by === info.myUid, d = toDate(msg.at);
    const day = d ? d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate() : 'x';
    if (day !== lastDay) {
      if (y + 30 > PH - BOT) newPage();
      const label = d ? d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) : 'Unknown date';
      const yy = y + (lastDay === null ? 0 : 4);
      add(c => {
        c.font = `600 8.5px ${FF}`; const w = c.measureText(label).width + 22;
        c.fillStyle = '#eef1f5'; rr(c, (PW - w) / 2, yy, w, 17, 8.5); c.fill();
        c.fillStyle = '#6b7280'; c.textAlign = 'center'; c.fillText(label, PW / 2, yy + 11.5);
      });
      y = yy + 17 + 8; lastDay = day; lastBy = null;
    } else y += lastBy === msg.by ? 4 : 10;
    lastBy = msg.by;

    const timeStr = (d ? formatClock(msg.at) : '') + (msg.edited ? '  · edited' : '');
    const innerMax = MAXB - 2 * PADX;
    const lines = wrap(String(msg.text), BF, innerMax);
    let qName = '', qText = '';
    if (msg.replyTo) {
      const src = items.find(i => i.id === msg.replyTo.id);
      qName = msg.replyTo.by === info.myUid ? info.meName : info.peerName;
      qText = cut((src && src.msg.text) || msg.replyTo.text || '', QF, innerMax - 12);
    }
    let w = mw(timeStr, TF);
    lines.forEach(l => { w = Math.max(w, mw(l, BF)); });
    if (msg.forwarded) w = Math.max(w, mw('Forwarded', FWF));
    if (qText) w = Math.max(w, Math.min(innerMax, mw(qName + '  ' + qText, QF) + 12));
    const bw = Math.min(MAXB, Math.max(w, 36) + 2 * PADX);
    const bx = mine ? PW - M - bw : M;
    const fillC = mine ? BLUE : '#eef1f5', textC = mine ? '#ffffff' : '#111827', subC = mine ? 'rgba(255,255,255,.75)' : '#6b7280';
    let li = 0, firstSeg = true;
    while (firstSeg || li < lines.length) {
      const extra = firstSeg ? (msg.forwarded ? 11 : 0) + (qText ? 22 : 0) : 0;
      const remaining = lines.length - li;
      const needAll = extra + remaining * LH + TH + 2 * PADY;
      let cnt, isLast;
      if (y + needAll <= PH - BOT) { cnt = remaining; isLast = true; }
      else {
        const fit = Math.floor((PH - BOT - y - 2 * PADY - extra) / LH);
        if (fit < 1) { newPage(); continue; }
        cnt = Math.min(fit, remaining); isLast = false;
      }
      const seg = lines.slice(li, li + cnt), hh = extra + cnt * LH + (isLast ? TH : 0) + 2 * PADY, y0 = y, fs = firstSeg;
      add(c => {
        c.fillStyle = fillC; rr(c, bx, y0, bw, hh, R); c.fill();
        let ty = y0 + PADY;
        c.textAlign = 'left';
        if (fs && msg.forwarded) { c.fillStyle = subC; c.font = FWF; c.fillText('Forwarded', bx + PADX, ty + 8); ty += 11; }
        if (fs && qText) {
          c.fillStyle = mine ? 'rgba(255,255,255,.22)' : 'rgba(100,116,139,.18)'; rr(c, bx + PADX - 2, ty, bw - 2 * PADX + 4, 19, 4); c.fill();
          c.fillStyle = mine ? '#fff' : BLUE; c.fillRect(bx + PADX - 2, ty, 2, 19);
          c.fillStyle = textC; c.font = QN; c.fillText(qName, bx + PADX + 4, ty + 8);
          c.fillStyle = subC; c.font = QF; c.fillText(qText, bx + PADX + 4, ty + 16);
          ty += 22;
        }
        c.fillStyle = textC; c.font = BF;
        seg.forEach((l, k) => c.fillText(l, bx + PADX, ty + k * LH + 10));
        if (isLast && timeStr) { c.fillStyle = subC; c.font = TF; c.textAlign = 'right'; c.fillText(timeStr, bx + bw - PADX, ty + cnt * LH + 7); }
      });
      y += hh; li += cnt; firstSeg = false;
      if (!isLast) newPage();
    }
  }

  const total = pages.length, PXW = Math.round(PW * K), PXH = Math.round(PH * K), jpgs = [];
  for (let p = 0; p < total; p++) {
    const cv = document.createElement('canvas'); cv.width = PXW; cv.height = PXH;
    const c = cv.getContext('2d'); c.scale(K, K);
    c.fillStyle = '#fff'; c.fillRect(0, 0, PW, PH); c.textBaseline = 'alphabetic';
    if (p > 0) {
      c.fillStyle = '#6b7280'; c.font = `600 9px ${FF}`; c.textAlign = 'left'; c.fillText(cut('Chat with ' + info.peerName, `600 9px ${FF}`, CW - 120), M, 30);
      c.textAlign = 'right'; c.fillText('Exported on ' + dstr, PW - M, 30);
      c.strokeStyle = '#e5e7eb'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(M, 38); c.lineTo(PW - M, 38); c.stroke();
    }
    c.fillStyle = '#9ca3af'; c.font = `400 8.5px ${FF}`; c.textAlign = 'center'; c.fillText('Page ' + (p + 1) + ' of ' + total, PW / 2, PH - 22);
    pages[p].forEach(fn => fn(c));
    const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.9));
    jpgs.push(new Uint8Array(await blob.arrayBuffer()));
    cv.width = cv.height = 0;
    await tick();
  }
  return makePdfBlob(jpgs, PW, PH, PXW, PXH);
}

function makePdfBlob(jpgs, pw, ph, pxw, pxh) {
  const enc = new TextEncoder(), parts = [], offs = [];
  let pos = 0;
  const add = d => { const b = typeof d === 'string' ? enc.encode(d) : d; parts.push(b); pos += b.length; };
  const n = jpgs.length, total = 3 + n * 3;
  add('%PDF-1.4\n');
  offs[1] = pos; add('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  offs[2] = pos; add(`2 0 obj\n<< /Type /Pages /Kids [${jpgs.map((_, i) => (3 + i * 3) + ' 0 R').join(' ')}] /Count ${n} >>\nendobj\n`);
  jpgs.forEach((jb, i) => {
    const pg = 3 + i * 3, ct = pg + 1, im = pg + 2, cs = `q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;
    offs[pg] = pos; add(`${pg} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 ${im} 0 R >> >> /Contents ${ct} 0 R >>\nendobj\n`);
    offs[ct] = pos; add(`${ct} 0 obj\n<< /Length ${cs.length} >>\nstream\n${cs}\nendstream\nendobj\n`);
    offs[im] = pos; add(`${im} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${pxw} /Height ${pxh} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jb.length} >>\nstream\n`);
    add(jb); add('\nendstream\nendobj\n');
  });
  const xp = pos;
  let x = `xref\n0 ${total}\n0000000000 65535 f \n`;
  for (let i = 1; i < total; i++) x += String(offs[i]).padStart(10, '0') + ' 00000 n \n';
  add(x); add(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xp}\n%%EOF`);
  return new Blob(parts, { type: 'application/pdf' });
}


(function(){
  const input = document.getElementById('chatInputText'), row = input && input.closest('.composer-inner');
  const icon = document.getElementById('btnFmt');
  if (!row || !icon) return;
  const root = document.documentElement;
  const native = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value');
  const raw = () => native.get.call(input);
  let prev = raw(), sty = Array.from({ length: prev.length }, () => ({})), pend = null;
  const mirror = document.createElement('div'); mirror.id = 'fmtMirror'; mirror.setAttribute('aria-hidden', 'true');
  input.parentNode.insertBefore(mirror, input.nextSibling);

  const sync = () => {
    const now = raw(); if (now === prev) return;
    const caret = input.selectionEnd;
    let e = 0; const maxE = Math.min(prev.length, now.length, now.length - caret);
    while (e < maxE && prev[prev.length - 1 - e] === now[now.length - 1 - e]) e++;
    let s = 0; const maxS = Math.min(prev.length, now.length) - e;
    while (s < maxS && prev[s] === now[s]) s++;
    const left = sty[s - 1] || {};
    const head = s && now[s - 1] !== '\n' ? left.h : false;
    const col = pend ? pend.c : left.c;
    const added = Array.from({ length: now.length - e - s }, () => ({ c: col, h: head }));
    sty.splice(s, prev.length - e - s, ...added);
    prev = now;
  };
  const runs = (line, at) => {
    const out = [];
    for (let i = 0; i < line.length; i++) {
      const c = (sty[at + i] || {}).c || '';
      if (out.length && out[out.length - 1].c === c) out[out.length - 1].t += line[i];
      else out.push({ c, t: line[i] });
    }
    return out;
  };
  const lines = fn => { let at = 0; return prev.split('\n').map(l => { const h = l.split('').some((x, i) => (sty[at + i] || {}).h); const r = fn(runs(l, at), h); at += l.length + 1; return r; }); };
  const encode = () => lines((r, h) => (h ? '# ' : '') + r.map(x => x.c && x.t.trim() ? '[' + x.c + ']' + x.t + '[/' + x.c + ']' : x.t).join('')).join('\n');
  const decode = text => {
    let out = ''; const st = [];
    String(text).split('\n').forEach((line, n) => {
      if (n) { out += '\n'; st.push({}); }
      const hd = /^#{1,3} /.exec(line); if (hd) line = line.slice(hd[0].length);
      let c = '';
      line.split(/(\[\/?(?:red|orange|green|blue|purple)\])/).forEach(p => {
        const m = /^\[(\/?)(\w+)\]$/.exec(p);
        if (m && MSG_COLORS.includes(m[2])) { c = m[1] ? '' : m[2]; return; }
        for (let i = 0; i < p.length; i++) st.push({ c, h: !!hd });
        out += p;
      });
    });
    return { out, st };
  };
  const paint = () => {
    sync();
    if (sty.length !== prev.length) { if (sty.length > prev.length) sty.length = prev.length; else while (sty.length < prev.length) sty.push({}); }
    const on = sty.some(x => x.c || x.h);
    input.classList.toggle('fx', on); mirror.hidden = !on;
    if (!on) return;
    mirror.innerHTML = lines((r, h) => { const t = r.map(x => x.c ? '<span class="fc-' + x.c + '">' + esc(x.t) + '</span>' : esc(x.t)).join(''); return h ? '<span class="fm-h">' + t + '</span>' : t; }).join('\n') + '\u200b';
    const cs = getComputedStyle(input);
    Object.assign(mirror.style, { left: input.offsetLeft + 'px', top: input.offsetTop + 'px', width: input.clientWidth + 'px', height: input.offsetHeight + 'px',
      fontFamily: cs.fontFamily, fontSize: cs.fontSize, fontWeight: cs.fontWeight, lineHeight: cs.lineHeight, letterSpacing: cs.letterSpacing,
      paddingTop: cs.paddingTop, paddingBottom: cs.paddingBottom, paddingLeft: cs.paddingLeft, paddingRight: cs.paddingRight, textAlign: cs.textAlign });
    mirror.scrollTop = input.scrollTop;
  };
  Object.defineProperty(input, 'value', {
    configurable: true,
    get: () => { sync(); return encode(); },
    set: v => { const d = decode(v == null ? '' : v); native.set.call(input, d.out); prev = raw(); sty = d.st; pend = null; requestAnimationFrame(paint); }
  });
  input.addEventListener('input', paint);
  const later = () => { paint(); requestAnimationFrame(paint); setTimeout(paint, 60); setTimeout(paint, 250); };
  ['cut', 'paste', 'copy', 'change', 'compositionend', 'keyup', 'focus', 'blur', 'select'].forEach(ev => input.addEventListener(ev, later));
  document.addEventListener('selectionchange', () => { if (document.activeElement === input) paint(); });
  setInterval(() => { if (raw() !== prev || (!mirror.hidden && mirror.scrollTop !== input.scrollTop)) paint(); }, 150);
  input.addEventListener('scroll', () => { mirror.scrollTop = input.scrollTop; });
  if (window.ResizeObserver) new ResizeObserver(paint).observe(input);
  input.addEventListener('pointerup', () => { pend = null; });

  const bar = document.createElement('div'); bar.id = 'fmtBar'; bar.hidden = true; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'Text format');
  bar.innerHTML = '<button type="button" data-h aria-label="Heading">H</button>'
    + MSG_COLORS.map(c => '<button type="button" data-c="' + c + '" aria-label="' + c + '"><span class="fmt-dot fc-bg-' + c + '"></span></button>').join('');
  document.body.appendChild(bar);
  const bubbleOn = () => root.getAttribute('data-p-bub') === '1';
  const place = () => {
    const r = row.getBoundingClientRect();
    bar.style.right = Math.max(8, innerWidth - r.right) + 'px';
    bar.style.bottom = Math.max(8, innerHeight - r.top + 8) + 'px';
  };
  const isOpen = () => !bar.hidden;
  const close = () => { bar.hidden = true; icon.setAttribute('aria-expanded', 'false'); icon.classList.remove('on'); };
  const open = () => {
    if (bubbleOn()) return;
    place(); bar.hidden = false; icon.setAttribute('aria-expanded', 'true'); icon.classList.add('on');
  };
  [icon, bar].forEach(el => { el.addEventListener('pointerdown', e => e.preventDefault()); el.addEventListener('mousedown', e => e.preventDefault()); });
  icon.addEventListener('click', () => { if (isOpen()) close(); else open(); });
  document.addEventListener('pointerdown', e => { if (isOpen() && !bar.contains(e.target) && !icon.contains(e.target)) close(); }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) close(); });
  const re = () => { if (isOpen()) place(); };
  addEventListener('resize', re);
  if (window.visualViewport) visualViewport.addEventListener('resize', re);
  input.addEventListener('input', re);
  new MutationObserver(() => { if (bubbleOn() && isOpen()) close(); }).observe(root, { attributes: true, attributeFilter: ['data-p-bub'] });
  const chat = document.getElementById('screenChat');
  if (chat) new MutationObserver(() => { if (isOpen() && chat.getBoundingClientRect().width === 0) close(); }).observe(chat, { attributes: true, attributeFilter: ['class', 'style'] });
  bar.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || bubbleOn()) return;
    sync();
    let a = input.selectionStart, z = input.selectionEnd;
    const sa = a, sz = z, c = b.dataset.c;
    if (b.hasAttribute('data-h')) {
      a = a ? prev.lastIndexOf('\n', a - 1) + 1 : 0;
      const end = prev.indexOf('\n', z > a ? z - 1 : z); z = end < 0 ? prev.length : end;
      if (z <= a) { if (typeof showToast === 'function') showToast('Type some text first'); return; }
      const on = !sty.slice(a, z).some(x => x.h);
      for (let i = a; i < z; i++) sty[i] = { ...sty[i], h: on && prev[i] !== '\n' };
    } else if (z > a) {
      const same = sty.slice(a, z).every((x, i) => x.c === c || !prev[a + i].trim());
      for (let i = a; i < z; i++) sty[i] = { ...sty[i], c: same ? '' : c };
    } else {
      const cur = pend ? pend.c : (sty[a - 1] || {}).c;
      pend = { c: cur === c ? '' : c };
      if (typeof showToast === 'function') showToast(pend.c ? 'Type now in ' + c : 'Colour off');
    }
    if (document.activeElement !== input) input.focus({ preventScroll: true });
    input.setSelectionRange(sa, sz);
    paint();
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
})();

(function(){
  const btn = document.getElementById('btnUpdatePhoto'), file = document.getElementById('fileUpdatePhoto');
  if (!btn || !file) return;
  const shrink = f => new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(f);
    img.onload = () => {
      let side = 1280, q = .82, out;
      do {
        const k = Math.min(1, side / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
        const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
        out = c.toDataURL('image/jpeg', q); side *= .8; q -= .06;
      } while (out.length > 700000 && side > 300);
      URL.revokeObjectURL(url); res(out);
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('bad image')); };
    img.src = url;
  });
  btn.onclick = () => file.click();
  file.onchange = async () => {
    const f = file.files[0]; file.value = '';
    if (!f || !activePeer?.isChannel || !isUpdatesAdmin()) return;
    const input = document.getElementById('chatInputText');
    const caption = input.value.replace(/^(?:[ \t]*\n)+|\s+$/g, '');
    try {
      btn.disabled = true; showToast('Uploading photo...');
      const data = await shrink(f);
      await addDoc(collection(db, 'chats', UPDATES_CHAT_ID, 'messages'), { text: caption, img: data, by: currentUser.uid, at: serverTimestamp(), seen: false });
      await setDoc(doc(db, 'chats', UPDATES_CHAT_ID), { lastMsg: plainText(caption).slice(0, 80) || '\ud83d\udcf7 Photo', lastMsgAt: serverTimestamp(), lastMsgBy: currentUser.uid, touchAt: serverTimestamp() }, { merge: true });
      input.value = ''; input.dispatchEvent(new Event('input', { bubbles: true }));
    } catch (e) { console.warn('Photo post failed:', e); showToast('Photo upload failed'); }
    finally { btn.disabled = false; }
  };
  document.getElementById('messagesContainer')?.addEventListener('click', e => {
    const p = e.target.closest('.msg-photo'); if (!p) return;
    e.stopPropagation();
    const ov = document.createElement('div'); ov.id = 'photoView';
    const big = new Image(); big.src = p.src; ov.append(big); ov.onclick = () => ov.remove();
    document.body.append(ov);
  }, true);
})();

(function(){
  let tap = null;
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.pc-wrap')) tap = { x: e.clientX, y: e.clientY, t: Date.now() }; }, true);
  window.__pcCircle = wrap => {
    const card = wrap.querySelector('.pc-card'); if (!card) return;
    const w = card.offsetWidth, h = card.offsetHeight, r = card.getBoundingClientRect();
    if (!wrap.dataset.ox) {
      const t = tap && Date.now() - tap.t < 1500 ? tap : null;
      wrap.dataset.ox = t ? Math.max(0, Math.min(w, t.x - r.left)) / w : .5;
      wrap.dataset.oy = t ? Math.max(0, Math.min(h, t.y - r.top)) / h : .5;
    }
    const x = wrap.dataset.ox * w, y = wrap.dataset.oy * h;
    wrap.style.setProperty('--ox', x + 'px');
    wrap.style.setProperty('--oy', y + 'px');
    wrap.style.setProperty('--or', Math.ceil(Math.hypot(Math.max(x, w - x), Math.max(y, h - y))) + 'px');
  };
  window.__pcAvatar = wrap => {
    if (wrap.classList.contains('tall')) return;
    const card = wrap.querySelector('.pc-card'), img = wrap.querySelector('.pc-av > img'); if (!card || !img) return;
    const c = card.getBoundingClientRect(), a = img.getBoundingClientRect();
    wrap.style.setProperty('--ax', (a.left + a.width / 2 - c.left) + 'px');
    wrap.style.setProperty('--ay', (a.top + a.height / 2 - c.top) + 'px');
  };
  const R = ':root:root:root:root:root:root:root:root';
  const st = document.createElement('style'); st.id = 'pcCircle';
  st.textContent = `@media (max-width:899px){
${R} #appShell .pc-wrap .pc-card{transform-origin:50% 100%;clip-path:none}
${R} #appShell .pc-wrap.in .pc-card{animation:yRise .85s cubic-bezier(.16,1,.3,1) both}
${R} #appShell .pc-wrap.out .pc-card{animation:yDrop .52s cubic-bezier(.4,0,.2,1) both}
}
@keyframes yRise{from{transform:translateY(100%)}to{transform:none}}
@keyframes yDrop{from{transform:none}to{transform:translateY(104%)}}
${R} #appShell .pc-wrap .pc-card .pc-bg{transform:none!important;filter:none!important;opacity:0!important;clip-path:circle(32px at var(--ax,48px) var(--ay,72px));transition:clip-path .7s cubic-bezier(.32,.72,0,1),opacity .2s ease .4s!important}
${R} #appShell .pc-wrap.tall .pc-card .pc-bg{opacity:1!important;clip-path:circle(100% at 50% 50%);transition:clip-path .7s cubic-bezier(.32,.72,0,1),opacity .15s ease!important}
${R} #appShell .pc-wrap .pc-card .pc-av>img{filter:none!important;transition:opacity .2s ease .25s!important}
${R} #appShell .pc-wrap.tall .pc-card .pc-av>img{opacity:0;transition-delay:0s!important}
:root[data-p-rm="1"]:root:root:root:root:root:root:root #appShell .pc-wrap :is(.pc-card,.pc-bg){transition:none!important}`;
  document.head.appendChild(st);
})();

(function(){
  const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const css = (el, o) => { if (el) for (const k in o) el.style.setProperty(k, o[k], 'important'); };
  const reduced = () => document.documentElement.dataset.pRm === '1' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NAV = 62, D = 88, MID = 176;

  function morph(o, p, w, ch, stretch, dy){
    const a = clamp(p, 0, 1), b = clamp(p - 1, 0, 1);
    const size = lerp(D, 18, b), bx = (o.band || 0) * (1 - a);
    const cw = lerp(lerp(w, D, a), size, b), h = lerp(lerp(ch + stretch, D, a), size, b);
    css(o.cover, { position: 'absolute', left: ((w - cw) / 2) + 'px', right: 'auto', bottom: 'auto', margin: '0', padding: '0',
      top: (dy + lerp(lerp(0, 24, a), 0, b) - bx) + 'px', width: cw + 'px', height: (h + bx) + 'px', 'min-height': '0', 'max-height': 'none', 'aspect-ratio': 'auto',
      'border-radius': (Math.min(cw, h) / 2 * Math.min(1, a * 1.6)) + 'px', overflow: 'hidden', opacity: String(1 - clamp(b * 1.4 - .3, 0, 1)),
      filter: 'none', transform: 'none', 'clip-path': 'none', transition: 'none', visibility: 'visible', 'mask-image': 'none', '-webkit-mask-image': 'none' });
    if (o.shade) o.shade.style.opacity = String(1 - a);
    if (o.title) {
      css(o.title, { display: 'flex', 'flex-direction': 'column', 'align-items': a > .5 ? 'center' : 'flex-start', 'min-width': '0', padding: '0', width: 'max-content' });
      const tw = o.title.offsetWidth || 120, th = o.title.offsetHeight || 40;
      const x = lerp(18, (w - tw) / 2, a), y = lerp(lerp(ch + stretch - th - 14, 24 + D + 10, a), (NAV - th) / 2 + 4, b);
      css(o.title, { position: 'absolute', left: '0', top: dy + 'px', margin: '0', 'max-width': (w - 100) + 'px', width: 'max-content',
        transform: 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0)', 'text-align': a > .5 ? 'center' : 'left', 'z-index': '4',
        'text-shadow': a < .5 ? '0 1px 8px rgba(0,0,0,.55)' : 'none', transition: 'none', 'pointer-events': 'none' });
    }
  }
  const shadeFor = cover => { let s = cover.querySelector(':scope > .hx-shade'); if (!s) { s = document.createElement('span'); s.className = 'hx-shade';
    s.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:2;background:linear-gradient(transparent 52%,rgba(0,0,0,.72))'; cover.appendChild(s); } css(s, { width: '100%', height: '100%', 'border-radius': '0' }); return s; };
  const fill = el => css(el, { position: 'absolute', inset: '0', width: '100%', height: '100%', 'max-width': 'none', 'max-height': 'none', 'object-fit': 'cover',
    'border-radius': '0', transform: 'none', filter: 'none', opacity: '1', transition: 'none', 'mask-image': 'none', '-webkit-mask-image': 'none' });

  document.addEventListener('error', e => { const i = e.target; if (i.tagName === 'IMG' && i.closest('.pc-wrap')) i.style.setProperty('visibility', 'hidden', 'important'); }, true);

  const buzz = () => { try { navigator.vibrate?.(10); } catch (e) {} };

  function spring(state, key, to, draw){
    cancelAnimationFrame(state.raf);
    if (reduced()) { state[key] = to; draw(); return; }
    let v = 0, last = performance.now();
    const step = now => {
      const dt = Math.min(.032, Math.max(0, (now - last) / 1000)); last = now;
      v += (-260 * (state[key] - to) - 31 * v) * dt; state[key] += v * dt;
      if (Math.abs(state[key] - to) < .002 && Math.abs(v) < .02) state[key] = to;
      draw(); if (state[key] !== to) state.raf = requestAnimationFrame(step);
    };
    state.raf = requestAnimationFrame(step);
  }

  function card(wrap){
    const st = { p: 0, pull: 0, raf: 0 };
    let els = null;
    const setup = () => {
      const c = wrap.querySelector('.pc-card'); if (!c || c.dataset.hx) return;
      const cover = c.querySelector('.pc-bg'), title = c.querySelector('.pc-id'), scroll = c.querySelector('.pc-scroll'), btns = c.querySelector('.pc-btns');
      if (!cover || !title || !scroll || !btns) return;
      c.dataset.hx = '1';
      c.appendChild(title);
      const dock = document.createElement('div'); dock.className = 'pc-dock';
      scroll.querySelectorAll(':scope > .pc-meta, :scope > .pc-chips').forEach(x => x.classList.contains('pc-meta') ? dock.prepend(x) : dock.append(x));
      c.appendChild(dock);
      c.querySelectorAll('.pc-head, .pc-sp').forEach(x => css(x, { display: 'none' }));
      cover.querySelectorAll('img, .pc-ph').forEach(fill);
      els = { c, cover, title, scroll, btns, dock, shade: shadeFor(cover) };
      els.shade.style.transition = 'none';
      if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(c);
      draw();
    };
    const measure = w => {
      const { c, cover, title, scroll, btns } = els;
      const key = w + '|' + scroll.textContent.length + '|' + title.textContent.length + '|' + scroll.children.length;
      if (els.m && els.mKey === key) return els.m;
      const bio = scroll.querySelector('.pc-bio'), usr = title.querySelector('.pc-user'), nameEl = title.querySelector('.pc-name');
      css(c, { overflow: 'hidden', 'min-height': '0', 'touch-action': 'none', contain: 'layout paint', 'will-change': 'clip-path', transition: 'transform .45s cubic-bezier(.22,1,.36,1)' });
      const rad = parseFloat(getComputedStyle(c).borderBottomLeftRadius) || 28;
      css(cover, { position: 'absolute', right: 'auto', bottom: 'auto', margin: '0', padding: '0', 'min-height': '0', 'max-height': 'none', 'aspect-ratio': 'auto', overflow: 'hidden',
        opacity: '1', visibility: 'visible', cursor: 'pointer', transform: 'none', filter: 'none', transition: 'none', 'clip-path': 'none', 'mask-image': 'none', '-webkit-mask-image': 'none', 'will-change': 'transform,clip-path', 'transform-origin': '0 0' });
      css(title, { display: 'flex', 'flex-direction': 'column', 'align-items': 'flex-start', 'text-align': 'left', position: 'absolute', left: '0', top: '0', margin: '0', padding: '0',
        width: 'max-content', 'max-width': (w - 36) + 'px', 'z-index': '4', 'pointer-events': 'none', transition: 'none', 'will-change': 'transform' });
      css(c.querySelector('.pc-body'), { position: 'static', padding: '0', height: 'auto' });
      css(btns, { position: 'absolute', left: 'auto', right: '14px', top: '14px', bottom: 'auto', margin: '0', 'z-index': '7' });
      css(scroll, { position: 'absolute', left: '0', right: '0', padding: '0 16px', margin: '0', 'max-height': 'none', overflow: 'hidden auto', transition: 'none', 'touch-action': 'none', 'z-index': '3' });
      if (nameEl && !els.nB) { nameEl.style.removeProperty('font-size'); els.nB = parseFloat(getComputedStyle(nameEl).fontSize) || 19; }
      const full = el => el && css(el, { height: 'auto', opacity: '1', overflow: 'hidden', 'white-space': 'nowrap' });
      const hide = el => el && css(el, { height: '0px', width: '0px', opacity: '0', overflow: 'hidden', 'white-space': 'nowrap' });
      const cont = () => { let n = 0; for (const k of scroll.children) if (k.offsetHeight) n = Math.max(n, k.offsetTop - (k.offsetParent === scroll ? 0 : scroll.offsetTop) + k.offsetHeight); return n; };
      if (bio) css(bio, { 'white-space': 'pre-wrap' });
      if (nameEl) css(nameEl, { 'font-size': '17px' });
      hide(usr); if (bio) css(bio, { height: '0px', opacity: '0', overflow: 'hidden' });
      const th17 = title.offsetHeight || 22, tw17 = title.offsetWidth || 120, n0 = cont();
      if (bio) css(bio, { height: 'auto', opacity: '1' });
      const n1 = cont();
      if (nameEl) css(nameEl, { 'font-size': els.nB + 'px' });
      if (usr) { css(usr, { width: 'auto', height: 'auto', opacity: '1' }); }
      const thB = title.offsetHeight || 44, userNat = usr ? usr.offsetHeight : 0;
      els.m = { th17, tw17, thBn: thB - userNat, userNat, n0, bioNat: Math.max(0, n1 - n0), nameEl, usr, bio, dh: els.dock.offsetHeight, rad };
      if (usr) css(usr, { position: 'absolute', left: '0', top: '100%', 'white-space': 'nowrap' });
      if (bio) css(bio, { height: 'auto' });
      els.m.nameH = nameEl ? nameEl.offsetHeight : 24;
      css(title, { 'transform-origin': '0 0' }); els.mKey = key;
      return els.m;
    };
    const draw = () => {
      if (!els || !els.c.isConnected) return;
      const { c, cover, title, scroll, btns, shade } = els, vh = wrap.clientHeight || innerHeight, w = c.clientWidth;
      if (!w) return;
      const m = measure(w);
      const ch = Math.round(Math.min(w, vh * .52)), p = clamp(st.p, 0, 1), q = clamp(p / .7, 0, 1), g = q * q * (3 - 2 * q), A = 94, T = 49;
      const rev = clamp((p - .25) / .75, 0, 1), tail = m.dh ? m.dh + 30 : 0;
      const ty0 = T + A + 14, sTop = ty0 + m.nameH + 4;
      const mid = Math.min(vh - 40, ch + tail);
      const big = Math.min(vh - 40, m.bioNat ? Math.max(mid, ch + 6 + m.bioNat + tail) : mid);
      const small = Math.min(mid, sTop + (tail || 24));
      const a = (mid - small) / .7, b = (big - mid) / .3, slope = a > 0 && b > 0 ? 2 * a * b / (a + b) : 0;
      const t = p < .7 ? q : (p - .7) / .3, y0 = p < .7 ? small : mid, y1 = p < .7 ? mid : big;
      const m0 = p < .7 ? 0 : slope * .3, m1 = p < .7 ? slope * .7 : 0, t2 = t * t, t3 = t2 * t;
      c.dataset.p = p;
      const H = (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * y1 + (t3 - t2) * m1, off = big - H;
      const k = w + '|' + big + '|' + ch;
      if (els.k !== k || els.km !== m) {
        els.k = k; els.km = m;
        css(c, { height: big + 'px', 'max-height': big + 'px' });
        css(cover, { left: '0', top: '0', width: '100%', height: ch + 'px', 'border-radius': '0' });
        css(scroll, { top: (ch + 6) + 'px', bottom: (m.dh + 24) + 'px' });
        if (m.nameEl) css(m.nameEl, { 'font-size': els.nB + 'px' });
      }
      if (st.pull) css(c, { translate: '0 ' + st.pull + 'px' }); else c.style.removeProperty('translate');
      css(c, { 'clip-path': 'inset(' + off + 'px 0 0 0 round ' + m.rad + 'px)' });
      const sc = lerp(A / ch, 1, g), cy = lerp(T + A / 2, ch / 2, g);
      const rt = lerp(ch / 2, m.rad, g) + 'px ', rb = lerp(ch / 2, 0, g) + 'px';
      css(cover, { transform: 'translate3d(' + (w - w * sc) / 2 + 'px,' + (off + cy - ch * sc / 2) + 'px,0) scale(' + sc + ')',
        'clip-path': 'inset(0 ' + lerp((w - ch) / 2, 0, g) + 'px round ' + rt + rt + rb + ' ' + rb + ')' });
      shade.style.opacity = String(g); c.style.setProperty('--pcq', g.toFixed(3));
      const ns = lerp(17 / els.nB, 1, g), tw = m.tw17;
      css(title, { transform: 'translate3d(' + lerp((w - tw) / 2, 18, g) + 'px,' + (off + lerp(ty0, ch - m.nameH - m.userNat - 14, g)) + 'px,0) scale(' + ns + ')' });
      if (m.usr) css(m.usr, { opacity: String(rev) });
      if (m.bio) css(m.bio, { opacity: String(rev) });
      const d = lerp(sTop - ch - 6, 0, g);
      css(scroll, { transform: 'translate3d(0,' + (off + d) + 'px,0)', 'clip-path': 'inset(0 0 ' + Math.max(0, off + d) + 'px 0)' });
      [btns, c.querySelector('.pc-grab'), c.querySelector('.pc-x')].forEach(el => css(el, { translate: '0 ' + off + 'px', transition: 'none' }));
    };
    const ease = (() => { const x1 = .32, y1 = .72, x2 = 0, y2 = 1, cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
      const sx = t => ((ax * t + bx) * t + cx) * t, sy = t => ((ay * t + by) * t + cy) * t, dx = t => (3 * ax * t + 2 * bx) * t + cx;
      return x => { let t = x; for (let k = 0; k < 8; k++) { const e = sx(t) - x; if (Math.abs(e) < 1e-5) break; const d = dx(t); if (Math.abs(d) < 1e-6) break; t -= e / d; } return sy(clamp(t, 0, 1)); }; })();
    const go = to => {
      cancelAnimationFrame(st.raf);
      if (reduced()) { st.p = to; draw(); return; }
      const from = st.p, t0 = performance.now(), dur = 420 + 380 * Math.abs(to - from);
      const step = now => {
        const t = clamp((now - t0) / dur, 0, 1);
        st.p = from + (to - from) * (1 - Math.pow(1 - t, 3)); draw();
        if (t < 1) st.raf = requestAnimationFrame(step);
      };
      st.raf = requestAnimationFrame(step);
    };

    let y0 = 0, p0 = 0, s0 = 0, on = false, moved = false, until = 0, lastY = 0, lastT = 0, vel = 0, scrolling = false, fired = false;
    const start = (y, target) => {
      if (!els || target.closest('.pc-sheet-wrap, .pc-pop, .pc-x, .pc-btns, .pc-chip') || !target.closest('.pc-card')) return false;
      cancelAnimationFrame(st.raf); css(els.c, { transition: 'transform .45s cubic-bezier(.22,1,.36,1)' }); on = true; moved = scrolling = fired = false; y0 = lastY = y; p0 = st.p; s0 = els.scroll.scrollTop; lastT = performance.now(); vel = 0; return true;
    };
    const move = y => {
      const d = y - y0, now = performance.now(); vel = (y - lastY) / Math.max(1, now - lastT); lastY = y; lastT = now;
      if (!moved && Math.abs(d) < 6) return; moved = true; if (fired) return; st.pull = 0;
      const sc = els.scroll;
      if (p0 > .9 && sc.scrollHeight > sc.clientHeight + 1 && (d < 0 || s0 > 0)) { scrolling = true; sc.scrollTop = s0 - d; return; }
      if (p0 < .01 && d > 0) { st.p = 0; st.pull = d; draw(); return; }
      if (d < -22 && p0 < .5) { fired = true; buzz(); go(1); return; }
      if (d > 22 && p0 > .5) { fired = true; buzz(); go(0); return; }
      st.p = clamp(p0 - d / 300, 0, 1); draw();
    };
    const end = () => {
      if (!on) return; on = false;
      if (!moved) return;
      until = performance.now() + 350;
      if (scrolling || fired) return;
      if (st.pull) {
        if (st.pull > 70 || vel > .6) { wrap._close?.(); return; }
        st.pull = 0; css(els.c, { transition: 'translate .45s cubic-bezier(.22,1,.36,1), transform .45s cubic-bezier(.22,1,.36,1)' }); draw();
        setTimeout(() => { if (els) css(els.c, { transition: 'transform .45s cubic-bezier(.22,1,.36,1)' }); }, 460);
      }
      go(vel < -.35 ? 1 : vel > .35 ? 0 : st.p > .5 ? 1 : 0);
    };
    wrap.addEventListener('touchstart', e => start(e.touches[0].clientY, e.target), { passive: true });
    wrap.addEventListener('touchmove', e => { if (!on) return; e.preventDefault(); move(e.touches[0].clientY); }, { passive: false });
    wrap.addEventListener('touchend', end); wrap.addEventListener('touchcancel', end);
    wrap.addEventListener('mousedown', e => {
      if (e.button || !start(e.clientY, e.target)) return;
      const mm = ev => move(ev.clientY), up = () => { removeEventListener('mousemove', mm); removeEventListener('mouseup', up); end(); };
      addEventListener('mousemove', mm); addEventListener('mouseup', up);
    });
    wrap.addEventListener('click', e => {
      const onPfp = e.target.closest('.pc-bg');
      if (performance.now() < until || onPfp) { e.stopPropagation(); e.preventDefault(); }
      if (onPfp && performance.now() >= until) { buzz(); go(st.p > .5 ? 0 : 1); }
    }, true);
    wrap.addEventListener('dragstart', e => e.preventDefault());
    wrap.addEventListener('wheel', e => {
      if (!els || e.target.closest('.pc-sheet-wrap, .pc-pop')) return;
      e.preventDefault();
      if (e.deltaY > 0) { if (st.p < .5) go(1); else els.scroll.scrollTop += e.deltaY; }
      else if (els.scroll.scrollTop > 0) els.scroll.scrollTop += e.deltaY;
      else if (st.p > .5) go(0);
    }, { passive: false });

    wrap.classList.add('hx');
    setup();
    new MutationObserver(() => { setup(); draw(); const s = wrap.querySelector('.pc-sheet'); if (s) sheet(s); }).observe(wrap, { childList: true, subtree: true });
    if (window.ResizeObserver) new ResizeObserver(draw).observe(wrap);
  }

  function sheet(sh){
    if (sh.dataset.hx) return;
    const top = sh.querySelector('.pc-sh-top'), cover = sh.querySelector('.pc-sh-av'); if (!top || !cover) return;
    sh.dataset.hx = '1';
    const title = top.querySelector('div'), pen = cover.querySelector(':scope > i');
    const st = { p: 1, raf: 0 };
    css(top, { 'margin-top': '0px' });
    const gap = top.offsetTop;
    let band = null;
    let lockW = 0, lockH = 0;
    const shade = shadeFor(cover), x = sh.querySelector('.pc-sx');
    const xTop = x ? parseFloat(getComputedStyle(x).top) || 0 : 0;
    const draw = () => {
      if (!sh.isConnected) return;
      const cs = getComputedStyle(sh), pl = parseFloat(cs.paddingLeft) || 0, pr = parseFloat(cs.paddingRight) || 0, pt = parseFloat(cs.paddingTop) || 0;
      const w = sh.clientWidth, ch = w === lockW ? lockH : (lockW = w, lockH = Math.round(Math.min(w * .78, innerHeight * .4)));
      const e = st.p, p = st.p, hh = p <= 1 ? lerp(ch, MID, p) : lerp(MID, NAV, p - 1);
      css(top, { 'touch-action': 'none', display: 'block', position: 'relative', top: '0px', height: hh + 'px', 'min-height': hh + 'px',
        margin: -gap + 'px ' + -pr + 'px 14px ' + -pl + 'px', padding: '0', 'z-index': '6', overflow: 'visible', background: cs.backgroundColor, flex: '0 0 auto' });
      if (band == null && sh.scrollTop === 0) { const d = top.getBoundingClientRect().top - sh.getBoundingClientRect().top - sh.clientTop; band = (d > .5 && d < 80) ? d : 0; }
      morph({ cover, title, shade, band: band || 0 }, e, w, ch, 0, 0);
      css(cover, { filter: 'none' });
      const onPhoto = e < .5;
      title?.querySelectorAll('h3, p').forEach(t => { if (onPhoto) css(t, { color: '#fff' }); else t.style.removeProperty('color'); });
      if (x) { css(x, { 'z-index': '9' });
        if (onPhoto) css(x, { color: '#fff', filter: 'drop-shadow(0 1px 4px rgba(0,0,0,.6))' }); else { x.style.removeProperty('color'); x.style.removeProperty('filter'); } }
      cover.querySelectorAll(':scope > span:not(.hx-shade)').forEach(x => { fill(x); css(x, { display: 'grid', 'place-items': 'center' }); x.querySelectorAll('img').forEach(fill); });
      if (pen) css(pen, { right: '10px', bottom: '10px', left: 'auto', top: 'auto', 'z-index': '3', opacity: String(1 - clamp(p - 1, 0, 1)), 'pointer-events': (1 - clamp(p - 1, 0, 1)) > .3 ? 'auto' : 'none', transform: 'scale(' + lerp(1, .75, clamp(p, 0, 1)) + ')' });
    };
    let step = 1, y0 = null, fired = false;
    const go = to => {
      cancelAnimationFrame(st.raf); step = to;
      if (reduced()) { st.p = to; draw(); return; }
      const from = st.p, t0 = performance.now();
      const tick = now => {
        const t = clamp((now - t0) / 460, 0, 1);
        st.p = from + (to - from) * (1 - Math.pow(1 - t, 5)); draw();
        if (t < 1) st.raf = requestAnimationFrame(tick);
      };
      st.raf = requestAnimationFrame(tick);
    };
    const release = () => { y0 = null; };
    sh.addEventListener('touchstart', e => {
      fired = false; y0 = e.target.closest('.pc-sh-top, .pc-handle, .pc-sx') ? e.touches[0].clientY : null;
    }, { passive: true });
    sh.addEventListener('touchmove', e => {
      if (y0 == null) return;
      const d = e.touches[0].clientY - y0;
      e.preventDefault(); e.stopPropagation();
      if (fired || Math.abs(d) < 6) return;
      const to = d < 0 ? step + 1 : step - 1;
      if (Math.abs(d) >= 80 && to >= 0 && to <= 2) { fired = true; css(cover, { transform: 'none' }); buzz(); go(to); return; }
    }, { passive: false });
    sh.addEventListener('touchend', release); sh.addEventListener('touchcancel', release);
    sh.addEventListener('wheel', e => {
      if (!e.target.closest('.pc-sh-top, .pc-handle, .pc-sx')) return;
      e.preventDefault();
      if (step < 2 && e.deltaY > 0) go(step + 1);
      else if (e.deltaY < 0 && step > 0) go(step - 1);
    }, { passive: false });
    sh._hxGo = go;
    { let ty = 0, tt = 0, tv = 0, raf = 0;
      const stop = () => { cancelAnimationFrame(raf); sh.style.removeProperty('scroll-behavior'); };
      let skip = false;
      sh.addEventListener('touchstart', e => { stop(); skip = !!e.target.closest('.pc-sh-top, .pc-handle, .pc-sx'); ty = e.touches[0].clientY; tt = performance.now(); tv = 0; }, { passive: true });
      sh.addEventListener('touchmove', e => { const y = e.touches[0].clientY, n = performance.now(); const v = (y - ty) / Math.max(1, n - tt); tv = tv * .6 + v * .4; ty = y; tt = n; }, { passive: true });
      sh.addEventListener('touchend', () => {
        const v = tv, started = performance.now() - tt; if (skip || reduced() || Math.abs(v) < .25 || started > 90) return;
        const a0 = sh.scrollTop;
        setTimeout(() => {
          const a1 = sh.scrollTop;
          setTimeout(() => {
            if (Math.abs(sh.scrollTop - a1) > .5) return;
            const dist = clamp(-v * 150, -150, 150), from = sh.scrollTop, max = sh.scrollHeight - sh.clientHeight, to = clamp(from + dist, 0, max);
            if (Math.abs(to - from) < 4) return;
            const t0 = performance.now(), dur = 650;
            sh.style.setProperty('scroll-behavior', 'auto', 'important');
            const tick = now => { const t = Math.min(1, (now - t0) / dur); sh.scrollTop = from + (to - from) * (1 - Math.pow(1 - t, 3)); if (t < 1) raf = requestAnimationFrame(tick); else sh.style.removeProperty('scroll-behavior'); };
            raf = requestAnimationFrame(tick);
          }, 50);
        }, 40);
      }, { passive: true });
    }
    sh.addEventListener('focusin', e => { if (e.target.matches('textarea, input')) sh.style.scrollPaddingTop = '64px'; });
    const handle = sh.querySelector('.pc-handle');
    if (handle) { const hTop = handle.offsetTop; css(handle, { position: 'sticky', top: hTop + 'px', 'z-index': '9' }); }
    if (x) {
      const padR = parseFloat(getComputedStyle(sh).paddingRight) || 0;
      css(x, { position: 'sticky', top: xTop + 'px', right: 'auto', left: 'auto', display: 'block', 'margin-left': 'auto', 'margin-right': (14 - padR) + 'px',
        'margin-bottom': '-28px', 'z-index': '9', 'will-change': 'transform' });
    }
    new MutationObserver(() => draw()).observe(cover, { childList: true, subtree: true });
    if ('IntersectionObserver' in window && !reduced()) {
      const items = [...sh.querySelectorAll('.pc-grid > *, .pc-save, .pc-foot')];
      items.forEach(el => el.classList.add('rv'));
      const io = new IntersectionObserver(es => {
        let i = 0;
        es.forEach(en => { if (!en.isIntersecting) return; const el = en.target; io.unobserve(el);
          el.style.animationDelay = (i++ * 70) + 'ms'; el.classList.add('rv-in');
          setTimeout(() => { el.style.animationDelay = ''; }, 900); });
      }, { root: sh, threshold: .06 });
      items.forEach(el => io.observe(el));
    }
    draw(); requestAnimationFrame(draw);
  }

  const shell = document.getElementById('appShell') || document.body;
  new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(n => { if (n.classList?.contains('pc-wrap')) card(n); }))).observe(shell, { childList: true });
})();

(function(){ const b = document.getElementById('btnHeaderProfile'); b?.addEventListener('click', e => { e.preventDefault(); e.stopImmediatePropagation(); window.__yMyPage?.(); }, true); })();
