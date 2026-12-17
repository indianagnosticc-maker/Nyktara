/* Header morphs: normal <-> search bar <-> slide bar (same blur + lift animation).
   It stays in a mode until the user taps outside the header (or Esc). */
(function(){
  var $=function(i){return document.getElementById(i);};
  var hdr=$('appHeader'), wrap=$('searchBoxWrap'), input=$('searchInput');
  var lS=$('hdrSearchLayer'), lL=$('hdrSlideLayer'), badge=$('directsUnreadBadge'), bL=$('btnToggleSlide');
  if(!hdr||!wrap||!lS||!lL) return;
  var mode='';
  function setMode(m,clear){
    var prev=mode; mode=m;
    hdr.classList.toggle('mode-search',m==='search');
    hdr.classList.toggle('mode-slide',m==='slide');
    wrap.classList.toggle('search-open',m==='search');
    lS.setAttribute('aria-hidden',m==='search'?'false':'true');
    lL.setAttribute('aria-hidden',m==='slide'?'false':'true');
    $('btnToggleSearch').setAttribute('aria-expanded',m==='search'?'true':'false');
    bL.setAttribute('aria-expanded',m==='slide'?'true':'false');
    if(prev==='search' && m!=='search'){
      if(input) input.blur();
      var clr=$('searchClear');
      if(clear && clr && input && input.value) clr.click();
    }
  }
  $('btnToggleSearch').addEventListener('click',function(){ setMode('search'); });
  /* box icon now opens the Home / Room popup (see hdrPopJs) */
  $('btnSearchToSlide').addEventListener('click',function(){ setMode('',true); });
  $('btnSlideToSearch').addEventListener('click',function(){ setMode('search'); });
  /* Enter only hides the keyboard, the search bar stays */
  if(input) input.addEventListener('keydown',function(e){
    if(e.key==='Enter'){ e.preventDefault(); input.blur(); }
  });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape' && mode) setMode('',true); });
  /* tap anywhere outside the header closes the open bar (a tapped search result just opens, without clearing) */
  document.addEventListener('click',function(e){
    if(!mode || !e.target || !e.target.closest) return;
    if(hdr.contains(e.target)) return;
    var onResult=!!e.target.closest('#searchResultsView .chat-card');
    if(onResult && window.innerWidth < 900){ mode=''; return; }
    setMode('',!onResult);
  });
  /* unread dot on the slide icon while the Directs badge is showing */
  function syncDot(){
    var on=badge && badge.style.display!=='none' && badge.textContent.trim()!=='' && badge.textContent.trim()!=='0';
    bL.classList.toggle('unread-dot',!!on);
  }
  if(badge){ new MutationObserver(syncDot).observe(badge,{attributes:true,childList:true,characterData:true,subtree:true}); syncDot(); }
})();
