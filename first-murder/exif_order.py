import sys
from PIL import Image
def exif_bytes(ts):
    ex=Image.Exif();ex[0x0132]=ts
    ifd=ex.get_ifd(0x8769);ifd[0x9003]=ts;ifd[0x9004]=ts
    return ex.tobytes()
def stamp(path,ts):
    data=open(path,'rb').read();assert data[:2]==b'\xff\xd8'
    # 기존 APP1(EXIF) 제거
    i=2;out=b''
    while data[i]==0xFF and data[i+1] in (0xE0,0xE1):
        L=int.from_bytes(data[i+2:i+4],'big')
        seg=data[i:i+2+L]
        if not (data[i+1]==0xE1 and seg[4:10]==b'Exif\x00\x00'): out+=seg
        i+=2+L
    eb=exif_bytes(ts);
    if not eb.startswith(b'Exif'): eb=b'Exif\x00\x00'+eb
    app1=b'\xff\xe1'+(len(eb)+2).to_bytes(2,'big')+eb
    open(path,'wb').write(b'\xff\xd8'+out+app1+data[i:])
ep=int(sys.argv[1])
for n in range(1,21):
    hh=9+ep; ts=f'2026:11:26 {hh:02d}:00:{n:02d}'
    stamp(f'ep{ep:02d}/ep{ep:02d}_{n:02d}.jpg',ts)
print('ok',ep)
