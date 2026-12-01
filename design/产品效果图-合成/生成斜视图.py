# coding: utf-8
"""Requires Pillow, numpy, opencv-python. Run from the project root."""
from pathlib import Path
from PIL import Image
import numpy as np,cv2,json
root=Path.cwd();folder=Path(__file__).resolve().parent;assets=root/'dany2-design-guide/dist/assets';spec=json.loads((folder/'透视与裁切坐标.json').read_text());matrix=np.array(spec['ui']);base=np.array(Image.open(folder/'斜视-无UI底图.png').convert('RGB'));h,w=base.shape[:2]
keys=['temperature','humidity','co2','pm25','pm10','qingping','matter','power-on','power-off']
for view,geometry,background in [('angle','透视与裁切坐标.json','斜视-无UI底图.png'),('front','正视透视与裁切坐标.json','正视-无UI底图.png')]:
 spec=json.loads((folder/geometry).read_text());matrix=np.array(spec['ui']);base=np.array(Image.open(folder/background).convert('RGB'));h,w=base.shape[:2]
 for key in keys:
  source=assets/(key+'-4x.png' if key.startswith('power-') else key+'-screen-4x.png');ui=Image.open(source).convert('RGBA');assert list(ui.size)==spec['sourceCanvas'];rgb=np.array(ui.convert('RGB'));alpha=np.array(ui.getchannel('A'));warp=cv2.warpPerspective(rgb,matrix,(w,h),flags=cv2.INTER_LANCZOS4);mask=cv2.warpPerspective(alpha,matrix,(w,h),flags=cv2.INTER_LINEAR).astype(float)/255;image=Image.fromarray(np.clip(base*(1-mask[:,:,None])+warp*mask[:,:,None],0,255).round().astype('uint8'));image.save(assets/f'product-{key}-{view}-full.png');image.crop(tuple(spec['crop'])).resize(tuple(spec['previewSize']),Image.Resampling.LANCZOS).save(assets/f'product-{key}-{view}.png')
print('Generated18 current product views and18 corresponding previews.')

# The screensaver hero uses the same full-screen geometry; its separate angle image is also delivered.
for view,geometry,background in [('front','正视透视与裁切坐标.json','正视-无UI底图.png'),('angle','透视与裁切坐标.json','斜视-无UI底图.png')]:
 spec=json.loads((folder/geometry).read_text());matrix=np.array(spec['ui']);base=np.array(Image.open(folder/background).convert('RGB'));h,w=base.shape[:2];ui=Image.open(assets/'screensaver-screen-4x.png').convert('RGBA');rgb=np.array(ui.convert('RGB'));alpha=np.array(ui.getchannel('A'));warp=cv2.warpPerspective(rgb,matrix,(w,h),flags=cv2.INTER_LANCZOS4);mask=cv2.warpPerspective(alpha,matrix,(w,h),flags=cv2.INTER_LINEAR).astype(float)/255;image=Image.fromarray(np.clip(base*(1-mask[:,:,None])+warp*mask[:,:,None],0,255).round().astype('uint8'));preview=image.crop(tuple(spec['crop'])).resize(tuple(spec['previewSize']),Image.Resampling.LANCZOS)
 if view=='front':image.save(assets/'product-screensaver-front-full.png');preview.save(assets/'product-screensaver-front.png')
 else:image.save(folder/'屏保-斜视效果图-完整.png');preview.save(folder/'屏保-斜视效果图.png')
