// ===== Wearside Jack: the Yorkshire Ripper hoax tape (1979). True case. Drawn props + featureless silhouettes only =====
function wjLbl(c, s, x, y, size, col, a){ if (a <= 0) return; c.save(); c.globalAlpha = Math.min(a, 1); c.font = `${size}px Anton`; const w = c.measureText(s).width + 50; c.fillStyle = 'rgba(0,0,0,.82)'; c.fillRect(x - w/2, y - size*.72, w, size*1.44); text(c, s, x, y + 2, size, 'Anton', col); c.restore(); }
function wjTag(c, p, lt, d){ if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9'); }
function wjLabel(c, p, lt, d, y){ if (p.label) wjLbl(c, p.label, 540, p.ly || y || 1180, p.ls || 58, p.labelCol || '#ffd34a', ease((lt - (p.labelAt ?? .3)*d)/.3)); }
function wjSil(c, x, y, s, col){ c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col || '#0d0d0d';
  c.beginPath(); c.arc(0, -70, 62, 0, 7); c.fill(); c.beginPath(); c.moveTo(-150, 140); c.quadraticCurveTo(-140, 10, 0, 0); c.quadraticCurveTo(140, 10, 150, 140); c.closePath(); c.fill(); c.restore(); }
function cassette(c, x, y, s, spin, label){ c.save(); c.translate(x, y); c.scale(s, s);
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 40; c.fillStyle = '#1b1b1d'; c.beginPath(); c.roundRect(-330, -210, 660, 420, 26); c.fill(); c.shadowBlur = 0;
  c.fillStyle = '#e8e1cc'; c.beginPath(); c.roundRect(-290, -180, 580, 250, 14); c.fill();
  c.fillStyle = '#c23a2a'; c.fillRect(-290, -180, 580, 36);
  text(c, label || 'C60', -200, -162, 28, 'VT', '#fff');
  c.strokeStyle = 'rgba(60,50,40,.45)'; c.lineWidth = 2; for (const yy of [-110, -80]){ c.beginPath(); c.moveTo(-260, yy); c.lineTo(260, yy); c.stroke(); }
  c.fillStyle = '#141414'; c.beginPath(); c.roundRect(-200, -60, 400, 110, 50); c.fill();
  c.fillStyle = '#5a3a22'; c.beginPath(); c.arc(-110, -5, 46, 0, 7); c.fill(); c.beginPath(); c.arc(110, -5, 34, 0, 7); c.fill();
  for (const xx of [-110, 110]){ c.save(); c.translate(xx, -5); c.rotate(spin); c.fillStyle = '#eee'; c.beginPath(); c.arc(0, 0, 20, 0, 7); c.fill(); c.fillStyle = '#141414'; for (let k = 0; k < 6; k++){ c.rotate(1.047); c.fillRect(-3, 8, 6, 12); } c.restore(); }
  c.fillStyle = '#2a2a2c'; c.beginPath(); c.moveTo(-220, 210); c.lineTo(-180, 120); c.lineTo(180, 120); c.lineTo(220, 210); c.closePath(); c.fill();
  for (const xx of [-120, 0, 120]){ c.fillStyle = '#0a0a0a'; c.beginPath(); c.arc(xx, 165, 13, 0, 7); c.fill(); }
  c.restore(); }
// rough northern England outline (lon, lat)
const WJC = [[-3.05,55.0],[-2.6,55.3],[-2.0,55.77],[-1.75,55.62],[-1.6,55.35],[-1.5,55.1],[-1.36,54.9],[-1.2,54.62],[-0.8,54.56],[-0.5,54.4],[-0.25,54.15],[-0.15,53.9],[0.1,53.6],[0.25,53.3],[-3.1,53.3],[-3.0,53.75],[-2.85,54.05],[-3.2,54.1],[-3.6,54.5],[-3.4,54.85],[-3.05,55.0]];
const wjxy = (lon, lat) => [540 + (lon + 1.7)*220, 800 - (lat - 54.4)*330];
const WJT = { bradford: [-1.75, 53.79], leeds: [-1.55, 53.8], sunderland: [-1.38, 54.9], manchester: [-2.24, 53.48] };
function wjMap(c){
  bg(c, '#0d1a22', '#03080b');
  c.save(); c.beginPath(); WJC.forEach(([lo, la], i) => { const [x, y] = wjxy(lo, la); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath();
  c.fillStyle = '#23362b'; c.fill(); c.strokeStyle = '#8fd3a8'; c.lineWidth = 4; c.stroke(); c.restore();
  const g = c.createLinearGradient(0, 1050, 0, 1200); g.addColorStop(0, 'rgba(3,8,11,0)'); g.addColorStop(1, 'rgba(3,8,11,1)'); c.fillStyle = g; c.fillRect(0, 1050, W, 160);
  c.strokeStyle = 'rgba(143,211,168,.12)'; c.lineWidth = 2; for (let x = 120; x < 1000; x += 110){ c.beginPath(); c.moveTo(x, 360); c.lineTo(x, 1150); c.stroke(); } for (let y = 380; y < 1160; y += 110){ c.beginPath(); c.moveTo(110, y); c.lineTo(970, y); c.stroke(); }
  text(c, 'N', 900, 420, 50, 'Anton', '#8fd3a8'); c.fillStyle = '#8fd3a8'; c.beginPath(); c.moveTo(900, 450); c.lineTo(885, 490); c.lineTo(915, 490); c.closePath(); c.fill();
}
function wjPin(c, x, y, a, col){ if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); const s = 1 + .6*(1 - a); c.scale(s, s); c.fillStyle = col || '#ff3b30'; c.beginPath(); c.arc(0, -40, 24, 0, 7); c.fill(); c.beginPath(); c.moveTo(-18, -28); c.lineTo(0, 0); c.lineTo(18, -28); c.closePath(); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, -40, 9, 0, 7); c.fill(); c.restore(); }
function wjCity(c, name, key, a, col, dx, dy){ if (a <= 0) return; const [x, y] = wjxy(...WJT[key]); c.save(); c.globalAlpha = a; c.fillStyle = col; c.beginPath(); c.arc(x, y, 12, 0, 7); c.fill(); c.font = '44px VT'; const w = c.measureText(name).width + 24; c.fillStyle = 'rgba(0,0,0,.7)'; c.fillRect(x + (dx||0) - w/2, y + (dy||40) - 26, w, 52); text(c, name, x + (dx||0), y + (dy||40), 44, 'VT', col); c.restore(); }

SC.wjtape = (c, p, lt, d) => {
  desk(c);
  const z = .88 + .06*lt/d; cassette(c, 540, 760, z, lt*(p.still ? 0 : 3), 'JUNE 1979');
  if (p.fake) stamp(c, 'FAKE', 540, 760, ease((lt - (p.fakeAt ?? .55)*d)/.18), 150, -.15);
  if (p.stampTxt) stamp(c, p.stampTxt, 540, 1060, ease((lt - (p.stampAt ?? .3)*d)/.18), 92, -.08);
  if (p.stamp2) { const a = ease((lt - (p.stamp2At ?? .6)*d)/.25); wjLbl(c, p.stamp2, 540, 470, 64, '#ff3b30', a); }
  wjLabel(c, p, lt, d);
  if (p.follow) followBox(c, lt, d);
  wjTag(c, p, lt, d);
};
SC.wjmap = (c, p, lt, d) => {
  wjMap(c);
  if (p.dots){ const r = R(5); for (let i = 0; i < 13; i++){ const lo = -2.3 + r()*1.0, la = 53.45 + r()*0.55; const [x, y] = wjxy(lo, la); const a = ease((lt - (.05 + i*.045)*d)/.12); if (a <= 0) continue; c.save(); c.globalAlpha = a*.9; c.fillStyle = '#ff3b30'; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); c.restore(); } }
  if (p.sunder){ const [x, y] = wjxy(...WJT.sunderland); const a = ease((lt - (p.sunderAt ?? .25)*d)/.25);
    // sound waves travelling from the tape to Sunderland
    if (a > 0){ c.save(); c.strokeStyle = 'rgba(255,211,74,.8)'; c.lineWidth = 5; for (let k = 0; k < 3; k++){ const rr = ((lt*120 + k*60) % 180) + 20; c.globalAlpha = a*(1 - rr/200); c.beginPath(); c.arc(x, y - 40, rr, 0, 7); c.stroke(); } c.restore(); }
    wjPin(c, x, y, a, '#ffd34a'); wjCity(c, 'SUNDERLAND', 'sunderland', a, '#ffd34a', -40, 50); }
  if (p.bradford){ const a = ease((lt - (p.bradAt ?? .4)*d)/.25); wjCity(c, 'BRADFORD', 'bradford', a, '#ff5a3a', -60, 48);
    if (p.arrow){ const b = ease((lt - (p.arrowAt ?? .55)*d)/.4); if (b > 0){ const [x1, y1] = wjxy(...WJT.sunderland), [x2, y2] = wjxy(...WJT.bradford); c.save(); c.setLineDash([18, 14]); c.strokeStyle = '#ffd34a'; c.lineWidth = 5; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 + (x2 - x1)*b, y1 + (y2 - y1)*b); c.stroke(); c.restore(); } } }
  wjLabel(c, p, lt, d);
  wjTag(c, p, lt, d);
};
SC.wjparcel = (c, p, lt, d) => {
  desk(c);
  const a = ease(lt/.35), y = 780 - (1 - a)*200;
  c.save(); c.globalAlpha = a; c.translate(540, y); c.rotate(-.04);
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.fillStyle = '#b48a58'; c.fillRect(-340, -230, 680, 460); c.shadowBlur = 0;
  c.fillStyle = '#d8c7a3'; c.fillRect(-340, -18, 680, 36); c.fillRect(-18, -230, 36, 460);
  c.fillStyle = '#efe7d2'; c.fillRect(-300, -190, 300, 150);
  text(c, 'ASST. CHIEF', -150, -150, 34, 'Type', '#1b2a5a'); text(c, 'CONSTABLE', -150, -112, 34, 'Type', '#1b2a5a'); text(c, 'RIPPER INQUIRY', -150, -72, 30, 'Type', '#1b2a5a');
  c.fillStyle = '#c23a2a'; c.fillRect(170, -200, 130, 100); text(c, 'POST', 235, -150, 40, 'VT', '#fff');
  c.strokeStyle = 'rgba(30,30,30,.7)'; c.lineWidth = 4; c.beginPath(); c.arc(120, -150, 60, 0, 7); c.stroke(); text(c, 'SUNDERLAND', 120, -150, 22, 'Type', 'rgba(30,30,30,.8)');
  c.restore();
  wjLabel(c, p, lt, d);
  wjTag(c, p, lt, d);
};
SC.wjplayer = (c, p, lt, d) => {
  bg(c, '#1c1a18', '#070605');
  // tape player
  c.fillStyle = '#26262a'; c.beginPath(); c.roundRect(150, 470, 780, 440, 30); c.fill();
  c.fillStyle = '#0e0e10'; c.beginPath(); c.roundRect(200, 520, 420, 250, 16); c.fill();
  cassette(c, 410, 645, .55, lt*3, 'JACK');
  // speaker grille
  c.fillStyle = '#111'; for (let yy = 540; yy < 760; yy += 22) for (let xx = 670; xx < 890; xx += 22){ c.beginPath(); c.arc(xx, yy, 6, 0, 7); c.fill(); }
  ['PLAY', 'STOP', 'REW'].forEach((s, i) => { c.fillStyle = i === 0 ? '#3a8a4a' : '#3a3a40'; c.beginPath(); c.roundRect(220 + i*140, 800, 120, 70, 10); c.fill(); text(c, s, 280 + i*140, 836, 32, 'VT', '#eee'); });
  // live waveform
  const lv = (window.VOL && window.VOL(lt)) || 0; c.strokeStyle = '#3dff8a'; c.lineWidth = 4; c.beginPath();
  for (let x = 160; x <= 920; x += 6){ const k = Math.sin(x*.05 + lt*14)*Math.sin(x*.013 + lt*3); const amp = 70*(.25 + .75*Math.abs(Math.sin(lt*7 + x*.002))); const yy = 1040 + k*amp; x === 160 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke();
  const q = ease((lt - .1*d)/.2); if (q > 0){ c.save(); c.globalAlpha = q; text(c, '"I\'M JACK."', 540, 1180, 96, 'Anton', '#ffd34a'); c.restore(); }
  wjTag(c, p, lt, d);
};
SC.wjreport = (c, p, lt, d) => {
  desk(c);
  [[-.06, 380, 760], [.04, 700, 800]].forEach(([rot, x, y], i) => { const a = ease((lt - i*.12*d)/.25); if (a <= 0) return;
    c.save(); c.globalAlpha = a; paper(c, x, y, 470, 620, rot, '#ece6d6'); c.translate(x, y); c.rotate(rot);
    text(c, i ? 'PHONETICS REPORT' : 'DIALECT REPORT', 0, -250, 34, 'Type', '#333'); c.fillStyle = '#222'; c.fillRect(-190, -225, 380, 3);
    c.fillStyle = 'rgba(40,40,40,.4)'; for (let k = 0; k < 6; k++) c.fillRect(-180, -190 + k*36, 360 - (k % 3)*60, 10);
    text(c, 'CONCLUSION:', 0, 70, 36, 'Type', '#333'); text(c, 'LIKELY A', 0, 140, 58, 'Anton', '#a01010'); text(c, 'HOAX', 0, 205, 72, 'Anton', '#a01010');
    c.restore(); });
  stamp(c, 'IGNORED', 540, 1100, ease((lt - (p.stampAt ?? .62)*d)/.18), 110, -.1);
  wjTag(c, p, lt, d);
};
SC.wjsuspects = (c, p, lt, d) => {
  desk(c);
  for (let i = 0; i < 9; i++){ const col = i % 3, row = Math.floor(i/3), x = 250 + col*290, y = 520 + row*270; const a = ease((lt - i*.03*d)/.2); if (a <= 0) continue;
    c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate([-.04, .03, -.02, .05, -.03, .02, -.05, .04, -.01][i]);
    c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 16; c.fillStyle = '#e3dcc8'; c.fillRect(-120, -115, 240, 230); c.shadowBlur = 0;
    c.fillStyle = '#b9b2a0'; c.fillRect(-100, -95, 90, 120); wjSil(c, -55, -15, .32, '#2a2a2a');
    c.fillStyle = 'rgba(40,40,40,.45)'; for (let k = 0; k < 4; k++) c.fillRect(5, -85 + k*28, 90 - k*10, 8);
    text(c, 'ACCENT:', -40, 65, 26, 'Type', '#333'); text(c, i === 4 ? 'N.E.' : 'NO', 50, 65, 30, 'Anton', '#333');
    const x2 = ease((lt - (.3 + i*.04)*d)/.12); if (i !== 4 && x2 > 0){ c.globalAlpha = a*x2; c.strokeStyle = '#c4161c'; c.lineWidth = 12; c.beginPath(); c.moveTo(-95, -95); c.lineTo(95, 95); c.moveTo(95, -95); c.lineTo(-95, 95); c.stroke(); }
    c.restore(); }
  wjLabel(c, p, lt, d);
  wjTag(c, p, lt, d);
};
SC.wjinterview = (c, p, lt, d) => {
  bg(c, '#202426', '#08090a');
  const g = c.createRadialGradient(540, 560, 20, 540, 700, 640); g.addColorStop(0, 'rgba(255,240,200,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#f3e9c8'; c.fillRect(520, 380, 40, 30); // lamp
  wjSil(c, 540, 700, 1.3, '#050505');
  c.fillStyle = '#3a2d22'; c.fillRect(120, 880, 840, 60); c.fillStyle = '#2a2019'; c.fillRect(160, 940, 40, 260); c.fillRect(880, 940, 40, 260);
  // tally of interviews
  const n = Math.min(9, Math.floor(1 + 9*clamp((lt - .12*d)/(.55*d), 0, 1)));
  c.fillStyle = 'rgba(0,0,0,.75)'; c.fillRect(200, 990, 680, 150);
  text(c, 'INTERVIEWS:', 380, 1066, 50, 'VT', '#d7fbe9');
  text(c, String(n), 700, 1066, 120, 'Anton', '#ff3b30');
  if (p.label) wjLbl(c, p.label, 540, 1230, 54, '#ffd34a', ease((lt - (p.labelAt ?? .7)*d)/.25));
  wjTag(c, p, lt, d);
};
SC.wjname = (c, p, lt, d) => {
  desk(c);
  const a = ease(lt/.3); c.save(); c.globalAlpha = a; paper(c, 540, 760, 700, 780, -.02, '#ece6d6'); c.translate(540, 760); c.rotate(-.02);
  text(c, 'SUSPECT FILE', 0, -330, 44, 'Type', '#333'); c.fillStyle = '#222'; c.fillRect(-300, -300, 600, 3);
  c.fillStyle = '#b9b2a0'; c.fillRect(-170, -260, 340, 380); wjSil(c, 0, -40, .95, '#1a1a1a');
  text(c, 'HOME: BRADFORD', 0, 190, 40, 'Type', '#333');
  const t = clamp((lt - .12*d)/(.3*d), 0, 1); const nm = 'PETER SUTCLIFFE'; text(c, nm.slice(0, Math.round(nm.length*t)), 0, 270, 62, 'Anton', '#111');
  c.restore();
  stamp(c, 'THE RIPPER', 540, 640, ease((lt - (p.stampAt ?? .6)*d)/.18), 110, -.12);
  wjTag(c, p, lt, d);
};
SC.wjthree = (c, p, lt, d) => {
  bg(c, '#140c0c', '#050303');
  // calendar pages turning: 1979 -> 1980
  const a = ease(lt/.3); c.save(); c.globalAlpha = a;
  for (let i = 0; i < 3; i++){ const b = ease((lt - (.2 + i*.16)*d)/.18); const x = 250 + i*290;
    c.fillStyle = '#e9e2cc'; c.fillRect(x - 115, 520, 230, 300); c.fillStyle = '#7a1010'; c.fillRect(x - 115, 520, 230, 60);
    text(c, ['SEP 1979', 'AUG 1980', 'NOV 1980'][i], x, 552, 36, 'VT', '#fff');
    if (b > 0){ c.save(); c.globalAlpha = a*b; c.strokeStyle = '#c4161c'; c.lineWidth = 12; c.beginPath(); c.arc(x, 700, 70*(.7 + .3*b), 0, 7); c.stroke(); c.restore(); } }
  c.restore();
  const n = ease((lt - .72*d)/.2); if (n > 0){ c.save(); c.globalAlpha = n; text(c, '3', 540, 1010, 220, 'Anton', '#ff3b30'); c.restore(); wjLbl(c, 'MORE WOMEN KILLED', 540, 1180, 56, '#ffd34a', n); }
  wjTag(c, p, lt, d);
};
SC.wjquote = (c, p, lt, d) => {
  desk(c);
  const a = ease(lt/.3); c.save(); c.globalAlpha = a; paper(c, 540, 760, 780, 640, .02, '#ece6d6'); c.translate(540, 760); c.rotate(.02);
  text(c, 'STATEMENT · 1981', 0, -260, 44, 'Type', '#333'); c.fillStyle = '#222'; c.fillRect(-330, -230, 660, 3);
  const q1 = ease((lt - .35*d)/.15), q2 = ease((lt - .6*d)/.15);
  c.globalAlpha = a*q1; text(c, '"I FELT SAFE.', 0, -80, 86, 'Anton', '#111');
  c.globalAlpha = a*q2; text(c, "I'M NOT A", 0, 50, 86, 'Anton', '#a01010'); text(c, 'GEORDIE."', 0, 160, 86, 'Anton', '#a01010');
  c.restore();
  wjTag(c, p, lt, d);
};
SC.wjdna = (c, p, lt, d) => {
  bg(c, '#0c1418', '#030607');
  // envelope
  const a = ease(lt/.3); c.save(); c.globalAlpha = a; c.translate(340, 700); c.rotate(-.05);
  c.fillStyle = '#e8e0c8'; c.fillRect(-220, -140, 440, 280); c.strokeStyle = 'rgba(90,80,60,.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-220, -140); c.lineTo(0, 30); c.lineTo(220, -140); c.stroke();
  c.fillStyle = 'rgba(120,200,255,.35)'; c.beginPath(); c.ellipse(0, 10, 90, 26, 0, 0, 7); c.fill();
  text(c, 'FLAP SAMPLE', 0, 100, 34, 'VT', '#264');
  c.restore();
  // DNA helix
  const h = ease((lt - .15*d)/.3); if (h > 0){ c.save(); c.globalAlpha = h; for (let k = 0; k < 18; k++){ const y = 470 + k*26, ph = k*.55 + lt*2; const x1 = 800 + Math.sin(ph)*80, x2 = 800 - Math.sin(ph)*80;
      c.strokeStyle = 'rgba(120,200,255,.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x1, y); c.lineTo(x2, y); c.stroke(); c.fillStyle = '#7cc8ff'; c.beginPath(); c.arc(x1, y, 9, 0, 7); c.fill(); c.fillStyle = '#ff7a5a'; c.beginPath(); c.arc(x2, y, 9, 0, 7); c.fill(); } c.restore(); }
  const m = ease((lt - .45*d)/.2); if (m > 0){ c.save(); c.globalAlpha = m; c.fillStyle = 'rgba(0,0,0,.8)'; c.fillRect(160, 930, 760, 230); c.strokeStyle = '#3dff8a'; c.lineWidth = 4; c.strokeRect(160, 930, 760, 230);
    text(c, 'MATCH · 2005', 540, 985, 56, 'VT', '#3dff8a'); text(c, 'JOHN HUMBLE', 540, 1060, 76, 'Anton', '#ffd34a'); text(c, 'SUNDERLAND', 540, 1125, 44, 'VT', '#d7fbe9'); c.restore(); }
  wjTag(c, p, lt, d);
};
