(() => {
  const QUICK = ["🤯", "❤️", "👍", "👎", "🔥", "🥰", "👏"];
  const EASE = "cubic-bezier(.22,1,.36,1)";
  let box = null;
  const still = () => document.documentElement.dataset.pRm === "1" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls, textContent: text || "" });

  function hide() {
    const b = box;
    if (!b) return;
    box = null;
    b.style.pointerEvents = "none";
    if (still()) return b.remove();
    b.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.85)" }], { duration: 180, easing: "ease", fill: "forwards" }).onfinish = () => b.remove();
  }

  function show({ app, menu, left, top, mine, current, pick }) {
    hide();
    const width = Math.min(328, app.clientWidth - 20);
    const x = Math.max(10, Math.min(mine ? left + menu.offsetWidth - width : left, app.clientWidth - width - 10));
    const y = top - 56;
    const b = box = el("div", "ny-react");
    Object.assign(b.style, { left: x + "px", top: y + "px", width: width + "px", transformOrigin: mine ? "bottom right" : "bottom left" });
    const button = (e) => {
      const n = el("button", "ny-em" + (e === current ? " on" : ""), e);
      n.type = "button";
      n.onclick = () => pick(e);
      return n;
    };
    const bar = el("div", "ny-bar");
    const more = el("button", "ny-more");
    more.type = "button";
    more.setAttribute("aria-label", "All emojis");
    more.innerHTML = '<svg viewBox="0 0 24 24"><path d="m7 10 5 5 5-5"/></svg>';
    bar.append(...QUICK.map(button), more);
    b.append(bar);
    app.append(b);
    if (!still()) {
      b.animate([{ opacity: 0, transform: "scale(.5)" }, { opacity: 1, transform: "none" }], { duration: 340, easing: "cubic-bezier(.3,1.35,.5,1)" });
      [...bar.children].forEach((n, i) => n.animate([{ opacity: 0, transform: "scale(.3)" }, { opacity: 1, transform: "none" }], { duration: 260, delay: 40 + i * 25, easing: EASE, fill: "backwards" }));
    }
    more.onclick = () => {
      const all = [...new Set([...QUICK, ...(window.__nyEmojis?.() || []).flatMap((g) => g.list)])];
      const grid = el("div", "ny-grid");
      grid.append(...all.map(button));
      const height = Math.min(320, app.clientHeight - 90);
      const newTop = Math.max(64, Math.min(y, app.clientHeight - height - 12));
      const from = { height: b.offsetHeight + "px", top: y + "px", borderRadius: "24px" };
      const to = { height: height + "px", top: newTop + "px", borderRadius: "18px" };
      bar.remove();
      b.append(grid);
      Object.assign(b.style, to);
      menu.classList.remove("open");
      if (!still()) {
        b.animate([from, to], { duration: 360, easing: EASE });
        grid.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: "ease-out" });
      }
    };
  }

  function chips(row, msg, uid) {
    const bubble = row.querySelector(".msg-bubble");
    const list = Object.entries(msg.reactions || {});
    if (!bubble || msg.deleted || !list.length) return;
    const count = new Map();
    list.forEach(([, e]) => count.set(e, (count.get(e) || 0) + 1));
    const wrap = el("div", "ny-chips");
    count.forEach((n, e) => {
      const c = el("button", "ny-chip" + (msg.reactions[uid] === e ? " on" : ""), n > 1 ? e + " " + n : e);
      c.type = "button";
      c.dataset.em = e;
      wrap.append(c);
    });
    bubble.append(wrap);
  }

  window.__nyReact = { show, hide, chips };
})();
