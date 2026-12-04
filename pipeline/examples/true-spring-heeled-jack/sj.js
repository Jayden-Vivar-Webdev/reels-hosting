// ===== Spring-heeled Jack, London 1838. True recorded attacks; drawn props only, no faces =====
function sjLbl(c, s, x, y, size, col, a){ if (a <= 0) return; c.save(); c.globalAlpha = Math.min(a, 1); c.font = `${size}px Anton`; const w = c.measureText(s).width + 50; c.fillStyle = 'rgba(0,0,0,.82)'; c.fillRect(x - w/2, y - size*.72, w, size*1.44); text(c, s, x, y + 2, size, 'Anton', col); c.restore(); }
function sjTag(c, p, lt, d){ if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9'); }
function sjLabel(c, p, lt, d){ if (p.label) sjLbl(c, p.label, 540, p.ly || 1170, p.ls || 60, p.labelCol || '#ffd34a', ease((lt - (p.labelAt ?? .3)*d)/.3)); if (p.follow) followBox(c, lt, d); }
function sjGlow(c, x, y, r, rgb, a){ if (a <= 0) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2*r, 2*r); }
// foggy Victorian street at night: brick terrace, gas lamp, cobbles
function sjStreet(c, lt, o={}){
  bg(c, '#1a2230', '#07090d');
  const hz = o.hz || 1000;
  // terrace houses
  const r = R(31);
  for (let i = 0; i < 6; i++){ const x = -40 + i*200, h = 420 + r()*120; c.fillStyle = i % 2 ? '#2a2422' : '#2f2826'; c.fillRect(x, hz - h, 200, h);
    c.fillStyle = '#1b1615'; c.fillRect(x, hz - h - 18, 200, 18);
    for (let k = 0; k < 2; k++){ const lit = r() < .35; c.fillStyle = lit ? 'rgba(255,190,110,.55)' : '#121418'; c.fillRect(x + 40 + k*80, hz - h + 70, 46, 80); c.fillRect(x + 40 + k*80, hz - h + 200, 46, 80); }
    c.fillStyle = '#16120f'; c.fillRect(x + 150, hz - 40, 14, 40); }
  // cobbles
  const g = c.createLinearGradient(0, hz, 0, 1300); g.addColorStop(0, '#26292c'); g.addColorStop(1, '#0b0c0e'); c.fillStyle = g; c.fillRect(0, hz, W, 400);
  c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; for (let k = 0; k < 10; k++){ const y = hz + 8 + k*k*3 + k*6; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  // gas lamp
  const lx = o.lampX ?? 830; c.fillStyle = '#0d0e10'; c.fillRect(lx - 8, hz - 470, 16, 470); c.fillRect(lx - 30, hz - 20, 60, 20);
  c.beginPath(); c.moveTo(lx - 34, hz - 520); c.lineTo(lx + 34, hz - 520); c.lineTo(lx + 22, hz - 470); c.lineTo(lx - 22, hz - 470); c.fill();
  const fl = 1 + .05*Math.sin(lt*9); sjGlow(c, lx, hz - 500, 300*fl, '255,200,120', .45); c.fillStyle = '#ffd890'; c.fillRect(lx - 18, hz - 512, 36, 36);
  // fog bands
  for (let k = 0; k < 4; k++){ const y = 620 + k*150, dx = ((lt*18 + k*190) % 1400) - 300; const f = c.createLinearGradient(0, y - 80, 0, y + 80); f.addColorStop(0, 'rgba(170,180,200,0)'); f.addColorStop(.5, 'rgba(170,180,200,.10)'); f.addColorStop(1, 'rgba(170,180,200,0)'); c.fillStyle = f; c.fillRect(dx - 600, y - 80, 1600, 160); }
}
// cloaked figure. y = top of head. o.reveal 0..1 drops the cloak to show white suit; o.helmet, o.eyes, o.claws
function sjFigure(c, x, y, s, o={}){
  c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha *= (o.a ?? 1);
  const rv = o.reveal || 0;
  // white tight suit body (under the cloak)
  if (rv > 0){
    c.fillStyle = '#d9dcd4'; c.beginPath(); c.moveTo(-70, 120); c.lineTo(70, 120); c.lineTo(62, 380); c.lineTo(-62, 380); c.closePath(); c.fill();
    c.fillRect(-58, 370, 44, 230); c.fillRect(14, 370, 44, 230);
    c.strokeStyle = 'rgba(90,100,95,.5)'; c.lineWidth = 3; for (let k = 0; k < 5; k++){ c.beginPath(); c.moveTo(-60, 160 + k*45); c.lineTo(60, 170 + k*45); c.stroke(); }
    // arms reaching, claws
    c.fillStyle = '#cfd2ca'; const ax = o.reach ? 90 : 40;
    c.save(); c.translate(-70, 140); c.rotate(o.reach ? -.9 : .15); c.fillRect(-18, 0, 36, 200); if (o.claws) sjClaw(c, 0, 200); c.restore();
    c.save(); c.translate(70, 140); c.rotate(o.reach ? .9 : -.15); c.fillRect(-18, 0, 36, 200); if (o.claws) sjClaw(c, 0, 200); c.restore();
  }
  // cloak (falls away with reveal)
  if (rv < 1){ c.save(); c.globalAlpha *= 1 - rv; c.translate(0, 260*rv); c.fillStyle = '#0b0b0e';
    c.beginPath(); c.moveTo(-60, 90); c.quadraticCurveTo(-210, 220, -230, 640); c.lineTo(230, 640); c.quadraticCurveTo(210, 220, 60, 90); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(150,160,180,.35)'; c.lineWidth = 4; c.stroke(); c.restore(); }
  // head: hood/hat (cloaked) or helmet
  if (o.helmet){ c.fillStyle = '#2b2e33'; c.beginPath(); c.ellipse(0, 40, 66, 76, 0, 0, 7); c.fill(); c.fillRect(-72, 70, 144, 26);
    c.fillStyle = '#3c4048'; c.beginPath(); c.ellipse(0, -10, 50, 26, 0, Math.PI, 0); c.fill(); c.fillRect(-6, -40, 12, 30);
    c.strokeStyle = 'rgba(200,210,220,.35)'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 40, 66, 76, 0, 0, 7); c.stroke(); }
  else { c.fillStyle = '#0b0b0e'; c.beginPath(); c.ellipse(0, 40, 58, 70, 0, 0, 7); c.fill(); c.strokeStyle = 'rgba(150,160,180,.35)'; c.lineWidth = 4; c.stroke(); c.fillRect(-90, -8, 180, 16); c.fillRect(-50, -90, 100, 90); }
  if (o.eyes){ const e = o.eyes; c.save(); c.shadowColor = '#ff2a10'; c.shadowBlur = 40; c.fillStyle = `rgba(255,60,30,${e})`;
    for (const dx of [-24, 24]){ c.beginPath(); c.arc(dx, 34, 13, 0, 7); c.fill(); } c.fillStyle = `rgba(255,220,180,${e})`; for (const dx of [-24, 24]){ c.beginPath(); c.arc(dx, 34, 5, 0, 7); c.fill(); } c.restore(); }
  c.restore();
}
function sjClaw(c, x, y){ c.fillStyle = '#9aa4ae'; c.strokeStyle = '#e6ecf0'; c.lineWidth = 2; for (let k = -2; k <= 2; k++){ c.beginPath(); c.moveTo(x + k*9 - 4, y); c.lineTo(x + k*14, y + 60 + 6*(2 - Math.abs(k))); c.lineTo(x + k*9 + 4, y); c.closePath(); c.fill(); c.stroke(); } }
// blue-white flame cone from (x,y) pointing dir (radians)
function sjFlame(c, x, y, len, dir, a, lt){
  if (a <= 0) return; c.save(); c.translate(x, y); c.rotate(dir); c.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 3; k++){ const L = len*(1 - k*.22)*(1 + .08*Math.sin(lt*30 + k)), wdt = (60 - k*16)*(1 + .1*Math.sin(lt*23 + k*2));
    const g = c.createLinearGradient(0, 0, L, 0); const col = k === 2 ? '240,250,255' : k === 1 ? '140,200,255' : '60,110,255';
    g.addColorStop(0, `rgba(${col},${.95*a})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g;
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L*.5, -wdt*1.2, L, -wdt*.3 + 10*Math.sin(lt*17)); c.quadraticCurveTo(L*.6, 0, L, wdt*.3); c.quadraticCurveTo(L*.5, wdt*1.2, 0, 0); c.fill(); }
  c.restore(); sjGlow(c, x + Math.cos(dir)*len*.4, y + Math.sin(dir)*len*.4, len*.8, '90,150,255', .35*a);
}
// cottage front door at night (Old Ford)
function sjHouse(c, lt, open){
  bg(c, '#151b26', '#06080b');
  c.fillStyle = '#2b2522'; c.fillRect(140, 380, 800, 780);
  c.fillStyle = '#1b1715'; c.beginPath(); c.moveTo(100, 400); c.lineTo(540, 240); c.lineTo(980, 400); c.closePath(); c.fill();
  // brick lines
  c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 2; for (let y = 420; y < 1160; y += 34){ c.beginPath(); c.moveTo(140, y); c.lineTo(940, y); c.stroke(); }
  // windows
  for (const wx of [230, 750]){ c.fillStyle = '#0e1013'; c.fillRect(wx, 520, 100, 150); c.strokeStyle = '#3a332e'; c.lineWidth = 8; c.strokeRect(wx, 520, 100, 150); }
  // door frame + door
  c.fillStyle = '#0a0806'; c.fillRect(420, 640, 240, 520);
  if (open > 0){ sjGlow(c, 540, 900, 380, '255,190,110', .45*open); c.fillStyle = `rgba(255,200,130,${.8*open})`; c.fillRect(430, 650, 220*open, 510); }
  c.fillStyle = '#3a2418'; c.fillRect(430 + 220*open, 650, 220*(1 - open) + 1, 510);
  c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 4; if (open < .5){ c.strokeRect(460, 690, 160, 180); c.strokeRect(460, 920, 160, 200); }
  c.fillStyle = '#b08a3a'; if (open < .3) { c.beginPath(); c.arc(610, 920, 9, 0, 7); c.fill(); }
  // steps + path
  c.fillStyle = '#3d3a36'; c.fillRect(390, 1160, 300, 30); c.fillRect(360, 1190, 360, 30);
  c.fillStyle = '#1c1d1f'; c.fillRect(0, 1220, W, 200);
}
SC.sjstreet = (c, p, lt, d) => {
  sjStreet(c, lt, p);
  if (p.fig){ const fa = ease((lt - (p.figAt || 0)*d)/.5); sjFigure(c, p.fx || 400, p.fy || 560, p.fs || .72, { a: fa, eyes: p.eyes ? fa : 0, helmet: p.helmet });
    if (p.flame) sjFlame(c, (p.fx || 400) + 40, (p.fy || 560) + 50*(p.fs || .72), 420, -.1, ease((lt - p.flame*d)/.15), lt); }
  sjTag(c, p, lt, d); sjLabel(c, p, lt, d);
};
SC.sjdoor = (c, p, lt, d) => {
  const op = p.open === 'anim' ? ease((lt - .3*d)/.4) : (p.open || 0);
  sjHouse(c, lt, op);
  if (p.knock){ const k = Math.floor(lt*3); if (lt < 1.6 && k % 2 === 0) { c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 5; for (let i = 0; i < 3; i++){ c.beginPath(); c.arc(540, 820, 60 + i*30, -.6, .6); c.stroke(); } } }
  if (p.fig) sjFigure(c, 760, 700, .78, { a: ease((lt - (p.figAt || 0)*d)/.4) });
  if (p.lantern){ const lx = 860, ly = 1000 + 8*Math.sin(lt*2); sjGlow(c, lx, ly, 180, '255,200,120', .5); c.fillStyle = '#ffd890'; c.fillRect(lx - 16, ly - 24, 32, 48); c.strokeStyle = '#111'; c.lineWidth = 4; c.strokeRect(lx - 16, ly - 24, 32, 48); }
  if (p.sister){ const a = ease((lt - .2*d)/.3); person(c, 540, 700, .8, { a, gown: true, coat: '#3a3036' }); }
  sjTag(c, p, lt, d); sjLabel(c, p, lt, d);
};
// close: candle held up, then cloak falls -> white suit, helmet, fire eyes, claws, flame
SC.sjreveal = (c, p, lt, d) => {
  bg(c, '#120f0e', '#040303');
  const rv = p.reveal === 'anim' ? ease((lt - .5*d)/.35) : (p.reveal || 0);
  const shake = p.shake ? 6*Math.sin(lt*47) : 0;
  c.save(); c.translate(shake, 0);
  sjGlow(c, 380, 1000, 520, '255,190,110', .35);
  sjFigure(c, 600, 420, 1.05, { reveal: rv, helmet: rv > .4, eyes: p.eyes ? ease((lt - (p.eyesAt ?? 0)*d)/.3) : 0, claws: p.claws, reach: p.reach });
  if (p.flame) sjFlame(c, 600, 470, 560, Math.PI*.95, ease((lt - p.flame*d)/.12), lt);
  c.restore();
  if (p.candle !== false) candle(c, 330, 1080, 1.1, true, lt);
  sjTag(c, p, lt, d); sjLabel(c, p, lt, d);
};
// Limehouse alley
SC.sjalley = (c, p, lt, d) => {
  bg(c, '#151a20', '#050607');
  c.fillStyle = '#231e1c'; c.beginPath(); c.moveTo(0, 300); c.lineTo(400, 520); c.lineTo(400, 1060); c.lineTo(0, 1300); c.fill();
  c.beginPath(); c.moveTo(W, 300); c.lineTo(680, 520); c.lineTo(680, 1060); c.lineTo(W, 1300); c.fill();
  c.fillStyle = '#0c0d10'; c.fillRect(400, 520, 280, 540);
  c.fillStyle = '#1e2023'; c.beginPath(); c.moveTo(0, 1300); c.lineTo(400, 1060); c.lineTo(680, 1060); c.lineTo(W, 1300); c.fill();
  c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 2; for (let y = 340; y < 1260; y += 40){ c.beginPath(); c.moveTo(0, y); c.lineTo(400, 520 + (y - 300)*.56); c.stroke(); c.beginPath(); c.moveTo(W, y); c.lineTo(680, 520 + (y - 300)*.56); c.stroke(); }
  sjGlow(c, 540, 650, 260, '255,200,120', .25);
  const fa = ease((lt - .15*d)/.4), fl = .4 + .6*ease((lt - .25*d)/.5);
  sjFigure(c, 540, 650, .62*fl + .1, { a: fa });
  if (p.flame) sjFlame(c, 540, 720, 520, Math.PI/2 + .25, ease((lt - p.flame*d)/.12), lt);
  sjTag(c, p, lt, d); sjLabel(c, p, lt, d);
};
// paper record card
SC.sjfile = (c, p, lt, d) => {
  desk(c);
  c.save(); c.translate(540, 760); c.rotate(.02); const k = .97 + .04*lt/d; c.scale(k, k);
  c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 30; c.fillStyle = '#c8a46a'; c.fillRect(-400, -330, 800, 660); c.shadowBlur = 0;
  c.fillStyle = '#efe9da'; c.fillRect(-360, -290, 720, 590);
  text(c, p.title || 'SPRING-HEELED JACK', 0, -230, 56, 'Anton', '#3a1a1a');
  (p.rows || []).forEach(([a, b], i) => { text(c, a + ':', -320, -140 + i*72, 36, 'Type', '#555', 'left'); text(c, b, -40, -140 + i*72, 36, 'Type', '#111', 'left'); });
  c.restore();
  if (p.stamp) stamp(c, p.stamp, 590, 1030, ease((lt - (p.stampAt ?? .45)*d)/.18), 70, -.1);
  sjTag(c, p, lt, d); sjLabel(c, p, lt, d);
};
// rooftops (Liverpool), distant figure on a roof
SC.sjroofs = (c, p, lt, d) => {
  bg(c, '#3a4a66', '#141a26');
  sjGlow(c, 800, 420, 160, '230,235,255', .35); c.fillStyle = '#e8ecf4'; c.beginPath(); c.arc(800, 420, 46, 0, 7); c.fill();
  const r = R(5); c.fillStyle = '#0a0b0e';
  for (let i = 0; i < 7; i++){ const x = i*170 - 40, h = 300 + r()*200; c.beginPath(); c.moveTo(x, 1250); c.lineTo(x, 1250 - h); c.lineTo(x + 85, 1250 - h - 70); c.lineTo(x + 170, 1250 - h); c.lineTo(x + 170, 1250); c.fill(); c.fillRect(x + 110, 1250 - h - 90, 22, 70); }
  // church spire
  c.beginPath(); c.moveTo(250, 1250); c.lineTo(250, 700); c.lineTo(300, 520); c.lineTo(350, 700); c.lineTo(350, 1250); c.fill();
  const fa = ease((lt - .3*d)/.4); sjFigure(c, 640, 690 + 6*Math.sin(lt*3), .22, { a: fa, eyes: fa });
  sjTag(c, p, lt, d); sjLabel(c, p, lt, d);
};
// arrest: handcuffs on a desk + charge sheet
SC.sjarrest = (c, p, lt, d) => {
  desk(c);
  paperCard(c, 540, 700, 700, 560, -.03);
  c.save(); c.translate(540, 700); c.rotate(-.03);
  text(c, 'POLICE · 1838', 0, -200, 48, 'Anton', '#3a1a1a');
  text(c, 'CLAIMED TO BE', 0, -60, 52, 'Type', '#222'); text(c, '“SPRING-HEELED JACK”', 0, 20, 56, 'Type', '#8a1010');
  c.restore();
  // handcuffs
  c.save(); c.translate(540, 1040); c.strokeStyle = '#a9b0b8'; c.lineWidth = 16; c.beginPath(); c.arc(-110, 0, 70, 0, 7); c.stroke(); c.beginPath(); c.arc(110, 0, 70, 0, 7); c.stroke();
  c.lineWidth = 8; for (let k = -2; k <= 2; k++){ c.beginPath(); c.ellipse(k*16, 0, 10, 6, 0, 0, 7); c.stroke(); } c.restore();
  if (p.stamp) stamp(c, p.stamp, 560, 760, ease((lt - (p.stampAt ?? .4)*d)/.18), 90, -.12);
  sjTag(c, p, lt, d); sjLabel(c, p, lt, d);
};
