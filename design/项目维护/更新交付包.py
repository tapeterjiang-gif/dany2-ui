# coding: utf-8
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
import json,zipfile,shutil,subprocess
r=Path(__file__).resolve().parents[1];d=r/'dany2-design-guide/dist';a=d/'assets';repo=r/'github-dany2-ui';meta=json.loads((r/'读数区-布局定稿.json').read_text());font=ImageFont.truetype(str(r/'开源字体资源/NotoSansCJKsc-Regular.otf'),24)
def allfiles(folder):return sorted(p for p in folder.rglob('*') if p.is_file() and p.name!='.DS_Store' and p.suffix.lower()!='.zip')
def pack(name,groups,layout=False):
 with zipfile.ZipFile(a/name,'w',zipfile.ZIP_DEFLATED) as z:
  used=set()
  for folder,prefix in groups:
   for p in allfiles(folder):
    rel=prefix+str(p.relative_to(folder))
    if rel not in used:z.write(p,rel);used.add(rel)
  if layout and '读数区-布局定稿.json' not in used:z.write(r/'读数区-布局定稿.json','读数区-布局定稿.json')
# Current reference sheets and component mirrors.
for keys,name,cols in [(['pm25','pm10'],'PM独立页-对照预览.png',2),([m['key'] for m in meta['pages']],'五个监测页-读数区优化.png',3)]:
 board=Image.new('RGB',(cols*522+20,((len(keys)+cols-1)//cols)*460+20),'#F4F5EE');dr=ImageDraw.Draw(board)
 for i,key in enumerate(keys):
  m=next(m for m in meta['pages'] if m['key']==key);x=20+i%cols*522;y=12+i//cols*460;dr.text((x,y),m['title'],font=font,fill='#26352D');board.paste(Image.open(r/(m['file']+'-502x410.png')).convert('RGB'),(x,y+42))
 board.save(r/'PM独立页面-PNG定稿'/name)
cases=json.loads((r/'屏保读数排版-四种效果图/效果图说明.json').read_text());board=Image.new('RGB',(1064,940),'#F4F5EE');dr=ImageDraw.Draw(board)
for i,c in enumerate(cases):
 x=20+i%2*522;y=12+i//2*460;dr.text((x,y),c['title'],font=font,fill='#26352D');board.paste(Image.open(r/'屏保读数排版-四种效果图'/f"{c['file']}-502x410.png").convert('RGB'),(x,y+42))
board.save(r/'屏保读数排版-四种效果图/四种读数排版-对比组图.png')
board.save(a/'screensaver-states/overview.png')
for folder,key in [('评级指示器-PNG切图包','ratings'),('屏保页面-PNG设计','screensaver'),('趋势图-程序绘制资源','trend'),('读数标题图标-PNG切图','reading-icons'),('状态栏图标-PNG切图包','status'),('开关机页面-PNG设计/关机充电','offcharge'),('开关机页面-PNG设计/CO2重置','co2-reset')]:subprocess.run(['rsync','-a','--delete',str(r/folder)+'/',str(a/'components'/key)+'/'],check=True)
for file in ['颜色与分档.json','rating-colors.js']:shutil.copyfile(r/'评级颜色标准'/file,a/'components/ratings'/file)
shutil.copyfile(r/'读数区-布局定稿.json',a/'components/reading-icons/读数区-布局定稿.json')
folderpacks={'Dany2-CO2重置-UI与实现.zip':'开关机页面-PNG设计/CO2重置','Dany2-关机充电-UI与实现.zip':'开关机页面-PNG设计/关机充电','Dany2-恢复出厂设置-UI与实现.zip':'开关机页面-PNG设计/恢复出厂设置','temperature-PNG-assets.zip':'温度页面-PNG定稿','humidity-PNG-assets.zip':'相对湿度页面-PNG定稿','co2-PNG-assets.zip':'CO2页面-PNG定稿','matter-PNG-assets.zip':'Matter配置页面-PNG设计','Dany2-字体与文字-开发规格.zip':'字体与文字-开发规格','Dany2-开源字体资源.zip':'开源字体资源','Dany2-趋势图-程序绘制资源.zip':'趋势图-程序绘制资源','Dany2-状态栏图标-PNG切图包.zip':'状态栏图标-PNG切图包','Dany2-开关机页面-PNG资源.zip':'开关机页面-PNG设计','Dany2-三种连接异常-PNG与指南.zip':'连接异常-页面与指南','Dany2-配置异常-统一PNG与指南.zip':'配置异常-统一页面与指南','Dany2-屏保-四种读数效果图-PNG.zip':'屏保读数排版-四种效果图','Dany2-屏保-开发交付包.zip':'屏保页面-PNG设计','Dany2-读数标题图标-PNG切图.zip':'读数标题图标-PNG切图','Dany2-配置旋转等待-切图与指南.zip':'配置等待动效','Dany2-评级颜色标准与实现.zip':'评级颜色标准'}
for name,folder in folderpacks.items():pack(name,[(r/folder,folder+'/')],layout=name in ['temperature-PNG-assets.zip','humidity-PNG-assets.zip','co2-PNG-assets.zip','Dany2-字体与文字-开发规格.zip'])
pack('Dany2-连接状态动效-切图与指南.zip',[(r/'状态栏图标-PNG切图包/动效','')])
for name,folder in [('Qingping-配置流程套图.zip','青萍配置全流程-方案套图'),('Mijia-配置流程套图.zip','米家配置全流程-方案套图')]:pack(name,[(r/folder,''),(r/'配置等待动效','配置等待动效/')])
for metric in ['温度','相对湿度','CO2','PM2.5','PM10']:pack(f'Dany2-{metric}-评级指示器-PNG切图.zip',[(r/'评级指示器-PNG切图包'/metric,'')],layout=True)
pack('Dany2-五类评级指示器-PNG切图包.zip',[(r/'评级指示器-PNG切图包',''),(r/'评级颜色标准','评级颜色标准/')],layout=True)
for metric in ['PM2.5','PM10']:
 with zipfile.ZipFile(a/f'Dany2-{metric}-UI-assets.zip','w',zipfile.ZIP_DEFLATED) as z:
  for p in (r/'PM独立页面-PNG定稿').iterdir():
   if p.is_file() and (p.name.startswith(metric+'页面') or p.suffix in ['.json','.js','.md']):z.write(p,p.name)
  for p in allfiles(r/'评级指示器-PNG切图包'/metric):z.write(p,'评级指示器/'+str(p.relative_to(r/'评级指示器-PNG切图包'/metric)))
with zipfile.ZipFile(a/'Dany2-PM-独立读数规则.zip','w',zipfile.ZIP_DEFLATED) as z:
 for name in ['pm-single-layout.js','布局与示例数据.json','交付说明.md','读数区-布局定稿.json']:z.write(r/'PM独立页面-PNG定稿'/name,name)
with zipfile.ZipFile(a/'Dany2-十八张产品效果图-PNG.zip','w',zipfile.ZIP_DEFLATED) as z:
 for key in ['temperature','humidity','co2','pm25','pm10','qingping','matter','power-on','power-off']:
  for angle in ['front','angle']:
   p=a/f'product-{key}-{angle}-full.png';z.write(p,p.name)
current=['温度页面-PNG定稿','相对湿度页面-PNG定稿','CO2页面-PNG定稿','PM独立页面-PNG定稿','Matter配置页面-PNG设计','Matter添加状态-方案预览','Matter长按清除-方案预览','青萍配置全流程-方案套图','米家配置全流程-方案套图','连接异常-页面与指南','配置异常-统一页面与指南','开关机页面-PNG设计','屏保页面-PNG设计','屏保读数排版-四种效果图','字体与文字-开发规格','开源字体资源','趋势图-程序绘制资源','状态栏图标-PNG切图包','评级指示器-PNG切图包','读数标题图标-PNG切图','配置等待动效','评级颜色标准','产品效果图-合成','项目维护']
with zipfile.ZipFile(a/'Dany2-全系列PNG设计资源.zip','w',zipfile.ZIP_DEFLATED) as z:
 z.writestr('定版说明.txt','评级配色按新版指南同步：底条使用state/78%，选中段、柱形、均线使用graph精确HEX；CO2中等档为中等色A59408/DAD621。保留当前EEA/UBA/PMV分档及已确认的字号、位置和交互。颜色表与离线实现见评级颜色标准。')
 z.write(r/'读数区-布局定稿.json','读数区-布局定稿.json')
 for folder in current:
  for p in allfiles(r/folder):
   if folder=='屏保读数排版-四种效果图' and p.suffix=='.png':continue
   if p.suffix=='.png' and any(x in p.name for x in ['组图','对照预览','五个监测页']):continue
   z.write(p,p.relative_to(r))
 z.writestr('交付范围说明.txt','本包包含当前开发素材、字体与许可、布局及颜色规则。产品照片及屏保四组读数参考保留各自分类下载，避免重复打包导出。')
with zipfile.ZipFile(r/'Dany2-设计说明页面-离线版.zip','w',zipfile.ZIP_DEFLATED) as z:
 for p in sorted(d.rglob('*')):
  if p.is_file() and p.name!='.DS_Store':z.write(p,p.relative_to(d))
 z.writestr('使用说明.txt','解压后打开index.html。全部页面与下载包均可离线使用；评级颜色已按新版状态色/图示色规则同步。')
for p in d.iterdir():
 if p.is_file():shutil.copyfile(p,repo/p.name)
for folder in ['assets','motion-assets']:subprocess.run(['rsync','-a','--delete',str(d/folder)+'/',str(repo/folder)+'/'],check=True)
for folder in current:subprocess.run(['rsync','-a','--delete',str(r/folder)+'/',str(repo/'design'/folder)+'/'],check=True)
shutil.copyfile(r/'读数区-布局定稿.json',repo/'design/读数区-布局定稿.json');print('Built',len(list(a.glob('*.zip'))),'current archives, synchronized offline pages and local Git mirror.')
