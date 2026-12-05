// ===== Skidmore, Missouri 1981 (Ken McElroy). True unsolved killing. Silhouettes only, no faces, no gore =====
function skPerson(c, x, y, s, o = {}){ // standing silhouette (no face detail)
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = o.col || '#07090b';
  c.fillRect(-30, -150, 26, 150); c.fillRect(4, -150, 26, 150);
  c.beginPath(); c.moveTo(-56, -320); c.quadraticCurveTo(-60, -346, -32, -350); c.lineTo(32, -350); c.quadraticCurveTo(60, -346, 56, -320); c.lineTo(48, -140); c.lineTo(-48, -140); c.closePath(); c.fill();
  c.fillRect(-72, -320, 20, 140); c.fillRect(52, -320, 20, 140);
  c.beginPath(); c.ellipse(0, -384, 30, 36, 0, 0, 7); c.fill();
  if (o.cap){ c.fillRect(-34, -414, 68, 22); c.fillRect(o.flip ? -60 : 0, -398, 60, 8); }
  if (o.hat){ c.fillRect(-56, -408, 112, 10); c.fillRect(-32, -440, 64, 34); }
  c.restore(); }
function skCrowd(c, lt, n, y0, seed, sc = .5, spread = 1){ const r = R(seed); for (let i = 0; i < n; i++){ const x = 120 + r()*840*spread + (1 - spread)*420, yy = y0 + r()*50, s = sc*(.85 + r()*.3); skPerson(c, x + Math.sin(lt*.7 + i)*2, yy, s, {cap: r() < .5, hat: r() < .2, flip: r() < .5, col: r() < .5 ? '#07090b' : '#111418'}); } }
function skPickup(c, x, y, s, o = {}){ // early-80s pickup, side view, facing right
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = o.col || '#2b3b4a';
  c.beginPath(); c.moveTo(-300, 0); c.lineTo(-300, -110); c.lineTo(20, -110); c.lineTo(40, -200); c.lineTo(170, -200); c.lineTo(205, -118); c.lineTo(300, -108); c.quadraticCurveTo(318, -100, 318, -60); c.lineTo(318, 0); c.closePath(); c.fill();
  c.fillStyle = '#c9cdd2'; c.fillRect(-300, -64, 618, 10); c.fillRect(306, -40, 14, 30);
  c.fillStyle = o.night ? '#0c1218' : '#5a6c7c'; c.beginPath(); c.moveTo(52, -188); c.lineTo(160, -188); c.lineTo(190, -122); c.lineTo(52, -122); c.closePath(); c.fill(); // window
  if (o.cab){ c.fillStyle = '#06080a'; c.beginPath(); c.ellipse(140, -150, 22, 26, 0, 0, 7); c.fill(); c.fillRect(118, -128, 50, 10); c.beginPath(); c.ellipse(82, -146, 20, 24, 0, 0, 7); c.fill(); c.fillRect(62, -126, 44, 8); }
  c.fillStyle = '#050607'; c.beginPath(); c.arc(-190, 0, 48, 0, 7); c.arc(210, 0, 48, 0, 7); c.fill(); c.fillStyle = '#6a6e72'; c.beginPath(); c.arc(-190, 0, 18, 0, 7); c.arc(210, 0, 18, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,240,190,.8)'; c.fillRect(312, -96, 8, 20);
  c.restore(); }
function skBuilding(c, x, y, w, h, col, sign, signCol, o = {}){
  c.fillStyle = col; c.fillRect(x, y - h, w, h);
  c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x, y - h, w, 14);
  if (sign){ c.fillStyle = '#1a1612'; c.fillRect(x + 20, y - h + 30, w - 40, 70); text(c, sign, x + w/2, y - h + 66, o.signSize || 40, 'Anton', signCol || '#f0e6cc'); }
  c.fillStyle = o.lit ? 'rgba(255,215,140,.75)' : '#1c2a34';
  c.fillRect(x + 24, y - 190, w*.34, 120); c.fillRect(x + w - 24 - w*.34, y - 190, w*.34, 120);
  c.fillStyle = '#0e0c0a'; c.fillRect(x + w/2 - 40, y - 170, 80, 170); // door
}
function skStreet(c, p, lt, d){
  const night = !!p.night;
  bg(c, night ? '#2a3550' : '#8aa0b4', night ? '#0c1018' : '#3a3a34'); if (night) btGlow(c, 540, 900, 600, '255,200,140', .18);
  if (!night) btGlow(c, 760, 380, 420, '255,240,210', .35);
  if (night){ const r = R(4); c.fillStyle = 'rgba(220,230,255,.5)'; for (let i = 0; i < 40; i++){ c.beginPath(); c.arc(r()*W, 300 + r()*360, 1 + r()*1.3, 0, 7); c.fill(); } }
  // water tower behind
  c.fillStyle = night ? '#10141a' : '#6a7480'; c.fillRect(830, 470, 10, 300); c.fillRect(900, 470, 10, 300); c.beginPath(); c.ellipse(870, 450, 80, 54, 0, 0, 7); c.fill();
  text(c, 'SKIDMORE', 870, 452, 26, 'Anton', night ? '#3a4450' : '#e8e4d8');
  const shade = night ? .35 : 1;
  const tone = (a, b) => night ? a : b;
  skBuilding(c, 60, 1060, 300, 360, tone('#2a1a14', '#7a4a34'), 'AMERICAN LEGION', '#f0e6cc', {signSize: 34, lit: night});
  skBuilding(c, 380, 1060, 320, 400, tone('#221c16', '#6a5a44'), 'D&G TAVERN', '#ff6a4a', {lit: true});
  skBuilding(c, 720, 1060, 300, 330, tone('#1e2024', '#8a8478'), 'BANK', '#f0e6cc', {lit: night});
  c.fillStyle = tone('#1a1a1c', '#9a968c'); c.fillRect(0, 1060, W, 40); // sidewalk
  c.fillStyle = tone('#111214', '#4a4a48'); c.fillRect(0, 1100, W, 820); // road
  c.strokeStyle = 'rgba(230,210,120,.45)'; c.lineWidth = 6; c.setLineDash([60, 50]); c.beginPath(); c.moveTo(0, 1300); c.lineTo(W, 1300); c.stroke(); c.setLineDash([]);
  if (p.crowd) skCrowd(c, lt, p.crowd, 1050, p.seed || 7, .42);
  if (p.truck !== false && !p.empty) skPickup(c, p.truckX || 540, 1250, p.truckS || .95, {cab: p.cab, night});
  if (p.front) skCrowd(c, lt, p.front, 1330, (p.seed || 7) + 5, .62);
  if (p.rifleman){ const a = ease((lt - (p.rifleAt ?? .2)*d)/.4); c.save(); c.globalAlpha = a; skPerson(c, 455, 1060, .55, {cap: true}); c.save(); c.translate(455, 1060); c.scale(.55, .55); c.fillStyle = '#07090b'; c.save(); c.translate(60, -290); c.rotate(-.9); c.fillRect(0, -8, 230, 16); c.restore(); c.restore(); c.restore(); }
  if (p.flash){ [.18, .3, .45].forEach((f, i) => { const q = lt - f*d; if (q > 0 && q < .12){ c.fillStyle = `rgba(255,245,220,${.55 - q*4})`; c.fillRect(0, 0, W, H); } }); }
  if (p.watchSign){ const a = ease((lt - .1*d)/.4); c.save(); c.globalAlpha = a; c.translate(300, 1180); c.fillStyle = '#4a4e52'; c.fillRect(-8, -420, 16, 420); c.fillStyle = '#f2f0e6'; c.fillRect(-170, -540, 340, 220); c.strokeStyle = '#1b1b1b'; c.lineWidth = 8; c.strokeRect(-160, -530, 320, 200); text(c, 'NEIGHBORHOOD', 0, -470, 44, 'Anton', '#1b1b1b'); text(c, 'WATCH', 0, -400, 74, 'Anton', '#b01a12'); c.restore(); }
  c.fillStyle = `rgba(0,0,0,${p.dark ?? (night ? .1 : .08)})`; c.fillRect(0, 0, W, H);
  btCommon(c, p, lt, d);
}
SC.skstreet = skStreet;
SC.skstore = (c, p, lt, d) => { // small-town grocery front
  bg(c, '#7e93a6', '#2c2a26'); btGlow(c, 540, 500, 520, '255,235,200', .3);
  c.fillStyle = '#8a6a48'; c.fillRect(140, 420, 800, 640);
  c.fillStyle = '#1a1612'; c.fillRect(180, 460, 720, 110); text(c, 'GROCERY', 540, 518, 86, 'Anton', '#f0e6cc');
  c.fillStyle = '#b01a12'; for (let k = 0; k < 8; k++){ c.fillStyle = k % 2 ? '#e8e2d2' : '#b01a12'; c.beginPath(); c.moveTo(140 + k*100, 600); c.lineTo(240 + k*100, 600); c.lineTo(240 + k*100, 650); c.quadraticCurveTo(190 + k*100, 680, 140 + k*100, 650); c.fill(); }
  c.fillStyle = 'rgba(255,220,150,.7)'; c.fillRect(190, 700, 260, 240); c.fillRect(630, 700, 260, 240);
  c.fillStyle = 'rgba(80,60,30,.5)'; for (let k = 0; k < 3; k++){ c.fillRect(200, 760 + k*60, 240, 10); c.fillRect(640, 760 + k*60, 240, 10); }
  c.fillStyle = '#0e0c0a'; c.fillRect(490, 760, 100, 300); c.fillStyle = '#e8e2d2'; c.fillRect(500, 800, 80, 30); text(c, 'OPEN', 540, 816, 22, 'Anton', '#b01a12');
  c.fillStyle = '#9a968c'; c.fillRect(0, 1060, W, 60); c.fillStyle = '#4a4a48'; c.fillRect(0, 1120, W, 800);
  c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(0, 0, W, H);
  btCommon(c, p, lt, d);
};
