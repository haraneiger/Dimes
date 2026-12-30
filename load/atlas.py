# Splits the old three-tone player sheet into one full sheet and two "what's different" sheets. Pixels within 3 levels count as the same.
# in: atlas.webp (all three skin tones stacked). out: base.png d1.png d2.png, then lossless webp with sharp ({lossless:true,quality:100,effort:6}).
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
a=np.array(Image.open('atlas.webp').convert('RGBA')); H=a.shape[0]//3; B=[a[i*H:(i+1)*H].copy() for i in range(3)]
for b in B: b[b[...,3]==0]=0
Image.fromarray(B[0]).save('base.png')
for i in (1,2):
    m=(np.abs(B[i].astype(int)-B[0]).max(-1)>3)&(B[i][...,3]>0); x=np.zeros_like(B[i]); x[m]=B[i][m]; Image.fromarray(x).save(f'd{i}.png')
