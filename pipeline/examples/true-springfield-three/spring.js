// ===== The Springfield Three (Springfield, Missouri, June 1992). True unsolved disappearance. Drawn props + featureless silhouettes only =====
function sLbl(c, s, x, y, size, col, a){ if (a <= 0) return; c.save(); c.globalAlpha = Math.min(a, 1); c.font = `${size}px Anton`; const w = c.measureText(s).width + 50; c.fillStyle = 'rgba(0,0,0,.82)'; c.fillRect(x - w/2, y - size*.72, w, size*1.44); text(c, s, x, y + 2, size, 'Anton', col); c.restore(); }
function spTag(c, p, lt, d){ if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9'); }
function spLabel(c, p, lt, d, y){ if (p.label) sLbl(c, p.label, 540, p.ly || y || 1180, p.ls || 60, p.labelCol || '#ffd34a', ease((lt - (p.labelAt ?? .3)*d)/.3)); }
function spCar(c, x, y, s, col){ c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = col; c.beginPath(); c.roundRect(-170, -40, 340, 80, 18); c.fill(); c.beginPath(); c.roundRect(-100, -95, 200, 70, 22); c.fill();
  c.fillStyle = 'rgba(150,180,200,.35)'; c.fillRect(-85, -85, 75, 50); c.fillRect(10, -85, 75, 50);
  c.fillStyle = '#060606'; for (const dx of [-105, 105]){ c.beginPath(); c.arc(dx, 42, 30, 0, 7); c.fill(); }
  c.restore(); }
function porchLamp(c, x, y, s, broken, lt){ c.save(); c.translate(x, y); c.scale(s, s);
  // wall plate + arm
  c.fillStyle = '#2b2620'; c.beginPath(); c.roundRect(-40, -150, 80, 120, 10); c.fill(); c.fillStyle = '#3a332b'; c.fillRect(-10, -40, 20, 50);
  // glow from bulb (always on)
  const fl = .9 + .1*Math.sin(lt*23)*Math.sin(lt*7);
  const g = c.createRadialGradient(0, 80, 10, 0, 80, 420); g.addColorStop(0, `rgba(255,220,150,${.55*fl})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(-420, -340, 840, 840);
  // bulb
  c.fillStyle = '#fff6d8'; c.beginPath(); c.ellipse(0, 75, 34, 44, 0, 0, 7); c.fill(); c.fillStyle = '#9a8c70'; c.fillRect(-20, 10, 40, 26);
  if (!broken){ c.fillStyle = 'rgba(255,240,200,.38)'; c.beginPath(); c.ellipse(0, 80, 90, 105, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 4; c.stroke(); }
  else { // jagged remains of the globe around the bulb
    c.fillStyle = 'rgba(255,240,200,.38)'; c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-88, 40); c.lineTo(-70, 0); c.lineTo(70, 0); c.lineTo(88, 40); c.lineTo(60, 70); c.lineTo(40, 30); c.lineTo(15, 85); c.lineTo(-10, 35); c.lineTo(-35, 95); c.lineTo(-55, 45); c.closePath(); c.fill(); c.stroke(); }
  c.restore(); }
function shards(c, x, y, w, n, a, seed){ if (a <= 0) return; const r = R(seed || 3); c.save(); c.globalAlpha = a;
  for (let i = 0; i < n; i++){ const px = x + (r() - .5)*w, py = y + (r() - .5)*w*.25, s = 8 + r()*22, rot = r()*6;
    c.save(); c.translate(px, py); c.rotate(rot); c.fillStyle = 'rgba(235,245,255,.75)'; c.beginPath(); c.moveTo(-s, 0); c.lineTo(0, -s*.6); c.lineTo(s*.8, s*.3); c.closePath(); c.fill(); c.restore(); }
  c.restore(); }
function ranchHouse(c, p, lt){
  bg(c, '#0b1220', '#020407');
  // moon haze + trees
  { const g = c.createRadialGradient(850, 360, 10, 850, 360, 300); g.addColorStop(0, 'rgba(190,210,255,.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  c.fillStyle = '#05080c'; for (const [x, r] of [[90, 170], [990, 150], [200, 120]]){ c.beginPath(); c.arc(x, 560, r, 0, 7); c.fill(); c.fillRect(x - 14, 560, 28, 300); }
  // lawn
  c.fillStyle = '#0d150f'; c.fillRect(0, 900, W, 1020);
  // house body (single storey ranch)
  c.fillStyle = '#2c3138'; c.fillRect(110, 600, 860, 330);
  c.fillStyle = '#1a1d22'; c.beginPath(); c.moveTo(70, 610); c.lineTo(540, 430); c.lineTo(1010, 610); c.closePath(); c.fill();
  // windows (dark, one with TV glow if p.tv)
  for (const x of [170, 330, 760]){ c.fillStyle = '#0a0d12'; c.fillRect(x, 680, 120, 110); c.strokeStyle = '#555c66'; c.lineWidth = 6; c.strokeRect(x, 680, 120, 110); }
  if (p.tv){ c.fillStyle = `rgba(150,180,230,${.35 + .15*Math.sin(lt*31)*Math.sin(lt*13)})`; c.fillRect(760, 680, 120, 110); }
  // front door
  const dx = 560, dy = 690; c.fillStyle = '#3c2a1e'; c.fillRect(dx, dy, 120, 240);
  if (p.open){ c.fillStyle = '#0d0b09'; c.fillRect(dx, dy, 120, 240); c.fillStyle = '#4a3424'; c.beginPath(); c.moveTo(dx + 120, dy); c.lineTo(dx + 160, dy + 20); c.lineTo(dx + 160, dy + 230); c.lineTo(dx + 120, dy + 240); c.fill(); }
  // porch steps
  c.fillStyle = '#3b3f45'; c.fillRect(520, 930, 200, 26); c.fillRect(500, 956, 240, 26);
  porchLamp(c, 508, 700, .45, !!p.broken, lt);
  if (p.broken) shards(c, 620, 945, 220, 18, 1, 5);
  // cars in driveway
  if (p.cars){ const cols = ['#5a2020', '#20354f', '#4a4a4a'];
    for (let i = 0; i < 3; i++){ const a = ease((lt - (p.carsAt ?? 0) - i*.35)/.3); c.save(); c.globalAlpha = a; spCar(c, 290 + i*250, 1080 + (i % 2)*40, .68, cols[i]); c.restore(); } }
}
SC.sphouse = (c, p, lt, d) => {
  ranchHouse(c, p, lt);
  if (p.three){ ['1', '2', '3'].forEach((n, i) => { const a = ease((lt - (.15 + i*.15)*d)/.25); c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 6; c.setLineDash([16, 10]); c.strokeRect(230 + i*230, 1020, 160, 160); c.setLineDash([]); text(c, '?', 310 + i*230, 1100, 110, 'Anton', '#ff3b30'); c.restore(); }); }
  if (p.gone){ const a = ease((lt - (p.goneAt ?? .3)*d)/.3); if (a > 0) stamp(c, 'MISSING', 540, 780, a, 110, -.08); }
  spLabel(c, p, lt, d, 1180);
  spTag(c, p, lt, d);
  if (p.follow) followBox(c, lt, d);
};
SC.spgrad = (c, p, lt, d) => {
  bg(c, '#1b1430', '#07050d');
  // banner
  c.fillStyle = '#7a1414'; c.fillRect(150, 430, 780, 130); text(c, 'CLASS OF 1992', 540, 497, 84, 'Anton', '#f3e7c8');
  // two mortarboard caps tossed (rising)
  for (let i = 0; i < 2; i++){ const x = 330 + i*420, y = 820 - 120*ease(lt/(d*.7)) - i*40, rot = (i ? .3 : -.25) + .2*Math.sin(lt*2 + i);
    c.save(); c.translate(x, y); c.rotate(rot); c.scale(1.5, 1.5);
    c.fillStyle = '#2a2a34'; c.beginPath(); c.moveTo(-150, 0); c.lineTo(0, -60); c.lineTo(150, 0); c.lineTo(0, 60); c.closePath(); c.fill();
    c.fillStyle = '#1d1d24'; c.beginPath(); c.roundRect(-80, 20, 160, 70, 10); c.fill();
    c.strokeStyle = '#d4a82a'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(90, 30); c.lineTo(100, 110); c.stroke(); c.fillStyle = '#d4a82a'; c.fillRect(90, 105, 20, 40);
    c.restore(); }
  // house silhouette appears, '1 MOTHER' card
  const a = ease((lt - .5*d)/.3);
  if (a > 0){ c.save(); c.globalAlpha = a; c.fillStyle = '#2c3138'; c.fillRect(330, 1040, 420, 190); c.fillStyle = '#1a1d22'; c.beginPath(); c.moveTo(300, 1045); c.lineTo(540, 950); c.lineTo(780, 1045); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,210,140,.7)'; c.fillRect(390, 1100, 80, 70); c.fillRect(610, 1100, 80, 70); c.restore(); }
  if (p.label) sLbl(c, p.label, 540, 900, 56, '#ffd34a', ease((lt - (p.labelAt ?? .3)*d)/.3));
  spTag(c, p, lt, d);
};
SC.sppurses = (c, p, lt, d) => {
  bg(c, '#2a2119', '#0c0907');
  { const g = c.createRadialGradient(540, 800, 30, 540, 800, 620); g.addColorStop(0, 'rgba(255,220,170,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  // stairs
  for (let k = 0; k < 4; k++){ c.fillStyle = k % 2 ? '#4a3a2c' : '#55432f'; c.fillRect(120 + k*40, 520 + k*170, 840 - k*80, 170); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(120 + k*40, 520 + k*170, 840 - k*80, 14); }
  // three purses
  const cols = ['#7a2a2a', '#2b2b2b', '#a07a4a'];
  for (let i = 0; i < 3; i++){ const a = ease((lt - (.05 + i*.12)*d)/.2); const x = 300 + i*240, y = 1000 + (i === 1 ? -40 : 0);
    c.save(); c.globalAlpha = a; c.fillStyle = cols[i]; c.beginPath(); c.roundRect(x - 90, y - 70, 180, 130, 22); c.fill();
    c.strokeStyle = cols[i]; c.lineWidth = 12; c.beginPath(); c.arc(x, y - 70, 60, Math.PI, 0); c.stroke();
    c.fillStyle = '#d4b060'; c.fillRect(x - 12, y - 40, 24, 16); c.restore(); }
  // keys
  const ka = ease((lt - (p.keysAt ?? .5)*d)/.25);
  if (ka > 0){ c.save(); c.globalAlpha = ka; for (let i = 0; i < 3; i++){ const x = 300 + i*240, y = 1130; c.strokeStyle = '#c9c9c9'; c.lineWidth = 7; c.beginPath(); c.arc(x - 30, y, 22, 0, 7); c.stroke(); c.fillStyle = '#c9c9c9'; c.fillRect(x - 10, y - 6, 70, 12); c.fillRect(x + 40, y + 2, 10, 16); c.fillRect(x + 24, y + 2, 8, 12); } c.restore(); }
  if (p.label) sLbl(c, p.label, 540, 440, 52, '#ffd34a', ease((lt - (p.labelAt ?? .3)*d)/.3));
  spTag(c, p, lt, d);
};
SC.spdog = (c, p, lt, d) => {
  bg(c, '#20232a', '#08090b');
  // hallway toward front door (open a crack of daylight)
  c.fillStyle = '#2d3038'; c.beginPath(); c.moveTo(0, 300); c.lineTo(380, 560); c.lineTo(380, 1050); c.lineTo(0, 1350); c.fill(); c.beginPath(); c.moveTo(W, 300); c.lineTo(700, 560); c.lineTo(700, 1050); c.lineTo(W, 1350); c.fill();
  c.fillStyle = '#3b2a1e'; c.fillRect(420, 600, 240, 450);
  const op = p.open ? ease((lt - .1*d)/.4) : 0; c.fillStyle = `rgba(230,235,220,${.85*op})`; c.fillRect(600 - 60*op, 600, 60 + 60*op, 450);
  c.fillStyle = '#2a2620'; c.beginPath(); c.moveTo(0, 1350); c.lineTo(380, 1050); c.lineTo(700, 1050); c.lineTo(W, 1350); c.fill();
  // small dog silhouette pacing
  const x = 540 + Math.sin(lt*2.2)*170, flip = Math.cos(lt*2.2) > 0 ? 1 : -1, by = 1170 + Math.abs(Math.sin(lt*9))*6;
  c.save(); c.translate(x, by); c.scale(flip, 1); c.fillStyle = '#0d0c0b';
  c.beginPath(); c.ellipse(0, 0, 70, 38, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(70, -35, 32, 28, 0, 0, 7); c.fill(); // body, head
  c.beginPath(); c.moveTo(60, -58); c.lineTo(70, -88); c.lineTo(80, -58); c.fill(); c.beginPath(); c.moveTo(80, -55); c.lineTo(96, -82); c.lineTo(98, -50); c.fill(); // ears
  c.beginPath(); c.ellipse(98, -28, 16, 10, 0, 0, 7); c.fill(); // snout
  c.fillRect(-55, 20, 12, 42); c.fillRect(-25, 20, 12, 42); c.fillRect(25, 20, 12, 42); c.fillRect(48, 20, 12, 42);
  c.beginPath(); c.moveTo(-68, -8); c.quadraticCurveTo(-110, -60 + Math.sin(lt*14)*10, -95, -70); c.lineWidth = 9; c.strokeStyle = '#0d0c0b'; c.stroke();
  c.restore();
  if (p.label) sLbl(c, p.label, 540, 470, 56, p.labelCol || '#ffd34a', ease((lt - (p.labelAt ?? .3)*d)/.3));
  if (p.label2) sLbl(c, p.label2, 540, 1030, 56, '#ff6a5a', ease((lt - (p.label2At ?? .6)*d)/.3));
  spTag(c, p, lt, d);
};
SC.sptv = (c, p, lt, d) => {
  bg(c, '#161a22', '#050608');
  // static glow fills the room
  const fl = .5 + .25*Math.sin(lt*37)*Math.sin(lt*11);
  { const g = c.createRadialGradient(540, 700, 40, 540, 760, 760); g.addColorStop(0, `rgba(170,190,230,${.3*fl + .1})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  // dresser + CRT TV
  c.fillStyle = '#2a1e16'; c.fillRect(260, 880, 560, 260);
  c.fillStyle = '#1a1a1c'; c.beginPath(); c.roundRect(300, 480, 480, 400, 30); c.fill();
  c.save(); c.beginPath(); c.roundRect(340, 520, 400, 300, 40); c.clip();
  const r = R(Math.floor(lt*30) + 7); for (let y = 520; y < 820; y += 6) for (let x = 340; x < 740; x += 8){ const v = Math.floor(r()*200 + 40); c.fillStyle = `rgb(${v},${v},${v + 10})`; c.fillRect(x, y, 8, 6); }
  c.restore();
  c.fillStyle = '#333'; c.beginPath(); c.arc(700, 848, 10, 0, 7); c.fill();
  // bed corner, sheets turned down
  c.fillStyle = '#3a4250'; c.beginPath(); c.roundRect(-60, 1080, 520, 260, 20); c.fill(); c.fillStyle = '#d8d6cf'; c.beginPath(); c.roundRect(-40, 1060, 440, 90, 18); c.fill();
  // soda can + book on headboard
  c.fillStyle = '#b81c1c'; c.beginPath(); c.roundRect(860, 990, 60, 110, 8); c.fill(); c.fillStyle = '#ccc'; c.fillRect(860, 990, 60, 10);
  if (p.label) sLbl(c, p.label, 540, 1010, 56, '#ffd34a', ease((lt - (p.labelAt ?? .3)*d)/.3));
  spTag(c, p, lt, d);
};
SC.splamp = (c, p, lt, d) => {
  bg(c, '#1c1d20', '#060607');
  // siding planks
  c.strokeStyle = 'rgba(255,255,255,.06)'; c.lineWidth = 4; for (let y = 160; y < 1400; y += 60){ c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  const br = p.breakAt != null ? lt > p.breakAt*d : !!p.broken;
  porchLamp(c, 540, 560, 1.5, br, lt);
  if (br) shards(c, 540, 1120, 600, 34, 1, 9);
  if (p.circle){ const a = ease((lt - (p.circleAt ?? .4)*d)/.25); if (a > 0){ c.save(); c.strokeStyle = `rgba(255,59,48,${a*(.6 + .4*Math.sin(lt*7))})`; c.lineWidth = 8; c.beginPath(); c.ellipse(540, 680, 200, 190, 0, 0, 7); c.stroke(); c.restore(); } }
  if (p.label) sLbl(c, p.label, 540, p.ly || 1000, 54, p.labelCol || '#ffd34a', ease((lt - (p.labelAt ?? .3)*d)/.3));
  if (p.label2) sLbl(c, p.label2, 540, 1250, 54, '#b9f5d8', ease((lt - (p.label2At ?? .6)*d)/.3));
  spTag(c, p, lt, d);
};
SC.spsweep = (c, p, lt, d) => {
  bg(c, '#24221f', '#0a0908');
  { const g = c.createRadialGradient(540, 500, 20, 540, 700, 700); g.addColorStop(0, 'rgba(255,220,150,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  // porch boards
  c.fillStyle = '#4a4038'; c.fillRect(0, 760, W, 600); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 5; for (let x = 0; x < W; x += 120){ c.beginPath(); c.moveTo(x, 760); c.lineTo(x - 60, 1360); c.stroke(); }
  // shards disappearing into dustpan as broom moves
  const k = ease((lt - .15*d)/(.6*d));
  shards(c, 540 - 200*k, 1020, 520*(1 - k) + 60, Math.round(30*(1 - k)) + 4, 1, 11);
  // dustpan
  c.fillStyle = '#7a1c1c'; c.beginPath(); c.moveTo(150, 960); c.lineTo(330, 960); c.lineTo(350, 1110); c.lineTo(130, 1110); c.closePath(); c.fill(); c.fillStyle = '#5a1414'; c.fillRect(220, 880, 30, 90);
  // broom
  const bx = 760 - 330*k + Math.sin(lt*10)*20;
  c.save(); c.translate(bx, 1050); c.rotate(.5);
  c.fillStyle = '#8a6a3a'; c.fillRect(-10, -560, 20, 520);
  c.fillStyle = '#c9a24a'; c.beginPath(); c.moveTo(-60, -50); c.lineTo(60, -50); c.lineTo(90, 70); c.lineTo(-90, 70); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(80,50,20,.5)'; c.lineWidth = 3; for (let i = -80; i <= 80; i += 16){ c.beginPath(); c.moveTo(i*.7, -40); c.lineTo(i, 68); c.stroke(); }
  c.restore();
  if (p.stampTxt){ const a = ease((lt - (p.stampAt ?? .75)*d)/.18); if (a > 0) stamp(c, p.stampTxt, 540, 640, a, 90, -.1); }
  spLabel(c, p, lt, d, 1240);
  spTag(c, p, lt, d);
};
SC.spplan = (c, p, lt, d) => {
  bg(c, '#0f1a24', '#05090d');
  // blueprint floor plan
  c.strokeStyle = 'rgba(160,210,255,.12)'; c.lineWidth = 2; for (let x = 0; x < W; x += 60){ c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 60){ c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  c.strokeStyle = '#cfe6ff'; c.lineWidth = 10; c.strokeRect(120, 430, 840, 760);
  c.beginPath(); c.moveTo(520, 430); c.lineTo(520, 760); c.moveTo(120, 760); c.lineTo(400, 760); c.moveTo(640, 760); c.lineTo(960, 760); c.moveTo(740, 760); c.lineTo(740, 1190); c.stroke();
  [['KITCHEN', 320, 600], ['BEDROOM', 740, 600], ['LIVING', 420, 980], ['BEDROOM', 850, 980]].forEach(([s, x, y]) => text(c, s, x, y, 36, 'VT', 'rgba(207,230,255,.6)'));
  c.fillStyle = '#0f1a24'; c.fillRect(470, 1180, 120, 20); text(c, 'FRONT DOOR', 530, 1235, 34, 'VT', '#cfe6ff');
  // footprints trails, more and more
  const n = Math.floor(16*ease(lt/(d*.85))); const r = R(21);
  for (let i = 0; i < 16; i++){ const pts = [[530, 1170], [200 + r()*600, 480 + r()*250], [180 + r()*700, 820 + r()*320]]; if (i >= n) continue;
    c.strokeStyle = `hsla(${(i*47) % 360},70%,65%,.75)`; c.lineWidth = 5; c.setLineDash([14, 14]); c.beginPath(); c.moveTo(...pts[0]); c.quadraticCurveTo(pts[2][0], pts[2][1], pts[1][0], pts[1][1]); c.stroke(); c.setLineDash([]);
    c.fillStyle = c.strokeStyle; c.beginPath(); c.arc(pts[1][0], pts[1][1], 10, 0, 7); c.fill(); }
  if (p.items){ const a = ease((lt - .55*d)/.25); c.save(); c.globalAlpha = a; text(c, 'ASHTRAYS EMPTIED', 320, 1300, 44, 'VT', '#ffd34a'); text(c, 'CUPS WASHED', 770, 1300, 44, 'VT', '#ffd34a'); c.restore(); }
  if (p.label) sLbl(c, p.label, 540, 370, 52, '#ff6a5a', ease((lt - (p.labelAt ?? .3)*d)/.3));
  spTag(c, p, lt, d);
};
SC.spmachine = (c, p, lt, d) => {
  bg(c, '#24201c', '#0a0908');
  { const g = c.createRadialGradient(540, 760, 30, 540, 760, 600); g.addColorStop(0, 'rgba(255,220,170,.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  c.fillStyle = '#3a2a1e'; c.fillRect(0, 980, W, 500); // side table
  // answering machine
  c.fillStyle = '#18181a'; c.beginPath(); c.roundRect(200, 640, 680, 360, 30); c.fill();
  c.fillStyle = '#222226'; c.beginPath(); c.roundRect(240, 680, 300, 200, 16); c.fill();
  // cassette window with spinning reels
  c.fillStyle = '#0b0b0c'; c.fillRect(270, 720, 240, 120);
  const spin = lt*(p.erase ? 9 : 0); for (const x of [330, 450]){ c.save(); c.translate(x, 780); c.rotate(spin); c.strokeStyle = '#ddd'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 32, 0, 7); c.stroke(); for (let k = 0; k < 3; k++){ c.rotate(2.09); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 30); c.stroke(); } c.restore(); }
  // display
  const er = p.erase && lt > (p.eraseAt ?? .5)*d;
  c.fillStyle = '#050a06'; c.fillRect(590, 690, 240, 140); text(c, er ? '0' : '1', 710, 764, 110, 'VT', er ? '#ff3b30' : '#3dff8a');
  // blinking message light
  const on = !er && Math.sin(lt*8) > 0; c.fillStyle = on ? '#ff2a20' : '#3a0d0b'; c.beginPath(); c.arc(620, 905, 18, 0, 7); c.fill(); text(c, 'MESSAGE', 720, 906, 34, 'VT', '#aaa');
  // buttons
  ['PLAY', 'ERASE'].forEach((s, i) => { const x = 300 + i*150, hit = s === 'ERASE' && p.erase && Math.abs(lt - (p.eraseAt ?? .5)*d) < .25; c.fillStyle = hit ? '#ff3b30' : '#3a3a40'; c.beginPath(); c.roundRect(x - 60, 905, 120, 56, 10); c.fill(); text(c, s, x, 935, 28, 'VT', '#eee'); });
  // phone handset
  c.fillStyle = '#121214'; c.beginPath(); c.roundRect(240, 540, 600, 90, 45); c.fill();
  if (er){ const a = ease((lt - (p.eraseAt ?? .5)*d)/.18); stamp(c, 'ERASED', 540, 1090, a, 96, -.08); }
  spTag(c, p, lt, d);
};
SC.spclaim = (c, p, lt, d) => {
  desk(c);
  const a = ease((lt - .02*d)/.25);
  c.save(); c.globalAlpha = a; paper(c, 540, 780, 760, 780, -.03, '#ece6d6'); c.translate(540, 780); c.rotate(-.03);
  text(c, 'STATEMENT · STATE PRISON', 0, -320, 38, 'Type', '#444'); c.fillStyle = '#111'; c.fillRect(-320, -290, 640, 3);
  text(c, 'SUBJECT: CONVICTED KIDNAPPER', 0, -240, 34, 'Type', '#222');
  // featureless silhouette in a mugshot frame
  c.fillStyle = '#c9c2b0'; c.fillRect(-300, -190, 220, 280); c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(-190, -100, 52, 0, 7); c.fill(); c.beginPath(); c.ellipse(-190, 50, 90, 70, 0, Math.PI, 0); c.fill();
  text(c, 'CLAIM:', 110, -150, 40, 'Type', '#333');
  const b = ease((lt - .2*d)/.2); c.globalAlpha = a*b; text(c, '"DEAD"', 110, -70, 80, 'Anton', '#a01010');
  const b2 = ease((lt - .4*d)/.2); c.globalAlpha = a*b2; text(c, 'NEVER', 110, 20, 54, 'Anton', '#a01010'); text(c, 'BE FOUND', 110, 80, 54, 'Anton', '#a01010');
  c.globalAlpha = a; text(c, 'CHARGES FILED:', 0, 220, 40, 'Type', '#333');
  c.restore();
  if (p.stampTxt) stamp(c, p.stampTxt, 540, 1060, ease((lt - (p.stampAt ?? .75)*d)/.18), 86, -.1);
  spTag(c, p, lt, d);
};
SC.spposters = (c, p, lt, d) => {
  bg(c, '#1a1612', '#070605');
  c.fillStyle = '#3b2f24'; c.fillRect(60, 410, 960, 470);
  for (let i = 0; i < 3; i++){ const a = ease((lt - (.02 + i*.1)*d)/.2); const x = 250 + i*290, y = 645, rot = [-.05, .03, -.02][i];
    c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(.82, .82); paper(c, 0, 0, 270, 380, rot, '#e8e2cf'); c.rotate(rot);
    text(c, 'MISSING', 0, -140, 58, 'Anton', '#b01010');
    c.fillStyle = '#b9b2a0'; c.fillRect(-90, -100, 180, 200); c.fillStyle = '#2a2a2a'; c.beginPath(); c.arc(0, -30, 42, 0, 7); c.fill(); c.beginPath(); c.ellipse(0, 100, 75, 60, 0, Math.PI, 0); c.fill();
    text(c, 'JUNE 7, 1992', 0, 140, 30, 'Type', '#333'); c.restore(); }
  const big = ease((lt - .05*d)/.3); c.save(); c.globalAlpha = big; text(c, '34 YEARS', 540, 950, 100, 'Anton', '#ffd34a'); c.restore();
  ['NO BODIES', 'NO ARREST', 'NO ANSWERS'].forEach((s, i) => { const a = ease((lt - (p.at ? p.at[i] : .3 + i*.2)*d)/.18); if (a > 0) stamp(c, s, 540, 1050 + i*85, a, 56, -.04 + i*.03); });
  spTag(c, p, lt, d);
};
