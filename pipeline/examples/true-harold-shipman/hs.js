// ===== Harold Shipman, Hyde. True case. Drawn props + featureless silhouettes only, no faces, no gore =====
function hsLbl(c, s, x, y, size, col, a){ if (a <= 0) return; c.save(); c.globalAlpha = Math.min(a, 1); c.font = `${size}px Anton`; const w = c.measureText(s).width + 50; c.fillStyle = 'rgba(0,0,0,.82)'; c.fillRect(x - w/2, y - size*.72, w, size*1.44); text(c, s, x, y + 2, size, 'Anton', col); c.restore(); }
function hsTag(c, p, lt, d){ if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9'); }
function hsLabel(c, p, lt, d){ if (p.label) hsLbl(c, p.label, 540, p.ly || 1180, p.ls || 58, p.labelCol || '#ffd34a', ease((lt - (p.labelAt ?? .3)*d)/.3)); }
function docSil(c, x, y, s, col, bag){ c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col || '#0b0b0b';
  c.beginPath(); c.arc(0, -70, 56, 0, 7); c.fill();
  c.beginPath(); c.moveTo(-130, 330); c.lineTo(-140, 150); c.quadraticCurveTo(-130, 10, 0, 0); c.quadraticCurveTo(130, 10, 140, 150); c.lineTo(130, 330); c.closePath(); c.fill();
  if (bag){ c.fillRect(110, 200, 120, 90); c.beginPath(); c.arc(170, 200, 30, Math.PI, 0); c.lineWidth = 12; c.strokeStyle = col || '#0b0b0b'; c.stroke(); }
  c.restore(); }
function armchair(c, x, y, s){ c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#5a2e2a'; c.beginPath(); c.roundRect(-170, -260, 340, 300, 40); c.fill(); // back
  c.fillStyle = '#4a2420'; c.beginPath(); c.roundRect(-230, -90, 90, 220, 30); c.fill(); c.beginPath(); c.roundRect(140, -90, 90, 220, 30); c.fill(); // arms
  c.fillStyle = '#6a3832'; c.fillRect(-145, 0, 290, 90); // seat
  c.fillStyle = '#2a1512'; c.fillRect(-200, 120, 30, 50); c.fillRect(170, 120, 30, 50);
  c.restore(); }
function roomBase(c){ bg(c, '#3a3226', '#120e09');
  c.fillStyle = '#4a3f2e'; c.fillRect(0, 380, W, 660); // wallpaper
  c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 3; for (let x = 30; x < W; x += 70){ c.beginPath(); c.moveTo(x, 380); c.lineTo(x, 1040); c.stroke(); }
  c.fillStyle = '#241c14'; c.fillRect(0, 1040, W, 400);
  c.fillStyle = '#6b4a2a'; c.fillRect(0, 1030, W, 14); }
SC.hschair = (c, p, lt, d) => {
  roomBase(c);
  // window with net curtain
  c.fillStyle = '#9fb3c2'; c.fillRect(110, 470, 220, 280); c.fillStyle = 'rgba(240,240,235,.55)'; c.fillRect(110, 470, 220, 280); c.strokeStyle = '#2d241a'; c.lineWidth = 12; c.strokeRect(110, 470, 220, 280);
  // wall clock
  c.fillStyle = '#e8e1cc'; c.beginPath(); c.arc(790, 520, 62, 0, 7); c.fill(); c.strokeStyle = '#2d241a'; c.lineWidth = 8; c.stroke();
  const ang = lt*.6; c.lineWidth = 6; c.beginPath(); c.moveTo(790, 520); c.lineTo(790 + 40*Math.sin(ang), 520 - 40*Math.cos(ang)); c.moveTo(790, 520); c.lineTo(790 + 26*Math.sin(2.2), 520 - 26*Math.cos(2.2)); c.stroke();
  // lamp
  c.fillStyle = '#2d241a'; c.fillRect(855, 760, 12, 270); c.fillStyle = '#e8c47a'; c.beginPath(); c.moveTo(810, 760); c.lineTo(912, 760); c.lineTo(885, 680); c.lineTo(837, 680); c.closePath(); c.fill();
  const g = c.createRadialGradient(860, 760, 10, 860, 760, 340); g.addColorStop(0, 'rgba(255,220,150,.25)'); g.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = g; c.fillRect(500, 420, 580, 680);
  armchair(c, 540, 900, 1.05);
  // cardigan over the arm + teacup on side table: something's left, nobody shown
  c.fillStyle = '#8a8f7a'; c.beginPath(); c.moveTo(310, 820); c.quadraticCurveTo(350, 800, 380, 830); c.lineTo(370, 980); c.lineTo(320, 980); c.closePath(); c.fill();
  c.fillStyle = '#3a2a1a'; c.fillRect(760, 960, 120, 14); c.fillRect(812, 974, 16, 70);
  c.fillStyle = '#efe9dc'; c.fillRect(790, 925, 50, 36); c.beginPath(); c.ellipse(815, 962, 42, 9, 0, 0, 7); c.fill();
  if (p.noill){ const a = ease((lt - .15*d)/.3); c.save(); c.globalAlpha = a;
    c.fillStyle = '#e8e1cc'; c.fillRect(160, 560, 230, 130); c.strokeStyle = '#2d241a'; c.lineWidth = 6; c.strokeRect(160, 560, 230, 130);
    text(c, 'NO MEDICINE', 275, 605, 30, 'Type', '#222'); text(c, 'NO SICKBED', 275, 650, 30, 'Type', '#222'); c.restore(); }
  if (p.stamp2) stamp(c, p.stamp2, 540, 1190, ease((lt - p.stamp2At*d)/.18), 64, -.06);
  hsTag(c, p, lt, d); hsLabel(c, p, lt, d);
};
SC.hssurgery = (c, p, lt, d) => {
  bg(c, '#26303a', '#0a0d10');
  c.fillStyle = '#1a1f24'; c.fillRect(0, 1040, W, 400);
  c.fillStyle = '#5a4a3a'; c.fillRect(120, 460, 840, 580); // brick front
  c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 3; for (let y = 480; y < 1040; y += 34){ c.beginPath(); c.moveTo(120, y); c.lineTo(960, y); c.stroke(); }
  c.fillStyle = '#e6e6de'; c.fillRect(220, 510, 640, 110); text(c, 'THE SURGERY', 540, 568, 66, 'Anton', '#1d3a5a');
  c.fillStyle = '#9fc0d4'; c.globalAlpha = .7; c.fillRect(170, 680, 260, 220); c.fillRect(650, 680, 260, 220); c.globalAlpha = 1;
  c.fillStyle = '#1d2a36'; c.fillRect(470, 700, 140, 340);
  c.fillStyle = '#d8d2c0'; c.fillRect(640, 920, 200, 70); text(c, 'DR H. F. SHIPMAN', 740, 956, 26, 'Type', '#222');
  const a = ease((lt - .15*d)/.35); c.save(); c.globalAlpha = a; docSil(c, 540, 930, .4, '#000', true); c.restore();
  hsTag(c, p, lt, d); hsLabel(c, p, lt, d);
};
SC.hshouse = (c, p, lt, d) => {
  bg(c, '#2c3a48', '#0c1116');
  c.fillStyle = '#121a20'; c.fillRect(0, 1040, W, 400);
  for (const x0 of [-120, 360, 840]){ c.fillStyle = '#4a3a30'; c.fillRect(x0, 600, 460, 440); c.fillStyle = '#2a211b'; c.beginPath(); c.moveTo(x0 - 20, 610); c.lineTo(x0 + 230, 470); c.lineTo(x0 + 480, 610); c.closePath(); c.fill();
    c.fillStyle = '#d9c99a'; c.globalAlpha = .7; c.fillRect(x0 + 50, 680, 110, 120); c.fillRect(x0 + 300, 680, 110, 120); c.globalAlpha = 1; }
  c.fillStyle = '#0c0c0c'; c.fillRect(530, 840, 120, 200);
  if (p.doc){ const k = ease((lt - .3*d)/(.6*d)); docSil(c, 590 + 260*k, 1000, .32, '#000', true); }
  hsTag(c, p, lt, d); hsLabel(c, p, lt, d);
};
SC.hscert = (c, p, lt, d) => {
  desk(c);
  const a = ease(lt/.3); c.save(); c.globalAlpha = a; paper(c, 540, 760, 720, 760, -.02, '#ece4cf'); c.translate(540, 760); c.rotate(-.02);
  text(c, 'MEDICAL CERTIFICATE', 0, -320, 46, 'Type', '#222'); text(c, 'OF CAUSE OF DEATH', 0, -270, 46, 'Type', '#222'); c.fillStyle = '#222'; c.fillRect(-300, -235, 600, 4);
  c.fillStyle = 'rgba(30,30,30,.45)'; for (let k = 0; k < 4; k++) c.fillRect(-290, -190 + k*44, 580 - (k%2)*140, 10);
  text(c, 'CAUSE OF DEATH:', -110, 30, 40, 'Type', '#222');
  const t = ease((lt - .45*d)/.2); if (t > 0){ c.globalAlpha = t; text(c, '"OLD AGE"', 0, 120, 92, 'Anton', '#1d3a8a'); }
  c.globalAlpha = a; text(c, 'SIGNED: H. F. SHIPMAN', 0, 270, 36, 'Type', '#333');
  c.restore();
  hsTag(c, p, lt, d);
};
SC.hswill = (c, p, lt, d) => {
  desk(c);
  const a = ease(lt/.3); c.save(); c.globalAlpha = a; paper(c, 540, 760, 720, 820, .02, '#efe9d6'); c.translate(540, 760); c.rotate(.02);
  text(c, 'LAST WILL', 0, -330, 70, 'Type', '#222'); text(c, 'AND TESTAMENT', 0, -265, 44, 'Type', '#222');
  c.fillStyle = 'rgba(30,30,30,.45)'; for (let k = 0; k < 5; k++) c.fillRect(-290 + (k%2)*12, -190 + k*46, 560 - (k%3)*90, 10);
  text(c, 'I GIVE ALL MY ESTATE', 0, 70, 40, 'Type', '#222'); text(c, 'TO DR SHIPMAN', 0, 130, 50, 'Type', '#222');
  c.fillStyle = 'rgba(30,30,30,.6)'; c.fillRect(-200, 290, 400, 4); text(c, 'signature', 0, 320, 26, 'Type', '#777');
  if (p.circle){ const k = ease((lt - .45*d)/.25); if (k > 0){ c.strokeStyle = '#c4161c'; c.lineWidth = 9; c.beginPath(); c.ellipse(0, 105, 300, 80, 0, 0, 7*k); c.stroke(); } }
  c.restore();
  if (p.fake) stamp(c, 'FAKE?', 700, 1000, ease((lt - .15*d)/.18), 100, -.15);
  if (p.police){ const k = ease((lt - .5*d)/.25); const fl = Math.sin(lt*14) > 0; c.save(); c.globalAlpha = .35*k; c.fillStyle = fl ? '#2a5cff' : '#ff2a2a'; c.fillRect(0, 380, W, 1000); c.restore();
    hsLbl(c, 'REPORTED TO POLICE', 540, 1180, 56, '#ffd34a', k); }
  hsTag(c, p, lt, d);
};
SC.hsgrave = (c, p, lt, d) => {
  bg(c, '#4a5560', '#15191d');
  c.fillStyle = '#1e2418'; c.fillRect(0, 900, W, 500);
  const r = R(5); for (let i = 0; i < 5; i++){ const x = 120 + i*200, h = 130 + r()*60; c.fillStyle = '#6a6e70'; c.beginPath(); c.roundRect(x - 50, 900 - h, 100, h + 10, [40, 40, 0, 0]); c.fill(); }
  c.fillStyle = '#100c08'; c.fillRect(300, 980, 480, 150); // open plot
  c.fillStyle = '#3a2c1c'; c.beginPath(); c.moveTo(780, 1000); c.quadraticCurveTo(880, 900, 980, 1000); c.closePath(); c.fill(); // dirt mound
  c.save(); c.translate(860, 930); c.rotate(.35 + .08*Math.sin(lt*3)); c.fillStyle = '#5a4a30'; c.fillRect(-8, -220, 16, 220); c.fillStyle = '#8a8f94'; c.beginPath(); c.moveTo(-40, 0); c.lineTo(40, 0); c.lineTo(30, 90); c.lineTo(-30, 90); c.closePath(); c.fill(); c.restore();
  c.fillStyle = 'rgba(230,235,240,.12)'; c.fillRect(0, 380, W, 700);
  if (p.vial){ const k = ease((lt - .5*d)/.25); if (k > 0){ c.save(); c.globalAlpha = k; c.fillStyle = 'rgba(0,0,0,.75)'; c.fillRect(250, 450, 580, 400);
    c.fillStyle = '#dfe8ec'; c.beginPath(); c.roundRect(470, 500, 140, 260, 20); c.fill(); c.fillStyle = '#c4161c'; c.fillRect(470, 500, 140, 50);
    c.fillStyle = '#fff'; c.fillRect(485, 610, 110, 70); text(c, 'LAB', 540, 645, 36, 'Type', '#222');
    text(c, 'MORPHINE', 540, 810, 70, 'Anton', '#ff3b30'); c.restore(); } }
  hsTag(c, p, lt, d);
};
SC.hscomputer = (c, p, lt, d) => {
  bg(c, '#1a1c20', '#060708');
  c.fillStyle = '#c8c2b0'; c.beginPath(); c.roundRect(150, 430, 780, 640, 30); c.fill();
  c.fillStyle = '#04140c'; c.fillRect(200, 480, 680, 500);
  const g = c.createRadialGradient(540, 730, 50, 540, 730, 420); g.addColorStop(0, 'rgba(60,255,140,.12)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(200, 480, 680, 500);
  c.fillStyle = '#c8c2b0'; c.fillRect(470, 1070, 140, 60); c.fillRect(380, 1130, 320, 24);
  const L = [['PATIENT RECORD', 0], ['NOTES:', .1], ['"HISTORY OF', .22], [' DRUG ABUSE"', .3]];
  L.forEach(([s, at], i) => { const n = Math.floor(s.length*ease((lt - at*d)/(.12*d))); if (n > 0) text(c, s.slice(0, n), 230, 530 + i*62, 46, 'VT', i >= 2 ? '#ffffff' : '#5dff9e', 'left'); });
  const k = ease((lt - .55*d)/.2); if (k > 0){ c.save(); c.globalAlpha = k; c.fillStyle = '#5dff9e'; c.fillRect(220, 800, 640, 4);
    text(c, 'ENTRY ADDED:', 230, 850, 46, 'VT', '#5dff9e', 'left'); text(c, 'AFTER HER DEATH', 230, 920, 60, 'VT', '#ff3b30', 'left'); c.restore(); }
  if (Math.floor(lt*2)%2) { c.fillStyle = '#5dff9e'; c.fillRect(840, 940, 22, 34); }
  hsTag(c, p, lt, d);
};
SC.hstype = (c, p, lt, d) => {
  desk(c);
  // paper in the roller
  c.save(); const up = 40*ease(lt/(.5*d)); paper(c, 540, 620 - up, 460, 420, 0, '#efe9d6'); text(c, 'LAST WILL', 540, 500 - up, 48, 'Type', '#222');
  c.fillStyle = 'rgba(30,30,30,.45)'; for (let k = 0; k < 4; k++) c.fillRect(350, 560 - up + k*36, 380 - (k%2)*80, 8); c.restore();
  // typewriter body
  c.fillStyle = '#2a2d30'; c.beginPath(); c.roundRect(200, 780, 680, 90, 20); c.fill(); // roller
  c.fillStyle = '#16181a'; c.fillRect(170, 810, 60, 30); c.fillRect(850, 810, 60, 30);
  c.fillStyle = '#3a3e42'; c.beginPath(); c.moveTo(190, 870); c.lineTo(890, 870); c.lineTo(960, 1100); c.lineTo(120, 1100); c.closePath(); c.fill();
  for (let r = 0; r < 3; r++) for (let k = 0; k < 10 - r; k++){ c.fillStyle = '#e8e1cc'; c.beginPath(); c.arc(260 + r*30 + k*62, 930 + r*55, 20, 0, 7); c.fill(); }
  c.fillStyle = '#e8e1cc'; c.beginPath(); c.roundRect(380, 1095 - 20, 320, 24, 10); c.fill();
  const k = ease((lt - .5*d)/.2); hsLbl(c, 'MATCH: THE FAKE WILL', 540, 1190, 58, '#ff3b30', k);
  hsTag(c, p, lt, d);
};
SC.hscount = (c, p, lt, d) => {
  bg(c, '#151010', '#050303');
  const from = p.from || 0, n = Math.round(from + (p.to - from)*ease((lt - .05*d)/(.5*d)));
  if (p.rows){ const tot = Math.min(n, 218); c.fillStyle = 'rgba(215,251,233,.65)';
    for (let i = 0; i < tot; i++){ const col = i % 22, row = Math.floor(i/22); c.fillRect(170 + col*34, 820 + row*34, 22, 22); } }
  hsLbl(c, p.word, 540, 470, 56, '#d7fbe9', ease(lt/.25));
  text(c, String(n), 540, 650, 260, 'Anton', '#ff3b30');
  hsTag(c, p, lt, d);
};
SC.hscase = (c, p, lt, d) => {
  desk(c);
  const a = ease(lt/.3); c.save(); c.globalAlpha = a; paper(c, 540, 760, 760, 760, .02, '#d8c9a2'); c.translate(540, 760); c.rotate(.02);
  c.fillStyle = '#c4b28a'; c.fillRect(-380, -380, 260, 60); text(c, 'CASE FILE', -250, -350, 36, 'Type', '#3a2a1a');
  text(c, 'SUBJECT: HAROLD SHIPMAN', 0, -220, 48, 'Type', '#222'); text(c, 'FAMILY DOCTOR · HYDE', 0, -155, 42, 'Type', '#333');
  text(c, 'CONVICTED: 15 MURDERS', 0, -70, 46, 'Type', '#222'); text(c, 'INQUIRY: AT LEAST 218', 0, 0, 46, 'Type', '#5a1010');
  docSil(c, 0, 210, .36, 'rgba(0,0,0,.85)', true);
  c.restore();
  stamp(c, 'NEVER CONFESSED', 540, 990, ease((lt - (p.stampAt ?? .2)*d)/.18), 80, -.12);
  hsTag(c, p, lt, d);
  if (p.follow) followBox(c, lt, d);
};
