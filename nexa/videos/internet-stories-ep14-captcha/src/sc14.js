// ep14 CAPTCHA scenes. WARP = wobbly captcha word, one rotated/skewed letter at a time
const WARP=(word,fs=96,seed=1,col='#150C2B')=>`<div style="display:inline-flex;align-items:center;position:relative;padding:10px 18px">${word.split('').map((c,k)=>{const r=Math.sin((k+1)*seed*2.3)*16,y=Math.cos((k+2)*seed*1.7)*12,sk=Math.sin((k+3)*seed)*14;
 return `<span style="display:inline-block;font-family:Georgia,'Times New Roman',serif;font-weight:700;font-style:${k%2?'italic':'normal'};font-size:${fs*(0.9+0.2*Math.abs(Math.sin(k*seed)))}px;color:${col};transform:translateY(${y}px) rotate(${r}deg) skewX(${sk}deg);margin:0 -2px">${c}</span>`}).join('')}
 <svg style="position:absolute;inset:0" width="100%" height="100%" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M0 ${22+seed%5} C25 ${8+seed%7}, 55 ${34-seed%6}, 100 ${16+seed%9}" stroke="${col}" stroke-width="1.6" fill="none"/></svg></div>`;
const CAPBOX=(inner,w=860,foot=true)=>`<div class="card" style="width:${w}px;padding:30px 34px;text-align:center"><div style="background:repeating-linear-gradient(45deg,#EDEAF6 0 10px,#F7F5FC 10px 20px);border-radius:18px;padding:26px 10px;min-height:170px;display:flex;align-items:center;justify-content:center;gap:24px">${inner}</div>${foot?`<div style="margin-top:22px;height:84px;border:3px solid #D9D4EC;border-radius:16px;text-align:left;padding:0 24px;display:flex;align-items:center;font-size:36px;color:#B5AFCB;font-weight:600">Type the words above</div>`:''}</div>`;
const BOT=(w)=>`<svg width="${w}" height="${w}" viewBox="0 0 100 100"><rect x="47" y="4" width="6" height="14" fill="#150C2B"/><circle cx="50" cy="6" r="6" fill="#E5484D"/><rect x="16" y="18" width="68" height="56" rx="16" fill="#B9A6FF" stroke="#150C2B" stroke-width="5"/><circle cx="37" cy="44" r="9" fill="#150C2B"/><circle cx="63" cy="44" r="9" fill="#150C2B"/><circle cx="40" cy="41" r="3" fill="#fff"/><circle cx="66" cy="41" r="3" fill="#fff"/><rect x="34" y="60" width="32" height="6" rx="3" fill="#150C2B"/><rect x="26" y="78" width="48" height="18" rx="8" fill="#6557E8" stroke="#150C2B" stroke-width="5"/></svg>`;
const BOOK=(w,hi,solved)=>{const ln=['It was the custom of the town','to gather by the harbour wall','when the ships came home, and','there the old men would','of storms and distant shores.'];
 return `<div style="width:${w}px;background:#F3E9D2;border-radius:10px;padding:40px 46px;box-shadow:0 30px 70px rgba(21,12,43,.2),inset 0 0 60px rgba(120,90,40,.25);text-align:left;font-family:Georgia,serif;font-size:42px;line-height:1.55;color:#4A3B28">${ln.map((l,k)=>k==3?`<div>there the old men would <span style="display:inline-block;padding:0 8px;border-radius:8px;${hi?'box-shadow:0 0 0 5px #6557E8;background:rgba(185,166,255,.35)':''};${solved?'':'filter:blur(2.2px);opacity:.75'}">${solved?'speak':'sp<i>ea</i>k'}</span></div>`:`<div style="filter:blur(.5px)">${l}</div>`).join('')}<div style="text-align:center;font-size:28px;margin-top:14px;opacity:.6">~ 47 ~</div></div>`};
const SC=[
 // 0 hook: captcha box + "you were copying books"
 (p,t)=>at(p,0,CAPBOX(WARP('morning',96,3)+WARP('overlooks',96,5)),540,300)
  +at(p,.55,'<div class="h" style="font-size:84px;color:#150C2B;text-align:center;width:980px;line-height:1.05">You were copying<br><span class="hl">old books.</span></div>',540,800)
  +at(p,.75,'<div style="font-size:120px">📚</div>',540,1030,{r:12}),
 // 1 what a CAPTCHA is: bot blocked
 (p,t)=>at(p,0,'<div class="h" style="font-size:100px;color:#150C2B;white-space:nowrap"><span class="hl">CAPTCHA</span></div>',540,290)
  +at(p,.2,`<div style="display:flex;gap:40px;align-items:center"><div class="card" style="width:330px;padding:30px;text-align:center">${BOT(220)}<div class="h" style="font-size:44px;color:#150C2B;margin-top:10px">Spam bot</div></div><div style="font-size:110px">${p>.6?'🚫':'➜'}</div><div class="card" style="width:330px;padding:30px;text-align:center"><div style="font-size:150px;line-height:1.3">📝</div><div class="h" style="font-size:44px;color:#150C2B;margin-top:10px">Your form</div></div></div>`,540,470)
  +at(p,.55,`<div class="card" style="width:740px;padding:26px 34px;text-align:center"><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8">COMPUTERS COULDN'T READ</div><div style="margin-top:6px">${WARP('warped',84,7)}</div></div>`,540,960,{r:-1}),
 // 2 Carnegie Mellon scientist does maths
 (p,t)=>at(p,0,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:38px">Carnegie Mellon University</div>',540,300)
  +at(p,.15,`<div class="card" style="width:860px;padding:40px;font-family:Georgia,serif;font-style:italic;font-size:64px;color:#150C2B;line-height:1.4;text-align:left;background:repeating-linear-gradient(#fff 0 86px,#E4E0F2 86px 89px)"><div>${p>.3?'CAPTCHAs a day = ?':''}</div><div>${p>.5?'seconds each = ?':''}</div><div>${p>.7?'total time = ?':''}</div></div>`,540,440,{r:-1})
  +at(p,.45,'<div style="font-size:150px">🧮</div>',880,980,{r:10}),
 // 3 200 million a day, 10 seconds each
 (p,t)=>{const n=Math.round(200*ease(clamp((p-.05)/.4)));const s=Math.min(10,Math.floor(clamp((p-.55)/.2)*11));
  return at(p,0,`<div class="card" style="width:860px;padding:34px 40px;text-align:center"><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8">TYPED EVERY DAY</div><div class="h" style="font-size:150px;color:#150C2B;margin-top:10px">${n}<span style="font-size:70px"> million</span></div></div>`,540,300)
  +at(p,.5,`<div class="card" style="width:860px;padding:30px 40px;display:flex;align-items:center;gap:30px"><div style="font-size:120px">⏱️</div><div><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8">EACH ONE</div><div class="h" style="font-size:100px;color:#150C2B">${s} <span class="hl">seconds</span></div></div></div>`,540,720)},
 // 4 500,000 hours a day
 (p,t)=>{const n=Math.round(500000*ease(clamp((p-.05)/.45)));
  return at(p,0,`<div class="h" style="font-size:150px;color:#150C2B;white-space:nowrap">${n.toLocaleString('en-AU')}</div>`,540,330)
  +at(p,.15,'<div class="h" style="font-size:80px;color:#150C2B;text-align:center;width:960px">hours of <span class="hl">human time</span></div>',540,520)
  +at(p,.5,`<div style="display:grid;grid-template-columns:repeat(8,90px);gap:14px">${Array(24).fill(0).map((_,k)=>`<div style="font-size:72px;text-align:center;opacity:${p>.5+k*.018?1:.12}">⌛</div>`).join('')}</div>`,540,720)
  +at(p,.7,'<div class="pill" style="background:#6557E8;color:#fff;font-size:44px">every single day</div>',540,1150,{r:-2})},
 // 5 reCAPTCHA: two words instead of one
 (p,t)=>at(p,0,'<div class="h" style="font-size:100px;color:#150C2B;white-space:nowrap">re<span class="hl">CAPTCHA</span></div>',540,290)
  +at(p,.25,CAPBOX(WARP('harbour',96,4)+(p>.55?`<span style="font-weight:800;font-size:80px;color:#6557E8">+</span>`+WARP('speak',96,9,'#5A4A33'):'')),540,470)
  +at(p,.6,'<div class="pill" style="font-size:46px">one word ➜ two words</div>',540,980,{r:2}),
 // 6 known word + book word
 (p,t)=>at(p,0,`<div style="display:flex;gap:30px"><div class="card" style="width:400px;padding:26px;text-align:center"><div style="font-weight:700;font-size:26px;letter-spacing:5px;color:#8A82A8">KNOWN WORD</div>${WARP('harbour',70,4)}<div class="h" style="font-size:38px;color:#2E9E5B;margin-top:8px">✓ checks you</div></div><div class="card" style="width:400px;padding:26px;text-align:center;opacity:${p>.35?1:.25}"><div style="font-weight:700;font-size:26px;letter-spacing:5px;color:#8A82A8">MYSTERY WORD</div>${WARP('speak',70,9,'#5A4A33')}<div class="h" style="font-size:38px;color:#6557E8;margin-top:8px">from a book</div></div></div>`,540,290)
  +at(p,.45,BOOK(740,true,false),540,690,{r:-1})
  +at(p,.7,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:34px">scanner: "???"</div>',780,660,{r:4}),
 // 7 votes until solved
 (p,t)=>{const v=Math.min(4,Math.floor(clamp((p-.25)/.45)*5));const done=p>.75;
  return at(p,0,`<div class="card" style="width:860px;padding:30px 40px"><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8">GUESSES FOR THE MYSTERY WORD</div>${['speak','speak','spcak','speak'].slice(0,v).map((g,k)=>`<div style="display:flex;justify-content:space-between;align-items:center;font-size:52px;font-weight:800;color:#150C2B;margin-top:14px"><span>👤 Person ${k+1}</span><span style="color:${g=='speak'?'#6557E8':'#B5AFCB'}">"${g}"</span></div>`).join('')}</div>`,540,290)
  +(done?at(p,.75,'<div style="display:flex;align-items:center;gap:20px"><div class="pill" style="background:#2E9E5B;color:#fff;font-size:52px">✓ solved: "speak"</div></div>',540,940,{r:-2}):'')},
 // 8 NYT archive back to 1851
 (p,t)=>{const y=Math.round(1851+ (2009-1851)*(1-ease(clamp((p-.2)/.5))));
  return at(p,0,`<div style="position:relative;width:760px;height:560px">${[0,1,2].map(k=>`<div style="position:absolute;left:${60+k*40}px;top:${k*30}px;width:600px;height:480px;background:#F3E9D2;border-radius:8px;box-shadow:0 20px 50px rgba(21,12,43,.18);transform:rotate(${(k-1)*4}deg);padding:30px;font-family:Georgia,serif;text-align:left"><div style="font-size:44px;font-weight:700;color:#3A2E20;border-bottom:3px double #3A2E20;padding-bottom:8px;text-align:center">THE DAILY PAPER</div>${Array(6).fill(0).map((_,j)=>`<div style="height:14px;margin:16px 0;background:#C9B999;width:${[96,88,92,70,84,90][j]}%"></div>`).join('')}</div>`).join('')}</div>`,540,300)
  +at(p,.2,`<div class="h" style="font-size:140px;color:#150C2B">${y}</div>`,540,900)
  +at(p,.3,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:38px">The New York Times archive</div>',540,1100,{r:2})},
 // 9 Google bought it 2009, now tick a box
 (p,t)=>{const on=p>.6;return at(p,0,'<div class="pill" style="background:#150C2B;color:#B9A6FF;font-size:44px">2009: bought by Google</div>',540,300)
  +at(p,.3,`<div class="card" style="width:760px;padding:40px 44px;display:flex;align-items:center;gap:34px"><div style="width:84px;height:84px;border-radius:12px;border:5px solid ${on?'#2E9E5B':'#B5AFCB'};display:flex;align-items:center;justify-content:center;font-size:64px;color:#2E9E5B;font-weight:900">${on?'✓':''}</div><div class="h" style="font-size:60px;color:#150C2B">I'm not a robot</div></div>`,540,520)
  +(p>.4&&p<.62?MCUR(250+ (1-ease((p-.4)*6))*300,620):'')
  +at(p,.7,'<div class="pill" style="font-size:44px">or nothing at all</div>',540,860,{r:-2})},
 // 10 lesson: every extra step = chance to give up
 (p,t)=>{const steps=['Name','Phone','Email','Suburb','Job type','Type the words'];
  return at(p,0,mbrowser('fernvaleroofing.com.au',740,`<div class="h" style="font-size:46px;color:#150C2B;margin-bottom:10px">Get a quote</div>${steps.map((s,k)=>`<div style="height:66px;border:3px solid ${k==5?'#E5484D':'#E4E0F2'};border-radius:14px;margin:12px 0;padding:0 20px;display:flex;align-items:center;font-size:30px;font-weight:600;color:#8A82A8;opacity:${p>.08+k*.08?1:0}">${s}${k==5?' &nbsp;'+WARP('qwfz',44,6,'#8A82A8'):''}</div>`).join('')}<div style="font-weight:700;font-size:22px;color:#B5AFCB">made-up business</div>`).replace('>HotWired<','><'),540,280)
  +at(p,.7,'<div style="display:flex;align-items:center;gap:18px"><div style="font-size:100px">👋</div><div class="pill" style="background:#E5484D;color:#fff;font-size:44px">customer gives up</div></div>',540,1180,{r:-2})},
 // 11 no puzzles, quiet spam protection
 (p,t)=>at(p,0,`<div style="position:relative">${CAPBOX(WARP('qwfz',90,6),760,false)}${p>.25?`<div style="position:absolute;left:-20px;right:-20px;top:50%;height:16px;background:#E5484D;border-radius:8px;transform:rotate(-8deg)"></div>`:''}</div>`,540,300)
  +at(p,.45,`<div class="card" style="width:860px;padding:34px 40px;display:flex;align-items:center;gap:30px"><div style="font-size:110px">🛡️</div><div><div style="font-weight:700;font-size:28px;letter-spacing:6px;color:#8A82A8">INSTEAD</div><div class="h" style="font-size:60px;color:#150C2B;line-height:1.1;margin-top:8px">Spam checks that<br>work <span class="hl">quietly</span></div></div></div>`,540,680)
  +at(p,.7,'<div class="pill" style="background:#6557E8;color:#fff;font-size:44px">customers just hit send</div>',540,1060,{r:2}),
 // 12 CTA
 (p,t)=>at(p,0,'<div class="h" style="font-size:90px;color:#150C2B;text-align:center;width:980px;line-height:1.05">Did you <span class="hl">know?</span></div>',540,320)
  +at(p,.15,`<div style="transform:rotate(${Math.sin(t*1.5)*5}deg)">${CAPBOX(WARP('thanks',96,2),700,false)}</div>`,540,520)
  +at(p,.45,'<div style="border-radius:999px;padding:26px 56px;font-size:52px;font-weight:800;white-space:nowrap;background:#6557E8;color:#fff;box-shadow:0 18px 40px rgba(101,87,232,.45)">+ Follow @nexaweb_dev</div>',540,1000),
];
