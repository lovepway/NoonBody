import cv2,numpy as np
S=1080/672
base=cv2.imread('base_11c.jpg').astype(np.float32)
H,W=base.shape[:2];SS=3
rows={'back':(385,432,11),'r2':(432,462,12),'r3':(462,492,13),'r4':(492,530,14),'r5':(530,580,16)}
def layer():
    return np.zeros((H*SS,W*SS,3),np.float32),np.zeros((H*SS,W*SS),np.float32)
col,alp=layer()
def P(v):return int(round(v*S*SS))
def person(xd,row,kind='sil'):
    top,nxt,r=rows[row];cx=P(xd);rr=P(r)
    hy=P(top)-int(rr*1.15)
    clip=P(nxt)
    m=np.zeros((H*SS,W*SS),np.uint8)
    cv2.ellipse(m,(cx,P(top)+int(rr*0.9)),(int(rr*2.2),int(rr*1.9)),0,180,360,255,-1)
    cv2.rectangle(m,(cx-int(rr*2.2),P(top)+int(rr*0.9)),(cx+int(rr*2.2),clip),255,-1)
    cv2.rectangle(m,(cx-int(rr*0.55),hy),(cx+int(rr*0.55),P(top)+rr),255,-1)
    body=m.copy();body[clip:]=0
    head=np.zeros_like(m);cv2.circle(head,(cx,hy),rr,255,-1)
    if kind=='sil':
        c=(14,11,13)
        for mk in (body,head):
            sel=mk>0;col[sel]=c;alp[sel]=1
        return
    if kind=='mom': bc,sk,hc=(52,32,28),(62,78,104),(88,88,94)
    else: bc,sk,hc=(66,66,70),(60,76,102),(140,142,148)
    sel=body>0;col[sel]=bc;alp[sel]=1
    sel=head>0;col[sel]=sk;alp[sel]=1
    hair=np.zeros_like(m)
    if kind=='mom':
        for a in np.linspace(200,340,8):
            t=np.deg2rad(a);cv2.circle(hair,(cx+int(rr*0.85*np.cos(t)),hy+int(rr*0.85*np.sin(t))),int(rr*0.42),255,-1)
        for a in (165,190,350,375): 
            t=np.deg2rad(a);cv2.circle(hair,(cx+int(rr*0.95*np.cos(t)),hy+int(rr*0.95*np.sin(t))),int(rr*0.33),255,-1)
    else:
        cv2.ellipse(hair,(cx,hy-int(rr*0.15)),(int(rr*1.02),int(rr*0.9)),0,180,360,255,-1)
        cv2.rectangle(hair,(cx-int(rr*1.02),hy-int(rr*0.2)),(cx-int(rr*0.8),hy+int(rr*0.35)),255,-1)
        cv2.rectangle(hair,(cx+int(rr*0.8),hy-int(rr*0.2)),(cx+int(rr*1.02),hy+int(rr*0.35)),255,-1)
    sel=hair>0;col[sel]=hc;alp[sel]=1
# 부모님 (은재 바로 옆 뒷줄)
person(232,'back','mom');person(292,'back','dad')
# 관객 채우기
for xd,row in [(430,'back'),(560,'back'),(625,'back'),(200,'r2'),(330,'r2'),(460,'r2'),(590,'r2'),(140,'r3'),(300,'r3'),(420,'r3'),(640,'r3'),(240,'r4'),(380,'r4'),(470,'r4'),(310,'r5'),(470,'r5')]:
    person(xd,row)
col=cv2.resize(col,(W,H),interpolation=cv2.INTER_AREA);alp=cv2.resize(alp,(W,H),interpolation=cv2.INTER_AREA)[...,None]
# 뒷줄은 어둡게: 부모님에 살짝 어둠
out=base*(1-alp)+col*alp
cv2.imwrite('s_11.jpg',np.clip(out,0,255).astype(np.uint8)[48:1398],[cv2.IMWRITE_JPEG_QUALITY,95])
