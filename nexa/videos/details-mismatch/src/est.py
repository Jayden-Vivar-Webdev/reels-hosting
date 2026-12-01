# estimated timing for a SILENT preview (no VO yet). Replaced by align.py once voiced.
import json
L=json.load(open("script.json")); t=0.3; starts=[]; LW=[]
for l in L:
    starts.append(t); ws=[]
    for w in l["text"].split():
        d=0.15+0.03*len(w.strip(".,?!'")); ws.append({"w":w,"start":round(t,3),"end":round(t+d,3)}); t+=d+(0.12 if w[-1] in ".,?!" else 0.0)
    LW.append(ws); t+=0.3
json.dump({"starts":starts,"total":round(t+0.6,3)},open("starts.json","w")); json.dump(LW,open("line_words.json","w"),indent=1)
print(starts,t)
