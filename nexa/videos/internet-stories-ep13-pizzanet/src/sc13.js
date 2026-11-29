// pizza svg: slices = how many toppings shown (0..3)
const PIZZA=(w,lv=3)=>{const pep=[[60,55],[120,50],[95,95],[55,120],[140,115],[100,148]],mus=[[85,65],[135,82],[70,95],[115,130],[150,145]];
 return `<svg width="${w}" height="${w}" viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" fill="#D9973F"/><circle cx="100" cy="100" r="84" fill="#E5484D"/>
 <circle cx="100" cy="100" r="80" fill="#FFD98A" opacity="${lv>=3?1:.0}"/>${lv>=1?pep.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="#B3261E"/><circle cx="${x-3}" cy="${y-3}" r="3" fill="#7A1712" opacity=".6"/>`).join(''):''}
 ${lv>=2?mus.map(([x,y])=>`<path d="M${x-9} ${y} q9 -14 18 0 z" fill="#F3EBDD" stroke="#8B6F4E" stroke-width="2"/><rect x="${x-3}" y="${y}" width="6" height="8" fill="#F3EBDD" stroke="#8B6F4E" stroke-width="2"/>`).join(''):''}
 <path d="M100 4 V196 M4 100 H196 M32 32 L168 168 M168 32 L32 168" stroke="#C47E2E" stroke-width="2" opacity=".5"/></svg>`};
const field=(lab,val,n)=>`<div class="px" style="font-size:36px;margin:10px 0">${lab}<div style="background:#fff;border:3px solid;border-color:#808080 #fff #fff #808080;padding:2px 10px;min-height:46px;font-size:36px">${val.slice(0,n)}</div></div>`;
const chk=(lab,on)=>`<span class="px" style="font-size:36px;margin-right:22px;white-space:nowrap"><span style="display:inline-block;width:32px;height:32px;background:#fff;border:3px solid;border-color:#808080 #fff #fff #808080;vertical-align:middle;text-align:center;line-height:24px;font-size:30px">${on?'✓':''}</span> ${lab}</span>`;
const node=(icon,lab,sub,hi)=>`<div class="card" style="width:300px;padding:24px 10px;text-align:center;${hi?'box-shadow:0 0 0 6px #6557E8,0 30px 70px rgba(21,12,43,.16)':''}"><div style="font-size:96px">${icon}</div><div class="h" style="font-size:40px;color:#150C2B;margin-top:8px">${lab}</div><div style="font-weight:700;font-size:26px;color:#8A82A8;margin-top:6px">${sub}</div></div>`;
const PIZNET=(w,inner)=>win('PizzaNet - Mosaic',w,inner);
const SC=[
 // 0 hook: 1994 + retro browser with pizza, "before Google"
 (p,t)=>at(p,0,'<div class="pill" style="background:#150C2B;color:#B9A6FF">1994</div>',540,300,{r:-2})
  +pop(p,.05,PIZNET(860,`<div style="padding:30px;text-align:center"><div style="font-family:'Times New Roman',serif;font-weight:700;font-size:64px">Order a pizza</div><div style="margin:20px auto;width:340px">${PIZZA(340)}</div><span class="btn" style="font-size:48px">SEND ORDER</span></div>`),540,400,{w:860,h:700})
  +at(p,.7,'<div class="pill" style="background:#6557E8;color:#fff;font-size:46px">before Google existed</div>',540,1180,{r:2}),
 // 1 most people never used the web -> PizzaNet built
 (p,t)=>at(p,0,'<div class="h" style="font-size:80px;color:#150C2B;text-align:center;width:960px;line-height:1.05">Most people had<br>never used <span class="hl">the web.</span></div>',540,310)
  +at(p,.4,`<div style="display:flex;gap:40px;align-items:center">${node('🍕','Pizza Hut','pizza chain')}<div class="h" style="font-size:90px;color:#6557E8">+</div>${node('💾','Software co.','Santa Cruz')}</div>`,540,560)
  +at(p,.75,'<div class="h" style="font-size:120px;color:#150C2B;white-space:nowrap"><span class="hl">PizzaNet</span></div>',540,1000,{r:-2}),
 // 2 the web form
 (p,t)=>{const a="12 Seabright Ave",n=Math.floor(clamp((p-.25)/.25)*a.length);const send=p>.82;
  return pop(p,0,PIZNET(880,`<div style="padding:24px 34px;text-align:left"><div style="font-family:'Times New Roman',serif;font-weight:700;font-size:54px;margin-bottom:6px">PizzaNet order form</div>${field('Address:',a,n)}<div class="px" style="font-size:36px;margin:18px 0 8px">Toppings:</div><div>${chk('Pepperoni',p>.55)}${chk('Mushroom',p>.62)}</div><div style="margin-top:10px">${chk('Extra cheese',p>.69)}${chk('Olives',false)}</div><div style="text-align:center;margin-top:30px"><span class="btn" style="font-size:46px;${send?'border-color:#404040 #fff #fff #404040':''}">SEND</span></div></div>`),540,330,{w:880,h:760})
  +(p>.72?CUR(560,1010-(1-ease((p-.72)*8))*120):'')
  +at(p,0,'<div class="pill" style="font-size:34px">Santa Cruz, California</div>',540,1180)},
 // 3 order goes to head office in Kansas
 (p,t)=>{const k=clamp((p-.35)/.4);return at(p,0,'<div class="h" style="font-size:84px;color:#150C2B;text-align:center;width:960px">No <span class="hl">slick app.</span></div>',540,300)
  +at(p,.25,node('🏠','You','Santa Cruz'),250,520)+at(p,.3,node('🖥️','Head office','Kansas',k>=1),830,520)
  +`<div style="position:absolute;left:420px;top:${640}px;width:240px;height:8px;background:#E4E0F2;border-radius:4px"><div style="width:${k*100}%;height:100%;background:#6557E8;border-radius:4px"></div></div>`
  +(k>0&&k<1?`<div style="position:absolute;left:${400+k*230}px;top:600px;font-size:60px">🧾</div>`:'')
  +at(p,.7,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:44px">over 2,000 km away</div>',540,920,{r:2})},
 // 4 relayed to nearest store, staff phone new customers
 (p,t)=>{const ring=p>.45?Math.sin(t*40)*6:0;return at(p,0,node('🖥️','Head office','Kansas'),250,330)+at(p,.12,node('🏪','Your store','nearest one',true),830,330)
  +at(p,.1,'<div style="font-size:90px;color:#6557E8">➜</div>',540,400)
  +at(p,.4,`<div class="card" style="width:820px;padding:30px 40px;display:flex;gap:30px;align-items:center"><div style="font-size:120px;transform:rotate(${ring}deg)">📞</div><div><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8">NEW CUSTOMER</div><div class="h" style="font-size:56px;color:#150C2B;margin-top:8px;line-height:1.1">"Hi, just checking<br>your order..."</div></div></div>`,540,760,{r:-1})},
 // 5 paid on delivery
 (p,t)=>{const x=-200+ease(p*1.6)*620;return at(p,0,'<div class="h" style="font-size:90px;color:#150C2B;text-align:center;width:960px">Pay at the <span class="hl">door.</span></div>',540,310)
  +`<div style="position:absolute;left:${x}px;top:600px;font-size:220px">🚗</div><div style="position:absolute;left:760px;top:540px;font-size:240px">🏠</div>`
  +at(p,.6,'<div style="font-size:200px">💵</div>',540,880,{r:-8})+at(p,.7,'<div class="pill" style="font-size:36px">no card online</div>',540,1150)},
 // 6 first order
 (p,t)=>{const lv=p<.35?0:p<.55?1:p<.75?2:3;return at(p,0,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:36px">ORDER #1, according to Pizza Hut</div>',540,300)
  +at(p,.05,`<div class="card" style="width:860px;padding:34px;display:flex;gap:30px;align-items:center"><div>${PIZZA(330,lv)}</div><div style="text-align:left">${[['Large',.1],['Pepperoni',.35],['Mushrooms',.55],['Extra cheese',.75]].map(([s,d])=>`<div class="h" style="font-size:50px;color:#150C2B;margin:12px 0;opacity:${p>d?1:.2}">${p>d?'✓ ':''}${s}</div>`).join('')}</div></div>`,540,420)},
 // 7 reporter question
 (p,t)=>at(p,0,`<div style="position:relative">${OLDPC(560)}<div style="position:absolute;left:130px;top:${150+ (p>.55?Math.sin(t*8)*6:0)}px;width:300px;opacity:${p>.55?1:0}">${PIZZA(300)}</div></div>`,540,330)
  +at(p,.15,'<div style="font-size:130px">🎤</div>',170,700,{r:-12})
  +at(p,.3,'<div class="card" style="width:760px;padding:30px 40px"><div class="h" style="font-size:58px;color:#150C2B;line-height:1.12">"Does the pizza come out of the computer?"</div></div>',590,880,{r:1})
  +at(p,.45,'<div class="pill" style="font-size:32px">reportedly</div>',820,830,{r:5}),
 // 8 clunky but proved it
 (p,t)=>at(p,0,stampM('CLUNKY',110),540,330,{r:-6})
  +at(p,.35,`<div class="card" style="width:860px;padding:34px 44px"><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8">WHAT IT PROVED</div><div class="h" style="font-size:66px;color:#150C2B;margin-top:14px;line-height:1.1">People <span class="hl">will</span> order online.</div></div>`,540,620)
  +at(p,.7,'<div class="pill" style="background:#6557E8;color:#fff;font-size:46px">if you let them</div>',540,980,{r:2}),
 // 9 lesson: website with action buttons vs call-us-only (made-up business)
 (p,t)=>{const b=(s,d)=>`<span style="display:inline-block;border-radius:999px;padding:16px 30px;margin:8px;font-weight:800;font-size:36px;background:#6557E8;color:#fff;opacity:${p>d?1:0};transform:scale(${p>d?1:.8})">${s}</span>`;
  return at(p,0,`<div class="card" style="width:860px;padding:28px 40px"><div style="font-weight:700;font-size:26px;letter-spacing:6px;color:#8A82A8">BEFORE</div><div class="h" style="font-size:50px;color:#B5AFCB;margin-top:10px">Call us during business hours.</div></div>`,540,300,{r:-1})
  +at(p,.1,'<div style="font-size:80px">❌</div>',900,260)
  +at(p,.35,mbrowser('saltbushplumbing.com.au',880,`<div class="h" style="font-size:46px;color:#150C2B;margin-bottom:14px">Saltbush Plumbing, Ballarat</div>${b('Book a time',.45)}${b('Get a quote',.55)}${b('Order parts',.65)}<div style="font-weight:700;font-size:24px;color:#8A82A8;margin-top:10px">made-up business</div>`).replace('>HotWired<','><'),540,560,{r:1})},
 // 10 answer enquiries fast
 (p,t)=>at(p,0,`<div style="transform:translateY(${p<.2?-(1-ease(p*5))*80:0}px)"><div class="card" style="width:860px;padding:26px 32px;display:flex;gap:24px;align-items:center"><div style="width:80px;height:80px;border-radius:20px;background:#6557E8;color:#fff;font-size:46px;display:flex;align-items:center;justify-content:center">✉️</div><div style="text-align:left"><div style="font-weight:700;font-size:28px;color:#8A82A8">New quote request · just now</div><div class="h" style="font-size:44px;color:#150C2B;margin-top:6px">"Can you fix a leaking tap Friday?"</div></div></div></div>`,540,320)
  +at(p,.35,'<div class="h" style="font-size:100px;color:#150C2B">Reply <span class="hl">fast.</span></div>',540,640)
  +at(p,.5,'<div style="font-size:200px">⏱️</div>',540,830)+at(p,.6,'<div class="pill" style="font-size:44px">minutes, not days</div>',540,1100,{r:-2}),
 // 11 CTA
 (p,t)=>at(p,0,'<div class="h" style="font-size:92px;color:#150C2B;text-align:center;width:980px;line-height:1.05">Trust a 1994 site with <span class="hl">dinner?</span></div>',540,320)
  +at(p,.2,`<div style="transform:rotate(${Math.sin(t*1.5)*8}deg)">${PIZZA(380)}</div>`,540,620)
  +at(p,.5,'<div style="border-radius:999px;padding:26px 56px;font-size:52px;font-weight:800;white-space:nowrap;background:#6557E8;color:#fff;box-shadow:0 18px 40px rgba(101,87,232,.45)">+ Follow @nexaweb_dev</div>',540,1100),
];
