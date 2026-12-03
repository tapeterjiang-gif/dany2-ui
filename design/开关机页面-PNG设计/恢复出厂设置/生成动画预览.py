# coding: utf-8
"""Animated PNG reference only; device implementation rotates the single icon PNG."""
from pathlib import Path
from PIL import Image
folder=Path(__file__).resolve().parent
base=Image.open(folder/'恢复出厂设置-文字层-4x.png').convert('RGBA')
icon=Image.open(folder/'切图/4x/restore-arrow.png').convert('RGBA')
frames=[]
for index in range(50):
 frame=base.copy()
 frame.alpha_composite(icon.rotate(-index*7.2,resample=Image.Resampling.BICUBIC),(215*4,114*4))
 frames.append(frame.resize((502,410),Image.Resampling.LANCZOS))
frames[0].save(folder/'恢复出厂设置-动画预览.png',format='PNG',save_all=True,append_images=frames[1:],duration=40,loop=0,disposal=0,blend=0,compress_level=9)
print('Saved50-frame animated PNG: clockwise,2000ms per revolution, continuous loop.')
