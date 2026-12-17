(function(){
  var d=document.getElementById('settingsDrawer'); if(!d) return;
  var root=document.documentElement;
  var t=0;
  function sync(){
    clearTimeout(t);
    if(d.classList.contains('active')){ root.classList.toggle('pm-open', !d.classList.contains('dp-ctx')); return; }
    t=setTimeout(function(){ root.classList.remove('pm-open'); },320);
  }
  new MutationObserver(sync).observe(d,{attributes:true,attributeFilter:['class']});
  sync();
})();
