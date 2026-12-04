// ep18 GeoCities scenes (light modern look). Everything drawn in code: generic made-up 90s home pages,
// no real logos, screenshots or likenesses.
const BIGBTN=t=>`<div style="border-radius:999px;padding:26px 56px;font-size:52px;font-weight:800;white-space:nowrap;background:#6557E8;color:#fff;box-shadow:0 18px 40px rgba(101,87,232,.45)">${t}</div>`;
const HPC=[['#008080','#FFFF66','#00FFFF'],['#000080','#FF66CC','#FFFF66'],['#3A0050','#66FF66','#FFCC00'],['#800000','#FFFFFF','#FFCC66']];
// generic 90s personal home page. k = colour set, g = greyed out
const HP=(w,t,k=0,o={})=>{const c=HPC[k%4],h=Math.round(w*(o.ratio||.7)),fs=w*.065;const n=String((o.count??417)+Math.floor(t*3)).padStart(6,'0');
 return `<div style="position:relative;width:${w}px;height:${h}px;overflow:hidden;background:${c[0]};background-image:radial-gradient(rgba(255,255,255,.12) 2px,transparent 2px);background-size:${w*.05}px ${w*.05}px;font-family:'Times New Roman',serif;text-align:center;${o.grey?'filter:grayscale(1) brightness(1.15);opacity:.55':''}">
 <div style="white-space:nowrap;font-size:${fs*.55}px;color:${c[2]};padding-top:${w*.03}px;transform:translateX(${(o.still?0:((t*90)%w))-w*.3}px)">★ ★ ★ ${o.marq||'thanks for visiting'} ★ ★ ★</div>
 <div style="font-family:'Comic Sans MS','Comic Neue',Georgia,serif;font-weight:700;font-size:${fs}px;color:${c[1]};margin-top:${w*.03}px;text-shadow:2px 2px 0 #000">${o.title||'Welcome to my Home Page!'}</div>
 <div style="display:inline-block;margin-top:${w*.04}px;background:repeating-linear-gradient(45deg,#FFD400 0 ${w*.02}px,#111 ${w*.02}px ${w*.04}px);padding:${w*.012}px"><div style="background:#FFD400;color:#111;font-family:Arial,sans-serif;font-weight:800;font-size:${fs*.45}px;padding:${w*.01}px ${w*.03}px">🚧 UNDER CONSTRUCTION 🚧</div></div>
 <div style="margin-top:${w*.04}px;font-size:${fs*.5}px;line-height:1.5">${(o.links||['My pets','My favourite links','Sign my guestbook!']).map(s=>`<div style="color:${c[2]};text-decoration:underline">${s}</div>`).join('')}</div>
 <div style="margin-top:${w*.03}px;font-size:${fs*.42}px;color:#fff">Visitors: <span style="font-family:monospace;background:#000;color:#7CFF6B;padding:2px 8px;letter-spacing:3px">${n}</span></div></div>`};
const BR=(url,w,inner)=>`<div class="card" style="width:${w}px;overflow:hidden"><div style="height:70px;display:flex;align-items:center;gap:12px;padding:0 26px;background:#F4F2FA;border-bottom:2px solid #ECE8F6"><s style="width:16px;height:16px;border-radius:50%;background:#FF5F57;display:inline-block"></s><s style="width:16px;height:16px;border-radius:50%;background:#FEBC2E;display:inline-block"></s><s style="width:16px;height:16px;border-radius:50%;background:#28C840;display:inline-block"></s><div style="margin-left:16px;flex:1;height:42px;border-radius:21px;background:#fff;display:flex;align-items:center;padding:0 20px;font-size:26px;color:#6E6790;font-weight:600;white-space:nowrap;overflow:hidden">${url}</div></div>${inner}</div>`;
const SERVER=(w,t)=>`<div style="width:${w}px;border-radius:22px;background:#150C2B;padding:${w*.05}px;box-shadow:0 30px 60px rgba(21,12,43,.3)">${[0,1,2,3].map(k=>`<div style="display:flex;align-items:center;gap:14px;height:${w*.18}px;margin:${k?w*.03:0}px 0 0;border-radius:12px;background:#2A2148;padding:0 ${w*.05}px"><span style="width:16px;height:16px;border-radius:50%;background:${Math.floor(t*4+k*1.7)%3?'#2EE59D':'#2A6B55'}"></span><span style="width:16px;height:16px;border-radius:50%;background:#6557E8"></span><span style="flex:1"></span>${[0,1,2,3,4].map(()=>`<span style="width:${w*.05}px;height:${w*.1}px;border-radius:4px;background:#3B3160"></span>`).join('')}</div>`).join('')}</div>`;
const SIGN=(txt,col,r)=>`<div style="display:flex;flex-direction:column;align-items:center;transform:rotate(${r}deg)"><div style="background:${col};color:#fff;font-weight:800;font-size:46px;padding:18px 34px;border-radius:14px;box-shadow:0 14px 30px rgba(21,12,43,.2);white-space:nowrap">${txt}</div><div style="width:16px;height:150px;background:#8A7A5C"></div></div>`;
const SWITCH=(on,w=260)=>`<div style="width:${w}px;height:${w*.5}px;border-radius:${w*.25}px;background:${on?'#2E9E5B':'#C9C4D9'};position:relative;box-shadow:inset 0 4px 10px rgba(0,0,0,.15)"><div style="position:absolute;top:${w*.04}px;left:${on?w*.54:w*.04}px;width:${w*.42}px;height:${w*.42}px;border-radius:50%;background:#fff;box-shadow:0 6px 14px rgba(0,0,0,.25);transition:none"></div></div>`;
const PAGEIC=(w,k,o=1,x=0)=>`<div style="width:${w}px;height:${w*1.25}px;border-radius:10px;background:${HPC[k%4][0]};opacity:${o};box-shadow:0 8px 18px rgba(21,12,43,.2);padding:${w*.12}px;transform:rotate(${x}deg)"><div style="height:${w*.1}px;background:${HPC[k%4][1]};border-radius:3px"></div><div style="height:${w*.07}px;width:70%;background:#fff6;margin-top:${w*.1}px;border-radius:3px"></div><div style="height:${w*.07}px;width:85%;background:#fff6;margin-top:${w*.07}px;border-radius:3px"></div></div>`;
const SC=[
 // 0 hook: price tag, then DELETED stamp over a home page
 (p,t)=>at(p,0,`<div class="card" style="padding:26px 60px;text-align:center"><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8">SOLD IN 1999 FOR</div><div class="h" style="font-size:150px;color:#150C2B">$3.6B</div></div>`,540,270)
  +at(p,.15,BR('a free home page',780,HP(780,t,0)),540,640,{r:-2})
  +(p>.62?at(p,.62,stampM('DELETED 2009',84),540,920,{r:-10}):''),
 // 1 GeoCities: a wall of first home pages
 (p,t)=>at(p,0,'<div class="h" style="font-size:120px;color:#150C2B;white-space:nowrap"><span class="hl">GeoCities</span></div>',540,280)
  +[0,1,2,3].map(k=>at(p,.15+k*.1,BR('my first page',410,HP(410,t,k,{ratio:.62,title:['Welcome!!','My Cool Page','Kim\'s Corner','Under the Sea'][k],links:['My pets','Guestbook']})),[310,770,310,770][k],[450,470,830,850][k],{r:[-3,2,2,-3][k]})).join('')
  +at(p,.6,'<div class="pill" style="background:#6557E8;color:#fff;font-size:44px">millions of first websites</div>',540,1230,{r:-2}),
 // 2 what hosting is
 (p,t)=>at(p,0,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:42px">🖥️ hosting = the computer that keeps your site online</div>',540,270)
  +at(p,.1,SERVER(520,t),540,400)
  +at(p,.55,`<div class="card" style="padding:22px 40px;font-size:50px;font-weight:800;color:#150C2B">💸 $$$ every month</div>`,740,1080,{r:4}),
 // 3 free space
 (p,t)=>at(p,0,BR('free home page',800,HP(800,t,1,{title:'My Free Home Page!'})),540,280,{r:-2})
  +at(p,.35,`<div class="card" style="padding:20px 44px;text-align:center;box-shadow:0 0 0 6px #2E9E5B,0 30px 70px rgba(21,12,43,.16)"><div style="font-weight:700;font-size:26px;letter-spacing:6px;color:#8A82A8">HOSTING BILL</div><div class="h" style="font-size:120px;color:#2E9E5B">$0</div></div>`,300,960,{r:-4})
  +at(p,.6,'<div class="pill" style="background:#6557E8;color:#fff;font-size:46px">free space ✓</div>',760,1100,{r:3}),
 // 4 neighbourhoods as street signs
 (p,t)=>at(p,0,'<div class="h" style="font-size:100px;color:#150C2B;white-space:nowrap">Themed <span class="hl">neighbourhoods</span></div>',540,280)
  .replace('font-size:100px','font-size:86px')
  +at(p,.15,SIGN('🎬 Hollywood','#E5484D',-4),330,480)
  +at(p,.5,SIGN('💻 SiliconValley','#6557E8',4),720,640)
  +at(p,.8,'<div class="pill" style="font-size:42px">+ dozens more</div>',540,1150,{r:-2}),
 // 5 most visited, then sold
 (p,t)=>{const v=Math.round(1e6*ease(clamp(p/.5)));
  return at(p,0,`<div class="card" style="width:820px;padding:30px 40px;text-align:center"><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8">VISITORS</div><div class="h" style="font-size:130px;color:#150C2B;font-variant-numeric:tabular-nums">${v.toLocaleString('en-AU')}+</div><div style="font-size:36px;font-weight:700;color:#6E6790;margin-top:6px">one of the web's most visited sites</div></div>`,540,280)
  +(p>.55?at(p,.55,`<div class="card" style="padding:30px 50px;text-align:center;box-shadow:0 0 0 6px #6557E8,0 30px 70px rgba(21,12,43,.16)"><div style="font-size:90px">🤝</div><div class="h" style="font-size:72px;color:#150C2B">Sold to Yahoo</div><div style="font-size:36px;font-weight:700;color:#6E6790;margin-top:6px">1999</div></div>`,540,720,{r:-2}):'')},
 // 6 people moved on, pages go quiet
 (p,t)=>at(p,0,BR('my first page',700,HP(700,t,2,{grey:p>.45,still:p>.45,title:'My Cool Page'})),540,280,{r:-2})
  +[['📝','blogs'],['📱','social media']].map(([i,s],k)=>at(p,.2+k*.15,`<div class="card" style="padding:20px 34px;font-size:46px;font-weight:800;color:#150C2B;white-space:nowrap">${i} ${s}</div>`,[300,760][k],[920,1040][k],{r:[-4,4][k]})).join('')
  +(p>.6?at(p,.6,'<div class="pill" style="background:#150C2B;color:#fff;font-size:40px">last updated: years ago</div>',540,1220):''),
 // 7 closing notice + page counter
 (p,t)=>{const n=Math.round(38e6*ease(clamp((p-.4)/.45)));
  return at(p,0,`<div class="card" style="width:860px;padding:34px 40px"><div style="display:flex;gap:24px;align-items:center"><div style="font-size:84px">⚠️</div><div><div style="font-size:46px;font-weight:800;color:#150C2B">This service is closing</div><div style="font-size:34px;font-weight:600;color:#6E6790;margin-top:8px">October 26, 2009</div></div></div></div>`,540,280)
  +at(p,.3,`<div class="card" style="padding:26px 50px;text-align:center"><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8">PAGES SET TO BE DELETED</div><div class="h" style="font-size:120px;color:#E5484D;font-variant-numeric:tabular-nums">${n.toLocaleString('en-AU')}+</div></div>`,540,640)
  +at(p,.15,SWITCH(p<.25,220),540,1010)},
 // 8 Archive Team copying before the deadline
 (p,t)=>{const c=clamp((p-.1)/.85);
  return at(p,0,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:42px">🙋 volunteers: Archive Team</div>',540,270)
  +at(p,.05,`<div class="card" style="width:860px;padding:34px 40px"><div style="display:flex;justify-content:space-between;font-size:40px;font-weight:800;color:#150C2B"><span>Copying pages...</span><span>⏰ deadline</span></div><div style="height:26px;border-radius:13px;background:#ECE8F6;margin-top:22px"><div style="height:100%;width:${c*100}%;border-radius:13px;background:#6557E8"></div></div><div style="display:flex;flex-wrap:wrap;gap:16px;margin-top:30px;justify-content:center">${Array(12).fill(0).map((_,k)=>PAGEIC(100,k,k/12<c?1:.15,(k%3-1)*4)).join('')}</div></div>`,540,380)},
 // 9 saved vs lost
 (p,t)=>at(p,0,`<div class="card" style="width:860px;padding:30px 40px;text-align:center;box-shadow:0 0 0 6px #2E9E5B,0 30px 70px rgba(21,12,43,.16)"><div class="h" style="font-size:72px;color:#2E9E5B">✓ millions saved</div></div>`,540,290)
  +at(p,.4,`<div style="display:flex;gap:26px">${[0,1,2,3,4].map(k=>`<div style="position:relative">${PAGEIC(130,k,.35,(k-2)*5)}<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:110px;font-weight:800;color:#E5484D">✕</div></div>`).join('')}</div>`,540,620)
  +at(p,.6,stampM('LOST FOR GOOD',64),540,1000,{r:-6}),
 // 10 lesson: their platform, their switch
 (p,t)=>at(p,0,'<div class="h" style="font-size:96px;color:#150C2B;white-space:nowrap">The <span class="hl">lesson</span></div>',540,270)
  +at(p,.1,`<div class="card" style="width:860px;padding:34px 44px;text-align:center"><div style="font-size:44px;font-weight:800;color:#150C2B">Your business, on <span style="color:#E5484D">their</span> platform</div><div style="display:flex;justify-content:center;align-items:center;gap:30px;margin-top:34px"><div style="font-size:40px;font-weight:700;color:#6E6790">their switch</div>${SWITCH(p<.6,240)}</div></div>`,540,430)
  +(p>.62?at(p,.62,'<div class="pill" style="background:#E5484D;color:#fff;font-size:44px">they decide when it ends</div>',540,900,{r:-2}):''),
 // 11 own it
 (p,t)=>at(p,0,`<div class="card" style="width:880px;padding:34px 44px">${[['🌐','Your own domain'],['🏠','Your own website']].map(([i,s],k)=>`<div style="display:flex;align-items:center;gap:24px;font-size:50px;font-weight:800;color:#150C2B;padding:22px 0;border-bottom:${k<1?'2px solid #F1EEF9':'none'};opacity:${p>.1+k*.2?1:.15}"><span style="font-size:64px">${i}</span><span style="flex:1">${s}</span><span style="color:#2E9E5B">✓</span></div>`).join('')}</div>`,540,290)
  +at(p,.5,`<div class="card" style="padding:30px 50px;display:flex;align-items:center;gap:30px;box-shadow:0 0 0 6px #6557E8,0 30px 70px rgba(21,12,43,.16)"><div style="font-size:46px;font-weight:800;color:#150C2B">your switch</div>${SWITCH(true,240)}</div>`,540,760),
 // 12 CTA
 (p,t)=>at(p,0,'<div class="h" style="font-size:92px;color:#150C2B;text-align:center;width:980px;line-height:1.05">Had a <span class="hl">GeoCities</span> page?</div>',540,290)
  +at(p,.15,BR('my first page',560,HP(560,t,3,{ratio:.66,title:'Welcome!!',links:['Sign my guestbook!']})),540,520,{r:-3})
  +at(p,.45,BIGBTN('+ Follow @nexaweb_dev'),540,1120),
];
