/* Leaving the popup (tap outside) while on "More settings": next time it opens on the normal menu. */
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
    if(now) reset();                          /* opened again -> fresh menu */
    else tmr=setTimeout(reset,650);           /* after the close animation */
  }).observe(d,{attributes:true,attributeFilter:['class']});
})();
