# coding: utf-8
from pathlib import Path
from PIL import Image
import numpy as np,cv2,json
r=Path(__file__).resolve().parents[2];folder=r/'产品效果图-合成';out=Path(__file__).resolve().parent/'产品效果';out.mkdir(exist_ok=True);assets=r/'dany2-design-guide/dist/assets'
for view,geometry,background in [('front','正视透视与裁切坐标.json','正视-无UI底图.png'),('angle','透视与裁切坐标.json','斜视-无UI底图.png')]:
 spec=json.loads((folder/geometry).read_text());matrix=np.array(spec['ui']);base=np.array(Image.open(folder/background).convert('RGB'));h,w=base.shape[:2];ui=Image.open(Path(__file__).resolve().parent/'关机充电-75-4x.png').convert('RGBA');rgb=np.array(ui.convert('RGB'));alpha=np.array(ui.getchannel('A'));warp=cv2.warpPerspective(rgb,matrix,(w,h),flags=cv2.INTER_LANCZOS4);mask=cv2.warpPerspective(alpha,matrix,(w,h),flags=cv2.INTER_LINEAR).astype(float)/255
 image=Image.fromarray(np.clip(base*(1-mask[:,:,None])+warp*mask[:,:,None],0,255).round().astype('uint8'));preview=image.crop(tuple(spec['crop'])).resize(tuple(spec['previewSize']),Image.Resampling.LANCZOS)
 for dest in [out,assets]:image.save(dest/f'product-offcharge-{view}-full.png');preview.save(dest/f'product-offcharge-{view}.png')
print('Rendered powered-off charging front and angle product views.')
