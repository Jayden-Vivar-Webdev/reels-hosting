// ===== The YOGTZE case (Germany, Oct 1984). Drawn props and faceless silhouettes only =====
function lbl(c, s, x, y, size, col, a = 1){ if (a <= 0) return; c.save(); c.globalAlpha = a; c.font = `${size}px Anton`; const w = c.measureText(s).width + 36; c.fillStyle = 'rgba(0,0,0,.72)'; c.fillRect(x - w/2, y - size*.68, w, size*1.3); text(c, s, x, y, size, 'Anton', col); c.restore(); }
function yTag(c, p, lt, d){ if (p.follow) followBox(c, lt, d); if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9'); }
function yLab(c, p, lt, d){ if (p.label) lbl(c, p.label, 540, p.labelY || 450, p.labelSize || 64, p.labelCol || '#ff3b30', ease((lt - (p.labelAt ?? .4)*d)/.25)); }
function yBig(c, p, lt, d){ if (!p.big) return; const a = ease((lt - (p.bigAt ?? .5)*d)/.3); if (a <= 0) return; const y = p.bigY || 560;
  c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,.82)'; c.fillRect(110, y - 95, 860, p.big2 ? 260 : 190); c.shadowColor = '#ff2a20'; c.shadowBlur = 40;
  text(c, p.big, 540, y, p.bigSize || 130, 'Anton', '#ff3b30'); c.shadowBlur = 0; if (p.big2) text(c, p.big2, 540, y + 115, 54, 'Anton', '#f1efe8'); c.restore(); }
function ySky(c){ bg(c, '#17212d', '#05070a'); const r = R(7); c.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 40; i++) c.fillRect(r()*W, 200 + r()*380, 2, 2); }
function yTrees(c, y0, col, seed, n = 13){ const r = R(seed); c.fillStyle = col; for (let i = 0; i < n; i++){ const x = i*(W/(n-1)) + (r()-.5)*40, h = 200 + r()*240, w = 60 + r()*50;
  c.beginPath(); c.moveTo(x - w, y0); c.lineTo(x, y0 - h); c.lineTo(x + w, y0); c.closePath(); c.fill(); } }
// compact 1980s hatchback, side view; y = ground
function yGolf(c, x, y, s, o = {}){ c.save(); c.translate(x, y); c.scale(s, s); if (o.rot) c.rotate(o.rot);
  c.fillStyle = 'rgba(0,0,0,.5)'; c.beginPath(); c.ellipse(0, 0, 330, 22, 0, 0, 7); c.fill();
  c.fillStyle = o.col || '#4a5462'; c.beginPath(); c.moveTo(-320, -40); c.lineTo(-318, -125); c.lineTo(-170, -140); c.lineTo(-95, -245); c.lineTo(185, -245); c.lineTo(290, -130); c.lineTo(322, -110); c.lineTo(325, -40); c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-316, -118, 636, 7);
  c.fillStyle = '#0b1017'; c.beginPath(); c.moveTo(-150, -145); c.lineTo(-88, -228); c.lineTo(40, -228); c.lineTo(40, -145); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(58, -145); c.lineTo(58, -228); c.lineTo(176, -228); c.lineTo(262, -145); c.closePath(); c.fill();
  if (o.open){ c.fillStyle = '#05070a'; c.fillRect(-150, -145, 190, 105); c.fillStyle = o.col || '#4a5462'; c.save(); c.translate(-150, -40); c.transform(1, 0, -.18, 1, 0, 0); c.globalAlpha = .9; c.fillRect(-120, -105, 70, 100); c.restore();
    c.fillStyle = '#2b2620'; c.fillRect(-120, -120, 110, 60); c.fillRect(-35, -200, 26, 90); }
  if (o.dent){ c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 6; c.beginPath(); c.moveTo(300, -110); c.lineTo(270, -70); c.lineTo(310, -50); c.stroke(); }
  c.fillStyle = '#0a0b0d'; for (const wx of [-215, 215]){ c.beginPath(); c.arc(wx, -30, 54, 0, 7); c.fill(); c.fillStyle = '#596069'; c.beginPath(); c.arc(wx, -30, 21, 0, 7); c.fill(); c.fillStyle = '#0a0b0d'; }
  if (o.haz){ c.fillStyle = `rgba(255,150,20,${o.haz})`; c.shadowColor = '#ff9a20'; c.shadowBlur = 30; c.fillRect(310, -100, 16, 22); c.fillRect(-326, -100, 14, 22); c.shadowBlur = 0; }
  c.restore(); }
function blueWash(c, lt, k = 1){ const a = (Math.sin(lt*14) > .2 ? .22 : .04)*k; c.fillStyle = `rgba(40,90,255,${a})`; c.fillRect(0, 0, W, H); }

SC.ynote = (c, p, lt, d) => { // kitchen table, a sheet of paper, the six letters being written then crossed out
  desk(c);
  c.save(); c.translate(540, 780); c.rotate(-.03);
  if (p.empty){ c.setLineDash([22, 16]); c.strokeStyle = 'rgba(240,230,210,.55)'; c.lineWidth = 5; c.strokeRect(-340, -230, 680, 460); c.setLineDash([]);
    text(c, '?', 0, 10, 220, 'Anton', 'rgba(255,59,48,.85)'); c.restore(); }
  else {
    paper(c, 0, 0, 700, 470, 0, '#eee7d4');
    c.fillStyle = 'rgba(60,90,160,.25)'; for (let i = 0; i < 6; i++) c.fillRect(-330, -170 + i*70, 660, 2);
    const s = "YOG'TZE"; const k = p.written ? 1 : Math.max(0, Math.min(1, (lt - (p.writeAt ?? .05)*d)/((p.writeDur ?? .6)*d)));
    const n = Math.floor(k*s.length + .001); c.font = '170px Hand'; const full = c.measureText(s).width; let x0 = -full/2;
    c.fillStyle = '#16213a'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(s.slice(0, n), x0, 10);
    const tip = x0 + c.measureText(s.slice(0, n)).width;
    const cx = p.crossed ? 1 : ease((lt - (p.crossAt ?? 9)*d)/.35);
    if (cx > 0){ c.strokeStyle = '#16213a'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0 - 20, 20); c.lineTo(x0 - 20 + (full + 40)*cx, -5); c.stroke();
      if (cx > .5){ c.beginPath(); c.moveTo(x0 - 10, 35); c.lineTo(x0 - 10 + (full + 30)*Math.min(1, (cx - .5)*2), 12); c.stroke(); } }
    if (!p.noPen){ const px = cx > 0 && cx < 1 ? x0 - 20 + (full + 40)*cx : tip + 10, py = 0; c.save(); c.translate(px, py); c.rotate(-.7);
      c.fillStyle = '#1b1b1f'; c.fillRect(-9, -220, 18, 210); c.fillStyle = '#c9c9cf'; c.fillRect(-9, -40, 18, 30); c.fillStyle = '#111'; c.beginPath(); c.moveTo(-9, -10); c.lineTo(9, -10); c.lineTo(0, 12); c.fill(); c.restore(); }
    c.restore(); }
  if (p.stampTxt) stamp(c, p.stampTxt, 540, p.stampY || 1000, ease((lt - (p.stampAt ?? .5)*d)/.18), p.stampSize || 96);
  yLab(c, p, lt, d); yBig(c, p, lt, d); yTag(c, p, lt, d);
};
SC.yhouse = (c, p, lt, d) => { // village house at night, two silhouettes in the lit window; the window flares when "a light comes on"
  ySky(c); yTrees(c, 1000, '#0b1118', 3);
  c.fillStyle = '#10151c'; c.fillRect(0, 1000, W, 400);
  c.fillStyle = '#202833'; c.beginPath(); c.moveTo(220, 1000); c.lineTo(220, 640); c.lineTo(540, 430); c.lineTo(860, 640); c.lineTo(860, 1000); c.closePath(); c.fill();
  c.fillStyle = '#151a22'; c.beginPath(); c.moveTo(190, 650); c.lineTo(540, 410); c.lineTo(890, 650); c.lineTo(870, 662); c.lineTo(540, 440); c.lineTo(210, 662); c.closePath(); c.fill();
  const fl = p.flare ? ease((lt - p.flare*d)/.15) * (1 - .6*ease((lt - p.flare*d - .5)/.8)) : 0;
  const g = 0.75 + 0.25*fl; c.fillStyle = `rgba(255,${200 + 40*fl|0},${120 + 100*fl|0},${g})`; c.fillRect(300, 700, 220, 190);
  if (fl > 0){ const gg = c.createRadialGradient(410, 795, 10, 410, 795, 420); gg.addColorStop(0, `rgba(255,240,200,${.55*fl})`); gg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gg; c.fillRect(0, 380, W, 900); }
  c.fillStyle = '#05070a'; // two faceless heads/shoulders in the window
  for (const [x, s] of [[370, 1], [455, .92]]){ c.beginPath(); c.arc(x, 800, 30*s, 0, 7); c.fill(); c.beginPath(); c.roundRect(x - 48*s, 836, 96*s, 60, [30, 30, 0, 0]); c.fill(); }
  c.strokeStyle = '#151a22'; c.lineWidth = 10; c.strokeRect(300, 700, 220, 190); c.beginPath(); c.moveTo(410, 700); c.lineTo(410, 890); c.stroke();
  c.fillStyle = '#0d1117'; c.fillRect(620, 780, 130, 220); c.fillStyle = 'rgba(255,190,110,.25)'; c.fillRect(620, 990, 130, 10);
  yLab(c, p, lt, d); yBig(c, p, lt, d); yTag(c, p, lt, d);
};
SC.ypub = (c, p, lt, d) => { // dim pub: counter, beer glass, a bar stool tips over
  bg(c, '#2c1d12', '#0b0705'); const gl = c.createRadialGradient(540, 520, 20, 540, 560, 700); gl.addColorStop(0, 'rgba(255,190,110,.28)'); gl.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H);
  c.fillStyle = '#3b2a1c'; for (let i = 0; i < 5; i++) c.fillRect(150 + i*170, 470, 110, 14); // shelves
  const r = R(4); for (let i = 0; i < 14; i++){ c.fillStyle = ['#3d5a3a', '#6a3b22', '#2e3f5a', '#7a6a3a'][i%4]; const x = 160 + i*55; c.fillRect(x, 400 + r()*20, 30, 70 - r()*20); }
  c.fillStyle = '#4a3220'; c.fillRect(0, 720, W, 70); c.fillStyle = '#26190f'; c.fillRect(0, 790, W, 300); // counter
  // beer glass
  c.fillStyle = 'rgba(230,170,60,.85)'; c.beginPath(); c.moveTo(640, 600); c.lineTo(720, 600); c.lineTo(710, 720); c.lineTo(650, 720); c.closePath(); c.fill(); c.fillStyle = '#f3ead8'; c.fillRect(638, 588, 84, 22);
  // stool: upright, then tipped on the floor
  const k = p.fall ? ease((lt - p.fall*d)/.25) : 0; c.save(); c.translate(380, 1240); c.rotate(1.45*k); c.translate(0, 0);
  c.fillStyle = '#1a120b'; c.fillRect(-12, -300, 24, 300); c.fillRect(-80, -12, 160, 12); c.fillStyle = '#5b3a22'; c.beginPath(); c.ellipse(0, -310, 90, 26, 0, 0, 7); c.fill(); c.restore();
  c.fillStyle = '#120c07'; c.fillRect(0, 1240, W, 200);
  if (k > 0){ c.fillStyle = `rgba(255,255,255,${.25*(1-k)})`; c.fillRect(0, 0, W, H); }
  yLab(c, p, lt, d); yBig(c, p, lt, d); yTag(c, p, lt, d);
};
SC.ydoor = (c, p, lt, d) => { // a front door at 1 a.m.: porch light, doorbell; the hall light goes out
  bg(c, '#141a22', '#050608');
  c.fillStyle = '#2a2f36'; c.fillRect(220, 380, 640, 900); // wall
  const off = p.offAt != null ? ease((lt - p.offAt*d)/.15) : 0;
  c.fillStyle = '#3a2618'; c.fillRect(380, 560, 320, 700); c.strokeStyle = '#22160d'; c.lineWidth = 12; c.strokeRect(380, 560, 320, 700);
  c.fillStyle = '#2c1c11'; c.fillRect(420, 620, 240, 260); c.fillRect(420, 920, 240, 290);
  c.fillStyle = `rgba(255,205,130,${.8*(1-off) + .04})`; c.fillRect(470, 640, 140, 120); // door glass (hall light)
  c.fillStyle = '#c9a24a'; c.beginPath(); c.arc(660, 920, 14, 0, 7); c.fill();
  const ring = p.ring != null ? (lt > p.ring*d && lt < p.ring*d + .6 ? 1 : 0) : 0;
  c.fillStyle = ring ? '#fff3c4' : '#a89a78'; c.shadowColor = '#ffe9a0'; c.shadowBlur = ring ? 30 : 0; c.beginPath(); c.arc(770, 860, 16, 0, 7); c.fill(); c.shadowBlur = 0;
  const pg = c.createRadialGradient(540, 470, 10, 540, 560, 520); pg.addColorStop(0, 'rgba(255,210,140,.35)'); pg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = pg; c.fillRect(0, 300, W, 1000);
  c.fillStyle = '#ffe0a0'; c.fillRect(515, 455, 50, 30);
  c.fillStyle = '#0d0f12'; c.fillRect(0, 1260, W, 200);
  if (p.fig){ c.fillStyle = '#030405'; c.beginPath(); c.arc(300, 960, 44, 0, 7); c.fill(); c.beginPath(); c.roundRect(228, 1010, 144, 260, [60, 60, 0, 0]); c.fill(); }
  yLab(c, p, lt, d); yBig(c, p, lt, d); yTag(c, p, lt, d);
};
SC.yroad = (c, p, lt, d) => { // Autobahn at night: A45 / HAGEN sign; a car off the road in the trees
  ySky(c); yTrees(c, 820, '#0a1016', 11, 15);
  c.fillStyle = '#0c1014'; c.fillRect(0, 820, W, 600);
  c.fillStyle = '#1b2026'; c.beginPath(); c.moveTo(470, 820); c.lineTo(610, 820); c.lineTo(1080, 1300); c.lineTo(1080, 1420); c.lineTo(0, 1420); c.lineTo(0, 1300); c.closePath(); c.fill();
  c.fillStyle = 'rgba(230,230,210,.75)'; for (let i = 0; i < 8; i++){ const z = ((i + lt*1.2) % 8)/8, y = 830 + z*z*560, w = 4 + z*16, h = 10 + z*60; c.fillRect(540 - w/2, y, w, h); }
  // sign
  c.fillStyle = '#5a5f66'; c.fillRect(840, 520, 12, 320); c.fillStyle = '#1d5fb8'; c.fillRect(700, 400, 300, 170); c.strokeStyle = '#eef'; c.lineWidth = 6; c.strokeRect(710, 410, 280, 150);
  c.fillStyle = '#e8eef8'; c.beginPath(); c.roundRect(730, 425, 110, 60, 10); c.fill(); text(c, 'A45', 785, 457, 46, 'Anton', '#1d5fb8'); text(c, 'HAGEN', 850, 525, 52, 'Anton', '#eef2fa');
  if (p.car){ yGolf(c, 240, 880, .42, { rot: -.12, dent: true, haz: Math.sin(lt*6) > 0 ? .95 : .15, open: p.open }); }
  if (p.blue) blueWash(c, lt, .8);
  yLab(c, p, lt, d); yBig(c, p, lt, d); yTag(c, p, lt, d);
};
SC.ycar = (c, p, lt, d) => { // close on the crashed hatchback: passenger door open, the seat empty-dark; strangers as faint question marks
  ySky(c); yTrees(c, 980, '#0a1016', 5, 11);
  c.fillStyle = '#0d1114'; c.fillRect(0, 980, W, 500);
  if (p.ghosts){ const a = ease((lt - (p.ghostAt ?? .3)*d)/.4)*.55; for (const [x, s] of [[760, 1], [870, .85], [960, .75]]){ c.globalAlpha = a; c.fillStyle = '#26303b'; c.beginPath(); c.arc(x, 820*1 + (1 - s)*60, 32*s, 0, 7); c.fill(); c.beginPath(); c.roundRect(x - 44*s, 860 + (1 - s)*60, 88*s, 140*s, [40, 40, 0, 0]); c.fill(); text(c, '?', x, 812 + (1 - s)*60, 40*s, 'Anton', '#ff3b30'); } c.globalAlpha = 1; }
  yGolf(c, 450, 1150, .95, { rot: -.05, dent: true, open: true, haz: Math.sin(lt*6) > 0 ? .95 : .15 });
  if (p.blue) blueWash(c, lt, 1);
  yLab(c, p, lt, d); yBig(c, p, lt, d); yTag(c, p, lt, d);
};
SC.yfile = (c, p, lt, d) => { // police case file with rows filling in
  desk(c);
  c.save(); c.translate(540, 760); c.rotate(.02);
  paper(c, 0, 0, 800, 860, 0, '#ece6d6');
  text(c, 'POLICE · HAGEN', 0, -350, 60, 'Type', '#111'); text(c, p.sub || 'CASE FILE · "YOGTZE"', 0, -290, 34, 'Type', '#444');
  c.fillStyle = '#111'; c.fillRect(-340, -262, 680, 4);
  (p.rows || []).forEach(([a, b, col], i) => { const y = -180 + i*100, s = ease((lt - ((p.rowAt ?? .05) + i*.12)*d)/.2);
    text(c, a, -330, y, 40, 'Type', '#222', 'left'); c.globalAlpha = s; text(c, b, 340, y, 46, 'Type', col || '#111', 'right'); c.globalAlpha = 1;
    c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(-330, y + 34, 670, 2); });
  c.restore();
  if (p.stampTxt) stamp(c, p.stampTxt, 560, p.stampY || 1050, ease((lt - (p.stampAt ?? .5)*d)/.18), p.stampSize || 96);
  yLab(c, p, lt, d); yBig(c, p, lt, d); yTag(c, p, lt, d);
};
