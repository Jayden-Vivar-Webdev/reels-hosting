// ===== The Circleville Letters (Circleville, Ohio, 1970s-1990s). True unsolved case; drawn props + featureless silhouettes only =====
function cLbl(c, s, x, y, size, col, a){ if (a <= 0) return; c.save(); c.globalAlpha = Math.min(a, 1); c.font = `${size}px Anton`; const w = c.measureText(s).width + 50; c.fillStyle = 'rgba(0,0,0,.82)'; c.fillRect(x - w/2, y - size*.72, w, size*1.44); text(c, s, x, y + 2, size, 'Anton', col); c.restore(); }
function cTag(c, p, lt, d){ if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9'); }
function cLabels(c, p, lt, d){
  if (p.label) cLbl(c, p.label, p.lx || 540, p.ly || 1180, p.ls || 60, p.labelCol || '#ffd34a', ease((lt - (p.labelAt ?? .3)*d)/.3));
  if (p.label2) cLbl(c, p.label2, p.lx2 || 540, p.ly2 || 1080, p.ls || 60, p.labelCol2 || '#ffd34a', ease((lt - (p.label2At ?? .6)*d)/.3));
}
function envelope(c, x, y, s, rot, a=1, post=true){
  c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 18; c.fillStyle = '#e8dfc8'; c.fillRect(-150, -90, 300, 180); c.shadowBlur = 0;
  c.strokeStyle = 'rgba(90,70,40,.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-150, -90); c.lineTo(0, 10); c.lineTo(150, -90); c.stroke();
  c.fillStyle = '#7a2a22'; c.fillRect(95, -78, 42, 50);
  if (post){ c.strokeStyle = 'rgba(30,30,30,.7)'; c.lineWidth = 3; c.beginPath(); c.arc(70, -52, 30, 0, 7); c.stroke(); text(c, 'COLUMBUS', 70, -56, 13, 'Type', '#222'); text(c, 'OHIO', 70, -40, 13, 'Type', '#222'); }
  c.fillStyle = 'rgba(30,30,30,.75)'; c.fillRect(-90, 25, 150, 8); c.fillRect(-90, 45, 120, 8);
  c.restore();
}
function nightRoad(c, hor=820){
  bg(c, '#121a26', '#05070b');
  // moon glow
  { const g = c.createRadialGradient(820, 450, 10, 820, 450, 420); g.addColorStop(0, 'rgba(200,215,240,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  c.fillStyle = '#dfe6f2'; c.beginPath(); c.arc(820, 450, 34, 0, 7); c.fill();
  // fields + tree line
  const r = R(11); c.fillStyle = '#0a0f12'; for (let i = 0; i < 18; i++){ const x = r()*W, h = 60 + r()*110; c.beginPath(); c.ellipse(x, hor, 70 + r()*50, h, 0, Math.PI, 0); c.fill(); }
  const g = c.createLinearGradient(0, hor, 0, H); g.addColorStop(0, '#1b2420'); g.addColorStop(1, '#070a09'); c.fillStyle = g; c.fillRect(0, hor, W, H - hor);
  // road
  c.fillStyle = '#26282b'; c.beginPath(); c.moveTo(500, hor); c.lineTo(580, hor); c.lineTo(1080, 1400); c.lineTo(-100, 1400); c.fill();
  c.strokeStyle = '#c9a43a'; c.lineWidth = 6; c.setLineDash([40, 50]); c.beginPath(); c.moveTo(540, hor); c.lineTo(500, 1400); c.stroke(); c.setLineDash([]);
}
function mailbox(c, x, y, s, flag, open){
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#3a2b1e'; c.fillRect(-18, 0, 36, 420);                                   // post
  c.fillStyle = '#5c6670'; c.beginPath(); c.moveTo(-170, 0); c.lineTo(170, 0); c.lineTo(170, -110); c.arc(0, -110, 170, 0, Math.PI, true); c.closePath(); c.fill();   // body
  c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-150, -170, 300, 18);
  c.fillStyle = '#2b3138'; c.beginPath(); c.ellipse(-170, -95, 22, 95, 0, 0, 7); c.fill();          // front door edge
  if (open){ c.fillStyle = '#0a0c0e'; c.beginPath(); c.ellipse(-170, -95, 18, 88, 0, 0, 7); c.fill(); }
  c.fillStyle = '#c4261c'; c.save(); c.translate(160, -120); c.rotate(flag ? -Math.PI/2 : 0); c.fillRect(0, -10, 120, 20); c.fillRect(90, -40, 40, 50); c.restore();   // flag
  c.restore();
}
SC.cmail = (c, p, lt, d) => {
  nightRoad(c);
  if (p.dim){ c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, 0, W, H); }
  mailbox(c, 470, 900, 1.15, true, true);
  // letters spilling out / falling in
  const n = p.pile ? Math.min(p.pile, Math.floor(ease(lt/(d*.85))*p.pile) + 1) : (p.letters || 0);
  const r = R(7);
  for (let i = 0; i < n; i++){ const x = 300 + r()*480, y = 1120 + r()*170, rot = (r() - .5)*1.2; envelope(c, x, y, .62, rot, 1); }
  if (p.one){ const a = ease((lt - .15*d)/.3); envelope(c, 300 + 40*a, 795 - 20*a, .8, -.15, a); }
  if (p.qs){ const a = ease((lt - .3*d)/.4); c.save(); c.globalAlpha = a; c.shadowColor = 'rgba(160,0,0,.9)'; c.shadowBlur = 30; text(c, '?', 760, 640, 170, 'Salt', '#e0261c'); c.restore(); }
  cLabels(c, p, lt, d); cTag(c, p, lt, d);
  if (p.follow) followBox(c, lt, d);
};
SC.cletter = (c, p, lt, d) => {
  desk(c);
  envelope(c, 790, 1130, 1.0, .14, 1);
  c.save(); c.translate(470, 740); c.rotate(-.04); const k = .97 + .04*lt/d; c.scale(k, k);
  paper(c, 0, 0, 660, 820, 0, '#efe9d8');
  c.strokeStyle = 'rgba(80,110,170,.25)'; c.lineWidth = 2; for (let y = -330; y < 380; y += 54){ c.beginPath(); c.moveTo(-300, y); c.lineTo(300, y); c.stroke(); }
  const lines = p.lines || [];
  lines.forEach((l, i) => { const a = ease((lt - (p.at0 ?? .05)*d - i*(p.step ?? .12)*d)/.25); c.globalAlpha = a; text(c, l, -285, -300 + i*(p.lh || 108), p.fs || 66, 'Hand', l === p.hl ? '#a01010' : '#1b1b22', 'left'); c.globalAlpha = 1; });
  if (p.scrawl){ const rr = R(4); for (let i = 0; i < p.scrawl; i++){ const y = -300 + (lines.length + i)*(p.lh || 108); c.strokeStyle = 'rgba(25,25,35,.75)'; c.lineWidth = 5; c.beginPath(); c.moveTo(-285, y); for (let x = -285; x < 120 + rr()*160; x += 18) c.lineTo(x, y + Math.sin(x*.21 + i)*9); c.stroke(); } }
  c.restore();
  if (p.unsigned){ const a = ease((lt - (p.unsignedAt ?? .55)*d)/.2); if (a > 0) stamp(c, 'UNSIGNED', 560, 1060, a, 80, -.12); }
  cLabels(c, p, lt, d); cTag(c, p, lt, d);
};
SC.cphone = (c, p, lt, d) => {
  bg(c, '#1c1712', '#070605');
  // kitchen window with moonlight
  c.fillStyle = '#0d1420'; c.fillRect(640, 430, 300, 360); { const g = c.createLinearGradient(640, 430, 940, 790); g.addColorStop(0, 'rgba(170,190,230,.35)'); g.addColorStop(1, 'rgba(40,50,70,.2)'); c.fillStyle = g; c.fillRect(640, 430, 300, 360); }
  c.strokeStyle = '#2c2218'; c.lineWidth = 14; c.strokeRect(640, 430, 300, 360); c.beginPath(); c.moveTo(790, 430); c.lineTo(790, 790); c.moveTo(640, 610); c.lineTo(940, 610); c.stroke();
  // counter
  c.fillStyle = '#2a2018'; c.fillRect(0, 1020, W, 300); c.fillStyle = '#3b2e22'; c.fillRect(0, 1000, W, 30);
  // wall phone (rotary), shaking when ringing
  const ring = p.ring && (lt % 1.2) < .7; const sx = ring ? Math.sin(lt*70)*5 : 0;
  c.save(); c.translate(330 + sx, 640);
  c.fillStyle = '#e4dccb'; c.beginPath(); c.roundRect(-120, -170, 240, 340, 26); c.fill();
  c.fillStyle = '#cfc6b3'; c.beginPath(); c.arc(0, 40, 82, 0, 7); c.fill();
  c.fillStyle = '#efe8d8'; for (let i = 0; i < 10; i++){ const a = -2.4 + i*.5; c.beginPath(); c.arc(Math.cos(a)*56, 40 + Math.sin(a)*56, 13, 0, 7); c.fill(); }
  c.fillStyle = '#a99f8c'; c.beginPath(); c.arc(0, 40, 22, 0, 7); c.fill();
  if (!p.off){ c.fillStyle = '#e4dccb'; c.beginPath(); c.roundRect(-150, -230, 300, 70, 35); c.fill(); c.fillRect(-150, -230, 60, 120); c.fillRect(90, -230, 60, 120); }
  c.restore();
  // coiled cord
  c.strokeStyle = '#d8cfbd'; c.lineWidth = 6; c.beginPath(); for (let i = 0; i <= 40; i++){ const y = 810 + i*6, x = 330 + Math.sin(i*1.4)*16 + (p.off ? i*6 : 0); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  if (ring){ c.strokeStyle = 'rgba(255,220,120,.7)'; c.lineWidth = 6; for (const r0 of [190, 240]){ c.beginPath(); c.arc(330, 560, r0, -.9, -.3); c.stroke(); c.beginPath(); c.arc(330, 560, r0, Math.PI + .3, Math.PI + .9); c.stroke(); } }
  // gun-rack hint: dark silhouette of a revolver on the counter appears late
  if (p.gun){ const a = ease((lt - (p.gunAt ?? .55)*d)/.25); if (a > 0){ c.save(); c.globalAlpha = a; c.translate(700, 960); c.shadowColor = 'rgba(255,240,200,.8)'; c.shadowBlur = 18; c.fillStyle = '#4a4e55';
    c.beginPath(); c.roundRect(-170, -26, 200, 24, 5); c.fill(); c.fillRect(-170, -34, 14, 10); c.beginPath(); c.roundRect(10, -44, 90, 56, 12); c.fill(); c.beginPath(); c.moveTo(95, -44); c.lineTo(125, -66); c.lineTo(132, -56); c.lineTo(110, -30); c.fill(); c.beginPath(); c.moveTo(70, 8); c.lineTo(110, 100); c.lineTo(165, 92); c.lineTo(120, -10); c.fill(); c.strokeStyle = '#4a4e55'; c.lineWidth = 7; c.beginPath(); c.arc(55, 18, 22, 0, Math.PI); c.stroke(); c.restore();
    c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 6; c.beginPath(); c.ellipse(690, 975, 180, 90, 0, 0, 7); c.stroke(); c.restore(); } }
  cLabels(c, p, lt, d); cTag(c, p, lt, d);
};
SC.ctruck = (c, p, lt, d) => {
  nightRoad(c, 760);
  // big tree right of the road
  c.fillStyle = '#120f0c'; c.fillRect(700, 560, 70, 560);
  c.fillStyle = '#0b0f0c'; for (const [x, y, r] of [[735, 470, 220], [610, 560, 150], [870, 560, 160], [735, 360, 150]]){ c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  // pickup crumpled against the tree (side view, nose into trunk)
  c.save(); c.translate(470, 1000); c.rotate(-.06);
  c.fillStyle = '#5a2a20'; c.beginPath(); c.moveTo(-330, 0); c.lineTo(-330, -110); c.lineTo(-40, -110); c.lineTo(-10, -190); c.lineTo(150, -190); c.lineTo(205, -110); c.lineTo(250, -90); c.lineTo(230, 0); c.closePath(); c.fill();
  c.fillStyle = '#2a3a48'; c.beginPath(); c.moveTo(0, -175); c.lineTo(140, -175); c.lineTo(185, -115); c.lineTo(0, -115); c.fill();
  c.strokeStyle = '#1a0c08'; c.lineWidth = 6; c.beginPath(); c.moveTo(205, -110); c.lineTo(225, -60); c.lineTo(205, -30); c.lineTo(235, 0); c.stroke();    // crumple
  c.fillStyle = '#0a0a0a'; for (const dx of [-230, 130]){ c.beginPath(); c.arc(dx, 0, 52, 0, 7); c.fill(); c.fillStyle = '#333'; c.beginPath(); c.arc(dx, 0, 20, 0, 7); c.fill(); c.fillStyle = '#0a0a0a'; }
  c.restore();
  // headlight beam into the trunk + steam
  { const g = c.createRadialGradient(720, 930, 5, 720, 930, 230); g.addColorStop(0, 'rgba(255,240,200,.75)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(480, 700, 500, 460); }
  c.save(); c.globalAlpha = .4; c.strokeStyle = '#cfd6dc'; c.lineWidth = 10; c.lineCap = 'round';
  for (let k = 0; k < 3; k++){ c.beginPath(); for (let i = 0; i < 22; i++){ const yy = 900 - i*12 - ((lt*50 + k*30) % 40), xx = 650 + k*30 + Math.sin(i*.4 + lt*2 + k)*16; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); } c.restore();
  if (p.police){ const on = Math.sin(lt*12) > 0; const g = c.createRadialGradient(150, 1100, 10, 150, 1100, 600); g.addColorStop(0, on ? 'rgba(255,40,30,.35)' : 'rgba(50,90,255,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 500, W, 900); }
  cLabels(c, p, lt, d); cTag(c, p, lt, d);
};
function busSide(c, x, y, s){
  c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = '#e0a21a'; c.beginPath(); c.roundRect(-300, -170, 560, 170, 18); c.fill(); c.beginPath(); c.roundRect(240, -110, 110, 110, 14); c.fill();
  c.fillStyle = '#1b2430'; for (let i = 0; i < 5; i++) c.fillRect(-270 + i*100, -150, 76, 62);
  c.fillStyle = '#121212'; c.fillRect(-300, -60, 650, 12); text(c, 'SCHOOL BUS', -20, -25, 34, 'Anton', '#151515');
  c.fillStyle = '#0a0a0a'; for (const dx of [-190, 200]){ c.beginPath(); c.arc(dx, 0, 46, 0, 7); c.fill(); }
  c.fillStyle = '#fff3c0'; c.beginPath(); c.arc(345, -40, 12, 0, 7); c.fill();
  c.restore();
}
SC.csign = (c, p, lt, d) => {
  bg(c, '#7d8a96', '#3a4148');   // grey winter morning
  c.fillStyle = '#5d6a60'; c.fillRect(0, 780, W, 600); c.fillStyle = '#2f3437'; c.fillRect(0, 1090, W, 140);
  c.strokeStyle = '#d8d8d0'; c.lineWidth = 5; c.setLineDash([40, 40]); c.beginPath(); c.moveTo(0, 1160); c.lineTo(W, 1160); c.stroke(); c.setLineDash([]);
  // wire fence
  c.fillStyle = '#4a3a2a'; for (let x = 80; x < W; x += 210) c.fillRect(x, 760, 22, 260);
  c.strokeStyle = '#2b2b2b'; c.lineWidth = 3; for (const y of [800, 860, 920, 980]){ c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  // handmade sign on the fence (scrawl only, unreadable)
  const pull = p.pull ? ease((lt - (p.pullAt ?? .6)*d)/.3) : 0;
  c.save(); c.translate(560 - 40*pull, 840 + 60*pull); c.rotate(-.05 - .4*pull);
  c.fillStyle = '#e9e2cf'; c.fillRect(-150, -90, 300, 180); c.strokeStyle = '#1a1a1a'; c.lineWidth = 7; const rr = R(9);
  for (let i = 0; i < 3; i++){ c.beginPath(); c.moveTo(-120, -45 + i*45); for (let x = -120; x < 120; x += 16) c.lineTo(x, -45 + i*45 + (rr() - .5)*18); c.stroke(); }
  c.restore();
  if (p.bus) busSide(c, 260 - 60*ease(lt/(d*.5)), 1120, .82);
  cLabels(c, p, lt, d); cTag(c, p, lt, d);
};
SC.cbox = (c, p, lt, d) => {
  bg(c, '#4a5058', '#16191c');
  { const g = c.createRadialGradient(540, 760, 30, 540, 760, 600); g.addColorStop(0, 'rgba(255,250,235,.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  // wooden fence post, close
  c.fillStyle = '#4a3a2a'; c.fillRect(470, 380, 140, 950); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 3; for (let y = 420; y < 1300; y += 70){ c.beginPath(); c.moveTo(480, y); c.lineTo(600, y + 20); c.stroke(); }
  // open box strapped to the post
  const k = .95 + .06*ease(lt/d);
  c.save(); c.translate(540, 800); c.scale(k, k);
  c.fillStyle = '#8a6a44'; c.fillRect(-260, -150, 520, 300);
  c.fillStyle = '#2a1f15'; c.fillRect(-230, -120, 460, 240);
  // pistol silhouette inside, pointing out toward the viewer's right
  c.fillStyle = '#0d0d0e'; c.beginPath(); c.roundRect(-150, -40, 260, 52, 8); c.fill(); c.beginPath(); c.moveTo(-150, 0); c.lineTo(-200, 100); c.lineTo(-140, 112); c.lineTo(-100, 12); c.fill();
  c.strokeStyle = '#0d0d0e'; c.lineWidth = 8; c.beginPath(); c.arc(-90, 25, 22, 0, Math.PI); c.stroke();
  // twine from the trigger to the edge (and off to where the sign was)
  c.strokeStyle = '#d9c38a'; c.lineWidth = 5; c.beginPath(); c.moveTo(-95, 30); c.quadraticCurveTo(80, 120, 300, 60); c.lineTo(520, -60); c.stroke();
  c.restore();
  if (p.circle){ const a = ease((lt - (p.circleAt ?? .45)*d)/.25); if (a > 0){ c.save(); c.strokeStyle = `rgba(255,59,48,${a*(.6 + .4*Math.sin(lt*7))})`; c.lineWidth = 8; c.beginPath(); c.ellipse(500, 820, 230, 120, 0, 0, 7); c.stroke(); c.restore(); } }
  cLabels(c, p, lt, d); cTag(c, p, lt, d);
};
SC.ccell = (c, p, lt, d) => {
  bg(c, '#2a2e33', '#0b0c0e');
  { const g = c.createRadialGradient(540, 420, 20, 540, 700, 760); g.addColorStop(0, 'rgba(230,230,210,.30)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  // solid steel door with a slot
  c.fillStyle = '#3d444b'; c.fillRect(330, 420, 420, 760); c.strokeStyle = '#1e2226'; c.lineWidth = 10; c.strokeRect(330, 420, 420, 760);
  c.fillStyle = '#121416'; c.fillRect(470, 520, 140, 70); c.fillRect(450, 860, 180, 26);
  c.fillStyle = '#5a636c'; for (const y of [460, 1140]) for (let x = 360; x < 740; x += 60){ c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill(); }
  // bunk + empty table
  c.fillStyle = '#30363c'; c.fillRect(40, 1040, 250, 60); c.fillRect(800, 1000, 230, 22); c.fillRect(820, 1022, 16, 160); c.fillRect(995, 1022, 16, 160);
  // envelopes sliding in through the door slot
  const n = p.env || 0; for (let i = 0; i < n; i++){ const a = ease((lt - (.2 + i*.18)*d)/.25); if (a <= 0) continue; envelope(c, 540 + (i - 1)*120*a, 873 + 260*a, .6, (i - 1)*.3*a, a); }
  if (p.nopen){ const a = ease((lt - (p.nopenAt ?? .55)*d)/.25); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 9;
    c.beginPath(); c.arc(915, 940, 60, 0, 7); c.moveTo(873, 898); c.lineTo(957, 982); c.stroke(); c.restore(); } }
  cLabels(c, p, lt, d); cTag(c, p, lt, d);
};
