import cv2,numpy as np
base=cv2.imread('base_11c.jpg');H,W=base.shape[:2]
out=base.astype(np.float32)
hsvb=cv2.cvtColor(base,cv2.COLOR_BGR2HSV).astype(int)
redb=((hsvb[...,0]<12)|(hsvb[...,0]>160))&(hsvb[...,1]>70)&(hsvb[...,2]>40)
def front_top(x,y0,r):
    for y in range(int(y0),H-1):
        seg=redb[y,max(0,x-int(r)):x+int(r)]
        if seg.mean()>0.55: return y
    return H-1
def paste(img,alpha,x0,y0,cut):
    global out
    h,w=alpha.shape
    for yy in range(h):
        Y=y0+yy
        if Y<0 or Y>=H: continue
        xs=slice(max(0,x0),min(W,x0+w));a=alpha[yy,max(0,x0)-x0:min(W,x0+w)-x0].copy()
        # 앞줄 좌석 위로만 보이게, 좌석 사이 틈은 조금 더
        lim=cut[max(0,x0)-x0:min(W,x0+w)-x0]
        gapok=(~redb[Y,xs])&(Y<lim+4)
        a=a*((Y<lim)|gapok)
        out[Y,xs]=out[Y,xs]*(1-a[:,None])+img[yy,max(0,x0)-x0:min(W,x0+w)-x0]*a[:,None]
# 실루엣 템플릿 (1화 7장 관객 C)
C=base[683:853,803:956];hc=cv2.cvtColor(C,cv2.COLOR_BGR2HSV)
mC=(hc[...,2]<22).astype(np.uint8);mC=cv2.morphologyEx(mC,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
n,lab,st,_=cv2.connectedComponentsWithStats(mC.astype(np.uint8));k=1+np.argmax(st[1:,4]);mC=(lab==k).astype(np.uint8)
ff=mC.copy();h_,w_=ff.shape;fl=np.zeros((h_+2,w_+2),np.uint8);inv=(1-ff).astype(np.uint8);cv2.floodFill(inv,fl,(0,0),0);mC=np.clip(mC+inv,0,1).astype(np.float32)
mC=cv2.GaussianBlur(mC,(0,0),0.8)
hx,hy,rC=77,37,21   # 템플릿 머리 중심/반지름
def sil(x,hyT,r,flip=False,nt=None):
    s=r/rC;img=cv2.resize(C,None,fx=s,fy=s,interpolation=cv2.INTER_AREA).astype(np.float32);al=cv2.resize(mC,None,fx=s,fy=s,interpolation=cv2.INTER_AREA)
    if flip: img=img[:,::-1];al=al[:,::-1]
    img=img*0.0+np.array([5,4,6],np.float32)  # 실루엣 색 통일
    x0=int(x-hx*s);y0=int(hyT-hy*s)
    cut=np.array([front_top(min(W-1,max(0,xx)),nt-25,2) for xx in range(x0,x0+al.shape[1])])
    cut=np.minimum(cut,nt+40)
    paste(img,al,x0,y0,cut)
rng=np.random.default_rng(7)
TOPS=[619,700,745,790,850,930]
def seat(x,row,r): 
    own=TOPS[row];return (x,int(own-2.2*r),r,TOPS[row+1])
T=[]
for x,y,r,nt in T: sil(x,y,r*rng.uniform(0.94,1.06),flip=bool(rng.integers(2)),nt=nt)
# 부모님 (11장 새 그림에서)
src=cv2.imread('raw_11f.png');sx1,sy1,sx2,sy2=0,240,896,935
patch=src[sy1:sy2,sx1:sx2]
al=np.load('PM11f.npy')[sy1:sy2,sx1:sx2].astype(np.float32)
al=cv2.GaussianBlur(al,(0,0),1.2)
s=0.195;pp=cv2.resize(patch,None,fx=s,fy=s,interpolation=cv2.INTER_AREA).astype(np.float32);aa=cv2.resize(al,None,fx=s,fy=s,interpolation=cv2.INTER_AREA)
g=pp.mean(2,keepdims=True);pp=pp*0.8+g*0.2
grad=np.linspace(1.0,0.0,pp.shape[1])[None,:,None]
tint=np.array([0.95,1.08,0.85],np.float32)*grad+np.array([1.0,0.97,1.0],np.float32)*(1-grad)
pp=pp*0.36*tint
aa=cv2.GaussianBlur(aa,(0,0),0.5)
def place(xa,xb,src_cx,src_cy,tx,ty):
    sub=pp[:,int((xa-sx1)*s):int((xb-sx1)*s)];sa=aa[:,int((xa-sx1)*s):int((xb-sx1)*s)].copy()
    x0=int(tx-(src_cx-xa)*s);y0=int(ty-(src_cy-sy1)*s)
    cut=np.array([front_top(min(W-1,max(0,xx)),650,1) for xx in range(x0,x0+sa.shape[1])])
    paste(sub,sa,x0,y0,cut)
place(0,470,207,415,498,578)
place(470,896,695,452,598,586)
cv2.imwrite('c_11comp.jpg',np.clip(out,0,255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,95])
