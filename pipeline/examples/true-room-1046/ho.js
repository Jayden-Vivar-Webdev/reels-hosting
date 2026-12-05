// ===== Room 1046 (Hotel President, Kansas City, Jan 1935). True unsolved case; silhouettes only, no faces =====
function hoLbl(c, s, x, y, size, col, a = 1){ if (a <= 0) return; c.save(); c.globalAlpha = Math.min(a, 1); c.font = `${size}px Anton`; const w = c.measureText(s).width + 44; c.fillStyle = 'rgba(0,0,0,.82)'; c.fillRect(x - w/2, y - size*.7, w, size*1.4); text(c, s, x, y + 2, size, 'Anton', col); c.restore(); }
function hoCommon(c, p, lt, d){
  if (p.label2) hoLbl(c, p.label2, 540, p.label2Y || 1060, p.label2Size || 56, p.label2Col || '#f1efe8', ease((lt - (p.label2At ?? .15)*d)/.25));
  if (p.label) hoLbl(c, p.label, 540, p.labelY || 1170, p.labelSize || 62, p.labelCol || '#ffd34a', ease((lt - (p.labelAt ?? .4)*d)/.25));
  if (p.stampTxt) stamp(c, p.stampTxt, 540, p.stampY || 1120, ease((lt - (p.stampAt ?? .5)*d)/.18), p.stampSize || 84, -.07);
  if (p.tag) tag(c, p.tag, 540, p.tagY || 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
  if (p.follow) followBox(c, lt, d);
}
function hoGlow(c, x, y, r, rgb, a){ if (a <= 0) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2*r, 2*r); }
// a man in a 1930s suit seen from BEHIND sitting on a bed edge (pure silhouette)
function hoSitter(c, x, y, s, o = {}){
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = o.col || '#07080a';
  c.beginPath(); c.ellipse(0, -250, 44, 52, 0, 0, 7); c.fill();                       // head
  c.fillRect(-16, -205, 32, 30);                                                      // neck
  c.beginPath(); c.moveTo(-100, -150); c.quadraticCurveTo(-104, -186, -60, -184); c.lineTo(60, -184); c.quadraticCurveTo(104, -186, 100, -150);
  c.lineTo(92, 10); c.lineTo(-92, 10); c.closePath(); c.fill();                       // jacket back
  if (o.phone){ // arm raised to the ear holding a receiver
    c.beginPath(); c.moveTo(70, -150); c.quadraticCurveTo(120, -120, 96, -232); c.lineTo(66, -236); c.quadraticCurveTo(80, -150, 50, -140); c.fill();
    c.fillStyle = '#16171a'; c.fillRect(56, -262, 20, 54);
  }
  c.restore();
}
function hoRoom(c, lt, o = {}){
  bg(c, '#1a1712', '#060504');
  c.fillStyle = o.lit ? '#3a3328' : '#17140f'; c.fillRect(0, 170, W, 830);                          // wall
  c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 4; for (let x = 40; x < W; x += 70){ c.beginPath(); c.moveTo(x, 170); c.lineTo(x, 1000); c.stroke(); } // wallpaper stripes
  c.fillStyle = '#0c0a08'; c.fillRect(0, 1000, W, 920);                                               // floor
  // window with the shade pulled all the way down
  c.fillStyle = '#2b2a22'; c.fillRect(600, 300, 300, 380); c.fillStyle = o.shadeCol || '#4a4334'; c.fillRect(615, 315, 270, 350);
  c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(615, 645, 270, 20); c.fillStyle = '#7c6a4a'; c.beginPath(); c.arc(750, 690, 10, 0, 7); c.fill();
  hoGlow(c, 750, 490, 260, '200,190,150', .07);
  // bed (side-on, headboard left)
  c.fillStyle = '#2a1d13'; c.fillRect(110, 640, 40, 360); c.fillRect(840, 820, 30, 180);
  c.fillStyle = '#cfc8b5'; c.beginPath(); c.roundRect(150, 790, 700, 80, 12); c.fill();
  c.fillStyle = '#5a3a2c'; c.beginPath(); c.roundRect(300, 780, 560, 96, 12); c.fill();
  c.fillStyle = '#e6e0cf'; c.beginPath(); c.roundRect(160, 750, 140, 50, 20); c.fill();
  c.fillStyle = '#20160f'; c.fillRect(150, 870, 700, 130);
  // nightstand + lamp (right)
  c.fillStyle = '#2e2117'; c.fillRect(905, 830, 140, 170);
  c.fillStyle = '#a08c62'; c.beginPath(); c.moveTo(930, 700); c.lineTo(1020, 700); c.lineTo(1040, 770); c.lineTo(910, 770); c.closePath(); c.fill(); c.fillStyle = '#1d1712'; c.fillRect(970, 770, 10, 60);
  if (o.lamp) { hoGlow(c, 975, 760, 420, '255,205,130', .28); }
  if (o.phoneOnStand){ hoCandle(c, 1000, 830, .55, false); }
  // darkness over everything (the room is dark)
  c.fillStyle = `rgba(0,0,0,${o.dark ?? .45})`; c.fillRect(0, 0, W, H);
}
function hoCandle(c, x, y, s, offHook, swing = 0){ // candlestick telephone; y = base
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#121212';
  c.beginPath(); c.ellipse(0, 0, 90, 24, 0, 0, 7); c.fill(); c.fillRect(-60, -30, 120, 30);
  c.fillRect(-14, -330, 28, 310); c.beginPath(); c.ellipse(0, -340, 46, 30, 0, 0, 7); c.fill();         // stem + mouthpiece
  c.fillStyle = '#2a2a2a'; c.beginPath(); c.ellipse(0, -342, 30, 18, 0, 0, 7); c.fill();
  c.fillStyle = '#121212'; c.fillRect(14, -250, 60, 14);                                                      // hook
  if (!offHook){ c.fillRect(64, -300, 34, 120); c.beginPath(); c.ellipse(81, -184, 30, 22, 0, 0, 7); c.fill(); }
  else { // receiver hanging down on its cord, swinging
    c.save(); c.translate(80, -236); c.rotate(swing); c.strokeStyle = '#121212'; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(30, 120, -30, 220, 0, 330); c.stroke();
    c.translate(0, 330); c.fillRect(-17, 0, 34, 120); c.beginPath(); c.ellipse(0, 122, 30, 22, 0, 0, 7); c.fill(); c.restore();
  }
  c.restore();
}
SC.hoext = (c, p, lt, d) => { // 1930s hotel tower at night
  bg(c, '#121a2c', '#05070c');
  const r = R(31); c.fillStyle = 'rgba(220,230,255,.5)'; for (let i = 0; i < 50; i++){ c.beginPath(); c.arc(r()*W, 160 + r()*260, .8 + r()*1.4, 0, 7); c.fill(); }
  // neighbouring low buildings
  c.fillStyle = '#0b0e15'; c.fillRect(0, 760, 230, 600); c.fillRect(850, 700, 230, 660);
  // tower with stepped art-deco top
  c.fillStyle = '#1d2230'; c.fillRect(270, 330, 540, 1030); c.fillRect(330, 260, 420, 80); c.fillRect(410, 200, 260, 70); c.fillRect(520, 140, 40, 60);
  const fl = 12, top = 380, fh = 64;
  for (let f = 0; f < fl; f++) for (let k = 0; k < 7; k++){
    const x = 300 + k*72, y = top + f*fh; const floor = 12 - f;
    const lit = r() > .62; c.fillStyle = lit ? 'rgba(255,214,140,.75)' : '#0c0f16'; c.fillRect(x, y, 44, 40);
    if (floor === 10 && k === 4){ c.fillStyle = '#05060a'; c.fillRect(x, y, 44, 40); if (p.ring){ const a = ease((lt - (p.ringAt ?? .3)*d)/.3); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 7; c.beginPath(); c.ellipse(x + 22, y + 20, 56, 50, 0, 0, 7); c.stroke(); text(c, '1046', x + 22, y - 54, 46, 'VT', '#ff5a3a'); c.restore(); } } }
  }
  // vertical HOTEL sign
  c.fillStyle = '#2a0f0c'; c.fillRect(812, 420, 70, 360); const on = .75 + .25*Math.sin(lt*7);
  ['H','O','T','E','L'].forEach((ch, i) => { text(c, ch, 847, 460 + i*68, 60, 'Anton', `rgba(255,80,60,${on})`); });
  hoGlow(c, 847, 600, 220, '255,70,50', .12*on);
  // street + 1930s car silhouette
  c.fillStyle = '#07080b'; c.fillRect(0, 1360, W, 560);
  c.fillStyle = 'rgba(255,214,140,.25)'; c.fillRect(470, 1250, 140, 110);
  hoCommon(c, p, lt, d);
};
SC.hodesk = (c, p, lt, d) => { // front desk register; the name being signed
  bg(c, '#2a2118', '#0c0906');
  // key board behind
  c.fillStyle = '#3a2a1b'; c.fillRect(120, 220, 840, 330);
  for (let i = 0; i < 4; i++) for (let k = 0; k < 8; k++){ const x = 170 + k*100, y = 260 + i*75; c.fillStyle = '#1c140d'; c.fillRect(x, y, 70, 55); c.fillStyle = '#c9a45a'; c.fillRect(x + 30, y + 10, 8, 30); }
  // desk + open register book
  c.fillStyle = '#4a3422'; c.fillRect(0, 600, W, 700); c.fillStyle = '#2d1f14'; c.fillRect(0, 600, W, 24);
  c.save(); c.translate(540, 900); c.rotate(-.04);
  c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(-400, -230, 820, 480);
  c.fillStyle = '#ece4cc'; c.fillRect(-410, -240, 820, 480); c.fillStyle = 'rgba(0,0,0,.15)'; c.fillRect(-4, -240, 8, 480);
  text(c, 'REGISTER · JAN 2, 1935', -205, -200, 30, 'Type', '#5a4a36');
  c.strokeStyle = 'rgba(80,60,40,.35)'; c.lineWidth = 2; for (let y = -160; y < 220; y += 56){ c.beginPath(); c.moveTo(-390, y); c.lineTo(-20, y); c.moveTo(20, y); c.lineTo(390, y); c.stroke(); }
  const r = R(5); for (let k = 0; k < 4; k++){ c.strokeStyle = 'rgba(40,40,70,.55)'; c.lineWidth = 3; c.beginPath(); let x = -370; c.moveTo(x, -130 + k*56); while (x < -110 - r()*60){ x += 14; c.lineTo(x, -130 + k*56 + (r() - .5)*14); } c.stroke(); }
  // the new signature, written on
  const w = clamp((lt - (p.signAt ?? .1)*d)/(.4*d), 0, 1); const s = 'Roland T. Owen';
  c.font = '58px Hand'; const full = c.measureText(s).width; c.save(); c.beginPath(); c.rect(40, 20, full*w + 4, 90); c.clip(); text(c, s, 50, 70, 58, 'Hand', '#1c2350', 'left'); c.restore();
  text(c, 'Los Angeles', 60, 150, 40, 'Hand', '#1c2350', 'left');
  if (p.ring){ const a = ease((lt - (p.ringAt ?? .55)*d)/.3); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 6; c.beginPath(); c.ellipse(210, 70, 210, 62, -.03, 0, 7); c.stroke(); c.restore(); } }
  c.restore();
  // pen
  const px = 590 + 360*w, py = 980; c.save(); c.translate(px, py); c.rotate(-.7); c.fillStyle = '#111'; c.fillRect(-8, -200, 16, 200); c.fillStyle = '#c9a45a'; c.fillRect(-8, -40, 16, 10); c.restore();
  // brass bell
  c.fillStyle = '#c9a45a'; c.beginPath(); c.arc(170, 690, 50, Math.PI, 0); c.fill(); c.fillRect(110, 690, 120, 14);
  hoCommon(c, p, lt, d);
};
SC.horoom = (c, p, lt, d) => {
  hoRoom(c, lt, { lamp: p.lamp, dark: p.dark ?? .42, phoneOnStand: !p.phone && p.stand });
  // the door on the left, opening to the lit corridor
  const op = p.door ? ease((lt - (p.doorAt ?? 0)*d)/.5) : 0;
  c.fillStyle = '#0e0b08'; c.fillRect(0, 300, 90, 700);
  if (op > 0){ c.save(); c.globalAlpha = op; c.fillStyle = 'rgba(255,225,160,.55)'; c.beginPath(); c.moveTo(0, 300); c.lineTo(90, 300); c.lineTo(90, 1000); c.lineTo(0, 1000); c.fill();
    c.fillStyle = 'rgba(255,225,160,.18)'; c.beginPath(); c.moveTo(90, 1000); c.lineTo(0, 1000); c.lineTo(0, 1300); c.lineTo(420, 1300); c.fill();
    if (p.maid){ // maid silhouette in the doorway with folded towels
      c.fillStyle = '#060608'; c.beginPath(); c.ellipse(48, 430, 30, 36, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(0, 480); c.lineTo(90, 480); c.lineTo(100, 1000); c.lineTo(-10, 1000); c.fill();
      c.fillStyle = '#efeadc'; c.fillRect(56, 600, 80, 50); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(56, 622, 80, 4);
    }
    c.restore(); }
  hoSitter(c, 520, 860, 1.05, { phone: p.phone });
  if (p.phone){ hoCandle(c, 975, 830, .55, false); c.save(); c.strokeStyle = '#121212'; c.lineWidth = 5; c.beginPath(); c.moveTo(1000, 700); c.quadraticCurveTo(820, 820, 600, 620); c.stroke(); c.restore();
    const a = ease((lt - .3*d)/.4); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = 'rgba(215,251,233,.7)'; c.lineWidth = 4; for (let k = 0; k < 3; k++){ const rr = 40 + k*28 + 10*Math.sin(lt*5 + k); c.beginPath(); c.arc(600, 590, rr, -.8, .2); c.stroke(); } c.restore(); } }
  if (p.note){ // folded note on the nightstand, highlighted
    c.fillStyle = '#e9e2cc'; c.save(); c.translate(950, 822); c.rotate(-.1); c.fillRect(-40, -12, 80, 18); c.restore();
    const a = ease((lt - .3*d)/.3); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 6; c.beginPath(); c.ellipse(950, 818, 80, 40, 0, 0, 7); c.stroke(); c.restore(); } }
  hoCommon(c, p, lt, d);
};
SC.honote = (c, p, lt, d) => { // close-up of the pencil note
  bg(c, '#2a1f15', '#0b0805');
  c.save(); c.translate(540, 740); c.rotate(-.04);
  c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(-350, -270, 720, 560);
  c.fillStyle = '#ece5cf'; c.fillRect(-360, -280, 720, 560);
  c.strokeStyle = 'rgba(90,110,150,.3)'; c.lineWidth = 2; for (let y = -200; y < 280; y += 70){ c.beginPath(); c.moveTo(-340, y); c.lineTo(340, y); c.stroke(); }
  const lines = ['Don:', 'I will be back in', 'fifteen minutes.', 'Wait'];
  lines.forEach((s, i) => { const a = clamp((lt - (0.05 + i*.18)*d)/(.15*d), 0, 1); if (a <= 0) return; c.font = '78px Hand'; const w = c.measureText(s).width;
    c.save(); c.beginPath(); c.rect(-320, -230 + i*110 - 60, w*a + 6, 120); c.clip(); text(c, s, -320, -230 + i*110, 78, 'Hand', i === 3 ? '#8a1010' : '#2b2b2b', 'left'); c.restore(); });
  c.restore();
  text(c, 'NOTE LEFT IN ROOM 1046', 540, 1110, 40, 'VT', '#d7fbe9');
  hoCommon(c, p, lt, d);
};
SC.hodoor = (c, p, lt, d) => { // corridor view of the door of 1046
  bg(c, '#2b2418', '#0c0a07');
  c.fillStyle = '#3d3424'; c.fillRect(0, 160, W, 900); c.strokeStyle = 'rgba(0,0,0,.22)'; c.lineWidth = 5; for (let x = 20; x < W; x += 80){ c.beginPath(); c.moveTo(x, 160); c.lineTo(x, 1060); c.stroke(); }
  c.fillStyle = '#4b1f1a'; c.fillRect(0, 1060, W, 860); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(0, 1060, W, 14);
  for (const x of [110, 970]){ c.fillStyle = '#c9a45a'; c.fillRect(x - 8, 330, 16, 40); hoGlow(c, x, 340, 200, '255,210,140', .22); }
  // door
  c.fillStyle = '#20160e'; c.fillRect(300, 300, 480, 760); c.fillStyle = '#3b2716'; c.fillRect(320, 320, 440, 740);
  c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 6; c.strokeRect(360, 360, 360, 280); c.strokeRect(360, 700, 360, 300);
  // number plate
  c.fillStyle = '#c9a45a'; c.fillRect(470, 400, 140, 66); text(c, '1046', 540, 435, 52, 'Anton', '#2a1d10');
  // knob + keyhole
  c.fillStyle = '#c9a45a'; c.beginPath(); c.arc(710, 700, 20, 0, 7); c.fill(); c.fillStyle = '#0b0806'; c.beginPath(); c.arc(710, 750, 7, 0, 7); c.fill(); c.fillRect(707, 750, 6, 16);
  // light under the door
  c.fillStyle = p.lightUnder ? 'rgba(255,220,150,.6)' : 'rgba(0,0,0,.8)'; c.fillRect(320, 1052, 440, 8);
  if (p.dnd){ c.save(); c.translate(712, 640); c.rotate(.05); c.fillStyle = '#e9e2cc'; c.fillRect(-55, 0, 110, 150); c.strokeStyle = '#111'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 18, 0, 7); c.stroke(); text(c, 'DO NOT', 0, 50, 26, 'Anton', '#7a1010'); text(c, 'DISTURB', 0, 90, 26, 'Anton', '#7a1010'); c.restore(); }
  if (p.locked){ const a = ease((lt - (p.lockedAt ?? .3)*d)/.3); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 6; c.beginPath(); c.arc(710, 754, 46, 0, 7); c.stroke();
    // padlock icon
    c.fillStyle = '#ff3b30'; c.fillRect(820, 700, 80, 64); c.lineWidth = 12; c.beginPath(); c.arc(860, 700, 28, Math.PI, 0); c.stroke(); c.restore(); } }
  if (p.voices){ const a = ease((lt - .15*d)/.3); c.save(); c.globalAlpha = a; c.strokeStyle = 'rgba(215,251,233,.65)'; c.lineWidth = 5;
    for (const [x, ph] of [[430, 0], [650, 1.7]]) for (let k = 0; k < 3; k++){ const rr = 40 + k*34 + 12*Math.sin(lt*4 + ph + k); c.beginPath(); c.arc(x, 560, rr, -2.3, -.85); c.stroke(); }
    c.restore(); }
  if (p.maid){ // maid at the door, from behind, holding towels
    const a = ease(lt/.4); c.save(); c.globalAlpha = a; c.fillStyle = '#08080a'; c.beginPath(); c.ellipse(190, 600, 40, 48, 0, 0, 7); c.fill();
    c.beginPath(); c.moveTo(120, 660); c.lineTo(260, 660); c.lineTo(290, 1180); c.lineTo(90, 1180); c.fill();
    c.fillStyle = '#efeadc'; c.fillRect(230, 760, 110, 60); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(230, 788, 110, 5); c.restore(); }
  hoCommon(c, p, lt, d);
};
SC.hophone = (c, p, lt, d) => { // phone off the hook + switchboard light for 1046
  hoRoom(c, lt, { dark: .35 });
  c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(0, 0, W, H);
  hoCandle(c, 560, 960, 1.15, true, .12*Math.sin(lt*2.4));
  // switchboard lamp panel (inset, top-left)
  c.save(); c.translate(80, 430); c.fillStyle = '#1b1712'; c.fillRect(0, 0, 330, 220); c.strokeStyle = '#4a3d2a'; c.lineWidth = 6; c.strokeRect(0, 0, 330, 220);
  text(c, 'SWITCHBOARD', 165, 30, 30, 'VT', '#d7fbe9');
  for (let i = 0; i < 2; i++) for (let k = 0; k < 4; k++){ const x = 45 + k*80, y = 90 + i*80, hot = i === 0 && k === 2; c.fillStyle = hot && Math.floor(lt*3) % 2 === 0 ? '#ffb02e' : '#3a2f22'; c.beginPath(); c.arc(x, y, 18, 0, 7); c.fill(); text(c, hot ? '1046' : String(1040 + i*4 + k - (k > 1 ? 0 : 0)), x, y + 36, 22, 'VT', hot ? '#ffd34a' : '#8a8a80'); }
  c.restore();
  hoCommon(c, p, lt, d);
};
SC.hoquote = (c, p, lt, d) => { // newspaper column with the reported answer
  bg(c, '#24201a', '#0b0a08');
  c.save(); c.translate(540, 720); c.rotate(.025);
  c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(-370, -360, 760, 740); c.fillStyle = '#ddd6c2'; c.fillRect(-380, -370, 760, 740);
  text(c, 'MYSTERY IN HOTEL ROOM', 0, -300, 54, 'Anton', '#1b1b1b'); c.fillStyle = '#1b1b1b'; c.fillRect(-340, -255, 680, 4);
  c.fillStyle = 'rgba(30,30,30,.35)'; const r = R(77); for (let y = -220; y < 340; y += 26){ if (y > -110 && y < 170) continue; c.fillRect(-340, y, 300 + r()*360, 10); }
  const a1 = ease((lt - (p.q1 ?? .3)*d)/.2), a2 = ease((lt - (p.q2 ?? .5)*d)/.2);
  c.fillStyle = 'rgba(255,240,140,.0)';
  if (a1){ c.save(); c.globalAlpha = a1; text(c, '“NOBODY.”', 0, -50, 84, 'Type', '#111'); c.restore(); }
  if (a2){ c.save(); c.globalAlpha = a2; text(c, '“I FELL AGAINST', 0, 50, 56, 'Type', '#111'); text(c, 'THE BATHTUB.”', 0, 120, 56, 'Type', '#111'); c.restore(); }
  c.restore();
  hoCommon(c, p, lt, d);
};
SC.horoses = (c, p, lt, d) => { // 13 roses + card
  bg(c, '#1b1416', '#070506');
  // casket edge (plain dark wood band) + floor
  c.fillStyle = '#2a1a10'; c.fillRect(60, 880, 960, 120); c.fillStyle = 'rgba(255,255,255,.05)'; c.fillRect(60, 880, 960, 10);
  // stems
  const n = 13, r = R(13);
  const heads = []; for (let i = 0; i < n; i++){ const ang = -1.0 + 2.0*i/(n - 1) + (r() - .5)*.12, len = 300 + r()*120; heads.push([540 + Math.sin(ang)*len*.8, 860 - Math.cos(ang)*len, ang]); }
  c.strokeStyle = '#1e4a22'; c.lineWidth = 7; for (const [x, y] of heads){ c.beginPath(); c.moveTo(540, 880); c.quadraticCurveTo((540 + x)/2, (880 + y)/2 + 30, x, y); c.stroke(); }
  c.fillStyle = '#2b2b2b'; c.beginPath(); c.moveTo(470, 880); c.lineTo(610, 880); c.lineTo(580, 760); c.lineTo(500, 760); c.fill(); // wrap
  const cnt = p.count ? Math.min(n, Math.floor(ease((lt - .1*d)/(.6*d))*n + .001)) : 0;
  heads.forEach(([x, y], i) => { c.save(); c.translate(x, y); c.fillStyle = '#7a0d16'; c.beginPath(); c.arc(0, 0, 34, 0, 7); c.fill(); c.fillStyle = '#a3121f'; c.beginPath(); c.arc(-6, -6, 22, 0, 7); c.fill(); c.strokeStyle = '#5a0710'; c.lineWidth = 4; c.beginPath(); c.arc(-2, -2, 12, 0, 5); c.stroke();
    if (i < cnt){ text(c, String(i + 1), 0, -58, 34, 'VT', '#ffd34a'); } c.restore(); });
  if (p.card){ const a = ease((lt - (p.cardAt ?? .2)*d)/.35); if (a > 0){ c.save(); c.globalAlpha = a; c.translate(540, 1010); c.rotate(-.05); c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(-250, -70, 510, 170); c.fillStyle = '#f1ecdc'; c.fillRect(-260, -80, 510, 170);
    text(c, 'Love forever —', -5, -20, 58, 'Hand', '#3a1a1a'); text(c, 'Louise', 40, 45, 64, 'Hand', '#8a1010'); c.restore(); } }
  hoCommon(c, p, lt, d);
};
SC.hofile = (c, p, lt, d) => { // case file card
  bg(c, '#2a2118', '#0d0a07');
  c.save(); c.translate(540, 720); c.rotate(-.02);
  c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(-390, -350, 800, 720); c.fillStyle = '#c8a86a'; c.fillRect(-400, -390, 280, 60); c.fillStyle = '#d9bf86'; c.fillRect(-400, -350, 800, 720);
  text(c, p.head || 'CASE FILE · ROOM 1046', 0, -280, 52, 'Type', '#3a2a14');
  c.fillStyle = 'rgba(60,40,20,.5)'; c.fillRect(-350, -240, 700, 4);
  (p.rows || []).forEach(([k, v], i) => { const a = ease((lt - (0.08 + i*.14)*d)/.25); if (a <= 0) return; c.save(); c.globalAlpha = a;
    text(c, k, -340, -170 + i*120, 40, 'Type', '#5a4426', 'left'); text(c, v, -340, -120 + i*120, i === (p.hot ?? -1) ? 54 : 50, 'Type', i === (p.hot ?? -1) ? '#8a1010' : '#1b1b1b', 'left'); c.restore(); });
  c.restore();
  hoCommon(c, p, lt, d);
};
