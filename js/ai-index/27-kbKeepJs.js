/* Keyboard stays exactly as it is while the message popup opens / closes, or Send is tapped.
   The text box is never blurred by these touches; if the browser still tries, focus goes straight back
   in the same moment (before the keyboard can start hiding), so there is no open/close animation. */
(function(){
  var input=document.getElementById('chatInputText'); if(!input) return;
  var send=document.getElementById('btnSendMessage'), box=document.getElementById('messagesContainer');
  var menu=document.getElementById('msgMenu'), scrim=document.getElementById('msgMenuScrim');
  var focused=false, guardUntil=0;
  var KEEP='.msg-bubble, #msgMenu, #msgMenuScrim, #btnSendMessage';
  input.addEventListener('focus',function(){ focused=true; });
  /* Keyboard closed (back button etc.) leaves the box focused, and a long press would reopen it.
     So drop the focus as soon as the keyboard is closed. */
  var vv=window.visualViewport, full={}, wasOpen=false;
  function kbOpen(){
    if(!vv) return true;
    var w=Math.round(vv.width), h=vv.height*vv.scale;
    full[w]=Math.max(full[w]||0,h,w===Math.round(window.innerWidth)?window.innerHeight:0);
    return full[w]-h>150;
  }
  function release(){ guardUntil=0; focused=false; if(document.activeElement===input) input.blur(); }
  if(vv){
    kbOpen();
    vv.addEventListener('resize',function(){ var open=kbOpen(); if(wasOpen && !open) release(); wasOpen=open; });
  }
  document.addEventListener('pointerdown',function(e){
    if(e.pointerType==='touch' && e.target.closest && e.target.closest('.msg-bubble, #msgMenu, #msgMenuScrim') && !kbOpen()) release();
  },true);
  function refocus(){ try{ input.focus({preventScroll:true}); }catch(e){} }
  input.addEventListener('blur',function(){
    if(Date.now()>guardUntil){ focused=false; return; }
    refocus();                                   /* same moment: keyboard never starts to hide */
    if(window.queueMicrotask) queueMicrotask(function(){ if(document.activeElement!==input) refocus(); });
  });
  /* arm the guard when a touch starts on a message, the popup or Send while the keyboard is up */
  document.addEventListener('pointerdown',function(e){
    var t=e.target; if(!t||!t.closest) return;
    if(focused && t.closest(KEEP)) guardUntil=Date.now()+3000;
    else if(!t.closest(KEEP)) guardUntil=0;      /* tapping anywhere else = normal behaviour */
  },true);
  /* no focus stealing from taps */
  function noSteal(el){ if(el) el.addEventListener('mousedown',function(e){ if(focused) e.preventDefault(); }); }
  noSteal(send); noSteal(menu); noSteal(scrim);
  if(box){
    box.addEventListener('mousedown',function(e){ if(focused && e.target.closest && e.target.closest('.msg-bubble')) e.preventDefault(); });
    box.addEventListener('selectstart',function(e){ var n=e.target&&(e.target.nodeType===1?e.target:e.target.parentElement); if(focused && n && n.closest && n.closest('.msg-bubble')) e.preventDefault(); });
  }
  /* after Send the cursor stays in the box */
  if(send) send.addEventListener('click',function(){ guardUntil=Date.now()+1500; refocus(); });
})();
