// Keyboard wali emoji ko website wali (Twemoji) emoji me badalta hai
(() => {
  const base = "https://cdn.jsdelivr.net/gh/jdecked/twemoji@main/assets/svg/";
  const re = /\p{Regional_Indicator}{2}|[#*0-9]\ufe0f?\u20e3|(?![©®™])\p{Extended_Pictographic}(?:\ufe0f|\p{Emoji_Modifier}|[\u{E0020}-\u{E007F}])*(?:\u200d\p{Extended_Pictographic}(?:\ufe0f|\p{Emoji_Modifier})*)*/gu;
  const nonAscii = /[^\x00-\x7F]/;
  const failed = new Set();
  // twemoji file name: fe0f sirf tab hatta hai jab emoji me joiner (200d) na ho
  const url = (e) => base + [...(e.includes("\u200d") ? e : e.replace(/\ufe0f/g, ""))].map((c) => c.codePointAt(0).toString(16)).join("-") + ".svg";
  const has = (s) => {
    if (!s || !nonAscii.test(s)) return false;
    re.lastIndex = 0;
    const r = re.test(s);
    re.lastIndex = 0;
    return r;
  };
  const img = (e) => {
    const i = document.createElement("img");
    i.className = "ny-emoji";
    i.alt = e;
    i.draggable = false;
    i.decoding = "async";
    // load fail ho to normal emoji hi rehne do, dobara convert mat karo (warna flicker loop)
    i.onerror = () => { failed.add(e); i.replaceWith(document.createTextNode(e)); };
    i.src = url(e);
    return i;
  };
  const SKIP = "textarea,input,script,style,title,svg,.ny-emoji,#fmtMirror";
  const convert = (n) => {
    const v = n.nodeValue;
    if (!v || !nonAscii.test(v)) return false;
    const p = n.parentElement;
    if (!p || p.closest(SKIP) || !has(v)) return false;
    const frag = document.createDocumentFragment();
    let last = 0, done = false;
    for (const m of v.matchAll(re)) {
      if (failed.has(m[0])) continue;
      frag.append(v.slice(last, m.index), img(m[0]));
      last = m.index + m[0].length;
      done = true;
    }
    if (!done) return false;
    frag.append(v.slice(last));
    n.replaceWith(frag);
    return true;
  };
  const walk = (root) => {
    if (!root) return false;
    if (root.nodeType === 3) return convert(root);
    if (root.nodeType !== 1) return false;
    if (root.classList?.contains("ny-emoji") || root.tagName === "SVG" || root.tagName === "IMG" || root.tagName === "SCRIPT" || root.tagName === "STYLE") return false;
    const tc = root.textContent;
    if (!tc || !nonAscii.test(tc)) return false;
    const nodes = [];
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) {
      if (nonAscii.test(tw.currentNode.nodeValue)) nodes.push(tw.currentNode);
    }
    let hit = false;
    for (let i = 0; i < nodes.length; i++) if (convert(nodes[i])) hit = true;
    return hit;
  };

  // text box ke overlay me: asli emoji ki jagah (width) wahi, upar se website wali photo
  window.__nyHasEm = has;
  window.__nyEmNow = walk;
  window.__nyEmWrap = (root) => {
    if (!root || !nonAscii.test(root.textContent || "")) return;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (tw.nextNode()) {
      if (nonAscii.test(tw.currentNode.nodeValue)) nodes.push(tw.currentNode);
    }
    nodes.forEach((n) => {
      if (!has(n.nodeValue)) return;
      const frag = document.createDocumentFragment();
      let last = 0;
      for (const m of n.nodeValue.matchAll(re)) {
        if (failed.has(m[0])) continue;
        const box = document.createElement("span");
        box.className = "fm-em";
        box.style.backgroundImage = `url("${url(m[0])}")`;
        const ghost = document.createElement("span");
        ghost.textContent = m[0];
        box.append(ghost);
        const probe = new Image();
        probe.onerror = () => { failed.add(m[0]); box.style.backgroundImage = ""; ghost.style.opacity = "1"; };
        probe.src = url(m[0]);
        frag.append(n.nodeValue.slice(last, m.index), box);
        last = m.index + m[0].length;
      }
      frag.append(n.nodeValue.slice(last));
      n.replaceWith(frag);
    });
  };

  const start = () => {
    walk(document.body);
    const msgBox = document.getElementById("messagesContainer");
    // observer ke andar hi (screen paint hone se pehle) convert, taaki size uchhle nahi
    const mo = new MutationObserver((records) => {
      const fitNodes = [];
      for (let i = 0; i < records.length; i++) {
        const r = records[i];
        if (r.type === "characterData") {
          const n = r.target;
          if (n.isConnected && walk(n) && msgBox && msgBox.contains(n)) fitNodes.push(n);
        } else {
          for (let j = 0; j < r.addedNodes.length; j++) {
            const n = r.addedNodes[j];
            if (n.isConnected && walk(n) && msgBox && msgBox.contains(n)) fitNodes.push(n);
          }
        }
      }
      mo.takeRecords();
      if (fitNodes.length) window.__nyFit?.(fitNodes);
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();
})();

(() => {
  const base = "https://cdn.jsdelivr.net/gh/jdecked/twemoji@main/assets/svg/";
  const top = ["2764","1f44d","1f525","1f970","1f602","1f923","1f60d","1f62d","1f64f","1f60a","1f605","1f60e","1f914","1f621","1f973","1f634","1f44f","1f4af","2728","1f389","1f44b","1f918","1f92d","1f60f","1f622","1f631","1f92f","1f929"];
  const run = () => top.forEach((c) => { const i = new Image(); i.decoding = "async"; i.src = base + c + ".svg"; });
  if ("requestIdleCallback" in window) requestIdleCallback(run); else setTimeout(run, 800);
})();
