// ===== The Yuba County Five (California, Feb-Jun 1978). Drawn props and faceless silhouettes only =====
function uFin(c, p, lt, d){ if (p.stampTxt) stamp(c, p.stampTxt, 540, p.stampY || 1060, ease((lt - (p.stampAt ?? .5)*d)/.18), p.stampSize || 96); yLab(c, p, lt, d); yBig(c, p, lt, d); yTag(c, p, lt, d); }
function uSnowGround(c, y0){ const g = c.createLinearGradient(0, y0, 0, 1400); g.addColorStop(0, '#9aa6b4'); g.addColorStop(1, '#4b5561'); c.fillStyle = g; c.fillRect(0, y0, W, 1400 - y0); }
function uSnowTrees(c, y0, seed, n, col = '#24343f'){ const r = R(seed); for (let i = 0; i < n; i++){ const x = i*(W/(n-1)) + (r()-.5)*40, h = 230 + r()*260, w = 70 + r()*50;
  c.fillStyle = '#1a120c'; c.fillRect(x - 9, y0 - 30, 18, 30); c.fillStyle = col; c.beginPath(); c.moveTo(x - w, y0 - 20); c.lineTo(x, y0 - h); c.lineTo(x + w, y0 - 20); c.closePath(); c.fill();
  c.fillStyle = 'rgba(210,222,235,.35)'; for (let k = 1; k < 4; k++){ const yy = y0 - h + h*k/4, ww = w*k/4; c.beginPath(); c.moveTo(x - ww, yy); c.lineTo(x, yy - 26); c.lineTo(x + ww, yy); c.lineTo(x + ww*.7, yy + 8); c.lineTo(x - ww*.7, yy + 8); c.closePath(); c.fill(); } } }
function uFlakes(c, lt, k = 1){ const r = R(21); c.fillStyle = 'rgba(235,240,248,.8)'; for (let i = 0; i < 90*k; i++){ const x = (r()*W + lt*30*(r() - .3)) % W, y = (r()*1400 + lt*(60 + r()*90)) % 1400; c.fillRect(x, y, 3 + r()*3, 3 + r()*3); } }
function uFig(c, x, y, s, col = '#05070a'){ c.fillStyle = col; c.beginPath(); c.arc(x, y, 30*s, 0, 7); c.fill(); c.beginPath(); c.roundRect(x - 46*s, y + 36*s, 92*s, 190*s, [40*s, 40*s, 0, 0]); c.fill(); }

SC.ugym = (c, p, lt, d) => { // college gym: hoop, scoreboard; five faceless friends in the stands
  bg(c, '#2a2a30', '#0c0c10'); const gl = c.createRadialGradient(540, 360, 20, 540, 500, 760); gl.addColorStop(0, 'rgba(255,235,190,.35)'); gl.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H);
  c.fillStyle = '#7a5530'; c.beginPath(); c.moveTo(0, 1020); c.lineTo(W, 1020); c.lineTo(W, 1300); c.lineTo(0, 1300); c.fill(); // floor
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 6; c.beginPath(); c.ellipse(540, 1150, 260, 70, 0, 0, 7); c.stroke();
  // scoreboard
  c.fillStyle = '#111'; c.fillRect(300, 400, 480, 190); c.strokeStyle = '#555'; c.lineWidth = 6; c.strokeRect(300, 400, 480, 190);
  text(c, 'HOME', 400, 440, 34, 'Anton', '#ddd'); text(c, 'GUEST', 680, 440, 34, 'Anton', '#ddd');
  text(c, '78', 400, 520, 90, 'VT', '#ff4a2a'); text(c, '78', 680, 520, 90, 'VT', '#ff4a2a'); text(c, 'CHICO', 540, 560, 30, 'Anton', '#ffd25a');
  // hoop
  c.fillStyle = '#e8e8e8'; c.fillRect(470, 640, 140, 100); c.strokeStyle = '#c33'; c.lineWidth = 5; c.strokeRect(505, 680, 70, 50);
  c.strokeStyle = '#ff6a1a'; c.lineWidth = 7; c.beginPath(); c.ellipse(540, 755, 45, 10, 0, 0, 7); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; for (let k = -40; k <= 40; k += 16){ c.beginPath(); c.moveTo(540 + k, 758); c.lineTo(540 + k*.6, 820); c.stroke(); }
  // bleachers
  c.fillStyle = '#3a3a42'; for (let r = 0; r < 3; r++) c.fillRect(0, 860 + r*55, W, 22);
  if (p.five){ const a = ease((lt - (p.fiveAt ?? .1)*d)/.4); c.globalAlpha = a; [220, 380, 540, 700, 860].forEach((x, i) => uFig(c, x, 830, 1, i === 4 && p.mark ? '#1a1012' : '#05070a')); c.globalAlpha = 1;
    if (p.count){ [220, 380, 540, 700, 860].forEach((x, i) => { const s = ease((lt - (p.countAt ?? .3)*d - i*.12)/.15); if (s > 0){ c.globalAlpha = s; text(c, String(i + 1), x, 760, 54, 'Anton', '#ff3b30'); c.globalAlpha = 1; } }); } }
  uFin(c, p, lt, d);
};
SC.umtn = (c, p, lt, d) => { // snowy mountain road at night; the car stopped in the drift; distant headlights / figures
  ySky(c); uSnowTrees(c, 900, 5, 13);
  uSnowGround(c, 900);
  c.fillStyle = 'rgba(60,66,74,.75)'; c.beginPath(); c.moveTo(500, 900); c.lineTo(580, 900); c.lineTo(980, 1300); c.lineTo(100, 1300); c.closePath(); c.fill();
  c.fillStyle = 'rgba(225,232,240,.9)'; c.beginPath(); c.ellipse(260, 1210, 300, 60, 0, 0, 7); c.fill(); // drift
  if (p.sign){ c.fillStyle = '#5a5f66'; c.fillRect(724, 560, 12, 340); c.fillStyle = '#1f6b3a'; c.fillRect(560, 430, 340, 170); c.strokeStyle = '#eef'; c.lineWidth = 6; c.strokeRect(570, 440, 320, 150);
    text(c, p.sign, 730, 490, 46, 'Anton', '#eef2fa'); text(c, p.sign2 || '', 730, 555, 40, 'Anton', '#eef2fa'); }
  if (p.lights){ const off = p.offAt != null ? ease((lt - p.offAt*d)/.12) : 0; const a = (1 - off)*ease((lt - (p.lightsAt ?? 0)*d)/.3);
    if (a > 0){ for (const x of [600, 660]){ const g = c.createRadialGradient(x, 905, 2, x, 905, 120); g.addColorStop(0, `rgba(255,250,220,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - 130, 780, 260, 260); }
      if (p.figs){ const fa = a*ease((lt - (p.figsAt ?? .3)*d)/.4); c.globalAlpha = fa*.9; for (const [x, s] of [[560, .45], [700, .5], [740, .42]]) uFig(c, x, 870, s, '#05070a'); c.globalAlpha = 1; } } }
  if (p.car) yGolf(c, 300, 1205, .62, { col: '#3f8c86', rot: .04, open: p.open });
  if (p.snowcar){ c.fillStyle = 'rgba(232,238,245,.95)'; c.beginPath(); c.ellipse(300, 1060, 190, 22, 0, 0, 7); c.fill(); }
  if (p.flags){ [[420, 1000], [620, 1080], [820, 1170]].forEach(([x, y], i) => { const s = ease((lt - (p.flagsAt ?? .2)*d - i*.18)/.15); if (s <= 0) return; c.globalAlpha = s; c.fillStyle = '#ddd'; c.fillRect(x, y - 90, 6, 90); c.fillStyle = '#ff3b30'; c.beginPath(); c.moveTo(x + 6, y - 90); c.lineTo(x + 66, y - 70); c.lineTo(x + 6, y - 50); c.fill(); c.globalAlpha = 1; }); }
  if (p.snow !== false) uFlakes(c, lt, p.snowK || 1);
  uFin(c, p, lt, d);
};
SC.udash = (c, p, lt, d) => { // 1960s dashboard: fuel needle settles on 1/4, the ignition is empty
  bg(c, '#1a1d22', '#07080a');
  c.fillStyle = '#23262c'; c.beginPath(); c.roundRect(110, 520, 860, 560, 60); c.fill(); c.fillStyle = '#121418'; c.beginPath(); c.roundRect(150, 560, 780, 480, 40); c.fill();
  // fuel gauge
  const cx = 360, cy = 820; c.strokeStyle = '#d7d7cf'; c.lineWidth = 8; c.beginPath(); c.arc(cx, cy, 160, Math.PI*1.15, Math.PI*1.85); c.stroke();
  for (let k = 0; k <= 4; k++){ const a = Math.PI*(1.15 + .7*k/4); c.beginPath(); c.moveTo(cx + Math.cos(a)*140, cy + Math.sin(a)*140); c.lineTo(cx + Math.cos(a)*170, cy + Math.sin(a)*170); c.stroke(); }
  text(c, 'E', cx - 150, cy - 30, 44, 'Anton', '#ff3b30'); text(c, 'F', cx + 150, cy - 30, 44, 'Anton', '#d7d7cf'); text(c, 'FUEL', cx, cy + 60, 40, 'Anton', '#d7d7cf');
  const k = ease((lt - .05*d)/(.35*d)); const na = Math.PI*(1.15 + .7*(.25*k)); c.strokeStyle = '#ff7a2a'; c.lineWidth = 9; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(na)*150, cy + Math.sin(na)*150); c.stroke();
  c.fillStyle = '#333'; c.beginPath(); c.arc(cx, cy, 18, 0, 7); c.fill();
  // ignition
  const ix = 720, iy = 800; c.fillStyle = '#8b8e94'; c.beginPath(); c.arc(ix, iy, 80, 0, 7); c.fill(); c.fillStyle = '#2a2c30'; c.beginPath(); c.arc(ix, iy, 56, 0, 7); c.fill();
  c.fillStyle = '#050505'; c.fillRect(ix - 8, iy - 34, 16, 68); text(c, 'IGNITION', ix, iy + 130, 36, 'Anton', '#d7d7cf');
  const q = ease((lt - (p.keyAt ?? .55)*d)/.2); if (q > 0){ c.globalAlpha = q; text(c, 'NO KEYS', ix, iy - 140, 60, 'Anton', '#ff3b30'); c.globalAlpha = 1; }
  uFin(c, p, lt, d);
};
SC.utrx = (c, p, lt, d) => { // Forest Service trailer among pines, snow melting in June
  bg(c, p.day ? '#5b6b7a' : '#1a2430', p.day ? '#20262c' : '#06080b'); uSnowTrees(c, 980, 9, 12, '#122018');
  c.fillStyle = '#2c3a2a'; c.fillRect(0, 980, W, 420); c.fillStyle = 'rgba(220,228,236,.8)'; for (const [x, w] of [[120, 160], [700, 220], [420, 90]]){ c.beginPath(); c.ellipse(x, 1120, w, 26, 0, 0, 7); c.fill(); }
  // trailer
  c.fillStyle = '#c9c4b2'; c.beginPath(); c.roundRect(200, 720, 680, 300, 30); c.fill(); c.fillStyle = '#5a6b4a'; c.fillRect(200, 860, 680, 26);
  c.fillStyle = '#1a1e22'; c.fillRect(270, 770, 160, 90); c.strokeStyle = '#ddd'; c.lineWidth = 3; c.beginPath(); c.moveTo(300, 775); c.lineTo(350, 820); c.lineTo(330, 858); c.moveTo(350, 820); c.lineTo(420, 800); c.stroke(); // broken window
  c.fillStyle = '#3a3a36'; c.fillRect(620, 760, 110, 230); c.fillStyle = '#111'; for (const x of [300, 780]){ c.beginPath(); c.arc(x, 1030, 38, 0, 7); c.fill(); }
  c.fillStyle = '#2d5a2a'; c.fillRect(470, 920, 140, 50); text(c, 'U.S. FOREST SERVICE', 540, 946, 15, 'Anton', '#f0e8c8');
  uFin(c, p, lt, d);
};
SC.uint = (c, p, lt, d) => { // inside the trailer: a bed with a sheet-wrapped shape, the unopened food locker
  bg(c, '#3a3226', '#100d09'); c.fillStyle = '#4a3e2c'; for (let x = 0; x < W; x += 90) c.fillRect(x, 300, 6, 760); // paneling
  c.fillStyle = 'rgba(180,200,220,.18)'; c.fillRect(140, 420, 240, 170); c.strokeStyle = '#ddd'; c.lineWidth = 3; c.beginPath(); c.moveTo(170, 430); c.lineTo(250, 500); c.lineTo(230, 580); c.moveTo(250, 500); c.lineTo(360, 470); c.stroke();
  c.fillStyle = '#2a2016'; c.fillRect(0, 1060, W, 300);
  if (p.bed !== false){ c.fillStyle = '#5a4630'; c.fillRect(80, 880, 560, 40); c.fillRect(90, 920, 20, 150); c.fillRect(610, 920, 20, 150);
    c.fillStyle = '#d9d6cc'; c.beginPath(); c.roundRect(110, 790, 500, 100, 50); c.fill();
    const lines = p.sheets ? Math.min(8, Math.floor(1 + 8*ease((lt - (p.sheetsAt ?? .1)*d)/(.5*d)))) : 3; c.strokeStyle = 'rgba(90,85,75,.6)'; c.lineWidth = 4;
    for (let k = 0; k < lines; k++){ const x = 150 + k*56; c.beginPath(); c.moveTo(x, 795); c.quadraticCurveTo(x + 18, 840, x - 6, 885); c.stroke(); }
    if (p.sheets){ const n = lines; c.globalAlpha = ease((lt - (p.sheetsAt ?? .1)*d)/.2); text(c, String(n), 360, 720, 100, 'Anton', '#ff3b30'); c.globalAlpha = 1; } }
  if (p.locker !== false){ const ox = p.bed === false ? 540 : 830; c.fillStyle = '#5d6a6e'; c.fillRect(ox - 130, 560, 260, 500); c.strokeStyle = '#2b3336'; c.lineWidth = 6; c.strokeRect(ox - 130, 560, 260, 500); c.beginPath(); c.moveTo(ox, 560); c.lineTo(ox, 1060); c.stroke();
    for (let k = 0; k < 4; k++){ c.fillStyle = '#3b4549'; c.fillRect(ox - 110, 600 + k*20, 90, 6); c.fillRect(ox + 20, 600 + k*20, 90, 6); }
    c.fillStyle = '#c9a24a'; c.fillRect(ox - 14, 800, 28, 40); c.fillStyle = '#efe7d2'; c.fillRect(ox - 100, 900, 200, 60); text(c, 'FOOD', ox, 932, 40, 'Type', '#222');
    if (p.seal){ const a = ease((lt - (p.sealAt ?? .4)*d)/.2); if (a > 0){ c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 8; c.strokeRect(ox - 140, 550, 280, 520); c.globalAlpha = 1; } } }
  uFin(c, p, lt, d);
};
SC.ustove = (c, p, lt, d) => { // cold stove, box of matches, paperback books, fuel tank: everything for a fire, never used
  bg(c, '#2e281f', '#0d0b08'); c.fillStyle = '#2a2016'; c.fillRect(0, 1040, W, 300);
  c.fillStyle = '#1b1b1d'; c.fillRect(420, 600, 240, 380); c.fillRect(500, 340, 80, 260); c.fillStyle = '#0a0a0b'; c.fillRect(455, 720, 170, 150); // stove
  c.strokeStyle = '#333'; c.lineWidth = 5; for (let k = 0; k < 4; k++){ c.beginPath(); c.moveTo(470, 740 + k*35); c.lineTo(610, 740 + k*35); c.stroke(); }
  const items = [["MATCHES", 220, .1], ["BOOKS", 540, .3], ["FUEL", 860, .5]];
  // matches box
  c.fillStyle = '#c4161c'; c.fillRect(150, 940, 140, 80); c.fillStyle = '#efe7d2'; c.fillRect(160, 955, 120, 30);
  // books
  ['#6a3b22', '#2e3f5a', '#3d5a3a', '#7a6a3a'].forEach((col, i) => { c.fillStyle = col; c.fillRect(160 + i*14, 820 - i*4, 120, 26); });
  // fuel tank
  c.fillStyle = '#c9c9c0'; c.beginPath(); c.roundRect(790, 760, 140, 260, 50); c.fill(); c.fillStyle = '#777'; c.fillRect(840, 730, 40, 34); c.fillStyle = '#2d5a2a'; c.fillRect(800, 860, 120, 40);
  items.forEach(([s, x, at]) => { const a = ease((lt - at*d)/.2); if (a > 0){ c.globalAlpha = a; lbl(c, s, x, 1110, 44, '#f1efe8'); c.globalAlpha = 1; } });
  if (p.cold){ const a = ease((lt - (p.coldAt ?? .7)*d)/.2); if (a > 0){ c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 12; c.beginPath(); c.arc(540, 795, 120, 0, 7); c.moveTo(455, 880); c.lineTo(625, 710); c.stroke(); c.globalAlpha = 1; } }
  uFin(c, p, lt, d);
};
SC.ufloor = (c, p, lt, d) => { // trailer floor beside the bed: Ted's shoes missing (dashed outline), Gary's sneakers there instead
  bg(c, '#2a2318', '#0b0906'); c.fillStyle = '#3a2e20'; for (let y = 700; y < 1300; y += 70){ c.fillRect(0, y, W, 4); }
  c.fillStyle = '#5a4630'; c.fillRect(0, 560, W, 50); c.fillStyle = '#d9d6cc'; c.fillRect(0, 470, W, 90); // bed edge + sheet
  if (p.missing){ c.setLineDash([18, 14]); c.strokeStyle = 'rgba(240,230,210,.6)'; c.lineWidth = 5; for (const x of [330, 470]){ c.beginPath(); c.ellipse(x, 900, 60, 140, 0, 0, 7); c.stroke(); } c.setLineDash([]);
    const a = ease((lt - (p.missAt ?? .5)*d)/.2); if (a > 0){ c.globalAlpha = a; text(c, '?', 400, 900, 160, 'Anton', '#ff3b30'); c.globalAlpha = 1; } }
  if (p.sneakers){ const a = ease((lt - (p.snAt ?? .2)*d)/.3); c.globalAlpha = a;
    for (const [x, y] of [[600, 1000], [660, 1080]]){ c.save(); c.translate(x, y); // side-view sneaker, toe to the right
      c.fillStyle = '#d8d4c8'; c.fillRect(0, 0, 260, 26); c.fillStyle = '#20325a'; c.fillRect(0, 10, 260, 6);
      c.fillStyle = '#eeebe2'; c.beginPath(); c.moveTo(6, 0); c.lineTo(10, -90); c.quadraticCurveTo(40, -110, 90, -96); c.lineTo(150, -60); c.quadraticCurveTo(240, -50, 258, -8); c.lineTo(258, 0); c.closePath(); c.fill();
      c.strokeStyle = '#555'; c.lineWidth = 4; for (let k = 0; k < 4; k++){ c.beginPath(); c.moveTo(95 + k*16, -92 + k*9); c.lineTo(110 + k*16, -76 + k*9); c.stroke(); }
      c.fillStyle = '#20325a'; c.beginPath(); c.moveTo(40, -40); c.quadraticCurveTo(130, -20, 200, -48); c.lineTo(205, -38); c.quadraticCurveTo(130, -8, 40, -28); c.closePath(); c.fill();
      c.restore(); }
    c.globalAlpha = 1; }
  uFin(c, p, lt, d);
};
SC.ufile = (c, p, lt, d) => { // case file / missing poster with rows
  desk(c); c.save(); c.translate(540, 760); c.rotate(.02);
  paper(c, 0, 0, 800, 860, 0, '#ece6d6');
  text(c, p.title || 'YUBA COUNTY · 1978', 0, -350, 56, 'Type', '#111'); text(c, p.sub || 'CASE FILE', 0, -290, 34, 'Type', '#444');
  c.fillStyle = '#111'; c.fillRect(-340, -262, 680, 4);
  if (p.sil){ c.fillStyle = '#1a1a1a'; c.beginPath(); c.arc(0, -130, 70, 0, 7); c.fill(); c.beginPath(); c.roundRect(-110, -55, 220, 130, [90, 90, 0, 0]); c.fill(); text(c, '?', 0, -130, 90, 'Anton', '#ece6d6'); }
  (p.rows || []).forEach(([a, b, col], i) => { const y = (p.sil ? 130 : -180) + i*100, s = ease((lt - ((p.rowAt ?? .05) + i*.12)*d)/.2);
    text(c, a, -330, y, 40, 'Type', '#222', 'left'); c.globalAlpha = s; text(c, b, 340, y, 44, 'Type', col || '#111', 'right'); c.globalAlpha = 1;
    c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(-330, y + 34, 670, 2); });
  c.restore(); uFin(c, p, lt, d);
};
