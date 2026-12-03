// ===== The "Toxic Lady" (Riverside General Hospital ER, California, 19 Feb 1994). True unexplained incident; drawn props + featureless silhouettes only =====
function tLbl(c, s, x, y, size, col, a){ if (a <= 0) return; c.save(); c.globalAlpha = Math.min(a, 1); c.font = `${size}px Anton`; const w = c.measureText(s).width + 50; c.fillStyle = 'rgba(0,0,0,.82)'; c.fillRect(x - w/2, y - size*.72, w, size*1.44); text(c, s, x, y + 2, size, 'Anton', col); c.restore(); }
function erRoom(c, dim){
  bg(c, dim ? '#1d2826' : '#40524f', dim ? '#070a0a' : '#151c1b');
  // tiled back wall
  c.strokeStyle = dim ? 'rgba(120,160,150,.06)' : 'rgba(170,210,200,.12)'; c.lineWidth = 2;
  for (let x = 0; x <= W; x += 90){ c.beginPath(); c.moveTo(x, 150); c.lineTo(x, 900); c.stroke(); }
  for (let y = 150; y <= 900; y += 90){ c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  // ceiling curtain rail + curtain
  c.fillStyle = '#9aa7a4'; c.fillRect(60, 300, 960, 10);
  c.fillStyle = dim ? '#1f3a40' : '#3e7480';
  for (let i = 0; i < 6; i++){ c.beginPath(); c.moveTo(70 + i*28, 310); c.lineTo(100 + i*28, 310); c.lineTo(96 + i*28, 900); c.lineTo(66 + i*28, 900); c.fill(); }
  // floor
  const g = c.createLinearGradient(0, 900, 0, 1400); g.addColorStop(0, dim ? '#1b2422' : '#566663'); g.addColorStop(1, dim ? '#090c0c' : '#222a29'); c.fillStyle = g; c.fillRect(0, 900, W, 1020);
  // overhead lamp glow
  const lg = c.createRadialGradient(540, 620, 30, 540, 760, 640); lg.addColorStop(0, dim ? 'rgba(200,230,220,.10)' : 'rgba(235,255,245,.32)'); lg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = lg; c.fillRect(0, 0, W, H);
  c.fillStyle = '#d9e6e2'; c.beginPath(); c.ellipse(540, 300, 130, 26, 0, 0, 7); c.fill(); c.fillStyle = '#6d7c79'; c.fillRect(530, 150, 20, 130);
}
function gurney(c, x, y, occ, sheen, lt){
  // frame
  c.fillStyle = '#7b8784'; c.fillRect(x - 330, y + 40, 660, 18);
  c.strokeStyle = '#6c7774'; c.lineWidth = 10; c.beginPath(); c.moveTo(x - 280, y + 58); c.lineTo(x - 280, y + 230); c.moveTo(x + 280, y + 58); c.lineTo(x + 280, y + 230); c.stroke();
  c.fillStyle = '#111'; for (const dx of [-280, 280]){ c.beginPath(); c.arc(x + dx, y + 245, 18, 0, 7); c.fill(); }
  // rail
  c.strokeStyle = '#a9b5b2'; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 200, y - 30); c.lineTo(x + 220, y - 30); c.stroke();
  // mattress
  c.fillStyle = '#c9d2cf'; c.beginPath(); c.roundRect(x - 330, y - 10, 660, 54, 14); c.fill();
  // pillow
  c.fillStyle = '#eef2f1'; c.beginPath(); c.ellipse(x - 250, y - 20, 85, 36, 0, 0, 7); c.fill();
  if (occ){
    // featureless head silhouette (side) + sheet-covered body
    c.fillStyle = '#121414'; c.beginPath(); c.ellipse(x - 250, y - 70, 56, 48, 0, 0, 7); c.fill();
    c.fillStyle = '#e6ecea'; c.beginPath(); c.moveTo(x - 200, y - 10); c.quadraticCurveTo(x - 160, y - 110, x - 20, y - 95); c.quadraticCurveTo(x + 150, y - 80, x + 220, y - 60); c.quadraticCurveTo(x + 300, y - 50, x + 310, y - 10); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(0,0,0,.14)'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 120, y - 70); c.quadraticCurveTo(x, y - 60, x + 160, y - 55); c.stroke();
    // bare arm on top of the sheet (silhouette)
    c.fillStyle = '#2a2726'; c.beginPath(); c.roundRect(x - 150, y - 78, 230, 26, 13); c.fill();
    if (sheen){ const s = .5 + .5*Math.sin(lt*3); c.save(); c.globalCompositeOperation = 'lighter';
      for (const [hx, hy, r] of [[x - 250, y - 90, 30], [x - 60, y - 70, 40], [x + 40, y - 66, 26]]){ const g = c.createRadialGradient(hx, hy, 2, hx, hy, r*2); g.addColorStop(0, `rgba(255,250,200,${.55*sheen*s + .2*sheen})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(hx - r*2, hy - r*2, r*4, r*4); }
      c.restore(); }
  }
}
function ecgMon(c, x, y, s, mode, lt, a=1){
  c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#2b3130'; c.beginPath(); c.roundRect(-190, -130, 380, 260, 18); c.fill();
  c.fillStyle = '#020806'; c.fillRect(-165, -105, 330, 200);
  c.strokeStyle = mode === 'flat' ? '#ff4a3d' : '#3dff8a'; c.lineWidth = 5; c.beginPath();
  for (let i = 0; i <= 320; i += 4){ const px = -160 + i; let py = 0;
    if (mode === 'fast'){ const ph = ((i + lt*420) % 70); py = ph < 6 ? -ph*12 : ph < 12 ? -(12 - ph)*12 + 30*(ph > 9) : 0; }
    else if (mode === 'flat'){ py = 0; }
    c.lineTo(px, py - 5); }
  c.stroke();
  if (mode === 'flat'){ c.globalAlpha = a*(.5 + .5*Math.sin(lt*8)); text(c, 'ASYSTOLE', 0, 70, 34, 'VT', '#ff4a3d'); }
  c.restore();
}
function nurse(c, x, y, s, fall, a=1){ // featureless scrubs silhouette; fall 0..1 collapses sideways
  c.save(); c.globalAlpha = a; c.translate(x, y + 540*s); c.rotate(fall*1.35); c.translate(-x, -(y + 540*s));
  person(c, x, y, s, {coat: '#2f6f7a', legs: '#2a5f69', face: 'back', hairC: '#0f0f10', skin: '#2a2726'});
  c.restore();
}
function vapor(c, x, y, a, lt, col){ if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = col; c.lineWidth = 9; c.lineCap = 'round';
  for (let k = 0; k < 4; k++){ c.beginPath(); for (let i = 0; i < 30; i++){ const yy = y - i*10 - ((lt*60 + k*40) % 60); const xx = x + (k - 1.5)*70 + Math.sin(i*.35 + lt*2 + k)*22; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); }
  c.restore(); }
SC.terext = (c, p, lt, d) => {
  bg(c, '#0e1620', '#04070a');
  // building
  c.fillStyle = '#26303a'; c.fillRect(90, 380, 900, 640);
  c.fillStyle = '#1a2129'; c.fillRect(90, 380, 900, 40);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++){ const lit = ((r*7 + k*3) % 5) > 1; c.fillStyle = lit ? 'rgba(220,240,230,.55)' : '#0d1217'; c.fillRect(140 + k*140, 450 + r*130, 90, 70); }
  // EMERGENCY sign
  c.fillStyle = '#b8140e'; c.fillRect(300, 860, 480, 90); text(c, 'EMERGENCY', 540, 907, 70, 'Anton', '#fff');
  // entrance doors glow
  c.fillStyle = 'rgba(230,250,240,.75)'; c.fillRect(420, 960, 240, 60); c.fillStyle = '#26303a'; c.fillRect(538, 960, 4, 60);
  // ground
  c.fillStyle = '#12171c'; c.fillRect(0, 1020, W, 900);
  // ambulance
  const ax = 660 + (p.arrive ? 120*(1 - ease(lt/(d*.6))) : 0);
  c.fillStyle = '#e8ecea'; c.beginPath(); c.roundRect(ax - 260, 1040, 360, 170, 10); c.fill(); c.beginPath(); c.roundRect(ax + 100, 1090, 140, 120, 14); c.fill();
  c.fillStyle = '#c0201a'; c.fillRect(ax - 260, 1120, 500, 18); c.fillStyle = '#20303a'; c.fillRect(ax + 130, 1100, 90, 50);
  c.fillStyle = '#c0201a'; c.fillRect(ax - 110, 1060, 60, 18); c.fillRect(ax - 89, 1040, 18, 60);
  c.fillStyle = '#0a0a0a'; for (const dx of [-170, 160]){ c.beginPath(); c.arc(ax + dx, 1215, 34, 0, 7); c.fill(); }
  const on = Math.sin(lt*14) > 0; c.fillStyle = on ? '#ff2a20' : '#3060ff'; c.fillRect(ax - 230, 1024, 60, 18); c.fillStyle = on ? '#3060ff' : '#ff2a20'; c.fillRect(ax + 40, 1024, 60, 18);
  const g = c.createRadialGradient(ax - 100, 1030, 10, ax - 100, 1030, 500); g.addColorStop(0, on ? 'rgba(255,40,30,.28)' : 'rgba(50,90,255,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 500, W, 1000);
  if (p.label) tLbl(c, p.label, 540, p.ly || 470, 56, '#ffd34a', ease((lt - (p.labelAt ?? .3)*d)/.3));
  if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
  if (p.follow) followBox(c, lt, d);
};
SC.terbed = (c, p, lt, d) => {
  erRoom(c, !!p.dim);
  gurney(c, 540, 960, !p.empty, p.sheen ? ease((lt - .1*d)/.4) : 0, lt);
  if (!p.empty) ecgMon(c, 820, 560, .8, p.ecg || 'fast', lt);
  if (p.vapor) vapor(c, 380, 880, .55*ease((lt - (p.vaporAt ?? .45)*d)/.3), lt, 'rgba(210,230,140,.45)');
  if (p.qs){ const a = ease((lt - .3*d)/.4); c.save(); c.globalAlpha = a; c.shadowColor = 'rgba(160,0,0,.9)'; c.shadowBlur = 30; text(c, '?', 330, 620, 160, 'Salt', '#e0261c'); text(c, '?', 760, 580, 120, 'Salt', '#e0261c'); c.restore(); }
  if (p.label) tLbl(c, p.label, 540, p.ly || 1150, p.ls || 60, p.labelCol || '#ffd34a', ease((lt - (p.labelAt ?? .3)*d)/.3));
  if (p.label2) tLbl(c, p.label2, 540, (p.ly || 1230) - 110, p.ls || 60, p.labelCol || '#ffd34a', ease((lt - (p.label2At ?? .6)*d)/.3));
  if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
  if (p.follow) followBox(c, lt, d);
};
SC.ttube = (c, p, lt, d) => {
  bg(c, '#2c3836', '#0c1110');
  { const g = c.createRadialGradient(540, 760, 40, 540, 760, 700); g.addColorStop(0, 'rgba(230,255,240,.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  c.save(); c.translate(540, 780); c.rotate(-.12 + .02*Math.sin(lt));
  // gloved hand (blue nitrile) holding the tube
  c.fillStyle = '#5b8fd6'; c.beginPath(); c.roundRect(-150, 120, 300, 170, 60); c.fill(); for (let i = 0; i < 3; i++){ c.beginPath(); c.roundRect(-120 + i*70, 60, 56, 110, 28); c.fill(); }
  // tube
  c.fillStyle = 'rgba(220,235,235,.35)'; c.beginPath(); c.roundRect(-70, -420, 140, 640, 60); c.fill();
  c.fillStyle = '#7a0b0b'; c.beginPath(); c.roundRect(-62, -230, 124, 440, 54); c.fill();
  c.fillStyle = '#9a1414'; c.fillRect(-62, -230, 124, 18);
  c.fillStyle = '#6b2fd0'; c.beginPath(); c.roundRect(-82, -470, 164, 90, 16); c.fill(); // stopper
  c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-40, -400, 14, 560);
  if (p.particles){ const a = ease((lt - .15*d)/.4); const r = R(5); c.globalAlpha = a;
    for (let i = 0; i < 26; i++){ const px = -45 + r()*90, py = -200 + ((r()*400 + lt*18*(r() - .3)) % 400 + 400) % 400; c.fillStyle = '#d9b46a'; c.beginPath(); c.moveTo(px, py - 9); c.lineTo(px + 8, py); c.lineTo(px, py + 9); c.lineTo(px - 8, py); c.fill(); }
    c.globalAlpha = 1; }
  c.restore();
  if (p.vapor) vapor(c, 830, 760, .6*ease((lt - (p.vaporAt ?? .4)*d)/.3), lt, 'rgba(200,220,255,.45)');
  if (p.circle){ const a = ease((lt - (p.circleAt ?? .5)*d)/.25); if (a > 0){ c.save(); c.strokeStyle = `rgba(255,59,48,${a*(.6 + .4*Math.sin(lt*7))})`; c.lineWidth = 8; c.beginPath(); c.ellipse(560, 760, 170, 290, -.12, 0, 7); c.stroke(); c.restore(); } }
  if (p.label) tLbl(c, p.label, p.lx || 540, p.ly || 1150, p.ls || 64, p.labelCol || '#ffd34a', ease((lt - (p.labelAt ?? .5)*d)/.3));
  if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
};
SC.tstaff = (c, p, lt, d) => {
  erRoom(c, false);
  gurney(c, 540, 1010, true, .5, lt);
  ecgMon(c, 840, 520, .7, 'fast', lt);
  const falls = p.falls || [];   // [index, at]
  const pos = [[250, 520], [540, 470], [830, 540]];
  const lbl = ['NURSE', 'DOCTOR', 'THERAPIST'];
  pos.forEach(([x, y], i) => { const f = falls.find(q => q[0] === i); const k = f ? ease((lt - f[1]*d)/.22) : 0; nurse(c, x, y, .62, k*(i === 2 ? -1 : 1), 1);
    if (p.names) tLbl(c, lbl[i], x, 430, 40, k > 0 ? '#ff6a5a' : '#d7fbe9', 1); });
  if (p.burn){ const a = ease((lt - .1*d)/.3); c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(250, 560, 5, 250, 560, 120); g.addColorStop(0, `rgba(255,80,40,${.6*a*(.6 + .4*Math.sin(lt*10))})`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(100, 420, 300, 300); c.restore(); }
  if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
};
SC.tlot = (c, p, lt, d) => {
  bg(c, '#0e141c', '#030507');
  c.fillStyle = '#222b33'; c.fillRect(60, 360, 960, 520);
  for (let k = 0; k < 6; k++){ c.fillStyle = 'rgba(220,240,230,.4)'; c.fillRect(110 + k*150, 430, 90, 60); }
  c.fillStyle = '#b8140e'; c.fillRect(330, 740, 420, 80); text(c, 'EMERGENCY', 540, 782, 60, 'Anton', '#fff');
  const on = Math.sin(lt*6) > 0; c.fillStyle = on ? 'rgba(255,40,30,.18)' : 'rgba(0,0,0,0)'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#161b20'; c.fillRect(0, 880, W, 1040);
  c.strokeStyle = 'rgba(240,220,120,.5)'; c.lineWidth = 8; for (let k = 0; k < 6; k++){ c.beginPath(); c.moveTo(80 + k*190, 940); c.lineTo(40 + k*200, 1300); c.stroke(); }
  // evacuated gurneys with sheet-covered patients + silhouettes of staff
  const r = R(9);
  for (let i = 0; i < 4; i++){ const x = 180 + i*240, y = 1060 + (i % 2)*90, a = ease((lt - (.1 + i*.12)*d)/.25); c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(.32, .32); gurney(c, 0, 0, true, 0, lt); c.restore(); }
  for (let i = 0; i < 3; i++){ const x = 270 + i*260; nurse(c, x, 860 + r()*30, .36, 0, ease((lt - (.2 + i*.1)*d)/.3)); }
  if (p.tag) tag(c, p.tag, 540, 300, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
  if (p.label) tLbl(c, p.label, 540, 1160, 60, '#ffd34a', ease((lt - (p.labelAt ?? .3)*d)/.3));
};
SC.tflat = (c, p, lt, d) => {
  erRoom(c, true);
  gurney(c, 540, 1060, true, 0, lt);
  ecgMon(c, 540, 640, 1.35, 'flat', lt);
  if (p.label) tLbl(c, p.label, 540, 1180, 64, '#ff6a5a', ease((lt - (p.labelAt ?? .3)*d)/.3));
  if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
};
SC.tchamber = (c, p, lt, d) => {
  bg(c, '#2a2f31', '#0b0d0e');
  // steel wall panels
  c.strokeStyle = 'rgba(255,255,255,.07)'; c.lineWidth = 3; for (let x = 60; x < W; x += 160){ c.beginPath(); c.moveTo(x, 150); c.lineTo(x, 1300); c.stroke(); }
  // heavy door
  c.fillStyle = '#6f7a7d'; c.beginPath(); c.roundRect(250, 420, 580, 820, 20); c.fill();
  c.strokeStyle = '#3c4446'; c.lineWidth = 12; c.strokeRect(280, 450, 520, 760);
  c.fillStyle = '#0a0e10'; c.beginPath(); c.roundRect(430, 520, 220, 150, 12); c.fill(); // window
  { const g = c.createRadialGradient(540, 595, 4, 540, 595, 120); g.addColorStop(0, 'rgba(180,255,220,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(430, 520, 220, 150); }
  // wheel handle
  c.strokeStyle = '#2a3032'; c.lineWidth = 14; c.beginPath(); c.arc(540, 860, 80, 0, 7); c.stroke(); for (let k = 0; k < 4; k++){ const a = k*Math.PI/2 + lt*.15; c.beginPath(); c.moveTo(540, 860); c.lineTo(540 + Math.cos(a)*80, 860 + Math.sin(a)*80); c.stroke(); }
  // hazard sign
  c.save(); c.translate(540, 1080); c.fillStyle = '#ffcf1a'; c.beginPath(); c.moveTo(0, -90); c.lineTo(95, 70); c.lineTo(-95, 70); c.closePath(); c.fill(); c.fillStyle = '#111'; text(c, '!', 0, 18, 110, 'Anton', '#111'); c.restore();
  if (p.tape){ const a = ease((lt - .45*d)/.25); c.save(); c.globalAlpha = a; c.translate(540, 760); c.rotate(-.18); c.fillStyle = '#e8c21a'; c.fillRect(-460, -36, 920, 72); text(c, 'SEALED · DO NOT OPEN', 0, 3, 50, 'Anton', '#111'); c.restore(); }
  if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
};
SC.ttheory = (c, p, lt, d) => {
  desk(c);
  const f1 = ease((lt - .02*d)/.25), f2 = ease((lt - (p.secondAt ?? .45)*d)/.25);
  const card = (x, y, rot, a, head, who, big, sub) => { if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot); paper(c, 0, 0, 420, 560, 0, '#ece6d6');
    text(c, who, 0, -220, 34, 'Type', '#444'); c.fillStyle = '#111'; c.fillRect(-170, -190, 340, 3); text(c, head, 0, -140, 40, 'Type', '#222');
    big.forEach((s, i) => text(c, s, 0, -40 + i*90, 72, 'Anton', '#a01010')); if (sub) text(c, sub, 0, 200, 30, 'Type', '#333'); c.restore(); };
  card(310, 760, -.06, f1, 'CONCLUSION', 'STATE HEALTH DEPT.', ['MASS', 'HYSTERIA'], 'staff illness');
  card(770, 800, .05, f2, 'THEORY', 'GOVERNMENT LAB', ['TOXIC', 'GAS'], 'pain remedy (DMSO) on skin');
  if (p.stampTxt) stamp(c, p.stampTxt, 540, 1130, ease((lt - (p.stampAt ?? .3)*d)/.18), 96, -.1);
  if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
};
