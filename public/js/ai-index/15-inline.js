/* Header sun/moon button -> same action as the Dark Mode row in settings */
(function(){
  var b=document.getElementById('btnToggleTheme'), row=document.getElementById('rowToggleTheme');
  if(!b||!row) return;
  b.addEventListener('click',function(){ row.click(); });
  function sync(){ b.setAttribute('aria-pressed',document.documentElement.getAttribute('data-theme')==='dark'?'true':'false'); }
  new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  sync();
})();
