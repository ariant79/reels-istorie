import numpy as np
from scipy.signal import lfilter,butter,sosfilt
from scipy.io import wavfile
R=44100;T=70.8;N=int(T*R);L=np.zeros(N+R*4);Rr=np.zeros(N+R*4);rng=np.random.default_rng(3)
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
B=12.8/24;I=3.;Q=12.8
# mod dorian #4 pe Re: D E F G# A B C ; melodie originala, 24 timpi
mel=[(0,74),(.5,77),(1,76),(1.5,74),(2,80),(3,81),(4,80),(4.5,77),(5,76),(5.5,77),(6,74),(7,69)]
rev=[(18,81),(18.5,80),(19,77),(19.5,76),(20,77),(20.5,76),(21,74),(22,69),(22.5,72),(23,71),(23.5,72)]
arp=[50,57,62,65,57,62,65,62];arp2=[48,55,60,64,55,60,64,60];arp3=[45,52,57,61,52,57,61,57]
def seg(t0,beats,ch,g):
    for k in range(int(beats*2)):add(pluck(ch[k%8],1.3,.45),t0+k*B/2,g*(1.25 if k%4==0 else .8),.25*(-1)**k)
for k,(b,m) in enumerate([(0,62),(1,69),(2,74),(3,80),(4,81)]):add(pluck(m,2,.6),1/3+b*B,.3)
for b in(0,2,4):add(drum(),1/3+b*B,.5)
add(drum(),0,.7);add(pluck(50,2.5,.6),0,.45);add(pluck(57,2.5,.6),.02,.35)
for i in range(5):
    s=I+i*Q
    seg(s,4,arp,.17);seg(s+4*B,4,arp2 if i%2 else arp,.17)
    for b,m in mel:add(pluck(m+(12 if 0 else 0),1.5,.75),s+b*B,.26,.1)
    for b in(0,2,4,6):add(drum(),s+b*B,.42)
    add(whoosh(1.2),s,.10,-.3);add(whoosh(1.2),s+1.9,.10,.3);add(whoosh(.9),s+3.8,.08)
    for p in(1.1,3.05):add(tone(180,.25,22,(1,.4)),s+p,.35)
    c=s+4.6;seg(c,9,[50,50,57,50,50,50,57,50],.13)
    for k in range(5):
        add(tick(k>=3),c+k,.30)
        add(drum(),c+k,.2+.07*k)
        if k>=2:add(tick(0),c+k+.5,.16)
    add(tone(1174,.7,7,(1,.3)),c+2.55,.07)
    a=s+9.6
    add(drum(1),a,.7)
    for j,m in enumerate([50,57,62,66,69,74,78]):add(pluck(m,2.6,.7),a+j*.022,.27,(j-3)*.1)
    for j,f in enumerate([1174.7,1480,1760]):add(tone(f,1.6,3.5,(1,.25)),a+.08*j,.06)
    for b,m in rev[2:]:
        if s+b*B>a+.4:add(pluck(m,1.4,.75),s+b*B,.2)
    for b in(20,22):add(drum(),s+b*B,.35)
o=I+5*Q;add(whoosh(1),o,.1);add(drum(),o+.45,.6)
for j,m in enumerate([50,57,62,66,69,74]):add(pluck(m,3.2,.7),o+.45+j*.03,.27)
for b,m in[(2,81),(2.5,80),(3,78),(3.5,81),(4,86)]:add(pluck(m,2,.75),o+b*B,.24)
X=np.stack([L,Rr],1)
# reverb scurt
ir=rng.normal(size=(int(.9*R),2))*np.exp(-np.arange(int(.9*R))/R*6)[:,None]
from scipy.signal import fftconvolve
w=np.stack([fftconvolve(X[:,c],ir[:,c])[:len(X)] for c in(0,1)],1);X=X+w*.012
X=X[:N];X[-int(.35*R):]*=np.linspace(1,0,int(.35*R))[:,None]
X=np.tanh(X/np.percentile(abs(X),99.7)*.8)*.85
wavfile.write('snd.wav',R,(X*32767).astype(np.int16))
