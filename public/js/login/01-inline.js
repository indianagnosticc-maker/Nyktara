try{
  const recent=JSON.parse(sessionStorage.getItem('hops')||'[]').filter(t=>Date.now()-t<30000);
  if(localStorage.getItem('ready')){
    if(!recent.length){sessionStorage.setItem('hops',JSON.stringify([Date.now()]));location.replace('./index.html');}
    else document.documentElement.classList.add('boot');
  }
}catch{}
