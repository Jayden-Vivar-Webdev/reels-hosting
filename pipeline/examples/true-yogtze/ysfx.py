import numpy as np, soundfile as sf
SR=48000; r=np.random.default_rng(4)
def t(d): return np.arange(int(SR*d))/SR
def w(n,x): sf.write(f"sfx/{n}.wav",(x/np.abs(x).max()*.9).astype(np.float32),SR)
def tone(f,d,dec): tt=t(d); return (np.sin(2*np.pi*f*tt)+.4*np.sin(2*np.pi*2*f*tt)+.15*np.sin(2*np.pi*3.01*f*tt))*np.exp(-tt/dec)
w("doorbell", np.concatenate([tone(659,0.7,0.35), tone(523,1.4,0.6)]))
# pen scratch: band-limited noise bursts
L=int(SR*1.6); x=r.standard_normal(L); x=np.diff(x,prepend=0); env=np.zeros(L)
pos=0
while pos<L-4000:
  n=int(SR*r.uniform(.08,.22)); env[pos:pos+n]=np.sin(np.linspace(0,np.pi,n))*r.uniform(.5,1); pos+=n+int(SR*r.uniform(.02,.08))
w("scratch", x*env)
# distant passing car: filtered noise swell with doppler-ish tone
tt=t(4); n=r.standard_normal(len(tt)); k=np.exp(-np.arange(400)/80); lpn=np.convolve(n,k/k.sum(),'same')
e=np.exp(-((tt-2)/0.9)**2); f=90*(1+0.08*np.tanh((2-tt)*2)); tn=np.sin(2*np.pi*np.cumsum(f)/SR)
w("engine", (lpn*3+0.3*tn)*e+0.0)
