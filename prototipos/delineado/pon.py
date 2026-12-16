import glob,os
from PIL import Image
S='/private/tmp/claude-501/s/439879323508/scratchpad/'
for f in sorted(glob.glob(S+'nuevo/*.png')):
    n=os.path.basename(f)[:-4]; i=Image.open(f)
    if n.startswith('fondo'): i.convert('RGB').save(f'public/jardin/{n}.webp',quality=82,method=6); continue
    if n=='casita': i.save('public/casa/casita.webp',quality=90,method=6); continue
    d,m={'j':'jardin','c':'casa'}[n[0]],n[2:]
    i.save(f'public/{d}/obj/{m}.webp',quality=90,method=6)
    q=S+f'orig/{d}/mini/{m}.webp'
    if os.path.exists(q): t=i.copy(); t.thumbnail(Image.open(q).size,Image.LANCZOS); t.save(f'public/{d}/mini/{m}.webp',quality=90,method=6)
