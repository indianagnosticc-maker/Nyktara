document.getElementById('theme').onclick=e=>{
  const root=document.documentElement,btn=e.currentTarget;
  const flip=()=>{
    const light=root.classList.toggle('light');
    try{localStorage.setItem('theme',light?'light':'dark')}catch{}
  };
  btn.classList.toggle('spin');
  if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches)return flip();
  /* new theme grows as a circle from the sun/moon */
  const box=btn.getBoundingClientRect(),x=box.left+box.width/2,y=box.top+box.height/2;
  const end=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  document.startViewTransition(flip).ready.then(()=>{
        const d = Math.ceil(end * 2 / .7), soft = 'radial-gradient(circle closest-side, #000 70%, transparent 100%)';
        const at = (s, px, py) => ({ maskImage: soft, webkitMaskImage: soft, maskRepeat: 'no-repeat', webkitMaskRepeat: 'no-repeat', maskSize: s + 'px ' + s + 'px', webkitMaskSize: s + 'px ' + s + 'px', maskPosition: px + 'px ' + py + 'px', webkitMaskPosition: px + 'px ' + py + 'px' });
        root.animate([at(0,x,y),at(d,x-d/2,y-d/2)],{duration:600,easing:'ease-in-out',fill:'both',pseudoElement:'::view-transition-new(root)'});
  });
};
