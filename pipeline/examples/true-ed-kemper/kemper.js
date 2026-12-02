// ===== Ed Kemper: "Big Ed" drank with the police hunting the Co-ed Killer. True case; drawn props + pure silhouettes, no faces =====
function kLbl(c, s, x, y, size, col, a){ if (a <= 0) return; c.save(); c.globalAlpha = Math.min(a, 1); c.font = `${size}px Anton`; const w = c.measureText(s).width + 60; c.fillStyle = 'rgba(0,0,0,.78)'; c.fillRect(x - w/2, y - size*.75, w, size*1.5); c.shadowColor = col; c.shadowBlur = 24; text(c, s, x, y + 2, size, 'Anton', col); c.restore(); }
function kTall(c, x, footY, h, a = 1){ // pure black back-view silhouette of a very tall man
  if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = '#050505'; const s = h/700; c.translate(x, footY); c.scale(s, s);
  c.beginPath(); c.ellipse(0, -640, 48, 58, 0, 0, 7); c.fill();                         // head
  c.fillRect(-26, -590, 52, 40);                                                         // neck
  c.beginPath(); c.moveTo(-120, -555); c.quadraticCurveTo(0, -585, 120, -555); c.lineTo(132, -300); c.lineTo(104, -290); c.lineTo(96, -330); c.lineTo(80, -300);
  c.lineTo(78, 0); c.lineTo(18, 0); c.lineTo(4, -270); c.lineTo(-4, -270); c.lineTo(-18, 0); c.lineTo(-78, 0); c.lineTo(-80, -300); c.lineTo(-96, -330); c.lineTo(-104, -290); c.lineTo(-132, -300); c.closePath(); c.fill();
  c.restore();
}
function kCap(c, x, y, s){ // police peaked cap lying on the counter
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#121a2a'; c.beginPath(); c.ellipse(0, -30, 95, 40, 0, Math.PI, 0); c.fill(); c.fillRect(-95, -32, 190, 30);
  c.fillStyle = '#05070c'; c.beginPath(); c.ellipse(40, 2, 80, 16, .05, 0, 7); c.fill();      // visor
  c.fillStyle = '#c9a646'; c.beginPath(); for (let i = 0; i < 10; i++){ const r = i%2 ? 9 : 20, a = -Math.PI/2 + i*Math.PI/5; c.lineTo(Math.cos(a)*r, -40 + Math.sin(a)*r); } c.fill();
  c.restore();
}
function kBeer(c, x, y, s){ c.save(); c.translate(x, y); c.scale(s, s);
  const g = c.createLinearGradient(0, -110, 0, 0); g.addColorStop(0, '#f0d27a'); g.addColorStop(1, '#b07818'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-34, -110); c.lineTo(34, -110); c.lineTo(28, 0); c.lineTo(-28, 0); c.fill();
  c.fillStyle = '#f6f1e2'; c.fillRect(-36, -126, 72, 20); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 3; c.strokeRect(-36, -126, 72, 126); c.restore(); }
function kBarRoom(c){
  bg(c, '#2a1d14', '#0b0705');
  // back shelves with bottles
  const r = R(44);
  for (let row = 0; row < 3; row++){ const y = 420 + row*150; c.fillStyle = '#3a2716'; c.fillRect(60, y + 90, 960, 14);
    for (let x = 90; x < 1000; x += 46 + r()*20){ const h = 60 + r()*30; c.fillStyle = ['#3d5a35','#6b3a1d','#2b3d55','#7a5a22','#4a2430'][Math.floor(r()*5)]; c.fillRect(x, y + 90 - h, 26, h); c.fillRect(x + 8, y + 90 - h - 22, 10, 24); } }
  const g = c.createRadialGradient(540, 380, 20, 540, 600, 700); g.addColorStop(0, 'rgba(255,190,110,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // neon BAR sign
  // counter
  c.fillStyle = '#4a2c16'; c.fillRect(0, 930, W, 50); c.fillStyle = '#2a170b'; c.fillRect(0, 980, W, 300);
  c.fillStyle = 'rgba(255,220,160,.12)'; c.fillRect(0, 930, W, 8);
}
SC.kbar = (c, p, lt, d) => {
  kBarRoom(c);
  kBeer(c, 170, 930, 1); kBeer(c, 330, 930, .95); kBeer(c, 600, 930, 1);
  kCap(c, 250, 925, .9); kCap(c, 470, 928, .85);
  if (p.ed !== false) kTall(c, 770, 1250, 960, 1);        // Big Ed at the end of the bar (towers over the counter)
  if (p.box){ const a = ease((lt - (p.boxAt ?? .3)*d)/.25); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = `rgba(255,59,48,${.6 + .4*Math.sin(lt*7)})`; c.lineWidth = 7; c.strokeRect(640, 270, 260, 990); c.restore(); } }
  if (p.ruler){ const a = ease((lt - (p.rulerAt ?? .15)*d)/.3); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#ffd34a'; c.lineWidth = 5; c.beginPath(); c.moveTo(925, 290); c.lineTo(925, 1250); c.stroke();
    for (let y = 290; y <= 1250; y += 48){ c.beginPath(); c.moveTo(910, y); c.lineTo(925, y); c.stroke(); } c.restore(); kLbl(c, "6' 9\"", 400, 560, 80, '#ffd34a', a); } }
  if (p.label) kLbl(c, p.label, p.lx || 540, p.ly || 1120, p.ls || 70, p.labelCol || '#ff3b30', ease((lt - (p.labelAt ?? .4)*d)/.25));
  if (p.label2) kLbl(c, p.label2, 540, 680, 62, '#f1efe8', ease((lt - (p.label2At ?? .5)*d)/.25));
  if (p.stampTxt) stamp(c, p.stampTxt, 540, p.stampY || 700, ease((lt - (p.stampAt ?? .6)*d)/.18), p.stampSize || 96, -.1);
  if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
  if (p.follow) followBox(c, lt, d);
};
SC.kmap = (c, p, lt, d) => { // stylised California coast, pin on Santa Cruz
  bg(c, '#0d1f2c', '#06101a');
  c.fillStyle = '#25331f'; c.beginPath(); c.moveTo(420, 260); c.lineTo(1080, 260); c.lineTo(1080, 1300); c.lineTo(860, 1300); c.bezierCurveTo(760, 1150, 700, 1020, 640, 940);
  c.bezierCurveTo(600, 880, 520, 860, 470, 800); c.bezierCurveTo(430, 740, 470, 700, 440, 640); c.bezierCurveTo(400, 560, 380, 420, 420, 260); c.fill();
  c.strokeStyle = 'rgba(160,220,200,.35)'; c.lineWidth = 3; c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.06)'; c.lineWidth = 2; for (let x = 0; x < W; x += 90){ c.beginPath(); c.moveTo(x, 260); c.lineTo(x, 1300); c.stroke(); } for (let y = 260; y < 1300; y += 90){ c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  text(c, 'PACIFIC OCEAN', 230, 1100, 40, 'VT', 'rgba(160,210,230,.55)');
  const a = ease((lt - .15*d)/.25), x = 560, y = 880;
  if (a > 0){ c.save(); c.globalAlpha = a; c.fillStyle = '#ff3b30'; c.beginPath(); c.arc(x, y - 60*a, 26, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - 20, y - 50*a); c.lineTo(x + 20, y - 50*a); c.lineTo(x, y); c.fill();
    c.strokeStyle = `rgba(255,59,48,${.5 + .5*Math.sin(lt*6)})`; c.lineWidth = 4; c.beginPath(); c.arc(x, y, 40 + 20*Math.sin(lt*3), 0, 7); c.stroke(); c.restore(); }
  kLbl(c, 'SANTA CRUZ, CA', 650, 760, 56, '#f1efe8', a);
  if (p.big) kLbl(c, p.big, 540, 520, 120, '#ff3b30', ease((lt - (p.bigAt ?? .4)*d)/.25));
  if (p.label) kLbl(c, p.label, 540, 1170, 58, '#ff3b30', ease((lt - (p.labelAt ?? .6)*d)/.25));
  if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
};
SC.kfile = (c, p, lt, d) => { // manila case folder with a big title
  desk(c);
  c.save(); c.translate(540, 780); c.rotate(-.03);
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40; c.fillStyle = '#c9a86a'; c.fillRect(-390, -380, 780, 760); c.shadowBlur = 0;
  c.fillStyle = '#b8955a'; c.fillRect(-390, -430, 260, 60);
  c.fillStyle = '#efe7d2'; c.fillRect(-310, -310, 620, 110); text(c, p.head || 'CASE FILE', 0, -254, 58, 'Type', '#2a2218');
  c.fillStyle = 'rgba(40,30,20,.5)'; for (let i = 0; i < 3; i++) c.fillRect(-290, -150 + i*42, 460 - i*70, 12);
  c.restore();
  if (p.big){ const a = ease((lt - (p.bigAt ?? .3)*d)/.3); c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,.82)'; c.fillRect(110, 760, 860, 250); c.shadowColor = '#ff2a20'; c.shadowBlur = 40; text(c, p.big, 540, 890, p.bigSize || 120, 'Anton', '#ff3b30'); c.restore(); }
  if (p.stampTxt) stamp(c, p.stampTxt, 540, 1120, ease((lt - (p.stampAt ?? .6)*d)/.18), 80, -.08);
  if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
};
function kBooth(c, lt, p){ // roadside payphone booth at night
  bg(c, '#0c1018', '#040508');
  c.fillStyle = '#15181d'; c.fillRect(0, 1130, W, 200);                     // pavement
  c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(0, 1130, W, 4);
  const g = c.createRadialGradient(540, 520, 20, 540, 700, 560); g.addColorStop(0, 'rgba(210,235,255,.38)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // booth frame
  c.fillStyle = '#7d8a96'; c.fillRect(330, 380, 420, 760); c.fillStyle = 'rgba(170,200,220,.16)'; c.fillRect(350, 470, 380, 660);
  c.fillStyle = '#d9e4ee'; c.fillRect(330, 380, 420, 80); text(c, 'TELEPHONE', 540, 422, 52, 'Anton', '#1a2a3a');
  c.fillStyle = '#7d8a96'; c.fillRect(536, 470, 8, 660);
  // phone unit on the back wall
  c.fillStyle = '#2b2f35'; c.fillRect(420, 560, 130, 200); c.fillStyle = '#9aa3ab'; for (let i = 0; i < 12; i++) c.fillRect(440 + (i%3)*32, 620 + Math.floor(i/3)*30, 20, 18);
  if (p.hang){ c.strokeStyle = '#111'; c.lineWidth = 6; c.beginPath(); c.moveTo(430, 700); c.bezierCurveTo(400, 820, 470, 880, 440 + 20*Math.sin(lt*2), 940); c.stroke(); c.fillStyle = '#111'; c.save(); c.translate(440 + 20*Math.sin(lt*2), 960); c.rotate(.3*Math.sin(lt*2)); c.fillRect(-18, -40, 36, 90); c.restore(); }
  else { c.fillStyle = '#111'; c.fillRect(560, 570, 26, 150); }
}
SC.kbooth = (c, p, lt, d) => {
  kBooth(c, lt, p);
  if (p.ed) kTall(c, 640, 1130, 620, 1);                                       // standing inside, waiting
  if (p.lights){ const k = ease((lt - (p.lightsAt ?? .45)*d)/.3); if (k > 0){ const on = Math.floor(lt*6)%2; const gr = c.createRadialGradient(on ? 120 : 960, 1000, 10, on ? 120 : 960, 1000, 520); gr.addColorStop(0, on ? `rgba(255,40,40,${.55*k})` : `rgba(40,90,255,${.55*k})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, W, H); } }
  if (p.label) kLbl(c, p.label, 540, p.ly || 1210, p.ls || 60, p.labelCol || '#ff3b30', ease((lt - (p.labelAt ?? .5)*d)/.25));
  if (p.stampTxt) stamp(c, p.stampTxt, 540, 760, ease((lt - (p.stampAt ?? .6)*d)/.18), 96, -.1);
  if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
};
function kDeskPhone(c, x, y, ring, lt){ c.save(); c.translate(x + (ring ? 5*Math.sin(lt*60) : 0), y);
  c.fillStyle = '#151515'; c.beginPath(); c.moveTo(-170, 80); c.lineTo(170, 80); c.lineTo(130, -60); c.lineTo(-130, -60); c.fill();
  c.fillStyle = '#222'; c.beginPath(); c.arc(0, 10, 62, 0, 7); c.fill(); c.fillStyle = '#d8d0bc'; c.beginPath(); c.arc(0, 10, 24, 0, 7); c.fill();
  c.fillStyle = '#0d0d0d'; c.beginPath(); c.roundRect(-200, -120, 400, 60, 30); c.fill();
  c.restore();
  if (ring){ c.save(); c.strokeStyle = `rgba(255,220,120,${.5 + .5*Math.sin(lt*12)})`; c.lineWidth = 6; for (const s of [-1, 1]) for (let k = 0; k < 3; k++){ c.beginPath(); c.arc(x + s*230, y - 40, 30 + k*28, s > 0 ? -.7 : Math.PI - .7, s > 0 ? .7 : Math.PI + .7); c.stroke(); } c.restore(); }
}
SC.kcall = (c, p, lt, d) => { // police desk, phone ringing, incoming-call log
  desk(c);
  c.fillStyle = '#e9e2cc'; c.save(); c.translate(300, 1020); c.rotate(-.06); c.fillRect(-150, -90, 300, 180); c.fillStyle = 'rgba(40,40,40,.5)'; for (let i = 0; i < 5; i++) c.fillRect(-120, -60 + i*28, 220 - i*20, 8); c.restore();
  kDeskPhone(c, 600, 960, p.ring !== false, lt);
  const lines = p.log || [];
  lines.forEach((s, i) => { const a = ease((lt - ((p.logAt ?? .1) + i*(p.logStep ?? .2))*d)/.2); if (a <= 0) return;
    c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,.8)'; c.fillRect(140, 440 + i*100, 800, 84); text(c, s, 540, 484 + i*100, 52, 'VT', i === lines.length - 1 && p.lastRed ? '#ff3b30' : '#9ff5c8'); c.restore(); });
  if (p.stampTxt) stamp(c, p.stampTxt, 540, p.stampY || 760, ease((lt - (p.stampAt ?? .6)*d)/.18), p.stampSize || 110, -.1);
  if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
};
SC.kprison = (c, p, lt, d) => {
  bg(c, '#1c2024', '#07080a');
  const g = c.createRadialGradient(540, 560, 20, 540, 700, 640); g.addColorStop(0, 'rgba(230,230,210,.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#2f3338'; c.fillRect(160, 1000, 520, 80); c.fillRect(180, 1080, 30, 150); c.fillRect(630, 1080, 30, 150);
  kTall(c, 820, 1150, 640, .9);
  c.fillStyle = '#16181b'; for (let x = 40; x < W; x += 110) c.fillRect(x, 260, 28, 1040); c.fillRect(0, 380, W, 26); c.fillRect(0, 1220, W, 26);
  if (p.big) kLbl(c, p.big, 540, 640, 110, '#ff3b30', ease((lt - (p.bigAt ?? .1)*d)/.3));
  if (p.big2) kLbl(c, p.big2, 540, 820, 80, '#f1efe8', ease((lt - (p.big2At ?? .5)*d)/.3));
  if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
};
