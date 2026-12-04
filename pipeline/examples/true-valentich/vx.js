// ===== Frederick Valentich, Bass Strait, 21 Oct 1978. True case. Drawn props only, no faces =====
function vxLbl(c, s, x, y, size, col, a){ if (a <= 0) return; c.save(); c.globalAlpha = Math.min(a, 1); c.font = `${size}px Anton`; const w = c.measureText(s).width + 50; c.fillStyle = 'rgba(0,0,0,.82)'; c.fillRect(x - w/2, y - size*.72, w, size*1.44); text(c, s, x, y + 2, size, 'Anton', col); c.restore(); }
function vxTag(c, p, lt, d){ if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9'); }
function vxLabel(c, p, lt, d){ if (p.label) vxLbl(c, p.label, 540, p.ly || 1170, p.ls || 60, p.labelCol || '#ffd34a', ease((lt - (p.labelAt ?? .3)*d)/.3)); }
function glow(c, x, y, r, col, a){ if (a <= 0) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0)); c.fillStyle = g; c.fillRect(x - r, y - r, 2*r, 2*r); }
function vxNight(c, lt, horizon=1010){
  bg(c, '#0d1a2e', '#04070d');
  const r = R(77); for (let i = 0; i < 90; i++){ const x = r()*W, y = 380 + r()*(horizon - 400), s = 1 + r()*2.4, tw = .5 + .5*Math.sin(lt*2 + i); c.fillStyle = `rgba(220,230,255,${.25 + .5*tw*r()})`; c.fillRect(x, y, s, s); }
  // sea
  const g = c.createLinearGradient(0, horizon, 0, 1300); g.addColorStop(0, '#0b1624'); g.addColorStop(1, '#02050a'); c.fillStyle = g; c.fillRect(0, horizon, W, 400);
  c.strokeStyle = 'rgba(120,150,190,.16)'; c.lineWidth = 2;
  for (let k = 0; k < 14; k++){ const y = horizon + 12 + k*k*1.6 + k*8; c.beginPath(); for (let x = 0; x <= W; x += 30){ const yy = y + 4*Math.sin(x*.02 + lt*1.3 + k); x ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.stroke(); }
  c.fillStyle = 'rgba(160,190,230,.25)'; c.fillRect(0, horizon - 1, W, 2);
}
function cessna(c, x, y, s, lt, o={}){
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(o.rot || 0);
  const body = o.col || '#2c3540';
  // fuselage (side view, facing right)
  c.fillStyle = body; c.beginPath(); c.moveTo(150, 0); c.quadraticCurveTo(150, -36, 100, -40); c.lineTo(-40, -44); c.lineTo(-200, -18); c.lineTo(-200, 2); c.lineTo(-40, 22); c.lineTo(110, 28); c.quadraticCurveTo(150, 24, 150, 0); c.fill();
  // tail fin + stabiliser
  c.beginPath(); c.moveTo(-150, -14); c.lineTo(-215, -100); c.lineTo(-240, -100); c.lineTo(-215, -4); c.closePath(); c.fill();
  c.fillRect(-235, -10, 80, 10);
  // high wing seen edge-on + strut
  c.fillStyle = '#2b3440'; c.beginPath(); c.roundRect(-70, -60, 190, 18, 8); c.fill();
  c.strokeStyle = '#2b3440'; c.lineWidth = 7; c.beginPath(); c.moveTo(10, -44); c.lineTo(-10, 18); c.stroke();
  // windows (lit cabin)
  c.fillStyle = '#c9b46a'; c.globalAlpha = .75; c.beginPath(); c.moveTo(95, -34); c.lineTo(60, -34); c.lineTo(60, -6); c.lineTo(118, -6); c.closePath(); c.fill(); c.fillRect(-20, -34, 66, 28); c.globalAlpha = 1;
  // wheels
  c.fillStyle = '#0c0f14'; c.beginPath(); c.arc(70, 52, 13, 0, 7); c.arc(-30, 50, 13, 0, 7); c.fill(); c.strokeStyle = '#0c0f14'; c.lineWidth = 6; c.beginPath(); c.moveTo(70, 26); c.lineTo(70, 44); c.moveTo(-20, 20); c.lineTo(-30, 42); c.stroke();
  // propeller blur
  c.fillStyle = 'rgba(200,210,220,.25)'; c.beginPath(); c.ellipse(158, 0, 8, 62, 0, 0, 7); c.fill();
  c.fillStyle = '#3a4350'; c.beginPath(); c.arc(156, 0, 9, 0, 7); c.fill();
  // nav lights: green (right wingtip side), red beacon blink on tail
  glow(c, 110, -52, 40, 'rgba(80,255,140,A)', .9); c.fillStyle = '#7dffb0'; c.beginPath(); c.arc(110, -52, 6, 0, 7); c.fill();
  if (Math.floor(lt*1.4) % 2 === 0){ glow(c, -228, -102, 50, 'rgba(255,50,40,A)', .9); c.fillStyle = '#ff5a4a'; c.beginPath(); c.arc(-228, -102, 7, 0, 7); c.fill(); }
  c.restore();
}
// the unidentified object: four bright lights on a dim long shape (never a cartoon saucer)
function vxObject(c, x, y, s, lt, o={}){
  c.save(); c.translate(x, y); c.scale(s, s);
  if (o.shape){ const a = o.shape; c.globalAlpha = a; const g = c.createLinearGradient(0, -40, 0, 40); g.addColorStop(0, '#59626e'); g.addColorStop(.5, '#a7b0ba'); g.addColorStop(1, '#2a3038'); c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 330, 34, 0, 0, 7); c.fill(); c.globalAlpha = 1; }
  for (let i = 0; i < 4; i++){ const lx = -195 + i*130, fl = .85 + .15*Math.sin(lt*7 + i*1.7);
    glow(c, lx, 8, 130, 'rgba(255,250,225,A)', .55*fl); glow(c, lx, 8, 46, 'rgba(255,255,255,A)', .95); c.fillStyle = '#fff'; c.beginPath(); c.arc(lx, 8, 15, 0, 7); c.fill(); }
  if (o.green){ glow(c, 0, -50, 140, 'rgba(70,255,120,A)', .7*o.green); c.fillStyle = `rgba(150,255,180,${o.green})`; c.beginPath(); c.arc(0, -50, 16, 0, 7); c.fill(); }
  c.restore();
}
SC.vxsky = (c, p, lt, d) => {
  vxNight(c, lt);
  const k = ease(lt/d);
  const px = p.px ?? 540, py = p.py ?? 870;
  const bob = 6*Math.sin(lt*1.7);
  const oa = p.obj ? ease((lt - (p.objAt ?? 0)*d)/.4) : 0;
  let ox = 540, oy = p.oy ?? 560;
  if (p.pass){ ox = -400 + 1900*clamp(lt/d, 0, 1); }
  if (p.orbit){ ox = 540 + 330*Math.cos(lt*1.6); oy = 560 + 60*Math.sin(lt*1.6); }
  if (p.hover){ ox = px; oy = py - 230 - 40*(1 - k); }
  // light spill on the plane
  if (oa > 0){ c.save(); c.globalAlpha = oa*.5; glow(c, ox, oy + 120, 380, 'rgba(220,230,255,A)', .45); c.restore(); }
  cessna(c, px + (p.drift ? 60*k : 0), py + bob, p.ps || .95, lt, {rot: p.shake ? .03*Math.sin(lt*23) : -.03});
  if (oa > 0){ c.save(); c.globalAlpha = oa; vxObject(c, ox, oy, p.os || .85, lt, {shape: p.shape ? ease((lt - (p.shapeAt ?? 0)*d)/.4) : 0, green: p.green ? ease((lt - .25*d)/.3) : 0}); c.restore(); }
  if (p.question){ vxLbl(c, '?', 540, 560, 120, '#ff3b30', ease((lt - .3*d)/.3)); }
  if (p.follow) followBox(c, lt, d);
  vxTag(c, p, lt, d); vxLabel(c, p, lt, d);
};
// radio log / transcript card
SC.vxradio = (c, p, lt, d) => {
  bg(c, '#1c2228', '#07090b');
  // console
  c.fillStyle = '#2a3036'; c.fillRect(60, 900, 960, 300); c.fillStyle = '#14181c'; c.fillRect(60, 900, 960, 16);
  for (let i = 0; i < 9; i++){ const on = Math.sin(lt*3 + i*2) > .2; c.fillStyle = on ? (i%3 ? '#3aff7a' : '#ffb13a') : '#2a3a30'; c.beginPath(); c.arc(130 + i*55, 960, 9, 0, 7); c.fill(); }
  c.fillStyle = '#0a1410'; c.fillRect(640, 935, 330, 120); c.strokeStyle = '#3aff7a'; c.lineWidth = 3; c.beginPath();
  for (let x = 0; x <= 330; x += 6){ const v = (p.talk ?? 1)*Math.sin(x*.3 + lt*20)*Math.sin(x*.05 + lt*5)*36; x ? c.lineTo(640 + x, 995 + v) : c.moveTo(640, 995 + v); } c.stroke();
  text(c, p.freq || '120.0 MHz', 805, 1080, 34, 'VT', '#3aff7a');
  // headset
  c.strokeStyle = '#0c0c0c'; c.lineWidth = 18; c.beginPath(); c.arc(260, 1110, 90, Math.PI*1.05, Math.PI*1.95); c.stroke(); c.fillStyle = '#0c0c0c'; c.beginPath(); c.roundRect(150, 1090, 50, 80, 14); c.roundRect(320, 1090, 50, 80, 14); c.fill();
  // transcript paper
  c.save(); c.translate(540, 640); c.rotate(-.02); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 30; c.fillStyle = '#e9e3d2'; c.fillRect(-410, -230, 820, 460); c.shadowBlur = 0;
  text(c, 'TRANSCRIPT · ' + (p.who || 'VH-DSJ'), 0, -180, 40, 'Type', '#5a1a1a');
  c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(-360, -150, 720, 3);
  const lines = p.lines || [], tStep = (p.typeOver || .55)*d;
  lines.forEach((s, i) => { const show = lt - (.08*d + i*tStep/Math.max(lines.length,1)); if (show <= 0) return;
    const n = Math.min(s.length, Math.floor(show*40)); const hi = p.hi === i; const size = p.size || (hi ? 58 : 46);
    text(c, s.slice(0, n), 0, -80 + i*(p.lh || 86), size, hi ? 'Anton' : 'Type', hi ? '#c4161c' : '#222'); });
  c.restore();
  vxTag(c, p, lt, d); vxLabel(c, p, lt, d);
};
// Bass Strait map
SC.vxmap = (c, p, lt, d) => {
  bg(c, '#1a2a36', '#0a1218');
  c.fillStyle = '#16303f'; c.fillRect(80, 400, 920, 780);
  c.strokeStyle = 'rgba(160,200,220,.08)'; c.lineWidth = 2; for (let x = 80; x <= 1000; x += 92){ c.beginPath(); c.moveTo(x, 400); c.lineTo(x, 1180); c.stroke(); } for (let y = 400; y <= 1180; y += 78){ c.beginPath(); c.moveTo(80, y); c.lineTo(1000, y); c.stroke(); }
  const land = '#3d4a3a';
  // Victoria coast (top) with Port Phillip bay
  c.fillStyle = land; c.beginPath(); c.moveTo(80, 400); c.lineTo(1000, 400); c.lineTo(1000, 520); c.lineTo(900, 560); c.lineTo(820, 540); c.lineTo(760, 590); c.lineTo(705, 560); c.lineTo(690, 600); c.lineTo(640, 590); c.lineTo(560, 610); c.lineTo(470, 650); c.lineTo(420, 690); c.lineTo(380, 650); c.lineTo(250, 610); c.lineTo(80, 590); c.closePath(); c.fill();
  c.fillStyle = '#16303f'; c.beginPath(); c.ellipse(700, 500, 55, 60, 0, 0, 7); c.fill(); c.fillRect(690, 540, 18, 60);
  // Tasmania (bottom)
  c.fillStyle = land; c.beginPath(); c.moveTo(330, 1180); c.lineTo(360, 1080); c.lineTo(470, 1060); c.lineTo(600, 1075); c.lineTo(760, 1050); c.lineTo(880, 1070); c.lineTo(920, 1180); c.closePath(); c.fill();
  // King Island, Flinders Island
  c.beginPath(); c.ellipse(300, 880, 34, 62, .1, 0, 7); c.fill(); c.beginPath(); c.ellipse(850, 880, 38, 58, -.2, 0, 7); c.fill();
  text(c, 'MELBOURNE', 760, 445, 38, 'VT', '#d7fbe9'); text(c, 'CAPE OTWAY', 420, 730, 36, 'VT', '#d7fbe9');
  text(c, 'KING ISLAND', 300, 980, 36, 'VT', '#d7fbe9'); text(c, 'TASMANIA', 830, 1120, 40, 'VT', '#a8c0b0'); text(c, 'BASS STRAIT', 640, 830, 54, 'VT', 'rgba(170,210,230,.6)');
  // route: Moorabbin -> Cape Otway -> towards King Island (stops in the sea)
  const P = [[735, 575], [430, 690], [370, 760]]; const k = clamp(lt/(.8*d), 0, 1);
  const segL = [Math.hypot(P[1][0]-P[0][0], P[1][1]-P[0][1]), Math.hypot(P[2][0]-P[1][0], P[2][1]-P[1][1])]; const tot = segL[0] + segL[1]; let rem = k*tot;
  c.strokeStyle = '#ffd34a'; c.lineWidth = 6; c.setLineDash([16, 12]); c.beginPath(); c.moveTo(...P[0]); let ex = P[0][0], ey = P[0][1];
  for (let i = 0; i < 2; i++){ const f = clamp(rem/segL[i], 0, 1); ex = P[i][0] + (P[i+1][0]-P[i][0])*f; ey = P[i][1] + (P[i+1][1]-P[i][1])*f; c.lineTo(ex, ey); rem -= segL[i]; if (f < 1) break; }
  c.stroke(); c.setLineDash([]);
  c.strokeStyle = 'rgba(255,211,74,.35)'; c.setLineDash([6, 14]); c.beginPath(); c.moveTo(370, 760); c.lineTo(305, 815); c.stroke(); c.setLineDash([]);
  glow(c, ex, ey, 50, 'rgba(255,60,40,A)', .8); c.fillStyle = '#ff3b30'; c.beginPath(); c.arc(ex, ey, 12, 0, 7); c.fill();
  c.fillStyle = '#d7fbe9'; c.beginPath(); c.arc(735, 575, 8, 0, 7); c.fill();
  vxTag(c, p, lt, d); vxLabel(c, p, lt, d);
};
// engine tachometer
SC.vxgauge = (c, p, lt, d) => {
  bg(c, '#1a1d20', '#060708');
  c.fillStyle = '#23272b'; c.beginPath(); c.roundRect(110, 420, 860, 680, 40); c.fill();
  const cx = 540, cy = 770, r = 250;
  c.fillStyle = '#050607'; c.beginPath(); c.arc(cx, cy, r + 26, 0, 7); c.fill(); c.strokeStyle = '#555c63'; c.lineWidth = 10; c.stroke();
  const a0 = Math.PI*.75, a1 = Math.PI*2.25;
  c.strokeStyle = '#c4161c'; c.lineWidth = 16; c.beginPath(); c.arc(cx, cy, r - 14, a0 + (a1-a0)*.85, a1); c.stroke();
  c.strokeStyle = '#3aff7a'; c.beginPath(); c.arc(cx, cy, r - 14, a0 + (a1-a0)*.45, a0 + (a1-a0)*.8); c.stroke();
  for (let i = 0; i <= 35; i++){ const a = a0 + (a1-a0)*i/35, L = i % 5 ? 18 : 40; c.strokeStyle = '#ddd'; c.lineWidth = i % 5 ? 3 : 6; c.beginPath(); c.moveTo(cx + Math.cos(a)*(r-30), cy + Math.sin(a)*(r-30)); c.lineTo(cx + Math.cos(a)*(r-30-L), cy + Math.sin(a)*(r-30-L)); c.stroke();
    if (i % 5 === 0) text(c, String(i/5*5), cx + Math.cos(a)*(r-100), cy + Math.sin(a)*(r-100), 40, 'VT', '#eee'); }
  text(c, 'RPM x 100', cx, cy + 120, 40, 'VT', '#aaa');
  const k = ease(lt/(.7*d)); const v = .66 - .36*k + .06*Math.sin(lt*17)*Math.sin(lt*5.3) * (0.3 + k);
  const a = a0 + (a1-a0)*v; c.strokeStyle = '#ffffff'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a)*(r-50), cy + Math.sin(a)*(r-50)); c.stroke(); c.lineCap = 'butt';
  c.fillStyle = '#888'; c.beginPath(); c.arc(cx, cy, 22, 0, 7); c.fill();
  if (Math.floor(lt*3) % 2 === 0 && lt > .3*d){ glow(c, 860, 500, 50, 'rgba(255,170,40,A)', .9); c.fillStyle = '#ffb13a'; c.beginPath(); c.arc(860, 500, 16, 0, 7); c.fill(); text(c, 'ENGINE', 860, 545, 30, 'VT', '#ffb13a'); }
  vxTag(c, p, lt, d); vxLabel(c, p, lt, d);
};
// open mic: noisy waveform, counter, then flatline
SC.vxmic = (c, p, lt, d) => {
  bg(c, '#0d1210', '#030504');
  c.fillStyle = '#07100b'; c.fillRect(70, 520, 940, 460); c.strokeStyle = '#1f3a2a'; c.lineWidth = 4; c.strokeRect(70, 520, 940, 460);
  c.strokeStyle = 'rgba(58,255,122,.12)'; c.lineWidth = 2; for (let x = 70; x <= 1010; x += 94){ c.beginPath(); c.moveTo(x, 520); c.lineTo(x, 980); c.stroke(); } for (let y = 520; y <= 980; y += 92){ c.beginPath(); c.moveTo(70, y); c.lineTo(1010, y); c.stroke(); }
  const head = clamp(lt/(.85*d), 0, 1), r = R(5);
  c.strokeStyle = '#3aff7a'; c.lineWidth = 4; c.beginPath();
  for (let x = 0; x <= 940; x += 4){ const f = x/940; let v = 0;
    if (f <= head){ const noisy = f < .78; v = noisy ? (Math.sin(f*190)*Math.sin(f*23 + 1) * 150 + (r() - .5)*150) * (0.5 + .5*Math.abs(Math.sin(f*11))) : 0; } else v = 0;
    const y = 750 + (f <= head ? v : 0); x ? c.lineTo(70 + x, y) : c.moveTo(70, y); }
  c.stroke();
  const secs = Math.min(17, Math.floor(head*17 + .0001));
  text(c, 'OPEN MIC  00:' + String(secs).padStart(2, '0'), 540, 460, 70, 'VT', '#3aff7a');
  if (head >= 1) stamp(c, 'SIGNAL LOST', 540, 1120, ease((lt - .86*d)/.15), 76, -.06);
  vxTag(c, p, lt, d); vxLabel(c, p, lt, d);
};
// search: grey sea, ship + patrol plane, grid
SC.vxsearch = (c, p, lt, d) => {
  bg(c, '#56626c', '#1e262c');
  c.fillStyle = '#2d3a44'; c.fillRect(0, 760, W, 520);
  c.strokeStyle = 'rgba(200,215,225,.18)'; c.lineWidth = 2;
  for (let k = 0; k < 16; k++){ const y = 775 + k*k*1.5 + k*10; c.beginPath(); for (let x = 0; x <= W; x += 30){ const yy = y + 4*Math.sin(x*.025 + lt*1.5 + k); x ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.stroke(); }
  c.fillStyle = 'rgba(200,215,225,.35)'; c.fillRect(0, 759, W, 2);
  // ship
  const sx = 260 + 40*lt/d; c.fillStyle = '#14191d'; c.beginPath(); c.moveTo(sx - 150, 740); c.lineTo(sx + 170, 740); c.lineTo(sx + 130, 790); c.lineTo(sx - 130, 790); c.closePath(); c.fill(); c.fillRect(sx - 60, 690, 110, 50); c.fillRect(sx - 20, 650, 22, 40);
  // patrol plane (four-engine silhouette, top-down)
  const px = -150 + 1400*clamp(lt/d, 0, 1); c.save(); c.translate(px, 520); c.fillStyle = '#1a2026';
  c.beginPath(); c.ellipse(0, 0, 130, 16, 0, 0, 7); c.fill(); c.fillRect(-30, -110, 40, 220); c.fillRect(-120, -36, 22, 72); c.restore();
  // search grid overlay
  c.strokeStyle = 'rgba(255,211,74,.4)'; c.setLineDash([12, 10]); c.lineWidth = 3; for (let i = 0; i < 5; i++){ c.strokeRect(150 + i*16, 820 + i*12, 780 - i*32, 360 - i*24); } c.setLineDash([]);
  if (p.stamp) stamp(c, p.stamp, 540, 1010, ease((lt - (p.stampAt ?? .5)*d)/.18), 84, -.08);
  vxTag(c, p, lt, d); vxLabel(c, p, lt, d);
};
// case file
SC.vxcase = (c, p, lt, d) => {
  desk(c);
  c.save(); c.translate(540, 760); c.rotate(.02); const k = .97 + .04*lt/d; c.scale(k, k);
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 30; c.fillStyle = '#c8a46a'; c.fillRect(-400, -330, 800, 660); c.shadowBlur = 0;
  c.fillStyle = '#efe9da'; c.fillRect(-360, -290, 720, 590);
  text(c, 'MISSING AIRCRAFT', 0, -230, 56, 'Anton', '#3a1a1a');
  const rows = [['AIRCRAFT', 'CESSNA 182 · VH-DSJ'], ['PILOT', 'F. VALENTICH, 20'], ['DATE', '21 OCT 1978'], ['LAST CALL', 'MELBOURNE FSU'], ['WRECKAGE', 'NOT RECOVERED'], ['CAUSE', '']];
  rows.forEach(([a, b], i) => { text(c, a + ':', -320, -140 + i*72, 38, 'Type', '#555', 'left'); text(c, b, -60, -140 + i*72, 38, 'Type', '#111', 'left'); });
  c.restore();
  stamp(c, p.stampText || 'NOT DETERMINED', 590, 1030, ease((lt - (p.stampAt ?? .45)*d)/.18), 70, -.1);
  if (p.follow) followBox(c, lt, d);
  vxTag(c, p, lt, d); vxLabel(c, p, lt, d);
};
// empty sea at night
SC.vxsea = (c, p, lt, d) => {
  vxNight(c, lt, 760);
  c.fillStyle = 'rgba(220,230,255,.05)'; c.fillRect(0, 760, W, 3);
  vxTag(c, p, lt, d); vxLabel(c, p, lt, d);
};
