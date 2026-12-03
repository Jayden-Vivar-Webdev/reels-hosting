// ep17 "the website that refused to die" scenes (light modern look). Everything drawn in code:
// a generic 90s starry page with made-up planets, no film logos, characters or likenesses.
const BIGBTN=t=>`<div style="border-radius:999px;padding:26px 56px;font-size:52px;font-weight:800;white-space:nowrap;background:#6557E8;color:#fff;box-shadow:0 18px 40px rgba(101,87,232,.45)">${t}</div>`;
const mb=(url,w,title,slot)=>mbrowser(url,w,slot).replace('>HotWired<','>'+title+'<');
// seeded star field
const STARS=(w,h,t,n=60)=>{let s='';for(let k=0;k<n;k++){const x=(Math.sin(k*12.9898)*43758.5453%1+1)%1*w,y=(Math.sin(k*78.233)*12543.11%1+1)%1*h,r=1+(k%3),o=.45+.55*Math.abs(Math.sin(t*2+k));s+=`<div style="position:absolute;left:${x}px;top:${y}px;width:${r*2}px;height:${r*2}px;border-radius:50%;background:#fff;opacity:${o}"></div>`}return s};
const PLAN=[['#FF8A5B','Story'],['#FFD166','Games'],['#4CC9F0','Gallery'],['#95D5B2','Shop'],['#B9A6FF','Sound']];
// generic 1996 home page: black starry page with clickable cartoon planets
const OLDPAGE=(w,t,hi=-1,o={})=>{const h=Math.round(w*(o.ratio||.72)),c=[[.18,.3],[.5,.18],[.8,.32],[.3,.72],[.7,.74]];
 return `<div style="position:relative;width:${w}px;height:${h}px;background:#05030F;overflow:hidden;${o.grey?'filter:grayscale(.6)':''}">${STARS(w,h,t)}
 <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(${Math.sin(t)*4}deg);font-family:Georgia,serif;font-weight:700;font-style:italic;font-size:${w*.07}px;color:#FFD166;text-shadow:3px 3px 0 #E5484D;white-space:nowrap">Welcome!</div>
 ${c.map(([x,y],k)=>{const s=w*.15*(k==hi?1.18:1);return `<div style="position:absolute;left:${x*w-s/2}px;top:${y*h-s/2+Math.sin(t*1.6+k)*6}px;width:${s}px;text-align:center"><div style="width:${s}px;height:${s}px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff8,transparent 45%),${PLAN[k][0]};box-shadow:${k==hi?'0 0 0 6px #fff,0 0 40px #fff':'none'}"></div><div style="font-family:'Times New Roman',serif;font-size:${w*.035}px;color:#fff;margin-top:6px;text-decoration:underline">${PLAN[k][1]}</div></div>`}).join('')}</div>`};
const oldB=(url,w,t,hi,o)=>`<div class="card" style="width:${w}px;overflow:hidden"><div style="height:70px;display:flex;align-items:center;gap:12px;padding:0 26px;background:#F4F2FA;border-bottom:2px solid #ECE8F6"><s style="width:16px;height:16px;border-radius:50%;background:#FF5F57;display:inline-block"></s><s style="width:16px;height:16px;border-radius:50%;background:#FEBC2E;display:inline-block"></s><s style="width:16px;height:16px;border-radius:50%;background:#28C840;display:inline-block"></s><div style="margin-left:16px;flex:1;height:42px;border-radius:21px;background:#fff;display:flex;align-items:center;padding:0 20px;font-size:26px;color:#6E6790;font-weight:600">${url}</div></div>${OLDPAGE(w,t,hi,o)}</div>`;
// little generic site card for the "everything else got rebuilt" grid
const MINI=(k,w)=>{const c=[['#E5484D','#FFE8E8'],['#2E9E5B','#E3F6EA'],['#6557E8','#ECE8FF'],['#EF8354','#FFF0E6'],['#457B9D','#E6F0F7'],['#F4A261','#FFF4E6']][k%6];
 return `<div style="width:${w}px;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 12px 30px rgba(21,12,43,.14)"><div style="height:${w*.12}px;background:${c[0]}"></div><div style="padding:${w*.08}px;background:${c[1]}"><div style="height:${w*.07}px;width:70%;background:${c[0]};opacity:.7;border-radius:4px"></div><div style="height:${w*.05}px;width:90%;background:#0001;margin-top:${w*.05}px;border-radius:4px"></div><div style="height:${w*.05}px;width:60%;background:#0001;margin-top:${w*.04}px;border-radius:4px"></div></div></div>`};
const BUB=(txt,me,o=1)=>`<div style="display:flex;justify-content:${me?'flex-end':'flex-start'};margin:14px 0;opacity:${o}"><div style="max-width:78%;padding:18px 26px;border-radius:26px;font-size:44px;font-weight:700;background:${me?'#6557E8':'#F1EEFA'};color:${me?'#fff':'#150C2B'}">${txt}</div></div>`;
const YEAR=(y,fs=190)=>`<div class="h" style="font-size:${fs}px;color:#150C2B;font-variant-numeric:tabular-nums">${y}</div>`;
const SC=[
 // 0 hook: 1996 -> 2021 counter with the same old page underneath
 (p,t)=>{const y=Math.round(1996+25*ease(clamp((p-.45)/.45)));
  return at(p,0,`<div class="card" style="padding:26px 60px;text-align:center"><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8">STILL ONLINE IN</div>${YEAR(y,170)}</div>`,540,270)
  +at(p,.12,oldB('website.com',760,t),540,620,{r:-2})
  +(p>.85?at(p,.85,'<div class="pill" style="background:#6557E8;color:#fff;font-size:46px">25 years 🤯</div>',760,1230,{r:4}):'')},
 // 1 the movie: Space Jam, dead simple
 (p,t)=>at(p,0,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:40px">🎬 1996 movie · 🏀</div>',540,270)
  +at(p,.1,'<div class="h" style="font-size:120px;color:#150C2B;white-space:nowrap">Space <span class="hl">Jam</span></div>',540,380)
  +at(p,.35,oldB('spacejam.com',860,t),540,560)
  +at(p,.7,'<div class="pill" style="font-size:44px">dead simple</div>',760,1170,{r:3}),
 // 2 starry background + click planets
 (p,t)=>{const hi=Math.floor(clamp((p-.35)/.6)*5)%5;
  return at(p,0,oldB('spacejam.com',880,t,p>.35?hi:-1,{ratio:.8}),540,270)
  +(p>.35?MCUR(540-440+[.18,.5,.8,.3,.7][hi]*880+30,270+70+[.3,.18,.32,.72,.74][hi]*704+20):'')
  +at(p,.1,'<div class="pill" style="background:#150C2B;color:#fff;font-size:42px">✨ starry background</div>',330,1120,{r:-3})
  +at(p,.4,'<div class="pill" style="background:#6557E8;color:#fff;font-size:42px">🪐 click a planet</div>',740,1220,{r:3})},
 // 3 dial-up: image loads line by line
 (p,t)=>{const ld=clamp((p-.15)/.75);
  return at(p,0,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:40px">📞 dial-up internet</div>',540,270)
  +at(p,.08,`<div class="card" style="width:820px;padding:30px"><div style="position:relative;height:430px;border-radius:16px;overflow:hidden;background:#E8E5F0"><div style="position:absolute;left:0;right:0;top:0;height:${ld*100}%;overflow:hidden">${OLDPAGE(760,t,-1,{ratio:.566})}</div></div><div style="margin-top:24px;display:flex;justify-content:space-between;font-size:34px;font-weight:800;color:#150C2B"><span>Loading picture...</span><span>${Math.round(ld*100)}%</span></div><div style="height:22px;border-radius:11px;background:#ECE8F6;margin-top:12px"><div style="height:100%;width:${ld*100}%;border-radius:11px;background:#6557E8"></div></div></div>`,540,380)
  +at(p,.6,'<div class="pill" style="font-size:44px">⏳ ages to load</div>',540,1120,{r:-2})},
 // 4 web moves on: grid of sites get stamped
 (p,t)=>{const st=['REBUILT','OFFLINE','REBUILT','OFFLINE','REBUILT','OFFLINE'];
  return at(p,0,'<div class="h" style="font-size:96px;color:#150C2B;white-space:nowrap">The web <span class="hl">moved on</span></div>',540,270)
  +at(p,.08,`<div style="display:grid;grid-template-columns:repeat(3,250px);gap:34px">${[0,1,2,3,4,5].map(k=>{const s=p>.3+k*.08;return `<div style="position:relative;opacity:${s&&st[k]=='OFFLINE'?.35:1}">${MINI(k,250)}${s?`<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-12deg)">${stampM(st[k],30)}</div>`:''}</div>`}).join('')}</div>`,540,450)},
 // 5 spacejam.com stays, years tick
 (p,t)=>{const y=Math.round(2000+20*clamp((p-.25)/.65));
  return at(p,0,oldB('spacejam.com',800,t),540,270)
  +at(p,.2,`<div class="card" style="padding:20px 50px;text-align:center"><div style="font-weight:700;font-size:26px;letter-spacing:6px;color:#8A82A8">YEAR</div>${YEAR(y,130)}</div>`,300,930,{r:-3})
  +at(p,.55,'<div class="pill" style="background:#2E9E5B;color:#fff;font-size:44px">still the same ✓</div>',720,1060,{r:3})},
 // 6 shared like a time capsule
 (p,t)=>at(p,0,`<div class="card" style="width:860px;padding:34px 40px 40px"><div style="font-weight:800;font-size:40px;color:#150C2B;margin-bottom:6px">💬 group chat</div>${BUB('wait, this site still works?? 😂',0,p>.1?1:0)}${BUB('it looks exactly like 1996',1,p>.3?1:0)}${BUB('sending this to everyone',0,p>.5?1:0)}</div>`,540,280)
  +at(p,.65,'<div class="pill" style="background:#6557E8;color:#fff;font-size:48px">📦 a time capsule</div>',540,1130,{r:-2}),
 // 7 not luck
 (p,t)=>at(p,0,'<div class="h" style="font-size:100px;color:#150C2B;text-align:center;width:960px;line-height:1.05">The part most people <span class="hl">missed</span></div>',540,280)
  +at(p,.45,`<div style="position:relative;font-size:300px;line-height:1">🍀${p>.62?'<div style="position:absolute;inset:-20px;display:flex;align-items:center;justify-content:center;font-size:300px;color:#E5484D;font-weight:800">✕</div>':''}</div>`,540,560)
  +at(p,.7,'<div class="pill" style="font-size:46px">not luck</div>',540,1080,{r:2}),
 // 8 someone paid + fixed
 (p,t)=>{const yrs=[2003,2008,2013,2018];
  return at(p,0,`<div class="card" style="width:840px;padding:30px 40px"><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8;margin-bottom:10px">HOSTING BILL</div>${yrs.map((y,k)=>`<div style="display:flex;justify-content:space-between;font-size:50px;font-weight:800;color:#150C2B;padding:20px 0;border-bottom:2px solid #F1EEF9;opacity:${p>.05+k*.07?1:.15}"><span>${y}</span><span style="color:#2E9E5B">paid ✓</span></div>`).join('')}</div>`,540,270)
  +at(p,.5,`<div class="card" style="width:640px;padding:26px 34px;box-shadow:0 0 0 6px #6557E8,0 30px 70px rgba(21,12,43,.16)"><div style="font-size:38px;font-weight:800;color:#150C2B">🔧 Fixed for new browsers</div><div style="font-size:32px;font-weight:600;color:#6E6790;margin-top:8px">quietly, behind the scenes</div></div>`,560,1000,{r:-2})},
 // 9 2021: sequel takes the address, original moves to /1996
 (p,t)=>{const mv=p>.45;
  return at(p,0,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:40px">2021 · the sequel</div>',540,260)
  +at(p,.08,mb('spacejam.com',640,'New movie site',`<div style="height:120px;border-radius:16px;background:linear-gradient(120deg,#6557E8,#B9A6FF)"></div>`),360,350,{r:-3})
  +(mv?at(p,.45,`<div style="position:relative">${oldB('spacejam.com/1996',600,t)}<div style="position:absolute;right:-20px;top:-30px">${'<div class="pill" style="background:#2E9E5B;color:#fff;font-size:38px">still online ✓</div>'}</div></div>`,650,760,{r:3}):'')},
 // 10 lesson checklist
 (p,t)=>at(p,0,'<div class="h" style="font-size:96px;color:#150C2B;white-space:nowrap">The <span class="hl">lesson</span></div>',540,270)
  +at(p,.1,`<div class="card" style="width:880px;padding:34px 44px">${[['⚡','Simple and fast'],['🧰','Someone looking after it'],['📅','Lasts for years']].map(([i,s],k)=>`<div style="display:flex;align-items:center;gap:24px;font-size:44px;font-weight:800;color:#150C2B;padding:22px 0;border-bottom:${k<2?'2px solid #F1EEF9':'none'};opacity:${p>.2+k*.2?1:.15}"><span style="font-size:60px">${i}</span><span style="flex:1">${s}</span><span style="color:#2E9E5B">✓</span></div>`).join('')}</div>`,540,420),
 // 11 CTA
 (p,t)=>at(p,0,'<div class="h" style="font-size:96px;color:#150C2B;text-align:center;width:980px;line-height:1.05">Did you <span class="hl">know?</span></div>',540,300)
  +at(p,.15,oldB('spacejam.com/1996',560,t),540,480,{r:-3})
  +at(p,.45,BIGBTN('+ Follow @nexaweb_dev'),540,1060),
];
