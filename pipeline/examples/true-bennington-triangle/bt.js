// ===== Bennington Triangle (Vermont, 1945-1950). True unsolved disappearances. Silhouettes from behind only, no faces =====
function btLbl(c, s, x, y, size, col, a = 1){ if (a <= 0) return; c.save(); c.globalAlpha = Math.min(a, 1); c.font = `${size}px Anton`; const w = c.measureText(s).width + 44; c.fillStyle = 'rgba(0,0,0,.82)'; c.fillRect(x - w/2, y - size*.7, w, size*1.4); text(c, s, x, y + 2, size, 'Anton', col); c.restore(); }
function btCommon(c, p, lt, d){
  if (p.label2) btLbl(c, p.label2, 540, p.label2Y || 1060, p.label2Size || 56, p.label2Col || '#f1efe8', ease((lt - (p.label2At ?? .15)*d)/.25));
  if (p.label) btLbl(c, p.label, 540, p.labelY || 1170, p.labelSize || 62, p.labelCol || '#ffd34a', ease((lt - (p.labelAt ?? .4)*d)/.25));
  if (p.stampTxt) stamp(c, p.stampTxt, 540, p.stampY || 1120, ease((lt - (p.stampAt ?? .5)*d)/.18), p.stampSize || 84, -.07);
  if (p.tag) tag(c, p.tag, 540, p.tagY || 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
  if (p.follow) followBox(c, lt, d);
}
function btGlow(c, x, y, r, rgb, a){ if (a <= 0) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2*r, 2*r); }
// a person seen from BEHIND walking away (pure silhouette); o.coat colours the jacket, o.rifle adds a rifle on the shoulder, o.hat a hunting cap
function btWalker(c, x, y, s, lt, o = {}){
  const sw = Math.sin(lt*5)*.18;
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = o.col || '#06080a';
  // legs (scissoring)
  c.save(); c.translate(-22, -150); c.rotate(sw); c.fillRect(-16, 0, 32, 150); c.restore();
  c.save(); c.translate(22, -150); c.rotate(-sw); c.fillRect(-16, 0, 32, 150); c.restore();
  // body
  c.fillStyle = o.coat || o.col || '#06080a';
  c.beginPath(); c.moveTo(-62, -330); c.quadraticCurveTo(-70, -350, -40, -356); c.lineTo(40, -356); c.quadraticCurveTo(70, -350, 62, -330); c.lineTo(58, -140); c.lineTo(-58, -140); c.closePath(); c.fill();
  c.fillRect(-78, -330, 22, 150); c.fillRect(56, -330, 22, 150); // arms
  c.fillStyle = o.col || '#06080a';
  c.beginPath(); c.ellipse(0, -392, 34, 40, 0, 0, 7); c.fill(); // head
  if (o.hair){ c.fillStyle = '#1a120c'; c.beginPath(); c.ellipse(0, -386, 38, 44, 0, Math.PI*1.05, Math.PI*1.95, true); c.fill(); c.fillRect(-36, -392, 72, 50); }
  if (o.hat){ c.fillStyle = o.col || '#06080a'; c.fillRect(-46, -420, 92, 16); c.beginPath(); c.ellipse(0, -424, 34, 22, 0, Math.PI, 0); c.fill(); }
  if (o.rifle){ c.save(); c.rotate(-.5); c.fillStyle = '#0a0b0c'; c.fillRect(70, -400, 12, 260); c.restore(); }
  c.restore();
}
function btForest(c, o = {}){
  bg(c, o.dusk ? '#6a6878' : '#4a5e70', '#141c22'); btGlow(c, 540, 820, 520, '200,190,180', .22);
  const r = R(o.seed || 9);
  if (o.dusk){ const g = c.createLinearGradient(0, 300, 0, 900); g.addColorStop(0, 'rgba(255,150,90,.18)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 300, W, 600); }
  for (let i = 0; i < 16; i++) pine(c, r()*W, 880 + r()*40, 520 + r()*200, '#33444f');
  for (let i = 0; i < 10; i++) pine(c, r()*W, 1000 + r()*40, 700 + r()*240, '#1a252c');
  c.fillStyle = '#2a3238'; c.fillRect(0, 1030, W, 890);
  // trail through the trees
  c.fillStyle = 'rgba(120,110,90,.35)'; c.beginPath(); c.moveTo(380, 1320); c.quadraticCurveTo(500, 1100, 535, 960); c.lineTo(560, 960); c.quadraticCurveTo(620, 1100, 720, 1320); c.closePath(); c.fill();
  if (o.snow){ c.fillStyle = 'rgba(230,236,240,.25)'; c.fillRect(0, 1030, W, 300); }
  const gg = c.createLinearGradient(0, 940, 0, 1100); gg.addColorStop(0, 'rgba(140,155,165,0)'); gg.addColorStop(.5, 'rgba(140,155,165,.22)'); gg.addColorStop(1, 'rgba(140,155,165,0)'); c.fillStyle = gg; c.fillRect(0, 940, W, 160);
  c.fillStyle = '#05080a'; c.fillRect(30, 200, 100, 1120); c.fillRect(930, 160, 120, 1160);
}
function btSign(c, x, y, s, label){ c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#3a2a1a'; c.fillRect(-8, -200, 16, 200); c.fillStyle = '#6b5232'; c.fillRect(-120, -250, 240, 70); c.strokeStyle = '#2a1c10'; c.lineWidth = 4; c.strokeRect(-120, -250, 240, 70); text(c, label, 0, -213, 40, 'Anton', '#f0e6cc'); c.restore(); }
function btSnow(c, lt, a = .7){ const r = R(5); c.fillStyle = `rgba(240,244,248,${a})`; for (let i = 0; i < 90; i++){ const x = (r()*W + lt*20*(r() - .3)) % W, y = (r()*1300 + lt*(60 + r()*60)) % 1300 + 150; c.beginPath(); c.arc(x, y, 1.5 + r()*3, 0, 7); c.fill(); } }
// ---- map of the Bennington area: pins + optional triangle
function btMap(c, p, lt, d){
  bg(c, '#2b3226', '#0d100b');
  // topographic paper
  c.fillStyle = '#c9c3a4'; c.fillRect(110, 300, 860, 860);
  c.strokeStyle = 'rgba(110,95,60,.35)'; c.lineWidth = 3; const r = R(3);
  for (let k = 0; k < 9; k++){ const cx = 300 + r()*500, cy = 500 + r()*500; for (let j = 1; j < 5; j++){ c.beginPath(); c.ellipse(cx, cy, 40*j + r()*20, 30*j + r()*16, r(), 0, 7); c.stroke(); } }
  c.fillStyle = 'rgba(60,110,140,.55)'; c.beginPath(); c.ellipse(790, 560, 34, 90, .3, 0, 7); c.fill(); // reservoir
  c.strokeStyle = 'rgba(150,40,30,.6)'; c.lineWidth = 6; c.beginPath(); c.moveTo(110, 960); c.lineTo(970, 900); c.stroke(); // Route 9
  text(c, 'RT 9', 200, 930, 30, 'Type', '#7a2a1e');
  // town
  c.fillStyle = '#222'; c.fillRect(240, 950, 26, 26); text(c, 'BENNINGTON', 253, 1010, 34, 'Type', '#1b1b1b');
  text(c, 'GLASTENBURY MTN', 560, 640, 30, 'Type', '#3a3020');
  c.fillStyle = '#3a3020'; c.beginPath(); c.moveTo(540, 700); c.lineTo(580, 660); c.lineTo(620, 700); c.fill();
  const pins = [[420, 880], [600, 860], [300, 960], [470, 1000], [760, 640]];
  pins.forEach(([x, y], i) => { const a = ease((lt - (p.pinAt ?? .05)*d - i*.18)/.2); if (a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = i == 4 && p.foundPin ? '#ffb03a' : '#ff3b30'; c.beginPath(); c.arc(x, y - 30, 22, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - 14, y - 22); c.lineTo(x, y); c.lineTo(x + 14, y - 22); c.fill(); text(c, '?', x, y - 30, 30, 'Anton', '#fff'); c.restore(); });
  if (p.tri){ const k = ease((lt - (p.triAt ?? .2)*d)/(d*.4)); if (k > 0){ const P = [[240, 1010], [560, 560], [880, 1000]]; c.save(); c.strokeStyle = '#ff3b30'; c.lineWidth = 9; c.setLineDash([22, 12]); c.beginPath(); c.moveTo(...P[0]); const per = 3*k; for (let s = 0; s < 3; s++){ const f = clamp(per - s, 0, 1); if (f <= 0) break; const A = P[s], B = P[(s + 1) % 3]; c.lineTo(A[0] + (B[0] - A[0])*f, A[1] + (B[1] - A[1])*f); } c.stroke(); c.restore(); } }
  c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(110, 300, 860, 860);
  if (p.dark){ c.fillStyle = `rgba(0,0,0,${p.dark})`; c.fillRect(0, 0, W, H); }
  btCommon(c, p, lt, d);
}
SC.btmap = btMap;
SC.btwoods = (c, p, lt, d) => {
  btForest(c, {seed: p.seed || 9, dusk: p.dusk, snow: p.snow});
  if (p.sign) btSign(c, 690, 1060, .9, p.sign);
  if (p.walker){ const k = clamp(lt/d, 0, 1); const s = (p.walker.s0 ?? .9) - ((p.walker.s0 ?? .9) - (p.walker.s1 ?? .5))*k; const y = (p.walker.y0 ?? 1300) - ((p.walker.y0 ?? 1300) - (p.walker.y1 ?? 1060))*k;
    const fade = p.walker.fade ? 1 - ease((lt - p.walker.fade*d)/.8) : 1; if (fade > 0){ c.save(); c.globalAlpha = fade; btWalker(c, 545, y, s, lt, p.walker); c.restore(); } }
  if (p.lights){ const r = R(17); const n = Math.floor(6 + 30*clamp(lt/(d*.7), 0, 1)); for (let i = 0; i < n; i++){ const x = 160 + r()*760, y = 960 + r()*260, f = .6 + .4*Math.sin(lt*3 + i); btGlow(c, x, y, 60, '255,230,160', .45*f); c.fillStyle = `rgba(255,240,200,${.9*f})`; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); } }
  if (p.snow) btSnow(c, lt, .6);
  c.fillStyle = `rgba(0,0,0,${p.dark ?? 0})`; c.fillRect(0, 0, W, H);
  btCommon(c, p, lt, d);
};
SC.btroad = (c, p, lt, d) => { // 1940s car stopped at the roadside, hiker in red walks off toward the trail sign
  bg(c, '#565a68', '#14161a');
  const g = c.createLinearGradient(0, 300, 0, 900); g.addColorStop(0, 'rgba(255,160,100,.2)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 300, W, 600);
  const r = R(12); for (let i = 0; i < 18; i++) pine(c, r()*W, 900 + r()*30, 500 + r()*200, '#26323a');
  c.fillStyle = '#1d2024'; c.fillRect(0, 930, W, 990);
  c.fillStyle = '#2c2f33'; c.beginPath(); c.moveTo(0, 1280); c.lineTo(W, 1200); c.lineTo(W, 1060); c.lineTo(0, 1110); c.fill(); // road
  c.strokeStyle = 'rgba(230,220,180,.5)'; c.lineWidth = 6; c.setLineDash([60, 50]); c.beginPath(); c.moveTo(0, 1195); c.lineTo(W, 1130); c.stroke(); c.setLineDash([]);
  // 1940s car (side-on), left
  c.save(); c.translate(250, 1170); c.fillStyle = '#101214';
  c.beginPath(); c.moveTo(-200, 0); c.lineTo(-200, -70); c.quadraticCurveTo(-190, -100, -140, -104); c.lineTo(-90, -106); c.quadraticCurveTo(-60, -180, 10, -184); c.lineTo(70, -184); c.quadraticCurveTo(120, -180, 140, -110); c.quadraticCurveTo(200, -100, 210, -60); c.lineTo(210, 0); c.closePath(); c.fill();
  c.fillStyle = '#3c4650'; c.beginPath(); c.moveTo(-60, -112); c.quadraticCurveTo(-40, -170, 10, -172); c.lineTo(30, -172); c.lineTo(30, -112); c.fill(); c.beginPath(); c.moveTo(45, -112); c.lineTo(45, -172); c.lineTo(68, -172); c.quadraticCurveTo(110, -168, 124, -112); c.fill();
  c.fillStyle = '#050607'; c.beginPath(); c.arc(-120, 0, 42, 0, 7); c.arc(130, 0, 42, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,90,60,.8)'; c.fillRect(-206, -60, 10, 20);
  c.restore();
  btSign(c, 860, 1080, .8, 'LONG TRAIL');
  const k = clamp(lt/d, 0, 1); btWalker(c, 460 + 280*k, 1140 - 40*k, .62 - .14*k, lt, {coat: '#b3261e', hair: true});
  c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(0, 0, W, H);
  btCommon(c, p, lt, d);
};
SC.btposter = (c, p, lt, d) => { // missing poster, silhouette only
  desk(c);
  c.save(); c.translate(540, 760); c.rotate(-.02); const k = .95 + .04*lt/d; c.scale(k, k);
  paper(c, 0, 0, 760, 900, 0, '#ece6d6');
  c.fillStyle = '#b01a12'; c.fillRect(-380, -450, 760, 140); text(c, 'MISSING', 0, -378, 110, 'Anton', '#fff');
  c.fillStyle = '#9aa09c'; c.fillRect(-150, -280, 300, 330);
  c.fillStyle = '#2a2e31'; c.beginPath(); c.arc(0, -165, 70, 0, 7); c.fill(); c.beginPath(); c.moveTo(-130, 50); c.bezierCurveTo(-120, -60, -60, -88, 0, -88); c.bezierCurveTo(60, -88, 120, -60, 130, 50); c.closePath(); c.fill();
  text(c, '?', 0, -165, 110, 'Anton', 'rgba(236,230,214,.8)');
  (p.rows || []).forEach(([s, sz, col], i) => { const a = ease((lt - (.08 + i*.12)*d)/.25); if (a <= 0) return; c.save(); c.globalAlpha = a; text(c, s, 0, 120 + i*78, sz, i ? 'Type' : 'Anton', col || '#1b1b1b'); c.restore(); });
  c.restore();
  btCommon(c, p, lt, d);
};
SC.btfile = (c, p, lt, d) => { // case file card
  bg(c, '#2a2118', '#0d0a07');
  c.save(); c.translate(540, 720); c.rotate(-.02);
  c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(-390, -350, 800, 720); c.fillStyle = '#c8a86a'; c.fillRect(-400, -390, 280, 60); c.fillStyle = '#d9bf86'; c.fillRect(-400, -350, 800, 720);
  text(c, p.head || 'CASE FILE · BENNINGTON, VT', 0, -280, 48, 'Type', '#3a2a14');
  c.fillStyle = 'rgba(60,40,20,.5)'; c.fillRect(-350, -240, 700, 4);
  (p.rows || []).forEach(([k, v], i) => { const a = ease((lt - (0.08 + i*.14)*d)/.25); if (a <= 0) return; c.save(); c.globalAlpha = a;
    text(c, k, -340, -170 + i*120, 40, 'Type', '#5a4426', 'left'); text(c, v, -340, -120 + i*120, i === (p.hot ?? -1) ? 52 : 48, 'Type', i === (p.hot ?? -1) ? '#8a1010' : '#1b1b1b', 'left'); c.restore(); });
  c.restore();
  btCommon(c, p, lt, d);
};
function btBusSide(c, x, y, s){ c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#2b3d52'; c.beginPath(); c.moveTo(-380, 0); c.lineTo(-380, -230); c.quadraticCurveTo(-376, -270, -330, -272); c.lineTo(300, -272); c.quadraticCurveTo(380, -266, 390, -190); c.lineTo(392, 0); c.closePath(); c.fill();
  c.fillStyle = '#c9cdd2'; c.fillRect(-380, -120, 772, 18);
  for (let k = 0; k < 7; k++){ c.fillStyle = k === 3 ? '#1a1d22' : 'rgba(255,220,150,.75)'; c.fillRect(-340 + k*92, -240, 74, 90); }
  c.fillStyle = 'rgba(255,240,190,.9)'; c.beginPath(); c.arc(380, -50, 16, 0, 7); c.fill(); btGlow(c, 470, -50, 160, '255,230,170', .3);
  c.fillStyle = '#060708'; c.beginPath(); c.arc(-250, 0, 50, 0, 7); c.arc(260, 0, 50, 0, 7); c.fill();
  c.restore(); }
SC.btbus = (c, p, lt, d) => { // bus on a dark highway at night
  bg(c, '#1a2230', '#06080c');
  const r = R(31); c.fillStyle = 'rgba(220,230,255,.5)'; for (let i = 0; i < 50; i++){ c.beginPath(); c.arc(r()*W, 180 + r()*500, .8 + r()*1.4, 0, 7); c.fill(); }
  for (let i = 0; i < 16; i++) pine(c, r()*W, 900 + r()*30, 460 + r()*200, '#121a22');
  c.fillStyle = '#0c0e12'; c.fillRect(0, 920, W, 1000); c.fillStyle = '#1e2228'; c.fillRect(0, 1030, W, 170);
  c.strokeStyle = 'rgba(230,220,170,.45)'; c.lineWidth = 6; c.setLineDash([60, 50]); c.lineDashOffset = lt*200; c.beginPath(); c.moveTo(0, 1180); c.lineTo(W, 1180); c.stroke(); c.setLineDash([]);
  btBusSide(c, 540 + Math.sin(lt*9)*2, 1140, 1.12);
  btCommon(c, p, lt, d);
};
SC.btseat = (c, p, lt, d) => { // inside the bus: rows of seats from the aisle, one empty seat with a bag and an open timetable
  bg(c, '#4a4236', '#16130f');
  btGlow(c, 540, 260, 520, '255,220,150', .25);
  c.fillStyle = '#1a1814'; c.fillRect(0, 170, W, 120);
  for (let k = 0; k < 6; k++){ c.fillStyle = 'rgba(255,220,150,.35)'; c.fillRect(170 + k*130, 210, 80, 18); }
  // windows (night) left & right
  c.fillStyle = '#0a0e14'; c.beginPath(); c.moveTo(0, 330); c.lineTo(330, 470); c.lineTo(330, 700); c.lineTo(0, 760); c.fill(); c.beginPath(); c.moveTo(W, 330); c.lineTo(750, 470); c.lineTo(750, 700); c.lineTo(W, 760); c.fill();
  c.fillStyle = '#16130f'; c.fillRect(380, 470, 320, 650); // aisle receding
  const seat = (x, y, s, empty, flip) => { c.save(); c.translate(x, y); c.scale(flip ? -s : s, s);
    c.fillStyle = '#5a3c2a'; c.beginPath(); c.roundRect(-150, -260, 260, 270, 22); c.fill(); c.fillStyle = '#6b4a34'; c.fillRect(-150, 10, 300, 70);
    c.fillStyle = '#c9b48a'; c.fillRect(-150, -270, 260, 26);
    if (!empty){ c.fillStyle = '#07080a'; c.beginPath(); c.ellipse(-20, -300, 46, 54, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-110, -230); c.quadraticCurveTo(-20, -264, 70, -230); c.lineTo(70, -130); c.lineTo(-110, -130); c.fill(); }
    c.restore(); };
  seat(300, 700, .55, false, false); seat(780, 700, .55, false, true); seat(250, 900, .8, false, false);
  // the empty seat (front right): only the luggage and the timetable remain
  seat(820, 1100, 1.05, true, true);
  const a = ease((lt - (p.goneAt ?? .5)*d)/.3);
  c.fillStyle = '#3a2a1c'; c.beginPath(); c.roundRect(700, 1010, 170, 110, 14); c.fill(); c.strokeStyle = '#8a6a3a'; c.lineWidth = 6; c.beginPath(); c.arc(785, 1010, 34, Math.PI, 0); c.stroke();
  c.save(); c.translate(900, 1080); c.rotate(.2); c.fillStyle = '#e9e1c8'; c.fillRect(-60, -40, 120, 80); c.strokeStyle = 'rgba(80,60,30,.6)'; c.lineWidth = 2; for (let q = -26; q < 34; q += 12){ c.beginPath(); c.moveTo(-50, q); c.lineTo(50, q); c.stroke(); } c.restore();
  if (p.ghost){ const g = 1 - a; if (g > 0){ c.save(); c.globalAlpha = g*.9; c.fillStyle = '#07080a'; c.beginPath(); c.ellipse(860, 790, 70, 80, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(730, 880); c.quadraticCurveTo(860, 840, 990, 880); c.lineTo(990, 1010); c.lineTo(730, 1010); c.fill(); c.restore(); } }
  c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(0, 0, W, H);
  btCommon(c, p, lt, d);
};
SC.btstream = (c, p, lt, d) => { // a stream through autumn woods
  btForest(c, {seed: 27, dusk: true});
  c.fillStyle = '#2a3238'; c.fillRect(0, 1030, W, 300);
  // stream winding toward the camera
  c.fillStyle = 'rgba(70,120,135,.85)'; c.beginPath(); c.moveTo(480, 1000); c.bezierCurveTo(600, 1080, 260, 1160, 160, 1320); c.lineTo(560, 1320); c.bezierCurveTo(560, 1200, 760, 1090, 540, 1000); c.closePath(); c.fill(); c.fillStyle = '#5a5650'; [[300,1250,40],[520,1230,34],[430,1120,26],[610,1070,22]].forEach(([x,y,r0]) => { c.beginPath(); c.ellipse(x, y, r0, r0*.6, 0, 0, 7); c.fill(); });
  c.strokeStyle = 'rgba(220,235,240,.35)'; c.lineWidth = 3; for (let k = 0; k < 7; k++){ const y = 1040 + ((lt*60 + k*45) % 280); const x = 530 - (y - 1000)*.7; c.beginPath(); c.moveTo(x - 30, y); c.lineTo(x + 30, y); c.stroke(); }
  const r = R(8); for (let i = 0; i < 26; i++){ c.fillStyle = ['#8a3a1a', '#a8661e', '#6a2a14'][i % 3]; c.beginPath(); c.ellipse(r()*W, 1060 + r()*260, 10, 6, r()*3, 0, 7); c.fill(); }
  if (p.walker){ const k = clamp(lt/d, 0, 1); const fade = p.walker.fade ? 1 - ease((lt - p.walker.fade*d)/.8) : 1; if (fade > 0){ c.save(); c.globalAlpha = fade; btWalker(c, 760 - 60*k, 1200 - 120*k, .55 - .2*k, lt, {coat: '#3a4a2a', hat: true}); c.restore(); } }
  c.fillStyle = `rgba(0,0,0,${p.dark ?? .12})`; c.fillRect(0, 0, W, H);
  btCommon(c, p, lt, d);
};
