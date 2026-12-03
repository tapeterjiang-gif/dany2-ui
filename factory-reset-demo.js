(()=>{
  'use strict';
  const root=document.querySelector('[data-factory-reset-preview]');if(!root)return;
  const button=root.querySelector('[data-reset-pause]'),icon=root.querySelector('[data-reset-icon]'),label=root.querySelector('[data-reset-motion-label]'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=reduce.matches,visible=false,override=false;
  function sync(){
    const stopped=paused||!visible||document.hidden||(reduce.matches&&!override);
    icon.classList.toggle('force-motion',override);icon.style.animationPlayState=stopped?'paused':'running';button.disabled=false;button.textContent=paused||reduce.matches&&!override?'播放预览动画':'暂停预览动画';button.setAttribute('aria-pressed',String(paused));
    if(label)label.textContent=reduce.matches&&!override?'静态预览 · 点击播放动画':stopped?'动画已暂停':'正在旋转 · 2秒 / 圈';
  }
  button.addEventListener('click',()=>{if(reduce.matches&&!override){override=true;paused=false}else paused=!paused;sync()});new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.05}).observe(root);document.addEventListener('visibilitychange',sync);reduce.addEventListener('change',()=>{override=false;paused=reduce.matches;sync()});sync();
})();
