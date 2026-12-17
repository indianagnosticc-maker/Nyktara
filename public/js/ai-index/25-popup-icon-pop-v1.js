(function(){
  var d = document.getElementById('settingsDrawer'); if (!d) return;
  d.addEventListener('click', function(e){
    var r = e.target.closest && e.target.closest('.settings-row'); if (!r) return;
    var ic = r.querySelector('.settings-icon'); if (!ic) return;
    
    setTimeout(function(){ ic.classList.remove('ico-pop'); }, 520);
  });
})();
