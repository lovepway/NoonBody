import cv2,numpy as np
tpl=np.load('/tmp/claude-0/-home-user-NoonBody/3b646536-1bad-5627-938e-b22758a1737a/scratchpad/star_tpl.npy');T=tpl-tpl.mean();tm=tpl>0
def hp(rs):
    g=cv2.cvtColor(rs,cv2.COLOR_BGR2GRAY).astype(np.float32);return g-cv2.blur(g,(61,61))
def find(rs,box=(780,1080,1080,1446)):
    h=hp(rs);x1,y1,x2,y2=box;found=[]
    for _ in range(3):
        reg=h[y1:y2,x1:x2];m=cv2.matchTemplate(reg,T,cv2.TM_CCORR)
        for (px,py) in found: cv2.rectangle(m,(px-x1-65,py-y1-65),(px-x1-5,py-y1-5),-1e9,-1)
        _,_,_,loc=cv2.minMaxLoc(m);sub=reg[loc[1]:loc[1]+70,loc[0]:loc[0]+71];c=sub[tm].mean()-sub[~tm].mean()
        if c<25: break
        found.append((x1+loc[0]+35,y1+loc[1]+35))
    return found
def fix(rs,p):
    rs=rs.astype(np.float32);H,W=rs.shape[:2];A=np.zeros((H,W),np.float32);th,tw=tpl.shape
    x0,y0=p[0]-tw//2,p[1]-th//2;A[y0:y0+th,x0:x0+tw]=tpl;A=cv2.GaussianBlur(A,(0,0),1.2)
    inner=A>0.9;ring=(cv2.dilate((A>0.05).astype(np.uint8),np.ones((15,15),np.uint8))>0)&(A<0.05)
    best=None
    for a in np.arange(0.05,0.8,0.01):
        al=(A*a)[...,None];o=(rs-al*255)/(1-al);e=abs(o[inner].mean(0)-o[ring].mean(0)).sum()
        if best is None or e<best[0]: best=(e,a,o)
    _,a,un=best;r8=rs.astype(np.uint8)
    full=cv2.dilate((A>0.03).astype(np.uint8),np.ones((9,9),np.uint8))
    low=cv2.GaussianBlur(cv2.inpaint(r8,full*255,6,cv2.INPAINT_NS).astype(np.float32),(0,0),2)
    hf=un-cv2.GaussianBlur(un,(0,0),3)
    core=cv2.GaussianBlur(cv2.erode((A>0.97).astype(np.uint8),np.ones((11,11),np.uint8)).astype(np.float32),(0,0),2)[...,None]
    comb=low+hf*core*(1 if a<0.5 else 0.4)
    fm=cv2.GaussianBlur(full.astype(np.float32),(0,0),2)[...,None]
    return np.clip(rs*(1-fm)+comb*fm,0,255).astype(np.uint8)
def clean(path_in,path_out):
    im=cv2.imread(path_in);rs=cv2.resize(im,(1080,round(im.shape[0]*1080/im.shape[1])),interpolation=cv2.INTER_CUBIC)
    ps=find(rs)
    for p in ps: rs=fix(rs,p)
    cv2.imwrite(path_out,rs,[cv2.IMWRITE_JPEG_QUALITY,95]);return ps
if __name__=='__main__':
    import sys;print(clean(sys.argv[1],sys.argv[2]))
