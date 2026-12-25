(function(){
var list=document.getElementById("messagesContainer"),dock=document.querySelector("#screenChat .composer-dock"),screen=document.getElementById("screenChat");
function reduced(){return document.documentElement.getAttribute("data-p-rm")==="1"||matchMedia("(prefers-reduced-motion: reduce)").matches}

/* chats move up/down together with the composer dock */
if(list&&dock&&window.ResizeObserver){
  var last=0;
  new ResizeObserver(function(){
    var h=dock.offsetHeight;if(!h)return;
    var pad=h+6,delta=last?pad-last:0,top=list.scrollTop;last=pad;
    screen.style.setProperty("--dock-pad",pad+"px");
    if(delta)list.scrollTop=top+delta;
  }).observe(dock);
}

/* deleted message: fade and collapse instead of vanishing */
window.__nyLeave=function(row){
  if(!row.animate||!row.offsetHeight||reduced()){row.remove();return}
  var h=row.offsetHeight,mb=getComputedStyle(row).marginBottom;
  row.classList.add("ny-leaving");
  var a=row.animate([{height:h+"px",marginBottom:mb,opacity:1},{height:"0px",marginBottom:"0px",opacity:0}],{duration:220,easing:"cubic-bezier(.4,0,.2,1)",fill:"forwards"});
  a.onfinish=a.oncancel=function(){row.remove()};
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
