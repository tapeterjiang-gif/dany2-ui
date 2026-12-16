const fs=require('fs'),path=require('path'),fontkit=require('fontkit'),{Resvg}=require('@resvg/resvg-js');
const out=__dirname,root=path.resolve(out,'../..'),en=fontkit.openSync(path.join(root,'开源字体资源/Roboto-SemiBold.ttf')),cn=fontkit.openSync(path.join(root,'开源字体资源/NotoSansCJKsc-Regular.otf'));
function text(value,cx,y,size,font){const run=font.layout(value),k=size/font.unitsPerEm;let pen=cx-run.positions.reduce((sum,p)=>sum+p.xAdvance,0)*k/2;return run.glyphs.map((g,i)=>{const p=run.positions[i],s=`<path fill="#F5F7F8" d="${g.path.toSVG()}" transform="translate(${pen+p.xOffset*k} ${y-p.yOffset*k}) scale(${k} ${-k})"/>`;pen+=p.xAdvance*k;return s}).join('')}
const ring='<g fill="none" stroke="#F5F7F8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M93.24 77.5 A43 43 0 1 1 92.03 32.58"/><path d="M91.17 18.92 L92.03 32.58 L78.37 33.44"/></g>';
const mark=text('CO2',32,42,28,en);
const words=text('Resetting CO2',251,260,30,en)+text('正在重置 CO2',251,304,30,cn);
const background='<rect width="502" height="410" rx="82" fill="black"/>';
function png(body,w,h,file,scale){fs.writeFileSync(file,new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`,{fitTo:{mode:'zoom',value:scale}}).render().asPng())}
for(const scale of [1,4]){
 const tag=scale===1?'502x410':'4x';
 png(ring,112,112,path.join(out,`切图/${scale}x/reset-ring.png`),scale);
 png(mark,64,64,path.join(out,`切图/${scale}x/co2-mark.png`),scale);
 const still=background+words+`<g transform="translate(219 130)">${mark}</g>`;
 png(still,502,410,path.join(out,`CO2重置-静止层-${tag}.png`),scale);
 png(still+`<g transform="translate(195 106)">${ring}</g>`,502,410,path.join(out,`CO2重置-${tag}.png`),scale);
}
console.log('Rendered CO2 reset screen and separate ring, mark and still-layer PNGs.');
