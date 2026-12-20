(function(){
  function find(){
    var m=location.hash.match(/^#\/?u\/([^\/?&#]+)/); if(m) return {n:m[1],k:'hash'};
    m=location.search.match(/[?&]u=([^&#]+)/); if(m) return {n:m[1],k:'query'};
    m=location.pathname.match(/^\/u\/([^\/?#]+)/); if(m) return {n:m[1],k:'path'};
    return null;
  }
  function grab(){
    var f=find(); if(!f) return false;
    var name; try{ name=decodeURIComponent(f.n); }catch(e){ name=f.n; }
    name=name.replace(/^@/,'').trim().toLowerCase(); if(!name) return false;
    try{ localStorage.setItem('yk_open_profile', JSON.stringify({u:name, t:Date.now()})); }catch(e){ return false; }
    try{
      var path=location.pathname, search=location.search;
      if(f.k==='path') path='/';
      if(f.k==='query') search=search.replace(/([?&])u=[^&#]*&?/,'$1').replace(/[?&]$/,'');
      history.replaceState(history.state,'',path+search);
    }catch(e){}
    return true;
  }
  grab();
  addEventListener('hashchange',function(){ if(grab()) dispatchEvent(new Event('yk-profile-link')); });
  /* group invite links: /g/<code> */
  function grabGroup(){
    var m=location.pathname.match(/^\/g\/([A-Za-z0-9]{6,20})\/?$/)||location.hash.match(/^#\/?g\/([A-Za-z0-9]{6,20})/); if(!m) return false;
    try{ localStorage.setItem('yk_open_group', JSON.stringify({c:m[1].toLowerCase(), t:Date.now()})); }catch(e){ return false; }
    try{ if(/^\/g\//.test(location.pathname)) history.replaceState(history.state,'','/'+location.search); else history.replaceState(history.state,'',location.pathname+location.search); }catch(e){}
    return true;
  }
  grabGroup();
  addEventListener('hashchange',function(){ if(grabGroup()) dispatchEvent(new Event('yk-group-link')); });
})();
