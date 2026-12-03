const fs=require('fs'),path=require('path'),fontkit=require('fontkit'),{Resvg}=require('@resvg/resvg-js');
const out=__dirname,root=path.resolve(out,'../..');
const en=fontkit.openSync(path.join(root,'开源字体资源/Roboto-SemiBold.ttf'));
const cn=fontkit.openSync(path.join(root,'开源字体资源/NotoSansCJKsc-Regular.otf'));
function text(value,baseline,size,font,color){const run=font.layout(value),k=size/font.unitsPerEm,width=run.positions.reduce((n,p)=>n+p.xAdvance,0)*k;let pen=(502-width)/2;return run.glyphs.map((g,i)=>{const p=run.positions[i],s=`<path fill="${color}" d="${g.path.toSVG()}" transform="translate(${pen+p.xOffset*k} ${baseline-p.yOffset*k}) scale(${k} ${-k})"/>`;pen+=p.xAdvance*k;return s}).join('')}
// Circular sweep and open chevron share one rounded line style.
const arcStart=[36+24*Math.cos(-Math.PI/4),36+24*Math.sin(-Math.PI/4)],arcEnd=[36+24*Math.cos(-7*Math.PI/12),36+24*Math.sin(-7*Math.PI/12)],tangent=[Math.cos(-Math.PI/12),Math.sin(-Math.PI/12)],normal=[-tangent[1],tangent[0]];
const tip=[arcEnd[0]+tangent[0]*10.8,arcEnd[1]+tangent[1]*10.8],wingA=[arcEnd[0]+normal[0]*5.8,arcEnd[1]+normal[1]*5.8],wingB=[arcEnd[0]-normal[0]*5.8,arcEnd[1]-normal[1]*5.8];
const icon=`<g fill="none" stroke="#F5F7F8" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M${arcStart.join(' ')}A24 24 0 1 1 ${arcEnd.join(' ')}L${tip.join(' ')}"/><path d="M${wingA.join(' ')}L${tip.join(' ')}L${wingB.join(' ')}"/></g>`;

const copy=text('Restoring factory settings',240,30,en,'#F5F7F8')+text('正在恢复出厂设置',284,30,cn,'#F5F7F8');
const bg='<rect width="502" height="410" rx="82" fill="black"/>';
function png(body,width,height,file,scale){fs.writeFileSync(file,new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${body}</svg>`,{fitTo:{mode:'zoom',value:scale}}).render().asPng())}
for(const scale of [1,4]){const name=scale===1?'502x410':'4x';png(bg+copy+`<g transform="translate(215 114)">${icon}</g>`,502,410,path.join(out,`恢复出厂设置-${name}.png`),scale);png(bg+copy,502,410,path.join(out,`恢复出厂设置-文字层-${name}.png`),scale);png(icon,72,72,path.join(out,`切图/${scale}x/restore-arrow.png`),scale)}
console.log('Rendered bilingual factory-reset screen, text layers and72px restore-arrow cuts.');
