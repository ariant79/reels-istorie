import numpy as np
from PIL import Image,ImageFilter
rng=np.random.default_rng(2);W,H=1050,400;n=900000
r=rng.exponential(.26,n);arm=rng.integers(0,2,n)*np.pi;a=arm+np.log(r/.03+1)*2.55+rng.normal(size=n)*(.20+.10/(r+.25))
bulge=rng.random(n)<.22;r=np.where(bulge,np.abs(rng.normal(size=n))*.075,r);a=np.where(bulge,rng.uniform(0,6.28,n),a)
x=r*np.cos(a);y=r*np.sin(a)*.42;t=-.30;X=x*np.cos(t)-y*np.sin(t);Y=x*np.sin(t)+y*np.cos(t)
px=(W*.5+X*430).astype(int);py=(H*.5+Y*430).astype(int);ok=(px>=0)&(px<W)&(py>=0)&(py<H)
c=np.where(bulge[:,None],[1.,.82,.55],np.where((rng.random(n)<.12)[:,None],[1.,.45,.6],[.55,.72,1.]))*np.exp(-r*1.3)[:,None]
im=np.zeros((H,W,3));np.add.at(im,(py[ok],px[ok]),c[ok])
from scipy.ndimage import gaussian_filter
def bl(z,s):return gaussian_filter(z,(s,s,0))
im=bl(im,1)*.12+bl(im,5)*.13+bl(im,28)*.12
s=np.zeros((H,W,3))
for k in range(700):s[rng.integers(0,H),rng.integers(0,W)]+=rng.random()**6*9*np.array([1,.95,.9])
im+=bl(s,.9)*1.8+s*.05
im=1-np.exp(-im*1.35);im=im**.8
Image.fromarray((np.clip(im+np.array([.012,.014,.025]),0,1)*255).astype('uint8')).save('g_galaxy.png')
