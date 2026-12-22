const fs=require('fs'),path=require('path'),{Resvg}=require('@resvg/resvg-js');
const folder=__dirname,project=path.resolve(folder,'..');
const {bluetoothOpacity}=require('./动效/connection-motion.js');
function image(file,x,y,w,h){return `<image href="data:image/png;base64,${fs.readFileSync(path.join(folder,file)).toString('base64')}" x="${x}" y="${y}" width="${w}" height="${h}"/>`}
function renderStatus(active=2,scale=4,options={}){
 let body='<rect width="502" height="48" fill="black"/><text x="64" y="36" font-family="Roboto" font-size="28" font-weight="400" fill="#F5F7F8">10:30</text>';
 for(let i=0;i<7;i++){const x=197+i*18;body+=i===active?`<rect x="${x-7}" y="22.5" width="14" height="7" rx="3.5" fill="white"/>`:`<circle cx="${x}" cy="26" r="3.5" fill="#62616C"/>`}
 const opacity=bluetoothOpacity(options.elapsedMs,!!options.bluetoothWorking);
 if(opacity>0)body+=`<g opacity="${opacity}">${image('Bluetooth/4x/bluetooth.png',324,13,17,26)}</g>`;
 body+=image('Wi-Fi/4x/wifi-signal-3.png',347,15,26,22);
 body+='<rect x="390.6" y="19.6" width="22.8" height="12.8" rx="1.28" fill="#22C55E"/>';
 body+=image('Battery/4x/battery-empty.png',383,11,50,30);
 return new Resvg(`<svg xmlns="http://www.w3.org/2000/svg" width="502" height="48">${body}</svg>`,{fitTo:{mode:'zoom',value:scale},font:{fontFiles:[path.join(project,'开源字体资源/Roboto-Regular.ttf'),path.join(project,'开源字体资源/Roboto-SemiBold.ttf')],loadSystemFonts:false}}).render().asPng();
}
function renderTime(scale=4){return new Resvg('<svg xmlns="http://www.w3.org/2000/svg" width="88" height="48"><text x="4" y="36" font-family="Roboto" font-size="28" font-weight="400" fill="#F5F7F8">10:30</text></svg>',{fitTo:{mode:'zoom',value:scale},font:{fontFiles:[path.join(project,'开源字体资源/Roboto-Regular.ttf'),path.join(project,'开源字体资源/Roboto-SemiBold.ttf')],loadSystemFonts:false}}).render().asPng()}
module.exports={renderStatus,renderTime};
if(require.main===module){const out=process.argv[2];if(!out)throw Error('Provide an output directory.');fs.mkdirSync(out,{recursive:true});for(let i=0;i<7;i++)for(let scale of [1,4])fs.writeFileSync(path.join(out,`status-${i}-${scale}x.png`),renderStatus(i,scale));}
