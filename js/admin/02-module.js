import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
import { getAuth, setPersistence, browserLocalPersistence, browserSessionPersistence, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, sendPasswordResetEmail, signOut } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDZWHHSGkbdN5NLRdBKwecHHf7m2yu5cAk",
  authDomain: "yuki-820b3.firebaseapp.com",
  projectId: "yuki-820b3",
  storageBucket: "yuki-820b3.firebasestorage.app",
  messagingSenderId: "1055284096143",
  appId: "1:1055284096143:web:f9463859371eb606db14fa"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
let db, collection, onSnapshot, doc, setDoc, deleteDoc;
async function loadFs(){ if(db) return; const m = await import("https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js"); ({collection,onSnapshot,doc,setDoc,deleteDoc} = m); db = m.getFirestore(app); }
const $ = id => document.getElementById(id);
const ADMIN_UIDS = ["i2mKbJUdnSSWTCVsIxIbg8Bg1q22"]; /* same uid as in Firestore rules */
let stopFeedback = null;
let firstRender = true, shownAvg = 0;

/* ---- login stays saved on this device until Sign out ---- */
/* Firebase already saves login locally by default; no await here so a blocked storage can never freeze the page */
setPersistence(auth, browserLocalPersistence).catch(e => console.warn("persistence", e));

const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6L12 2z"/></svg>';
const starsHtml = (n) => { n = Math.round(n); return [1,2,3,4,5].map(i => STAR.replace("<svg", `<svg class="${i<=n?"on":""}"`)).join(""); };

/* ---- login ---- */
const withTimeout = (p, ms = 1500) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);
const msg = (t, ok = false) => { const m = $("loginError"); m.textContent = t; m.classList.toggle("ok", ok); };
async function remember() {
  try { await withTimeout(setPersistence(auth, $("remember").checked ? browserLocalPersistence : browserSessionPersistence)); } catch(e) {}
}
["loginBtn","googleBtn"].forEach(id => $(id).dataset.label = $(id).innerHTML);
function busy(btn, on, label) { btn.disabled = on; btn.innerHTML = on ? '<div class="spin"></div><span>' + label + '</span>' : btn.dataset.label; }
$("loginForm").addEventListener("submit", async e => {
  e.preventDefault(); msg(""); busy($("loginBtn"), true, "Signing in…");
  try { await remember(); await signInWithEmailAndPassword(auth, $("email").value.trim(), $("password").value); }
  catch(err) { msg("Sign in failed: " + (err.code || err.message)); }
  finally { busy($("loginBtn"), false); }
});
$("googleBtn").addEventListener("click", async () => {
  msg(""); busy($("googleBtn"), true, "Opening Google…");
  try { await remember(); await signInWithPopup(auth, new GoogleAuthProvider()); }
  catch(err) { msg("Google sign in failed: " + (err.code || err.message)); }
  finally { busy($("googleBtn"), false); }
});
$("forgot").addEventListener("click", async () => {
  const em = $("email").value.trim();
  if (!em) { msg("Enter your email above first."); $("email").focus(); return; }
  try { await sendPasswordResetEmail(auth, em); msg("Reset link sent to " + em, true); }
  catch(err) { msg("Could not send reset email: " + (err.code || err.message)); }
});
$("logout").addEventListener("click", () => signOut(auth));

/* ---- popup control: one button, sends popup to users whose account is older than 2 hours ---- */
const MIN_ACCOUNT_AGE_MS = 2 * 60 * 60 * 1000;
$("popupResend").addEventListener("click", async () => {
  const btn = $("popupResend"), label = btn.querySelector("span"), note = $("popupMsg");
  btn.disabled = true; label.textContent = "Sending…"; note.textContent = "";
  try {
    await setDoc(doc(db, "appSettings", "feedback"), { popupEnabled:true, popupVersion:Date.now(), minAccountAgeMs:MIN_ACCOUNT_AGE_MS, updatedAt:new Date() }, { merge:true });
    label.textContent = "Popup sent ✓"; note.textContent = "Users with accounts older than 2 hours will see it.";
  } catch(err) {
    label.textContent = "Send popup again"; note.textContent = "Could not send: " + (err.code || "check Firestore rules");
  }
  setTimeout(() => { label.textContent = "Send popup again"; btn.disabled = false; }, 2000);
});

/* ---- delete feedback ---- */
$("feedbackList").addEventListener("click", async e => {
  const b = e.target.closest("[data-del]"); if (!b) return;
  if (!confirm("Delete this feedback?")) return;
  b.disabled = true;
  const row = b.closest(".review");
  try { await deleteDoc(doc(db, "feedback", b.dataset.del)); row?.classList.add("out"); }
  catch(err) { alert("Delete failed: " + (err.code || err.message)); b.disabled = false; }
});

/* ---- helpers ---- */
function safe(v){return v == null ? "" : String(v)}
function escapeHtml(v){return safe(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
const COLORS = ["#e0845a","#5a8fe0","#9b6be0","#1ea88a","#d9578b","#c79a2b","#4aa3c7"];
function colorFor(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return COLORS[h%COLORS.length]}
function ago(d){
  if(!d) return "";
  const s = Math.max(0,(Date.now()-d.getTime())/1000);
  if(s<60) return "just now";
  const m=s/60; if(m<60) return Math.floor(m)+" min ago";
  const h=m/60; if(h<24) return Math.floor(h)+" hr ago";
  const dd=h/24; if(dd<30) { const n=Math.floor(dd); return n+(n===1?" day ago":" days ago"); }
  return d.toLocaleDateString();
}
function countTo(el, to, ms=900){
  const from = shownAvg, t0 = performance.now();
  const step = t => { const k=Math.min(1,(t-t0)/ms), e=1-Math.pow(1-k,3); el.textContent=(from+(to-from)*e).toFixed(1); if(k<1) requestAnimationFrame(step); else shownAvg=to; };
  requestAnimationFrame(step);
}
const getRating = x => Math.max(0,Math.min(5,Number(x.rating ?? x.stars ?? 0)));

/* ---- rating overview ---- */
const LABELS = ["Excellent","Good","Average","Poor","Bad"];
function showStats(items) {
  const total = items.length;
  const counts = [5,4,3,2,1].map(n => items.filter(x => Math.round(getRating(x)) === n).length);
  const avg = total ? items.reduce((a,x)=>a+getRating(x),0)/total : 0;
  countTo($("avg"), avg);
  $("avgStars").innerHTML = starsHtml(avg);
  $("based").textContent = `Based on ${total} review${total===1?"":"s"}`;
  const max = Math.max(1,...counts);
  if (!$("stats").children.length) {
    $("stats").innerHTML = counts.map((n,i)=>`<div class="bar"><span>${LABELS[i]}</span><div class="track"><div class="fill"></div></div><span class="n"></span></div>`).join("");
  }
  [...$("stats").children].forEach((row,i)=>{
    row.querySelector(".n").textContent = counts[i];
    const w = total ? (counts[i]/max)*100 : 0;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{ row.querySelector(".fill").style.width = w+"%"; }));
  });
}

/* ---- feedback list ---- */
function renderFeedback(items) {
  $("feedbackCount").textContent = `${items.length} ${items.length===1?"entry":"entries"}`;
  showStats(items);
  const list = $("feedbackList");
  if (!items.length) { list.innerHTML = '<div class="empty">No feedback submitted yet.</div>'; return; }
  list.innerHTML = items.map((x,i) => {
    const name = safe(x.displayName || x.name || x.username || x.email || "Anonymous");
    const rating = getRating(x);
    const comment = safe(x.comment || x.feedback || x.message || x.text || "No written comment.");
    const pfpRaw = safe(x.photoURL || x.photoUrl || x.pfp || x.avatar || x.avatarUrl || x.profilePic || x.profilePicture || x.profileImage || x.picture || x.image);
    const pfp = /^(https?:|data:image\/)/i.test(pfpRaw) ? pfpRaw : "";
    const user = x.username ? "@"+safe(x.username) : "";
    const email = safe(x.email);
    const follow = x.followUp === true ? "Follow-up: Yes" : (x.followUp === false ? "Follow-up: No" : "");
    const dateObj = x.createdAt?.toDate ? x.createdAt.toDate() : null;
    const when = dateObj ? ago(dateObj) : (x.createdAt ? safe(x.createdAt) : "");
    const full = dateObj ? dateObj.toLocaleString() : "";
    const meta = [user,email,full,follow].filter(Boolean).join(" · ");
    const delay = firstRender ? `style="animation:rise .5s var(--ease) ${Math.min(i,8)*.06}s both"` : "";
    return `<article class="review" ${delay}>
      <div class="rtop">
        <div class="av" style="background:${colorFor(name)}">${escapeHtml(name.trim().charAt(0).toUpperCase()||"?")}${pfp ? `<img src="${escapeHtml(pfp)}" alt="" referrerpolicy="no-referrer" loading="lazy" onerror="this.remove()">` : ""}</div>
        <div class="rmain">
          <div class="rrow"><div class="name">${escapeHtml(name)}</div><div class="when">${escapeHtml(when)}</div></div>
          <div class="rate"><span class="stars sm">${starsHtml(rating)}</span><span>(${rating.toFixed(1)})</span></div>
          ${meta ? `<div class="meta">${escapeHtml(meta)}</div>` : ""}
        </div>
      </div>
      <div class="comment">${escapeHtml(comment)}</div>
      <button type="button" class="del" data-del="${escapeHtml(x.id)}">Delete</button>
    </article>`;
  }).join("");
  firstRender = false;
}

/* ---- live data ---- */
async function startDashboard() {
  await loadFs();
  $("login").classList.add("hidden"); $("dashboard").classList.remove("hidden");
  firstRender = true; shownAvg = 0; $("stats").innerHTML = "";
  stopFeedback?.();
  stopFeedback = onSnapshot(collection(db,"feedback"), snap => {
    const items = snap.docs.map(d=>({id:d.id,...d.data()}));
    items.sort((a,b)=>{
      const now=Date.now(), ta=a.createdAt?.toMillis?.()??(a.createdAt===null?now:0), tb=b.createdAt?.toMillis?.()??(b.createdAt===null?now:0);
      return tb-ta;
    });
    renderFeedback(items);
  }, err => { $("feedbackList").innerHTML = '<div class="empty"></div>'; $("feedbackList").firstChild.textContent = "Could not load feedback (" + (err.code || "error") + "). Check Firestore rules: only the admin account can read."; });
}

/* ---- auth state (boot splash hides only after Firebase restores the saved session) ---- */
function hideBoot(){ const b=$("boot"); if(!b) return; b.classList.add("gone"); setTimeout(()=>b.remove(),400); }
/* safety: if Firebase doesn't answer in 3s, show login instead of spinning forever */
setTimeout(() => { if ($("dashboard").classList.contains("hidden")) $("login").classList.remove("hidden"); hideBoot(); }, 2500);
onAuthStateChanged(auth, user => {
  if(user && !ADMIN_UIDS.includes(user.uid)) {
    $("loginError").textContent = "This account is not admin (uid: " + user.uid + "). Sign in with the admin account.";
    signOut(auth); return;
  }
  if(user) { startDashboard().catch(e => console.warn(e)).finally(hideBoot); return; }
  stopFeedback?.();
  $("dashboard").classList.add("hidden"); $("login").classList.remove("hidden");
  hideBoot();
});
