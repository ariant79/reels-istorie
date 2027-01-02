import numpy as np
from scipy.signal import lfilter,butter,sosfilt
from scipy.io import wavfile
R=44100;T=17.;N=int(T*R);L=np.zeros(N+R*4);Rr=np.zeros(N+R*4);rng=np.random.default_rng(3)
def add(x,t,g=1,p=0):
    i=int(t*R)
    if i<0:return
    L[i:i+len(x)]+=x[:len(L)-i]*g*(1-max(0,p));Rr[i:i+len(x)]+=x[:len(L)-i]*g*(1+min(0,p))
def pluck(m,d=1.6,b=.5):
    f=440*2**((m-69)/12);n=R/f-.5;k=int(n);fr=n-k;x=np.zeros(int(d*R));e=rng.uniform(-1,1,k);e=lfilter([b],[1,-(1-b)],e);x[:k]=e-e.mean()
    g=.996;a=np.zeros(k+3);a[0]=1;a[k]-=g*.5*(1-fr);a[k+1]-=g*.5*(1-fr)+g*.5*fr;a[k+2]-=g*.5*fr
    y=lfilter([1],a,x);y*=np.minimum(1,np.linspace(d*12,0,len(y)));return y/max(abs(y).max(),1e-9)
def tone(f,d,dec,h=(1,)):
    t=np.arange(int(d*R))/R;return sum(a*np.sin(2*np.pi*f*(i+1)*t) for i,a in enumerate(h))*np.exp(-t*dec)*np.minimum(1,t*300)
def drum(g=1):
    t=np.arange(int(.35*R))/R;return np.sin(2*np.pi*(62*t+26*(1-np.exp(-t*28))/28*3))*np.exp(-t*11)*g
def whoosh(d):
    n=int(d*R);x=rng.normal(size=n);y=sosfilt(butter(2,[350,2400],'band',fs=R,output='sos'),x);e=np.sin(np.pi*np.linspace(0,1,n))**2.2;return y*e
def tick(hi):
    t=np.arange(int(.09*R))/R;return (np.sin(2*np.pi*(2100 if hi else 1500)*t)+.5*np.sin(2*np.pi*3170*t))*np.exp(-t*70)
B=12.8/24;I=0.;Q=12.8
# mod dorian #4 pe Re: D E F G# A B C ; melodie originala, 24 timpi
mel=[(0,74),(.5,77),(1,76),(1.5,74),(2,80),(3,81),(4,80),(4.5,77),(5,76),(5.5,77),(6,74),(7,69)]
rev=[(18,81),(18.5,80),(19,77),(19.5,76),(20,77),(20.5,76),(21,74),(22,69),(22.5,72),(23,71),(23.5,72)]
arp=[50,57,62,65,57,62,65,62];arp2=[48,55,60,64,55,60,64,60];arp3=[45,52,57,61,52,57,61,57]
def seg(t0,beats,ch,g):
    for k in range(int(beats*2)):add(pluck(ch[k%8],1.3,.45),t0+k*B/2,g*(1.25 if k%4==0 else .8),.25*(-1)**k)
CUT=[2.8,5.9,9.4,12.6]
# ticăit cât se dau anii înapoi, apoi nouă monede
for k in range(13):add(tick(k%2),.2+k*.15,.16)
for k in range(9):add(tone(1568 if k%2 else 1760,.3,14,(1,.4)),5.9+.93+k*.16,.07)
add(drum(),0,.7);add(pluck(50,2.5,.6),0,.45)
seg(0,30,arp,.14)
for s0 in(0,8.53):
    for b,m in mel+[(b-10,m) for b,m in []]:add(pluck(m,1.6,.75),s0+b*B,.24,.1)
    for b,m in[(8.5,69),(9,72),(10,74),(11,77),(12,76),(13,74),(14,69)]:add(pluck(m,1.6,.75),s0+b*B,.2,-.1)
for c in CUT:add(whoosh(.7),c-.3,.12,.2);add(drum(),c+.05,.5)
for j,m in enumerate([50,57,62,66,69,74]):add(pluck(m,2.8,.7),12.65+j*.022,.24,(j-3)*.1)
X=np.stack([L,Rr],1)
# reverb scurt
ir=rng.normal(size=(int(.9*R),2))*np.exp(-np.arange(int(.9*R))/R*6)[:,None]
from scipy.signal import fftconvolve
w=np.stack([fftconvolve(X[:,c],ir[:,c])[:len(X)] for c in(0,1)],1);X=X+w*.012
X=X[:N];X[-int(.35*R):]*=np.linspace(1,0,int(.35*R))[:,None]
X=np.tanh(X/np.percentile(abs(X),99.7)*.8)*.85
wavfile.write('muzica_17s.wav',R,(X*32767).astype(np.int16))
