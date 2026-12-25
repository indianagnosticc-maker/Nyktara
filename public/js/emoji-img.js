// Keyboard wali emoji ko photo wali emoji me badalta hai
(() => {
  const base = "https://cdn.jsdelivr.net/gh/jdecked/twemoji@main/assets/svg/";
  const file = (e) => [...e].map((c) => c.codePointAt(0).toString(16)).filter((h) => h !== "fe0f").join("-") + ".svg";
  const img = (e) => {
    const i = document.createElement("img");
    i.className = "ny-emoji";
    i.src = base + file(e);
    i.alt = e;
    i.draggable = false;
    i.loading = "lazy";
    i.onerror = () => i.replaceWith(document.createTextNode(e));
    return i;
  };
  const re = /\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic})*/gu;
  const walk = (root) => {
    const nodes = [];
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement.closest("textarea,input,script,style,.ny-emoji,.emoji-item,.emoji-tab") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    while (tw.nextNode()) if (re.test(tw.currentNode.nodeValue)) nodes.push(tw.currentNode);
    re.lastIndex = 0;
    nodes.forEach((n) => {
      const frag = document.createDocumentFragment();
      let last = 0;
      for (const m of n.nodeValue.matchAll(re)) {
        frag.append(n.nodeValue.slice(last, m.index), img(m[0]));
        last = m.index + m[0].length;
      }
      frag.append(n.nodeValue.slice(last));
      n.replaceWith(frag);
    });
  };
  const start = () => {
    walk(document.body);
    let queued = false;
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; walk(document.body); window.__nyFit?.(); });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();
})();
