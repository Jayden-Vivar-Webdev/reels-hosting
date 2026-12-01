// ep15 Pets.com scenes (light modern look). Everything drawn in code, no logos or mascots.
const TV=(w,inner)=>`<div style="width:${w}px;background:#150C2B;border-radius:34px;padding:22px;box-shadow:0 30px 70px rgba(21,12,43,.25)"><div style="border-radius:20px;overflow:hidden;background:linear-gradient(#2B8A4B,#1F6E3A);height:${Math.round(w*.52)}px;position:relative;display:flex;align-items:center;justify-content:center">${inner}</div></div>`;
const FIELD=`<div style="position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 88px,rgba(255,255,255,.35) 88px 94px)"></div>`;
const BOX=(w,lbl,r=0)=>`<div style="width:${w}px;height:${w*.78}px;background:#D9B27C;border-radius:14px;position:relative;transform:rotate(${r}deg);box-shadow:0 20px 40px rgba(21,12,43,.2);display:flex;align-items:center;justify-content:center"><div style="position:absolute;left:44%;width:12%;top:0;bottom:0;background:#C49A62"></div><div class="h" style="position:relative;font-size:${w*.13}px;color:#5A3D1A;background:#F3E3C8;padding:8px 16px;border-radius:10px;white-space:nowrap">${lbl}</div></div>`;
const TAG=(lbl,val,col)=>`<div class="card" style="width:400px;padding:30px 34px;text-align:center"><div style="font-weight:700;font-size:28px;letter-spacing:5px;color:#8A82A8">${lbl}</div><div class="h" style="font-size:96px;color:${col};margin-top:10px">${val}</div></div>`;
const BIGBTN=t=>`<div style="border-radius:999px;padding:26px 56px;font-size:52px;font-weight:800;white-space:nowrap;background:#6557E8;color:#fff;box-shadow:0 18px 40px rgba(101,87,232,.45)">${t}</div>`;
const mb=(url,w,title,slot)=>mbrowser(url,w,slot).replace('>HotWired<','>'+title+'<');
const SC=[
 // 0 Super Bowl ad, then gone
 (p,t)=>{const gone=p>.62;
  return at(p,0,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:40px">January 2000 · Super Bowl</div>',540,290)
  +at(p,.08,`<div style="opacity:${gone?.35:1};filter:${gone?'grayscale(1)':'none'}">${TV(820,FIELD+`<div class="h" style="position:relative;font-size:96px;color:#fff;text-shadow:0 6px 0 rgba(0,0,0,.25)">YOUR AD HERE</div>`)}</div>`,540,400)
  +at(p,.3,'<div class="pill" style="background:#6557E8;color:#fff;font-size:56px">$1.2 million</div>',540,900,{r:-3})
  +(gone?at(p,.62,stampM('10 MONTHS LATER: GONE',48),540,1080,{r:-4}):'')},
 // 1 Pets.com shop
 (p,t)=>at(p,0,mb('pets.com',760,'Pets.com',`<div class="h" style="font-size:66px;color:#150C2B;line-height:1.05">Pet supplies,<br><span class="hl">delivered</span>.</div><div style="display:flex;gap:18px;margin-top:30px">${['🦴','🐟','🧶'].map((e,k)=>`<div style="flex:1;height:170px;border-radius:20px;background:#F4F2FA;display:flex;align-items:center;justify-content:center;font-size:86px;opacity:${p>.25+k*.1?1:0}">${e}</div>`).join('')}</div><div style="margin-top:26px;display:inline-block;border-radius:999px;padding:16px 36px;background:#6557E8;color:#fff;font-weight:800;font-size:36px">Add to cart</div>`),540,300)
  +(p>.55?MCUR(560+ (1-ease((p-.55)*5))*200,1000):'')
  +at(p,.6,'<div class="pill" style="font-size:44px">🚚 to your door</div>',540,1150,{r:3}),
 // 2 .com money
 (p,t)=>{const n=Math.floor(clamp((p-.2)/.6)*8);
  return at(p,0,'<div class="h" style="font-size:120px;color:#150C2B;white-space:nowrap">anything<span class="hl">.com</span></div>',540,320)
  +[...Array(n)].map((_,k)=>at(p,.2+k*.075,`<div style="font-size:${90+(k%3)*20}px">💸</div>`,180+(k*137)%720,520+((k*211)%420),{r:(k%2?12:-10)})).join('')
  +at(p,.55,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:44px">investors: "take my money"</div>',540,1060,{r:-2})},
 // 3 heavy boxes
 (p,t)=>{const tilt=Math.sin(t*3)*1.5;
  return at(p,0,`<div style="display:flex;gap:40px;align-items:flex-end">${BOX(380,'CAT LITTER',-3+tilt)}${BOX(320,'CANS',4-tilt)}</div>`,540,330)
  +at(p,.35,'<div class="pill" style="font-size:48px">🏋️ heavy</div>',300,760,{r:-4})
  +at(p,.6,'<div class="pill" style="background:#E5484D;color:#fff;font-size:48px">🚚 shipping: $$$</div>',620,880,{r:3})},
 // 4 below cost, loss every sale
 (p,t)=>{const k=Math.floor(clamp((p-.5)/.45)*4);
  return at(p,0,`<div style="display:flex;gap:30px">${TAG('IT PAID','more','#150C2B')}${TAG('IT CHARGED','less','#E5484D')}</div>`,540,300)
  +at(p,.3,'<div class="pill" style="font-size:40px">+ free shipping on top</div>',540,610,{r:-2})
  +at(p,.45,`<div class="card" style="width:740px;padding:26px 36px">${['Order','Order','Order','Order'].slice(0,k+1).map((o,j)=>`<div style="display:flex;justify-content:space-between;font-size:46px;font-weight:800;color:#150C2B;margin:10px 0"><span>📦 ${o} #${101+j}</span><span style="color:#E5484D">− loss</span></div>`).join('')}</div>`,540,760)},
 // 5 first year sales vs ads
 (p,t)=>{const g=ease(clamp((p-.25)/.45));const H=640;
  const bar=(lbl,val,h,col)=>`<div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end;width:300px;height:${H+180}px"><div class="h" style="font-size:64px;color:${col};margin-bottom:16px">${val}</div><div style="width:220px;height:${Math.max(8,h*g)}px;background:${col};border-radius:18px 18px 6px 6px"></div><div style="font-weight:800;font-size:40px;color:#150C2B;margin-top:18px">${lbl}</div></div>`;
  return at(p,0,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:40px">First year (1999)</div>',540,280)
  +at(p,.08,`<div class="card" style="padding:30px 40px;display:flex;gap:60px;align-items:flex-end">${bar('Sales','$619K',H*.0525,'#2E9E5B')}${bar('Ads','$11.8M',H,'#E5484D')}</div>`,540,390)},
 // 6 IPO
 (p,t)=>{const v=(82.5*ease(clamp((p-.25)/.4))).toFixed(1);
  return at(p,0,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:40px">February 2000 · on the stock market</div>',540,300)
  +at(p,.12,`<div class="card" style="width:820px;padding:40px 50px;text-align:center"><div style="font-weight:700;font-size:30px;letter-spacing:6px;color:#8A82A8">RAISED</div><div class="h" style="font-size:170px;color:#150C2B;margin-top:10px">$${v}M</div><svg width="700" height="170" viewBox="0 0 700 170"><polyline fill="none" stroke="#2E9E5B" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" points="${[0,30,20,60,45,90,80,120,110,150].map((y,k)=>`${k*77},${160-y}`).slice(0,1+Math.floor(clamp((p-.2)/.5)*9)).join(' ')}"/></svg></div>`,540,420)},
 // 7 shutting down, domain to PetSmart
 (p,t)=>{const r=p>.4;
  return at(p,0,stampM('NOVEMBER 2000: CLOSED',62),540,300,{r:-3})
  +at(p,.35,mb(r?'petsmart.com':'pets.com',760,r?'PetSmart':'Pets.com',`<div style="display:flex;align-items:center;gap:20px"><div style="font-size:70px">↪️</div><div class="h" style="font-size:54px;color:#150C2B;line-height:1.1">pets.com now<br>points to <span class="hl">PetSmart</span></div></div>${mbar(90)}${mbar(70)}`),540,520)
  +at(p,.7,'<div class="pill" style="font-size:42px">still today</div>',540,1060,{r:3})},
 // 8 famous name, no profit
 (p,t)=>at(p,0,`<div class="card" style="width:820px;padding:36px 46px"><div style="display:flex;justify-content:space-between;align-items:center;font-size:56px;font-weight:800;color:#150C2B"><span>Famous name</span><span style="color:#2E9E5B">✓</span></div><div style="height:2px;background:#ECE8F6;margin:26px 0"></div><div style="display:flex;justify-content:space-between;align-items:center;font-size:56px;font-weight:800;color:#150C2B;opacity:${p>.45?1:0}"><span>Orders that make money</span><span style="color:#E5484D">✕</span></div></div>`,540,380)
  +at(p,.6,'<div class="pill" style="background:#E5484D;color:#fff;font-size:46px">attention ≠ profit</div>',540,820,{r:-2}),
 // 9 lesson: visits vs enquiries
 (p,t)=>{const x=p>.35;
  return at(p,0,'<div class="h" style="font-size:96px;color:#150C2B;white-space:nowrap">The <span class="hl">lesson</span></div>',540,290)
  +at(p,.12,`<div style="display:flex;gap:30px"><div class="card" style="width:400px;padding:30px;text-align:center;position:relative"><div style="font-weight:700;font-size:28px;letter-spacing:5px;color:#8A82A8">VISITS</div><div style="font-size:100px;margin-top:10px">👀</div>${x?'<div style="position:absolute;left:20px;right:20px;top:50%;height:14px;background:#E5484D;border-radius:8px;transform:rotate(-12deg)"></div>':''}</div><div class="card" style="width:400px;padding:30px;text-align:center;box-shadow:0 0 0 6px #6557E8,0 30px 70px rgba(21,12,43,.16);opacity:${p>.5?1:.35}"><div style="font-weight:700;font-size:28px;letter-spacing:5px;color:#6557E8">ENQUIRIES + SALES</div><div style="font-size:100px;margin-top:10px">💬💰</div></div></div>`,540,470)
  +at(p,.7,'<div class="pill" style="background:#6557E8;color:#fff;font-size:44px">that make you money</div>',540,860,{r:2})},
 // 10 track checklist
 (p,t)=>{const it=[['📞','Calls'],['📝','Form enquiries'],['📅','Bookings'],['💲','Cost to win each customer']];
  return at(p,0,`<div class="card" style="width:840px;padding:34px 44px"><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8;margin-bottom:12px">TRACK THESE</div>${it.map(([e,s],k)=>`<div style="display:flex;align-items:center;gap:24px;font-size:52px;font-weight:800;color:#150C2B;margin:22px 0;opacity:${p>.08+k*.2?1:.15}"><div style="width:70px;height:70px;border-radius:16px;background:${p>.15+k*.2?'#2E9E5B':'#ECE8F6'};color:#fff;display:flex;align-items:center;justify-content:center;font-size:44px">${p>.15+k*.2?'✓':''}</div>${e} ${s}</div>`).join('')}</div>`,540,330)},
 // 11 CTA
 (p,t)=>at(p,0,'<div class="h" style="font-size:96px;color:#150C2B;text-align:center;width:980px;line-height:1.05">Did you <span class="hl">know?</span></div>',540,330)
  +at(p,.15,`<div style="transform:rotate(${Math.sin(t*1.5)*4}deg)">${BOX(420,'PETS.COM',0)}</div>`,540,520)
  +at(p,.45,BIGBTN('+ Follow @nexaweb_dev'),540,1000),
];
