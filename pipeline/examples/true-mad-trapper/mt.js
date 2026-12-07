// ===== The Mad Trapper of Rat River (NWT/Yukon, 1931-32). True case. Silhouettes from behind only, no faces, no bodies. needs dyatlov.js + bt.js =====
function mtMan(c, x, y, s, o = {}){
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = o.col || '#05070a';
  // legs
  const sw = o.walk ? Math.sin(o.lt*5)*14 : 0;
  c.fillRect(-34 + sw*.5, -170, 28, 170); c.fillRect(6 - sw*.5, -170, 28, 170);
  // coat
  c.beginPath(); c.moveTo(-62, -150); c.lineTo(-52, -380); c.quadraticCurveTo(0, -410, 52, -380); c.lineTo(62, -150); c.closePath(); c.fill();
  // arms
  c.fillRect(-82, -370, 26, 170); c.fillRect(56, -370, 26, 170);
  // head + hat
  c.beginPath(); c.arc(0, -425, 36, 0, 7); c.fill();
  if (o.hat === 'fur'){ c.beginPath(); c.ellipse(0, -452, 50, 30, 0, 0, 7); c.fill(); }
  else if (o.hat === 'brim'){ c.fillRect(-64, -452, 128, 12); c.beginPath(); c.moveTo(-34, -450); c.lineTo(-28, -500); c.lineTo(28, -500); c.lineTo(34, -450); c.fill(); }
  if (o.pack){ c.fillStyle = '#1a140e'; c.fillRect(-48, -390, 96, 150); c.fillStyle = o.col || '#05070a'; }
  if (o.rifle){ c.save(); c.translate(70, -360); c.rotate(.35); c.fillRect(-6, -120, 12, 260); c.restore(); }
  if (o.lantern){ c.fillStyle = '#ffd890'; c.fillRect(70, -210, 22, 30); }
  c.restore();
  if (o.lantern) btGlow(c, x + 80*s, y - 195*s, 260*s, '255,200,120', .45);
}
function mtCabin(c, x, y, s, o = {}){
  c.save(); c.translate(x, y); c.scale(s, s);
  // log walls
  for (let k = 0; k < 9; k++){ c.fillStyle = k % 2 ? '#3a2a1c' : '#4a3624'; c.fillRect(-260, -26*(k+1), 520, 26); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(-260, -26*(k+1), 520, 3); }
  // log ends
  c.fillStyle = '#6a5038'; for (let k = 0; k < 9; k++){ c.beginPath(); c.arc(-262, -13 - 26*k, 12, 0, 7); c.arc(262, -13 - 26*k, 12, 0, 7); c.fill(); }
  if (!o.noRoof){
    c.fillStyle = '#2a2016'; c.beginPath(); c.moveTo(-300, -234); c.lineTo(0, -360); c.lineTo(300, -234); c.closePath(); c.fill();
    c.fillStyle = '#e6ecf2'; c.beginPath(); c.moveTo(-310, -230); c.lineTo(0, -372); c.lineTo(310, -230); c.lineTo(290, -222); c.lineTo(0, -350); c.lineTo(-290, -222); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(-300, -236); c.lineTo(0, -366); c.lineTo(300, -236); c.lineTo(0, -330); c.closePath(); c.fill();
  } else { // blown-off roof: broken beams
    c.strokeStyle = '#1a120a'; c.lineWidth = 14; c.beginPath(); c.moveTo(-250, -234); c.lineTo(-120, -300); c.moveTo(240, -234); c.lineTo(150, -280); c.moveTo(-40, -234); c.lineTo(30, -310); c.stroke();
  }
  // window
  const lit = o.lit ?? 1;
  c.fillStyle = lit ? `rgba(255,200,110,${.6 + .3*lit})` : '#0a0d12'; c.fillRect(110, -170, 90, 80);
  c.strokeStyle = '#1a120a'; c.lineWidth = 6; c.strokeRect(110, -170, 90, 80); c.beginPath(); c.moveTo(155, -170); c.lineTo(155, -90); c.stroke();
  // door
  c.fillStyle = o.open ? '#040506' : '#2a1d12'; c.fillRect(-120, -200, 110, 200);
  c.strokeStyle = '#140d07'; c.lineWidth = 6; c.strokeRect(-120, -200, 110, 200);
  if (o.open){ c.fillStyle = '#3a2818'; c.beginPath(); c.moveTo(-10, -200); c.lineTo(40, -186); c.lineTo(40, 8); c.lineTo(-10, 0); c.fill(); }
  if (o.holes){ c.fillStyle = '#e8d8b0'; for (const [hx, hy] of [[-70, -120], [-48, -104], [-82, -92]]){ c.beginPath(); c.arc(hx, hy, 6, 0, 7); c.fill(); } }
  // snow on the ground at the walls
  if (!o.summer){ c.fillStyle = '#dfe6ee'; c.beginPath(); c.moveTo(-320, 6); c.quadraticCurveTo(-200, -26, -120, 2); c.lineTo(-10, 2); c.quadraticCurveTo(140, -30, 320, 6); c.lineTo(320, 30); c.lineTo(-320, 30); c.fill(); }
  c.restore();
  if (lit) btGlow(c, x + 155*s, y - 130*s, 200*s, '255,190,100', .35*lit);
}
function mtLand(c, lt, p){
  const summer = p.summer, night = !p.day && !summer;
  if (summer){
    const g = c.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#24324a'); g.addColorStop(.7, '#8a6a5a'); g.addColorStop(1, '#d8a070'); c.fillStyle = g; c.fillRect(0, 0, W, 1000);
    ridge(c, 820, 160, '#2c3438', 12); pines(c, 940, '#0e1a14', 21, 22);
    c.fillStyle = '#1a2a1c'; c.fillRect(0, 930, W, H - 930);
    c.fillStyle = '#3a5068'; c.beginPath(); c.moveTo(0, 1040); c.quadraticCurveTo(540, 980, W, 1060); c.lineTo(W, 1140); c.quadraticCurveTo(540, 1080, 0, 1150); c.fill();
    c.fillStyle = 'rgba(255,200,140,.35)'; c.fillRect(380, 1040, 300, 6);
  } else {
    snowSky(c, night);
    ridge(c, 800, 200, night ? '#2a3446' : '#5a6676', 31, night ? '#cdd6e4' : '#eef2f6');
    pines(c, 960, night ? '#0b1220' : '#1c2a2a', 17, 20);
    c.fillStyle = night ? '#9aa6b8' : '#dfe5ea'; c.fillRect(0, 950, W, H - 950);
    c.fillStyle = night ? 'rgba(20,30,50,.3)' : 'rgba(80,95,110,.12)'; c.fillRect(0, 1150, W, H - 1150);
  }
}
SC.mtcabin = (c, p, lt, d) => {
  mtLand(c, lt, p);
  const night = !p.day && !p.summer;
  if (p.prints) prints(c, 470, 1060, 60, 1260, ease((lt - .1*d)/(d*.6)), night);
  if (!p.noCabin){
    const blast = p.dyn != null ? (lt - p.dyn*d) : -1;
    mtCabin(c, 560, 1050, p.far ? .7 : 1, {lit: p.dark ? 0 : 1, open: p.open, holes: p.flash != null && lt > p.flash*d, noRoof: blast > .12, summer: p.summer});
    if (p.flash != null){ const f = lt - p.flash*d; if (f > 0 && f < .22){ btGlow(c, 480, 950, 420, '255,240,200', .95*(1 - f/.22)); } }
    if (blast > 0){
      if (blast < .5) btGlow(c, 560, 850, 700, '255,170,80', 1 - blast/.5);
      const r = R(4); c.fillStyle = 'rgba(60,60,66,.55)';
      for (let i = 0; i < 14; i++){ const k = Math.min(blast, 3); c.beginPath(); c.arc(420 + r()*280, 760 - k*60*r() - r()*90, 50 + k*30*r(), 0, 7); c.fill(); }
      c.fillStyle = '#2a2016'; for (let i = 0; i < 10; i++){ const k = Math.min(blast, 1.2); c.fillRect(560 + (r() - .5)*700*k, 700 - 320*k + 260*k*k + r()*40, 24, 8); }
    }
  }
  if (p.man) mtMan(c, p.manX || 300, p.manY || 1220, p.manS || .9, {hat: p.man, lantern: p.lantern, pack: p.pack, rifle: p.rifle, walk: p.walk, lt});
  if (p.walk && p.man) {}
  if (!p.summer) snowfall(c, lt, 70, 5, .55);
  btCommon(c, p, lt, d);
};
SC.mttrap = (c, p, lt, d) => { // close-up of a steel leg-hold trap in snow, sprung and empty, chain to a stake
  bg(c, '#c8d0da', '#8a96a6');
  c.fillStyle = '#dfe5ea'; c.fillRect(0, 300, W, 1000);
  for (let i = 0; i < 9; i++){ c.fillStyle = 'rgba(120,135,150,.18)'; c.beginPath(); c.ellipse(120*i, 420 + (i%3)*240, 200, 30, 0, 0, 7); c.fill(); }
  c.save(); c.translate(540, 760);
  // chain to stake
  c.strokeStyle = '#3a3a3e'; c.lineWidth = 8; for (let k = 0; k < 8; k++){ c.beginPath(); c.ellipse(200 + k*30, 40 + k*6, 16, 9, .3, 0, 7); c.stroke(); }
  c.fillStyle = '#4a3624'; c.fillRect(440, -40, 26, 140);
  // base plate + spring
  c.fillStyle = '#2b2b30'; c.fillRect(-200, 20, 400, 22); c.fillRect(-40, -10, 80, 34);
  c.fillRect(180, 10, 40, 40);
  // jaws: closed (sprung)
  const sp = ease((lt - (p.snap ?? .3)*d)/.08);
  const open = 1 - sp;
  c.strokeStyle = '#26262a'; c.lineWidth = 16;
  c.beginPath(); c.ellipse(0, 20, 170, 40 + 110*open, 0, Math.PI, 2*Math.PI); c.stroke();
  c.beginPath(); c.ellipse(0, 20, 170, 40 + 110*open, 0, Math.PI, 2*Math.PI, true); c.stroke();
  c.restore();
  // boot prints of a man walking past, not toward
  prints(c, 120, 1240, 980, 480, ease((lt - .05*d)/(d*.5)), false);
  btCommon(c, p, lt, d);
};
SC.mttracks = (c, p, lt, d) => { // snow seen from above; a line of caribou hoof prints; one hides a man's boot print
  bg(c, '#a9b4c2', '#6d7a8c');
  c.fillStyle = '#d8dfe7'; c.fillRect(0, 280, W, 1040);
  const r = R(3); c.fillStyle = 'rgba(110,125,145,.16)'; for (let i = 0; i < 20; i++){ c.beginPath(); c.ellipse(r()*W, 300 + r()*1000, 160, 24, .2, 0, 7); c.fill(); }
  const n = 9, k = ease((lt - .02*d)/(d*.4));
  for (let i = 0; i < n*k; i++){
    const x = 260 + (i%2 ? 80 : 0) + i*55, y = 1220 - i*105;
    c.save(); c.translate(x, y); c.rotate(-.35);
    c.fillStyle = 'rgba(70,80,96,.85)';
    c.beginPath(); c.ellipse(-16, 0, 15, 34, .08, 0, 7); c.fill(); c.beginPath(); c.ellipse(16, 0, 15, 34, -.08, 0, 7); c.fill();
    c.restore();
  }
  const rv = p.reveal != null ? ease((lt - p.reveal*d)/.4) : 0;
  if (rv > 0){ // boot print showing through one hoof print
    const x = 260 + 80 + 5*55, y = 1220 - 5*105;
    c.save(); c.translate(x, y); c.rotate(-.35); c.globalAlpha = rv;
    c.strokeStyle = 'rgba(255,59,48,.95)'; c.lineWidth = 4; c.setLineDash([10, 8]);
    c.beginPath(); c.ellipse(0, -8, 38, 66, 0, 0, 7); c.stroke(); c.setLineDash([]);
    c.restore();
    c.strokeStyle = `rgba(255,59,48,${rv})`; c.lineWidth = 7; c.beginPath(); c.arc(x, y - 6, 120, 0, 7*rv); c.stroke();
  }
  btCommon(c, p, lt, d);
};
function mtPlane(c, x, y, s){
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#0b0d12';
  c.beginPath(); c.moveTo(-170, 0); c.quadraticCurveTo(-160, -34, -80, -36); c.lineTo(150, -24); c.lineTo(200, -60); c.lineTo(214, -60); c.lineTo(206, -10); c.lineTo(-150, 14); c.closePath(); c.fill();
  c.fillRect(-120, -52, 200, 12); // high wing
  c.fillRect(-90, 14, 8, 40); c.fillRect(-20, 14, 8, 40); c.fillRect(-120, 50, 130, 8); // ski
  c.fillRect(-182, -34, 8, 56); // prop
  c.restore();
}
SC.mtmtns = (c, p, lt, d) => {
  snowSky(c, !p.day);
  ridge(c, 760, 330, '#3a4558', 12, '#e6ecf4');
  ridge(c, 920, 200, '#273042', 19, '#c3cddb');
  c.fillStyle = '#cfd7e2'; c.fillRect(0, 1040, W, 300); ridge(c, 1060, 60, '#cfd7e2', 5);
  // a lone trail of footprints up the slope
  prints(c, 900, 1260, 380, 1010, ease((lt - .05*d)/(d*.6)), !p.day);
  if (p.plane != null){ const k = (lt - p.plane*d)/(d*(1 - p.plane)); if (k > 0){ mtPlane(c, -220 + k*1500, 520 + Math.sin(k*3)*20, 1.1); } }
  snowfall(c, lt, 60, 9, .55);
  btCommon(c, p, lt, d);
};
SC.mtmap = (c, p, lt, d) => { // simple map: cabin on the Rat River -> over the Richardson Mountains -> Eagle River
  bg(c, '#20242a', '#0c0e11');
  c.fillStyle = '#d9d3c0'; c.fillRect(110, 330, 860, 860);
  c.strokeStyle = 'rgba(60,70,80,.25)'; c.lineWidth = 2; for (let k = 0; k <= 8; k++){ c.beginPath(); c.moveTo(110 + k*107, 330); c.lineTo(110 + k*107, 1190); c.moveTo(110, 330 + k*107); c.lineTo(970, 330 + k*107); c.stroke(); }
  // rivers
  c.strokeStyle = '#4a7aa0'; c.lineWidth = 8;
  c.beginPath(); c.moveTo(980, 420); c.quadraticCurveTo(820, 560, 760, 760); c.stroke(); // Rat River
  c.beginPath(); c.moveTo(560, 1180); c.quadraticCurveTo(360, 980, 300, 780); c.quadraticCurveTo(260, 640, 140, 560); c.stroke(); // Eagle River
  // mountains
  for (let i = 0; i < 6; i++){ const x = 520 + (i%2)*40, y = 420 + i*120; c.fillStyle = '#6a5a48'; c.beginPath(); c.moveTo(x - 50, y + 40); c.lineTo(x, y - 40); c.lineTo(x + 50, y + 40); c.fill(); c.fillStyle = '#f2f2f2'; c.beginPath(); c.moveTo(x - 16, y - 14); c.lineTo(x, y - 40); c.lineTo(x + 16, y - 14); c.fill(); }
  text(c, 'RICHARDSON MTNS', 700, 1060, 34, 'Type', '#3a2a14');
  text(c, 'RAT RIVER', 860, 380, 34, 'Type', '#20486a');
  text(c, 'EAGLE RIVER', 250, 1010, 34, 'Type', '#20486a');
  // cabin marker
  c.fillStyle = '#3a2a14'; c.fillRect(756, 744, 36, 30); c.beginPath(); c.moveTo(750, 746); c.lineTo(774, 724); c.lineTo(798, 746); c.fill();
  // route
  const a = p.r0 ?? 0, b = p.r1 ?? 1, k = a + (b - a)*ease((lt - .05*d)/(d*.7));
  const pts = []; for (let i = 0; i <= 60; i++){ const t = i/60; pts.push([760 - 450*t + 60*Math.sin(t*9), 770 + 120*Math.sin(t*3.1) + 40*t]); }
  c.strokeStyle = '#c0281e'; c.lineWidth = 7; c.setLineDash([16, 10]); c.beginPath();
  pts.slice(0, Math.max(1, Math.round(60*k)) + 1).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke(); c.setLineDash([]);
  if (p.x != null){ const e = pts[60], q = ease((lt - p.x*d)/.2); if (q > 0){ c.strokeStyle = `rgba(200,20,20,${q})`; c.lineWidth = 14; c.beginPath(); c.moveTo(e[0] - 34, e[1] - 34); c.lineTo(e[0] + 34, e[1] + 34); c.moveTo(e[0] + 34, e[1] - 34); c.lineTo(e[0] - 34, e[1] + 34); c.stroke(); } }
  btCommon(c, p, lt, d);
};
SC.mtpocket = (c, p, lt, d) => { // evidence table: cash, gold, compass, and an empty ID card
  bg(c, '#2a2118', '#0d0a07');
  c.fillStyle = '#5a4430'; c.fillRect(60, 360, 960, 860);
  const it = (i) => ease((lt - (.05 + i*.15)*d)/.25);
  // banknotes
  let a = it(0); if (a > 0){ c.save(); c.globalAlpha = a; for (let k = 0; k < 5; k++){ c.save(); c.translate(330 + k*6, 560 - k*8); c.rotate(-.1 + k*.04); c.fillStyle = '#7f9a6a'; c.fillRect(-180, -80, 360, 160); c.strokeStyle = '#3e5232'; c.lineWidth = 5; c.strokeRect(-166, -66, 332, 132); c.beginPath(); c.arc(0, 0, 44, 0, 7); c.stroke(); c.restore(); } c.restore(); text(c, '$2,000+', 330, 700, 60, 'Anton', '#ffd34a'); }
  // gold
  a = it(1); if (a > 0){ c.save(); c.globalAlpha = a; const r = R(6); for (let k = 0; k < 7; k++){ c.fillStyle = k % 2 ? '#d8a830' : '#f0c850'; c.beginPath(); c.ellipse(760 + (r() - .5)*170, 560 + (r() - .5)*110, 26 + r()*16, 18 + r()*10, r()*3, 0, 7); c.fill(); } c.restore(); text(c, 'GOLD', 760, 700, 56, 'Anton', '#ffd34a'); }
  // compass
  a = it(2); if (a > 0){ c.save(); c.globalAlpha = a; c.translate(330, 900); c.fillStyle = '#8a7a5a'; c.beginPath(); c.arc(0, 0, 90, 0, 7); c.fill(); c.fillStyle = '#e8e0c8'; c.beginPath(); c.arc(0, 0, 72, 0, 7); c.fill(); c.fillStyle = '#b02018'; c.beginPath(); c.moveTo(0, -60); c.lineTo(12, 0); c.lineTo(-12, 0); c.fill(); c.fillStyle = '#222'; c.beginPath(); c.moveTo(0, 60); c.lineTo(12, 0); c.lineTo(-12, 0); c.fill(); c.restore(); }
  // empty ID card
  a = it(3); if (a > 0){ c.save(); c.globalAlpha = a; c.translate(760, 900); c.rotate(.05); c.fillStyle = '#e8e2d0'; c.fillRect(-180, -110, 360, 220); c.fillStyle = '#2a2a2a'; c.fillRect(-150, -80, 100, 130);
    text(c, 'NAME:', -30, -60, 34, 'Type', '#3a2a14', 'left'); text(c, '?', 60, 10, 110, 'Anton', '#c0281e'); c.restore(); }
  btCommon(c, p, lt, d);
};
SC.mtgrave = (c, p, lt, d) => { // a plain wooden grave marker in snow at night
  snowSky(c, true);
  ridge(c, 860, 160, '#1e2636', 8);
  pines(c, 980, '#070b12', 41, 16);
  c.fillStyle = '#9aa6b8'; c.fillRect(0, 970, W, H - 970);
  c.save(); c.translate(540, 1110);
  c.fillStyle = '#3a2a1c'; c.fillRect(-22, -420, 44, 440); c.fillRect(-160, -330, 320, 40);
  c.fillStyle = '#c8b890'; c.fillRect(-150, -250, 300, 110); c.strokeStyle = '#3a2a1c'; c.lineWidth = 5; c.strokeRect(-150, -250, 300, 110);
  text(c, 'ALBERT', 0, -218, 40, 'Type', '#2a1c10'); text(c, 'JOHNSON', 0, -170, 40, 'Type', '#2a1c10');
  c.fillStyle = '#dfe6ee'; c.beginPath(); c.ellipse(0, 18, 220, 40, 0, 0, 7); c.fill();
  c.restore();
  if (p.q != null){ const q = ease((lt - p.q*d)/.3); if (q > 0){ c.save(); c.globalAlpha = q; c.shadowColor = '#ff2a20'; c.shadowBlur = 30; text(c, '?', 760, 860, 180, 'Anton', '#ff3b30'); c.restore(); } }
  snowfall(c, lt, 70, 5, .5);
  btCommon(c, p, lt, d);
};
