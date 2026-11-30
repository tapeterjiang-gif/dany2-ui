(()=>{
  'use strict';
  const root=document.querySelector('[data-battery-demo]'),api=window.DanyBatteryMotion;
  if(!root||!api)return;
  const tracks=document.querySelectorAll('[data-battery-fill]'),reduce=matchMedia('(prefers-reduced-motion: reduce)'),label=root.querySelector('[data-battery-label]'),pause=root.querySelector('[data-battery-pause]');
  const levelInput=root.querySelector('[data-battery-level]');let level=Number(levelInput.value);
  let state='charging',paused=false,visible=new Set(),elapsed=0,anchor=performance.now(),raf=null;
  function paint(t){const charging=state==='charging',full=state==='full',ratio=reduce.matches&&charging?level/100:api.fillRatio(t,{charging,full,level});tracks.forEach(el=>{el.style.transform=`scaleX(${ratio})`});}
  function active(){return visible.size>0&&!paused&&!document.hidden&&!reduce.matches&&state==='charging'&&level>0&&level<100}
  function tick(now){raf=null;elapsed=now-anchor;paint(elapsed);if(active())raf=requestAnimationFrame(tick)}
  function sync(reset=false){if(raf!==null){cancelAnimationFrame(raf);raf=null;elapsed=performance.now()-anchor}if(reset)elapsed=0;paint(elapsed);if(active()){anchor=performance.now()-elapsed;raf=requestAnimationFrame(tick)}}
  const labels={charging:'充电中 · 增长至实际电量，2.4秒一轮',full:'已充满 · 全满绿色常亮',unplugged:'未充电 · 显示实际电量'};
  root.querySelectorAll('[data-battery-state]').forEach(button=>button.addEventListener('click',()=>{state=button.dataset.batteryState;root.querySelectorAll('[data-battery-state]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)));label.textContent=labels[state]+(state==='full'?'':` · 当前${level}%`);sync(true)}));
  pause.addEventListener('click',()=>{paused=!paused;pause.textContent=paused?'播放动画':'暂停动画';pause.setAttribute('aria-pressed',String(paused));sync()});
  levelInput.addEventListener('input',()=>{const n=Number(levelInput.value);level=Number.isFinite(n)?Math.max(0,Math.min(100,n)):0;label.textContent=labels[state]+(state==='full'?'':` · 当前${level}%`);sync()});
  const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)visible.add(entry.target);else visible.delete(entry.target)}sync()},{threshold:.05});
  document.querySelectorAll('[data-battery-host]').forEach(el=>observer.observe(el));document.addEventListener('visibilitychange',()=>sync());reduce.addEventListener('change',()=>sync());label.textContent=labels[state]+(state==='full'?'':` · 当前${level}%`);paint(0);
})();
