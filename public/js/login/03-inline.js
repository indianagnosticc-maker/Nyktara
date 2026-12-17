/* ripple starts where the finger touches; the button itself does not move */
document.addEventListener('pointerdown',e=>{
  const b=e.target.closest('#btnAuthSubmit,#btnGoogleAuth,#btnGuestAuth');if(!b||b.disabled)return;
  const box=b.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top;
  const size=2*Math.hypot(Math.max(x,box.width-x),Math.max(y,box.height-y));
  const dot=document.createElement('span');
  dot.className='ripple';
  dot.style.cssText=`width:${size}px;height:${size}px;left:${x-size/2}px;top:${y-size/2}px`;
  b.append(dot);
  dot.onanimationend=()=>dot.remove();
});
