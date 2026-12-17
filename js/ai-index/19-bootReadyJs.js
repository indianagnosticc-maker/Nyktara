/* This script sits after the LAST stylesheet, so when it runs every style has been parsed. */
(function(){
  var st={dom:true,auth:false}, done=false;
  function check(){
    if(done||!(st.dom&&st.auth)) return; done=true;
    requestAnimationFrame(function(){ requestAnimationFrame(function(){
      document.documentElement.classList.remove('app-booting');
      setTimeout(function(){ var sp=document.getElementById('bootSplash'); if(sp) sp.remove(); },450);
    }); });
  }
  window.__appReady=function(k){ st[k]=true; check(); };
  window.addEventListener('fbloadfail',function(){ st.auth=true; check(); });
  /* hard cap: loader never shows longer than 1 second */
  setTimeout(function(){ st.dom=true; st.auth=true; check(); },1000);
})();
