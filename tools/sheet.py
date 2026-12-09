"""Dev helper: join screenshots side by side. Usage: python sheet.py OUT.jpg img1 img2 ..."""
import sys,os
from PIL import Image
ims=[Image.open(p) for p in sys.argv[2:]];h=int(os.environ.get('H',900))
ims=[i.resize((int(i.width*h/i.height),h)) for i in ims]
s=Image.new('RGB',(sum(i.width for i in ims)+6*(len(ims)-1),h),'white');x=0
for i in ims:s.paste(i,(x,0));x+=i.width+6
s.save(sys.argv[1],quality=80)
