// ep16 "two failed games" scenes (light modern look). Everything drawn in code, no real logos or likenesses.
const BIGBTN=t=>`<div style="border-radius:999px;padding:26px 56px;font-size:52px;font-weight:800;white-space:nowrap;background:#6557E8;color:#fff;box-shadow:0 18px 40px rgba(101,87,232,.45)">${t}</div>`;
const mb=(url,w,title,slot)=>mbrowser(url,w,slot).replace('>HotWired<','>'+title+'<');
// little game world: hills, sun, a player square that bobs
const WORLD=(w,t,dim=0,hue='#B9A6FF')=>`<div style="position:relative;width:${w}px;height:${Math.round(w*.56)}px;overflow:hidden;background:linear-gradient(#DCD6FF,#F6F3FF);filter:grayscale(${dim}) opacity(${1-dim*.5})">
 <div style="position:absolute;right:${w*.12}px;top:${w*.07}px;width:${w*.12}px;height:${w*.12}px;border-radius:50%;background:#FFD166"></div>
 <div style="position:absolute;left:-10%;bottom:-${w*.18}px;width:70%;height:${w*.42}px;border-radius:50%;background:${hue}"></div>
 <div style="position:absolute;right:-15%;bottom:-${w*.22}px;width:80%;height:${w*.44}px;border-radius:50%;background:#6557E8"></div>
 <div style="position:absolute;left:${w*.38+Math.sin(t*2)*w*.06}px;bottom:${w*.17+Math.abs(Math.sin(t*4))*w*.04}px;width:${w*.09}px;height:${w*.09}px;border-radius:14px;background:#150C2B"><div style="position:absolute;left:22%;top:28%;width:18%;height:18%;background:#fff;border-radius:50%"></div><div style="position:absolute;right:22%;top:28%;width:18%;height:18%;background:#fff;border-radius:50%"></div></div></div>`;
const PAD=(w,r=0)=>`<svg width="${w}" height="${w*.62}" viewBox="0 0 100 62" style="transform:rotate(${r}deg)"><rect x="4" y="8" width="92" height="46" rx="23" fill="#150C2B"/><rect x="20" y="27" width="18" height="6" rx="2" fill="#B9A6FF"/><rect x="26" y="21" width="6" height="18" rx="2" fill="#B9A6FF"/><circle cx="68" cy="26" r="5" fill="#6557E8"/><circle cx="78" cy="35" r="5" fill="#B9A6FF"/></svg>`;
const PHOTO=(k,s)=>{const g=[['#FFB4A2','#E5989B'],['#A8DADC','#457B9D'],['#FFD166','#EF8354'],['#B9A6FF','#6557E8'],['#95D5B2','#2D6A4F'],['#F4A261','#264653']][k%6];
 return `<div style="width:${s}px;height:${s}px;border-radius:16px;background:linear-gradient(135deg,${g[0]},${g[1]});position:relative;overflow:hidden"><div style="position:absolute;left:12%;bottom:-18%;width:76%;height:55%;border-radius:50%;background:rgba(255,255,255,.35)"></div><div style="position:absolute;right:16%;top:16%;width:18%;height:18%;border-radius:50%;background:rgba(255,255,255,.7)"></div></div>`};
const BUB=(txt,me,o=1)=>`<div style="display:flex;justify-content:${me?'flex-end':'flex-start'};margin:14px 0;opacity:${o}"><div style="max-width:74%;padding:18px 26px;border-radius:26px;font-size:36px;font-weight:700;background:${me?'#6557E8':'#F1EEFA'};color:${me?'#fff':'#150C2B'}">${txt}</div></div>`;
const CHAT=(w,p,title='#team')=>winM(title,w,`<div style="padding:16px 30px 24px">${[['Build is up 🚀',0],['On it',1],['Bug in level 3?',0],['Fixed ✓',1]].map(([m,me],k)=>BUB(m,me,p>.1+k*.15?1:0)).join('')}</div>`);
const CNT=(v)=>v.toFixed(1);
const SC=[
 // 0 hook: two games, both crossed out, two arrows to "famous companies"
 (p,t)=>{const x=p>.3;
  return at(p,0,`<div style="display:flex;gap:70px">${[1,2].map(k=>`<div class="card" style="width:380px;padding:30px;text-align:center"><div style="font-weight:700;font-size:28px;letter-spacing:5px;color:#8A82A8">GAME #${k}</div><div style="margin-top:10px">${PAD(250,k==1?-6:6)}</div>${p>.15+k*.12?`<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:220px;color:#E5484D;font-weight:800">✕</div>`:''}</div>`).join('')}</div>`,540,300)
  +(p>.55?at(p,.55,'<div style="font-size:110px;color:#6557E8">↓&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;↓</div>',540,720):'')
  +at(p,.65,'<div class="pill" style="background:#6557E8;color:#fff;font-size:52px">2 famous companies</div>',540,900,{r:-2})},
 // 1 2002 Vancouver, building a game
 (p,t)=>at(p,0,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:40px">2002 · Vancouver, Canada</div>',540,280)
  +at(p,.12,winM('Game Neverending (in development)',840,WORLD(840,t)),540,400)
  +at(p,.55,'<div class="pill" style="font-size:44px">🛠️ an online game</div>',540,1000,{r:2}),
 // 2 the side tool: photo sharing panel pops out of the game
 (p,t)=>{const s=p>.5;
  return at(p,0,`<div style="transform:scale(${s?.82:1});transform-origin:50% 0">${winM('Game Neverending',840,WORLD(840,t,s?.8:0))}</div>`,540,280)
  +at(p,.22,`<div class="card" style="width:520px;padding:26px 28px;box-shadow:0 0 0 6px #6557E8,0 30px 70px rgba(21,12,43,.2)"><div style="font-weight:800;font-size:34px;color:#150C2B;margin-bottom:16px">📷 Share a photo</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">${[0,1,2,3,4,5].map(k=>`<div style="opacity:${p>.28+k*.05?1:0}">${PHOTO(k,145)}</div>`).join('')}</div></div>`,620,560,{r:3})
  +at(p,.68,'<div class="pill" style="background:#2E9E5B;color:#fff;font-size:44px">the better business?</div>',400,1110,{r:-3})},
 // 3 Flickr launched 2004
 (p,t)=>at(p,0,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:40px">2004 · game shelved</div>',540,280)
  +at(p,.1,mb('flickr.com',800,'Flickr',`<div style="font-size:34px;font-weight:700;color:#6E6790;margin-bottom:20px">a photo sharing website</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">${[3,0,4,1,5,2].map((c,k)=>`<div style="opacity:${p>.2+k*.07?1:0}">${PHOTO(c,220)}</div>`).join('')}</div>`),540,380),
 // 4 Yahoo buys it
 (p,t)=>at(p,0,'<div class="h" style="font-size:110px;color:#150C2B;white-space:nowrap">~1 year later</div>',540,320)
  +at(p,.25,`<div class="card" style="width:820px;padding:40px 50px;text-align:center"><div style="font-weight:700;font-size:30px;letter-spacing:6px;color:#8A82A8">MARCH 2005</div><div class="h" style="font-size:96px;color:#150C2B;margin-top:14px;white-space:nowrap">Yahoo <span class="hl">bought it</span></div></div>`,540,520)
  +at(p,.6,'<div style="font-size:130px">🤝</div>',540,860),
 // 5 try again: Glitch 2011
 (p,t)=>at(p,0,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:40px">Try #2 · 2011</div>',540,280)
  +at(p,.15,winM('Glitch',840,WORLD(840,t*1.4,0,'#95D5B2')),540,400)
  +at(p,.6,'<div class="pill" style="font-size:44px">🎮 another online game</div>',540,1000,{r:-2}),
 // 6 team in different cities, own chat tool
 (p,t)=>{const pts=[[110,150],[380,80],[760,130],[560,240]];
  return at(p,0,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:40px">team in different cities</div>',540,260)
  +at(p,.05,`<div class="card" style="width:880px;height:320px;overflow:hidden;background:#F4F2FA"><svg width="880" height="320" style="position:absolute;left:0;top:0">${pts.slice(1).map(([x,y])=>`<line x1="${pts[0][0]}" y1="${pts[0][1]}" x2="${x}" y2="${y}" stroke="#6557E8" stroke-width="5" stroke-dasharray="12 10" stroke-dashoffset="${-t*40}" opacity="${p>.2?1:0}"/>`).join('')}</svg>${pts.map(([x,y],k)=>`<div style="position:absolute;left:${x-34}px;top:${y-34}px;width:68px;height:68px;border-radius:50%;background:#6557E8;border:6px solid #fff;box-shadow:0 8px 20px rgba(21,12,43,.2);opacity:${p>.05+k*.05?1:0}"></div>`).join('')}</div>`,100,350,{c:false})
  +at(p,.4,CHAT(760,(p-.4)/.6,'our own chat tool'),540,710)},
 // 7 Glitch closed, chat tool too useful
 (p,t)=>{const g=p>.45;
  return at(p,0,stampM('LATE 2012: GLITCH CLOSED',56),540,290,{r:-3})
  +at(p,.15,`<div style="opacity:${g?.3:1};filter:grayscale(${g?1:0})">${winM('Glitch',560,WORLD(560,t,1))}</div>`,330,430,{r:-4})
  +at(p,.45,`<div style="box-shadow:0 0 0 8px #B9A6FF;border-radius:34px">${CHAT(560,1,'chat tool')}</div>`,690,560,{r:3})
  +at(p,.72,'<div class="pill" style="background:#2E9E5B;color:#fff;font-size:44px">too useful to bin</div>',540,1150,{r:-2})},
 // 8 became Slack, chat app for workplaces
 (p,t)=>at(p,0,'<div class="h" style="font-size:120px;color:#150C2B;white-space:nowrap">It became <span class="hl">Slack</span></div>',540,300)
  +at(p,.2,winM('Slack · #general',820,`<div style="padding:16px 30px 24px">${BUB('Meeting moved to 2pm',0,p>.3?1:0)}${BUB('Thanks!',1,p>.45?1:0)}${BUB('Invoice sent ✓',0,p>.6?1:0)}</div>`),540,480)
  +at(p,.7,'<div class="pill" style="font-size:44px">💼 chat for workplaces</div>',540,1060,{r:2}),
 // 9 Salesforce $27.7B
 (p,t)=>{const v=27.7*ease(clamp((p-.25)/.45));
  return at(p,0,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:40px">2021 · Salesforce buys Slack</div>',540,300)
  +at(p,.12,`<div class="card" style="width:860px;padding:44px 40px;text-align:center"><div style="font-weight:700;font-size:30px;letter-spacing:6px;color:#8A82A8">PRICE</div><div class="h" style="font-size:190px;color:#150C2B;margin-top:10px">$${CNT(v)}B</div></div>`,540,420)
  +at(p,.7,'<div class="pill" style="background:#6557E8;color:#fff;font-size:46px">from a side project</div>',540,860,{r:-2})},
 // 10 lesson
 (p,t)=>{const x=p>.4;
  return at(p,0,'<div class="h" style="font-size:96px;color:#150C2B;white-space:nowrap">The <span class="hl">lesson</span></div>',540,290)
  +at(p,.12,`<div style="display:flex;gap:30px"><div class="card" style="width:400px;padding:30px;text-align:center;position:relative;opacity:${x?.45:1}"><div style="font-weight:700;font-size:28px;letter-spacing:4px;color:#8A82A8">THE PLAN</div><div style="margin-top:10px">${PAD(220)}</div></div><div class="card" style="width:400px;padding:30px;text-align:center;box-shadow:0 0 0 6px #6557E8,0 30px 70px rgba(21,12,43,.16);opacity:${x?1:.35}"><div style="font-weight:700;font-size:28px;letter-spacing:4px;color:#6557E8">THE SIDE THING</div><div style="font-size:110px;margin-top:16px">💡</div></div></div>`,540,470)
  +at(p,.65,'<div class="pill" style="background:#6557E8;color:#fff;font-size:44px">your best product?</div>',540,860,{r:2})},
 // 11 check what customers use
 (p,t)=>{const rows=[['/services/bathrooms',92],['/services/kitchens',61],['/contact',44],['/about',12]];
  return at(p,0,`<div class="card" style="width:860px;padding:34px 44px"><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8;margin-bottom:18px">MOST VISITED PAGES</div>${rows.map(([n,v],k)=>`<div style="margin:22px 0;opacity:${p>.08+k*.12?1:.15}"><div style="display:flex;justify-content:space-between;font-size:38px;font-weight:800;color:#150C2B"><span>${n}</span>${k==0&&p>.6?'<span style="color:#2E9E5B">do more ✓</span>':''}</div><div style="height:22px;border-radius:11px;background:#ECE8F6;margin-top:10px"><div style="height:100%;width:${v*ease(clamp((p-.1-k*.1)/.3))}%;border-radius:11px;background:${k==0?'#6557E8':'#B9A6FF'}"></div></div></div>`).join('')}<div style="font-size:24px;color:#8A82A8;font-weight:600">example data, made-up business</div></div>`,540,330)},
 // 12 CTA
 (p,t)=>at(p,0,'<div class="h" style="font-size:96px;color:#150C2B;text-align:center;width:980px;line-height:1.05">Did you <span class="hl">know?</span></div>',540,330)
  +at(p,.15,`<div style="display:flex;gap:40px;align-items:center;transform:rotate(${Math.sin(t*1.5)*3}deg)">${PAD(300,-8)}<div style="font-size:90px;color:#6557E8">→</div><div style="font-size:150px">💡</div></div>`,540,540)
  +at(p,.45,BIGBTN('+ Follow @nexaweb_dev'),540,1000),
];
