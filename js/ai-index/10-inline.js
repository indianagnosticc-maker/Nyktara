/* Bubble fit: removes the empty strip on the right of wrapped chat bubbles (display only). */
(function(){
  var box=document.getElementById('messagesContainer');
  if(!box) return;
  var root=document.documentElement, raf=0, lastW=0;
  function sigOf(b){ return b.textContent+'|'+box.clientWidth+'|'+(root.dataset.pFs||'')+'|'+(root.dataset.pCb||'')+'|'+(root.dataset.pTs||'')+'|'+(root.dataset.pBub||''); }
  function run(){
    raf=0;
    if(!box.clientWidth) return;
    var list=[].slice.call(box.querySelectorAll('.msg-bubble')).filter(function(b){ return b.__fit!==sigOf(b); });
    if(!list.length) return;
    list.forEach(function(b){ b.style.width=''; });
    var info=list.map(function(b){
      var cs=getComputedStyle(b), r=b.getBoundingClientRect(), rg=document.createRange(), maxR=0, i;
      var tm = root.dataset.pBub==='1' ? b.querySelector(':scope > .msg-time') : null;
      var pad=(parseFloat(cs.paddingRight)||0)+(parseFloat(cs.borderRightWidth)||0);
      if(tm){
        /* bubble mode: time floats bottom-right, so measure the text without it, then make room for it on the last line */
        var all=[], maxB=-1, lastR=0;
        [].slice.call(b.childNodes).forEach(function(n){
          if(n===tm) return;
          rg.selectNode(n);
          var rs=rg.getClientRects();
          for(var k=0;k<rs.length;k++){ if(rs[k].width>0) all.push(rs[k]); }
        });
        all.forEach(function(q){ if(q.right>maxR) maxR=q.right; if(q.bottom>maxB) maxB=q.bottom; });
        all.forEach(function(q){ if(q.bottom>=maxB-2 && q.right>lastR) lastR=q.right; });
        var tmW = tm.getBoundingClientRect().width + (parseFloat(getComputedStyle(tm).marginLeft)||0);
        if(lastR && lastR+tmW>maxR) maxR=lastR+tmW;
        return { b:b, h:r.height, w:r.width, need: maxR ? Math.ceil(maxR-r.left+pad)+1 : 0 };
      }
      rg.selectNodeContents(b);
      var rects=rg.getClientRects();
      for(i=0;i<rects.length;i++){ if(rects[i].width>0 && rects[i].right>maxR) maxR=rects[i].right; }
      return { b:b, h:r.height, w:r.width, need: maxR ? Math.ceil(maxR-r.left+pad)+1 : 0 };
    });
    info.forEach(function(x){ if(x.need>0 && x.need<x.w-1) x.b.style.width=x.need+'px'; });
    info.forEach(function(x){
      if(x.b.style.width && x.b.getBoundingClientRect().height>x.h+1) x.b.style.width='';
      x.b.__fit=sigOf(x.b);
    });
  }
  function sched(){ if(!raf) raf=requestAnimationFrame(run); }
  new MutationObserver(sched).observe(box,{childList:true,subtree:true,characterData:true});
  new MutationObserver(sched).observe(root,{attributes:true,attributeFilter:['data-p-fs','data-p-cb','data-p-ts','data-p-bub']});
  if(window.ResizeObserver) new ResizeObserver(function(){ var w=box.clientWidth; if(w!==lastW){ lastW=w; sched(); } }).observe(box);
  if(document.fonts){ if(document.fonts.ready) document.fonts.ready.then(sched); }
  sched();
})();
