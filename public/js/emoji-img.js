// Keyboard wali emoji ko website wali (Twemoji) emoji me badalta hai
(() => {
  const base = "https://cdn.jsdelivr.net/gh/jdecked/twemoji@main/assets/svg/";
  const re = /\p{Regional_Indicator}{2}|[#*0-9]️?⃣|(?![©®™])\p{Extended_Pictographic}(?:️|\p{Emoji_Modifier}|[\u{E0020}-\u{E007F}])*(?:‍\p{Extended_Pictographic}(?:️|\p{Emoji_Modifier})*)*/gu;
  const failed = new Set();
  // twemoji file name: fe0f sirf tab hatta hai jab emoji me joiner (200d) na ho
  const url = (e) => base + [...(e.includes("‍") ? e : e.replace(/️/g, ""))].map((c) => c.codePointAt(0).toString(16)).join("-") + ".svg";
  const has = (s) => { re.lastIndex = 0; const r = re.test(s); re.lastIndex = 0; return r; };
  const img = (e) => {
    const i = document.createElement("img");
    i.className = "ny-emoji";
    i.alt = e;
    i.draggable = false;
    i.decoding = "sync";
    // load fail ho to normal emoji hi rehne do, dobara convert mat karo (warna flicker loop)
    i.onerror = () => { failed.add(e); i.replaceWith(document.createTextNode(e)); };
    i.src = url(e);
    return i;
  };
  const SKIP = "textarea,input,script,style,title,.ny-emoji,#fmtMirror";
  const convert = (n) => {
    if (!n.parentElement || n.parentElement.closest(SKIP) || !has(n.nodeValue)) return false;
    const frag = document.createDocumentFragment();
    let last = 0, done = false;
    for (const m of n.nodeValue.matchAll(re)) {
      if (failed.has(m[0])) continue;
      frag.append(n.nodeValue.slice(last, m.index), img(m[0]));
      last = m.index + m[0].length;
      done = true;
    }
    if (!done) return false;
    frag.append(n.nodeValue.slice(last));
    n.replaceWith(frag);
    return true;
  };
  const walk = (root) => {
    if (root.nodeType === 3) return convert(root);
    if (root.nodeType !== 1) return false;
    const nodes = [];
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (tw.nextNode()) nodes.push(tw.currentNode);
    return nodes.map(convert).includes(true);
  };

  // text box ke overlay me: asli emoji ki jagah (width) wahi, upar se website wali photo
  window.__nyHasEm = has;
  window.__nyEmNow = walk;
  window.__nyEmWrap = (root) => {
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (tw.nextNode()) nodes.push(tw.currentNode);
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
    // observer ke andar hi (screen paint hone se pehle) convert, taaki size uchhle nahi
    const mo = new MutationObserver((records) => {
      let changed = false;
      for (const r of records) {
        const list = r.type === "characterData" ? [r.target] : r.addedNodes;
        for (const n of list) if (n.isConnected && walk(n)) changed = true;
      }
      mo.takeRecords();
      if (changed) window.__nyFit?.();
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();
})();
