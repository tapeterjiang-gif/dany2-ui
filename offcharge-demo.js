(()=>{
  'use strict';
  const root=document.querySelector('[data-offcharge-preview]');if(!root||!window.DanyOffCharge)return;
  const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d'),input=root.querySelector('[data-charge-level]'),value=root.querySelector('[data-charge-value]'),label=root.querySelector('[data-charge-label]');
  const frameImage=new Image();frameImage.src='assets/components/offcharge/切图/4x/battery-frame.png';
  let level=75,full=false;
  canvas.width=2008;canvas.height=1640;
  function draw(){
    const state=window.DanyOffCharge.state({level,full});
    ctx.setTransform(4,0,0,4,0,0);ctx.clearRect(0,0,502,410);ctx.save();ctx.beginPath();ctx.roundRect(0,0,502,410,82);ctx.clip();ctx.fillStyle='#000';ctx.fillRect(0,0,502,410);
    ctx.save();ctx.beginPath();ctx.roundRect(183,154,126,56,9);ctx.clip();ctx.fillStyle='#22C55E';ctx.fillRect(183,154,126*state.ratio,56);ctx.restore();
    if(frameImage.complete&&frameImage.naturalWidth)ctx.drawImage(frameImage,175,146,152,72);
    ctx.font='600 40px Roboto,sans-serif';ctx.fillStyle='#F5F7F8';ctx.textAlign='center';ctx.textBaseline='alphabetic';ctx.fillText(state.level===null?'—%':`${state.level}%`,251,263);ctx.restore();
    canvas.setAttribute('aria-label',state.full?'关机充电，已充满':`关机充电，当前电量${state.level}%`);
    label.textContent=full?'已充满 · 静态显示100%':`静态显示 · 当前${level}%`;value.textContent=`${level}%`;
  }
  function sync(){root.querySelectorAll('[data-charge-state]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.chargeState==='full')===full)));draw();}
  root.querySelectorAll('[data-charge-state]').forEach(button=>button.addEventListener('click',()=>{full=button.dataset.chargeState==='full';level=full?100:75;input.value=level;sync()}));
  input.addEventListener('input',()=>{level=Number(input.value);full=false;sync()});frameImage.onload=draw;document.fonts.ready.then(draw);sync();
})();
