/* AMOLED mode only takes effect (and only shows as ON) while dark mode is on.
   The saved choice is kept, so it comes back automatically when you return to dark. */
(function(){
  var root=document.documentElement, busy=false;
  function wanted(){ try{ var v=JSON.parse(localStorage.getItem('yukiPrefs')||'{}').amoled; return v===undefined ? true : v===1; }catch(e){ return true; } } /* default = ON until the user changes it */
  function sync(){
    if(busy) return; busy=true;
    var dark=root.getAttribute('data-theme')==='dark';
    var eff=(wanted()&&dark)?'1':'0';
    if(root.getAttribute('data-p-amoled')!==eff) root.setAttribute('data-p-amoled',eff);
    var sw=document.querySelector('#rowPrefAmoled [data-sw]');
    if(sw) sw.classList.toggle('on',eff==='1');
    busy=false;
  }
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['data-theme','data-p-amoled']});
  /* tapping the AMOLED row in light mode does nothing */
  var row=document.getElementById('rowPrefAmoled');
  if(row) row.addEventListener('click',function(e){
    if(root.getAttribute('data-theme')!=='dark'){ e.stopPropagation(); e.preventDefault(); }
  },true);
  sync();
})();
