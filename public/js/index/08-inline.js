(function(){
  var vv = window.visualViewport;
  var root = document.documentElement;
  var body = document.body;
  if (!vv) return;
  var lastH = 0, lastT = -1;
  function lockScroll(){
    if (window.scrollX || window.scrollY) window.scrollTo(0, 0);
    if (root.scrollTop) root.scrollTop = 0;
    if (body.scrollTop) body.scrollTop = 0;
    var els = document.querySelectorAll('.device-wrapper, .screen');
    for (var i = 0; i < els.length; i++) {
      if (els[i].scrollTop) els[i].scrollTop = 0;
      if (els[i].scrollLeft) els[i].scrollLeft = 0;
    }
  }
  function sync(){
    if (vv.scale > 1.02) {
      if (lastT !== 0) { lastT = 0; body.style.transform = ''; }
      return;
    }
    var h = Math.round(vv.height);
    if (h > 0 && h !== lastH) {
      lastH = h;
      if (!(window.__kbHold && window.__kbHold(h))) root.style.setProperty('--app-h', h + 'px');
    }
    var t = Math.round(vv.offsetTop) || 0;
    if (t !== lastT) {
      lastT = t;
      body.style.top = '0px';
      body.style.transform = t ? 'translate3d(0,' + t + 'px,0)' : '';
    }
    lockScroll();
  }
  var burst = 0;
  function burstSync(){
    var start = performance.now();
    var id = ++burst;
    (function tick(now){
      if (id !== burst) return;
      sync();
      if (now - start < 700) requestAnimationFrame(tick);
    })(start);
  }
  vv.addEventListener('resize', sync, { passive: true });
  vv.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('scroll', lockScroll, { passive: true });
  document.addEventListener('focusin', function(e){
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) burstSync();
  }, true);
  document.addEventListener('focusout', burstSync, true);
  window.addEventListener('orientationchange', function(){ setTimeout(sync, 150); }, { passive: true });
  sync();
})();
