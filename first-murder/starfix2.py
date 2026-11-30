import cv2,numpy as np,sys
tpl=np.load('/tmp/claude-0/-home-user-NoonBody/3b646536-1bad-5627-938e-b22758a1737a/scratchpad/star_tpl.npy')
def hp(rs):
    g=cv2.cvtColor(rs,cv2.COLOR_BGR2GRAY).astype(np.float32);return g-cv2.blur(g,(61,61))
def find(rs,box=(760,1060,1080,1446)):
    h=hp(rs);x1,y1,x2,y2=box;reg=h[y1:y2,x1:x2]
    m=cv2.matchTemplate(reg,tpl,cv2.TM_CCOEFF_NORMED);found=[]
    for _ in range(3):
        _,v,_,loc=cv2.minMaxLoc(m)
        if v<0.55: break
        found.append((x1+loc[0]+35,y1+loc[1]+35,round(float(v),2)))
        cv2.rectangle(m,(loc[0]-40,loc[1]-40),(loc[0]+40,loc[1]+40),-1,-1)
    return found
def fix2(rs,ps,grow=19,extra=None):
    rs=rs.astype(np.float32);H,W=rs.shape[:2];M=np.zeros((H,W),np.uint8);th,tw=tpl.shape
    for p in ps:
        x0,y0=p[0]-tw//2,p[1]-th//2;M[y0:y0+th,x0:x0+tw]|=(tpl>0.02).astype(np.uint8)
    if extra is not None: M|=extra
    M=cv2.dilate(M,np.ones((grow,grow),np.uint8))
    low=cv2.GaussianBlur(cv2.inpaint(rs.astype(np.uint8),M*255,8,cv2.INPAINT_NS).astype(np.float32),(0,0),2.5)
    hfall=rs-cv2.GaussianBlur(rs,(0,0),3)
    ys,xs=np.where(M>0);ring=cv2.dilate(M,np.ones((17,17),np.uint8))-M;ry,rx=np.where(ring>0)
    best=None
    for dy in range(-150,151,3):
        for dx in range(-200,201,3):
            if abs(dx)<70 and abs(dy)<70: continue
            sy,sx=ys+dy,xs+dx;qy,qx=ry+dy,rx+dx
            if min(sy.min(),qy.min())<0 or min(sx.min(),qx.min())<0 or max(sy.max(),qy.max())>=H or max(sx.max(),qx.max())>=W: continue
            if (M[sy,sx]>0).any(): continue
            e=((hfall[qy,qx]-hfall[ry,rx])**2).mean()+0.3*abs(hfall[sy,sx].std()-hfall[ry,rx].std())
            if best is None or e<best[0]: best=(e,dx,dy)
    _,dx,dy=best
    hfs=cv2.warpAffine(hfall,np.float32([[1,0,-dx],[0,1,-dy]]),(W,H),borderMode=cv2.BORDER_REFLECT)
    a=cv2.GaussianBlur(M.astype(np.float32),(0,0),2)[...,None]
    return np.clip(rs*(1-a)+(low+hfs)*a,0,255).astype(np.uint8)
if __name__=='__main__':
    im=cv2.imread(sys.argv[1]);rs=cv2.resize(im,(1080,round(im.shape[0]*1080/im.shape[1])),interpolation=cv2.INTER_CUBIC)
    ps=find(rs);print(ps)
    extra=None
    if len(sys.argv)>3:
        extra=np.zeros(rs.shape[:2],np.uint8);x1,y1,x2,y2=map(int,sys.argv[3].split(','));extra[y1:y2,x1:x2]=1
    out=fix2(rs,[p[:2] for p in ps],extra=extra) if ps or extra is not None else rs
    cv2.imwrite(sys.argv[2],out,[cv2.IMWRITE_JPEG_QUALITY,95])
