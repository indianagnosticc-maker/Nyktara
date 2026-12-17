/* Message notifications: shows a phone notification when a new message arrives while the app is open in the background */
(function(){
  var seen=null, asked=false;
  try{ if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function(){}); }catch(e){}
  function ask(){
    if(asked||!('Notification' in window)||Notification.permission!=='default') return;
    asked=true;
    try{ Notification.requestPermission(); }catch(e){}
  }
  async function show(title,body,tag){
    var o={body:body,tag:tag,renotify:true,badge:undefined,data:{tag:tag}};
    try{
      var reg=('serviceWorker' in navigator)?(await navigator.serviceWorker.getRegistration()):null;
      if(reg&&reg.showNotification){ await reg.showNotification(title,o); return; }
    }catch(e){}
    try{ var n=new Notification(title,o); n.onclick=function(){ window.focus(); n.close(); }; }catch(e){}
  }
  /* turning the Notifications switch ON asks for browser permission if it was not given yet */
  document.addEventListener('click',function(e){
    var r=e.target&&e.target.closest&&e.target.closest('[data-pref="notif"]');
    if(!r) return;
    setTimeout(function(){
      try{ var sp=JSON.parse(localStorage.getItem('yukiPrefs')||'{}'); if(sp.notif!==0){ asked=false; ask(); } }catch(x){}
    },0);
  });
  window.yukiNotifyCheck=function(list,me,activeChatId,muted,blocked){
    if(!me||!Array.isArray(list)) return;
    var on=true; try{ var sp=JSON.parse(localStorage.getItem('yukiPrefs')||'{}'); if(sp.notif===0) on=false; }catch(x){}
    document.addEventListener('pointerdown',ask,{once:true});
    var first=(seen===null); if(first) seen={};
    list.forEach(function(it){
      var d=it.data||{}, t=d.lastMsgAt||d.touchAt, ms=(t&&t.toMillis)?t.toMillis():0;
      var prev=seen[it.chatId]||0;
      if(ms>prev) seen[it.chatId]=ms;
      if(first||ms<=prev) return;
      if(!d.lastMsgBy||d.lastMsgBy===me||!d.lastMsg) return;
      if(muted.indexOf(it.otherUid)>-1||blocked.indexOf(it.otherUid)>-1) return;
      if(it.chatId===activeChatId&&!document.hidden) return;
      if(!on) return;
      if(!('Notification' in window)||Notification.permission!=='granted') return;
      var p=it.profile||{};
      show(p.display||p.username||'New message', d.lastMsg, it.chatId);
    });
  };
})();
