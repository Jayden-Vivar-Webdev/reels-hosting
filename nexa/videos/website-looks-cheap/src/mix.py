import json, numpy as np, soundfile as sf, subprocess, os
SR=48000
vo,sr=sf.read("vo.wav"); vo=np.interp(np.arange(int(len(vo)*SR/sr))/SR, np.arange(len(vo))/sr, vo)
st=json.load(open("starts.json")); total=st["total"]; S=st["starts"]+[total]
mix=np.zeros((int(total*SR)+SR,2)); mix[:len(vo)]+=np.stack([vo,vo],1)*0.9
def add(name,t,g):
    a,_=sf.read(f"sfx/{name}.wav"); a=a if a.ndim==2 else np.stack([a,a],1); i=int(max(t,0)*SR); n=min(len(a),len(mix)-i); mix[i:i+n]+=a[:n]*g
P=lambda k,p: S[k]+(S[k+1]-S[k])*p-0.05
for k in range(1,10): add("whoosh",S[k]-0.3,0.15)
add("thump",P(0,.45),0.5)
for q in (.1,.2,.3): add("pop",P(1,q),0.22)
for q in (.25,.34,.43,.52,.61): add("pop",P(2,q),0.2)
add("thump",P(2,.7),0.45)
add("swipe",P(3,.22),0.35); add("pop",P(3,.4),0.25)
add("click",P(4,.4),0.3); add("thump",P(4,.55),0.4)
add("riser",P(5,.1),0.2); add("pop",P(5,.6),0.25)
add("click",P(6,.3),0.3); add("thump",P(6,.55),0.4)
add("swipe",P(7,.2),0.35); add("pop",P(7,.4),0.25); add("click",P(7,.76),0.45)
add("pop",P(8,.05),0.2); add("pop",P(8,.23),0.2); add("thump",P(8,.55),0.4)
for q in (.22,.32,.42): add("pop",P(9,q),0.22)
add("ping",P(9,.47),0.3)
mix=mix[:int(total*SR)]; sf.write("mix_raw.wav",mix.astype(np.float32),SR)
subprocess.run(["ffmpeg","-v","error","-y","-i","video.mp4","-i","mix_raw.wav","-af","loudnorm=I=-14:TP=-1.5:LRA=11","-c:v","copy","-c:a","aac","-b:a","192k","-ar","48000","-shortest","-movflags","+faststart","final.part.mp4"],check=True)
os.replace("final.part.mp4","final.mp4"); print("ok")
