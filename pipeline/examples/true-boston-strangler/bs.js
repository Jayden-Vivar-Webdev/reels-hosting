// ===== The Boston Strangler (1962-64) + 2013 water-bottle DNA. True case. Drawn props + featureless silhouettes only; no victims shown, no violence shown. needs bt.js, bundy.js, ns.js, cr.js =====
function bsBrick(c, x, y, w, h, col){ c.fillStyle = col; c.fillRect(x, y, w, h); c.fillStyle = 'rgba(0,0,0,.22)'; for (let yy = y + 18; yy < y + h; yy += 20) c.fillRect(x, yy, w, 2); }
SC.bsstreet = (c, p, lt, d) => { // Boston brick rowhouses at night, gas lamps; windows lit, going dark one by one
  bg(c, '#18202c', '#05070a');
  const r = R(5); c.fillStyle = 'rgba(220,230,255,.45)'; for (let i = 0; i < 40; i++){ c.beginPath(); c.arc(r()*W, 160 + r()*260, .8 + r()*1.2, 0, 7); c.fill(); }
  const y0 = 1150, cols = ['#4a2a22', '#3e241e', '#52302a', '#40261f'];
  let k = 0;
  for (let h = 0; h < 4; h++){
    const x = 30 + h*260, top = 420 + (h % 2)*40;
    bsBrick(c, x, top, 250, y0 - top, cols[h]);
    c.fillStyle = '#14100e'; c.fillRect(x - 6, top - 24, 262, 26);
    for (let row = 0; row < 3; row++) for (let col = 0; col < 2; col++){
      const wx = x + 40 + col*110, wy = top + 50 + row*190;
      if (row === 2 && col === 0){ // front door
        c.fillStyle = '#0c0f14'; c.fillRect(wx, wy + 20, 80, 150); c.strokeStyle = '#cfc6b0'; c.lineWidth = 5; c.strokeRect(wx, wy + 20, 80, 150); continue; }
      const order = (k * 7) % 11; k++;
      let lit = p.dark ? (order < 2 ? 1 : 0) : 1;
      if (p.offAt != null && lit) lit = lt > (p.offAt + order*.045)*d ? 0 : 1;
      c.fillStyle = lit ? 'rgba(255,205,120,.85)' : '#07090c'; c.fillRect(wx, wy, 70, 110);
      c.strokeStyle = '#d8d0bc'; c.lineWidth = 5; c.strokeRect(wx, wy, 70, 110); c.beginPath(); c.moveTo(wx, wy + 55); c.lineTo(wx + 70, wy + 55); c.stroke();
      if (lit) btGlow(c, wx + 35, wy + 55, 110, '255,200,120', .18);
    }
  }
  c.fillStyle = '#0b0d10'; c.fillRect(0, y0, W, H - y0); c.fillStyle = '#26292e'; c.fillRect(0, y0, W, 26);
  [[150, 1150], [930, 1150]].forEach(([lx, ly]) => { c.fillStyle = '#050607'; c.fillRect(lx - 6, ly - 300, 12, 300); c.fillRect(lx - 22, ly - 330, 44, 40); btGlow(c, lx, ly - 310, 150, '255,220,150', .45); c.fillStyle = 'rgba(255,225,160,.9)'; c.fillRect(lx - 16, ly - 324, 32, 28); });
  btCommon(c, p, lt, d);
};
SC.bsdoor = (c, p, lt, d) => { // apartment door seen from inside: chain lock, peephole; it opens toward the lit hallway, a featureless silhouette in the gap
  bg(c, '#2a2420', '#0c0a08');
  c.fillStyle = '#3a312a'; c.fillRect(0, 300, W, 900); c.fillStyle = 'rgba(0,0,0,.25)'; for (let x = 0; x < W; x += 90) c.fillRect(x, 300, 3, 900);
  c.fillStyle = '#1a1512'; c.fillRect(0, 1180, W, 740); c.fillStyle = '#5a4a3a'; c.fillRect(0, 1180, W, 14);
  const dx = 330, dy = 430, dw = 420, dh = 750;
  c.fillStyle = '#d8ceb8'; c.fillRect(dx - 26, dy - 26, dw + 52, dh + 26);
  const o = p.open ? ease((lt - (p.openAt ?? .5)*d)/.5) : 0;
  // hallway light beyond
  c.fillStyle = '#e9d39a'; c.fillRect(dx, dy, dw, dh);
  const g = c.createLinearGradient(0, dy, 0, dy + dh); g.addColorStop(0, 'rgba(255,240,200,.2)'); g.addColorStop(1, 'rgba(120,90,50,.5)'); c.fillStyle = g; c.fillRect(dx, dy, dw, dh);
  if (o > 0){ // silhouette in the doorway (no features)
    c.save(); c.globalAlpha = Math.min(1, o*1.5); c.fillStyle = '#0a0806';
    const sx = dx + 150, sy = dy + dh;
    c.beginPath(); c.ellipse(sx, sy - 560, 46, 56, 0, 0, 7); c.fill();
    c.beginPath(); c.moveTo(sx - 110, sy); c.lineTo(sx - 100, sy - 430); c.quadraticCurveTo(sx - 90, sy - 490, sx - 30, sy - 500); c.lineTo(sx + 30, sy - 500); c.quadraticCurveTo(sx + 90, sy - 490, sx + 100, sy - 430); c.lineTo(sx + 110, sy); c.fill();
    c.restore();
  }
  // the door panel swinging inward (to the right)
  const pw = dw*(1 - .78*o);
  c.fillStyle = '#5b3d28'; c.fillRect(dx + dw - pw, dy, pw, dh);
  c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 6; c.strokeRect(dx + dw - pw + 40*(pw/dw), dy + 60, pw - 80*(pw/dw), 280); c.strokeRect(dx + dw - pw + 40*(pw/dw), dy + 400, pw - 80*(pw/dw), 290);
  if (o < .3){
    c.fillStyle = '#c9a54a'; c.beginPath(); c.arc(dx + 60, dy + 400, 16, 0, 7); c.fill(); // knob
    c.fillStyle = '#111'; c.beginPath(); c.arc(dx + dw/2, dy + 200, 10, 0, 7); c.fill(); c.strokeStyle = '#c9a54a'; c.lineWidth = 4; c.stroke(); // peephole
    // chain lock, hanging unfastened
    c.fillStyle = '#c9a54a'; c.fillRect(dx - 70, dy + 300, 40, 70); c.fillRect(dx + 50, dy + 310, 60, 26);
    c.strokeStyle = '#b8b8b8'; c.lineWidth = 5; for (let i = 0; i < 7; i++){ c.beginPath(); c.ellipse(dx - 50, dy + 380 + i*20, 7, 11, 0, 0, 7); c.stroke(); }
  }
  btGlow(c, dx + dw/2, dy + dh/2, 520, '255,220,150', .12 + .25*o);
  if (p.hush) { c.fillStyle = `rgba(0,0,0,${p.dim || 0})`; c.fillRect(0, 0, W, H); }
  btCommon(c, p, lt, d);
};
SC.bshosp = (c, p, lt, d) => { // large institutional building at night behind a fence, rows of barred windows
  bg(c, '#1a2230', '#06080c');
  c.fillStyle = '#2b2e33'; c.fillRect(110, 480, 860, 640); c.fillStyle = '#1c1e22'; c.fillRect(420, 380, 240, 120); c.fillStyle = '#121417'; c.beginPath(); c.moveTo(400, 385); c.lineTo(540, 300); c.lineTo(680, 385); c.fill();
  for (let row = 0; row < 4; row++) for (let col = 0; col < 8; col++){
    const wx = 150 + col*102, wy = 530 + row*140, lit = ((row*8 + col)*5 % 7) < 2;
    c.fillStyle = lit ? 'rgba(255,230,170,.75)' : '#0b0d10'; c.fillRect(wx, wy, 60, 90);
    c.fillStyle = '#0a0a0a'; for (let b = 1; b < 4; b++) c.fillRect(wx + b*15 - 2, wy, 4, 90);
  }
  c.fillStyle = '#0c0d10'; c.fillRect(0, 1120, W, 800);
  c.strokeStyle = 'rgba(160,170,180,.5)'; c.lineWidth = 3; for (let x = 0; x < W; x += 28){ c.beginPath(); c.moveTo(x, 1000); c.lineTo(x + 28, 1160); c.moveTo(x + 28, 1000); c.lineTo(x, 1160); c.stroke(); }
  c.fillStyle = '#16181c'; for (let x = 0; x < W; x += 180) c.fillRect(x, 980, 12, 190);
  const sl = Math.sin(lt*.9)*.5; c.save(); c.globalAlpha = .18; c.fillStyle = '#fff6d0'; c.beginPath(); c.moveTo(540, 300); c.lineTo(540 + Math.sin(sl)*900 - 160, 1150); c.lineTo(540 + Math.sin(sl)*900 + 160, 1150); c.fill(); c.restore();
  btCommon(c, p, lt, d);
};
SC.bsdna = (c, p, lt, d) => { // two DNA band ladders: left vs right -> result banner
  bg(c, '#0c1418', '#030607');
  const same = !!p.match;
  [[320, p.left || 'CRIME SCENE', '#ff7a5a', 12], [760, p.right || 'SUSPECT', '#7cd8ff', same ? 12 : 77]].forEach(([x, lab, col, seed], j) => {
    const a = ease((lt - j*.12*d)/.25); if (a <= 0) return; c.save(); c.globalAlpha = a;
    c.fillStyle = 'rgba(255,255,255,.05)'; c.fillRect(x - 150, 410, 300, 600); text(c, lab, x, 380, 40, 'VT', '#d7fbe9');
    const r = R(seed); for (let k = 0; k < 15; k++){ const y = 440 + k*38 + r()*10, w = 90 + r()*160; c.fillStyle = col; c.globalAlpha = a*(.45 + r()*.55); c.fillRect(x - w/2, y, w, 12); }
    c.restore(); });
  const sc = ease((lt - .3*d)/.5); if (sc > 0 && sc < 1){ c.fillStyle = 'rgba(120,255,180,.5)'; c.fillRect(150, 440 + sc*560, 780, 4); }
  const m = ease((lt - (p.resAt ?? .62)*d)/.2);
  if (m > 0){ c.save(); c.globalAlpha = m; c.fillStyle = 'rgba(0,0,0,.85)'; c.fillRect(170, 1060, 740, 130); c.strokeStyle = p.resCol || '#ff3b30'; c.lineWidth = 5; c.strokeRect(170, 1060, 740, 130); text(c, p.res || 'MATCH', 540, 1127, 74, 'Anton', p.resCol || '#ff3b30'); c.restore(); }
  btCommon(c, p, lt, d);
};
SC.bsbottle = (c, p, lt, d) => { // daytime city street: plastic water bottle left on a low wall; a gloved hand bags it; unmarked car watching
  bg(c, '#6c7884', '#2a3038');
  c.fillStyle = '#3a3e44'; c.fillRect(0, 380, W, 560); c.fillStyle = 'rgba(0,0,0,.2)'; for (let x = 0; x < W; x += 140) c.fillRect(x, 380, 4, 560);
  for (let i = 0; i < 4; i++){ c.fillStyle = 'rgba(180,200,215,.35)'; c.fillRect(60 + i*260, 450, 180, 200); }
  c.fillStyle = '#4c4a46'; c.fillRect(0, 940, W, 980); c.fillStyle = '#6a665e'; c.fillRect(0, 940, W, 18);
  // unmarked car on the left with a featureless driver silhouette
  c.save(); c.translate(-40, 0); c.fillStyle = '#1c232c'; c.beginPath(); c.moveTo(0, 1150); c.lineTo(0, 1010); c.lineTo(120, 1000); c.lineTo(200, 920); c.lineTo(380, 920); c.lineTo(440, 1000); c.lineTo(470, 1010); c.lineTo(470, 1150); c.fill();
  c.fillStyle = 'rgba(150,170,190,.5)'; c.beginPath(); c.moveTo(215, 935); c.lineTo(370, 935); c.lineTo(420, 998); c.lineTo(160, 998); c.fill();
  c.fillStyle = '#0a0c0e'; c.beginPath(); c.ellipse(300, 960, 26, 32, 0, 0, 7); c.fill(); c.fillRect(270, 980, 60, 20);
  c.fillStyle = '#060708'; c.beginPath(); c.arc(110, 1150, 46, 0, 7); c.arc(380, 1150, 46, 0, 7); c.fill(); c.restore();
  // low wall + bottle
  c.fillStyle = '#7a7268'; c.fillRect(540, 1000, 460, 70); c.fillStyle = '#5e574e'; c.fillRect(540, 1060, 460, 90);
  const bx = 800, by = 1000;
  const lift = ease((lt - (p.bagAt ?? .55)*d)/.4);
  c.save(); c.translate(bx, by - lift*120);
  c.fillStyle = 'rgba(200,230,255,.55)'; c.fillRect(-22, -110, 44, 110); c.fillStyle = 'rgba(200,230,255,.75)'; c.fillRect(-12, -132, 24, 24); c.fillStyle = '#2f7fd0'; c.fillRect(-14, -146, 28, 16);
  c.fillStyle = '#2f7fd0'; c.fillRect(-22, -75, 44, 30); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(-14, -102, 6, 90);
  if (lift > 0){ c.fillStyle = '#e8e8ea'; c.beginPath(); c.ellipse(0, -160, 48, 34, 0, 0, 7); c.fill(); c.fillRect(-30, -230, 60, 80); } // gloved hand
  c.restore();
  const ring = ease((lt - .2*d)/.3); if (ring > 0 && lift < .1){ c.strokeStyle = `rgba(255,59,48,${ring})`; c.lineWidth = 6; c.beginPath(); c.arc(bx, by - 60, 110 + 10*Math.sin(lt*6), 0, 7); c.stroke(); }
  const ev = ease((lt - (p.bagAt ?? .55)*d - .4)/.3); if (ev > 0){ c.save(); c.globalAlpha = ev; c.fillStyle = '#f3f0e6'; c.fillRect(610, 700, 340, 150); c.strokeStyle = '#b01010'; c.lineWidth = 5; c.strokeRect(610, 700, 340, 150); text(c, 'EVIDENCE', 780, 750, 52, 'Anton', '#b01010'); text(c, 'WATER BOTTLE', 780, 810, 36, 'Type', '#1b1b1b'); c.restore(); }
  btCommon(c, p, lt, d);
};
SC.bsgrave = (c, p, lt, d) => { // cemetery at night: blank headstone, white forensic tent, floodlights, a shovel in fresh earth
  bg(c, '#121822', '#040507');
  c.fillStyle = '#0d1410'; c.fillRect(0, 1000, W, 920);
  const r = R(3); for (let i = 0; i < 7; i++){ const x = 60 + i*150 + r()*30, h = 70 + r()*40; c.fillStyle = '#2a2e33'; c.fillRect(x, 1000 - h, 60, h); c.beginPath(); c.arc(x + 30, 1000 - h, 30, Math.PI, 0); c.fill(); }
  // floodlights
  [[140, 640], [940, 640]].forEach(([x, y]) => { c.fillStyle = '#0a0b0c'; c.fillRect(x - 5, y, 10, 420); c.fillStyle = '#f4f2e8'; c.fillRect(x - 40, y - 30, 80, 40); btGlow(c, x, y, 380, '240,240,225', .28); });
  // tent
  c.fillStyle = '#d9dade'; c.beginPath(); c.moveTo(300, 1120); c.lineTo(330, 820); c.lineTo(540, 740); c.lineTo(750, 820); c.lineTo(780, 1120); c.fill();
  c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.moveTo(540, 740); c.lineTo(750, 820); c.lineTo(780, 1120); c.lineTo(540, 1120); c.fill();
  c.fillStyle = '#1a1612'; c.fillRect(470, 920, 140, 200);
  // headstone (blank) + earth + shovel
  c.fillStyle = '#5d6166'; c.fillRect(820, 960, 120, 170); c.beginPath(); c.arc(880, 960, 60, Math.PI, 0); c.fill();
  c.fillStyle = '#2b1e14'; c.beginPath(); c.ellipse(220, 1160, 150, 40, 0, 0, 7); c.fill();
  c.save(); c.translate(250, 1140); c.rotate(-.35); c.fillStyle = '#4a3a28'; c.fillRect(-6, -230, 12, 200); c.fillStyle = '#7a7e84'; c.fillRect(-28, -40, 56, 70); c.restore();
  c.fillStyle = 'rgba(255,214,0,.9)'; c.fillRect(0, 1190, W, 22); for (let x = 0; x < W; x += 120){ c.fillStyle = '#111'; c.fillRect(x, 1190, 50, 22); }
  btCommon(c, p, lt, d);
};
