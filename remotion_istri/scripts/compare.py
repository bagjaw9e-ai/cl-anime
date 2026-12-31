# susun still vs frame referensi: python3 scripts/compare.py → preview/_compare.png
from PIL import Image
P=[(5,'8.6'),(8,'100.5'),(17,'35.5'),(28,'57.5'),(42,'82'),(63,'131')]
import os,glob
W,H=405,720
o=Image.new('RGB',(W*6,H*2),'black')
for k,(n,r) in enumerate(P):
    f=[x for x in glob.glob('ref/f_*.png') if os.path.basename(x)[2:-4]==r][0]
    o.paste(Image.open(f).convert('RGB').resize((W,H),Image.LANCZOS),(k*W,0))
    o.paste(Image.open(f'preview/_s{n}.png').convert('RGB').resize((W,H),Image.LANCZOS),(k*W,H))
o.save('preview/_compare.png')
