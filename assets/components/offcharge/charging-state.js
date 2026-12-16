(function(root){
  'use strict';
  function state(options){
    const o=options||{};
    if(o.connected===false)return {visible:false,level:null,ratio:0,full:false};
    if(o.full===true)return {visible:true,level:100,ratio:1,full:true};
    const known=o.level!==null&&o.level!==undefined&&o.level!==''&&Number.isFinite(Number(o.level));
    const level=known?Math.round(Math.max(0,Math.min(100,Number(o.level)))):null;
    return {visible:true,level,ratio:level===null?0:level/100,full:false};
  }
  const api={state};
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.DanyOffCharge=api;
})(typeof window==='object'?window:null);
