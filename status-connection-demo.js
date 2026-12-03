(()=>{
  'use strict';
  const root=document.querySelector('[data-connection-demo]');
  if(!root||!window.DanyStatusMotion)return;
  const timing=window.DanyStatusMotion,mainHost=document.querySelector('#motion-player .status');
  const arcs=[1,2,3].map(i=>root.querySelectorAll(`[data-wifi-arc="${i}"]`));
  const bluetooth=document.querySelectorAll('[data-bt-icon]');
  const status=root.querySelector('[data-connection-label]'),pauseButton=root.querySelector('[data-connection-pause]'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const labels={wifi:'Wi-Fi 连接中 · 蓝牙未工作，隐藏',bluetooth:'蓝牙工作中，闪烁 · Wi-Fi 已连接',connected:'Wi-Fi 已连接 · 蓝牙未工作，隐藏'};
  const visibleTargets=new Set();
  let mode='connected',paused=false,raf=null,elapsed=0,anchor=performance.now();
  function paint(t){
    const values=mode==='wifi'?(reduce.matches?[.65,.35,.15]:timing.wifiConnecting(t)):[1,1,1];
    arcs.forEach((nodes,i)=>nodes.forEach(node=>node.style.opacity=values[i]));
    const working=mode==='bluetooth',opacity=working&&reduce.matches?.7:timing.bluetoothOpacity(t,working);
    bluetooth.forEach(node=>node.style.opacity=opacity);
  }
  function active(){return !paused&&!document.hidden&&!reduce.matches&&mode!=='connected'&&(visibleTargets.has(root)||(mode==='bluetooth'&&visibleTargets.has(mainHost)))}
  function tick(now){raf=null;elapsed=now-anchor;paint(elapsed);if(active())raf=requestAnimationFrame(tick)}
  function sync(reset=false){
    if(raf!==null){cancelAnimationFrame(raf);raf=null;elapsed=performance.now()-anchor}
    if(reset)elapsed=0;paint(elapsed);
    if(active()){anchor=performance.now()-elapsed;raf=requestAnimationFrame(tick)}
  }
  root.querySelectorAll('[data-connection-mode]').forEach(button=>button.addEventListener('click',()=>{
    mode=button.dataset.connectionMode;root.querySelectorAll('[data-connection-mode]').forEach(node=>node.setAttribute('aria-pressed',String(node===button)));status.textContent=labels[mode];sync(true);
  }));
  pauseButton.addEventListener('click',()=>{paused=!paused;pauseButton.textContent=paused?'播放动画':'暂停动画';pauseButton.setAttribute('aria-pressed',String(paused));sync()});
  const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)visibleTargets.add(entry.target);else visibleTargets.delete(entry.target)}sync()},{threshold:.1});observer.observe(root);if(mainHost)observer.observe(mainHost);
  document.addEventListener('visibilitychange',()=>sync());reduce.addEventListener('change',()=>sync());status.textContent=labels[mode];paint(0);
})();
