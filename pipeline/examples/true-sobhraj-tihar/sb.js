// ===== Charles Sobhraj, "the Serpent" (Tihar escape, New Delhi 1986). True case. Silhouettes only, never his face; no gore; victims not named =====
// needs bt.js (btCommon, btGlow, btLbl) and ss.js (ssPerson) loaded first
function sbRoom(c, o = {}){ // bare prison mess room: green-grey wall, barred window, door
  bg(c, '#3a4440', '#121614'); btGlow(c, 540, 380, 620, '255,230,170', o.dim ? .12 : .26);
  c.fillStyle = '#2f3834'; c.fillRect(0, 300, W, 560); c.fillStyle = '#26302c'; c.fillRect(0, 760, W, 100);
  // barred window
  c.fillStyle = '#0c1018'; c.fillRect(110, 380, 220, 200); c.fillStyle = 'rgba(160,190,230,.25)'; c.beginPath(); c.arc(240, 440, 22, 0, 7); c.fill();
  c.fillStyle = '#4a524e'; for (let x = 130; x < 330; x += 40) c.fillRect(x, 380, 10, 200); c.fillRect(110, 470, 220, 10);
  // door (open?)
  c.fillStyle = '#1a201d'; c.fillRect(790, 400, 190, 460);
  if (o.open){ c.fillStyle = 'rgba(255,225,160,.55)'; c.fillRect(800, 410, 170, 450); c.fillStyle = '#3a4440'; c.beginPath(); c.moveTo(800, 410); c.lineTo(740, 380); c.lineTo(740, 890); c.lineTo(800, 860); c.fill(); }
  else { c.fillStyle = '#2c3430'; c.fillRect(800, 410, 170, 450); c.fillStyle = '#6a706c'; c.fillRect(940, 620, 18, 40); }
  // lamp
  c.fillStyle = '#111'; c.fillRect(538, 300, 4, 70); c.fillStyle = '#ffe6a8'; c.beginPath(); c.ellipse(540, 380, 60, 18, 0, 0, Math.PI); c.fill();
  c.fillStyle = '#1c1e1c'; c.fillRect(0, 860, W, 1060);
}
function sbGuard(c, x, y, s, o = {}){ // seated guard behind the table: shoulders, head, peaked cap (pure silhouette)
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = o.col || '#06080a';
  if (o.asleep){ // slumped forward, head down on the table
    c.beginPath(); c.moveTo(-80, 0); c.quadraticCurveTo(-90, -110, -20, -120); c.lineTo(40, -110); c.quadraticCurveTo(95, -80, 90, 0); c.closePath(); c.fill();
    c.beginPath(); c.ellipse(70, -10, 46, 38, .5, 0, 7); c.fill();
    c.save(); c.translate(150, 10); c.rotate(.35); c.fillRect(-46, -14, 92, 18); c.beginPath(); c.ellipse(0, -14, 34, 20, 0, Math.PI, 0); c.fill(); c.restore(); // cap knocked onto the table
  } else {
    c.beginPath(); c.moveTo(-95, 0); c.quadraticCurveTo(-100, -150, -40, -165); c.lineTo(40, -165); c.quadraticCurveTo(100, -150, 95, 0); c.closePath(); c.fill();
    c.fillRect(-16, -195, 32, 40); c.beginPath(); c.ellipse(0, -232, 40, 48, 0, 0, 7); c.fill();
    c.fillRect(-50, -282, 100, 22); c.fillRect(-62, -264, 124, 12); c.fillStyle = '#b8962e'; c.fillRect(-12, -278, 24, 14);
  }
  c.restore();
}
function sbSweets(c, x, y, s, n = 9){ // steel tray of round sweets (laddoo-style balls)
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#9aa0a4'; c.beginPath(); c.ellipse(0, 0, 170, 52, 0, 0, 7); c.fill(); c.fillStyle = '#c4cacd'; c.beginPath(); c.ellipse(0, -6, 150, 42, 0, 0, 7); c.fill();
  const P = [[-90, -10], [-30, -18], [30, -18], [90, -10], [-60, -40], [0, -44], [60, -40], [-30, -66], [30, -66]];
  P.slice(0, n).forEach(([px, py]) => { const g = c.createRadialGradient(px - 10, py - 12, 4, px, py, 30); g.addColorStop(0, '#ffd27a'); g.addColorStop(1, '#c07818'); c.fillStyle = g; c.beginPath(); c.arc(px, py, 30, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; for (let k = 0; k < 5; k++){ c.fillRect(px - 14 + k*7, py - 8 + (k % 2)*10, 3, 3); } });
  c.restore();
}
function sbCake(c, x, y, s){ c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#e8dcc8'; c.fillRect(-90, -90, 180, 90); c.fillStyle = '#c4462e'; c.fillRect(-90, -90, 180, 16); c.fillStyle = '#f6efe2'; c.beginPath(); c.ellipse(0, -90, 90, 22, 0, 0, 7); c.fill();
  [-40, 0, 40].forEach(cx => { c.fillStyle = '#7ab0e0'; c.fillRect(cx - 5, -150, 10, 50); c.fillStyle = '#ffd25a'; c.beginPath(); c.ellipse(cx, -162, 8, 14, 0, 0, 7); c.fill(); btGlow(c, cx, -160, 50, '255,200,90', .35); });
  c.restore(); }
function sbTable(c){ c.fillStyle = '#4a3624'; c.fillRect(60, 1000, 960, 40); c.fillStyle = '#5c4630'; c.beginPath(); c.moveTo(60, 1000); c.lineTo(160, 900); c.lineTo(920, 900); c.lineTo(1020, 1000); c.closePath(); c.fill(); c.fillStyle = '#2a1e12'; c.fillRect(100, 1040, 26, 160); c.fillRect(954, 1040, 26, 160); }
SC.sbparty = (c, p, lt, d) => { // the birthday party: cake, tray of sweets, guards around the table (asleep when p.asleep)
  sbRoom(c, {open: p.open && lt > (p.openAt ?? .3)*d, dim: p.asleep});
  if (p.banner){ c.fillStyle = '#d8c070'; c.beginPath(); c.moveTo(360, 420); c.quadraticCurveTo(560, 500, 760, 420); c.lineTo(760, 470); c.quadraticCurveTo(560, 550, 360, 470); c.fill(); text(c, 'HAPPY BIRTHDAY', 560, 470, 40, 'Anton', '#7a1a10'); }
  const G = [[230, 900, .8], [430, 905, .82], [680, 905, .82], [880, 900, .8]];
  G.forEach(([x, y, s], i) => { const sl = p.asleep && lt > ((p.sleepAt ?? 0) + i*.08)*d; sbGuard(c, x, sl ? y + 40 : y, s, {asleep: sl}); });
  sbTable(c);
  if (p.cake !== false) sbCake(c, 380, 960, .9);
  sbSweets(c, 680, 960, .9, p.eaten ? 3 : 9);
  if (p.walker){ const a = ease((lt - (p.walkAt ?? .35)*d)/(d*.5)); if (a > 0){ c.save(); c.globalAlpha = Math.min(1, a*3); btWalker(c, 880 + a*20, 860 - a*20, .5 - a*.12, lt); c.restore(); } }
  c.fillStyle = `rgba(0,0,0,${p.dark ?? 0})`; c.fillRect(0, 0, W, H);
  btCommon(c, p, lt, d);
};
SC.sbpills = (c, p, lt, d) => { // close-up: tray of sweets + spilled pill bottle
  desk(c);
  sbSweets(c, 470, 820, 2.0, 9);
  c.save(); c.translate(820, 760); c.rotate(1.25); c.fillStyle = '#b86a1e'; c.globalAlpha = .9; c.fillRect(-60, -110, 120, 200); c.globalAlpha = 1; c.fillStyle = '#eee'; c.fillRect(-64, -150, 128, 46); c.fillStyle = '#f2efe6'; c.fillRect(-52, -60, 104, 90); c.fillStyle = '#444'; for (let k = 0; k < 4; k++) c.fillRect(-40, -44 + k*18, 80 - k*10, 6); c.restore();
  const r = R(4); const a = ease((lt - .15*d)/(d*.5));
  for (let i = 0; i < 14; i++){ const px = 700 - r()*260*a, py = 700 + r()*240; c.save(); c.translate(px, py); c.rotate(r()*3); c.fillStyle = '#f4f4f0'; c.beginPath(); c.roundRect(-20, -9, 40, 18, 9); c.fill(); c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(-1, -9, 2, 18); c.restore(); }
  btCommon(c, p, lt, d);
};
function sbPalm(c, x, y, s, col){ c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = col; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(30, -260, -10, -520); c.stroke(); c.fillStyle = col;
  for (let k = 0; k < 7; k++){ const an = -Math.PI/2 + (k - 3)*.48; c.save(); c.translate(-10, -520); c.rotate(an); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(110, -40, 230, 30); c.quadraticCurveTo(110, -10, 0, 14); c.fill(); c.restore(); }
  c.restore(); }
SC.sbroad = (c, p, lt, d) => { // 1970s hippie-trail road at dusk: backpackers walking, a stranger waiting by the roadside
  bg(c, '#e08a4a', '#2a1a20'); btGlow(c, 540, 760, 420, '255,200,120', .45);
  c.fillStyle = '#ffd08a'; c.beginPath(); c.arc(540, 800, 90, 0, 7); c.fill();
  c.fillStyle = '#3a2228'; c.fillRect(0, 860, W, 1060);
  c.fillStyle = '#5a3a34'; c.beginPath(); c.moveTo(470, 860); c.lineTo(610, 860); c.lineTo(980, 1400); c.lineTo(100, 1400); c.closePath(); c.fill();
  sbPalm(c, 120, 900, 1, '#1a0e12'); sbPalm(c, 960, 920, .85, '#1a0e12');
  // backpackers from behind (packs on)
  [[420, 1180, .45], [560, 1160, .42]].forEach(([x, y, s]) => { btWalker(c, x, y, s, lt + x); c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#2a1810'; c.beginPath(); c.roundRect(-60, -350, 120, 170, 24); c.fill(); c.restore(); });
  if (p.stranger){ const a = ease((lt - (p.strangerAt ?? .2)*d)/.5); c.save(); c.globalAlpha = a; ssPerson(c, 820, 1150, .5); c.restore(); }
  btCommon(c, p, lt, d);
};
SC.sbbig = (c, p, lt, d) => { // big number on a case-file background
  bg(c, '#241c16', '#0b0907');
  c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(150, 420, 780, 560);
  if (p.pre) text(c, p.pre, 540, 500, 64, 'Anton', '#e8e4d8');
  const n = p.n ? Math.max(1, Math.round(p.n*ease(lt/(d*.5)))) : null;
  text(c, n !== null ? String(n) : p.big, 540, 690, 260, 'Anton', '#ff3b30');
  text(c, p.sub || '', 540, 890, 64, 'Anton', '#e8e4d8');
  btCommon(c, p, lt, d);
};
// timeline: India sentence vs Thailand's 20-year limit
SC.sbtl = (c, p, lt, d) => {
  bg(c, '#1c2026', '#07080a');
  const X0 = 140, X1 = 940, y0 = 1976, y1 = 2000, xx = y => X0 + (y - y0)/(y1 - y0)*(X1 - X0);
  c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(90, 420, 900, 600);
  text(c, p.head || 'HIS TIME IN INDIA', 540, 480, 52, 'Anton', '#e8e4d8');
  c.fillStyle = '#5a6068'; c.fillRect(X0, 800, X1 - X0, 6);
  [1976, 1986, 1997].forEach(y => { c.fillRect(xx(y) - 3, 790, 6, 26); text(c, String(y), xx(y), 850, 38, 'VT', '#cfd8d4'); });
  // base bar: 1976 -> original end (~1987)
  const base = 1987, ext = 1997;
  const a0 = p.phase === 0 ? ease(lt/(d*.45)) : 1;
  c.fillStyle = '#d8b44a'; c.fillRect(xx(1976), 700, (xx(base) - xx(1976))*a0, 60);
  text(c, 'PRISON', xx(1976) + 20, 730, 36, 'Anton', '#1a1408', 'left');
  if (p.phase === 0){ const a = ease((lt - .5*d)/.3); if (a > 0){ c.save(); c.globalAlpha = a; c.fillStyle = '#ff3b30'; c.beginPath(); c.moveTo(xx(base) + 10, 715); c.lineTo(xx(base) + 120, 715); c.lineTo(xx(base) + 120, 690); c.lineTo(xx(base) + 170, 730); c.lineTo(xx(base) + 120, 770); c.lineTo(xx(base) + 120, 745); c.lineTo(xx(base) + 10, 745); c.fill(); text(c, 'THAILAND', xx(base) + 120, 640, 52, 'Anton', '#ff3b30'); c.restore(); } }
  if (p.phase >= 1){ const a = p.phase === 1 ? ease((lt - .35*d)/(d*.4)) : 1; c.fillStyle = '#ff7a3a'; c.fillRect(xx(base), 700, (xx(ext) - xx(base))*a, 60); if (a > .3) text(c, '+10 YEARS', (xx(base) + xx(ext))/2, 730, 38, 'Anton', '#1a0a04'); }
  if (p.phase === 2){ const lx = xx(1995.5), a = ease((lt - .15*d)/.4); c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 6; c.setLineDash([16, 10]); c.beginPath(); c.moveTo(lx, 560); c.lineTo(lx, 960); c.stroke(); c.setLineDash([]); text(c, "THAI CASE", lx - 14, 590, 40, 'Anton', '#ff3b30', 'right'); text(c, 'TIME LIMIT', lx - 14, 636, 40, 'Anton', '#ff3b30', 'right'); c.restore(); }
  btCommon(c, p, lt, d);
};
SC.sbgate = (c, p, lt, d) => { // high prison wall + gate at night, searchlight, a figure walking away
  bg(c, '#161c2a', '#05060a');
  const sw = Math.sin(lt*.9)*.5; c.save(); c.translate(760, 380); c.rotate(.6 + sw); const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(230,240,255,.28)'); g.addColorStop(1, 'rgba(230,240,255,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.lineTo(-140, 900); c.lineTo(140, 900); c.closePath(); c.fill(); c.restore();
  c.fillStyle = '#2a2a2c'; c.fillRect(0, 520, W, 520); c.fillStyle = '#202022'; for (let y = 540; y < 1040; y += 46) c.fillRect(0, y, W, 3);
  c.fillStyle = '#303034'; c.fillRect(700, 330, 120, 200); c.fillRect(680, 320, 160, 20); c.fillStyle = 'rgba(255,240,200,.6)'; c.fillRect(730, 360, 60, 40); // tower
  c.strokeStyle = '#555'; c.lineWidth = 3; for (let x = 0; x < W; x += 30){ c.beginPath(); c.arc(x, 515, 12, Math.PI, 0); c.stroke(); } // wire
  c.fillStyle = '#121214'; c.fillRect(330, 700, 300, 340); // gate
  if (p.open){ c.fillStyle = 'rgba(255,225,160,.6)'; c.fillRect(340, 710, 280, 330); }
  else { c.fillStyle = '#3a3a3e'; for (let x = 345; x < 625; x += 34) c.fillRect(x, 700, 10, 340); }
  if (p.sign !== false){ c.fillStyle = '#1e2a20'; c.fillRect(340, 620, 280, 60); text(c, p.signTxt || 'CENTRAL JAIL', 480, 652, 38, 'Type', '#e8e4d8'); }
  c.fillStyle = '#121316'; c.fillRect(0, 1040, W, 880);
  if (p.walker){ const a = ease((lt - (p.walkAt ?? .1)*d)/(d*.8)); btWalker(c, 480 + a*60, 1040 + 300 - a*160, .55 - a*.15, lt, {coat: '#0a0c10'}); }
  c.fillStyle = `rgba(0,0,0,${p.dark ?? 0})`; c.fillRect(0, 0, W, H);
  btCommon(c, p, lt, d);
};
SC.sbresto = (c, p, lt, d) => { // beachside restaurant in Goa at night: palms, string lights, a man at a table, police closing in
  bg(c, '#121a2c', '#06070a'); btGlow(c, 540, 760, 600, '255,190,110', .2);
  c.fillStyle = '#0a1018'; c.fillRect(0, 820, W, 120); c.fillStyle = 'rgba(160,190,230,.15)'; c.fillRect(0, 860, W, 6);
  sbPalm(c, 90, 980, 1.05, '#05080c'); sbPalm(c, 1000, 990, .95, '#05080c');
  c.strokeStyle = '#2a2a2a'; c.lineWidth = 3; c.beginPath(); c.moveTo(60, 420); c.quadraticCurveTo(540, 560, 1020, 420); c.stroke();
  for (let i = 0; i < 13; i++){ const t = i/12, x = 60 + t*960, y = 420 + Math.sin(t*Math.PI)*105; c.fillStyle = '#ffd58a'; c.beginPath(); c.arc(x, y + 14, 9, 0, 7); c.fill(); btGlow(c, x, y + 14, 40, '255,200,110', .4); }
  text(c, 'RESTAURANT', 540, 640, 52, 'Hand', '#ffcf7a');
  c.fillStyle = '#2a2018'; c.fillRect(0, 960, W, 960);
  // table + seated man (back to us)
  c.fillStyle = '#ece6d6'; c.beginPath(); c.ellipse(540, 1050, 210, 50, 0, 0, 7); c.fill(); c.fillStyle = '#2a1c12'; c.fillRect(530, 1080, 20, 140);
  c.fillStyle = '#ffd58a'; c.beginPath(); c.arc(600, 1030, 12, 0, 7); c.fill(); btGlow(c, 600, 1030, 70, '255,200,110', .5);
  c.fillStyle = '#05070a'; c.beginPath(); c.moveTo(380, 1210); c.quadraticCurveTo(370, 1080, 430, 1060); c.lineTo(510, 1060); c.quadraticCurveTo(560, 1080, 550, 1210); c.fill(); c.beginPath(); c.ellipse(470, 1010, 38, 46, 0, 0, 7); c.fill();
  if (p.cops){ const a = ease((lt - (p.copsAt ?? .3)*d)/.5); c.save(); c.globalAlpha = a; ssPerson(c, 230 + (1 - a)*-80, 1240, .62, {cop: true}); ssPerson(c, 850 + (1 - a)*80, 1240, .62, {cop: true}); c.restore(); }
  if (p.ring){ const a = ease((lt - (p.ringAt ?? .6)*d)/.3); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 8; c.beginPath(); c.ellipse(470, 1090, 150*a, 160*a, 0, 0, 7); c.stroke(); c.restore(); } }
  btCommon(c, p, lt, d);
};
SC.sbhotel = (c, p, lt, d) => { // hotel corridor, 1970s: row of doors, a drinks tray outside one, police silhouettes arrive
  bg(c, '#3a2a22', '#120c0a'); btGlow(c, 540, 520, 600, '255,210,150', .22);
  c.fillStyle = '#4a3428'; c.beginPath(); c.moveTo(0, 320); c.lineTo(420, 560); c.lineTo(420, 940); c.lineTo(0, 1200); c.fill(); c.beginPath(); c.moveTo(W, 320); c.lineTo(660, 560); c.lineTo(660, 940); c.lineTo(W, 1200); c.fill();
  c.fillStyle = '#20140e'; c.fillRect(420, 560, 240, 380);
  c.fillStyle = '#6a2a1e'; c.beginPath(); c.moveTo(0, 1200); c.lineTo(420, 940); c.lineTo(660, 940); c.lineTo(W, 1200); c.lineTo(W, H); c.lineTo(0, H); c.fill();
  [[60, 120, .9], [250, 60, .55]].forEach(([dx, dw, s]) => { c.fillStyle = '#2a1a12'; c.beginPath(); c.moveTo(dx, 470 - dx*.3 + 120); c.lineTo(dx + dw*1.8, 520 - dx*.1 + 120); c.lineTo(dx + dw*1.8, 1000 + dx*.05); c.lineTo(dx, 1100 - dx*.2); c.fill(); });
  [[960, 120], [770, 60]].forEach(([dx, dw]) => { c.fillStyle = '#2a1a12'; c.beginPath(); c.moveTo(dx + 60, 560 + (W - dx)*.0); c.lineTo(dx - dw*1.8 + 60, 620); c.lineTo(dx - dw*1.8 + 60, 1000); c.lineTo(dx + 60, 1080); c.fill(); });
  // glasses on a tray by the door
  c.fillStyle = '#9aa0a4'; c.beginPath(); c.ellipse(300, 1150, 110, 30, 0, 0, 7); c.fill(); [250, 300, 350].forEach(x => { c.fillStyle = 'rgba(220,230,240,.7)'; c.fillRect(x - 14, 1080, 28, 60); c.fillStyle = 'rgba(255,190,90,.7)'; c.fillRect(x - 12, 1108, 24, 30); });
  if (p.cops){ const a = ease((lt - (p.copsAt ?? .4)*d)/.5); c.save(); c.globalAlpha = a; ssPerson(c, 500, 1000, .45, {cop: true}); ssPerson(c, 590, 1000, .45, {cop: true}); c.restore(); }
  btCommon(c, p, lt, d);
};
