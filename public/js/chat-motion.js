(function(){
var list=document.getElementById("messagesContainer"),dock=document.querySelector("#screenChat .composer-dock"),screen=document.getElementById("screenChat");
function reduced(){return document.documentElement.getAttribute("data-p-rm")==="1"||matchMedia("(prefers-reduced-motion: reduce)").matches}

/* keep bottom pinned only when already at bottom; never scroll when reading old messages */
var lastDockPad=0,dockRaf=0,lastBarH=0,bar=document.getElementById("replyBar");
function syncDockPad(){
  if(dockRaf){cancelAnimationFrame(dockRaf);dockRaf=0}
  if(!list||!dock||!screen)return;
  var h=dock.offsetHeight;if(!h)return;
  var pad=h+6;
  if(pad===lastDockPad)return;
  var atBottom=list.scrollHeight-list.scrollTop-list.clientHeight<6;
  /* reply/edit card khule ya band ho to messages usi ke saath upar/neeche khiskein */
  var barH=bar?bar.offsetHeight:0,shift=barH!==lastBarH&&lastDockPad?pad-lastDockPad:0,top=list.scrollTop;
  lastBarH=barH;
  /* message slide chal raha ho to sirf utna hi khiskao jitna dock badla, warna jump aata hai */
  if(lastDockPad&&list.getAnimations({subtree:true}).some(function(a){return a.id==="ny-slide"})){shift=pad-lastDockPad;atBottom=false}
  lastDockPad=pad;
  screen.style.setProperty("--dock-pad",pad+"px");
  if(atBottom){
    var prev=list.style.scrollBehavior;
    list.style.scrollBehavior="auto";
    list.scrollTop=list.scrollHeight;
    list.style.scrollBehavior=prev;
  }else if(shift){
    var was=list.style.scrollBehavior;
    list.style.scrollBehavior="auto";
    list.scrollTop=top+shift;
    list.style.scrollBehavior=was;
  }
  window.__nySyncScrollState&&window.__nySyncScrollState();
}
function schedDockPad(){
  if(!dockRaf)dockRaf=requestAnimationFrame(syncDockPad);
}
window.__nySyncDockPad=syncDockPad;
if(list&&dock&&window.ResizeObserver){
  new ResizeObserver(schedDockPad).observe(dock);
}

window.__nyGlide=function(box){
  if(reduced())return;
  var rows=[].slice.call(box.querySelectorAll(".chat-message-row")),tops=new Map(rows.map(function(r){return[r,r.getBoundingClientRect().top]}));
  return function(){
    if(!rows.some(function(r){return!r.isConnected})||[].some.call(box.querySelectorAll(".chat-message-row"),function(r){return!tops.has(r)}))return;
    var boxRect=box.getBoundingClientRect();
    rows.forEach(function(r){
      if(!r.isConnected)return;
      var rect=r.getBoundingClientRect();
      if(rect.bottom<boxRect.top-120||rect.top>boxRect.bottom+120)return;
      var d=tops.get(r)-rect.top;
      if(Math.abs(d)>=2&&Math.abs(d)<500){
        r.getAnimations().forEach(function(a){if(a.id==="ny-slide"||a.id==="ny-glide")a.cancel()});
        var anim=r.animate([{transform:"translate3d(0,"+d.toFixed(2)+"px,0)"},{transform:"translate3d(0,0,0)"}],{duration:200,easing:"cubic-bezier(.22,1,.36,1)"});
        anim.id="ny-glide";
      }
    });
  };
};

/* back with keyboard open: close keyboard first, then slide */
var back=document.getElementById("btnChatBack"),vv=window.visualViewport,full=0,wasOpen=false,replay=false;
if(back&&vv){
  var measure=function(){full=Math.max(full,vv.height)};
  measure();vv.addEventListener("resize",measure);
  window.addEventListener("orientationchange",function(){full=0});
  back.addEventListener("pointerdown",function(){wasOpen=full-vv.height>150},true);
  window.addEventListener("click",function(e){
    if(replay||!wasOpen||!back.contains(e.target))return;
    e.stopImmediatePropagation();e.preventDefault();wasOpen=false;
    if(document.activeElement)document.activeElement.blur();
    var idle,cap;
    function go(){clearTimeout(idle);clearTimeout(cap);vv.removeEventListener("resize",wait);replay=true;back.click();replay=false}
    function wait(){clearTimeout(idle);idle=setTimeout(go,90)}
    vv.addEventListener("resize",wait);cap=setTimeout(go,400);
  },true);
}
})();
