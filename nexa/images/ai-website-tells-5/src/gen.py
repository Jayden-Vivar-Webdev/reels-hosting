src=open('../../pricing-page-5/src/slides.html').read()
css=src[:src.index('</style>')]
css=css.replace('--bg:#F3EFE8','--bg:#EEEBF6').replace('--teal:#1F5E5B','--teal:#0E5A8A')
css=css.replace('.c.f{background:var(--navy)','.c.f{background:var(--ind)').replace('.c.f .k{color:var(--lav)}','.c.f .k{color:#E4DCFF}')
css=css.replace('.dots span{width:10px;height:10px;border-radius:5px;background:#d6cfc3}','.dots span{width:10px;height:10px;border-radius:5px;background:#d3cde6}')
css=css.replace("box-shadow:0 26px 60px rgba(40,30,20,.16),0 0 0 1px #e6e0d6","box-shadow:0 26px 60px rgba(30,20,70,.16),0 0 0 1px #e2def0")
css+=""".bub{max-width:92%;border-radius:22px;padding:16px 22px;font:500 22px/1.35 Inter;margin-top:14px}
.bub.u{margin-left:auto;background:var(--teal);color:#fff;border-bottom-right-radius:6px}
.bub.b{background:#f0f2f5;color:#1f2b2a;border-bottom-left-radius:6px}
.post{display:flex;justify-content:space-between;align-items:center;padding:15px 0;border-bottom:1px solid #eee;font:600 22px 'Fira Sans';color:#1f2b2a}
.post span{font:400 17px 'Fira Sans';color:#8a9493;flex:none;margin-left:16px}
"""
Q='&quot;'
def dots(n):
  return '<div class="dots">'+''.join('<span class="on"></span>' if i==n else '<span></span>' for i in range(1,8))+'</div>'
def ft(n): return f'<div class="ft"><span>@nexaweb_dev</span>{dots(n)}</div>'
def cards(w,f): return f'<div class="cards"><div class="c w"><span class="k">Why it hurts</span>{w}</div><div class="c f"><span class="k">Fix</span>{f}</div></div>'
bar=lambda u:f'<div class="bar"><span class="d"></span><div class="url"><i>{u}</i></div></div>'
nav='<div class="nav"><div class="logo">Harbourline <span>Plumbing</span></div><div class="l"><span>Services</span><span>Areas</span><span>Blog</span><span>Contact</span></div></div>'
S=[]
dim='<span style="background:rgba(255,255,255,.3)"></span>'*6
S.append(f'''<div class="s" id="s1" style="background:var(--navy);color:#fff">
 <div class="photo" style="left:0;right:0;top:0;height:860px"><img src="img/robot.jpg" style="object-position:45% 60%"></div>
 <div style="position:absolute;left:0;right:0;top:0;height:860px;background:linear-gradient(180deg,rgba(21,12,43,.05) 35%,rgba(21,12,43,1) 100%)"></div>
 <div class="h" style="top:640px;font-size:92px;line-height:.99;color:#fff">Your customers can tell <em style="color:var(--lav)">a robot wrote it.</em></div>
 <div style="position:absolute;left:72px;right:90px;top:880px;font:400 31px/1.42 Inter;color:#e6e1f5">5 signs your website was written by AI, why each one costs you trust, and the fix. Made-up plumber, real tips. Swipe →</div>
 <div class="ft" style="color:#b9b1d6"><span>@nexaweb_dev</span><div class="dots"><span class="on" style="background:#fff"></span>{dim}</div></div>
</div>''')
w2=f"Lines like {Q}elevate{Q} and {Q}look no further{Q} are on so many AI-written sites that people skim straight past. And it still hasn't said what you do, or where."
f2=f"Make the first line do the work. {Q}Plumber in Wollongong. Blocked drains, hot water, leaks. Same day.{Q}"
S.append(f'''<div class="s" id="s2">
 <div class="cnt">01 <span>/ 05</span></div>
 <div class="h">It opens with <em>robot words</em></div>
 <div class="br" style="left:80px;right:80px;top:290px;transform:rotate(-1deg)">
  {bar('harbourlineplumbing.com.au')}{nav}
  <div style="position:relative;height:300px"><div class="photo" style="inset:0"><img src="img/tap.jpg" style="object-position:30% 40%"></div>
   <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(8,30,48,.9),rgba(8,30,48,.35) 85%)"></div>
   <div style="position:absolute;left:32px;top:34px;color:#fff;font:700 34px/1.18 'Inter Display';width:600px"><span data-c>In today's fast-paced world,</span><br>look no further.</div>
   <div style="position:absolute;left:32px;top:150px;color:#dce8f0;font:400 21px/1.5 'Fira Sans';width:560px">We elevate your plumbing experience with seamless, tailored solutions.</div>
   <div style="position:absolute;left:32px;top:236px"><span class="btn" style="background:#fff;color:var(--teal)">Unlock the difference</span></div>
  </div>
 </div>
 <div class="note" style="left:560px;top:690px">...but what do you do?</div>
 {cards(w2,f2)}
 {ft(2)}
</div>''')
def box(t,i): return f'<div style="flex:1;border:1px solid #e3e8ec;border-radius:14px;padding:22px 18px;text-align:center"><div style="font-size:34px;color:var(--teal)">{i}</div><div style="font:700 22px \'Inter Display\';margin-top:8px">{t}</div><div class="sm" style="margin-top:6px;line-height:1.4">We are committed to {t.lower()} in everything we do.</div></div>'
boxes=box('Quality','★')+box('Reliability','✓')+box('Excellence','◆')
S.append(f'''<div class="s" id="s3">
 <div class="cnt">02 <span>/ 05</span></div>
 <div class="h">It could be <em>any business</em></div>
 <div class="photo" style="right:0;width:430px;top:270px;height:560px;border-radius:30px 0 0 30px"><img src="img/type.jpg" style="object-position:55% 0%;transform:scale(1.35);transform-origin:55% 0%"></div>
 <div class="br" style="left:70px;width:720px;top:340px;transform:rotate(1deg)">
  {bar('harbourlineplumbing.com.au/about')}
  <div class="site" style="padding:26px 28px 30px">
   <div style="font:700 28px 'Inter Display';text-align:center"><span data-c>Why choose us?</span></div>
   <div style="display:flex;gap:14px;margin-top:24px">{boxes}</div>
  </div>
 </div>
 <div class="note" style="left:560px;top:760px">so does everyone</div>
 {cards("Every competitor claims the same three words. So they don't help anyone pick you, and they read like a template.","Swap claims for proof. Your licence number, years in the area, a real job photo with the suburb on it.")}
 {ft(3)}
</div>''')
S.append(f'''<div class="s" id="s4">
 <div class="cnt">03 <span>/ 05</span></div>
 <div class="h">Facts <em>nobody checked</em></div>
 <div class="photo" style="left:56px;right:56px;top:270px;height:560px;border-radius:30px"><img src="img/desk.jpg" style="object-position:50% 50%"></div>
 <div style="position:absolute;left:56px;right:56px;top:270px;height:560px;border-radius:30px;background:rgba(21,12,43,.3)"></div>
 <div class="br" style="left:120px;right:120px;top:350px;transform:rotate(-1.2deg)">
  {bar('harbourlineplumbing.com.au/about')}
  <div class="site" style="padding:30px 34px 36px">
   <div style="font:600 15px 'Fira Sans';letter-spacing:.12em;color:#8a9493">ABOUT US</div>
   <div style="font:700 32px/1.75 'Inter Display';margin-top:12px"><span data-c>Award-winning</span> plumbers,<br>serving all of Sydney <span data-c>since 1998</span>.<br>Available <span data-c>24/7</span>.</div>
  </div>
 </div>
 <div class="note" style="left:560px;top:740px">we started in 2016</div>
 {cards("AI fills gaps with confident guesses. Customers believe what your site says, and under Australian Consumer Law you're responsible for it, whoever wrote it.","Read every claim, number and promise before it goes live. If it isn't true, delete it.")}
 {ft(4)}
</div>''')
w5=f"In 2024 a Canadian tribunal made Air Canada pay up after its website chatbot gave a customer wrong refund advice. {Q}The bot said it{Q} wasn't an excuse."
S.append(f'''<div class="s" id="s5">
 <div class="cnt">04 <span>/ 05</span></div>
 <div class="h" style="font-size:64px">A chatbot that <em>makes stuff up</em></div>
 <div class="photo" style="left:0;width:400px;top:270px;height:580px;border-radius:0 30px 30px 0"><img src="img/phone.jpg" style="object-position:50% 40%"></div>
 <div class="br" style="left:300px;width:670px;top:320px;transform:rotate(1.2deg)">
  <div style="height:64px;display:flex;align-items:center;gap:14px;padding:0 24px;background:var(--teal);color:#fff;font:600 21px 'Fira Sans'"><span style="width:14px;height:14px;border-radius:50%;background:#5be38b"></span>Harbourline Assistant</div>
  <div style="padding:10px 24px 28px">
   <div class="bub u">Do you do pensioner discounts?</div>
   <div class="bub b" style="padding:22px 26px"><span data-c style="white-space:nowrap">Yes! 20% off every job</span><br>for pensioners. Just mention it when you book.</div>
  </div>
 </div>
 <div class="note" style="left:640px;top:720px">we do??</div>
 {cards(w5,"Let a bot answer only from your real FAQs and prices. Anything else goes to a human.")}
 {ft(5)}
</div>''')
posts=[("The Ultimate Guide to Blocked Drains","3 Nov"),("The Ultimate Guide to Leaking Taps","3 Nov"),("Unlocking the Secrets of Hot Water","4 Nov"),("Navigating the World of Gutters","4 Nov"),("The Ultimate Guide to Toilets","5 Nov")]
pl=''.join(f'<div class="post">{t}<span>{d}</span></div>' for t,d in posts)
S.append(f'''<div class="s" id="s6">
 <div class="cnt">05 <span>/ 05</span></div>
 <div class="h">40 blog posts <em>in one week</em></div>
 <div class="br" style="left:80px;right:80px;top:290px;transform:rotate(-1deg)">
  {bar('harbourlineplumbing.com.au/blog')}{nav}
  <div class="site" style="padding:16px 30px 20px">{pl}<div style="padding-top:14px;font:500 18px 'Fira Sans';color:var(--teal)"><span data-c>Page 1 of 8</span></div></div>
 </div>
 <div class="note" style="left:600px;top:745px">same post, 40 times</div>
 {cards("Google treats churning out pages mainly to rank, with little real help in them, as spam. However they're made. And readers can smell filler.","Fewer posts. Answer the questions customers actually ask you, using your own jobs and photos.")}
 {ft(6)}
</div>''')
rows=["First line says what you do and where?","Proof instead of buzzwords?","Every fact and promise checked?","Chatbot sticks to real answers?","Fewer, more useful blog posts?"]
rh=''.join(f'<div class="row"><b>{i+1}</b><div>{t}</div></div>' for i,t in enumerate(rows))
S.append(f'''<div class="s" id="s7">
 <div class="photo" style="left:40px;right:40px;top:40px;height:330px;border-radius:30px"><img src="img/notes.jpg" style="object-position:50% 60%"></div>
 <div class="h" style="top:410px;font-size:66px">AI for the <em>first draft.</em> You for the last.</div>
 <div style="position:absolute;left:72px;right:72px;top:600px;display:flex;flex-direction:column;gap:12px">{rh}</div>
 <div style="position:absolute;left:72px;right:72px;top:1120px;font:400 29px/1.45 Inter;color:#2a2540">Save this for your next website update. Follow <b style="color:var(--ind)">@nexaweb_dev</b> for more like this.</div>
 {ft(7)}
</div>''')
script=src[src.index('<script>'):]
open('slides.html','w').write(css+'</style></head><body>\n'+'\n\n'.join(S)+'\n'+script)
