// ===== Dr Crippen / the Hilldrop Crescent cellar (London 1910) + 2007 DNA study. True case. Drawn props + featureless silhouettes only; no body shown. needs bt.js =====
function crSky(c, night){ if (night) bg(c, '#141a26', '#05070b'); else bg(c, '#4a5560', '#1c2228'); }
function crFog(c, lt, a = .18){ const r = R(7); for (let i = 0; i < 7; i++){ const x = (r()*W + lt*14*(i % 2 ? 1 : -1)) % (W + 400) - 200, y = 700 + r()*500; const g = c.createRadialGradient(x, y, 0, x, y, 260); g.addColorStop(0, `rgba(170,180,195,${a})`); g.addColorStop(1, 'rgba(170,180,195,0)'); c.fillStyle = g; c.fillRect(x - 260, y - 260, 520, 520); } }
function crTerrace(c, o = {}){ // Victorian terraced house front, centre house = No. 39
  const y0 = 1120;
  c.fillStyle = '#0d1016'; c.fillRect(0, y0 - 2, W, H - y0);
  for (let h = -1; h <= 1; h++){
    const x = 540 + h*400, main = h === 0;
    c.fillStyle = main ? '#2a241f' : '#1a1714'; c.fillRect(x - 195, 380, 390, y0 - 380);
    c.fillStyle = 'rgba(0,0,0,.25)'; for (let yy = 400; yy < y0; yy += 22) c.fillRect(x - 195, yy, 390, 2);
    c.fillStyle = '#0c0b0a'; c.beginPath(); c.moveTo(x - 210, 385); c.lineTo(x - 150, 300); c.lineTo(x + 150, 300); c.lineTo(x + 210, 385); c.fill();
    c.fillStyle = '#1a1510'; c.fillRect(x + 90, 250, 50, 60);
    const wins = [[x - 110, 470], [x + 60, 470], [x + 60, 720]];
    wins.forEach(([wx, wy], k) => {
      let lit = main ? (o.lit ?? 1) : (h === 1 && k === 1 ? .6 : 0);
      if (main && o.party) lit = 1;
      if (main && o.offAt != null && k === 0) lit = o.lt > o.offAt ? 0 : 1;
      c.fillStyle = lit ? `rgba(255,${190 + 20*lit},${100 + 20*lit},${.45 + .45*lit})` : '#07090c'; c.fillRect(wx - 45, wy - 70, 100, 150);
      c.strokeStyle = '#d8d0bc'; c.lineWidth = 6; c.strokeRect(wx - 45, wy - 70, 100, 150); c.beginPath(); c.moveTo(wx + 5, wy - 70); c.lineTo(wx + 5, wy + 80); c.moveTo(wx - 45, wy + 5); c.lineTo(wx + 55, wy + 5); c.stroke();
      if (lit) btGlow(c, wx + 5, wy + 5, 170, '255,200,120', .22*lit);
      if (main && o.party && lit && k < 2){ c.fillStyle = 'rgba(20,14,8,.75)'; for (let q = 0; q < 2; q++){ const px = wx - 20 + q*45 + Math.sin(o.lt*2 + q + k)*8; c.beginPath(); c.arc(px, wy - 10, 12, 0, 7); c.fill(); c.fillRect(px - 14, wy + 2, 28, 70); } }
    });
    // door + steps
    c.fillStyle = main && o.open ? '#020203' : '#141b22'; c.fillRect(x - 150, 660, 110, 200);
    c.strokeStyle = '#d8d0bc'; c.lineWidth = 6; c.strokeRect(x - 150, 660, 110, 200);
    c.fillStyle = '#d8d0bc'; c.beginPath(); c.arc(x - 95, 660, 55, Math.PI, 0); c.fill(); c.fillStyle = '#2a2a24'; c.beginPath(); c.arc(x - 95, 660, 45, Math.PI, 0); c.fill();
    if (main) text(c, '39', x - 95, 700, 34, 'Anton', '#d8c890');
    c.fillStyle = '#6a665e'; for (let s = 0; s < 3; s++) c.fillRect(x - 165 - s*10, 860 + s*20, 140 + s*20, 20);
    // basement area railings
    c.fillStyle = '#05070a'; c.fillRect(x - 10, 930, 200, 8); for (let r = 0; r < 9; r++) c.fillRect(x - 5 + r*24, 930, 5, 120);
    c.fillStyle = '#06080b'; c.fillRect(x, 990, 180, 130);
  }
  // gas lamp
  c.fillStyle = '#0a0c0f'; c.fillRect(120, 760, 12, 360); c.fillStyle = '#ffd890'; c.fillRect(108, 720, 36, 44); btGlow(c, 126, 742, 300, '255,210,140', .4);
}
SC.crhouse = (c, p, lt, d) => {
  crSky(c, true); crFog(c, lt, .12);
  crTerrace(c, {lit: p.dark ? 0 : 1, party: p.party, offAt: p.offAt != null ? p.offAt*d : null, open: p.open, lt});
  crFog(c, lt, .1);
  btCommon(c, p, lt, d);
};
SC.crnote = (c, p, lt, d) => { // handwritten-style lines on notepaper, crossed out one by one
  bg(c, '#2a2118', '#0d0a07');
  c.save(); c.translate(540, 720); c.rotate(-.025);
  c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(-370, -330, 760, 700); c.fillStyle = '#e9e2cc'; c.fillRect(-380, -350, 760, 700);
  c.strokeStyle = 'rgba(120,100,70,.25)'; c.lineWidth = 2; for (let yy = -250; yy < 330; yy += 60){ c.beginPath(); c.moveTo(-340, yy); c.lineTo(340, yy); c.stroke(); }
  text(c, p.head || 'WHERE IS CORA?', 0, -290, 46, 'Type', '#3a2a14');
  (p.rows || []).forEach((s, i) => { const a = ease((lt - (p.rowAt || [.05, .4, .7])[i]*d)/.2); if (a <= 0) return; c.save(); c.globalAlpha = a;
    text(c, s, 0, -170 + i*150, 52, 'Type', '#1b1b1b');
    const x = (p.cross || []).includes(i) ? ease((lt - ((p.rowAt || [.05, .4, .7])[i + 1] ?? .9)*d + .2)/.25) : 0;
    if (x > 0){ c.font = '52px Type'; const w = c.measureText(s).width; c.strokeStyle = '#b01010'; c.lineWidth = 8; c.beginPath(); c.moveTo(-w/2 - 10, -170 + i*150); c.lineTo(-w/2 - 10 + (w + 20)*x, -175 + i*150); c.stroke(); }
    c.restore(); });
  c.restore();
  btCommon(c, p, lt, d);
};
function crSil(c, x, y, s, o = {}){ // featureless standing figure, side/back; o.hat: 'bowler'|'cap'
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = o.col || '#06070a';
  c.fillRect(-30, -170, 24, 170); c.fillRect(6, -170, 24, 170);
  c.beginPath(); c.moveTo(-58, -160); c.lineTo(-50, -370); c.quadraticCurveTo(0, -395, 50, -370); c.lineTo(58, -160); c.closePath(); c.fill();
  c.fillRect(-74, -360, 22, 160); c.fillRect(52, -360, 22, 160);
  c.beginPath(); c.arc(0, -410, 34, 0, 7); c.fill();
  if (o.hat === 'bowler'){ c.beginPath(); c.ellipse(0, -436, 58, 10, 0, 0, 7); c.fill(); c.beginPath(); c.arc(0, -440, 36, Math.PI, 0); c.fill(); }
  if (o.hat === 'cap'){ c.beginPath(); c.ellipse(4, -436, 42, 18, 0, Math.PI, 0); c.fill(); c.fillRect(-4, -440, 60, 10); }
  c.restore();
}
SC.crparlor = (c, p, lt, d) => { // Victorian parlour: inspector (bowler) and the doctor across a table, lamp between
  bg(c, '#2a1e16', '#0a0705');
  c.fillStyle = '#3a2a1e'; c.fillRect(0, 300, W, 760); c.fillStyle = 'rgba(0,0,0,.25)'; for (let x = 0; x < W; x += 90) c.fillRect(x, 300, 4, 760);
  c.fillStyle = '#1a120c'; c.fillRect(0, 1060, W, 300);
  // framed picture + mantel clock
  c.fillStyle = '#5a4428'; c.fillRect(420, 420, 240, 180); c.fillStyle = '#20180f'; c.fillRect(436, 436, 208, 148);
  c.fillStyle = '#0a0705'; c.fillRect(300, 860, 480, 26); c.fillRect(330, 886, 20, 180); c.fillRect(730, 886, 20, 180);
  c.fillStyle = '#ffd890'; c.fillRect(520, 790, 40, 56); c.fillStyle = '#0a0705'; c.fillRect(530, 846, 20, 16);
  btGlow(c, 540, 815, 420, '255,200,120', .45);
  crSil(c, 230, 1080, 1.05, {hat: 'bowler'}); crSil(c, 850, 1080, 1.0, {});
  btCommon(c, p, lt, d);
};
SC.crcellar = (c, p, lt, d) => { // brick cellar floor, lantern, lifted bricks over a dark gap (nothing shown inside)
  bg(c, '#16120e', '#050403');
  // back wall
  for (let row = 0; row < 14; row++) for (let k = -1; k < 12; k++){ const x = k*100 + (row % 2)*50, y = 300 + row*40; c.fillStyle = (row + k) % 3 ? '#3a261a' : '#43301f'; c.fillRect(x + 3, y + 3, 94, 34); }
  // coal-cellar steps on the left
  c.fillStyle = '#1a1410'; for (let s = 0; s < 6; s++) c.fillRect(0, 520 + s*80, 260 - s*36, 80);
  // floor in perspective
  c.fillStyle = '#2a1d14'; c.beginPath(); c.moveTo(0, 860); c.lineTo(W, 860); c.lineTo(W, 1350); c.lineTo(0, 1350); c.fill();
  c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 3;
  for (let i = 0; i < 10; i++){ const y = 860 + i*i*5.5; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  for (let k = -8; k <= 8; k++){ c.beginPath(); c.moveTo(540 + k*60, 860); c.lineTo(540 + k*190, 1350); c.stroke(); }
  // the opening: dark gap with lifted bricks
  const op = p.open ? ease((lt - (p.openAt || 0)*d)/.6) : (p.gap ? 1 : 0);
  if (op > 0){
    c.fillStyle = '#020101'; c.beginPath(); c.moveTo(380, 1010); c.lineTo(700, 1010); c.lineTo(760, 1140); c.lineTo(330, 1140); c.closePath(); c.fill();
    c.fillStyle = `rgba(2,1,1,${1 - op})`; c.fill();
    const r = R(3); c.fillStyle = '#5a3a26';
    for (let i = 0; i < 12; i++){ const bx = 250 + r()*580, by = 1150 + r()*120; c.save(); c.translate(bx, by); c.rotate((r() - .5)*.8); c.globalAlpha = op; c.fillRect(-42, -14, 84, 28); c.restore(); }
    c.save(); c.globalAlpha = op; c.strokeStyle = '#d8d0bc'; c.lineWidth = 5; c.setLineDash([18, 12]); c.strokeRect(360, 1000, 420, 150); c.restore();
  }
  // spade leaning
  c.fillStyle = '#0a0806'; c.save(); c.translate(900, 1080); c.rotate(.18); c.fillRect(-6, -300, 12, 260); c.fillStyle = '#4a4a48'; c.beginPath(); c.moveTo(-34, -40); c.lineTo(34, -40); c.lineTo(26, 40); c.lineTo(-26, 40); c.fill(); c.restore();
  // poison bottle
  if (p.bottle){ const a = ease((lt - (p.bottleAt ?? .5)*d)/.25); if (a > 0){ c.save(); c.globalAlpha = a; c.translate(200, 1010);
    c.fillStyle = '#2a5a6a'; c.beginPath(); c.roundRect(-40, -110, 80, 130, 10); c.fill(); c.fillRect(-14, -150, 28, 44); c.fillStyle = '#3a2a1a'; c.fillRect(-18, -168, 36, 20);
    c.fillStyle = '#e9e2cc'; c.fillRect(-32, -80, 64, 64); text(c, 'POISON', 0, -48, 18, 'Anton', '#b01010'); c.restore(); } }
  // lantern
  const lx = 600, ly = 880, fl = .9 + .1*Math.sin(lt*17)*Math.sin(lt*5.3);
  c.fillStyle = '#0a0806'; c.fillRect(lx - 30, ly - 60, 60, 80); c.fillStyle = `rgba(255,210,130,${p.out ? .15 : fl})`; c.fillRect(lx - 22, ly - 50, 44, 60);
  if (!p.out) btGlow(c, lx, ly - 20, 560, '255,190,110', .42*fl);
  if (p.dim) { c.fillStyle = `rgba(0,0,0,${p.dim})`; c.fillRect(0, 0, W, H); }
  btCommon(c, p, lt, d);
};
function crShip(c, x, y, s, lt){ // 1900s two-funnel liner, side view, facing right
  c.save(); c.translate(x, y + Math.sin(lt*1.3)*4); c.scale(s, s);
  c.fillStyle = '#0b0d10'; c.beginPath(); c.moveTo(-420, -40); c.lineTo(400, -40); c.lineTo(460, -110); c.lineTo(470, -110); c.lineTo(420, 30); c.lineTo(-400, 30); c.lineTo(-440, -60); c.closePath(); c.fill();
  c.fillStyle = '#d8d0bc'; c.fillRect(-300, -110, 560, 70); c.fillStyle = '#0b0d10'; for (let k = 0; k < 18; k++) c.fillRect(-285 + k*30, -95, 14, 14);
  c.fillStyle = '#ffd890'; for (let k = 0; k < 22; k++) if ((k*7) % 5) c.fillRect(-380 + k*36, -22, 10, 10);
  c.fillStyle = '#c8a86a'; c.fillRect(-150, -230, 60, 120); c.fillRect(60, -230, 60, 120); c.fillStyle = '#0b0d10'; c.fillRect(-150, -240, 60, 26); c.fillRect(60, -240, 60, 26);
  c.fillStyle = '#0b0d10'; c.fillRect(-372, -320, 8, 280); c.fillRect(352, -320, 8, 280);
  c.strokeStyle = 'rgba(200,200,200,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-368, -318); c.lineTo(356, -318); c.stroke();
  // smoke
  for (let k = 0; k < 6; k++){ const t = (lt*.4 + k/6) % 1; c.fillStyle = `rgba(60,62,70,${.5*(1 - t)})`; c.beginPath(); c.arc(-120 - t*260, -260 - t*120, 30 + t*60, 0, 7); c.fill(); c.beginPath(); c.arc(90 - t*260, -260 - t*120, 30 + t*60, 0, 7); c.fill(); }
  c.restore();
}
function crSea(c, lt, night){
  if (night) bg(c, '#0e1522', '#03060a'); else bg(c, '#5a6672', '#2a333c');
  c.fillStyle = night ? '#0a1420' : '#2a3a48'; c.fillRect(0, 900, W, H - 900);
  c.strokeStyle = night ? 'rgba(140,170,200,.18)' : 'rgba(220,230,240,.2)'; c.lineWidth = 3;
  for (let i = 0; i < 26; i++){ const y = 920 + i*i*1.1 + i*10, o = (lt*30*(1 + i*.1)) % 160; c.beginPath(); for (let x = -160 + o; x < W + 160; x += 160){ c.moveTo(x, y); c.quadraticCurveTo(x + 40, y - 6, x + 80, y); } c.stroke(); }
  if (night){ c.fillStyle = '#e8eef4'; c.beginPath(); c.arc(860, 420, 40, 0, 7); c.fill(); btGlow(c, 860, 420, 200, '220,230,255', .25); }
}
SC.crship = (c, p, lt, d) => {
  crSea(c, lt, p.night);
  crShip(c, 540 + (lt - d/2)*12, 930, 1.0, lt);
  if (p.wire){ const a = ease((lt - (p.wireAt || 0)*d)/.2); if (a > 0){ for (let k = 0; k < 4; k++){ const t = (lt*1.1 + k/4) % 1; c.save(); c.globalAlpha = a*(1 - t); c.strokeStyle = '#7cd8ff'; c.lineWidth = 6; c.beginPath(); c.arc(540 + (lt - d/2)*12 - 368*1.0 + 4, 930 - 320, 40 + t*360, -Math.PI*.95, -Math.PI*.05); c.stroke(); c.restore(); } } }
  btCommon(c, p, lt, d);
};
SC.crdeck = (c, p, lt, d) => { // on deck at the rail, from behind: a man in a bowler and a smaller figure in a cap
  crSea(c, lt, false);
  c.fillStyle = '#2a2018'; c.fillRect(0, 1100, W, 300);
  c.fillStyle = '#0a0806'; c.fillRect(0, 1000, W, 14); for (let x = 20; x < W; x += 80) c.fillRect(x, 1000, 10, 110);
  c.fillStyle = '#d8d0bc'; c.fillRect(0, 1000, W, 4);
  const near = p.near ? ease((lt - .1*d)/.5) : 0;
  crSil(c, 430, 1230, 1.0, {hat: 'bowler'}); crSil(c, 600 - near*40, 1230, .82, {hat: 'cap'});
  if (p.ring){ const a = ease((lt - (p.ringAt ?? .4)*d)/.25); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 7; c.beginPath(); c.ellipse(600 - near*40, 1000, 110, 250, 0, 0, 7); c.stroke(); c.restore(); } }
  // lamp on a post
  c.fillStyle = '#ffd890'; c.fillRect(880, 780, 30, 40); btGlow(c, 895, 800, 260, '255,210,140', .35); c.fillStyle = '#0a0806'; c.fillRect(890, 820, 10, 180);
  btCommon(c, p, lt, d);
};
SC.crwire = (c, p, lt, d) => { // Marconi wireless form with the captain's message typing out
  bg(c, '#1a1612', '#070605');
  c.save(); c.translate(540, 740); c.rotate(.02);
  c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(-380, -330, 780, 700); c.fillStyle = '#efe6cc'; c.fillRect(-390, -350, 780, 700);
  c.fillStyle = '#8a1a14'; c.fillRect(-390, -350, 780, 70); text(c, 'MARCONI WIRELESS', 0, -312, 44, 'Anton', '#f6eed8');
  text(c, 'FROM: SS MONTROSE · JULY 1910', 0, -235, 34, 'Type', '#3a2a14');
  c.fillStyle = 'rgba(60,40,20,.5)'; c.fillRect(-350, -205, 700, 3);
  const L = ['HAVE STRONG SUSPICIONS', 'THAT CRIPPEN, LONDON', 'CELLAR MURDERER, AND', 'ACCOMPLICE ARE AMONGST', 'SALOON PASSENGERS.'];
  const total = L.join('').length, shown = Math.floor(total*Math.min(1, lt/(d*.8)));
  let used = 0; L.forEach((s, i) => { const n = Math.max(0, Math.min(s.length, shown - used)); used += s.length; if (n > 0) text(c, s.slice(0, n), -340, -140 + i*80, 46, 'Type', i === 1 || i === 2 ? '#8a1010' : '#1b1b1b', 'left'); });
  c.restore();
  btCommon(c, p, lt, d);
};
SC.crmap = (c, p, lt, d) => { // Atlantic chase: Montrose (slow, Antwerp) vs Laurentic (fast, Liverpool) to Quebec
  bg(c, '#0c1a26', '#050b12');
  c.strokeStyle = 'rgba(120,170,210,.12)'; c.lineWidth = 2; for (let x = 0; x < W; x += 90){ c.beginPath(); c.moveTo(x, 300); c.lineTo(x, 1260); c.stroke(); } for (let y = 300; y < 1270; y += 90){ c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  // land: North America (left), Europe (right) as simple blobs
  c.fillStyle = '#2a3a2e';
  c.beginPath(); c.moveTo(0, 380); c.lineTo(230, 420); c.lineTo(300, 600); c.lineTo(250, 700); c.lineTo(160, 760); c.lineTo(120, 1000); c.lineTo(0, 1100); c.fill();
  c.beginPath(); c.moveTo(W, 420); c.lineTo(900, 470); c.lineTo(860, 560); c.lineTo(900, 640); c.lineTo(870, 720); c.lineTo(930, 800); c.lineTo(W, 820); c.fill();
  c.beginPath(); c.ellipse(840, 600, 34, 60, .2, 0, 7); c.fill(); // British Isles
  const Q = [240, 660], LIV = [830, 590], ANT = [930, 650];
  const dot = (pt, col, lab, ly) => { c.fillStyle = col; c.beginPath(); c.arc(pt[0], pt[1], 12, 0, 7); c.fill(); text(c, lab, pt[0] + (lab === 'QUEBEC' ? 40 : 0), pt[1] + (ly || 40), 40, 'VT', '#d7fbe9'); };
  dot(Q, '#ffd34a', 'QUEBEC', 150); dot(LIV, '#7cd8ff', 'LIVERPOOL', -36); dot(ANT, '#ff8a6a', 'ANTWERP', 44);
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0])*t, a[1] + (b[1] - a[1])*t];
  const tm = Math.min(1, lt/d), mont = lerp(ANT, Q, .2 + .68*ease(tm)), laur = lerp(LIV, Q, Math.min(1, .05 + 1.6*ease(tm)));
  c.setLineDash([14, 10]); c.lineWidth = 5; c.strokeStyle = '#ff8a6a'; c.beginPath(); c.moveTo(...ANT); c.lineTo(...mont); c.stroke(); c.strokeStyle = '#7cd8ff'; c.beginPath(); c.moveTo(...LIV); c.lineTo(...laur); c.stroke(); c.setLineDash([]);
  const ship = (pt, col, lab, oy) => { c.fillStyle = col; c.beginPath(); c.moveTo(pt[0] - 26, pt[1]); c.lineTo(pt[0] + 26, pt[1]); c.lineTo(pt[0] + 16, pt[1] + 16); c.lineTo(pt[0] - 16, pt[1] + 16); c.fill(); text(c, lab, pt[0], pt[1] + oy, 34, 'Anton', col); };
  ship(mont, '#ff8a6a', 'MONTROSE', 64); ship(laur, '#7cd8ff', 'LAURENTIC · DEW', -40);
  btCommon(c, p, lt, d);
};
SC.crslide = (c, p, lt, d) => { // microscope slide under a lamp, magnified circle
  bg(c, '#0c1418', '#030607');
  const a = ease(lt/.3); c.save(); c.globalAlpha = a; c.translate(540, 560);
  c.fillStyle = 'rgba(200,230,255,.18)'; c.fillRect(-330, -70, 660, 140); c.strokeStyle = 'rgba(220,240,255,.6)'; c.lineWidth = 3; c.strokeRect(-330, -70, 660, 140);
  c.fillStyle = '#e9e2cc'; c.fillRect(-330, -70, 170, 140); text(c, '1910', -245, -20, 40, 'Type', '#3a2a14'); text(c, 'EXHIBIT', -245, 30, 28, 'Type', '#3a2a14');
  c.fillStyle = 'rgba(220,120,140,.7)'; c.beginPath(); c.ellipse(80, 0, 60, 30, .3, 0, 7); c.fill();
  c.restore();
  const m = ease((lt - .3*d)/.3); if (m > 0){ c.save(); c.globalAlpha = m; c.beginPath(); c.arc(540, 960, 230, 0, 7); c.fillStyle = '#f2d6dc'; c.fill(); c.clip();
    const r = R(9); for (let i = 0; i < 60; i++){ c.fillStyle = `rgba(150,50,110,${.3 + r()*.4})`; c.beginPath(); c.ellipse(310 + r()*460, 730 + r()*460, 14 + r()*16, 10 + r()*10, r()*3, 0, 7); c.fill(); }
    c.restore(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 26; c.beginPath(); c.arc(540, 960, 242, 0, 7); c.stroke(); c.globalAlpha = 1;
    c.strokeStyle = 'rgba(120,200,255,.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(620, 640); c.lineTo(680, 730); c.stroke(); }
  btCommon(c, p, lt, d);
};
SC.crdna = (c, p, lt, d) => { // two DNA band columns side by side: CORA'S FAMILY vs CELLAR SAMPLE
  bg(c, '#0c1418', '#030607');
  const cols = [[330, "CORA'S FAMILY", '#7cd8ff'], [750, 'CELLAR SAMPLE', '#ff7a5a']];
  cols.forEach(([x, lab, col], j) => { const a = ease((lt - j*.12*d)/.25); if (a <= 0) return; c.save(); c.globalAlpha = a;
    c.fillStyle = 'rgba(255,255,255,.05)'; c.fillRect(x - 140, 380, 280, 640); text(c, lab, x, 350, 40, 'VT', '#d7fbe9');
    const r = R(j ? 77 : 12); for (let k = 0; k < 16; k++){ const y = 410 + k*38 + r()*10, w = 90 + r()*150; c.fillStyle = col; c.globalAlpha = a*(.45 + r()*.55); c.fillRect(x - w/2, y, w, 12); }
    c.restore(); });
  const n = ease((lt - (p.noAt ?? .35)*d)/.2); if (n > 0) stamp(c, 'NO MATCH', 540, 700, n, 110, -.1);
  const m = ease((lt - (p.maleAt ?? .7)*d)/.2); if (m > 0){ c.save(); c.globalAlpha = m; c.fillStyle = 'rgba(0,0,0,.85)'; c.fillRect(220, 1060, 640, 130); c.strokeStyle = '#ff3b30'; c.lineWidth = 5; c.strokeRect(220, 1060, 640, 130); text(c, 'SAMPLE: MALE', 540, 1127, 76, 'Anton', '#ff3b30'); c.restore(); }
  btCommon(c, p, lt, d);
};
