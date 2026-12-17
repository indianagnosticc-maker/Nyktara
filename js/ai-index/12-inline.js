/* Single Save icon: saves whichever of Display Name / Username was changed (uses the existing save buttons) */
(function(){
  var view=document.getElementById('drawerProfileView');
  var btn=document.getElementById('btnProfileSaveAll');
  var nameIn=document.getElementById('inputDisplayName');
  var userIn=document.getElementById('inputUsername');
  var nameBtn=document.getElementById('btnSaveDisplayName');
  var userBtn=document.getElementById('btnSaveUsername');
  if(!view||!btn||!nameIn||!userIn||!nameBtn||!userBtn) return;
  var base={n:'',u:''};
  function snap(){ base.n=nameIn.value; base.u=userIn.value; }
  new MutationObserver(function(){ if(view.classList.contains('active')) snap(); })
    .observe(view,{attributes:true,attributeFilter:['class']});
  btn.addEventListener('click',function(){
    var nameChanged=nameIn.value!==base.n;
    var userChanged=userIn.value!==base.u;
    if(nameChanged) nameBtn.click();
    if(userChanged) userBtn.click();
    if(nameChanged||userChanged) setTimeout(snap,0);
  });
})();
