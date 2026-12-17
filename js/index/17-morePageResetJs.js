(function(){
  var d=document.getElementById('settingsDrawer'), m=document.getElementById('drawerMainView');
  if(!d||!m) return;
  function reset(){
    if(m.dataset.page!=='more') return;
    delete m.dataset.page;
    var b=document.getElementById('btnDrawerBack'), t=document.getElementById('drawerTitle');
    if(b) b.style.display='none';
    if(t) t.textContent='Settings';
  }
  var was=d.classList.contains('active'), tmr=0;
  new MutationObserver(function(){
    var now=d.classList.contains('active');
    if(now===was) return; was=now;
    clearTimeout(tmr);
    if(now) reset();
    else tmr=setTimeout(reset,650);
  }).observe(d,{attributes:true,attributeFilter:['class']});
})();
