(function(){
  var pv=document.getElementById('drawerProfileView'); if(!pv) return;
  var n=document.getElementById('inputDisplayName'), u=document.getElementById('inputUsername'), s=document.getElementById('btnSaveChanges');
  var snap=['',''];
  function take(){ snap=[n?n.value:'',u?u.value:'']; pv.classList.remove('dirty'); }
  function chk(){ pv.classList.toggle('dirty',(n&&n.value!==snap[0])||(u&&u.value!==snap[1])); }
  var was=false;
  new MutationObserver(function(){ var a=pv.classList.contains('active'); if(a&&!was) setTimeout(take,50); was=a; }).observe(pv,{attributes:true,attributeFilter:['class']});
  [n,u].forEach(function(e){ if(e) e.addEventListener('input',chk); });
  if(s) s.addEventListener('click',function(){ setTimeout(take,600); });
})();
