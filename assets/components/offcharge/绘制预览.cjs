const fs=require('fs'),path=require('path'),fontkit=require('fontkit'),{Resvg}=require('@resvg/resvg-js');
const out=__dirname;
const font=fontkit.openSync(path.resolve(out,'../../开源字体资源/Roboto-SemiBold.ttf'));
function percentage(level){const run=font.layout(`${level}%`),k=40/font.unitsPerEm;let pen=(502-run.positions.reduce((sum,p)=>sum+p.xAdvance,0)*k)/2;return run.glyphs.map((g,i)=>{const p=run.positions[i],shape=`<path fill="#F5F7F8" d="${g.path.toSVG()}" transform="translate(${pen+p.xOffset*k} ${263-p.yOffset*k}) scale(${k} ${-k})"/>`;pen+=p.xAdvance*k;return shape}).join('');}

const frame='<rect x="1.5" y="1.5" width="139" height="69" rx="16" fill="none" stroke="#F5F7F8" stroke-width="3"/><rect x="145" y="24" width="7" height="24" rx="3.5" fill="#F5F7F8"/>';
function png(body,w,h,file,scale){fs.writeFileSync(file,new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`,{fitTo:{mode:'zoom',value:scale}}).render().asPng())}
const bg='<rect width="502" height="410" rx="82" fill="black"/>';
for(const scale of [1,4]){
 png(frame,152,72,path.join(out,`切图/${scale}x/battery-frame.png`),scale);
 for(const level of [10,75,100]){
  const fill=`<defs><clipPath id="fill"><rect x="183" y="154" width="126" height="56" rx="9"/></clipPath></defs><rect x="183" y="154" width="${126*level/100}" height="56" fill="#22C55E" clip-path="url(#fill)"/>`;
  png(bg+fill+`<g transform="translate(175 146)">${frame}</g>`+percentage(level),502,410,path.join(out,`关机充电-${level}-${scale===1?'502x410':'4x'}.png`),scale);
 }
}
console.log('Rendered powered-off charging screens and battery frame PNG cuts.');
