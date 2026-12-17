/* show the saved photo immediately, before the server answers */
      try{var p=localStorage.getItem('yuki_me_photo');if(p){var i=new Image();i.id='headerProfileAvatar';i.alt='Avatar';i.src=p;var b=document.getElementById('btnHeaderProfile');b.replaceChildren(i);b.__sig=undefined;}}catch(e){}
