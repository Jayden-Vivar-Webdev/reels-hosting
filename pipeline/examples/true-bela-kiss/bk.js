// ===== Béla Kiss, Cinkota 1916. True case. Drawn props + featureless silhouettes only, no faces, no gore =====
function bkLbl(c, s, x, y, size, col, a){ if (a <= 0) return; c.save(); c.globalAlpha = Math.min(a, 1); c.font = `${size}px Anton`; const w = c.measureText(s).width + 50; c.fillStyle = 'rgba(0,0,0,.82)'; c.fillRect(x - w/2, y - size*.72, w, size*1.44); text(c, s, x, y + 2, size, 'Anton', col); c.restore(); }
function bkTag(c, p, lt, d){ if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9'); }
function bkLabel(c, p, lt, d){ if (p.label) bkLbl(c, p.label, 540, p.ly || 1180, p.ls || 58, p.labelCol || '#ffd34a', ease((lt - (p.labelAt ?? .3)*d)/.3)); }
function bkSil(c, x, y, s, col, hat){ c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col || '#0b0b0b';
  c.beginPath(); c.arc(0, -70, 58, 0, 7); c.fill();
  if (hat){ c.fillRect(-80, -112, 160, 16); c.fillRect(-50, -170, 100, 64); }
  c.beginPath(); c.moveTo(-140, 330); c.lineTo(-150, 150); c.quadraticCurveTo(-140, 10, 0, 0); c.quadraticCurveTo(140, 10, 150, 150); c.lineTo(140, 330); c.closePath(); c.fill(); c.restore(); }
function womanSil(c, x, y, s, col, a=1){ c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); c.fillStyle = col || '#0b0b0b';
  c.beginPath(); c.arc(0, -70, 50, 0, 7); c.fill(); c.beginPath(); c.ellipse(0, -96, 66, 22, 0, 0, 7); c.fill(); // hat brim
  c.beginPath(); c.moveTo(-40, -20); c.quadraticCurveTo(0, -30, 40, -20); c.lineTo(120, 330); c.lineTo(-120, 330); c.closePath(); c.fill();
  c.fillRect(70, 120, 60, 70); c.restore(); } // suitcase
function drum(c, x, y, s, o={}){ c.save(); c.translate(x, y); c.scale(s, s);
  const g = c.createLinearGradient(-90, 0, 90, 0); g.addColorStop(0, '#2c3034'); g.addColorStop(.35, o.lit ? '#9aa3aa' : '#5b6268'); g.addColorStop(1, '#1b1e21');
  c.fillStyle = g; c.fillRect(-90, -130, 180, 260);
  c.fillStyle = '#16191b'; for (const yy of [-70, 0, 70]) c.fillRect(-92, yy - 5, 184, 10);
  c.fillStyle = o.lit ? '#8d959b' : '#3d4348'; c.beginPath(); c.ellipse(0, -130, 90, 22, 0, 0, 7); c.fill();
  c.strokeStyle = '#121416'; c.lineWidth = 4; c.stroke();
  if (o.open){ c.fillStyle = '#050505'; c.beginPath(); c.ellipse(0, -130, 70, 15, 0, 0, 7); c.fill();
    c.save(); c.translate(80, -170); c.rotate(-.7); c.fillStyle = '#7d858b'; c.beginPath(); c.ellipse(0, 0, 90, 22, 0, 0, 7); c.fill(); c.restore(); }
  if (o.tagN){ c.fillStyle = '#e8e1cc'; c.fillRect(-36, -30, 72, 48); text(c, o.tagN, 0, -5, 34, 'Type', '#222'); }
  c.restore(); }
function shed(c, dark){ bg(c, '#1a1712', '#060504');
  c.fillStyle = '#2a241b'; for (let i = 0; i < 9; i++) c.fillRect(i*124, 360, 112, 640); // wall planks
  c.fillStyle = '#14110c'; c.fillRect(0, 1000, W, 400); // floor
  if (dark) { c.fillStyle = `rgba(0,0,0,${dark})`; c.fillRect(0, 0, W, H); } }
function beam(c, x, y, ang, len, a){ c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(ang); const g = c.createLinearGradient(0, 0, len, 0); g.addColorStop(0, 'rgba(255,240,190,.55)'); g.addColorStop(1, 'rgba(255,240,190,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.lineTo(len, -len*.28); c.lineTo(len, len*.28); c.closePath(); c.fill(); c.restore(); }

SC.bkdrums = (c, p, lt, d) => {
  shed(c);
  const xs = [190, 340, 490, 640, 790, 265, 715];
  for (let i = 0; i < 7; i++){ const back = i < 5; const a = ease((lt - i*.06*d)/.2); if (a <= 0) continue; c.save(); c.globalAlpha = a;
    drum(c, xs[i] + (back ? 0 : 0), back ? 820 : 1000, back ? .78 : .95, { open: p.open && i === 6, lit: p.open && i === 6, tagN: back ? null : null }); c.restore(); }
  if (p.open) beam(c, 1000, 520, Math.PI*.82, 520, .8 + .2*Math.sin(lt*9));
  if (p.count){ const n = Math.min(7, Math.floor(ease((lt - .1*d)/(.4*d))*7 + .001)); bkLbl(c, `${n} DRUMS`, 540, 560, 72, '#ffd34a', ease(lt/.2)); }
  if (p.stamp2) stamp(c, p.stamp2, 540, 1190, ease((lt - p.stamp2At*d)/.18), 60, -.06);
  bkTag(c, p, lt, d); bkLabel(c, p, lt, d);
  if (p.follow) followBox(c, lt, d);
};
SC.bkhouse = (c, p, lt, d) => {
  bg(c, '#0d1420', '#04060a');
  c.fillStyle = '#0a0f14'; c.fillRect(0, 1040, W, 400);
  c.fillStyle = '#20262c'; c.fillRect(200, 640, 680, 400); // house
  c.fillStyle = '#151a1f'; c.beginPath(); c.moveTo(170, 650); c.lineTo(540, 440); c.lineTo(910, 650); c.closePath(); c.fill();
  c.fillStyle = '#ffcf7a'; c.globalAlpha = .85; c.fillRect(270, 730, 120, 130); c.fillRect(690, 730, 120, 130); c.globalAlpha = 1;
  c.fillStyle = '#0a0c0e'; c.fillRect(470, 790, 140, 250);
  c.fillStyle = '#d9cfb5'; c.fillRect(380, 600, 320, 70); text(c, 'TINSMITH', 540, 638, 50, 'Type', '#3a2a1a');
  if (p.man){ const a = ease((lt - .25*d)/.3); c.save(); c.globalAlpha = a; bkSil(c, 540, 900, .42, '#000', true); c.restore(); }
  if (p.door){ const k = ease((lt - .45*d)/.3); c.fillStyle = '#ffcf7a'; c.globalAlpha = .9*(1 - k); c.fillRect(480, 800, 120, 240); c.globalAlpha = 1;
    womanSil(c, 540 - 30*(1 - ease(lt/(.45*d))), 920, .34, '#000', 1 - k);
    if (k > 0){ c.fillStyle = `rgba(0,0,0,${.6*k})`; c.fillRect(260, 720, 560, 150); } }
  bkTag(c, p, lt, d); bkLabel(c, p, lt, d);
};
SC.bkads = (c, p, lt, d) => {
  desk(c);
  const z = .92 + .1*ease(lt/d); c.save(); c.translate(540, 760); c.scale(z, z); c.rotate(-.03);
  paper(c, 0, 0, 760, 820, 0, '#e2d9c2');
  text(c, 'BUDAPEST · DAILY', 0, -350, 52, 'Type', '#222'); c.fillStyle = '#222'; c.fillRect(-340, -315, 680, 4);
  text(c, 'MARRIAGE NOTICES', 0, -270, 40, 'Type', '#5a1010');
  for (let col = 0; col < 2; col++) for (let r = 0; r < 6; r++){ const x0 = -330 + col*350, y0 = -210 + r*95;
    c.fillStyle = 'rgba(30,30,30,.55)'; for (let k = 0; k < 3; k++) c.fillRect(x0, y0 + k*22, 300 - (k === 2 ? 110 : 0), 9); }
  const a = ease((lt - .35*d)/.25); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#c4161c'; c.lineWidth = 9; c.beginPath(); c.ellipse(-180, 70, 190, 70*(.6 + .4*a), -.05, 0, 7); c.stroke(); c.restore(); }
  c.restore();
  bkTag(c, p, lt, d); bkLabel(c, p, lt, d);
};
SC.bkletters = (c, p, lt, d) => {
  desk(c);
  const n = p.n || 6;
  for (let i = 0; i < n; i++){ const a = ease((lt - i*.08*d)/.2); if (a <= 0) continue; c.save(); c.globalAlpha = a;
    const x = 300 + (i%3)*240, y = 600 + Math.floor(i/3)*260 - 40*(1 - a); c.translate(x, y); c.rotate((i%2 ? .08 : -.07));
    c.fillStyle = '#e8e0c8'; c.fillRect(-120, -80, 240, 160); c.strokeStyle = 'rgba(90,80,60,.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-120, -80); c.lineTo(0, 20); c.lineTo(120, -80); c.stroke();
    c.fillStyle = '#8a1a14'; c.beginPath(); c.arc(0, 18, 16, 0, 7); c.fill(); c.restore(); }
  if (p.money){ const a = ease((lt - .55*d)/.25); c.save(); c.globalAlpha = a;
    for (let k = 0; k < 4; k++){ c.save(); c.translate(540 + k*14, 1010 - k*10); c.rotate(-.1 + k*.05); c.fillStyle = '#7f9c74'; c.fillRect(-150, -60, 300, 120); c.strokeStyle = '#3f5a38'; c.lineWidth = 4; c.strokeRect(-140, -50, 280, 100); text(c, '100 KORONA', 0, 2, 34, 'Type', '#26381f'); c.restore(); }
    c.restore(); }
  bkTag(c, p, lt, d); bkLabel(c, p, lt, d);
};
SC.bkpolice = (c, p, lt, d) => {
  shed(c, .2);
  for (let i = 0; i < 4; i++) drum(c, 600 + i*110, 900, .7, {});
  bkSil(c, 260, 880, .62, '#050505', true);
  const a = ease((lt - .4*d)/.25); if (a > 0){ c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.roundRect(470, 470, 470, 190, 30); c.fill();
    c.beginPath(); c.moveTo(560, 650); c.lineTo(620, 650); c.lineTo(560, 720); c.fill();
    text(c, '"FUEL.', 705, 525, 64, 'Anton', '#111'); text(c, 'FOR THE WAR."', 705, 605, 64, 'Anton', '#a01010'); c.restore(); }
  bkTag(c, p, lt, d); bkLabel(c, p, lt, d);
};
SC.bkdraft = (c, p, lt, d) => {
  desk(c);
  const a = ease(lt/.3); c.save(); c.globalAlpha = a; paper(c, 540, 700, 680, 560, -.03, '#e9e1cc'); c.translate(540, 700); c.rotate(-.03);
  text(c, 'CALL-UP ORDER', 0, -210, 64, 'Anton', '#222'); c.fillStyle = '#222'; c.fillRect(-280, -165, 560, 4);
  c.fillStyle = 'rgba(30,30,30,.5)'; for (let k = 0; k < 6; k++) c.fillRect(-260, -120 + k*44, 520 - (k%3)*80, 10);
  c.restore();
  stamp(c, '1914', 700, 860, ease((lt - .2*d)/.18), 80, -.12);
  if (p.drums){ const k = ease((lt - .55*d)/.3); c.save(); c.globalAlpha = k; for (let i = 0; i < 3; i++) drum(c, 260 + i*120, 1060, .55, {}); c.restore(); }
  bkTag(c, p, lt, d); bkLabel(c, p, lt, d);
};
SC.bkcount = (c, p, lt, d) => {
  bg(c, '#151010', '#050303');
  const n = Math.round(24*ease((lt - .05*d)/(.35*d)));
  bkLbl(c, 'BODIES FOUND', 540, 470, 56, '#d7fbe9', ease(lt/.25));
  text(c, String(n), 540, 660, 260, 'Anton', '#ff3b30');
  const a = ease((lt - .5*d)/.25); if (a > 0){ c.save(); c.globalAlpha = a;
    c.fillStyle = '#2b2118'; c.fillRect(210, 840, 260, 330); c.fillStyle = '#c9a24a'; c.beginPath(); c.arc(430, 1010, 14, 0, 7); c.fill(); c.fillRect(420, 1010, 20, 40); // locked door
    for (let k = 0; k < 7; k++){ c.save(); c.translate(720, 1120 - k*34); c.rotate((k%2 ? .05 : -.04)); c.fillStyle = k%2 ? '#e8e0c8' : '#ddd3b8'; c.fillRect(-150, -24, 300, 48); c.restore(); }
    text(c, '74', 720, 830, 110, 'Anton', '#ffd34a'); text(c, "WOMEN'S LETTERS", 720, 900, 38, 'VT', '#d7fbe9'); c.restore(); }
  bkTag(c, p, lt, d);
};
SC.bkmap = (c, p, lt, d) => {
  bg(c, '#c9bd9c', '#a99d7c');
  c.strokeStyle = 'rgba(80,60,40,.25)'; c.lineWidth = 2; for (let i = 0; i < 12; i++){ c.beginPath(); c.moveTo(0, 380 + i*70); c.lineTo(W, 360 + i*70); c.stroke(); }
  c.fillStyle = 'rgba(110,90,60,.35)'; c.beginPath(); c.moveTo(180, 450); c.bezierCurveTo(420, 400, 700, 470, 900, 430); c.lineTo(920, 1150); c.bezierCurveTo(700, 1200, 400, 1120, 160, 1170); c.closePath(); c.fill();
  c.strokeStyle = '#5a4630'; c.lineWidth = 5; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(160, 760); c.bezierCurveTo(400, 720, 600, 820, 920, 780); c.stroke(); c.setLineDash([]);
  text(c, 'HUNGARY', 420, 600, 64, 'Type', '#3a2a1a'); text(c, 'SERBIA', 560, 990, 64, 'Type', '#3a2a1a');
  c.fillStyle = '#222'; c.beginPath(); c.arc(330, 650, 12, 0, 7); c.fill(); text(c, 'Cinkota', 330, 690, 36, 'Type', '#222');
  const a = ease((lt - .3*d)/.25); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#c4161c'; c.lineWidth = 7; c.setLineDash([10, 10]); c.beginPath(); c.moveTo(330, 650); c.quadraticCurveTo(560, 760, 660, 1050*a + 650*(1 - a)); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#c4161c'; c.beginPath(); c.arc(660, 1050, 22, 0, 7); c.fill(); c.restore();
    bkLbl(c, 'HOSPITAL · OCT 1916', 620, 1140, 50, '#ffd34a', a); }
  bkTag(c, p, lt, d);
};
SC.bkbed = (c, p, lt, d) => {
  bg(c, '#18202a', '#070a0e');
  c.fillStyle = '#1e2731'; c.fillRect(0, 380, W, 680); c.fillStyle = '#10161c'; c.fillRect(0, 1060, W, 400);
  // open window, curtain moving
  c.fillStyle = '#0a1a2e'; c.fillRect(680, 440, 240, 300); c.strokeStyle = '#3a4652'; c.lineWidth = 12; c.strokeRect(680, 440, 240, 300);
  c.fillStyle = 'rgba(200,210,220,.35)'; c.beginPath(); c.moveTo(680, 440); c.quadraticCurveTo(740 + 30*Math.sin(lt*2), 600, 690, 740); c.lineTo(680, 740); c.fill();
  // iron bed with a sheet-covered shape (no body detail)
  c.strokeStyle = '#8b939b'; c.lineWidth = 10; c.strokeRect(170, 820, 60, 200); c.beginPath(); c.moveTo(170, 1040); c.lineTo(170, 1100); c.moveTo(850, 1040); c.lineTo(850, 1100); c.stroke();
  c.fillStyle = '#d8dbd6'; c.fillRect(200, 930, 660, 110);
  c.fillStyle = '#c8ccc6'; c.beginPath(); c.moveTo(240, 930); c.quadraticCurveTo(320, 870, 420, 905); c.quadraticCurveTo(620, 880, 820, 910); c.lineTo(840, 935); c.closePath(); c.fill();
  c.fillStyle = '#ffffff'; c.fillRect(150, 640, 150, 90); text(c, 'KISS B.', 225, 686, 36, 'Type', '#222');
  if (p.gone) stamp(c, 'GONE', 540, 600, ease((lt - .25*d)/.18), 110, -.1);
  if (p.notHim){ const a = ease((lt - .6*d)/.25); bkLbl(c, 'NOT KISS', 540, 1180, 66, '#ff3b30', a); }
  bkTag(c, p, lt, d);
};
SC.bknyc = (c, p, lt, d) => {
  bg(c, '#0e1018', '#040508');
  const r = R(31); for (let i = 0; i < 9; i++){ const x = 60 + i*120, h = 300 + r()*400; c.fillStyle = '#141824'; c.fillRect(x, 1040 - h, 110, h);
    c.fillStyle = 'rgba(255,214,120,.5)'; for (let k = 0; k < 10; k++) if (r() > .5) c.fillRect(x + 12 + (k%3)*32, 1040 - h + 20 + Math.floor(k/3)*40, 18, 24); }
  c.fillStyle = '#0a0c10'; c.fillRect(0, 1040, W, 400);
  // subway entrance
  c.fillStyle = '#1d2a1d'; c.fillRect(330, 820, 420, 40); c.fillStyle = '#3a7a3a'; c.fillRect(310, 760, 460, 70); text(c, 'TIMES SQ', 540, 798, 52, 'Anton', '#f2f2e0');
  c.strokeStyle = '#6a6a5a'; c.lineWidth = 8; c.beginPath(); c.moveTo(350, 860); c.lineTo(350, 1040); c.moveTo(730, 860); c.lineTo(730, 1040); c.stroke();
  const xs = [200, 300, 430, 560, 690, 820, 900];
  for (let i = 0; i < xs.length; i++){ const x = xs[i] + Math.sin(lt*.9 + i)*14; bkSil(c, x, 1010, .36 + (i%2)*.03, i === 3 ? '#000' : '#05060a', true); }
  const a = ease((lt - .45*d)/.25); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 8; c.beginPath(); c.arc(560 + Math.sin(lt*.9 + 3)*14, 990, 105, 0, 7); c.stroke(); c.restore();
    text(c, '?', 690, 870, 120, 'Anton', `rgba(255,59,48,${a})`); }
  bkTag(c, p, lt, d); bkLabel(c, p, lt, d);
};
SC.bkcase = (c, p, lt, d) => {
  desk(c);
  const a = ease(lt/.3); c.save(); c.globalAlpha = a; paper(c, 540, 760, 760, 760, .02, '#d8c9a2'); c.translate(540, 760); c.rotate(.02);
  c.fillStyle = '#c4b28a'; c.fillRect(-380, -380, 260, 60); text(c, 'CASE FILE', -250, -350, 36, 'Type', '#3a2a1a');
  text(c, 'SUBJECT: BÉLA KISS', 0, -200, 54, 'Type', '#222'); text(c, 'TINSMITH · CINKOTA', 0, -130, 44, 'Type', '#333');
  text(c, 'VICTIMS FOUND: 24', 0, -40, 50, 'Type', '#222'); text(c, 'LAST SEEN: NEW YORK, 1932?', 0, 30, 44, 'Type', '#5a1010');
  bkSil(c, 0, 250, .38, 'rgba(0,0,0,.85)', true);
  c.restore();
  stamp(c, 'NEVER CAUGHT', 540, 980, ease((lt - (p.stampAt ?? .2)*d)/.18), 84, -.12);
  bkTag(c, p, lt, d);
  if (p.follow) followBox(c, lt, d);
};
