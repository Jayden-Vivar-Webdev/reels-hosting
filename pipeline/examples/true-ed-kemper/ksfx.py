import numpy as np, soundfile as sf
SR=48000; rng=np.random.default_rng(3)
def t(d): return np.arange(int(SR*d))/SR
def norm(x,p=.9): return x/(np.abs(x).max()+1e-9)*p
# old desk-phone bell ring: two 0.9 s bursts of a 20 Hz-tremolo bell
tt=t(2.6); bell=(np.sin(2*np.pi*1180*tt)+.6*np.sin(2*np.pi*1420*tt)+.3*np.sin(2*np.pi*2360*tt))*(0.5+0.5*np.sign(np.sin(2*np.pi*20*tt)))
gate=((tt<0.9)|((tt>1.3)&(tt<2.2))).astype(float); sf.write("sfx/ring.wav",norm(bell*gate*np.exp(-0*tt)).astype(np.float32),SR)
# distant siren
tt=t(3.0); f=700+250*np.sin(2*np.pi*0.7*tt); s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.minimum(1,tt/0.8)*np.minimum(1,(3-tt)/0.5)
sf.write("sfx/siren.wav",norm(s,.6).astype(np.float32),SR)
# bar room hum
tt=t(6); h=np.sin(2*np.pi*60*tt)*.3+np.sin(2*np.pi*120*tt)*.15+np.convolve(rng.standard_normal(len(tt)),np.ones(60)/60,"same")*.6
sf.write("sfx/hum.wav",norm(h,.5).astype(np.float32),SR)
