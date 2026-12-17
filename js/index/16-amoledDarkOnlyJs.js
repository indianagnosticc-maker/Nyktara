(function(){
  var root=document.documentElement, busy=false;
  function wanted(){ try{ var v=JSON.parse(localStorage.getItem('yukiPrefs')||'{}').amoled; return v===undefined ? true : v===1; }catch(e){ return true; } }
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
  var row=document.getElementById('rowPrefAmoled');
  if(row) row.addEventListener('click',function(e){
    if(root.getAttribute('data-theme')!=='dark'){ e.stopPropagation(); e.preventDefault(); }
  },true);
  sync();
})();
