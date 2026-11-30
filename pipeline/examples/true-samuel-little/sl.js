// ===== Samuel Little (USA, 1970-2005). True case; featureless pencil outlines and drawn props only, no real faces =====
function lbl(c, s, x, y, size, col){ c.save(); c.font = `${size}px Anton`; const w = c.measureText(s).width + 36; c.fillStyle = 'rgba(0,0,0,.72)'; c.fillRect(x - w/2, y - size*.68, w, size*1.3); c.restore(); text(c, s, x, y, size, 'Anton', col); }
function slHead(c, x, y, s, a = 1, q = false, seed = 1){ // blank pencil sketch of a head + shoulders, NO facial features
  if (a <= 0) return; c.save(); c.globalAlpha = a; c.translate(x, y); c.scale(s, s);
  const r = R(seed);
  c.strokeStyle = 'rgba(40,36,30,.75)'; c.lineWidth = 3;
  for (let k = 0; k < 3; k++){ c.beginPath(); c.ellipse((r()-.5)*4, -40 + (r()-.5)*4, 78 + r()*4, 100 + r()*4, 0, 0, 7); c.stroke(); } // head
  c.beginPath(); c.moveTo(-40, 50); c.lineTo(-44, 90); c.moveTo(40, 50); c.lineTo(44, 90); c.stroke();                                  // neck
  for (let k = 0; k < 2; k++){ c.beginPath(); c.moveTo(-170, 210); c.quadraticCurveTo(-150, 100, -44, 92 + k*3); c.lineTo(44, 92 + k*3); c.quadraticCurveTo(150, 100, 170, 210); c.stroke(); } // shoulders
  c.strokeStyle = 'rgba(40,36,30,.25)'; c.lineWidth = 2;                                                                                   // hatching on one side
  for (let i = 0; i < 14; i++){ c.beginPath(); c.moveTo(30 + i*4, -120 + i*14); c.lineTo(70, -110 + i*14); c.stroke(); }
  if (q) text(c, '?', 0, -36, 120, 'Anton', 'rgba(170,20,20,.75)');
  c.restore();
}
function slSheet(c, x, y, w, h, rot, a = 1, q = false, seed = 1){ if (a <= 0) return; c.save(); c.globalAlpha = a; paper(c, x, y, w, h, rot, '#efe9da'); c.translate(x, y); c.rotate(rot); slHead(c, 0, -h*.06, w/440, 1, q, seed); c.restore(); }
function slPencil(c, x, y, rot){ c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = '#e2b13c'; c.fillRect(-170, -11, 300, 22); c.fillStyle = '#e8cfa0'; c.beginPath(); c.moveTo(130, -11); c.lineTo(175, 0); c.lineTo(130, 11); c.fill(); c.fillStyle = '#333'; c.beginPath(); c.moveTo(162, -4); c.lineTo(175, 0); c.lineTo(162, 4); c.fill(); c.fillStyle = '#c66'; c.fillRect(-195, -11, 25, 22); c.restore(); }
function slTag(c, p, lt, d){ if (p.tag) tag(c, p.tag, 540, 330, ease((lt - (p.tagAt || 0)*d)/.3), p.tagCol || '#d7fbe9'); }
function slStamp(c, p, lt, d, y = 1090, sz = 84){ if (p.stampTxt) stamp(c, p.stampTxt, 540, y, ease((lt - (p.stampAt ?? .6)*d)/.18), sz, -.08); }

SC.slsketch = (c, p, lt, d) => { // prison desk, drawing sheets of blank pencil portraits
  desk(c); if (p.dim){ c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, 0, W, H); }
  const z = 1 + .05*lt/d; c.save(); c.translate(540, 780); c.scale(z, z); c.translate(-540, -780);
  slSheet(c, 330, 720, 400, 520, -.12, ease((lt - .0*d)/.2), p.q, 3);
  slSheet(c, 760, 700, 400, 520, .1, ease((lt - .12*d)/.2), p.q, 7);
  slSheet(c, 545, 860, 430, 560, -.02, ease((lt - .24*d)/.2), p.q, 11);
  slPencil(c, 700 + Math.sin(lt*3)*6, 1080, -.5);
  c.restore();
  if (p.label) lbl(c, p.label, 540, 470, 62, '#ff3b30');
  slStamp(c, p, lt, d, 1120); slTag(c, p, lt, d);
};
SC.slfile = (c, p, lt, d) => { // manila case folder with a blank silhouette photo
  desk(c);
  c.save(); c.translate(540, 790); c.rotate(-.04); c.scale(1 + .04*lt/d, 1 + .04*lt/d);
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40; c.fillStyle = '#c9a866'; c.fillRect(-360, -330, 720, 640); c.shadowBlur = 0;
  c.fillStyle = '#c9a866'; c.fillRect(-360, -380, 260, 60); text(c, 'CASE FILE', -230, -348, 40, 'Type', '#3a2a12');
  c.fillStyle = '#efe9da'; c.fillRect(-310, -280, 620, 540);
  c.fillStyle = '#1d1f22'; c.fillRect(-270, -240, 250, 300);                                        // photo box
  c.fillStyle = '#4a4e54'; c.beginPath(); c.ellipse(-145, -130, 62, 78, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-250, 60); c.quadraticCurveTo(-240, -40, -145, -45); c.quadraticCurveTo(-50, -40, -40, 60); c.fill();
  text(c, 'NAME:', 70, -200, 38, 'Type', '#333', 'left'); text(c, 'SAMUEL LITTLE', 70, -150, 44, 'Type', '#111', 'left');
  text(c, 'BORN: 1940', 70, -80, 36, 'Type', '#333', 'left'); text(c, 'EX-BOXER', 70, -30, 36, 'Type', '#333', 'left');
  c.fillStyle = 'rgba(30,30,30,.55)'; for (let i = 0; i < 4; i++) c.fillRect(-270, 110 + i*40, 520 - i*60, 10);
  c.restore();
  slStamp(c, p, lt, d, 1140); slTag(c, p, lt, d);
};
const SLPTS = [[-118.2,34],[-122.3,37.8],[-112,33.4],[-104.9,39.7],[-97.5,35.5],[-95.4,29.8],[-90.1,30],[-86.8,33.5],[-84.4,33.7],[-81.7,30.3],[-80.2,25.8],[-90.2,38.6],[-87.6,41.9],[-83,40],[-81.7,41.5],[-85.8,38.3],[-89.4,43.1],[-78.6,35.8],[-77,38.9],[-75.2,40],[-89.8,35.1],[-93.3,45],[-97.3,32.8],[-88.9,30.4],[-117.9,33.8],[-81.4,28.5],[-86.2,39.8],[-82.5,27.9]];
SC.slmap = (c, p, lt, d) => { // US map, pins appearing 1970 -> 2005
  bg(c, '#0a1420', '#03060b');
  c.strokeStyle = 'rgba(120,170,210,.08)'; c.lineWidth = 2; for (let x = 120; x < 980; x += 60){ c.beginPath(); c.moveTo(x, 380); c.lineTo(x, 1120); c.stroke(); } for (let y = 380; y < 1140; y += 60){ c.beginPath(); c.moveTo(120, y); c.lineTo(960, y); c.stroke(); }
  kpoly(c, KUS, kus, '#1c2a24', 'rgba(170,220,200,.55)');
  const k = ease(lt/(d*.85));
  SLPTS.forEach(([lo, la], i) => { const [x, y] = kus(lo, la); const a = ease((k - i/SLPTS.length)*8); kpin(c, x, y, a, '#ff3b30', 13); });
  const yr = Math.round(1970 + 35*k); c.save(); c.fillStyle = 'rgba(0,0,0,.75)'; c.fillRect(340, 980, 400, 120); c.shadowColor = '#ff2a20'; c.shadowBlur = 30; text(c, String(yr), 540, 1042, 100, 'VT', '#ff3b30'); c.restore();
  slTag(c, p, lt, d);
};
SC.slgloves = (c, p, lt, d) => { // old boxing gloves hanging on a nail in a dim gym
  bg(c, '#2a2420', '#0b0908');
  const g = c.createRadialGradient(540, 560, 30, 540, 760, 700); g.addColorStop(0, 'rgba(255,225,170,.3)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 3; for (let y = 420; y < 1250; y += 70){ c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  c.fillStyle = '#777'; c.beginPath(); c.arc(540, 470, 12, 0, 7); c.fill();
  const sw = Math.sin(lt*1.6)*.05;
  [[-1, 440], [1, 640]].forEach(([s, gx]) => { c.save(); c.translate(540, 470); c.rotate(sw*s); c.strokeStyle = '#ddd'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(gx - 540, 230); c.stroke(); c.translate(gx - 540, 330);
    c.fillStyle = '#9e1b1b'; c.beginPath(); c.ellipse(0, 40, 105, 140, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(s*-70, 40, 50, 70, s*.4, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.ellipse(-30, -10, 30, 60, -.3, 0, 7); c.fill();
    c.fillStyle = '#efe9da'; c.fillRect(-80, -120, 160, 70); c.strokeStyle = 'rgba(0,0,0,.3)'; c.lineWidth = 3; for (let i = 0; i < 4; i++){ c.beginPath(); c.moveTo(-60 + i*40, -118); c.lineTo(-60 + i*40, -52); c.stroke(); }
    c.restore(); });
  if (p.label) lbl(c, p.label, 540, 1080, 70, '#ff3b30', ease((lt - (p.labelAt ?? .5)*d)/.3));
  slTag(c, p, lt, d);
};
SC.slreport = (c, p, lt, d) => { // generic death report on a clipboard; cause-of-death lines
  desk(c);
  c.save(); c.translate(540, 790); c.rotate(.03);
  c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 40; c.fillStyle = '#6b4a2a'; c.fillRect(-340, -420, 680, 860); c.shadowBlur = 0;
  c.fillStyle = '#b8b8b8'; c.fillRect(-90, -440, 180, 60);
  c.fillStyle = '#f1ede2'; c.fillRect(-300, -360, 600, 770);
  text(c, 'DEATH REPORT', 0, -300, 54, 'Type', '#111');
  c.fillStyle = 'rgba(30,30,30,.45)'; for (let i = 0; i < 3; i++) c.fillRect(-250, -230 + i*40, 380 - i*50, 10);
  text(c, 'CAUSE OF DEATH:', -250, -40, 40, 'Type', '#222', 'left');
  const opts = p.causes || ['OVERDOSE', 'ACCIDENT', 'UNKNOWN'];
  opts.forEach((s, i) => { const a = ease((lt - (.12 + i*.2)*d)/.15); if (a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = '#222'; c.lineWidth = 4; c.strokeRect(-250, 20 + i*90, 44, 44); text(c, '✓', -228, 44 + i*90, 48, 'Anton', '#1a3fa0'); text(c, s, -180, 44 + i*90, 46, 'Type', '#1a3fa0', 'left'); c.restore(); });
  c.restore();
  if (p.cross){ const a = ease((lt - (p.crossAt ?? .3)*d)/.2); if (a > 0){ c.save(); c.globalAlpha = a; c.strokeStyle = '#c4161c'; c.lineWidth = 14; c.beginPath(); c.moveTo(300, 820); c.lineTo(300 + 520*a, 820 + 230*a); c.stroke(); c.restore(); } }
  slStamp(c, p, lt, d, 1120, 110); slTag(c, p, lt, d);
};
SC.slshelter = (c, p, lt, d) => { // brick shelter at night, police lights
  bg(c, '#121822', '#040507');
  c.fillStyle = '#3a2620'; c.fillRect(150, 470, 780, 600); c.fillStyle = '#2b1c18'; c.fillRect(130, 440, 820, 40);
  const r = R(4); for (let row = 0; row < 2; row++) for (let i = 0; i < 4; i++){ c.fillStyle = r() < .5 ? '#e9cf8a' : '#141922'; c.fillRect(220 + i*180, 560 + row*200, 110, 120); }
  c.fillStyle = '#0d1116'; c.fillRect(470, 900, 140, 170); c.fillStyle = '#efe6cc'; c.fillRect(380, 820, 320, 60); text(c, 'SHELTER', 540, 852, 46, 'Anton', '#2a1c10');
  c.fillStyle = '#0b0d10'; c.fillRect(0, 1070, W, 300);
  const fl = Math.floor(lt*5) % 2; const g = c.createRadialGradient(fl ? 260 : 820, 1060, 10, fl ? 260 : 820, 1060, 600); g.addColorStop(0, fl ? 'rgba(255,40,40,.45)' : 'rgba(50,90,255,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  slStamp(c, p, lt, d, 1150); slTag(c, p, lt, d);
};
SC.sldna = (c, p, lt, d) => { // lab screen: two DNA band ladders -> MATCH
  bg(c, '#0e141c', '#04060a');
  c.save(); c.translate(540, 760);
  c.fillStyle = '#1b1f26'; c.beginPath(); c.roundRect(-430, -340, 860, 640, 26); c.fill();
  c.fillStyle = '#e9eef2'; c.beginPath(); c.roundRect(-400, -310, 800, 580, 12); c.fill();
  c.fillStyle = '#2a3b55'; c.fillRect(-400, -310, 800, 70); text(c, 'DNA COMPARISON', 0, -272, 42, 'Anton', '#fff');
  const r = R(21), bands = []; for (let i = 0; i < 14; i++) bands.push([-200 + r()*380, 10 + r()*30]);
  [[-170, 'SUSPECT'], [170, 'COLD CASE']].forEach(([x, s], j) => { text(c, s, x, -200, 34, 'Anton', '#333'); c.fillStyle = '#cfd6dc'; c.fillRect(x - 90, -170, 180, 400);
    bands.forEach(([y, h], i) => { const a = ease((lt - (.05 + i*.025 + j*.1)*d)/.1); c.fillStyle = `rgba(30,40,60,${.85*a})`; c.fillRect(x - 80, y, 160, h*.5); }); });
  c.restore();
  const m = ease((lt - .55*d)/.15); if (m > 0){ c.save(); c.globalAlpha = m; c.fillStyle = 'rgba(0,0,0,.8)'; c.fillRect(250, 1100, 580, 110); c.shadowColor = '#ff2a20'; c.shadowBlur = 30; text(c, p.big || 'MATCH', 540, 1157, 80, 'VT', '#ff3b30'); c.restore(); }
  slTag(c, p, lt, d);
};
SC.slroom = (c, p, lt, d) => { // interview room: table, cowboy hat, tape recorder, two empty chairs
  bg(c, '#2c3034', '#0c0d0f');
  const g = c.createRadialGradient(540, 380, 20, 540, 700, 760); g.addColorStop(0, 'rgba(240,235,210,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#ddd'; c.fillRect(470, 380, 140, 14);                                              // ceiling lamp
  [[230, 1], [850, -1]].forEach(([x]) => { c.fillStyle = '#26292d'; c.fillRect(x - 70, 720, 140, 220); c.fillRect(x - 70, 920, 140, 26); c.fillRect(x - 64, 946, 16, 180); c.fillRect(x + 48, 946, 16, 180); });
  c.fillStyle = '#5a4a3a'; c.fillRect(250, 900, 580, 40); c.fillStyle = '#3e3328'; c.fillRect(280, 940, 30, 230); c.fillRect(770, 940, 30, 230);
  c.fillStyle = '#c8a46a'; c.beginPath(); c.ellipse(420, 895, 140, 30, 0, 0, 7); c.fill(); c.fillStyle = '#b48f55'; c.beginPath(); c.moveTo(350, 895); c.quadraticCurveTo(355, 790, 420, 800); c.quadraticCurveTo(485, 790, 490, 895); c.fill(); c.fillStyle = '#6b4a2a'; c.fillRect(352, 870, 136, 16); // cowboy hat
  c.fillStyle = '#222'; c.fillRect(600, 840, 170, 60); c.fillStyle = '#555'; c.beginPath(); c.arc(645, 865, 16, 0, 7); c.arc(725, 865, 16, 0, 7); c.fill();                 // tape recorder
  const on = Math.floor(lt*2) % 2; c.fillStyle = on ? '#ff2a20' : '#5a1010'; c.beginPath(); c.arc(755, 850, 7, 0, 7); c.fill();
  if (p.label) lbl(c, p.label, 540, 1080, 62, '#ff3b30', 1);
  slTag(c, p, lt, d);
};
SC.slwall = (c, p, lt, d) => { // evidence wall of blank sketch portraits
  bg(c, '#2a2f36', '#0b0d10');
  const n = 12, z = 1 + .04*lt/d; c.save(); c.translate(540, 760); c.scale(z, z); c.translate(-540, -760);
  for (let i = 0; i < n; i++){ const col = i % 3, row = Math.floor(i/3), x = 250 + col*290, y = 470 + row*230;
    const a = ease((lt - (p.fast ? i*.035 : 0)*d)/.12); slSheet(c, x, y, 230, 200, ((i*37) % 7 - 3)*.012, a, p.q, i + 2); }
  c.restore();
  if (p.banner){ const a = ease((lt - (p.bannerAt ?? .4)*d)/.25); if (a > 0){ c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,.82)'; c.fillRect(140, 1100, 800, 110); text(c, p.banner, 540, 1157, 58, 'Anton', '#ff3b30'); c.restore(); } }
  if (p.big){ const a = ease((lt - (p.bigAt ?? .5)*d)/.25); if (a > 0){ c.save(); c.globalAlpha = a; c.fillStyle = 'rgba(0,0,0,.8)'; c.fillRect(240, 1090, 600, 130); c.shadowColor = '#ff2a20'; c.shadowBlur = 30; text(c, p.big, 540, 1157, 96, 'VT', '#ff3b30'); c.restore(); } }
  slTag(c, p, lt, d);
};
