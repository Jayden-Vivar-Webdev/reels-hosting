// ep19 Blockbuster vs Netflix scenes (light modern look). Everything drawn in code: generic store, DVDs,
// envelopes. No real logos, brand colours, screenshots or likenesses.
const BIGBTN=t=>`<div style="border-radius:999px;padding:26px 56px;font-size:52px;font-weight:800;white-space:nowrap;background:#6557E8;color:#fff;box-shadow:0 18px 40px rgba(101,87,232,.45)">${t}</div>`;
const TAPEC=['#E5484D','#6557E8','#2E9E5B','#F5A524','#150C2B','#B9A6FF','#2B8FD6'];
// generic video cassette box, spine view
const TAPE=(w,h,k,o=1)=>`<div style="width:${w}px;height:${h}px;border-radius:6px;background:${TAPEC[k%7]};opacity:${o};box-shadow:inset -6px 0 0 rgba(0,0,0,.15);display:flex;flex-direction:column;justify-content:space-between;padding:10px 6px"><div style="height:${h*.12}px;background:#fff9;border-radius:3px"></div><div style="height:${h*.3}px;width:60%;margin:0 auto;background:#fff5;border-radius:3px"></div></div>`;
const SHELF=(w,n,seed,t)=>`<div style="width:${w}px;padding:18px 20px 0;background:#fff;border-radius:20px;box-shadow:0 20px 50px rgba(21,12,43,.12)"><div style="display:flex;gap:10px;align-items:flex-end;justify-content:center">${Array(n).fill(0).map((_,k)=>TAPE(Math.floor((w-40-10*(n-1))/n),150+((k*seed)%3)*14,k*3+seed)).join('')}</div><div style="height:18px;background:#C9B68E;border-radius:4px;margin:0 -20px"></div></div>`;
const DISC=(w,spin=0)=>`<svg width="${w}" height="${w}" viewBox="0 0 100 100" style="transform:rotate(${spin}deg)"><defs><linearGradient id="dg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#E9E6F5"/><stop offset=".45" stop-color="#C7D7F7"/><stop offset=".55" stop-color="#F2D7F0"/><stop offset="1" stop-color="#DCD8EC"/></linearGradient></defs><circle cx="50" cy="50" r="48" fill="url(#dg)" stroke="#B8B2CF" stroke-width="1.5"/><circle cx="50" cy="50" r="15" fill="#fff" stroke="#B8B2CF" stroke-width="1.5"/><circle cx="50" cy="50" r="6" fill="#EFECF8" stroke="#B8B2CF"/></svg>`;
const MAILER=(w,r=0)=>`<div style="width:${w}px;height:${w*.62}px;border-radius:14px;background:#E5484D;transform:rotate(${r}deg);box-shadow:0 18px 40px rgba(21,12,43,.2);position:relative;overflow:hidden"><div style="position:absolute;left:${w*.08}px;top:${w*.14}px;width:${w*.5}px;height:${w*.07}px;background:#fff9;border-radius:4px"></div><div style="position:absolute;left:${w*.08}px;top:${w*.27}px;width:${w*.38}px;height:${w*.07}px;background:#fff6;border-radius:4px"></div><div style="position:absolute;right:${w*.07}px;top:${w*.1}px;width:${w*.16}px;height:${w*.2}px;border:3px dashed #fff9;border-radius:4px"></div><div style="position:absolute;left:0;right:0;bottom:${w*.08}px;text-align:center;color:#fff;font-weight:800;font-size:${w*.09}px;letter-spacing:3px">DVD BY MAIL</div></div>`;
const BR=(url,w,inner)=>`<div class="card" style="width:${w}px;overflow:hidden"><div style="height:70px;display:flex;align-items:center;gap:12px;padding:0 26px;background:#F4F2FA;border-bottom:2px solid #ECE8F6"><s style="width:16px;height:16px;border-radius:50%;background:#FF5F57;display:inline-block"></s><s style="width:16px;height:16px;border-radius:50%;background:#FEBC2E;display:inline-block"></s><s style="width:16px;height:16px;border-radius:50%;background:#28C840;display:inline-block"></s><div style="margin-left:16px;flex:1;height:42px;border-radius:21px;background:#fff;display:flex;align-items:center;padding:0 20px;font-size:26px;color:#6E6790;font-weight:600;white-space:nowrap;overflow:hidden">${url}</div></div>${inner}</div>`;
const STORE=(w,lit=true)=>`<div style="width:${w}px;position:relative"><div style="height:110px;background:#150C2B;border-radius:24px 24px 0 0;display:flex;align-items:center;justify-content:center;color:${lit?'#FFE45C':'#5A5375'};font-weight:800;font-size:64px;letter-spacing:10px;${lit?'text-shadow:0 0 22px rgba(255,228,92,.6)':''}">VIDEO</div><div style="background:#fff;padding:28px;display:flex;gap:24px;border-radius:0 0 24px 24px;box-shadow:0 30px 70px rgba(21,12,43,.16)"><div style="flex:1;height:300px;border-radius:12px;background:${lit?'linear-gradient(#DDEBFA,#F4F8FD)':'#D6D3DE'};display:flex;align-items:flex-end;gap:8px;padding:12px">${lit?[0,1,2,3,4,5].map(k=>TAPE(36,120,k)).join(''):''}</div><div style="width:170px;height:300px;border-radius:12px;background:${lit?'#ECE8FF':'#C9C4D9'};position:relative"><div style="position:absolute;right:20px;top:140px;width:16px;height:16px;border-radius:50%;background:#150C2B"></div></div></div></div>`;
const CAL=(w,day,red)=>`<div class="card" style="width:${w}px;overflow:hidden;text-align:center"><div style="background:#E5484D;color:#fff;font-weight:800;font-size:${w*.12}px;padding:10px 0">DUE BACK</div><div class="h" style="font-size:${w*.38}px;color:${red?'#E5484D':'#150C2B'};padding:10px 0 20px">${day}</div></div>`;
const STAMPG=(t,fs=60)=>`<div class="h" style="font-size:${fs}px;padding:12px 30px;border:7px solid #2E9E5B;color:#2E9E5B;border-radius:16px;background:#fff;white-space:nowrap;letter-spacing:2px">${t}</div>`;
const PLANE=w=>`<svg width="${w}" height="${w*.5}" viewBox="0 0 200 100"><path d="M10 52 L150 46 Q190 46 192 52 Q190 58 150 58 L10 56 Z" fill="#150C2B"/><path d="M80 50 L120 50 L70 10 L56 10 Z" fill="#6557E8"/><path d="M80 54 L120 54 L70 94 L56 94 Z" fill="#6557E8"/><path d="M14 52 L34 52 L18 28 L8 28 Z" fill="#6557E8"/></svg>`;
const PLAY=w=>`<div style="width:${w}px;height:${w}px;border-radius:50%;background:#6557E8;display:flex;align-items:center;justify-content:center;box-shadow:0 20px 50px rgba(101,87,232,.45)"><div style="width:0;height:0;border-left:${w*.32}px solid #fff;border-top:${w*.2}px solid transparent;border-bottom:${w*.2}px solid transparent;margin-left:${w*.08}px"></div></div>`;
const SEARCH=(w,q,c)=>`<div class="card" style="width:${w}px;padding:24px 30px"><div style="display:flex;align-items:center;gap:20px;height:96px;border-radius:48px;border:3px solid #E4E0F2;padding:0 30px;font-size:42px;font-weight:700;color:#150C2B">🔍 <span>${q.slice(0,c)}<span style="opacity:.5">|</span></span></div></div>`;
const RES=(name,good,o)=>`<div class="card" style="width:820px;padding:26px 34px;display:flex;align-items:center;gap:24px;opacity:${o};${good?'box-shadow:0 0 0 6px #2E9E5B,0 30px 70px rgba(21,12,43,.16)':''}"><div style="width:84px;height:84px;border-radius:20px;background:${good?'#2E9E5B':'#C9C4D9'};flex:none"></div><div style="flex:1"><div style="font-size:42px;font-weight:800;color:#150C2B">${name}</div><div style="font-size:30px;font-weight:600;color:#6E6790;margin-top:4px">${good?'⭐ 4.9 · Book online · Open now':'No website · no hours listed'}</div></div><div style="font-size:60px">${good?'✓':''}</div></div>`;
const SC=[
 // 0 hook: $50M price tag, NO stamp
 (p,t)=>at(p,0,`<div class="card" style="padding:26px 60px;text-align:center"><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8">NETFLIX, FOR SALE · 2000</div><div class="h" style="font-size:170px;color:#150C2B">$50M</div></div>`,540,280)
  +at(p,.2,`<div style="display:flex;gap:30px;align-items:center">${DISC(220,t*40)}${MAILER(380,4)}</div>`,540,640)
  +(p>.7?at(p,.7,stampM('NO THANKS',96),540,960,{r:-10}):''),
 // 1 the video store, car drives up
 (p,t)=>at(p,0,'<div class="h" style="font-size:96px;color:#150C2B;white-space:nowrap">The <span class="hl">video store</span></div>',540,280)
  +at(p,.1,STORE(760),540,430)
  +at(p,.35,`<div style="font-size:120px;transform:translateX(${(1-ease((p-.35)*2.2))*-520}px) scaleX(-1)">🚗</div>`,540,1050)
  +at(p,.6,'<div class="pill" style="background:#6557E8;color:#fff;font-size:44px">🎬 one movie, one night</div>',540,1220,{r:-2}),
 // 2 late fee
 (p,t)=>at(p,0,CAL(420,p<.45?'MON':'THU',p>=.45),540,290,{r:-3})
  +(p>.5?at(p,.5,`<div class="card" style="padding:24px 50px;text-align:center;box-shadow:0 0 0 6px #E5484D,0 30px 70px rgba(21,12,43,.16)"><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8">YOU OWE</div><div class="h" style="font-size:120px;color:#E5484D">LATE FEE</div></div>`,540,820,{r:3}):''),
 // 3 small website, DVD by mail
 (p,t)=>at(p,0,BR('netflix.com · 1999',820,`<div style="padding:30px 36px"><div class="h" style="font-size:56px;color:#150C2B">Pick your DVDs</div><div style="display:flex;gap:18px;margin-top:26px">${[0,1,2,3].map(k=>`<div style="flex:1;height:200px;border-radius:12px;background:${TAPEC[k+1]};opacity:${p>.15+k*.08?1:.25};position:relative">${p>.25+k*.08?'<div style="position:absolute;right:10px;top:10px;width:44px;height:44px;border-radius:50%;background:#fff;color:#2E9E5B;font-weight:800;font-size:32px;display:flex;align-items:center;justify-content:center">✓</div>':''}</div>`).join('')}</div></div>`),540,280,{r:-2})
  +at(p,.5,`<div style="transform:translateX(${(1-ease((p-.5)*2.5))*300}px)">${MAILER(460,-5)}</div>`,560,860)
  +at(p,.7,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:42px">📬 in your letterbox</div>',540,1220,{r:2}),
 // 4 subscription, no late fees
 (p,t)=>at(p,0,`<div class="card" style="width:820px;padding:34px 44px;text-align:center"><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8">NEW PLAN</div><div class="h" style="font-size:96px;color:#150C2B;margin-top:6px">Monthly</div><div style="font-size:40px;font-weight:700;color:#6E6790;margin-top:10px">keep a DVD as long as you like</div></div>`,540,290)
  +at(p,.35,CAL(360,p>.55?'$0':'$$$',false).replace('DUE BACK','LATE FEES').replace('#150C2B;padding','#2E9E5B;padding'.replace('#2E9E5B',p>.55?'#2E9E5B':'#E5484D')),540,720,{r:-3})
  +(p>.6?at(p,.6,STAMPG('NO LATE FEES',64),540,1150,{r:4}):''),
 // 5 losing money, flight to Dallas
 (p,t)=>{const v=ease(clamp(p/.45));
  return at(p,0,`<div class="card" style="width:820px;padding:30px 40px"><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8">NETFLIX · MONEY</div><svg width="740" height="230" viewBox="0 0 740 230"><polyline points="${[0,1,2,3,4,5,6].map(k=>`${k*120+10},${30+k*30*v+(k%2)*12}`).join(' ')}" fill="none" stroke="#E5484D" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg><div style="font-size:42px;font-weight:800;color:#E5484D">📉 losing money</div></div>`,540,280)
  +at(p,.5,`<div style="transform:translate(${(ease((p-.5)*2)-.5)*500}px,${-(ease((p-.5)*2))*60}px) rotate(-6deg)">${PLANE(360)}</div>`,540,860)
  +at(p,.6,'<div class="pill" style="background:#6557E8;color:#fff;font-size:46px">✈️ to Dallas, Texas</div>',540,1180,{r:-2})},
 // 6 the offer
 (p,t)=>at(p,0,`<div class="card" style="width:880px;padding:40px 46px"><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8">THE OFFER</div><div style="font-size:52px;font-weight:800;color:#150C2B;margin-top:22px;opacity:${p>.08?1:.15}">💰 Buy us for <span class="hl">$50M</span></div><div style="font-size:52px;font-weight:800;color:#150C2B;margin-top:26px;opacity:${p>.5?1:.15}">🛒 We run your online store</div></div>`,540,300)
  +at(p,.55,'<div style="font-size:150px">🤝❓</div>',540,820),
 // 7 struggled not to laugh
 (p,t)=>at(p,0,`<div class="card" style="width:860px;padding:34px 44px;text-align:center"><div style="font-size:150px;transform:scale(${1+0.06*Math.sin(t*14)*(p>.4)})">😐</div><div style="font-size:44px;font-weight:800;color:#150C2B;margin-top:10px">Blockbuster's boss</div></div>`,540,290)
  +(p>.4?at(p,.4,'<div class="card" style="padding:24px 40px;font-size:48px;font-weight:800;color:#150C2B;white-space:nowrap">"struggling not to laugh" 😅</div>',540,820,{r:-3}):'')
  +at(p,.7,'<div class="pill" style="font-size:36px">by one founder\'s account</div>',540,1100),
 // 8 bankruptcy 2010
 (p,t)=>at(p,0,'<div class="h" style="font-size:150px;color:#150C2B">2010</div>',540,270)
  +at(p,.1,STORE(700,p<.5),540,470,{r:p>.5?0:0})
  +(p>.55?at(p,.55,stampM('BANKRUPT',100),540,760,{r:-10}):''),
 // 9 streaming 2007
 (p,t)=>at(p,0,`<div style="display:flex;gap:40px;align-items:center">${MAILER(300,-6)}<div style="font-size:90px;font-weight:800;color:#6557E8">→</div>${PLAY(220)}</div>`,540,330)
  +at(p,.35,`<div class="card" style="padding:26px 60px;text-align:center"><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8">STREAMING FROM</div><div class="h" style="font-size:150px;color:#150C2B">2007</div></div>`,540,700,{r:-2}),
 // 10 customers look online first
 (p,t)=>{const q='plumber near me',c=Math.floor(q.length*clamp((p-.25)/.5));
  return at(p,0,'<div class="h" style="font-size:96px;color:#150C2B;white-space:nowrap">The <span class="hl">lesson</span></div>',540,270)
  +at(p,.15,SEARCH(860,q,c),540,450)
  +at(p,.6,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:44px">📱 online first, every time</div>',540,780,{r:-2})},
 // 11 they pick someone else (made-up businesses)
 (p,t)=>at(p,0,SEARCH(860,'plumber near me',20),540,270)
  +at(p,.1,RES('Old Mill Plumbing',false,p>.55?.4:1),540,480)
  +at(p,.3,RES('Riverbend Plumbing Co',true,1),540,680)
  +(p>.6?at(p,.6,'<div class="pill" style="background:#2E9E5B;color:#fff;font-size:44px">👆 they pick this one</div>',540,920,{r:2}):''),
 // 12 CTA
 (p,t)=>at(p,0,'<div class="h" style="font-size:92px;color:#150C2B;text-align:center;width:980px;line-height:1.05">Would you have bought <span class="hl">Netflix?</span></div>',540,290)
  +at(p,.15,`<div style="display:flex;gap:30px;align-items:center">${DISC(220,t*60)}<div class="card" style="padding:20px 40px;text-align:center"><div style="font-weight:700;font-size:26px;letter-spacing:5px;color:#8A82A8">PRICE IN 2000</div><div class="h" style="font-size:100px;color:#150C2B">$50M</div></div></div>`,540,560)
  +at(p,.45,BIGBTN('+ Follow @nexaweb_dev'),540,1120),
];
