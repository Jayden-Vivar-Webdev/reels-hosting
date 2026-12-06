// ===== Bible John (Glasgow, 1968-69). True unsolved case. Silhouettes only, never a face; no gore. needs bt.js + ss.js + sb.js =====
function bjRain(c, lt, a = .35, seed = 3){ const r = R(seed); c.save(); c.strokeStyle = `rgba(200,215,235,${a})`; c.lineWidth = 2;
  for (let i = 0; i < 140; i++){ const x = r()*W, sp = 900 + r()*500, y = ((r()*H + lt*sp) % (H + 60)) - 60; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 8, y + 34); c.stroke(); } c.restore(); }
function bjCab(c, x, y, s, o = {}){ // classic black London-style taxi, side view, facing right
  c.save(); c.translate(x, y); c.scale(o.flip ? -s : s, s);
  c.fillStyle = '#0d0f12'; c.beginPath(); c.moveTo(-300, -40); c.lineTo(-300, -150); c.quadraticCurveTo(-290, -175, -250, -178); c.lineTo(-200, -180);
  c.quadraticCurveTo(-170, -290, -110, -292); c.lineTo(120, -292); c.quadraticCurveTo(170, -288, 190, -190); c.lineTo(270, -175); c.quadraticCurveTo(310, -165, 312, -120); c.lineTo(312, -40); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(160,180,210,.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-290, -160); c.lineTo(290, -160); c.stroke();
  // windows
  c.fillStyle = o.lit ? 'rgba(255,214,140,.55)' : 'rgba(120,140,170,.35)';
  c.beginPath(); c.moveTo(-180, -190); c.quadraticCurveTo(-160, -270, -110, -272); c.lineTo(-30, -272); c.lineTo(-30, -190); c.closePath(); c.fill();
  c.fillRect(-10, -272, 90, 82); c.beginPath(); c.moveTo(100, -272); c.lineTo(125, -272); c.quadraticCurveTo(160, -268, 172, -190); c.lineTo(100, -190); c.closePath(); c.fill();
  // heads in the windows
  (o.heads || []).forEach(hx => { c.fillStyle = '#050608'; c.beginPath(); c.ellipse(hx, -218, 20, 25, 0, 0, 7); c.fill(); c.fillRect(hx - 30, -200, 60, 12); });
  // taxi sign
  c.fillStyle = o.signOff ? '#5a4a20' : '#ffcf3a'; c.fillRect(-20, -318, 80, 26); if (!o.signOff){ btGlow(c, 20, -305, 90, '255,200,80', .35); } c.fillStyle = '#1a1406'; c.font = '20px Anton'; c.textAlign = 'center'; c.fillText('TAXI', 20, -297);
  // lights
  c.fillStyle = '#fff2c8'; c.beginPath(); c.arc(300, -110, 14, 0, 7); c.fill(); btGlow(c, 330, -110, 120, '255,240,200', .35);
  c.fillStyle = '#ff2a20'; c.fillRect(-306, -120, 10, 30); if (o.tail) btGlow(c, -320, -105, 110, '255,40,30', .5);
  // wheels
  [[-190, -40], [200, -40]].forEach(([wx, wy]) => { c.fillStyle = '#030304'; c.beginPath(); c.arc(wx, wy, 52, 0, 7); c.fill(); c.fillStyle = '#4a4e54'; c.beginPath(); c.arc(wx, wy, 22, 0, 7); c.fill(); });
  c.restore(); }
function bjWoman(c, x, y, s, o = {}){ // standing woman silhouette in a 60s coat + bouffant hair, no face
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = o.col || '#05070a';
  c.fillRect(-24, -130, 18, 130); c.fillRect(6, -130, 18, 130);
  c.beginPath(); c.moveTo(-46, -320); c.quadraticCurveTo(-50, -342, -28, -346); c.lineTo(28, -346); c.quadraticCurveTo(50, -342, 46, -320); c.lineTo(66, -128); c.lineTo(-66, -128); c.closePath(); c.fill();
  c.fillRect(-64, -318, 18, 130); c.fillRect(46, -318, 18, 130);
  c.beginPath(); c.ellipse(0, -384, 30, 36, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(0, -404, 44, 34, 0, 0, 7); c.fill();
  if (o.bag){ c.fillRect(62, -220, 34, 30); }
  c.restore(); }
function bjFacade(c, lt, o = {}){ // dance hall frontage at night, neon star sign
  bg(c, '#141a28', '#05060a');
  c.fillStyle = '#2a2420'; c.fillRect(60, 420, 960, 640); c.fillStyle = '#221c18'; for (let y = 440; y < 1060; y += 40) c.fillRect(60, y, 960, 3);
  // windows upstairs
  for (let i = 0; i < 6; i++){ c.fillStyle = o.dark ? 'rgba(255,190,120,.12)' : 'rgba(255,190,120,.45)'; c.fillRect(110 + i*150, 640, 100, 120); }
  // neon sign
  const on = o.dark ? .15 : (.85 + .15*Math.sin(lt*9)*(Math.sin(lt*1.3) > .7 ? 1 : 0));
  c.fillStyle = '#0c0a10'; c.fillRect(150, 470, 780, 130);
  c.save(); c.globalAlpha = on; btGlow(c, 540, 535, 480, '80,170,255', .35);
  c.font = '84px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = '#4ab0ff'; c.shadowBlur = 30; c.fillStyle = '#bfe4ff'; c.fillText('BARROWLAND', 540, 540);
  c.shadowColor = '#ffd23a'; c.fillStyle = '#ffe9a0'; [[200, 500], [880, 500], [200, 580], [880, 580]].forEach(([sx, sy]) => { c.beginPath(); for (let k = 0; k < 10; k++){ const rr = k % 2 ? 9 : 22, an = -Math.PI/2 + k*Math.PI/5; c.lineTo(sx + rr*Math.cos(an), sy + rr*Math.sin(an)); } c.fill(); });
  c.restore();
  // doors
  c.fillStyle = o.dark ? '#08090c' : 'rgba(255,200,130,.6)'; c.fillRect(420, 860, 240, 200); c.fillStyle = '#1a1410'; c.fillRect(536, 860, 8, 200);
  c.fillStyle = '#16171a'; c.fillRect(0, 1060, W, 860); c.fillStyle = 'rgba(120,150,190,.12)'; c.fillRect(0, 1066, W, 6);
  // wet street reflections
  if (!o.dark){ c.save(); c.globalAlpha = .18*on; c.fillStyle = '#7ac4ff'; c.fillRect(220, 1100, 640, 14); c.fillRect(300, 1140, 480, 8); c.restore(); }
}
SC.bjhall = (c, p, lt, d) => {
  bjFacade(c, lt, {dark: p.dark});
  if (p.queue){ [[240, 1090, .5], [320, 1100, .52], [760, 1095, .5], [840, 1090, .5]].forEach(([x, y, s], i) => i % 2 ? ssPerson(c, x, y, s) : bjWoman(c, x, y, s)); }
  if (p.lone){ const a = ease((lt - (p.loneAt ?? .2)*d)/.8); c.save(); c.globalAlpha = a*.95; ssPerson(c, 900, 1190, .62, {col: '#020203'}); c.restore(); }
  bjRain(c, lt, .3);
  c.fillStyle = `rgba(0,0,0,${p.dim ?? 0})`; c.fillRect(0, 0, W, H);
  btCommon(c, p, lt, d);
};
SC.bjdance = (c, p, lt, d) => { // dance floor: mirror-ball spots, couples dancing (silhouettes)
  bg(c, '#2a1430', '#08040a');
  c.fillStyle = '#1a0e1e'; c.fillRect(0, 900, W, 1020);
  // mirror ball + moving spots
  c.strokeStyle = '#444'; c.lineWidth = 3; c.beginPath(); c.moveTo(540, 300); c.lineTo(540, 360); c.stroke();
  const g = c.createRadialGradient(525, 385, 4, 540, 400, 44); g.addColorStop(0, '#fff'); g.addColorStop(1, '#6a6a7a'); c.fillStyle = g; c.beginPath(); c.arc(540, 400, 44, 0, 7); c.fill();
  const r = R(9); for (let i = 0; i < 26; i++){ const an = r()*6.28 + lt*.6, rad = 200 + r()*420; const x = 540 + Math.cos(an)*rad, y = 640 + Math.sin(an)*rad*.55; btGlow(c, x, y, 26, i % 3 ? '255,210,240' : '160,200,255', .5); }
  // bandstand
  c.fillStyle = '#3a1c20'; c.fillRect(140, 700, 800, 40); c.fillStyle = 'rgba(255,200,140,.25)'; c.fillRect(140, 600, 800, 100);
  [260, 420, 660, 820].forEach((x, i) => { c.fillStyle = '#0a060c'; c.beginPath(); c.ellipse(x, 640, 18, 22, 0, 0, 7); c.fill(); c.fillRect(x - 26, 660, 52, 40); });
  // background couples swaying
  [[180, 1000], [380, 980], [700, 985], [900, 1000]].forEach(([x, y], i) => { const sw = Math.sin(lt*2 + i)*6; ssPerson(c, x - 26 + sw, y, .42, {col: '#120914'}); bjWoman(c, x + 24 + sw, y, .40, {col: '#120914'}); });
  // the sisters + the two Johns
  if (p.sisters || p.johns){ const sp = c.createRadialGradient(540, 1120, 20, 540, 1120, 520); sp.addColorStop(0, 'rgba(255,170,210,.45)'); sp.addColorStop(1, 'rgba(255,170,210,0)'); c.fillStyle = sp; c.fillRect(0, 600, W, 1000); }
  if (p.sisters){ bjWoman(c, 430, 1230, .62); bjWoman(c, 560, 1230, .6); }
  if (p.johns){ const a = ease((lt - (p.johnsAt ?? .2)*d)/.4); c.save(); c.globalAlpha = a; ssPerson(c, 260, 1240, .66); ssPerson(c, 790, 1240, .66);
    btLbl(c, 'JOHN', 260, 920, 50, '#ffd34a', a); btLbl(c, 'JOHN', 790, 920, 50, '#ffd34a', ease((lt - ((p.johnsAt ?? .2) + .25)*d)/.3)); c.restore(); }
  btCommon(c, p, lt, d);
};
function bjStreetBg(c, lt){ bg(c, '#121826', '#040507');
  // tenement row
  c.fillStyle = '#2a2220'; c.fillRect(0, 360, W, 640); c.fillStyle = '#231c1a'; for (let y = 380; y < 1000; y += 36) c.fillRect(0, y, W, 3);
  for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++){ const lit = ((i*7 + j*3) % 5) === 0; c.fillStyle = lit ? 'rgba(255,200,120,.65)' : '#0c0e14'; c.fillRect(40 + i*150, 420 + j*170, 90, 120); }
  // street lamp
  c.fillStyle = '#1a1a1c'; c.fillRect(150, 560, 12, 480); c.fillRect(150, 560, 70, 10); c.fillStyle = '#ffcf80'; c.beginPath(); c.ellipse(220, 578, 26, 12, 0, 0, 7); c.fill(); btGlow(c, 220, 640, 260, '255,190,110', .3);
  c.fillStyle = '#0e0f12'; c.fillRect(0, 1000, W, 920); c.fillStyle = '#26272b'; c.fillRect(0, 1000, W, 40);
  c.fillStyle = 'rgba(255,200,120,.10)'; c.fillRect(120, 1060, 200, 12);
}
SC.bjstreet = (c, p, lt, d) => {
  bjStreetBg(c, lt);
  let cx = 560;
  if (p.drive){ const a = ease((lt - (p.driveAt ?? .25)*d)/(d*.7)); cx = 560 + a*900; }
  if (p.busman){ c.fillStyle = '#2a2c30'; c.fillRect(900, 760, 10, 280); c.fillStyle = '#c8302a'; c.beginPath(); c.arc(905, 750, 34, 0, 7); c.fill(); text(c, 'BUS', 905, 752, 26, 'Anton', '#fff');
    const a = ease((lt - .1*d)/(d*.6)); btWalker(c, 600 + a*260, 1060 - a*20, .48 - a*.06, lt); }
  bjCab(c, cx, 1150, .9, {heads: p.heads || [], tail: p.drive, signOff: true});
  if (p.out){ btGlow(c, 260, 1080, 260, '255,190,110', .35); const a = ease((lt - (p.outAt ?? .2)*d)/(d*.4)); c.save(); c.globalAlpha = Math.min(1, a*2); bjWoman(c, 300 - a*120, 1180, .6, {bag: true}); c.restore(); }
  if (p.board){ const a = ease((lt - (p.boardAt ?? .45)*d)/(d*.35)); c.save(); c.globalAlpha = 1 - a; ssPerson(c, 430 + a*60, 1180, .62); c.restore(); }
  bjRain(c, lt, .28);
  btCommon(c, p, lt, d);
};
SC.bjcab = (c, p, lt, d) => { // inside the cab from behind: three heads against the windscreen, streetlights passing
  bg(c, '#0c0f16', '#030406');
  // windscreen view
  c.fillStyle = '#26324a'; c.beginPath(); c.moveTo(150, 420); c.lineTo(930, 420); c.lineTo(990, 1010); c.lineTo(90, 1010); c.closePath(); c.fill(); btGlow(c, 540, 760, 520, '255,180,110', .18);
  for (let k = 0; k < 3; k++){ const ph = ((lt*.45 + k/3) % 1); const x = 540 + (ph - .5)*1400*(ph); btGlow(c, 540 + (k - 1)*300*ph, 520 + ph*60, 60 + ph*160, '255,190,110', .5*(1 - ph)); }
  c.fillStyle = 'rgba(255,190,110,.16)'; c.fillRect(95, 700, 890, 310);
  bjRain(c, lt, .18, 5);
  // partition + driver
  c.fillStyle = '#05060a'; c.beginPath(); c.ellipse(300, 640, 40, 48, 0, 0, 7); c.fill(); c.fillRect(230, 680, 140, 160);
  c.fillStyle = 'rgba(160,180,210,.12)'; c.fillRect(100, 600, 880, 8);
  c.fillStyle = 'rgba(160,180,210,.25)'; c.fillRect(90, 1004, 900, 6);
  // back seat passengers
  const heads = p.heads || [[330, 'w'], [540, 'w'], [760, 'm']];
  heads.forEach(([x, k]) => { c.fillStyle = '#020203'; if (k === 'w'){ c.beginPath(); c.ellipse(x, 900, 66, 78, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(x, 862, 86, 66, 0, 0, 7); c.fill(); }
    else { c.beginPath(); c.ellipse(x, 900, 62, 76, 0, 0, 7); c.fill(); } c.beginPath(); c.moveTo(x - 150, 1200); c.quadraticCurveTo(x - 150, 990, x - 40, 970); c.lineTo(x + 40, 970); c.quadraticCurveTo(x + 150, 990, x + 150, 1200); c.fill(); });
  if (p.ring){ const a = ease((lt - (p.ringAt ?? .4)*d)/.3); const x = heads[heads.length - 1][0]; if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 8; c.beginPath(); c.ellipse(x, 930, 120*a + 20, 150*a + 20, 0, 0, 7); c.stroke(); c.restore(); } }
  if (p.book){ const a = ease((lt - .2*d)/.4); c.save(); c.globalAlpha = a; c.translate(840, 1120); c.rotate(-.2); c.fillStyle = '#1e1410'; c.fillRect(-70, -50, 140, 100); c.fillStyle = '#d8c898'; c.fillRect(-60, -42, 120, 84); c.fillStyle = '#b8962e'; c.fillRect(-4, -30, 8, 50); c.fillRect(-18, -18, 36, 8); c.restore(); }
  btCommon(c, p, lt, d);
};
SC.bjquote = (c, p, lt, d) => { // typed quote card
  bg(c, '#14100c', '#050403');
  c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(100, 440, 880, 620);
  if (p.pre) text(c, p.pre, 540, 560, 64, 'Anton', '#e8e4d8');
  const L = p.lines || []; const total = L.join('').length; const shown = Math.floor(total*Math.min(1, lt/(d*(p.typeFrac ?? .75))));
  let used = 0; L.forEach((ln, i) => { const n = Math.max(0, Math.min(ln.length, shown - used)); used += ln.length; text(c, ln.slice(0, n), 540, 650 + i*120, 92, 'Anton', i === L.length - 1 ? '#ff3b30' : '#f1efe8'); });
  if (p.note) text(c, p.note, 540, 990, 38, 'Type', '#cfc4a8');
  if (p.who) text(c, p.who, 540, 500, 44, 'Type', '#cfc4a8');
  btCommon(c, p, lt, d);
};
SC.bjcourt = (c, p, lt, d) => { // grey morning back court behind tenements, police tape, officers
  bg(c, '#6a7280', '#2a2e34');
  c.fillStyle = '#4a3e38'; c.fillRect(0, 360, W, 560); c.fillStyle = '#40352f'; for (let y = 380; y < 920; y += 36) c.fillRect(0, y, W, 3);
  for (let i = 0; i < 7; i++) for (let j = 0; j < 2; j++){ c.fillStyle = '#1c2026'; c.fillRect(40 + i*150, 420 + j*180, 90, 120); }
  c.fillStyle = '#3c3e40'; c.fillRect(0, 920, W, 1000); c.fillStyle = '#2e3032'; c.fillRect(0, 920, W, 20);
  // railings + bins
  c.fillStyle = '#1a1c1e'; for (let x = 20; x < W; x += 34) c.fillRect(x, 820, 8, 100); c.fillRect(0, 820, W, 8);
  [[820, 1000], [920, 1010]].forEach(([x, y]) => { c.fillStyle = '#56595c'; c.fillRect(x - 40, y - 110, 80, 110); c.fillStyle = '#46494c'; c.fillRect(x - 46, y - 120, 92, 14); });
  // tape
  const a = ease(lt/(d*.3)); c.save(); c.globalAlpha = a; c.strokeStyle = '#e8d23a'; c.lineWidth = 16; c.beginPath(); c.moveTo(0, 1020); c.quadraticCurveTo(540, 1080, W, 1000); c.stroke();
  c.fillStyle = '#111'; c.font = '22px Anton'; for (let x = 60; x < W; x += 200){ c.fillText('POLICE', x, 1050 + Math.sin(x/340)*10); } c.restore();
  ssPerson(c, 260, 1240, .6, {cop: true}); ssPerson(c, 420, 1230, .56, {cop: true, pad: true});
  bjRain(c, lt, .15);
  btCommon(c, p, lt, d);
};
SC.bjsketch = (c, p, lt, d) => { // police description sheet: blank head outline, no face drawn
  desk(c);
  c.save(); c.translate(540, 760); c.rotate(-.025); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.fillStyle = '#ece6d6'; c.fillRect(-380, -420, 760, 840); c.shadowBlur = 0;
  text(c, 'WANTED FOR QUESTIONING', 0, -360, 46, 'Type', '#1b1b1b'); c.fillStyle = '#1b1b1b'; c.fillRect(-330, -320, 660, 4);
  c.strokeStyle = '#2a2a2a'; c.lineWidth = 6; c.setLineDash([14, 10]); c.beginPath(); c.ellipse(0, -100, 130, 165, 0, 0, 7); c.stroke(); c.setLineDash([]);
  c.beginPath(); c.moveTo(-200, 200); c.quadraticCurveTo(-180, 90, -60, 70); c.moveTo(200, 200); c.quadraticCurveTo(180, 90, 60, 70); c.stroke();
  text(c, '?', 0, -90, 170, 'Anton', '#8a1010');
  (p.rows || ['MALE · YOUNG · TALL', 'POLITE · WELL-SPOKEN', 'QUOTES THE BIBLE']).forEach((r, i) => { const a = ease((lt - (.15 + i*.12)*d)/.25); c.save(); c.globalAlpha = a; text(c, r, 0, 250 + i*52, 36, 'Type', i === 2 ? '#8a1010' : '#1b1b1b'); c.restore(); });
  c.restore();
  btCommon(c, p, lt, d);
};
