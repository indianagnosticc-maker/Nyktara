(function(){
  const mq = matchMedia('(min-width:900px)'), r = document.documentElement;
  addEventListener('pointerdown', e => {
    if (!mq.matches || !e.target.closest) return;
    if (e.target.closest('#settingsDrawer,.pc-wrap,.user-sheet-modal,.yg-pop,.msg-menu')) return;
    const q = (e.target.closest('button,.chat-card,a') || e.target).getBoundingClientRect();
    r.style.setProperty('--cx', (q.left + q.width / 2) + 'px');
    r.style.setProperty('--cy', (q.top + q.height / 2) + 'px');
  }, true);
})();
