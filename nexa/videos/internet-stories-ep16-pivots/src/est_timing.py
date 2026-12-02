# silent-preview only: estimate word times (~2.75 words/s) until the real VO is aligned with align.py
import json
L=json.load(open("script.json")); t=0.25; starts=[]; LW=[]
for ln in L:
    starts.append(round(t,3)); ws=ln["text"].split(); out=[]
    for w in ws:
        d=0.12+0.035*len(w.strip(".,?:!")); out.append({"w":w,"start":round(t,3),"end":round(t+d,3)}); t+=d+0.04
        if w[-1] in ".,?:!": t+=0.16
    LW.append(out); t+=0.3
json.dump({"starts":starts,"total":round(t+0.6,3)},open("starts.json","w")); json.dump(LW,open("line_words.json","w"))
print(len(starts),"lines, total",round(t+0.6,2))
