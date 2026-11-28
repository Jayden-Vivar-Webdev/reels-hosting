// ===== The Bunny Man (Fairfax County, Virginia, 1970). Documented incidents; drawn props and a faceless costume silhouette only =====
function lbl(c, s, x, y, size, col, a = 1){ if (a <= 0) return; c.save(); c.globalAlpha = a; c.font = `${size}px Anton`; const w = c.measureText(s).width + 36; c.fillStyle = 'rgba(0,0,0,.72)'; c.fillRect(x - w/2, y - size*.68, w, size*1.3); text(c, s, x, y, size, 'Anton', col); c.restore(); }
function bTag(c, p, lt, d){ if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9'); }
function bLab(c, p, lt, d){ if (p.label) lbl(c, p.label, 540, p.labelY || 470, p.labelSize || 64, p.labelCol || '#ff3b30', ease((lt - (p.labelAt ?? .4)*d)/.25)); }
function bBig(c, p, lt, d){ if (!p.big) return; const a = ease((lt - (p.bigAt ?? .5)*d)/.3); if (a <= 0) return; const y = p.bigY || 520;
  c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,.82)'; c.fillRect(110, y - 95, 860, p.big2 ? 260 : 190); c.shadowColor = '#ff2a20'; c.shadowBlur = 40;
  text(c, p.big, 540, y, p.bigSize || 130, 'Anton', '#ff3b30'); c.shadowBlur = 0; if (p.big2) text(c, p.big2, 540, y + 115, 54, 'Anton', '#f1efe8'); c.restore(); }
function bNight(c){ bg(c, '#16202c', '#05070a'); const r = R(3); c.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 50; i++) c.fillRect(r()*W, 360 + r()*360, 2, 2);
  c.fillStyle = 'rgba(230,235,255,.85)'; c.beginPath(); c.arc(880, 640, 34, 0, 7); c.fill(); c.fillStyle = '#16202c'; c.beginPath(); c.arc(867, 631, 31, 0, 7); c.fill(); }
function bTrees(c, y0, col, seed, n = 14){ const r = R(seed); c.fillStyle = col; for (let i = 0; i < n; i++){ const x = i*(W/(n-1)) + (r()-.5)*40, h = 220 + r()*260, w = 70 + r()*60;
  c.beginPath(); c.moveTo(x - w, y0); c.lineTo(x, y0 - h); c.lineTo(x + w, y0); c.closePath(); c.fill(); c.fillRect(x - 8, y0 - 10, 16, 30); } }
// faceless rabbit-costume figure; x = centre, y = feet, s = scale (~620 px tall at s=1)
function bunny(c, x, y, s, o = {}){ c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha *= (o.a ?? 1);
  const suit = o.gray ? '#a8a49c' : '#e9e7e0', shade = o.gray ? '#6e6a63' : '#b9b6ad';
  // ears (long, slightly bent)
  c.fillStyle = suit; c.save(); c.translate(-34, -520); c.rotate(-.12); c.beginPath(); c.ellipse(0, -110, 26, 120, 0, 0, 7); c.fill(); c.fillStyle = o.gray ? '#8f6f6a' : '#d9b3ad'; c.beginPath(); c.ellipse(0, -105, 11, 92, 0, 0, 7); c.fill(); c.restore();
  c.fillStyle = suit; c.save(); c.translate(34, -520); c.rotate(.28); c.beginPath(); c.ellipse(0, -100, 26, 112, 0, 0, 7); c.fill(); c.fillStyle = o.gray ? '#8f6f6a' : '#d9b3ad'; c.beginPath(); c.ellipse(0, -95, 11, 86, 0, 0, 7); c.fill(); c.restore();
  // hood/head with a dark empty face opening (no features)
  c.fillStyle = suit; c.beginPath(); c.ellipse(0, -480, 78, 86, 0, 0, 7); c.fill();
  c.fillStyle = '#07080a'; c.beginPath(); c.ellipse(0, -468, 46, 54, 0, 0, 7); c.fill();
  // body
  c.fillStyle = suit; c.beginPath(); c.moveTo(-110, -360); c.quadraticCurveTo(-125, -390, -60, -400); c.lineTo(60, -400); c.quadraticCurveTo(125, -390, 110, -360);
  c.lineTo(100, -120); c.lineTo(-100, -120); c.closePath(); c.fill();
  c.fillStyle = shade; c.fillRect(-100, -150, 200, 30);
  // legs
  c.fillStyle = suit; c.fillRect(-90, -125, 76, 125); c.fillRect(14, -125, 76, 125); c.fillStyle = shade; c.fillRect(-96, -18, 88, 18); c.fillRect(8, -18, 88, 18);
  if (o.fur){ const r = R(5); c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 3; for (let i = 0; i < 90; i++){ const px = (r()-.5)*200, py = -400 + r()*390; c.beginPath(); c.moveTo(px, py); c.lineTo(px + 6, py + 12); c.stroke(); } }
  // left arm down
  c.fillStyle = suit; c.save(); c.translate(-108, -370); c.rotate(.18); c.fillRect(-26, 0, 52, 210); c.restore();
  // right arm holding a tool (hatchet / long axe), raised by o.raise 0..1
  const ang = -0.25 - (o.raise || 0)*2.1;
  c.save(); c.translate(108, -370); c.rotate(ang); c.fillStyle = suit; c.fillRect(-26, 0, 52, 210);
  if (o.tool){ const L = o.tool === 'axe' ? 330 : 190; c.translate(0, 205); c.rotate(-1.35);
    c.fillStyle = '#7a5434'; c.fillRect(-9, -20, 18, L); c.fillStyle = '#8a9096'; c.beginPath(); c.moveTo(-9, L - 40); c.lineTo(-70, L - 70); c.lineTo(-74, L + 10); c.lineTo(-9, L - 2); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-72, L - 62, 6, 64); }
  c.restore();
  c.restore(); }
function bCar(c, x, y, s, o = {}){ c.save(); c.translate(x, y); c.scale(s, s); // side view 1960s sedan, y = ground
  c.fillStyle = 'rgba(0,0,0,.5)'; c.beginPath(); c.ellipse(0, 0, 380, 26, 0, 0, 7); c.fill();
  c.fillStyle = '#3c4654'; c.beginPath(); c.moveTo(-380, -40); c.lineTo(-370, -130); c.lineTo(-200, -150); c.lineTo(-120, -250); c.lineTo(150, -250); c.lineTo(240, -150); c.lineTo(370, -135); c.lineTo(385, -40); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-370, -125, 740, 8);
  // windows
  c.fillStyle = '#0d1219'; c.beginPath(); c.moveTo(-180, -155); c.lineTo(-110, -235); c.lineTo(10, -235); c.lineTo(10, -155); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(30, -155); c.lineTo(30, -235); c.lineTo(140, -235); c.lineTo(215, -155); c.closePath(); c.fill();
  if (o.people){ c.fillStyle = '#05070a'; c.beginPath(); c.arc(-60, -185, 30, 0, 7); c.arc(90, -183, 28, 0, 7); c.fill(); }
  if (o.smash){ const a = o.smash; c.strokeStyle = `rgba(230,240,255,${.85*a})`; c.lineWidth = 3; const r = R(21);
    for (let k = 0; k < 12; k++){ const an = r()*6.28, l = 40 + r()*70; c.beginPath(); c.moveTo(120, -195); c.lineTo(120 + Math.cos(an)*l*a, -195 + Math.sin(an)*l*.6*a); c.stroke(); }
    c.fillStyle = `rgba(230,240,255,${.7*a})`; for (let k = 0; k < 20; k++) c.fillRect(120 + (r()-.5)*160*a, -190 + r()*60*a, 4, 4); }
  // wheels
  c.fillStyle = '#0a0b0d'; for (const wx of [-240, 240]){ c.beginPath(); c.arc(wx, -30, 62, 0, 7); c.fill(); c.fillStyle = '#5a6068'; c.beginPath(); c.arc(wx, -30, 24, 0, 7); c.fill(); c.fillStyle = '#0a0b0d'; }
  if (o.lights){ c.fillStyle = '#ff2a20'; c.shadowColor = '#ff2a20'; c.shadowBlur = 30; c.fillRect(-384, -110, 16, 30); c.shadowBlur = 0; }
  c.restore(); }
SC.bcar = (c, p, lt, d) => { // car parked in a dark field off Guinea Road
  bNight(c); bTrees(c, 980, '#0b1016', 7); c.fillStyle = '#0d120e'; c.fillRect(0, 980, W, 420);
  const r = R(8); c.strokeStyle = 'rgba(120,140,110,.18)'; c.lineWidth = 3; for (let i = 0; i < 120; i++){ const x = r()*W, y = 990 + r()*300; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 4, y - 18); c.stroke(); }
  const fig = p.fig ? ease((lt - (p.figAt ?? .25)*d)/(.3*d)) : 0;
  const sm = p.smash ? ease((lt - (p.smashAt ?? .45)*d)/.12) : (p.broken ? 1 : 0);
  bCar(c, 390, 1160, .88, {people: p.people, smash: sm, lights: p.lights});
  if (fig > 0) bunny(c, 760, 1185, .74, {a: fig, tool: sm > 0 ? null : p.tool, raise: p.smash ? (sm > 0 ? .2 : .9*ease(lt/(.4*d))) : 0});
  if (sm > 0 && sm < 1){ c.fillStyle = `rgba(255,255,255,${.35*(1-sm)})`; c.fillRect(0, 0, W, H); }
  bLab(c, p, lt, d); bBig(c, p, lt, d); bTag(c, p, lt, d);
  if (p.follow) followBox(c, lt, d);
};
SC.broad = (c, p, lt, d) => { // two-lane country road at night with a green street sign
  bNight(c); bTrees(c, 900, '#0b1016', 11, 10);
  c.fillStyle = '#101418'; c.beginPath(); c.moveTo(420, 900); c.lineTo(660, 900); c.lineTo(1080, 1400); c.lineTo(0, 1400); c.closePath(); c.fill();
  c.fillStyle = '#0c110d'; c.beginPath(); c.moveTo(0, 900); c.lineTo(420, 900); c.lineTo(0, 1400); c.closePath(); c.fill(); c.beginPath(); c.moveTo(660, 900); c.lineTo(1080, 900); c.lineTo(1080, 1400); c.closePath(); c.fill();
  c.fillStyle = 'rgba(230,200,90,.8)'; for (let k = 0; k < 6; k++){ const t0 = ((k/6) + lt*.15) % 1, y = 905 + t0*t0*500, w = 4 + t0*14; c.fillRect(540 - w/2, y, w, 10 + t0*60); }
  c.fillStyle = '#5f6468'; c.fillRect(250, 640, 12, 400);
  c.fillStyle = '#1f6b3a'; c.fillRect(90, 600, 340, 90); c.strokeStyle = '#e8eee8'; c.lineWidth = 4; c.strokeRect(98, 608, 324, 74); text(c, 'GUINEA RD', 260, 647, 54, 'Anton', '#f2f5f2');
  if (p.clock){ const a = ease((lt - .2)/.3); c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,.78)'; c.fillRect(560, 560, 420, 150); c.shadowColor = '#ff2a20'; c.shadowBlur = 30; text(c, p.clock, 770, 637, 96, 'VT', '#ff3b30'); c.restore(); }
  bLab(c, p, lt, d); bBig(c, p, lt, d); bTag(c, p, lt, d);
  if (p.follow) followBox(c, lt, d);
};
SC.bfig = (c, p, lt, d) => { // close: the costume in the dark, slowly closer
  bg(c, p.gray ? '#1d1c1a' : '#141a22', '#040506'); bTrees(c, 1250, '#090c10', 13, 9);
  const g = c.createRadialGradient(540, 760, 40, 540, 760, 520); g.addColorStop(0, 'rgba(220,225,235,.16)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const s = 1.0 + .08*ease(lt/d);
  bunny(c, 540, 1290, s, {gray: p.gray, fur: p.gray, tool: p.tool, raise: p.raise ? .5 + .4*Math.sin(lt*3) : 0});
  bLab(c, p, lt, d); bBig(c, p, lt, d); bTag(c, p, lt, d);
};
SC.bhouse = (c, p, lt, d) => { // unfinished house: bare wooden frame, porch post, flashlight beam
  bNight(c); bTrees(c, 1000, '#0b1016', 17, 12); c.fillStyle = '#121310'; c.fillRect(0, 1000, W, 400);
  c.fillStyle = '#6b5236'; const X0 = 140, X1 = 940, Y0 = 640, Y1 = 1060;
  for (let x = X0; x <= X1; x += 80) c.fillRect(x, Y0, 16, Y1 - Y0);
  c.fillRect(X0, Y0, X1 - X0 + 16, 16); c.fillRect(X0, Y1 - 16, X1 - X0 + 16, 16); c.fillRect(X0, 850, X1 - X0 + 16, 12);
  c.strokeStyle = '#6b5236'; c.lineWidth = 16; c.beginPath(); c.moveTo(X0 - 30, Y0 + 10); c.lineTo(540, 450); c.lineTo(X1 + 46, Y0 + 10); c.stroke();
  for (let x = 220; x < 880; x += 80){ c.lineWidth = 10; c.beginPath(); c.moveTo(x, Y0); c.lineTo(540 + (x - 540)*.0, Y0 - (1 - Math.abs(x - 540)/400)*190); c.stroke(); }
  // porch deck + post
  c.fillStyle = '#4e3b27'; c.fillRect(200, 1060, 700, 30); c.fillStyle = '#7d6142'; c.fillRect(330, 760, 30, 300);
  const cuts = p.cuts ? Math.floor(8*ease((lt - .15*d)/(.7*d))) : (p.cutsDone ? 8 : 0);
  c.fillStyle = '#e8d3a8'; for (let k = 0; k < cuts; k++) c.fillRect(326, 860 + k*22, 22, 7);
  if (p.fig) bunny(c, 500, 1090, .62, {gray: true, fur: true, tool: 'axe', raise: p.cuts ? (.5 + .5*Math.sin(lt*7)) : .3});
  if (p.beam){ c.save(); c.globalCompositeOperation = 'lighter'; const gg = c.createLinearGradient(1080, 1200, 520, 900); gg.addColorStop(0, 'rgba(255,240,190,.35)'); gg.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = gg;
    c.beginPath(); c.moveTo(1080, 1180); c.lineTo(380 + Math.sin(lt*1.3)*40, 760); c.lineTo(520 + Math.sin(lt*1.3)*40, 1180); c.closePath(); c.fill(); c.restore(); }
  bLab(c, p, lt, d); bBig(c, p, lt, d); bTag(c, p, lt, d);
};
SC.bwoods = (c, p, lt, d) => { // figure running into the trees
  bNight(c); { const g = c.createRadialGradient(540, 1000, 40, 540, 1000, 600); g.addColorStop(0, 'rgba(200,210,230,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); } bTrees(c, 1080, '#1a2430', 23, 9); bTrees(c, 1180, '#10161e', 29, 7); c.fillStyle = '#0a0d0b'; c.fillRect(0, 1180, W, 300);
  const k = ease(lt/(.85*d)); bunny(c, 240 + k*300, 1220 - k*40, .7 - k*.2, {gray: true, fur: true, tool: 'axe', a: 1 - k*.6, raise: .2});
  bTrees(c, 1260, '#050709', 31, 5);
  bLab(c, p, lt, d); bBig(c, p, lt, d); bTag(c, p, lt, d);
};
SC.bbridge = (c, p, lt, d) => { // concrete railroad overpass over a dark road (the legend's 'Bunny Man Bridge')
  bNight(c); bTrees(c, 760, '#0b1016', 41, 12);
  c.fillStyle = '#3d4044'; c.fillRect(0, 600, W, 170); c.fillStyle = '#2c2f33'; c.fillRect(0, 600, W, 24);
  c.fillStyle = '#000'; c.beginPath(); c.moveTo(330, 1180); c.lineTo(330, 900); c.quadraticCurveTo(540, 700, 750, 900); c.lineTo(750, 1180); c.closePath(); c.fill();
  c.fillStyle = '#34373b'; c.fillRect(0, 770, 330, 410); c.fillRect(750, 770, 330, 410);
  c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 3; for (let y = 800; y < 1180; y += 50){ c.beginPath(); c.moveTo(0, y); c.lineTo(330, y); c.moveTo(750, y); c.lineTo(W, y); c.stroke(); }
  c.fillStyle = '#5a3c2a'; for (let x = 20; x < W; x += 60) c.fillRect(x, 585, 30, 15); c.fillStyle = '#9aa0a6'; c.fillRect(0, 578, W, 6);
  c.fillStyle = '#0c0f0d'; c.fillRect(0, 1180, W, 220); c.fillStyle = '#151a1c'; c.beginPath(); c.moveTo(380, 1180); c.lineTo(700, 1180); c.lineTo(900, 1400); c.lineTo(180, 1400); c.closePath(); c.fill();
  if (p.stampTxt) stamp(c, p.stampTxt, 540, p.stampY || 1010, ease((lt - (p.stampAt ?? .6)*d)/.18), p.stampSize || 110, -.1);
  bLab(c, p, lt, d); bBig(c, p, lt, d); bTag(c, p, lt, d);
  if (p.follow) followBox(c, lt, d);
};
SC.bfile = (c, p, lt, d) => { // police case folder
  desk(c);
  c.save(); c.translate(540, 800); c.rotate(-.03);
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40; c.fillStyle = '#c9a86a'; c.fillRect(-380, -330, 760, 680); c.shadowBlur = 0;
  c.fillStyle = '#b8955a'; c.fillRect(-380, -380, 260, 60); text(c, 'CASE FILE', -250, -350, 34, 'Type', '#3a2c16');
  c.fillStyle = '#f1ead8'; c.fillRect(-330, -280, 660, 580);
  text(c, 'FAIRFAX COUNTY POLICE', 0, -230, 40, 'Type', '#2a2218'); c.fillStyle = '#c4161c'; c.fillRect(-290, -200, 580, 4);
  const rows = p.rows || [];
  rows.forEach(([k, v, col], i) => { const a = ease((lt - (.12 + i*.16)*d)/.2); if (a <= 0) return; c.save(); c.globalAlpha = a;
    text(c, k, -280, -130 + i*95, 40, 'Type', '#2a2218', 'left'); text(c, v, 280, -130 + i*95, 44, 'Anton', col || '#111', 'right'); c.restore(); });
  c.restore();
  if (p.stampTxt) stamp(c, p.stampTxt, 540, p.stampY || 1060, ease((lt - (p.stampAt ?? .6)*d)/.18), p.stampSize || 100, -.1);
  bLab(c, p, lt, d); bTag(c, p, lt, d);
};
SC.bhatchet = (c, p, lt, d) => { // evidence: a wooden-handled hatchet on a table, evidence tag
  desk(c);
  c.save(); c.translate(540, 820); c.rotate(-.35 + .03*Math.sin(lt));
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.fillStyle = '#8a6038'; c.fillRect(-26, -260, 52, 500); c.shadowBlur = 0;
  c.fillStyle = 'rgba(0,0,0,.2)'; for (let y = -240; y < 230; y += 40) c.fillRect(-26, y, 52, 4);
  c.fillStyle = '#9aa1a8'; c.beginPath(); c.moveTo(-26, -260); c.lineTo(-210, -320); c.lineTo(-220, -140); c.lineTo(-26, -170); c.closePath(); c.fill();
  c.fillStyle = '#6d7379'; c.fillRect(-30, -290, 80, 140); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-222, -312, 10, 166);
  c.restore();
  c.save(); c.translate(760, 1050); c.rotate(.12); c.fillStyle = '#efe7d2'; c.fillRect(-120, -60, 240, 120); text(c, 'EVIDENCE', 0, -25, 34, 'Anton', '#c4161c'); text(c, 'OCT 1970', 0, 22, 30, 'Type', '#2a2218'); c.restore();
  bLab(c, p, lt, d); bTag(c, p, lt, d);
};
