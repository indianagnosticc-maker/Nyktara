// Telegram jaisa: size browser naapta hai, ye sirf right side ki khaali jagah hatata hai.
// Rule: width kam karo jab tak bubble ki height na badle (yaani koi line nayi na bane).
(() => {
  const box = document.getElementById("messagesContainer");
  if (!box) return;
  const root = document.documentElement;
  let queued = false;
  let rafId = 0;
  let gen = 0;
  let lastBub = root.dataset.pBub;
  let lastCw = 0;
  let needAll = true;
  const dirty = new Set();

  const skipTarget = (n) => {
    const el = n.nodeType === 1 ? n : n.parentElement;
    if (!el) return true;
    return !!el.closest("#typingIndicator,.ny-chips,.swipe-reply-ic,.msg-time,.dc-name,.msg-avatar");
  };

  const markNode = (n) => {
    if (!n || skipTarget(n)) return;
    const el = n.nodeType === 1 ? n : n.parentElement;
    if (!el) return;
    const own = el.closest(".msg-bubble");
    if (own) { dirty.add(own); return; }
    if (el === box) { needAll = true; return; }
    if (el.classList?.contains("chat-message-row")) {
      const b = el.querySelector(".msg-bubble");
      if (b) dirty.add(b);
      return;
    }
    el.querySelectorAll?.(".msg-bubble").forEach((b) => dirty.add(b));
  };

  const measure = (b, minTwoLines) => {
    b.style.removeProperty("width");
    if (!b.offsetWidth) return;
    const set = (w) => b.style.setProperty("width", w + "px", "important");
    b.classList.add("ny-measure"); // reaction pill width me nahi gina jaata
    const height = b.offsetHeight;
    // ek line wale message me sikodne ko kuch nahi (aur lambi chat tez khulti hai)
    if (height < minTwoLines) { b.classList.remove("ny-measure"); return; }
    let lo = 40, hi = b.offsetWidth;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      set(mid);
      if (b.offsetHeight > height || b.scrollWidth > b.clientWidth) lo = mid + 1;
      else hi = mid;
    }
    b.classList.remove("ny-measure");
    set(hi);
  };

  const fit = (targets) => {
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    queued = false;
    if (targets) {
      if (targets === true) { needAll = true; }
      else if (Array.isArray(targets)) { targets.forEach(markNode); }
      else { markNode(targets); }
    }
    const bubOn = root.dataset.pBub === "1";
    if (!bubOn) {
      if (lastBub === "1" || needAll) {
        box.querySelectorAll(".msg-bubble[style]").forEach((b) => {
          b.style.removeProperty("width");
          b.__fit = null;
        });
      }
      lastBub = root.dataset.pBub;
      dirty.clear();
      needAll = false;
      return;
    }
    const cw = box.clientWidth;
    if (!cw) return;
    if (lastBub !== "1" || cw !== lastCw) {
      lastBub = "1";
      lastCw = cw;
      needAll = true;
    }

    const list = needAll
      ? box.querySelectorAll(".msg-bubble:not(.emo):not(.ph):not(.is-deleted)")
      : [...dirty];
    needAll = false;
    dirty.clear();
    if (!list.length) return;

    const atEnd = box.scrollHeight - box.scrollTop - box.clientHeight < 6;
    let minTwoLines = 0;
    let changed = false;

    for (let i = 0; i < list.length; i++) {
      const b = list[i];
      if (!b.isConnected || b.__stop || b.__popping) continue;
      if (b.classList.contains("emo") || b.classList.contains("ph") || b.classList.contains("is-deleted")) continue;
      if (b.querySelector(".msg-quote,.msg-fwd,.msg-photo")) continue;
      if (b.__fit && b.__fit.g === gen && b.__fit.cw === cw && b.__fit.w === b.style.width) continue;
      if (!minTwoLines) minTwoLines = 2 * (parseFloat(getComputedStyle(b).lineHeight) || 20);
      const prevW = b.style.width;
      measure(b, minTwoLines);
      b.__fit = { g: gen, cw, w: b.style.width };
      if (b.style.width !== prevW) changed = true;
    }

    if (changed && atEnd) {
      const prev = box.style.scrollBehavior;
      box.style.scrollBehavior = "auto";
      box.scrollTop = box.scrollHeight;
      box.style.scrollBehavior = prev;
      window.__nySyncScrollState?.();
    }
  };

  const later = () => { if (!queued) { queued = true; rafId = requestAnimationFrame(() => fit()); } };

  window.__nyFit = fit;
  new MutationObserver((records) => {
    let any = false;
    for (let i = 0; i < records.length; i++) {
      const r = records[i];
      if (r.type === "characterData") {
        if (!skipTarget(r.target)) { markNode(r.target); any = true; }
      } else {
        for (let j = 0; j < r.addedNodes.length; j++) {
          const n = r.addedNodes[j];
          if (!skipTarget(n)) { markNode(n); any = true; }
        }
      }
    }
    if (any) later();
  }).observe(box, { childList: true, subtree: true, characterData: true });

  new MutationObserver(() => {
    gen++;
    needAll = true;
    later();
  }).observe(root, { attributes: true, attributeFilter: ["data-p-bub", "data-p-fs", "data-p-cb"] });

  new ResizeObserver(() => {
    const cw = box.clientWidth;
    if (cw && cw !== lastCw) {
      needAll = true;
      later();
    }
  }).observe(box);

  document.fonts?.ready.then(() => { gen++; needAll = true; later(); });
  later();
})();
