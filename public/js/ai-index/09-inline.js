/* Settings extras: popup close fix + new preferences (home = website, menu = chat). No existing function touched. */
(function(){
  var d=document.getElementById('settingsDrawer');
  if(d){
    var sync=function(){
      if(d.classList.contains('chat-context')) d.dataset.ctx='chat';
      else if(d.classList.contains('menu-context')) d.dataset.ctx='menu';
    };
    new MutationObserver(sync).observe(d,{attributes:true,attributeFilter:['class']});
    sync();
  }
  var KEY='yukiPrefs', root=document.documentElement;
  var DEF={amoled:1,fs:1,accent:0,rm:0,hc:0,cl:0,hp:0,ts:1,mav:1,cb:0,bub:0,notif:1};
  var P={}, k;
  for(k in DEF) P[k]=DEF[k];
  try{
    var saved=JSON.parse(localStorage.getItem(KEY)||'{}');
    for(k in DEF) if(typeof saved[k]==='number') P[k]=saved[k];
  }catch(e){}
  var NAMES={
    fs:['Small','Medium','Large'],
    accent:['Ocean','Royal','Sky','Indigo']
  };
  var DATA={amoled:'pAmoled',fs:'pFs',accent:'pAccent',rm:'pRm',hc:'pHc',cl:'pCl',ts:'pTs',mav:'pMav',cb:'pCb',bub:'pBub'};
  var holdRoot=false;
  function apply(){
    var amEff=(P.amoled&&root.getAttribute('data-theme')==='dark')?1:0;
    if(!holdRoot){
    for(var key in DATA) root.dataset[DATA[key]]=String(P[key]);
    /* AMOLED only counts in dark mode: never flash it ON in light mode (no toggle jump when other switches change) */
    root.dataset.pAmoled=String(amEff);
    if(!P.bub) root.dataset.pMav='1'; /* avatar on/off only exists with Show Bubbles ON */
    if(!P.bub) root.dataset.pCb='0'; /* so does Compact Bubbles */
    }
    var rows=document.querySelectorAll('[data-pref]');
    for(var i=0;i<rows.length;i++){
      var r=rows[i], pk=r.dataset.pref;
      if(pk==='reset') continue;
      var sw=r.querySelector('[data-sw]'), val=r.querySelector('[data-val]');
      if(sw) sw.classList.toggle('on',pk==='amoled'?!!amEff:(!!P[pk]&&(pk!=='cb'||!!P.bub)));
      if(val&&NAMES[pk]) val.textContent=NAMES[pk][P[pk]];
    }
  }
  function save(){ try{localStorage.setItem(KEY,JSON.stringify(P));}catch(e){} }
  document.addEventListener('click',function(e){
    var t=e.target;
    if(!t||!t.closest) return;
    if(P.hp&&navigator.vibrate&&t.closest('button,.settings-row,.chat-card')){ try{navigator.vibrate(8);}catch(x){} }
    var r=t.closest('[data-pref]');
    if(!r) return;
    var pk=r.dataset.pref;
    if(pk==='reset'){ for(var q in DEF) P[q]=DEF[q]; }
    else if(r.dataset.type==='cycle'){ P[pk]=(P[pk]+1)%Number(r.dataset.n); }
    else { P[pk]=P[pk]?0:1; }
    var box=document.getElementById('messagesContainer');
    if(pk==='bub' && box && box.animate && !P.rm && !matchMedia('(prefers-reduced-motion: reduce)').matches){
      /* smooth: chat fades + blurs out, style switches while hidden, then fades + sharpens back in */
      save(); holdRoot=true; apply(); holdRoot=false;
      if(box.__bubAnim){ box.__bubAnim.cancel(); box.__bubAnim=null; }
      box.style.willChange='filter, opacity';
      var outA=box.animate([{filter:'blur(0px)',opacity:1},{filter:'blur(7px)',opacity:0}],{duration:240,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
      box.__bubAnim=outA;
      outA.onfinish=function(){
        apply();
        /* wait two frames so the new layout settles before fading back in (no mid-animation reflow jank) */
        requestAnimationFrame(function(){ requestAnimationFrame(function(){
          var inA=box.animate([{filter:'blur(7px)',opacity:0},{filter:'blur(3px)',opacity:.55,offset:.45},{filter:'blur(0px)',opacity:1}],{duration:520,easing:'cubic-bezier(.33,0,.2,1)',fill:'both'});
          box.__bubAnim=inA;
          outA.cancel();
          inA.onfinish=function(){ inA.cancel(); box.__bubAnim=null; box.style.willChange=''; };
        }); });
      };
    } else { save(); apply(); }
  });
  apply();
})();
