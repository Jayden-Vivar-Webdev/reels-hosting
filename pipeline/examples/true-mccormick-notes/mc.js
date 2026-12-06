// ===== Ricky McCormick's encrypted notes (St. Louis area, 1999). True unsolved case. No faces, no body shown. needs bt.js =====
// The cipher text below is an INVENTED illustration (labelled as such on screen), not the real notes.
const MCL = ['(NCBE RLSE NCBE MLSE', 'TRWE AL PRSE TFCE)', 'WLDS-TMRE-TFRE', 'OBETCRZ-NCBE 74-PLSE', '(PRSE-ALSE-91)', 'NMRS TMGE NRE-WRE',
  'CDLS BLSE-56 (TRWE)', 'LCNE FRNE-KBRE', 'ALSE-NCBE-31-NRE', '(SMSE WLGE PCSE)'];
const MCL2 = ['DCRE-NCBE 8-RLSE', '(TFE-NM-WLS)', 'KSRE ALNE-TRSE', 'PRTE 44-(NCB)', 'MLRE-BLSE-CNE', 'WLSE-TRNE (16)', 'NDRE-ALE-PRSE'];
function mcCorn(c, lt, night, sway = 1){
  const g = c.createLinearGradient(0, 250, 0, 1000);
  if (night){ g.addColorStop(0, '#0b1020'); g.addColorStop(1, '#1d2232'); } else { g.addColorStop(0, '#3a4660'); g.addColorStop(.6, '#9a7a6a'); g.addColorStop(1, '#e0b080'); }
  c.fillStyle = g; c.fillRect(0, 0, W, 1000);
  if (!night) btGlow(c, 760, 900, 380, '255,210,150', .5);
  else { const r = R(9); c.fillStyle = 'rgba(230,235,255,.6)'; for (let i = 0; i < 60; i++) c.fillRect(r()*W, 260 + r()*520, 2, 2); }
  c.fillStyle = night ? '#07090c' : '#2a2418'; c.fillRect(0, 900, W, H - 900);
  // field road
  c.fillStyle = night ? '#121317' : '#6a5a44'; c.beginPath(); c.moveTo(470, 900); c.lineTo(610, 900); c.lineTo(1000, H); c.lineTo(80, H); c.closePath(); c.fill();
  // rows of corn stalks (far small -> near big)
  for (let row = 0; row < 5; row++){
    const y = 900 + row*row*38 + row*30, s = .35 + row*.32, r = R(30 + row);
    for (let x = -40; x < W + 40; x += 34*s + r()*20*s){
      const rx = x + (row % 2)*15; if (rx > 400 - row*70 && rx < 680 + row*70) continue; // keep the road clear
      const h = (170 + r()*60)*s, sw = Math.sin(lt*1.3 + x*.02)*6*s*sway;
      c.strokeStyle = night ? '#0c1014' : `rgb(${40 + row*6},${46 + row*8},${22 + row*3})`; c.lineWidth = 5*s; c.beginPath(); c.moveTo(rx, y); c.quadraticCurveTo(rx + sw*.5, y - h*.6, rx + sw, y - h); c.stroke();
      c.lineWidth = 4*s; for (let k = 0; k < 4; k++){ const ly = y - h*(.3 + k*.17), dir = k % 2 ? 1 : -1; c.beginPath(); c.moveTo(rx + sw*(.3 + k*.17), ly); c.quadraticCurveTo(rx + dir*40*s, ly - 20*s, rx + dir*70*s + sw, ly + 10*s); c.stroke(); }
    }
  }
}
function mcTape(c, lt, y = 1180){
  c.save(); c.translate(0, y); c.rotate(-.05);
  c.fillStyle = '#e8c21a'; c.fillRect(-20, -34, W + 60, 68);
  c.fillStyle = '#111'; c.font = '40px Anton'; c.textBaseline = 'middle';
  for (let x = -40 + (lt*20 % 0); x < W + 40; x += 420) c.fillText('POLICE LINE  DO NOT CROSS', x, 2);
  c.restore();
}
SC.mcfield = (c, p, lt, d) => {
  mcCorn(c, lt, p.night);
  if (p.lights){ const ph = Math.floor(lt*3) % 2; btGlow(c, 300, 960, 420, ph ? '255,40,40' : '40,90,255', .35); btGlow(c, 820, 980, 380, ph ? '40,90,255' : '255,40,40', .3); }
  if (p.tracks){ c.strokeStyle = 'rgba(30,22,12,.7)'; c.lineWidth = 16; c.setLineDash([26, 18]); for (const o of [-60, 60]){ c.beginPath(); c.moveTo(540 + o*3, H); c.quadraticCurveTo(540 + o*1.4, 1250, 540 + o*.6, 980); c.stroke(); } c.setLineDash([]); }
  if (p.marker){ const a = ease((lt - (p.markerAt ?? .3)*d)/.2); if (a > 0){ c.save(); c.globalAlpha = a; c.translate(560, 1100); c.fillStyle = '#ffd31a'; c.beginPath(); c.moveTo(-50, 40); c.lineTo(50, 40); c.lineTo(30, -50); c.lineTo(-30, -50); c.closePath(); c.fill(); text(c, '1', 0, 0, 70, 'Anton', '#111'); c.restore(); } }
  if (p.tape) mcTape(c, lt, p.tapeY || 1230);
  if (p.paper){ // a folded note half-hidden in the corn, fluttering
    const fl = Math.sin(lt*4)*.08; c.save(); c.translate(560, 1120); c.rotate(-.2 + fl); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 20; c.fillStyle = '#d9d2bf'; c.fillRect(-90, -60, 180, 120); c.shadowBlur = 0;
    c.fillStyle = 'rgba(40,40,60,.7)'; for (let k = 0; k < 5; k++) c.fillRect(-70, -40 + k*20, 120 + (k*37 % 30), 6); c.restore();
    btGlow(c, 560, 1120, 220, '255,240,200', p.night ? .18 : 0);
  }
  if (p.dark){ c.fillStyle = `rgba(0,0,0,${p.dark})`; c.fillRect(0, 0, W, H); }
  btCommon(c, p, lt, d);
};
function mcSheet(c, x, y, rot, lines, shown, w = 400, h = 600){
  c.save(); c.translate(x, y); c.rotate(rot);
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 30; c.fillStyle = '#e4ddc8'; c.fillRect(-w/2, -h/2, w, h); c.shadowBlur = 0;
  c.strokeStyle = 'rgba(80,60,40,.25)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-w/2, 0); c.lineTo(w/2, 0); c.stroke(); // fold
  c.fillStyle = 'rgba(110,140,200,.35)'; for (let k = 0; k < 13; k++) c.fillRect(-w/2 + 20, -h/2 + 60 + k*42, w - 40, 2);
  const n = Math.floor(shown*lines.length), frac = shown*lines.length - n;
  lines.forEach((s, k) => { if (k > n) return; const str = k < n ? s : s.slice(0, Math.floor(frac*s.length)); text(c, str, -w/2 + 26, -h/2 + 52 + k*50, 40, 'Hand', '#1c2240', 'left'); });
  c.restore();
}
SC.mcnotes = (c, p, lt, d) => {
  desk(c);
  const sh = p.full ? 1 : ease((lt - .02*d)/(d*(p.writeK || .7)));
  mcSheet(c, 330, 760, -.06, MCL, sh, 420, 620);
  mcSheet(c, 760, 800, .07, MCL2, p.full ? 1 : ease((lt - .25*d)/(d*.6)), 380, 520);
  text(c, 'ILLUSTRATION · NOT THE REAL NOTES', 540, 1110, 30, 'VT', 'rgba(230,230,220,.75)');
  if (p.ring){ const a = ease((lt - (p.ringAt ?? .4)*d)/.2); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 7; c.beginPath(); c.ellipse(p.ringX || 300, p.ringY || 540, p.ringW || 200, p.ringH || 50, -.06, 0, 7); c.stroke(); c.restore(); } }
  if (p.lens){ const k = ease(lt/d), x = 220 + k*520, y = 620 + Math.sin(lt*2)*60; c.save(); c.strokeStyle = '#1a1a1a'; c.lineWidth = 22; c.beginPath(); c.arc(x, y, 110, 0, 7); c.stroke(); c.lineWidth = 30; c.beginPath(); c.moveTo(x + 80, y + 80); c.lineTo(x + 190, y + 190); c.stroke(); c.fillStyle = 'rgba(200,230,255,.12)'; c.beginPath(); c.arc(x, y, 100, 0, 7); c.fill(); c.restore(); }
  if (p.qs){ const r = R(5); for (let i = 0; i < 7; i++){ const a = ease((lt - (.1 + i*.08)*d)/.15); if (a <= 0) continue; c.save(); c.globalAlpha = a; text(c, '?', 150 + r()*780, 450 + r()*600, 90 + r()*60, 'Anton', 'rgba(255,59,48,.85)'); c.restore(); } }
  if (p.dark){ c.fillStyle = `rgba(0,0,0,${p.dark})`; c.fillRect(0, 0, W, H); }
  btCommon(c, p, lt, d);
};
SC.mcpocket = (c, p, lt, d) => { // denim front pocket, two folded notes slide out
  fabric(c, '#2c3e5c', '#121b2a');
  c.strokeStyle = 'rgba(230,180,90,.75)'; c.setLineDash([14, 9]); c.lineWidth = 5;
  c.beginPath(); c.moveTo(80, 380); c.quadraticCurveTo(320, 760, 760, 800); c.stroke();
  c.beginPath(); c.moveTo(0, 360); c.lineTo(W, 360); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#1d2a40'; c.fillRect(0, 280, W, 80);
  c.fillStyle = '#b08a3a'; c.beginPath(); c.arc(860, 320, 22, 0, 7); c.fill();
  const out = ease((lt - .15*d)/(d*.5));
  c.save(); c.beginPath(); c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(W, 800); c.quadraticCurveTo(320, 760, 80, 380); c.lineTo(0, 380); c.closePath(); c.clip();
  for (const [dx, rot, k] of [[0, -.5, 1], [70, -.35, .8]]){ c.save(); c.translate(330 + dx - out*120*k, 640 - out*260*k); c.rotate(rot); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 16; c.fillStyle = '#e4ddc8'; c.fillRect(-110, -70, 220, 140); c.shadowBlur = 0;
    c.fillStyle = 'rgba(28,34,64,.75)'; for (let j = 0; j < 4; j++) c.fillRect(-90, -45 + j*26, 150 + (j*29 % 30), 6); c.restore(); }
  c.restore();
  const a = ease((lt - .6*d)/.2); if (a > 0){ c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,.7)'; c.fillRect(300, 980, 480, 90); text(c, 'EVIDENCE: 2 NOTES', 540, 1027, 56, 'VT', '#ffd34a'); c.restore(); }
  btCommon(c, p, lt, d);
};
SC.mcprint = (c, p, lt, d) => { // fingerprint card
  desk(c);
  c.save(); c.translate(540, 740); c.rotate(-.03); paper(c, 0, 0, 720, 640, 0, '#ece6d6');
  text(c, 'FINGERPRINT RECORD', 0, -260, 50, 'Type', '#2a2218'); c.fillStyle = '#2a2218'; c.fillRect(-320, -222, 640, 3);
  const a = ease((lt - .1*d)/(d*.5));
  for (const [ox, k] of [[-170, 1], [170, .4]]){ c.save(); c.translate(ox, 30); c.strokeStyle = `rgba(20,20,30,${.85*(k < 1 ? Math.min(1, a*2) : a)})`; c.lineWidth = 5;
    for (let r = 12; r < 130; r += 13){ c.beginPath(); c.ellipse(0, 0, r*.8, r, 0, .3 + (r % 3)*.4, Math.PI*2 - .2 - (r % 5)*.15); c.stroke(); }
    c.restore(); c.strokeStyle = '#2a2218'; c.lineWidth = 3; c.strokeRect(ox - 130, -130, 260, 320); }
  c.restore();
  const m = ease((lt - .55*d)/.2); if (m > 0) stamp(c, 'MATCH', 540, 780, m, 110, -.1);
  btCommon(c, p, lt, d);
};
SC.mcid = (c, p, lt, d) => { // case header card, silhouette only
  bg(c, '#1f2a2a', '#070a0a');
  c.save(); c.translate(540, 740); c.rotate(-.02); paper(c, 0, 0, 760, 760, 0, '#e8e2d0');
  c.fillStyle = '#2a3a3a'; c.fillRect(-380, -380, 760, 110); text(c, 'CASE · ST. CHARLES CO.', 0, -323, 54, 'Type', '#e8e2d0');
  c.fillStyle = '#9aa09c'; c.fillRect(-140, -220, 280, 300);
  c.fillStyle = '#2a2e31'; c.beginPath(); c.arc(0, -110, 66, 0, 7); c.fill(); c.beginPath(); c.moveTo(-120, 80); c.bezierCurveTo(-112, -20, -56, -40, 0, -40); c.bezierCurveTo(56, -40, 112, -20, 120, 80); c.closePath(); c.fill();
  [['RICKY McCORMICK', 62, '#1b1b1b'], ['AGE 41', 54, '#8a1010']].forEach(([s, sz, col], i) => { const a = ease((lt - (.12 + i*.25)*d)/.25); if (a <= 0) return; c.save(); c.globalAlpha = a; text(c, s, 0, 170 + i*90, sz, i ? 'Type' : 'Anton', col); c.restore(); });
  c.restore();
  btCommon(c, p, lt, d);
};
SC.mcscreen = (c, p, lt, d) => { // generic web appeal on an old monitor (no logos)
  bg(c, '#151a22', '#05070a');
  c.fillStyle = '#c9c4b4'; c.beginPath(); c.roundRect(110, 400, 860, 700, 30); c.fill(); c.fillStyle = '#9a958a'; c.fillRect(440, 1100, 200, 60); c.fillRect(340, 1160, 400, 30);
  c.fillStyle = '#0d1620'; c.fillRect(160, 450, 760, 580);
  c.fillStyle = '#1e3350'; c.fillRect(160, 450, 760, 70); text(c, 'PUBLIC APPEAL · 2011', 540, 487, 44, 'VT', '#d7e6ff');
  const a = ease((lt - .1*d)/.25); c.save(); c.globalAlpha = a;
  text(c, 'HELP CRACK THE CODE', 540, 580, 62, 'Anton', '#fff');
  c.fillStyle = '#e4ddc8'; c.fillRect(220, 630, 280, 340); c.fillRect(560, 630, 300, 300);
  c.fillStyle = 'rgba(28,34,64,.8)'; for (let k = 0; k < 9; k++){ c.fillRect(240, 655 + k*34, 200 + (k*31 % 40), 7); if (k < 8) c.fillRect(580, 655 + k*34, 220 + (k*23 % 40), 7); }
  c.restore();
  const b = ease((lt - .45*d)/.2); if (b > 0){ c.save(); c.globalAlpha = b; c.fillStyle = '#c4161c'; c.fillRect(300, 955, 480, 60); text(c, p.btn || 'SEND YOUR IDEAS', 540, 987, 44, 'Anton', '#fff'); c.restore(); }
  btGlow(c, 540, 740, 500, '120,170,255', .12);
  btCommon(c, p, lt, d);
};
SC.mcquote = (c, p, lt, d) => { // the mother's quote, dark kitchen, silhouette from behind
  bg(c, '#1a1612', '#060504');
  btGlow(c, 540, 520, 460, '255,200,130', .22);
  // window + chair silhouette, seated figure from behind (no face)
  c.fillStyle = '#2b2a2e'; c.fillRect(330, 360, 420, 360); c.fillStyle = '#0b0a0c'; c.fillRect(530, 360, 20, 360); c.fillRect(330, 530, 420, 18);
  c.fillStyle = '#050405'; c.beginPath(); c.arc(540, 720, 70, 0, 7); c.fill(); c.beginPath(); c.ellipse(540, 760, 64, 40, 0, 0, 7); c.fill();
  c.beginPath(); c.moveTo(400, 1060); c.bezierCurveTo(410, 840, 470, 790, 540, 790); c.bezierCurveTo(610, 790, 670, 840, 680, 1060); c.closePath(); c.fill();
  c.fillRect(380, 1000, 320, 80);
  const a = ease((lt - (p.qAt ?? .35)*d)/.2);
  if (a > 0){ c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,.78)'; c.fillRect(110, 450, 860, 220); text(c, '“HE DIDN’T WRITE', 540, 515, 74, 'Type', '#fff'); text(c, 'IN NO CODE.”', 540, 605, 74, 'Type', '#ff3b30'); c.restore(); }
  btCommon(c, p, lt, d);
};
