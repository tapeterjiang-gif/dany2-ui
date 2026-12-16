(()=>{
  'use strict';
  const root=document.querySelector('[data-co2-reset-preview]');if(!root)return;
  const icon=root.querySelector('[data-co2-reset-ring]'),button=root.querySelector('[data-co2-reset-pause]'),label=root.querySelector('[data-co2-reset-label]'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=reduce.matches,visible=false,override=false;
  function sync(){const reduced=reduce.matches&&!override,stopped=paused||!visible||document.hidden||reduced;icon.classList.toggle('force-motion',override);icon.style.animationPlayState=stopped?'paused':'running';button.textContent=paused||reduced?'播放预览动画':'暂停预览动画';button.setAttribute('aria-pressed',String(paused||reduced));label.textContent=reduced?'静态预览 · 点击播放动画':stopped?'动画已暂停':'仅外圈旋转 · 2.4秒 / 圈';}
  button.addEventListener('click',()=>{if(reduce.matches&&!override){override=true;paused=false}else paused=!paused;sync()});new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.05}).observe(root);document.addEventListener('visibilitychange',sync);reduce.addEventListener('change',()=>{override=false;paused=reduce.matches;sync()});sync();
})();
