(function(){
  var root = document.documentElement;
  var queued = false;
  var lastH = 0;
  var lastW = 0;
  var vv = window.visualViewport;
  function syncViewport(){
    queued = false;
    if (vv && vv.scale > 1.02) return;
    var h = Math.round(vv ? vv.height : window.innerHeight);
    var w = Math.round(vv ? vv.width : window.innerWidth);
    if (!(h > 0)) return;
    if (h !== lastH) {
      lastH = h;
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
