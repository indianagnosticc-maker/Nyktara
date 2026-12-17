/* Firefox: stop the empty autofill / suggestion strip above the keyboard for the chat box only */
(function(){
  var t=document.getElementById('chatInputText'); if(!t) return;
  function fresh(){ try{ t.setAttribute('name','yk-c-'+Math.random().toString(36).slice(2,9)); t.setAttribute('autocomplete','off'); t.setAttribute('aria-autocomplete','none'); }catch(e){} }
  fresh();
  t.addEventListener('focus',fresh,true);
})();
