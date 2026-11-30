import cv2,numpy as np
def cands(im,c,r,maxd=200,excl=None):
    H,W=im.shape[:2];cx,cy=c
    m=np.zeros((H,W),np.uint8);cv2.circle(m,c,r,255,-1)
    ring=cv2.dilate(m,np.ones((21,21),np.uint8))-m
    ys,xs=np.where(ring>0);T=im[ys,xs].astype(float);Tg=T-T.mean(0);iy,ix=np.where(m>0)
    L=[]
    for dy in range(-200,201,4):
        for dx in range(-maxd,maxd+1,4):
            if dx*dx+dy*dy<(2*r+12)**2: continue
            sy,sx=ys+dy,xs+dx
            if sy.min()<0 or sx.min()<0 or sy.max()>=H or sx.max()>=W: continue
            S=im[sy,sx].astype(float);I=im[iy+dy,ix+dx].astype(float)
            if excl is not None and excl(I): continue
            e=(((S-S.mean(0))-Tg)**2).mean()+0.5*abs(I.std()-T.std())**2
            L.append((e,dx,dy))
    L.sort();out=[]
    for e,dx,dy in L:
        if all((dx-a)**2+(dy-b)**2>40**2 for _,a,b in out): out.append((e,dx,dy))
        if len(out)>=6: break
    return out
def apply(im,c,r,dx,dy):
    cx,cy=c;pad=r+6;patch=im[cy+dy-pad:cy+dy+pad,cx+dx-pad:cx+dx+pad].copy()
    pm=np.zeros(patch.shape[:2],np.uint8);cv2.circle(pm,(pad,pad),r+3,255,-1)
    return cv2.seamlessClone(patch,im,pm,(cx,cy),cv2.NORMAL_CLONE)
