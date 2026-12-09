// Run with node after installing @resvg/resvg-js. Outputs PNG only.
const fs=require('fs');
const path=require('path');
const {Resvg}=require('@resvg/resvg-js');
const {mainIcon}=require('./指标图标.cjs');
for(const scale of [1,4]) for(const kind of ['temperature','humidity']) {
  const out=path.join(__dirname,`${scale}x`);
  fs.mkdirSync(out,{recursive:true});
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44">${mainIcon(kind)}</svg>`;
  fs.writeFileSync(path.join(out,`${kind}-icon.png`),new Resvg(svg,{fitTo:{mode:'zoom',value:scale}}).render().asPng());
}
