// ===== The Bloody Benders (Labette County, Kansas, 1871-73). True case. Silhouettes only; no gore. needs bt.js + ss.js =====
function bdWoman(c, x, y, s, o = {}){ // prairie-dress woman silhouette, no face
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = o.col || '#05070a';
  c.beginPath(); c.moveTo(-40, -330); c.quadraticCurveTo(-46, -350, -24, -352); c.lineTo(24, -352); c.quadraticCurveTo(46, -350, 40, -330); c.lineTo(86, 0); c.lineTo(-86, 0); c.closePath(); c.fill();
  c.fillRect(-58, -328, 18, 140); c.fillRect(40, -328, 18, 140);
  c.beginPath(); c.ellipse(0, -390, 30, 36, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(0, -418, 22, 18, 0, 0, 7); c.fill();
  c.restore(); }
function bdHatMan(c, x, y, s, o = {}){ ssPerson(c, x, y, s, o); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = o.col || '#05070a';
  c.fillRect(-56, -414, 112, 12); c.fillRect(-32, -452, 64, 42); c.restore(); }
function bdSky(c, lt, night){
  const g = c.createLinearGradient(0, 250, 0, 960);
  if (night){ g.addColorStop(0, '#0b1020'); g.addColorStop(1, '#25263a'); } else { g.addColorStop(0, '#2c2a46'); g.addColorStop(.55, '#8a4a3a'); g.addColorStop(1, '#e09a5a'); }
  c.fillStyle = g; c.fillRect(0, 0, W, 960);
  if (night){ const r = R(4); c.fillStyle = 'rgba(230,235,255,.7)'; for (let i = 0; i < 70; i++) c.fillRect(r()*W, 260 + r()*560, 2, 2); c.fillStyle = '#e8e4d4'; c.beginPath(); c.arc(840, 420, 34, 0, 7); c.fill(); btGlow(c, 840, 420, 160, '220,220,255', .18); }
  else btGlow(c, 200, 920, 380, '255,200,120', .5);
  // prairie
  const gg = c.createLinearGradient(0, 940, 0, 1400); gg.addColorStop(0, night ? '#151a16' : '#4a4026'); gg.addColorStop(1, '#0c0c08'); c.fillStyle = gg; c.fillRect(0, 940, W, 980);
  c.fillStyle = night ? 'rgba(0,0,0,.3)' : 'rgba(30,24,10,.35)'; const r2 = R(12); for (let i = 0; i < 160; i++){ const x = r2()*W, y = 950 + r2()*360; c.fillRect(x, y, 2, -8 - r2()*14); }
}
function bdCabin(c, lt, o = {}){ // the Bender cabin: plank cabin, gable roof, GROCERIES board
  const x0 = 260, x1 = 820, yb = 1000, yt = 760;
  // road to the door
  c.fillStyle = o.night ? '#211e18' : '#6a5636'; c.beginPath(); c.moveTo(360, yb); c.lineTo(470, yb); c.lineTo(640, 1400); c.lineTo(160, 1400); c.closePath(); c.fill();
  // walls
  c.fillStyle = o.night ? '#2a2018' : '#5a4028'; c.fillRect(x0, yt, x1 - x0, yb - yt);
  c.fillStyle = 'rgba(0,0,0,.35)'; for (let y = yt + 26; y < yb; y += 26) c.fillRect(x0, y, x1 - x0, 3);
  // roof
  c.fillStyle = o.night ? '#140f0b' : '#2e2016'; c.beginPath(); c.moveTo(x0 - 40, yt + 6); c.lineTo(540, 600); c.lineTo(x1 + 40, yt + 6); c.closePath(); c.fill();
  // chimney + smoke
  c.fillStyle = '#3a2e26'; c.fillRect(700, 620, 40, 90);
  if (!o.night){ for (let i = 0; i < 6; i++){ const k = (lt*.25 + i/6) % 1; btGlow(c, 720 + k*60 + Math.sin(k*6 + i)*16, 610 - k*240, 30 + k*40, '200,190,180', .25*(1 - k)); } }
  // door
  c.fillStyle = o.ajar ? '#020202' : (o.night ? '#1a120c' : '#2a1a0e'); c.fillRect(380, 850, 90, 150);
  if (o.ajar){ c.fillStyle = '#2a1d12'; c.beginPath(); c.moveTo(380, 850); c.lineTo(420, 862); c.lineTo(420, 990); c.lineTo(380, 1000); c.closePath(); c.fill(); }
  // window
  const lit = !o.night || o.lamp; c.fillStyle = lit ? 'rgba(255,196,110,.9)' : '#07080a'; c.fillRect(600, 840, 120, 90);
  c.fillStyle = '#2a1a0e'; c.fillRect(656, 840, 8, 90); c.fillRect(600, 882, 120, 6);
  if (lit) btGlow(c, 660, 885, 200, '255,180,90', .3);
  // sign board
  c.fillStyle = o.night ? '#3a3226' : '#c8b490'; c.fillRect(330, 790, 300, 46); c.strokeStyle = '#2a1a0e'; c.lineWidth = 4; c.strokeRect(330, 790, 300, 46);
  text(c, 'GROCERIES', 480, 815, 38, 'Type', o.night ? '#6a6050' : '#2a1a0e');
  // garden fence (right)
  c.strokeStyle = o.night ? '#2a241c' : '#4a3a24'; c.lineWidth = 6; for (let x = 860; x < 1060; x += 40){ c.beginPath(); c.moveTo(x, 1010); c.lineTo(x, 960); c.stroke(); } c.beginPath(); c.moveTo(850, 975); c.lineTo(1070, 975); c.stroke();
  // little orchard (left)
  [[110, 990, 1], [190, 1000, .8]].forEach(([tx, ty, s]) => { c.fillStyle = '#1a140c'; c.fillRect(tx - 6, ty - 80*s, 12, 80*s); c.fillStyle = o.night ? '#0e130e' : '#2a3218'; c.beginPath(); c.arc(tx, ty - 110*s, 52*s, 0, 7); c.fill(); });
}
SC.bdcabin = (c, p, lt, d) => {
  bdSky(c, lt, p.night); bdCabin(c, lt, {night: p.night, ajar: p.ajar, lamp: p.lamp});
  if (p.traveler){ const k = ease(lt/d); btWalker(c, 300 + 120*k, 1300 - 230*k, .42 - .1*k, lt, {hat: true}); }
  if (p.visitor){ const a = ease((lt - (p.visitorAt ?? .1)*d)/.5); c.save(); c.globalAlpha = a; bdHatMan(c, 520, 1060, .55); c.restore(); }
  if (p.dig){ // searchers with lanterns digging in the garden
    const n = Math.floor(1 + 5*ease((lt - .15*d)/(.6*d)));
    c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, 0, W, H);
    for (let i = 0; i < n; i++){ const mx = 200 + i*140, my = 1130 + (i % 2)*50; c.fillStyle = '#2a2014'; c.beginPath(); c.ellipse(mx, my, 70, 22, 0, Math.PI, 0); c.fill(); c.fillStyle = '#050505'; c.beginPath(); c.ellipse(mx, my + 4, 50, 12, 0, 0, 7); c.fill(); }
    [[170, 1150], [900, 1140]].forEach(([lx, ly], i) => { btGlow(c, lx, ly - 120, 220, '255,190,100', .45); c.fillStyle = '#ffd890'; c.fillRect(lx - 8, ly - 140, 16, 22); ssPerson(c, lx + (i ? -40 : 40), ly, .5); c.save(); c.translate(lx + (i ? -90 : 90), ly - 60); c.rotate(i ? .5 : -.5); c.fillStyle = '#0a0a0a'; c.fillRect(-4, -110, 8, 140); c.fillRect(-16, 30, 32, 26); c.restore(); });
  }
  if (p.animals){ // empty pen: water trough, no one feeding
    c.fillStyle = '#1a140c'; c.fillRect(870, 1060, 160, 40); c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(876, 1064, 148, 18);
  }
  c.fillStyle = `rgba(0,0,0,${p.dim ?? 0})`; c.fillRect(0, 0, W, H);
  btCommon(c, p, lt, d);
};
function bdRoom(c, lt, o = {}){ // inside: plank wall, store shelves left, canvas sheet across the back
  bg(c, '#3a2818', '#0e0a06');
  c.fillStyle = 'rgba(0,0,0,.3)'; for (let x = 0; x < W; x += 60) c.fillRect(x, 300, 3, 900);
  // shelves with tins and jars (the store)
  for (let j = 0; j < 3; j++){ const y = 470 + j*150; c.fillStyle = '#5a3c20'; c.fillRect(40, y, 300, 14);
    for (let i = 0; i < 6; i++){ const x = 58 + i*46; c.fillStyle = ['#8a6a3a', '#6a7a8a', '#9a3a2a', '#c8b48a'][(i + j) % 4]; c.fillRect(x, y - 60 + (i % 2)*14, 34, 60 - (i % 2)*14); } }
  // the canvas sheet
  const cx0 = 380, cx1 = 1020, cy0 = 360, cy1 = 1020; const sway = o.sway ? Math.sin(lt*1.4)*10 : 0;
  c.fillStyle = '#3a2a1a'; c.fillRect(cx0 - 20, cy0 - 18, cx1 - cx0 + 40, 14);
  const lampBehind = o.behind ? 1 : 0;
  c.fillStyle = lampBehind ? '#cdb88e' : '#a8987a'; c.fillRect(cx0, cy0, cx1 - cx0, cy1 - cy0);
  if (lampBehind) btGlow(c, 760, 640, 360, '255,210,140', .35);
  for (let x = cx0; x < cx1; x += 64){ const g = c.createLinearGradient(x, 0, x + 64, 0); g.addColorStop(0, 'rgba(0,0,0,.18)'); g.addColorStop(.5, 'rgba(255,255,255,.06)'); g.addColorStop(1, 'rgba(0,0,0,.18)');
    c.fillStyle = g; c.beginPath(); c.moveTo(x, cy0); c.lineTo(x + 64, cy0); c.lineTo(x + 64 + sway*(1 - (x - cx0)/700), cy1); c.lineTo(x + sway*(1 - (x - cx0)/700), cy1); c.closePath(); c.fill(); }
  // floor
  c.fillStyle = '#24180e'; c.fillRect(0, 1020, W, 900); c.fillStyle = 'rgba(0,0,0,.35)'; for (let y = 1040; y < 1300; y += 34) c.fillRect(0, y, W, 3);
}
function bdShadow(c, a, raise){ // shadow of a standing man with a hammer, cast on the canvas from behind
  if (a <= 0) return; c.save(); c.globalAlpha = a; c.filter = 'blur(7px)'; c.fillStyle = 'rgba(20,12,6,.85)';
  c.translate(840, 1010); c.scale(1.15, 1.15);
  c.fillRect(-34, -170, 28, 170); c.fillRect(6, -170, 28, 170);
  c.beginPath(); c.moveTo(-60, -400); c.lineTo(60, -400); c.lineTo(52, -160); c.lineTo(-52, -160); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(0, -450, 34, 42, 0, 0, 7); c.fill();
  c.fillRect(-80, -392, 22, 150); // left arm down
  c.save(); c.translate(64, -390); c.rotate(-2.4*raise); c.fillRect(-10, 0, 22, 150); c.fillRect(-5, 140, 12, 90); c.fillRect(-30, 220, 62, 34); c.restore();
  c.restore(); }
function bdTable(c, o = {}){
  // oil lamp + table
  c.fillStyle = '#4a3018'; c.fillRect(120, 1000, 640, 30); c.fillRect(150, 1030, 24, 200); c.fillRect(700, 1030, 24, 200);
  c.fillStyle = '#d8d0c0'; c.beginPath(); c.ellipse(260, 994, 54, 12, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(440, 994, 54, 12, 0, 0, 7); c.fill();
  c.fillStyle = '#6a4a24'; c.fillRect(330, 930, 30, 64); c.fillStyle = 'rgba(255,220,150,.9)'; c.beginPath(); c.ellipse(345, 910, 16, 24, 0, 0, 7); c.fill(); btGlow(c, 345, 900, 260, '255,190,100', .4);
  // bench against the canvas
  c.fillStyle = '#3a2412'; c.fillRect(560, 1060, 300, 22); c.fillRect(580, 1082, 18, 150); c.fillRect(820, 1082, 18, 150);
  if (o.guest){ // seated guest, back to the canvas, side profile facing left, no face
    c.fillStyle = '#06070a'; c.beginPath(); c.moveTo(640, 1062); c.lineTo(640, 860); c.quadraticCurveTo(650, 820, 700, 820); c.lineTo(740, 830); c.quadraticCurveTo(770, 850, 770, 900); c.lineTo(772, 1062); c.closePath(); c.fill();
    c.beginPath(); c.ellipse(708, 770, 40, 46, 0, 0, 7); c.fill(); c.fillRect(656, 724, 104, 14); c.fillRect(676, 690, 64, 40); // hat
    c.fillRect(560, 1040, 100, 30); c.fillRect(556, 1060, 30, 170); // legs under the table
    c.save(); c.translate(660, 900); c.rotate(.9); c.fillRect(0, -12, 130, 24); c.restore(); // arm to the table
  }
}
SC.bdinside = (c, p, lt, d) => {
  bdRoom(c, lt, {sway: p.sway, behind: p.shadow || p.behind});
  if (p.shadow){ const a = ease((lt - (p.shadowAt ?? .3)*d)/.6); bdShadow(c, a*(p.shadowA ?? .9), p.raise ? ease((lt - (p.raiseAt ?? .6)*d)/.5) : .15); }
  bdTable(c, {guest: p.guest});
  if (p.kate){ const a = ease((lt - (p.kateAt ?? .1)*d)/.5); c.save(); c.globalAlpha = a; btGlow(c, 900, 760, 260, '255,200,140', .25); bdWoman(c, 900, 1060, .78); c.restore(); }
  if (p.ring){ const a = ease((lt - (p.ringAt ?? .3)*d)/.3); c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 8; c.beginPath(); c.ellipse(p.ringX ?? 760, p.ringY ?? 700, p.ringW ?? 260, p.ringH ?? 330, 0, 0, 7); c.stroke(); c.restore(); }
  if (p.dark){ c.fillStyle = `rgba(0,0,0,${p.dark})`; c.fillRect(0, 0, W, H); }
  btCommon(c, p, lt, d);
};
SC.bdtrap = (c, p, lt, d) => { // floor seen from above: trapdoor with an iron ring
  bg(c, '#2a1c10', '#0c0804');
  for (let i = 0; i < 9; i++){ c.fillStyle = i % 2 ? '#4a3018' : '#442c16'; c.fillRect(0, 300 + i*110, W, 108); c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(0, 300 + i*110 + 106, W, 4); }
  const op = p.open ? ease((lt - (p.openAt ?? .15)*d)/.6) : 0;
  const x0 = 320, y0 = 520, w = 440, h = 440;
  c.fillStyle = '#000'; c.fillRect(x0, y0, w, h);
  if (op > 0){ // the pit below: ladder + dark stained floor (no gore)
    c.fillStyle = '#5a3a1c'; c.fillRect(x0 + 140, y0, 14, h); c.fillRect(x0 + 280, y0, 14, h); for (let k = 0; k < 5; k++) c.fillRect(x0 + 140, y0 + 40 + k*80, 154, 12);
    c.save(); c.globalAlpha = op; const g = c.createRadialGradient(540, 860, 10, 540, 860, 200); g.addColorStop(0, 'rgba(70,6,4,.95)'); g.addColorStop(1, 'rgba(40,4,2,0)'); c.fillStyle = g; c.fillRect(x0, y0 + 160, w, h - 160); c.restore();
  }
  // the lid (hinged at top, lifts up)
  c.save(); c.translate(x0, y0); c.scale(1, 1 - op*1.15);
  c.fillStyle = '#5a3a1e'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,.4)'; for (let k = 1; k < 4; k++) c.fillRect(k*110, 0, 4, h);
  c.strokeStyle = '#1a1008'; c.lineWidth = 10; c.strokeRect(0, 0, w, h);
  c.strokeStyle = '#6a6a6a'; c.lineWidth = 9; c.beginPath(); c.arc(w/2, h/2 + 120, 34, 0, 7); c.stroke();
  c.restore();
  btGlow(c, 900, 420, 360, '255,190,100', .32);
  btCommon(c, p, lt, d);
};
SC.bdad = (c, p, lt, d) => { // recreated handbill
  desk(c);
  c.save(); c.translate(540, 740); c.rotate(-.025); const k = .96 + .04*lt/d; c.scale(k, k);
  paper(c, 0, 0, 700, 860, 0, '#e6dcc2');
  c.strokeStyle = '#3a2a14'; c.lineWidth = 6; c.strokeRect(-320, -400, 640, 800);
  const rows = [['PROF. MISS', 60, 'Type', '#3a2a14'], ['KATIE', 130, 'Anton', '#1b1b1b'], ['BENDER', 130, 'Anton', '#1b1b1b'], ['HEALER', 64, 'Type', '#8a1010'], ['PSYCHIC', 64, 'Type', '#8a1010']];
  rows.forEach(([s, sz, f, col], i) => { const a = ease((lt - (.05 + i*.1)*d)/.25); if (a <= 0) return; c.save(); c.globalAlpha = a; text(c, s, 0, -300 + [0, 120, 250, 400, 490][i], sz, f, col); c.restore(); });
  text(c, '(HANDBILL · RECREATED)', 0, 360, 30, 'Type', '#6a5a40');
  c.restore();
  btCommon(c, p, lt, d);
};
