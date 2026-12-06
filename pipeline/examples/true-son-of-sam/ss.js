// ===== Son of Sam (New York, 1976-77). True case. Silhouettes only, no faces, no gore, victims not named =====
function ssSedan(c, x, y, s, o = {}){ // mid-70s sedan, side view, facing right
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = o.col || '#2e3a46';
  c.beginPath(); c.moveTo(-330, -20); c.lineTo(-330, -110); c.lineTo(-170, -118); c.lineTo(-110, -205); c.lineTo(120, -205); c.lineTo(185, -118); c.lineTo(330, -106); c.quadraticCurveTo(346, -98, 346, -60); c.lineTo(346, -20); c.closePath(); c.fill();
  c.fillStyle = '#c9cdd2'; c.fillRect(-330, -70, 676, 8); c.fillRect(330, -44, 16, 24); c.fillRect(-340, -44, 16, 24);
  const win = o.night ? '#121a22' : '#5a6c7c';
  c.fillStyle = win; c.beginPath(); c.moveTo(-160, -124); c.lineTo(-104, -192); c.lineTo(0, -192); c.lineTo(0, -124); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(14, -124); c.lineTo(14, -192); c.lineTo(112, -192); c.lineTo(166, -124); c.closePath(); c.fill();
  if (o.couple){ c.fillStyle = '#05070a'; c.beginPath(); c.ellipse(-50, -150, 24, 28, 0, 0, 7); c.fill(); c.fillRect(-76, -126, 52, 6); c.beginPath(); c.ellipse(70, -152, 22, 30, 0, 0, 7); c.fill(); c.fillRect(46, -126, 50, 6); }
  if (o.ticket){ c.fillStyle = '#f4f1e6'; c.save(); c.translate(150, -136); c.rotate(-.5); c.fillRect(-14, -24, 28, 48); c.restore(); }
  c.fillStyle = '#050607'; c.beginPath(); c.arc(-210, -20, 46, 0, 7); c.arc(220, -20, 46, 0, 7); c.fill(); c.fillStyle = '#6a6e72'; c.beginPath(); c.arc(-210, -20, 18, 0, 7); c.arc(220, -20, 18, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,90,60,.8)'; c.fillRect(-334, -100, 8, 22);
  c.restore(); }
function ssPerson(c, x, y, s, o = {}){ // standing silhouette, no face
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = o.col || '#05070a';
  c.fillRect(-30, -150, 26, 150); c.fillRect(4, -150, 26, 150);
  c.beginPath(); c.moveTo(-56, -320); c.quadraticCurveTo(-60, -346, -32, -350); c.lineTo(32, -350); c.quadraticCurveTo(60, -346, 56, -320); c.lineTo(48, -140); c.lineTo(-48, -140); c.closePath(); c.fill();
  c.fillRect(-72, -320, 20, 140); c.fillRect(52, -320, 20, 140);
  c.beginPath(); c.ellipse(0, -384, 30, 36, 0, 0, 7); c.fill();
  if (o.cop){ c.fillRect(-36, -420, 72, 26); c.fillRect(-48, -398, 96, 10); c.fillStyle = '#c8a640'; c.fillRect(-12, -414, 24, 14); c.fillStyle = o.col || '#05070a'; }
  if (o.pad){ c.fillStyle = '#f4f1e6'; c.fillRect(56, -260, 50, 64); c.fillStyle = o.col || '#05070a'; c.save(); c.translate(52, -310); c.rotate(-.9); c.fillRect(0, -10, 80, 20); c.restore(); }
  c.restore(); }
function ssHydrant(c, x, y, s){ c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#b8231a'; c.fillRect(-26, -110, 52, 110); c.beginPath(); c.ellipse(0, -110, 30, 22, 0, Math.PI, 0); c.fill(); c.fillRect(-6, -150, 12, 20);
  c.fillRect(-46, -80, 92, 24); c.fillStyle = '#7a160f'; c.fillRect(-34, -8, 68, 8); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(-18, -100, 8, 90); c.restore(); }
function ssBrownstones(c, night){
  const cols = night ? ['#2a1e1a', '#241a18', '#2c2220', '#221a18'] : ['#7a4a34', '#6a3e2c', '#80523c', '#6e4430'];
  for (let k = 0; k < 4; k++){ const x = 20 + k*262, h = 560 + (k % 2)*50;
    c.fillStyle = cols[k]; c.fillRect(x, 1060 - h, 250, h); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x, 1060 - h, 250, 18);
    const r = R(30 + k);
    for (let row = 0; row < 3; row++) for (let cl = 0; cl < 3; cl++){ const lit = night && r() < .35; c.fillStyle = lit ? 'rgba(255,214,140,.8)' : (night ? '#141a20' : '#2a3440'); c.fillRect(x + 26 + cl*76, 1060 - h + 60 + row*150, 48, 90); }
    c.fillStyle = night ? '#120e0c' : '#3a2418'; c.fillRect(x + 90, 1060 - 150, 70, 120); // door
    c.fillStyle = night ? '#1c1614' : '#5a3a2a'; for (let st = 0; st < 4; st++) c.fillRect(x + 70 - st*10, 1030 + st*8 - 30, 110 + st*20, 10); }
}
function ssLamp(c, x, on = true){ c.fillStyle = '#1a1d20'; c.fillRect(x - 7, 520, 14, 560); c.fillRect(x - 7, 520, 90, 12); if (on){ c.fillStyle = 'rgba(255,225,160,.95)'; c.beginPath(); c.ellipse(x + 80, 540, 26, 12, 0, 0, 7); c.fill(); btGlow(c, x + 80, 560, 380, '255,210,140', .28); } }
SC.ssstreet = (c, p, lt, d) => {
  bg(c, '#1c2536', '#07090c');
  ssBrownstones(c, true);
  c.fillStyle = '#1a1b1d'; c.fillRect(0, 1060, W, 50); c.fillStyle = '#0f1012'; c.fillRect(0, 1110, W, 810);
  c.strokeStyle = 'rgba(230,210,120,.35)'; c.lineWidth = 6; c.setLineDash([60, 50]); c.beginPath(); c.moveTo(0, 1360); c.lineTo(W, 1360); c.stroke(); c.setLineDash([]);
  ssLamp(c, 760, p.lamp !== false);
  if (p.hydrant) ssHydrant(c, 870, 1118, .9);
  if (p.car !== false) ssSedan(c, p.carX || 480, 1250, p.carS || 1.0, {night: true, couple: p.couple, ticket: p.ticket && lt > (p.ticketAt ?? 0)*d, col: p.carCol});
  if (p.cop){ const a = ease((lt - (p.copAt ?? .1)*d)/.4); c.save(); c.globalAlpha = a; ssPerson(c, 930, 1110, .52, {cop: true, pad: true}); c.restore(); }
  if (p.gunman){ const a = ease((lt - (p.gunAt ?? .2)*d)/.6); c.save(); c.globalAlpha = a; ssPerson(c, 170 + a*60, 1095, .55); c.restore(); }
  if (p.woman){ const a = ease((lt - (p.womanAt ?? .1)*d)/.4); c.save(); c.globalAlpha = a; ssPerson(c, 120, 1095, .5, {col: '#0b0e12'}); c.restore(); }
  if (p.ring){ const a = ease((lt - (p.ringAt ?? .4)*d)/.3); if (a > 0){ const [rx, ry, rr] = p.ring; c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 8; c.beginPath(); c.ellipse(rx, ry, rr*a, rr*.75*a, 0, 0, 7); c.stroke(); c.restore(); } }
  if (p.flash){ [.25, .32, .4].forEach(f => { const q = lt - f*d; if (q > 0 && q < .12){ c.fillStyle = `rgba(255,245,220,${.5 - q*4})`; c.fillRect(0, 0, W, H); } }); }
  c.fillStyle = `rgba(0,0,0,${p.dark ?? .05})`; c.fillRect(0, 0, W, H);
  btCommon(c, p, lt, d);
};
SC.sscity = (c, p, lt, d) => { // NYC skyline at night, windows going dark
  bg(c, '#1a2238', '#06070a'); btGlow(c, 540, 1000, 700, '255,170,90', .12);
  const r = R(p.seed || 9);
  const blds = []; let x = 0; while (x < W){ const w = 70 + r()*110, h = 300 + r()*520; blds.push([x, w, h]); x += w + 6; }
  blds.forEach(([bx, bw, bh], i) => { c.fillStyle = i % 2 ? '#0e1218' : '#121722'; c.fillRect(bx, 1060 - bh, bw, bh);
    if (i === 4){ c.fillRect(bx + bw/2 - 6, 1060 - bh - 120, 12, 120); }
    const rr = R(100 + i); for (let yy = 1060 - bh + 30; yy < 1040; yy += 34) for (let xx = bx + 12; xx < bx + bw - 16; xx += 26){ const on = rr() < .45 && rr() > (p.dim ? ease(lt/(d*.9))*.8 : 0); if (on){ c.fillStyle = 'rgba(255,214,140,.75)'; c.fillRect(xx, yy, 12, 16); } } });
  c.fillStyle = '#050608'; c.fillRect(0, 1060, W, 860);
  btCommon(c, p, lt, d);
};
SC.ssletter = (c, p, lt, d) => { // handwritten letter (generic scribble lines, not the real text)
  desk(c);
  c.save(); c.translate(540, 720); c.rotate(-.03); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 30;
  c.fillStyle = '#ece6d6'; c.fillRect(-330, -400, 660, 800); c.shadowBlur = 0;
  const r = R(p.seed || 5); const shown = ease(lt/(d*.6));
  c.strokeStyle = '#1d2a6a'; c.lineWidth = 5; c.lineCap = 'round';
  const rows = 11;
  for (let i = 0; i < rows * shown; i++){ const y = -330 + i*56; c.beginPath(); let xx = -280; c.moveTo(xx, y); const end = 280 - r()*140; while (xx < end){ xx += 14; c.lineTo(xx, y + Math.sin(xx*.21 + i)*9 + (r() - .5)*8); } c.stroke(); }
  const sa = ease((lt - .45*d)/.3); if (sa > 0){ c.globalAlpha = sa; text(c, p.sign || 'Son of Sam', 20, 330, 70, 'Salt', '#1d2a6a'); c.globalAlpha = 1; }
  c.restore();
  if (p.ring){ const a = ease((lt - .55*d)/.25); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 9; c.beginPath(); c.ellipse(560, 1050, 290*a, 100*a, -.03, 0, 7); c.stroke(); c.restore(); } }
  btCommon(c, p, lt, d);
};
SC.ssnews = (c, p, lt, d) => { // generic newspaper front page (no real masthead)
  desk(c);
  c.save(); c.translate(540, 730); c.rotate(.02); const s = 1 + .04*ease(lt/d); c.scale(s, s); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 30;
  c.fillStyle = '#e4dfd0'; c.fillRect(-360, -440, 720, 880); c.shadowBlur = 0;
  text(c, 'EXTRA', 0, -380, 64, 'Type', '#1b1b1b'); c.fillStyle = '#1b1b1b'; c.fillRect(-330, -340, 660, 5);
  (p.head || ['.44 KILLER', 'WRITES AGAIN']).forEach((h, i) => text(c, h, 0, -260 + i*110, 104, 'Anton', '#141414'));
  c.fillStyle = '#5a564c'; c.fillRect(-330, -20, 300, 240); ssPerson(c, -180, 215, .55, {col: '#151515'}); text(c, '?', -180, 60, 90, 'Anton', '#e4dfd0');
  c.fillStyle = 'rgba(30,30,30,.55)'; for (let i = 0; i < 12; i++){ c.fillRect(10, -10 + i*34, 320 - (i % 3)*30, 10); } for (let i = 0; i < 4; i++) c.fillRect(-330, 250 + i*34, 660 - (i % 2)*80, 10);
  c.restore();
  btCommon(c, p, lt, d);
};
SC.ssticket = (c, p, lt, d) => { // parking summons
  desk(c);
  c.save(); c.translate(540, 790); c.rotate(-.04); const s = .8 + .06*ease(lt/(d*.5)); c.scale(s, s); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 30;
  c.fillStyle = '#f2efe2'; c.fillRect(-300, -430, 600, 860); c.shadowBlur = 0;
  c.fillStyle = '#d23a2a'; c.fillRect(-300, -430, 600, 110); text(c, 'PARKING SUMMONS', 0, -374, 56, 'Anton', '#fff');
  const rows = p.rows || [['DATE', 'JULY 31, 1977'], ['PLACE', 'BROOKLYN'], ['VIOLATION', 'FIRE HYDRANT'], ['PLATE', '▇▇▇ ▇▇▇']];
  rows.forEach(([k, v], i) => { const a = ease((lt - (.1 + i*.12)*d)/.2); if (a <= 0) return; c.save(); c.globalAlpha = a; text(c, k, -250, -250 + i*130, 34, 'Type', '#6a6458', 'left'); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(-250, -175 + i*130, 500, 3); text(c, v, -250, -205 + i*130, 52, 'Hand', i === (p.hot ?? 2) ? '#b01010' : '#1d2a6a', 'left'); c.restore(); });
  c.restore();
  btCommon(c, p, lt, d);
};
SC.ssbldg = (c, p, lt, d) => { // apartment building at night, car at the kerb, police waiting
  bg(c, '#1a2232', '#06070a');
  c.fillStyle = '#2a2420'; c.fillRect(170, 380, 740, 680); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(170, 380, 740, 20);
  const r = R(12); for (let row = 0; row < 5; row++) for (let cl = 0; cl < 6; cl++){ const lit = r() < .3; c.fillStyle = lit ? 'rgba(255,214,140,.8)' : '#121820'; c.fillRect(205 + cl*118, 430 + row*110, 70, 70); }
  c.fillStyle = '#3a3028'; c.fillRect(470, 880, 140, 180); c.fillStyle = 'rgba(255,214,140,.55)'; c.fillRect(490, 900, 100, 160);
  if (p.walk){ const a = ease((lt - (p.walkAt ?? .15)*d)/.5); if (a > 0){ c.save(); c.globalAlpha = a; ssPerson(c, 540 + a*40, 1060 + a*30, .42); c.restore(); } }
  c.fillStyle = '#18191b'; c.fillRect(0, 1060, W, 60); c.fillStyle = '#0d0e10'; c.fillRect(0, 1120, W, 800);
  ssLamp(c, 120);
  ssSedan(c, 560, 1300, .95, {night: true});
  if (p.cops){ const a = ease((lt - (p.copsAt ?? .1)*d)/.4); c.save(); c.globalAlpha = a; ssPerson(c, 160, 1240, .55, {cop: true}); ssPerson(c, 960, 1250, .55, {cop: true}); c.restore(); }
  c.fillStyle = `rgba(0,0,0,${p.dark ?? .05})`; c.fillRect(0, 0, W, H);
  btCommon(c, p, lt, d);
};
SC.ssbag = (c, p, lt, d) => { // back seat: duffel bag with a rifle stock, envelope
  bg(c, '#20242a', '#08090b'); btGlow(c, 540, 650, 520, '255,230,190', .12 + .08*Math.sin(lt*3));
  c.fillStyle = '#3a2e26'; c.beginPath(); c.roundRect(80, 520, 920, 260, 40); c.fill(); c.fillStyle = '#2e241e'; c.beginPath(); c.roundRect(80, 760, 920, 300, 30); c.fill();
  c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 6; [380, 700].forEach(x => { c.beginPath(); c.moveTo(x, 530); c.lineTo(x, 1050); c.stroke(); });
  // rifle sticking out of the bag (silhouette, no detail)
  c.save(); c.translate(360, 820); c.rotate(-.22); c.fillStyle = '#0a0a0b'; c.fillRect(0, -14, 470, 26); c.beginPath(); c.moveTo(-40, -20); c.lineTo(80, -20); c.lineTo(80, 30); c.lineTo(-60, 60); c.closePath(); c.fill(); c.restore();
  c.fillStyle = '#4a5238'; c.beginPath(); c.roundRect(170, 790, 470, 200, 70); c.fill(); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(200, 800, 420, 12);
  const a = ease((lt - .35*d)/.3); if (a > 0){ c.save(); c.globalAlpha = a; c.translate(800, 900); c.rotate(.12); c.fillStyle = '#ece6d6'; c.fillRect(-120, -75, 240, 150); c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-120, -75); c.lineTo(0, 10); c.lineTo(120, -75); c.stroke(); c.restore(); }
  btCommon(c, p, lt, d);
};
SC.ssdog = (c, p, lt, d) => { // a black dog behind a fence at night
  bg(c, '#18202c', '#06070a'); btGlow(c, 760, 420, 360, '230,235,255', .12);
  c.fillStyle = 'rgba(235,240,255,.85)'; c.beginPath(); c.arc(780, 420, 46, 0, 7); c.fill();
  c.fillStyle = '#2a3442'; c.fillRect(0, 980, W, 940); btGlow(c, 560, 900, 520, '200,215,240', .22);
  c.fillStyle = '#1a1d22'; for (let x = 10; x < W; x += 64){ c.fillRect(x, 700, 18, 300); } c.fillRect(0, 750, W, 14); c.fillRect(0, 900, W, 14);
  c.save(); c.translate(470, 1010); c.scale(1.3, 1.3); c.fillStyle = '#030405'; c.strokeStyle = '#030405';
  c.beginPath(); c.roundRect(-200, -245, 360, 110, 55); c.fill(); // body
  c.beginPath(); c.ellipse(140, -185, 62, 62, 0, 0, 7); c.fill(); // chest
  c.beginPath(); c.moveTo(95, -230); c.lineTo(170, -310); c.lineTo(240, -285); c.lineTo(200, -165); c.closePath(); c.fill(); // neck
  c.beginPath(); c.ellipse(215, -305, 50, 42, 0, 0, 7); c.fill(); // head
  c.beginPath(); c.roundRect(228, -318, 92, 50, 20); c.fill(); // muzzle
  [[-175, 0], [-120, 0], [95, 0], [145, 0]].forEach(([x]) => { c.fillRect(x, -160, 30, 160); c.beginPath(); c.ellipse(x + 20, -4, 24, 9, 0, 0, 7); c.fill(); }); // legs + paws
  c.lineWidth = 22; c.lineCap = 'round'; const w = Math.sin(lt*2.2)*14; c.beginPath(); c.moveTo(-190, -225); c.quadraticCurveTo(-260, -230 + w, -300, -170 + w); c.stroke(); // tail
  c.fillStyle = '#0d1014'; c.beginPath(); c.ellipse(196, -290, 17, 40, .25, 0, 7); c.fill(); // ear
  if (p.eyes){ const a = ease((lt - .3*d)/.3); c.fillStyle = `rgba(255,60,40,${a*.9})`; c.beginPath(); c.arc(238, -318, 6, 0, 7); c.fill(); }
  c.restore();
  btCommon(c, p, lt, d);
};
SC.sscell = (c, p, lt, d) => { // prison bars + counter
  bg(c, '#1c2026', '#07080a'); btGlow(c, 540, 600, 520, '255,240,200', .14);
  c.fillStyle = '#2a2e34'; for (let x = 60; x < W; x += 110){ c.fillRect(x, 300, 26, 900); c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(x + 4, 300, 6, 900); c.fillStyle = '#2a2e34'; } c.fillRect(0, 380, W, 22); c.fillRect(0, 1100, W, 22);
  if (p.n){ const n = Math.max(1, Math.round(p.n * ease(lt/(d*.55)))); c.fillStyle = 'rgba(0,0,0,.8)'; c.fillRect(190, 470, 700, 420); text(c, String(n), 540, 640, 240, 'Anton', '#ff3b30'); text(c, p.sub || 'PAROLE HEARINGS', 540, 820, 64, 'Anton', '#e8e4d8'); }
  btCommon(c, p, lt, d);
};
