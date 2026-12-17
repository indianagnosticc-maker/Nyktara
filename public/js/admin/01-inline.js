(function(){var saved=false;try{for(var i=0;i<localStorage.length;i++){if((localStorage.key(i)||"").indexOf("firebase:authUser:")===0){saved=true;break}}}catch(e){}
if(!saved){document.getElementById("login").classList.remove("hidden");var b=document.getElementById("boot");if(b)b.remove();}})();
