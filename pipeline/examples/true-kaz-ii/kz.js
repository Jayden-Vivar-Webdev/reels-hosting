// ===== Kaz II, the "ghost yacht" (Queensland, April 2007). True case; no people's faces, silhouettes only =====
function kzLbl(c, s, x, y, size, col, a = 1){ if (a <= 0) return; c.save(); c.globalAlpha = Math.min(a, 1); c.font = `${size}px Anton`; const w = c.measureText(s).width + 44; c.fillStyle = 'rgba(0,0,0,.8)'; c.fillRect(x - w/2, y - size*.7, w, size*1.4); text(c, s, x, y + 2, size, 'Anton', col); c.restore(); }
function kzCommon(c, p, lt, d){
  if (p.label) kzLbl(c, p.label, 540, p.labelY || 1170, p.labelSize || 62, p.labelCol || '#ffd34a', ease((lt - (p.labelAt ?? .4)*d)/.25));
  if (p.label2) kzLbl(c, p.label2, 540, p.label2Y || 1060, p.label2Size || 56, p.label2Col || '#f1efe8', ease((lt - (p.label2At ?? .15)*d)/.25));
  if (p.stampTxt) stamp(c, p.stampTxt, 540, p.stampY || 1130, ease((lt - (p.stampAt ?? .5)*d)/.18), p.stampSize || 86, -.07);
  if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9');
  if (p.follow) followBox(c, lt, d);
}
function kzGlow(c, x, y, r, rgb, a){ if (a <= 0) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2*r, 2*r); }
function kzSky(c, night){
  if (night){ bg(c, '#1a2740', '#060a12'); const r = R(9); c.fillStyle = 'rgba(220,230,255,.55)'; for (let i = 0; i < 60; i++){ c.beginPath(); c.arc(r()*W, 230 + r()*560, .8 + r()*1.6, 0, 7); c.fill(); } }
  else { bg(c, '#8aa0ad', '#4c5f6a'); c.fillStyle = 'rgba(60,72,80,.3)'; for (let i = 0; i < 6; i++){ c.beginPath(); c.ellipse(80 + i*200, 400 + (i%2)*90, 210, 44, 0, 0, 7); c.fill(); } }
}
function kzSea(c, lt, night, y0 = 1000){
  const g = c.createLinearGradient(0, y0, 0, 1420); g.addColorStop(0, night ? '#13223c' : '#2f5563'); g.addColorStop(1, night ? '#03060c' : '#0f2129');
  c.fillStyle = g; c.fillRect(0, y0, W, H - y0);
  c.strokeStyle = night ? 'rgba(150,180,220,.25)' : 'rgba(210,235,240,.35)'; c.lineWidth = 3;
  for (let k = 0; k < 10; k++){ const y = y0 + 16 + k*34; c.beginPath(); for (let x = 0; x <= W; x += 20) c.lineTo(x, y + 6*Math.sin(x*.02 + lt*1.4 + k*1.9)); c.stroke(); }
}
// side view of a small cruising catamaran: low hull, cabin with windows, one mast, mainsail + torn headsail
function kzCat(c, x, y, s, rock, o = {}){
  const night = o.night;
  c.save(); c.translate(x, y); c.rotate(rock); c.scale(s, s);
  const hull = night ? '#c9cfd6' : '#f2f2ee', dark = night ? '#141820' : '#1d2730', sail = night ? 'rgba(200,208,220,.6)' : 'rgba(250,248,240,.95)';
  // mast + boom
  c.fillStyle = '#9aa3ab'; c.fillRect(-14, -640, 14, 560);
  c.save(); c.translate(-7, -110); c.rotate(o.boomRot || 0); c.fillStyle = '#7d868e'; c.fillRect(0, -7, 300, 14); c.restore();
  // mainsail
  c.fillStyle = sail; c.beginPath(); c.moveTo(0, -630); c.lineTo(290, -118); c.lineTo(0, -118); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 3; for (let k = 1; k < 4; k++){ c.beginPath(); c.moveTo(0, -118 - k*120); c.lineTo(290 - k*58, -118 - k*120 + 10); c.stroke(); }
  // headsail: shredded strips flapping
  if (o.torn !== false){
    for (let k = 0; k < 6; k++){ const u = k/6, sw = 18*Math.sin((o.lt || 0)*7 + k*1.3);
      c.fillStyle = sail; c.beginPath(); c.moveTo(-20 - u*300, -600 + u*480); c.lineTo(-20 - (u + .14)*300, -600 + (u + .14)*480);
      c.lineTo(-90 - (u + .1)*250 + sw, -330 + (u + .1)*200 + sw*.5); c.lineTo(-80 - u*250 + sw, -340 + u*200); c.closePath(); c.fill(); }
  }
  c.strokeStyle = dark; c.lineWidth = 3; c.beginPath(); c.moveTo(-7, -640); c.lineTo(-380, -30); c.moveTo(-7, -640); c.lineTo(330, -30); c.stroke();
  // cabin
  c.fillStyle = hull; c.beginPath(); c.moveTo(-230, -40); c.lineTo(-170, -120); c.lineTo(200, -120); c.lineTo(250, -40); c.closePath(); c.fill();
  c.fillStyle = dark; for (let k = 0; k < 4; k++) c.fillRect(-150 + k*85, -100, 60, 34);
  if (o.cabinLight){ c.fillStyle = 'rgba(255,215,140,.85)'; for (let k = 0; k < 4; k++) c.fillRect(-146 + k*85, -96, 52, 26); }
  // hull (the near hull of the catamaran) + far hull peeking
  c.fillStyle = night ? '#7d8590' : '#b9bdbf'; c.beginPath(); c.moveTo(-370, -40); c.lineTo(360, -40); c.lineTo(330, 10); c.lineTo(-340, 10); c.closePath(); c.fill();
  c.fillStyle = hull; c.beginPath(); c.moveTo(-400, -40); c.lineTo(390, -40); c.lineTo(350, 40); c.lineTo(-360, 40); c.closePath(); c.fill();
  c.fillStyle = '#2f6f8f'; c.fillRect(-380, 14, 750, 8);
  // fenders hanging
  c.fillStyle = '#e8e8e8'; for (const fx of [-250, -50, 150]){ c.fillRect(fx, -36, 22, 56); }
  if (o.name){ text(c, 'KAZ II', 60, -2, 40, 'Anton', '#1d2730'); }
  // exhaust puffs at the stern (engine running)
  if (o.exhaust){ for (let k = 0; k < 5; k++){ const ph = ((o.lt || 0)*.8 + k/5) % 1; c.fillStyle = `rgba(200,205,210,${.35*(1 - ph)})`; c.beginPath(); c.arc(400 + ph*120, 0 - ph*70, 10 + ph*26, 0, 7); c.fill(); } }
  c.restore();
}
SC.kzsea = (c, p, lt, d) => {
  kzSky(c, p.night);
  const rock = .025*Math.sin(lt*.9), bob = 7*Math.sin(lt*1.1);
  const x = (p.x || 540) - (p.drift ? 40*lt/d : 0);
  kzCat(c, x, (p.y || 1000) + bob, p.s || .9, rock, { night: p.night, torn: true, lt, exhaust: p.exhaust, cabinLight: p.cabinLight, name: p.name });
  kzSea(c, lt, p.night);
  if (p.ring){ const a = ease((lt - (p.ringAt ?? .3)*d)/.25); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 8; c.beginPath(); c.ellipse(p.ringX || 330, p.ringY || 620, p.ringW || 220, p.ringH || 260, -.2, 0, 7); c.stroke(); c.restore(); } }
  if (p.qs){ const a = ease((lt - (p.qsAt ?? .4)*d)/.4); c.save(); c.globalAlpha = a; text(c, '?', 230, 560, 140, 'Anton', '#ff3b30'); text(c, '?', 860, 500, 110, 'Anton', '#ff3b30'); c.restore(); }
  kzCommon(c, p, lt, d);
};
SC.kzmap = (c, p, lt, d) => { // nautical chart: Queensland coast, Whitsundays -> drift point near the reef
  desk(c);
  c.save(); c.translate(540, 760); c.rotate(-.02); const z = .96 + .05*lt/d; c.scale(z, z);
  paper(c, 0, 0, 880, 860, 0, '#dfe7e4');
  c.fillStyle = 'rgba(90,150,180,.28)'; c.fillRect(-440, -430, 880, 860);
  c.strokeStyle = 'rgba(40,70,90,.22)'; c.lineWidth = 2; for (let i = -400; i <= 400; i += 100){ c.beginPath(); c.moveTo(i, -430); c.lineTo(i, 430); c.stroke(); c.beginPath(); c.moveTo(-440, i); c.lineTo(440, i); c.stroke(); }
  // coastline (land bottom-left)
  c.fillStyle = '#c9b98d'; c.beginPath(); c.moveTo(-440, -430); c.lineTo(-330, -430); c.lineTo(-300, -300); c.lineTo(-230, -180); c.lineTo(-170, -40); c.lineTo(-90, 60); c.lineTo(-20, 180); c.lineTo(60, 300); c.lineTo(120, 430); c.lineTo(-440, 430); c.closePath(); c.fill();
  text(c, 'QUEENSLAND', -260, 260, 44, 'Type', 'rgba(70,55,30,.7)');
  // reef patches (top-right)
  c.fillStyle = 'rgba(70,170,160,.55)'; const r = R(5); for (let i = 0; i < 26; i++){ const u = r(); c.beginPath(); c.ellipse(60 + u*330 - 120*(1-u), -380 + u*560 + r()*60, 22 + r()*26, 9 + r()*8, -.9, 0, 7); c.fill(); }
  text(c, 'GREAT BARRIER REEF', 270, 395, 34, 'Type', 'rgba(20,80,80,.8)');
  text(c, 'TOWNSVILLE', -250, -230, 32, 'Type', '#3a2a14', 'left');
  const WS = [-20, 150], FD = [240, -250];
  c.fillStyle = '#5a3c1c'; for (const [x, y] of [[-40, 140], [-10, 128], [10, 160]]){ c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); }
  text(c, 'WHITSUNDAYS', 10, 210, 34, 'Type', '#3a2a14');
  const k = ease((lt - (p.routeAt ?? .1)*d)/(d*.55)) * (p.routeTo ?? 1);
  if (k > 0){ c.setLineDash([18, 12]); c.strokeStyle = '#c01810'; c.lineWidth = 8; c.beginPath(); const N = 40; for (let i = 0; i <= N*k; i++){ const u = i/N; const x = (1-u)*(1-u)*WS[0] + 2*(1-u)*u*160 + u*u*FD[0], y = (1-u)*(1-u)*WS[1] + 2*(1-u)*u*40 + u*u*FD[1]; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.setLineDash([]); }
  c.fillStyle = '#111'; c.beginPath(); c.arc(...WS, 12, 0, 7); c.fill();
  if (p.found){ const a = ease((lt - p.found*d)/.2); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#c01810'; c.lineWidth = 11; c.beginPath(); c.moveTo(FD[0] - 34, FD[1] - 34); c.lineTo(FD[0] + 34, FD[1] + 34); c.moveTo(FD[0] + 34, FD[1] - 34); c.lineTo(FD[0] - 34, FD[1] + 34); c.stroke(); c.restore(); text(c, 'FOUND ADRIFT', FD[0], FD[1] + 80, 42, 'Anton', '#a01010'); } }
  c.restore();
  kzCommon(c, p, lt, d);
};
// saloon interior: table with plates + cutlery, open laptop, VHF radio, life jackets on hooks
SC.kzcabin = (c, p, lt, d) => {
  bg(c, '#4a4640', '#1a1815');
  // windows with grey sea outside, horizon tilting
  const tilt = .03*Math.sin(lt*.9);
  for (const wx of [150, 470, 790]){ c.save(); c.beginPath(); c.rect(wx - 110, 340, 220, 150); c.clip(); c.fillStyle = '#8aa0ad'; c.fillRect(wx - 110, 340, 220, 150); c.translate(wx, 430); c.rotate(tilt); c.fillStyle = '#2f5563'; c.fillRect(-200, 0, 400, 120); c.restore(); c.strokeStyle = '#2a2622'; c.lineWidth = 10; c.strokeRect(wx - 110, 340, 220, 150); }
  // panelling
  c.fillStyle = '#6b5a44'; c.fillRect(0, 520, W, 300); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 3; for (let x = 0; x < W; x += 120){ c.beginPath(); c.moveTo(x, 520); c.lineTo(x, 820); c.stroke(); }
  // life jackets on hooks (left)
  const jk = p.jackets ? 1 : .85;
  for (let k = 0; k < 3; k++){ const x = 100 + k*120, y = 560; c.save(); c.globalAlpha = jk; c.fillStyle = '#ff7a1a'; c.beginPath(); c.moveTo(x - 45, y); c.lineTo(x + 45, y); c.lineTo(x + 52, y + 170); c.lineTo(x - 52, y + 170); c.closePath(); c.fill();
    c.fillStyle = '#d65e08'; c.fillRect(x - 6, y, 12, 170); c.fillStyle = '#e6e6e6'; c.fillRect(x - 50, y + 60, 100, 10); c.fillRect(x - 50, y + 120, 100, 10); c.fillStyle = '#222'; c.beginPath(); c.arc(x, y - 6, 9, 0, 7); c.fill(); c.restore(); }
  // VHF radio (right) with green lights
  c.fillStyle = '#1b1d20'; c.fillRect(700, 580, 280, 150); c.fillStyle = '#7dff9a'; c.fillRect(730, 610, 140, 50); text(c, 'CH 16', 800, 636, 34, 'VT', '#0c2a14');
  c.fillStyle = (Math.floor(lt*2) % 2) ? '#7dff9a' : '#2a5a34'; c.beginPath(); c.arc(920, 635, 12, 0, 7); c.fill(); c.fillStyle = '#444'; c.beginPath(); c.arc(930, 690, 18, 0, 7); c.fill();
  // table
  c.fillStyle = '#8a6a48'; c.beginPath(); c.moveTo(80, 900); c.lineTo(1000, 900); c.lineTo(1060, 1240); c.lineTo(20, 1240); c.closePath(); c.fill();
  c.fillStyle = '#5a4430'; c.fillRect(20, 1240, 1040, 30);
  // plates + cutlery
  for (const [px, py] of [[260, 1100], [520, 1150]]){ c.fillStyle = '#f2f2ee'; c.beginPath(); c.ellipse(px, py, 110, 48, 0, 0, 7); c.fill(); c.fillStyle = '#d9d4c4'; c.beginPath(); c.ellipse(px, py, 70, 28, 0, 0, 7); c.fill();
    c.fillStyle = '#a5582c'; c.beginPath(); c.ellipse(px - 10, py - 4, 40, 15, 0, 0, 7); c.fill(); c.fillStyle = '#6fa04a'; c.beginPath(); c.ellipse(px + 30, py + 2, 20, 10, 0, 0, 7); c.fill();
    c.fillStyle = '#c8ccd0'; c.fillRect(px - 150, py - 40, 12, 90); c.fillRect(px + 138, py - 40, 12, 90); }
  // mug
  c.fillStyle = '#2d5f9a'; c.fillRect(380, 960, 60, 70); c.strokeStyle = '#2d5f9a'; c.lineWidth = 8; c.beginPath(); c.arc(446, 995, 18, -1.4, 1.4); c.stroke();
  // laptop, screen on
  c.fillStyle = '#2a2d31'; c.beginPath(); c.moveTo(680, 1130); c.lineTo(960, 1130); c.lineTo(990, 1180); c.lineTo(650, 1180); c.closePath(); c.fill();
  c.fillStyle = '#2a2d31'; c.fillRect(690, 930, 260, 200);
  const on = p.laptop === false ? 0 : 1; kzGlow(c, 820, 1030, 260, '140,190,255', .35*on);
  c.fillStyle = on ? '#9cc4ff' : '#111'; c.fillRect(705, 945, 230, 170); if (on){ c.fillStyle = 'rgba(30,60,110,.5)'; for (let k = 0; k < 5; k++) c.fillRect(725, 965 + k*28, 120 + (k*37 % 70), 12); }
  // highlight rings
  if (p.hl){ const a = ease((lt - (p.hlAt ?? .2)*d)/.25); if (a > 0){ const [hx, hy, hw, hh] = { laptop: [820, 1030, 200, 150], food: [390, 1120, 320, 120], jackets: [220, 650, 230, 150], radio: [840, 655, 190, 110] }[p.hl]; c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 9; c.beginPath(); c.ellipse(hx, hy, hw, hh, 0, 0, 7); c.stroke(); c.restore(); } }
  (p.checks || []).forEach(([s, at], i) => { const a = ease((lt - at*d)/.25); if (a <= 0) return; c.save(); c.globalAlpha = a; const y = 330 + 120 + i*110; c.fillStyle = 'rgba(0,0,0,.8)'; c.fillRect(150, y - 50, 780, 100); text(c, '✓ ' + s, 540, y + 2, 60, 'Anton', '#7dff9a'); c.restore(); });
  if (p.cam){ // camcorder on the table
    c.save(); c.translate(560, 1000); const a = ease((lt - .15*d)/.3); c.globalAlpha = a; c.fillStyle = '#1a1a1c'; c.fillRect(-120, -60, 220, 110); c.fillStyle = '#2b2b2f'; c.beginPath(); c.arc(-120, -5, 52, 0, 7); c.fill(); c.fillStyle = '#4a6d9a'; c.beginPath(); c.arc(-120, -5, 30, 0, 7); c.fill(); c.fillStyle = '#333'; c.fillRect(100, -50, 70, 60);
    c.fillStyle = (Math.floor(lt*2) % 2) ? '#ff2a20' : '#661010'; c.beginPath(); c.arc(70, -40, 8, 0, 7); c.fill(); c.restore();
    kzGlow(c, 520, 1000, 260, '255,255,255', .12*a);
  }
  kzCommon(c, p, lt, d);
};
// camcorder playback: deck view looking aft, trailing line, rod over the stern, two silhouettes from behind (no faces)
SC.kzclip = (c, p, lt, d) => {
  kzSky(c, false);
  // sea behind the boat
  kzSea(c, lt, false, 640);
  // deck in perspective (aft)
  c.fillStyle = '#e8e6df'; c.beginPath(); c.moveTo(-40, 1300); c.lineTo(280, 760); c.lineTo(800, 760); c.lineTo(1120, 1300); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 3; for (let i = 1; i < 8; i++){ const y = 760 + i*70; c.beginPath(); c.moveTo(280 - (y - 760)*.6, y); c.lineTo(800 + (y - 760)*.6, y); c.stroke(); }
  c.strokeStyle = '#9aa3ab'; c.lineWidth = 8; c.beginPath(); c.moveTo(280, 760); c.lineTo(280, 690); c.lineTo(800, 690); c.lineTo(800, 760); c.stroke();
  // trailing white rope in the wake
  c.strokeStyle = '#f5f5f0'; c.lineWidth = 5; c.beginPath(); c.moveTo(620, 700); for (let k = 0; k <= 20; k++){ const u = k/20; c.lineTo(620 + 120*u + 14*Math.sin(u*8 + lt*3), 700 - 40*u + 0); } c.stroke();
  // fishing rod + line
  c.strokeStyle = '#222'; c.lineWidth = 6; c.beginPath(); c.moveTo(420, 900); c.lineTo(330, 560); c.stroke(); c.strokeStyle = 'rgba(30,30,30,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(330, 560); c.quadraticCurveTo(250, 640, 200, 700 + 5*Math.sin(lt*2)); c.stroke();
  // silhouettes seen from behind
  if (p.men !== false){ const sway = 4*Math.sin(lt*2.2);
    for (const [x, y, s] of [[430, 900, 1], [720, 930, 1.08]]){ c.save(); c.translate(x + sway, y); c.scale(s, s); c.fillStyle = '#16181b';
      c.beginPath(); c.arc(0, -150, 40, 0, 7); c.fill(); c.beginPath(); c.moveTo(-62, -100); c.lineTo(62, -100); c.lineTo(70, 120); c.lineTo(-70, 120); c.closePath(); c.fill(); c.fillRect(-58, 110, 50, 150); c.fillRect(8, 110, 50, 150); c.restore(); } }
  // viewfinder overlay
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 6; const L = 70;
  for (const [x, y, sx, sy] of [[90, 380, 1, 1], [990, 380, -1, 1], [90, 1240, 1, -1], [990, 1240, -1, -1]]){ c.beginPath(); c.moveTo(x, y + sy*L); c.lineTo(x, y); c.lineTo(x + sx*L, y); c.stroke(); }
  c.fillStyle = '#fff'; c.font = '50px VT'; c.textAlign = 'left'; c.fillText('PLAY ▶', 120, 440); c.textAlign = 'right'; c.fillText('TAPE 01', 960, 440); c.textAlign = 'center';
  if (p.last){ const a = ease((lt - .1*d)/.2); kzLbl(c, 'LAST CLIP', 540, 520, 54, '#ff3b30', a); }
  kzCommon(c, p, lt, d);
};
// underwater view of the stern: rudder with a fishing lure + line wrapped around it
SC.kzrudder = (c, p, lt, d) => {
  bg(c, '#1f5a6a', '#06161c');
  // light rays
  c.save(); c.globalCompositeOperation = 'lighter'; for (let k = 0; k < 5; k++){ const x = 120 + k*220 + 30*Math.sin(lt*.5 + k); const g = c.createLinearGradient(x, 300, x + 120, 1200); g.addColorStop(0, 'rgba(160,220,230,.16)'); g.addColorStop(1, 'rgba(160,220,230,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x, 300); c.lineTo(x + 60, 300); c.lineTo(x + 220, 1250); c.lineTo(x + 100, 1250); c.closePath(); c.fill(); } c.restore();
  // surface line + hull bottom
  c.fillStyle = 'rgba(200,235,240,.35)'; c.fillRect(0, 380, W, 8);
  c.fillStyle = '#e9ebe8'; c.beginPath(); c.moveTo(-20, 300); c.lineTo(900, 300); c.quadraticCurveTo(980, 380, 900, 470); c.lineTo(-20, 470); c.closePath(); c.fill();
  c.fillStyle = '#2f6f8f'; c.fillRect(-20, 390, 930, 12);
  // rudder
  c.fillStyle = '#d9dcd8'; c.beginPath(); c.moveTo(700, 470); c.lineTo(800, 470); c.lineTo(820, 900); c.quadraticCurveTo(760, 960, 690, 900); c.closePath(); c.fill(); c.fillStyle = '#9aa3ab'; c.fillRect(742, 420, 16, 60);
  // tangled line + lure
  c.strokeStyle = 'rgba(240,240,230,.9)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 360);
  for (let k = 0; k <= 30; k++){ const u = k/30; c.lineTo(600 * u, 360 + 260*u + 10*Math.sin(u*9 + lt)); } c.stroke();
  c.beginPath(); for (let k = 0; k < 6; k++){ const y = 620 + k*40; c.ellipse(755, y, 75, 16, .15, 0, 7); } c.stroke();
  c.fillStyle = '#ff9d1a'; c.save(); c.translate(860, 720 + 6*Math.sin(lt*2)); c.rotate(.4); c.beginPath(); c.ellipse(0, 0, 44, 14, 0, 0, 7); c.fill(); c.fillStyle = '#c0c0c0'; c.fillRect(-60, -3, 20, 6); c.strokeStyle = '#ddd'; c.lineWidth = 3; c.beginPath(); c.arc(50, 8, 10, 0, 3); c.stroke(); c.restore();
  // bubbles
  const r = R(3); c.fillStyle = 'rgba(220,245,250,.5)'; for (let i = 0; i < 24; i++){ const x = r()*W, sp = 40 + r()*60, y = 1250 - ((lt*sp + r()*900) % 900); c.beginPath(); c.arc(x, y, 3 + r()*6, 0, 7); c.fill(); }
  if (p.hl){ const a = ease((lt - (p.hlAt ?? .35)*d)/.25); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 9; c.beginPath(); c.ellipse(780, 720, 190, 230, 0, 0, 7); c.stroke(); c.restore(); } }
  if (p.splash){ const a = ease((lt - (p.splashAt ?? .1)*d)/.2); for (const [sx, at] of [[250, .1], [450, .5]]){ const k = ease((lt - at*d)/.6); if (k <= 0) continue; c.save(); c.globalAlpha = (1 - k*.6); c.strokeStyle = '#e8f6f8'; c.lineWidth = 5; for (let i = 0; i < 3; i++){ c.beginPath(); c.ellipse(sx, 384, 30 + k*90 + i*30, 8 + k*14 + i*4, 0, 0, 7); c.stroke(); } c.restore(); } }
  kzCommon(c, p, lt, d);
};
// top-down: catamaran seen from above, boom swinging across (jibe), or sailing away from splash rings
function kzTop(c, x, y, s, rot, boom){
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  c.fillStyle = '#f2f2ee'; for (const hx of [-120, 120]){ c.beginPath(); c.moveTo(hx, -330); c.quadraticCurveTo(hx + 50, -150, hx + 45, 300); c.lineTo(hx - 45, 300); c.quadraticCurveTo(hx - 50, -150, hx, -330); c.fill(); }
  c.fillStyle = '#dcdcd6'; c.fillRect(-120, -120, 240, 330); c.fillStyle = '#2a3540'; c.fillRect(-80, -80, 160, 120);
  c.fillStyle = '#7d868e'; c.beginPath(); c.arc(0, -120, 14, 0, 7); c.fill();
  c.save(); c.translate(0, -120); c.rotate(boom); c.fillStyle = '#9aa3ab'; c.fillRect(-7, 0, 14, 300); c.fillStyle = 'rgba(250,248,240,.75)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 300); c.lineTo(36, 150); c.closePath(); c.fill(); c.restore();
  c.restore();
}
SC.kzboom = (c, p, lt, d) => {
  bg(c, '#2f5563', '#122a33');
  c.strokeStyle = 'rgba(210,235,240,.22)'; c.lineWidth = 3; for (let k = 0; k < 18; k++){ const y = 260 + k*60; c.beginPath(); for (let x = 0; x <= W; x += 20) c.lineTo(x, y + 6*Math.sin(x*.02 + lt*1.3 + k)); c.stroke(); }
  const k = ease((lt - (p.swingAt ?? .3)*d)/.18);
  const boom = .9 - 1.8*k;
  kzTop(c, 540, 760, 1.1, 0, boom);
  if (k > 0 && k < 1){ c.save(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 6; c.beginPath(); c.arc(540, 628, 330, Math.PI/2 - .9 + .1, Math.PI/2 + .9 - .1); c.stroke(); c.restore(); }
  // arrow showing swing
  const a = ease((lt - (p.swingAt ?? .3)*d - .2)/.25); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#ff3b30'; c.lineWidth = 10; c.beginPath(); c.arc(540, 628, 380, Math.PI/2 + .9, Math.PI/2 - .9, true); c.stroke();
    const ex = 540 + 380*Math.cos(Math.PI/2 - .9), ey = 628 + 380*Math.sin(Math.PI/2 - .9); c.fillStyle = '#ff3b30'; c.beginPath(); c.moveTo(ex + 20, ey - 30); c.lineTo(ex + 30, ey + 30); c.lineTo(ex - 30, ey + 10); c.closePath(); c.fill(); c.restore(); }
  kzCommon(c, p, lt, d);
};
SC.kzwake = (c, p, lt, d) => { // from above: yacht sailing away up the frame, splash rings left behind
  bg(c, p.night ? '#13223c' : '#2f5563', p.night ? '#03060c' : '#122a33');
  c.strokeStyle = 'rgba(210,235,240,.2)'; c.lineWidth = 3; for (let k = 0; k < 18; k++){ const y = 260 + k*60; c.beginPath(); for (let x = 0; x <= W; x += 20) c.lineTo(x, y + 6*Math.sin(x*.02 + lt*1.3 + k)); c.stroke(); }
  const k = lt/d, by = 820 - 360*ease(k), s = .55 - .2*k;
  // wake
  c.fillStyle = 'rgba(230,245,248,.10)'; c.beginPath(); c.moveTo(540 - 60*s*2, by + 160*s*2); c.lineTo(540 + 60*s*2, by + 160*s*2); c.lineTo(700, 1300); c.lineTo(380, 1300); c.closePath(); c.fill();
  kzTop(c, 540, by, s, 0, .5);
  // splash rings where the men went in
  for (const [x, y] of [[470, 1120], [610, 1180]]){ c.save(); c.strokeStyle = `rgba(240,250,252,${.55 - .3*k})`; c.lineWidth = 4; for (let i = 0; i < 3; i++){ const rr = 30 + ((lt*30 + i*30) % 90); c.beginPath(); c.ellipse(x, y, rr, rr*.45, 0, 0, 7); c.stroke(); } c.restore(); }
  kzCommon(c, p, lt, d);
};
