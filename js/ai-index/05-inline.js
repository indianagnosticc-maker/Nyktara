(function(){
  /* Keep --app-h synced to the browser's native keyboard animation.
     Do not run a second eased height animation on top of visualViewport: it can
     lag behind the keyboard and repeatedly resize/reflow the message list. */
  var root = document.documentElement;
  var queued = false;
  var lastH = 0;
  var lastW = 0;
  var vv = window.visualViewport;
  function syncViewport(){
    queued = false;
    /* pinch-zoomed: visual viewport shrinks, but the layout must stay put (only the keyboard should resize the app) */
    if (vv && vv.scale > 1.02) return;
    var h = Math.round(vv ? vv.height : window.innerHeight);
    var w = Math.round(vv ? vv.width : window.innerWidth);
    if (!(h > 0)) return;
    if (h !== lastH) {
      lastH = h;
      /* The dedicated keyboard animation below owns live viewport-height updates.
         This synchronizer only initializes the height, avoiding competing writes. */
      if (!window.__chatKeyboardAnimationOwnsHeight && !(window.__kbHold && window.__kbHold(h))) {
        root.style.setProperty('--app-h', h + 'px');
      }
    }
    lastW = w;
  }
  function scheduleSync(){
    if (queued) return;
    queued = true;
    requestAnimationFrame(syncViewport);
  }
  syncViewport();
  window.addEventListener('resize', scheduleSync, { passive: true });
  window.addEventListener('orientationchange', scheduleSync, { passive: true });
  if (vv) {
    vv.addEventListener('resize', scheduleSync, { passive: true });
    vv.addEventListener('scroll', scheduleSync, { passive: true });
  }
})();
