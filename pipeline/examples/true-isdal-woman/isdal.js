// ===== The Isdal Woman (Isdalen / "Ice Valley", Bergen, Norway, Nov 1970). True unsolved case; drawn props + featureless back-view silhouette only =====
function iLbl(c, s, x, y, size, col, a){ if (a <= 0) return; c.save(); c.globalAlpha = Math.min(a, 1); c.font = `${size}px Anton`; const w = c.measureText(s).width + 50; c.fillStyle = 'rgba(0,0,0,.8)'; c.fillRect(x - w/2, y - size*.72, w, size*1.44); text(c, s, x, y + 2, size, 'Anton', col); c.restore(); }
function iCallout(c, s, x0, y0, x1, y1, a, align){ if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 5; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.fillStyle = '#ff3b30'; c.beginPath(); c.arc(x0, y0, 9, 0, 7); c.fill();
  c.font = '50px VT'; const w = c.measureText(s).width + 30; const bx = align === 'right' ? x1 - w : align === 'center' ? x1 - w/2 : x1; c.fillStyle = 'rgba(0,0,0,.8)'; c.fillRect(bx, y1 - 34, w, 66); text(c, s, bx + 15, y1, 50, 'VT', '#ff6a5a', 'left'); c.restore(); }
// --- valley ---
function iValley(c, night, lt){
  if (night){ bg(c, '#1c2a3c', '#070b12'); } else { bg(c, '#8a96a0', '#3a434a'); }
  // steep mountain walls either side (Ulriken)
  c.fillStyle = night ? '#121a24' : '#4c5862';
  c.beginPath(); c.moveTo(0, 300); c.lineTo(220, 380); c.lineTo(380, 560); c.lineTo(470, 780); c.lineTo(0, 900); c.fill();
  c.beginPath(); c.moveTo(W, 260); c.lineTo(860, 360); c.lineTo(700, 560); c.lineTo(610, 780); c.lineTo(W, 900); c.fill();
  // snow streaks on the far wall
  c.strokeStyle = night ? 'rgba(170,190,210,.25)' : 'rgba(235,240,245,.7)'; c.lineWidth = 6;
  const r0 = R(3); for (let i = 0; i < 16; i++){ const x = 880 + r0()*180, y = 300 + r0()*300; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 30 - r0()*40, y + 40 + r0()*60); c.stroke(); }
  for (let i = 0; i < 14; i++){ const x = 40 + r0()*200, y = 340 + r0()*300; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 30 + r0()*40, y + 40 + r0()*60); c.stroke(); }
  // valley floor + scree slope
  const g = c.createLinearGradient(0, 760, 0, 1400); g.addColorStop(0, night ? '#1b2430' : '#6b7178'); g.addColorStop(1, night ? '#0b1018' : '#2e3338'); c.fillStyle = g;
  c.beginPath(); c.moveTo(0, 860); c.quadraticCurveTo(540, 740, W, 860); c.lineTo(W, H); c.lineTo(0, H); c.fill();
  // boulders (scree)
  const r = R(21);
  for (let i = 0; i < 70; i++){ const x = r()*W, y = 840 + r()*560, s = 12 + r()*36*(0.5 + (y - 840)/560);
    c.fillStyle = night ? `rgba(${60 + r()*30},${70 + r()*30},${85 + r()*30},1)` : `rgb(${120 + r()*50},${124 + r()*50},${128 + r()*50})`;
    c.beginPath(); c.moveTo(x - s, y); c.lineTo(x - s*.6, y - s*.8); c.lineTo(x + s*.5, y - s*.9); c.lineTo(x + s, y - s*.1); c.closePath(); c.fill(); }
  // bare birch trunks
  c.strokeStyle = night ? 'rgba(150,160,170,.5)' : 'rgba(225,225,220,.85)'; c.lineWidth = 7;
  for (const [x, y, h] of [[130, 980, 260], [190, 1010, 220], [930, 960, 280], [980, 1000, 230]]){ c.beginPath(); c.moveTo(x, y); c.lineTo(x + 6, y - h); c.stroke(); }
  // drifting mist
  for (let i = 0; i < 4; i++){ const y = 620 + i*120, x = ((lt*18 + i*260) % 1500) - 300; const mg = c.createRadialGradient(x, y, 20, x, y, 420); mg.addColorStop(0, night ? 'rgba(150,170,190,.18)' : 'rgba(230,235,240,.35)'); mg.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = mg; c.fillRect(x - 420, y - 420, 840, 840); }
}
function hiker(c, x, y, s, a){ if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); c.fillStyle = '#0b0d10';
  c.beginPath(); c.arc(0, -150, 18, 0, 7); c.fill(); c.beginPath(); c.moveTo(-28, -128); c.lineTo(28, -128); c.lineTo(34, -40); c.lineTo(-34, -40); c.fill();
  c.fillRect(-36, -122, 22, 60); // backpack
  c.fillRect(-22, -40, 16, 40); c.fillRect(6, -40, 16, 40); c.restore(); }
function iWoman(c, x, y, s, a, lt){ // featureless back view: dark hair, long coat
  if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s); const sw = Math.sin(lt*1.1)*3;
  c.fillStyle = '#06070a';
  c.beginPath(); c.moveTo(-60, 70); c.quadraticCurveTo(0, 40, 60, 70); c.lineTo(88 + sw, 420); c.lineTo(-88 + sw, 420); c.closePath(); c.fill();
  c.fillRect(-34, 420, 24, 90); c.fillRect(10, 420, 24, 90);
  c.beginPath(); c.ellipse(0, 10, 44, 54, 0, 0, 7); c.fill();
  c.beginPath(); c.moveTo(-46, 10); c.quadraticCurveTo(-58, 90, -40, 120); c.lineTo(40, 120); c.quadraticCurveTo(58, 90, 46, 10); c.fill();
  c.restore(); }
function tape(c, y, a){ if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(0, y); c.rotate(-.05); c.fillStyle = '#e8c21a'; c.fillRect(-20, -26, W + 60, 52); c.fillStyle = '#111';
  for (let x = 0; x < W + 60; x += 360) text(c, 'POLITI · DO NOT CROSS', x + 170, 2, 34, 'Anton', '#111'); c.restore(); }
SC.ivalley = (c, p, lt, d) => {
  const night = !!p.night; iValley(c, night, lt);
  if (p.hikers){ const a = ease((lt - .1*d)/.3), dx = 40*lt/d; hiker(c, 470 + dx, 1000, .9, a); hiker(c, 540 + dx, 1012, .7, a); hiker(c, 600 + dx, 1018, .66, a); }
  if (p.scene){ // covered shape among the rocks, evidence markers, police tape
    const a = ease((lt - .15*d)/.3);
    c.save(); c.globalAlpha = a; const sg = c.createRadialGradient(540, 1060, 20, 540, 1060, 260); sg.addColorStop(0, 'rgba(10,8,6,.85)'); sg.addColorStop(1, 'rgba(10,8,6,0)'); c.fillStyle = sg; c.beginPath(); c.ellipse(540, 1060, 280, 110, 0, 0, 7); c.fill();
    c.fillStyle = '#d8d6cf'; c.beginPath(); c.moveTo(400, 1070); c.quadraticCurveTo(420, 1010, 520, 1015); c.quadraticCurveTo(640, 1000, 690, 1040); c.quadraticCurveTo(700, 1085, 640, 1095); c.lineTo(430, 1098); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 4; c.beginPath(); c.moveTo(450, 1060); c.quadraticCurveTo(540, 1040, 660, 1060); c.stroke(); c.restore();
    evMarker(c, 330, 1110, 1, ease((lt - .3*d)/.2)); evMarker(c, 760, 1120, 2, ease((lt - .45*d)/.2)); evMarker(c, 620, 1180, 3, ease((lt - .6*d)/.2));
    tape(c, 1250, ease((lt - .05*d)/.3));
    if (p.box){ const b = ease((lt - (p.boxAt || .55)*d)/.25); if (b > 0){ c.save(); c.strokeStyle = `rgba(255,59,48,${b*(.6 + .4*Math.sin(lt*7))})`; c.lineWidth = 7; c.strokeRect(360, 960, 360, 170); c.restore(); } }
  }
  if (p.woman){ const a = ease((lt - .05*d)/.5); iWoman(c, 540, 700 + 10*lt/d, 1.0, a, lt); }
  if (p.qs){ const a = ease((lt - .45*d)/.4); c.save(); c.globalAlpha = a; c.shadowColor = 'rgba(160,0,0,.9)'; c.shadowBlur = 30; text(c, '?', 300, 600, 150, 'Salt', '#e0261c'); text(c, '?', 790, 560, 120, 'Salt', '#e0261c'); c.restore(); }
  if (p.label) iLbl(c, p.label, 540, p.ly || 520, p.ls || 66, p.labelCol || '#ffd34a', ease((lt - (p.labelAt ?? .3)*d)/.3));
  if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
  if (p.follow) followBox(c, lt, d);
};
// --- clothes with the label cut out ---
SC.iclothes = (c, p, lt, d) => {
  desk(c);
  const k = .97 + .05*lt/d; c.save(); c.translate(540, 780); c.scale(k, k); c.rotate(-.03);
  // folded blouse / coat, collar at top
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40; c.fillStyle = '#5a4a3e';
  c.beginPath(); c.moveTo(-300, -260); c.lineTo(-90, -320); c.lineTo(90, -320); c.lineTo(300, -260); c.lineTo(330, 320); c.lineTo(-330, 320); c.closePath(); c.fill(); c.shadowBlur = 0;
  c.fillStyle = '#4a3c32'; c.beginPath(); c.moveTo(-90, -320); c.quadraticCurveTo(0, -200, 90, -320); c.lineTo(60, -330); c.quadraticCurveTo(0, -250, -60, -330); c.fill();
  // inner collar lining
  c.fillStyle = '#c9b89a'; c.beginPath(); c.moveTo(-75, -315); c.quadraticCurveTo(0, -215, 75, -315); c.quadraticCurveTo(0, -240, -75, -315); c.fill();
  // the cut-out hole where the label was + loose threads
  c.fillStyle = '#1a120c'; c.fillRect(-55, -255, 110, 54);
  c.strokeStyle = '#d8cbb0'; c.lineWidth = 3; const r = R(8); for (let i = 0; i < 9; i++){ const x = -55 + r()*110, y = r() < .5 ? -255 : -201; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 6, y + (y < -230 ? -14 : 14), x + 10*(r() - .5), y + (y < -230 ? -22 : 22)); c.stroke(); }
  // buttons + seams
  c.fillStyle = '#2a2018'; for (let i = 0; i < 4; i++){ c.beginPath(); c.arc(0, -120 + i*110, 14, 0, 7); c.fill(); }
  c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -200); c.lineTo(0, 320); c.stroke();
  c.restore();
  // scissors
  const sa = ease((lt - .15*d)/.3); if (sa > 0){ c.save(); c.globalAlpha = sa; c.translate(820, 560); c.rotate(-.6); c.fillStyle = '#b8bec4'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-14, -200); c.lineTo(8, -200); c.closePath(); c.fill(); c.beginPath(); c.moveTo(0, 0); c.lineTo(30, -195); c.lineTo(48, -190); c.closePath(); c.fill();
    c.strokeStyle = '#1b1b1b'; c.lineWidth = 14; c.beginPath(); c.ellipse(-26, 50, 26, 36, .2, 0, 7); c.stroke(); c.beginPath(); c.ellipse(34, 48, 26, 36, -.2, 0, 7); c.stroke(); c.restore(); }
  iCallout(c, 'LABEL: CUT OUT', 540, 540, 300, 420, ease((lt - .35*d)/.25), 'center');
  if (p.stampTxt) stamp(c, p.stampTxt, 540, 1150, ease((lt - (p.stampAt ?? .6)*d)/.18), 86, -.08);
  if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
};
// --- items found by the body ---
function iBottle(c, x, y, s, rot){ c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.fillStyle = 'rgba(60,90,70,.9)'; c.beginPath(); c.roundRect(-45, -150, 90, 260, 18); c.fill(); c.fillRect(-16, -210, 32, 70);
  c.fillStyle = '#cbbf9e'; c.fillRect(-45, -60, 90, 90); // label remains, scraped
  c.strokeStyle = 'rgba(60,40,20,.8)'; c.lineWidth = 3; const r = R(12); for (let i = 0; i < 26; i++){ const yy = -58 + r()*86; c.beginPath(); c.moveTo(-45, yy); c.lineTo(45, yy + (r() - .5)*12); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(-36, -140, 12, 240); c.restore(); }
function iEarring(c, x, y, s){ c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#d9b44a'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 16, 0, 7); c.stroke(); c.fillStyle = '#e8c860'; c.beginPath(); c.moveTo(0, 16); c.lineTo(-14, 52); c.lineTo(14, 52); c.closePath(); c.fill(); c.restore(); }
SC.ievid = (c, p, lt, d) => {
  bg(c, '#4c5258', '#24282c');
  const r = R(44); for (let i = 0; i < 90; i++){ const x = r()*W, y = 250 + r()*1150, s = 20 + r()*60; c.fillStyle = `rgb(${90 + r()*50},${94 + r()*50},${98 + r()*50})`; c.beginPath(); c.moveTo(x - s, y); c.lineTo(x - s*.5, y - s*.8); c.lineTo(x + s*.6, y - s*.7); c.lineTo(x + s, y + s*.2); c.lineTo(x, y + s*.5); c.closePath(); c.fill(); }
  const k = .98 + .04*lt/d; c.save(); c.translate(540, 780); c.scale(k, k); c.translate(-540, -780);
  wristwatch(c, 300, 620, 1.0, 0);
  iEarring(c, 720, 560, 1.4); iEarring(c, 800, 600, 1.4);
  iBottle(c, 420, 960, 1.15, -.25); iBottle(c, 700, 990, 1.0, .35);
  c.restore();
  evMarker(c, 300, 760, 1, ease((lt - .02*d)/.2)); evMarker(c, 760, 700, 2, ease((lt - .15*d)/.2)); evMarker(c, 560, 1180, 3, ease((lt - .3*d)/.2));
  iCallout(c, 'LABEL SCRAPED OFF', 420, 960, 330, 1160, ease((lt - .55*d)/.25), 'center');
  iCallout(c, 'SCRAPED OFF', 700, 990, 860, 820, ease((lt - .68*d)/.25), 'right');
  if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
};
// --- report with big number / rows ---
SC.ireport = (c, p, lt, d) => {
  desk(c);
  c.save(); c.translate(540, 770); c.rotate(-.02); const k = .96 + .05*lt/d; c.scale(k, k);
  paper(c, 0, 0, 800, 860, 0, '#ece6d6');
  text(c, p.head || 'AUTOPSY REPORT', 0, -350, 56, 'Type', '#111'); text(c, p.sub || 'ISDALEN · BERGEN · 1970', 0, -292, 32, 'Type', '#444');
  c.fillStyle = '#111'; c.fillRect(-340, -262, 680, 4);
  if (p.big){ const a = ease((lt - (p.bigAt ?? .25)*d)/.2); c.globalAlpha = a; text(c, p.bigHead || '', 0, -170, 44, 'Type', '#222'); text(c, p.big, 0, 20, 250, 'Anton', '#a01010'); text(c, p.bigSub || '', 0, 210, 46, 'Type', '#222'); c.globalAlpha = 1; }
  (p.rows || []).forEach(([a, b, at], i) => { const y = -150 + i*170, s = ease((lt - at*d)/.25);
    c.globalAlpha = s; if (b.length > 14){ text(c, a, -330, y - 24, 38, 'Type', '#222', 'left'); text(c, b, 330, y + 24, 50, 'Anton', '#a01010', 'right'); } else { text(c, a, -330, y, 40, 'Type', '#222', 'left'); text(c, b, 330, y, 52, 'Anton', '#a01010', 'right'); } c.globalAlpha = 1;
    c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(-330, y + 44, 660, 2); });
  c.restore();
  if (p.stampTxt) stamp(c, p.stampTxt, 540, 1120, ease((lt - (p.stampAt ?? .6)*d)/.18), 84, -.1);
  if (p.tag) tag(c, p.tag, 540, 300, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
};
// --- suitcases ---
function iCase(c, x, y, s, col){ c.save(); c.translate(x, y); c.scale(s, s); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 24; c.fillStyle = col; c.beginPath(); c.roundRect(-170, -120, 340, 240, 18); c.fill(); c.shadowBlur = 0;
  c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 6; c.beginPath(); c.moveTo(-170, -60); c.lineTo(170, -60); c.stroke();
  c.strokeStyle = '#2a1e14'; c.lineWidth = 14; c.beginPath(); c.moveTo(-50, -120); c.quadraticCurveTo(0, -175, 50, -120); c.stroke();
  c.fillStyle = '#c9a24a'; c.fillRect(-120, -72, 30, 22); c.fillRect(90, -72, 30, 22); c.restore(); }
SC.istation = (c, p, lt, d) => {
  bg(c, '#3a3630', '#121110');
  { const g = c.createRadialGradient(540, 700, 40, 540, 760, 700); g.addColorStop(0, 'rgba(255,230,180,.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  // sign
  c.fillStyle = '#1a3a6a'; c.fillRect(220, 380, 640, 110); text(c, 'GARDEROBE', 540, 420, 52, 'Anton', '#f2f2f2'); text(c, 'LEFT LUGGAGE', 540, 468, 32, 'VT', '#cfd8e8');
  // shelves
  for (const y of [820, 1140]){ c.fillStyle = '#5a4630'; c.fillRect(140, y, 800, 22); c.fillStyle = '#2a2018'; c.fillRect(140, y + 22, 800, 10); }
  c.fillStyle = '#4a3a28'; c.fillRect(140, 540, 20, 640); c.fillRect(920, 540, 20, 640);
  // other luggage (dim)
  c.globalAlpha = .55; iCase(c, 300, 1050, .6, '#3e3a36'); iCase(c, 790, 735, .55, '#3b3530'); c.globalAlpha = 1;
  const a = ease((lt - .1*d)/.3); c.save(); c.globalAlpha = a; iCase(c, 430, 720, .72, '#6b4a2e'); iCase(c, 650, 1040, .78, '#2e3a4a'); c.restore();
  const b = ease((lt - .5*d)/.25); if (b > 0){ c.save(); c.strokeStyle = `rgba(255,59,48,${b*(.6 + .4*Math.sin(lt*7))})`; c.lineWidth = 7; c.strokeRect(290, 600, 220, 210); c.strokeRect(500, 920, 300, 220); c.restore(); }
  if (p.label) iLbl(c, p.label, 540, 560, 60, '#ffd34a', ease((lt - .45*d)/.3));
  if (p.tag) tag(c, p.tag, 540, 300, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
};
function iWig(c, x, y, s){ c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#2a1a12'; c.beginPath(); c.ellipse(0, 0, 120, 90, 0, Math.PI, 0); c.fill(); c.beginPath(); c.moveTo(-120, 0); c.quadraticCurveTo(-140, 130, -90, 170); c.lineTo(90, 170); c.quadraticCurveTo(140, 130, 120, 0); c.fill();
  c.strokeStyle = 'rgba(90,60,40,.6)'; c.lineWidth = 3; for (let i = -100; i <= 100; i += 16){ c.beginPath(); c.moveTo(i*.6, -70); c.quadraticCurveTo(i, 40, i*1.05, 165); c.stroke(); } c.restore(); }
function iGlasses(c, x, y, s){ c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#151515'; c.lineWidth = 9; c.fillStyle = 'rgba(220,235,245,.18)';
  for (const dx of [-75, 75]){ c.beginPath(); c.roundRect(dx - 60, -40, 120, 80, 26); c.fill(); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; c.beginPath(); c.moveTo(dx - 35, -22); c.lineTo(dx - 10, -28); c.stroke(); c.strokeStyle = '#151515'; c.lineWidth = 9; }
  c.beginPath(); c.moveTo(-15, -10); c.quadraticCurveTo(0, -24, 15, -10); c.stroke(); c.restore(); }
SC.isuit = (c, p, lt, d) => {
  desk(c);
  c.save(); const k = .97 + .04*lt/d; c.translate(540, 790); c.scale(k, k);
  // open suitcase: lid (top) + base
  c.fillStyle = '#6b4a2e'; c.beginPath(); c.roundRect(-400, -470, 800, 420, 22); c.fill(); c.fillStyle = '#8a6a8a'; c.beginPath(); c.roundRect(-370, -440, 740, 360, 14); c.fill();
  c.fillStyle = '#6b4a2e'; c.beginPath(); c.roundRect(-400, -40, 800, 470, 22); c.fill(); c.fillStyle = '#7d5e7c'; c.beginPath(); c.roundRect(-370, -10, 740, 410, 14); c.fill();
  // folded clothes with a cut tag
  c.fillStyle = '#c8c2b4'; c.fillRect(-340, 160, 330, 200); c.fillStyle = '#3e4a5c'; c.fillRect(10, 200, 330, 170);
  c.fillStyle = '#1a120c'; c.fillRect(-210, 175, 70, 34); c.fillRect(140, 212, 70, 30);
  iWig(c, -170, -310, .95); iWig(c, 150, -310, .85);
  iGlasses(c, -150, 60, 1.05);
  c.restore();
  iCallout(c, 'WIGS', 400, 470, 220, 360, ease((lt - .02*d)/.2), 'center');
  iCallout(c, 'PLAIN GLASS', 390, 850, 640, 760, ease((lt - .25*d)/.2), 'left');
  iCallout(c, 'TAGS CUT OUT', 360, 1000, 600, 1150, ease((lt - .6*d)/.2), 'center');
  if (p.tag) tag(c, p.tag, 540, 300, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
};
// --- code notepad (illustrative characters, not the real note) ---
SC.icode = (c, p, lt, d) => {
  desk(c);
  c.save(); c.translate(540, 770); c.rotate(-.025); const k = .97 + .05*lt/d; c.scale(k, k);
  paper(c, 0, 0, 720, 900, 0, '#f1ecdc');
  c.strokeStyle = 'rgba(80,110,170,.35)'; c.lineWidth = 2; for (let y = -360; y < 420; y += 64){ c.beginPath(); c.moveTo(-340, y); c.lineTo(340, y); c.stroke(); }
  c.fillStyle = '#7a1010'; for (let i = 0; i < 7; i++){ c.beginPath(); c.arc(-320 + i*107, -430, 10, 0, 7); c.fill(); }
  const r = R(77), AL = 'ABCDEFGHIJKLMNOPRSTUVWXYZ0123456789';
  for (let row = 0; row < 10; row++){ const y = -330 + row*68, prog = clamp((lt - (.02 + row*.05)*d)/(d*.12), 0, 1); let s = '';
    for (let j = 0; j < 11; j++) s += (j === 1 || j === 5) ? ' ' : AL[Math.floor(r()*AL.length)];
    const n = Math.floor(prog*s.length);
    if (p.decoded && row < 8){ const a = ease((lt - (.1 + row*.06)*d)/.2); c.globalAlpha = 1 - a*.75; text(c, s, -300, y, 48, 'Hand', '#1d2440', 'left'); c.globalAlpha = a; text(c, row % 2 ? 'PLACE ▸ ????' : 'DATE ▸ ??.??', 330, y, 40, 'VT', '#b3140f', 'right'); c.globalAlpha = 1; }
    else if (n) text(c, s.slice(0, n), -300, y, 48, 'Hand', '#1d2440', 'left'); }
  text(c, '(illustration — not the real note)', 0, 400, 28, 'Type', 'rgba(60,60,60,.85)');
  c.restore();
  if (p.stampTxt) stamp(c, p.stampTxt, 540, 1130, ease((lt - (p.stampAt ?? .6)*d)/.18), 84, -.1);
  if (p.tag) tag(c, p.tag, 540, 300, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
};
// --- hotel register: seven false names (smudged, not readable) ---
SC.iregister = (c, p, lt, d) => {
  desk(c);
  c.save(); c.translate(540, 770); c.rotate(.02); const k = .97 + .04*lt/d; c.scale(k, k);
  paper(c, 0, 0, 820, 900, 0, '#ebe4d0');
  text(c, 'HOTEL · GUEST REGISTER', 0, -390, 44, 'Type', '#222'); c.fillStyle = '#222'; c.fillRect(-360, -350, 720, 3);
  text(c, 'NAME', -340, -315, 30, 'Type', '#444', 'left'); text(c, 'NATIONALITY', 340, -315, 30, 'Type', '#444', 'right');
  const r = R(5);
  for (let i = 0; i < 7; i++){ const y = -230 + i*95, a = ease((lt - i*.07*d)/.15); if (a <= 0) continue; c.globalAlpha = a;
    // scribbled handwriting (deliberately unreadable)
    c.strokeStyle = '#1d2440'; c.lineWidth = 4; c.beginPath(); let x = -330; c.moveTo(x, y); while (x < -330 + 300 + r()*80){ x += 10 + r()*12; c.lineTo(x, y + (r() - .5)*26); } c.stroke();
    c.beginPath(); x = 160; c.moveTo(x, y); while (x < 330){ x += 12 + r()*10; c.lineTo(x, y + (r() - .5)*22); } c.stroke();
    c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(-340, y + 40, 680, 2);
    const sa = ease((lt - (.55 + i*.035)*d)/.12); if (sa > 0){ c.strokeStyle = '#d0201a'; c.lineWidth = 7; c.beginPath(); c.moveTo(-345, y); c.lineTo(-345 + 700*sa, y - 6); c.stroke(); }
    c.globalAlpha = 1; }
  c.restore();
  iLbl(c, '7 NAMES', 540, 1190, 76, '#ffd34a', ease((lt - .3*d)/.25));
  if (p.stampTxt) stamp(c, p.stampTxt, 540, 760, ease((lt - (p.stampAt ?? .8)*d)/.18), 110, -.12);
  if (p.tag) tag(c, p.tag, 540, 300, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
};
// --- the grave: zinc coffin ---
SC.igrave = (c, p, lt, d) => {
  bg(c, '#1a2230', '#06080c');
  { const g = c.createRadialGradient(540, 820, 30, 540, 860, 640); g.addColorStop(0, 'rgba(190,200,220,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  // distant headstones + trees
  c.fillStyle = '#0d1118'; for (const [x, h] of [[150, 120], [300, 90], [800, 110], [940, 140]]){ c.beginPath(); c.roundRect(x - 40, 700 - h, 80, h + 20, [30, 30, 0, 0]); c.fill(); }
  c.fillStyle = '#0a0d12'; c.fillRect(0, 700, W, 30);
  // ground + open grave
  c.fillStyle = '#151a14'; c.fillRect(0, 720, W, 700);
  c.fillStyle = '#050605'; c.beginPath(); c.moveTo(250, 900); c.lineTo(830, 900); c.lineTo(880, 1180); c.lineTo(200, 1180); c.closePath(); c.fill();
  // zinc coffin (grey metal, rivets) lowered slowly
  const drop = 40*ease(lt/d); c.save(); c.translate(540, 980 + drop);
  const g = c.createLinearGradient(-300, -80, 300, 80); g.addColorStop(0, '#8d949a'); g.addColorStop(.5, '#c4cbd0'); g.addColorStop(1, '#6f767c'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-300, -60); c.lineTo(-200, -100); c.lineTo(260, -100); c.lineTo(310, -40); c.lineTo(310, 70); c.lineTo(-300, 70); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(40,45,50,.7)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-300, -10); c.lineTo(310, -10); c.stroke();
  c.fillStyle = '#5d6369'; for (let x = -270; x < 300; x += 50){ c.beginPath(); c.arc(x, -10, 6, 0, 7); c.fill(); }
  c.restore();
  // front lip of the grave
  c.fillStyle = '#1d2418'; c.fillRect(160, 1100, 760, 120);
  // unmarked: blank wooden marker
  c.fillStyle = '#3a2e22'; c.fillRect(526, 760, 28, 170); c.fillRect(470, 800, 140, 26);
  if (p.label) iLbl(c, p.label, 540, 560, 64, '#cfd8e0', ease((lt - (p.labelAt ?? .2)*d)/.3));
  if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
};
