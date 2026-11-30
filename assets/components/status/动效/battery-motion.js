(function(root){
  'use strict';
  function fillRatio(elapsed,options){
    const o=options||{},n=Number(o.level),level=Number.isFinite(n)?Math.max(0,Math.min(100,n)):75;
    if(o.full||level===100)return 1;
    if(!o.charging)return level/100;
    const ms=Number.isFinite(elapsed)?elapsed:0,t=((ms%2400)+2400)%2400;
    return (t<1800?t/1800:t<2200?1:0)*level/100;
  }
  const api={fillRatio,cycleMs:2400,growMs:1800,holdMs:400,pauseMs:200};
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.DanyBatteryMotion=api;
})(typeof window==='object'?window:null);
