(function(root){'use strict';
const constants={left:26,visibleBottom:220,unitBaseline:210,unitFontSize:42,right:458,gap:14,digitAdvanceEm:.5712890625,unitWidth:117.38671875,fontUnitsPerEm:2048,digitMinY:[-20,0,0,-20,0,-20,-20,0,-20,-11]};
function normalize(value){const n=Number(value);return Number.isFinite(n)?Math.max(0,Math.min(999,Math.trunc(n))):0;}
function fontSizeFor(value){const count=String(Math.trunc(Math.abs(Number(value)||0))).length;return count<=2?168:count===3?160:140;}
function layout(value,metric="pm25"){const text=String(normalize(value)),c=constants,fontSize=fontSizeFor(text),tracking=-6*fontSize/108,width=text.length*c.digitAdvanceEm*fontSize+(text.length-1)*tracking,unitX=Math.ceil(c.left+width+c.gap),minGlyphY=Math.min(...Array.from(text,ch=>c.digitMinY[Number(ch)])),baseline=c.visibleBottom+minGlyphY*fontSize/c.fontUnitsPerEm;return {...c,text,fontSize,tracking,width,baseline,unitX,titleX:unitX,titleBaseline:130+(metric==="pm10"?1456:1457)*36/(2*2048),titleFontSize:36,titleVisibleCenterY:130,endX:unitX+c.unitWidth};}
const api={constants,normalize,fontSizeFor,layout};if(typeof module==='object'&&module.exports)module.exports=api;else root.PMSingleLayout=api;
})(typeof window==='object'?window:this);
