// Lantern Lane scene painter. One village, five moods. Every difference is a
// named switch in the state object; the "changed" panel flips the switches a
// level lists, everything else is painted identically from a fixed seed.

export const W = 560, H = 420;

export const THEMES = [
  { name: 'Dusk Village', sky: ['#2b3a6e', '#7a5a8e', '#e88a5a'], hill: '#33456b', hill2: '#27355a',
    ground: '#2e4a3a', ground2: '#24402f', roof: '#8a3b2e', wall: '#e8d5ae', wall2: '#dcc491',
    tree: '#2f6b46', trunk: '#5a3d26', river: '#3a6ea8', riverHi: '#9fd0f2', snow: false, leaves: '#3f8a54' },
  { name: 'Harbour Morning', sky: ['#7ec3e8', '#bfe3f2', '#fdeecb'], hill: '#7fae8e', hill2: '#679a7c',
    ground: '#6fae6a', ground2: '#5c9a58', roof: '#b5502f', wall: '#fdf3da', wall2: '#f3e2ba',
    tree: '#3e8a4e', trunk: '#6b4a2c', river: '#4aa3c8', riverHi: '#d6f2ff', snow: false, leaves: '#4ea35e' },
  { name: 'Garden Noon', sky: ['#5fb2e8', '#a5dcf5', '#eafbe7'], hill: '#8fc47e', hill2: '#74ad66',
    ground: '#79bd63', ground2: '#65a851', roof: '#a03d2a', wall: '#fff6dd', wall2: '#f7e7bd',
    tree: '#357a42', trunk: '#5f4128', river: '#3f9ec4', riverHi: '#cdeffb', snow: false, leaves: '#45a356' },
  { name: 'Snowy Night', sky: ['#101a3e', '#24356b', '#4a5f9e'], hill: '#c9d6ee', hill2: '#aebfe0',
    ground: '#e6edf9', ground2: '#d3deef', roof: '#6e3a4a', wall: '#f2e3c2', wall2: '#e4d0a4',
    tree: '#2c5a4a', trunk: '#4a3423', river: '#7fa8d8', riverHi: '#e8f4ff', snow: true, leaves: '#37755e' },
  { name: 'Autumn Market', sky: ['#5a4a8e', '#c96a6a', '#f2b26a'], hill: '#6b4a5e', hill2: '#573d52',
    ground: '#7a5a38', ground2: '#684c2e', roof: '#7a2e3a', wall: '#f0dcb2', wall2: '#e2c892',
    tree: '#b56a2e', trunk: '#54381f', river: '#4a6e9e', riverHi: '#bcd8f2', snow: false, leaves: '#d88a34' },
];

// The full switchboard. A level's differences flip a few of these in panel B.
export const BASE = {
  moon: 'crescent',      // crescent | full | none
  starExtra: false,      // one bright star near the moon
  birds: 3,              // birds on the wire of the sky
  smoke: true,           // chimney smoke curls
  windowLit: true,       // tall house upper window
  doorColor: '#7a4a26',  // tall house door
  lanterns: 4,           // lanterns along the lane
  cat: 'fence',          // fence | roof | none
  catColor: '#2b2b33',
  apples: 5,             // apples on the round tree
  sail: 'striped',       // striped | plain | none
  boatFlag: true,
  ducks: 2,
  signText: 'LANE',      // wooden sign
  flowers: 7,            // flower heads by the path
  awning: '#c94f4f',     // market awning stripes
  wellBucket: true,
  clockHands: 'six',     // six | nine
  kite: false,
  snowman: false,
  pumpkins: 2,
  bridgePlanks: 6,
  owl: false,
  laundry: 3,            // shirts on the line
  bicycle: true,
  sunHat: false,         // hat on the fence post
};

// Each difference: switch key, changed value, click spot (panel coords), radius, label.
export const LEVELS = [
  { theme: 0, diffs: [
    { key: 'moon', to: 'full', x: 472, y: 62, r: 34, label: 'The moon filled in' },
    { key: 'windowLit', to: false, x: 128, y: 168, r: 26, label: 'A window went dark' },
    { key: 'cat', to: 'roof', x: 392, y: 196, ax: 392, ay: 252, r: 36, label: 'The cat moved to the roof' },
    { key: 'lanterns', to: 3, x: 392, y: 320, r: 34, label: 'A lantern is missing' },
    { key: 'sail', to: 'plain', x: 452, y: 322, r: 36, label: 'The sail lost its stripes' },
  ]},
  { theme: 1, diffs: [
    { key: 'birds', to: 5, x: 210, y: 66, r: 44, label: 'Two more birds arrived' },
    { key: 'smoke', to: false, x: 104, y: 108, r: 30, label: 'The chimney stopped smoking' },
    { key: 'doorColor', to: '#2e6e8e', x: 128, y: 246, r: 28, label: 'The door changed colour' },
    { key: 'apples', to: 2, x: 330, y: 196, r: 40, label: 'Apples were picked' },
    { key: 'ducks', to: 3, x: 150, y: 366, r: 40, label: 'A duckling joined' },
    { key: 'signText', to: 'PORT', x: 252, y: 292, r: 34, label: 'The sign was repainted' },
  ]},
  { theme: 2, diffs: [
    { key: 'kite', to: true, x: 430, y: 84, r: 40, label: 'A kite appeared' },
    { key: 'flowers', to: 3, x: 206, y: 330, r: 42, label: 'Flowers were picked' },
    { key: 'laundry', to: 2, x: 300, y: 150, r: 44, label: 'A shirt blew away' },
    { key: 'wellBucket', to: false, x: 84, y: 306, r: 32, label: 'The well bucket vanished' },
    { key: 'clockHands', to: 'nine', x: 470, y: 150, r: 30, label: 'The clock jumped ahead' },
    { key: 'bicycle', to: false, x: 196, y: 278, r: 36, label: 'The bicycle rode off' },
    { key: 'sunHat', to: true, x: 512, y: 262, r: 28, label: 'A hat was left behind' },
  ]},
  { theme: 3, diffs: [
    { key: 'starExtra', to: true, x: 408, y: 52, r: 30, label: 'A new star is shining' },
    { key: 'snowman', to: true, x: 252, y: 320, r: 38, label: 'Someone built a snowman' },
    { key: 'owl', to: true, x: 330, y: 168, r: 34, label: 'An owl is watching' },
    { key: 'awning', to: '#3a7a8e', x: 452, y: 232, r: 42, label: 'The awning changed colour' },
    { key: 'boatFlag', to: false, x: 486, y: 296, r: 28, label: 'The boat flag is gone' },
    { key: 'bridgePlanks', to: 4, x: 150, y: 348, r: 44, label: 'Bridge planks are missing' },
    { key: 'catColor', to: '#e8e2d4', x: 392, y: 252, r: 32, label: 'The cat turned white' },
    { key: 'lanterns', to: 5, x: 356, y: 300, r: 30, label: 'An extra lantern was lit' },
  ]},
  { theme: 4, diffs: [
    { key: 'moon', to: 'none', x: 472, y: 62, r: 34, label: 'The moon set early' },
    { key: 'pumpkins', to: 4, x: 96, y: 330, r: 40, label: 'More pumpkins for market' },
    { key: 'birds', to: 1, x: 210, y: 66, r: 44, label: 'The birds flew south' },
    { key: 'windowLit', to: false, x: 128, y: 168, r: 26, label: 'A window went dark' },
    { key: 'sail', to: 'none', x: 452, y: 322, r: 36, label: 'The sail was taken down' },
    { key: 'signText', to: 'FAIR', x: 252, y: 292, r: 34, label: 'The fair is in town' },
    { key: 'apples', to: 8, x: 330, y: 196, r: 40, label: 'The tree is heavy with apples' },
    { key: 'doorColor', to: '#5a7a2e', x: 128, y: 246, r: 28, label: 'The door was repainted green' },
    { key: 'ducks', to: 0, x: 150, y: 366, r: 40, label: 'The ducks migrated' },
  ]},
];

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

export function paint(ctx, theme, st) {
  const t = theme;
  // sky
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, t.sky[0]); sky.addColorStop(0.6, t.sky[1]); sky.addColorStop(1, t.sky[2]);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

  // stars (only read against dark skies, harmless otherwise)
  const r = rng(1234);
  ctx.fillStyle = 'rgba(255,250,220,0.85)';
  for (let i = 0; i < 46; i++) {
    const x = r() * W, y = r() * 150, s = r() * 1.8 + 0.6;
    ctx.globalAlpha = 0.25 + r() * 0.6;
    ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  if (st.starExtra) star(ctx, 408, 52, 11, '#fff3b0');

  // moon
  if (st.moon !== 'none') {
    ctx.fillStyle = '#fdf3cf';
    ctx.beginPath(); ctx.arc(472, 62, 26, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(230,205,150,0.8)';
    ctx.beginPath(); ctx.arc(462, 54, 5, 0, 7); ctx.arc(482, 72, 4, 0, 7); ctx.fill();
    if (st.moon === 'crescent') {
      ctx.fillStyle = t.sky[0];
      ctx.globalAlpha = 0.92;
      ctx.beginPath(); ctx.arc(488, 52, 23, 0, 7); ctx.fill();
      ctx.globalAlpha = 1;
    }
    const glow = ctx.createRadialGradient(472, 62, 10, 472, 62, 80);
    glow.addColorStop(0, 'rgba(253,243,207,0.35)'); glow.addColorStop(1, 'rgba(253,243,207,0)');
    ctx.fillStyle = glow; ctx.fillRect(380, 0, 180, 160);
  }

  // birds
  ctx.strokeStyle = 'rgba(30,34,54,0.85)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  const birdAt = [[178, 58], [214, 74], [248, 52], [196, 92], [268, 84]];
  for (let i = 0; i < st.birds; i++) {
    const [x, y] = birdAt[i];
    ctx.beginPath();
    ctx.moveTo(x - 9, y); ctx.quadraticCurveTo(x - 3, y - 6, x, y);
    ctx.quadraticCurveTo(x + 3, y - 6, x + 9, y);
    ctx.stroke();
  }

  if (st.kite) {
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(430, 96); ctx.quadraticCurveTo(400, 170, 368, 250); ctx.stroke();
    ctx.fillStyle = '#e84f6a';
    ctx.beginPath(); ctx.moveTo(430, 58); ctx.lineTo(456, 84); ctx.lineTo(430, 112); ctx.lineTo(404, 84); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd166';
    ctx.beginPath(); ctx.moveTo(430, 58); ctx.lineTo(456, 84); ctx.lineTo(430, 84); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#e84f6a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(430, 112); ctx.quadraticCurveTo(442, 132, 430, 150); ctx.stroke();
  }

  // hills
  ctx.fillStyle = t.hill;
  ctx.beginPath(); ctx.moveTo(0, 238);
  ctx.quadraticCurveTo(120, 168, 260, 224); ctx.quadraticCurveTo(400, 268, 560, 206);
  ctx.lineTo(560, 420); ctx.lineTo(0, 420); ctx.closePath(); ctx.fill();
  ctx.fillStyle = t.hill2;
  ctx.beginPath(); ctx.moveTo(0, 272);
  ctx.quadraticCurveTo(170, 220, 340, 262); ctx.quadraticCurveTo(470, 292, 560, 258);
  ctx.lineTo(560, 420); ctx.lineTo(0, 420); ctx.closePath(); ctx.fill();
  if (t.snow) { ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(0, 250, W, 10); }

  // ground
  const g = ctx.createLinearGradient(0, 280, 0, 420);
  g.addColorStop(0, t.ground); g.addColorStop(1, t.ground2);
  ctx.fillStyle = g; ctx.fillRect(0, 292, W, 128);

  // lane
  ctx.fillStyle = t.snow ? '#cdd9ee' : '#c9a86a';
  ctx.beginPath(); ctx.moveTo(238, 420); ctx.lineTo(282, 300); ctx.lineTo(316, 300); ctx.lineTo(380, 420);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  for (let i = 0; i < 6; i++) ctx.fillRect(268 + i * 9, 318 + i * 17, 34 - i, 4);

  houses(ctx, t, st);
  tree(ctx, t, st);
  laundry(ctx, t, st);
  well(ctx, t, st);
  signpost(ctx, t, st);
  bicycle(ctx, t, st);
  fenceAndCat(ctx, t, st);
  lanterns(ctx, t, st);
  flowersAndPumpkins(ctx, t, st);
  if (st.snowman) snowman(ctx);
  river(ctx, t, st);
}

function star(ctx, x, y, s, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const rad = i % 2 ? s * 0.38 : s;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath(); ctx.fill();
}

function houses(ctx, t, st) {
  // tall house, left
  ctx.fillStyle = t.wall; ctx.fillRect(84, 150, 92, 128);
  ctx.fillStyle = t.roof;
  ctx.beginPath(); ctx.moveTo(72, 154); ctx.lineTo(130, 102); ctx.lineTo(188, 154); ctx.closePath(); ctx.fill();
  if (t.snow) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(72, 154); ctx.lineTo(130, 102); ctx.lineTo(188, 154); ctx.lineTo(176, 154); ctx.lineTo(130, 114); ctx.lineTo(84, 154); ctx.closePath(); ctx.fill(); }
  // chimney + smoke
  ctx.fillStyle = '#8a5a4a'; ctx.fillRect(96, 104, 16, 34);
  if (st.smoke) {
    ctx.fillStyle = 'rgba(245,245,250,0.75)';
    [[104, 92, 9], [112, 76, 12], [124, 58, 15]].forEach(([x, y, rad]) => {
      ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fill();
    });
  }
  // upper window (the switchable one)
  ctx.fillStyle = st.windowLit ? '#ffd982' : '#33405e';
  ctx.fillRect(114, 152, 28, 32);
  ctx.strokeStyle = '#6b4a2c'; ctx.lineWidth = 3; ctx.strokeRect(114, 152, 28, 32);
  ctx.beginPath(); ctx.moveTo(128, 152); ctx.lineTo(128, 184); ctx.moveTo(114, 168); ctx.lineTo(142, 168); ctx.stroke();
  if (st.windowLit) {
    const gl = ctx.createRadialGradient(128, 168, 4, 128, 168, 52);
    gl.addColorStop(0, 'rgba(255,217,130,0.4)'); gl.addColorStop(1, 'rgba(255,217,130,0)');
    ctx.fillStyle = gl; ctx.fillRect(70, 110, 116, 116);
  }
  // lower window + door
  ctx.fillStyle = '#ffd982'; ctx.fillRect(92, 206, 24, 28);
  ctx.strokeRect(92, 206, 24, 28);
  ctx.fillStyle = st.doorColor; ctx.fillRect(132, 214, 30, 64);
  ctx.fillStyle = '#ffd982'; ctx.beginPath(); ctx.arc(156, 248, 3, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(84, 272, 92, 6);

  // market house, right, with clock
  ctx.fillStyle = t.wall2; ctx.fillRect(404, 188, 104, 92);
  ctx.fillStyle = t.roof;
  ctx.beginPath(); ctx.moveTo(392, 192); ctx.lineTo(456, 146); ctx.lineTo(520, 192); ctx.closePath(); ctx.fill();
  if (t.snow) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(392, 192); ctx.lineTo(456, 146); ctx.lineTo(520, 192); ctx.lineTo(508, 192); ctx.lineTo(456, 158); ctx.lineTo(404, 192); ctx.closePath(); ctx.fill(); }
  // clock on the gable
  ctx.fillStyle = '#fdf6e0'; ctx.beginPath(); ctx.arc(470, 150, 17, 0, 7); ctx.fill();
  ctx.strokeStyle = '#5a4028'; ctx.lineWidth = 3; ctx.stroke();
  ctx.lineWidth = 2.6; ctx.beginPath();
  ctx.moveTo(470, 150); ctx.lineTo(470, 139);
  ctx.moveTo(470, 150);
  if (st.clockHands === 'six') ctx.lineTo(470, 161); else ctx.lineTo(459, 150);
  ctx.stroke();
  // awning
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? '#fdf3da' : st.awning;
    ctx.beginPath();
    ctx.moveTo(408 + i * 17, 222); ctx.lineTo(425 + i * 17, 222);
    ctx.lineTo(429 + i * 17, 244); ctx.lineTo(404 + i * 17, 244);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#4a3423'; ctx.fillRect(416, 244, 80, 36);
  ctx.fillStyle = '#ffd982'; ctx.fillRect(424, 250, 20, 24); ctx.fillRect(466, 250, 20, 24);
  // crates
  ctx.fillStyle = '#a8763e'; ctx.fillRect(404, 262, 22, 18); ctx.fillRect(488, 262, 22, 18);
  ctx.strokeStyle = '#7a5527'; ctx.lineWidth = 2;
  ctx.strokeRect(404, 262, 22, 18); ctx.strokeRect(488, 262, 22, 18);
}

function tree(ctx, t, st) {
  ctx.fillStyle = t.trunk;
  ctx.beginPath(); ctx.moveTo(322, 292); ctx.lineTo(330, 224); ctx.lineTo(340, 224); ctx.lineTo(348, 292); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = t.trunk; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(334, 240); ctx.lineTo(306, 212); ctx.moveTo(336, 234); ctx.lineTo(364, 206); ctx.stroke();
  const blobs = [[334, 176, 52], [296, 200, 36], [372, 200, 38], [334, 140, 36]];
  ctx.fillStyle = t.leaves;
  blobs.forEach(([x, y, rad]) => { ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fill(); });
  ctx.fillStyle = 'rgba(255,255,255,0.13)';
  ctx.beginPath(); ctx.arc(316, 152, 30, 0, 7); ctx.fill();
  if (t.snow) {
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    [[334, 112, 26], [300, 172, 20], [368, 172, 20]].forEach(([x, y, rad]) => {
      ctx.beginPath(); ctx.arc(x, y, rad, Math.PI, 0); ctx.fill();
    });
  }
  const spots = [[306, 186], [340, 160], [362, 196], [322, 212], [352, 128], [296, 160], [378, 168], [334, 196]];
  ctx.fillStyle = '#d83a34';
  for (let i = 0; i < st.apples; i++) {
    const [x, y] = spots[i];
    ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath(); ctx.arc(x - 2, y - 2, 2, 0, 7); ctx.fill();
    ctx.fillStyle = '#d83a34';
  }
  if (st.owl) {
    ctx.fillStyle = '#7a5a3a';
    ctx.beginPath(); ctx.ellipse(330, 168, 13, 17, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#fdf3da';
    ctx.beginPath(); ctx.arc(325, 162, 5.5, 0, 7); ctx.arc(335, 162, 5.5, 0, 7); ctx.fill();
    ctx.fillStyle = '#22222a';
    ctx.beginPath(); ctx.arc(325, 162, 2.6, 0, 7); ctx.arc(335, 162, 2.6, 0, 7); ctx.fill();
    ctx.fillStyle = '#e8a33a';
    ctx.beginPath(); ctx.moveTo(327, 168); ctx.lineTo(333, 168); ctx.lineTo(330, 173); ctx.closePath(); ctx.fill();
  }
}

function laundry(ctx, t, st) {
  ctx.strokeStyle = 'rgba(40,36,30,0.7)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(188, 138); ctx.quadraticCurveTo(300, 162, 404, 140); ctx.stroke();
  const shirts = [[238, '#fdf3da'], [288, '#7ec3e8'], [338, '#e88aa0']];
  for (let i = 0; i < st.laundry; i++) {
    const [x, c] = shirts[i];
    const y = 148 + Math.sin((x - 188) / 216 * Math.PI) * 10;
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(x - 16, y); ctx.lineTo(x - 6, y - 4); ctx.lineTo(x + 6, y - 4); ctx.lineTo(x + 16, y);
    ctx.lineTo(x + 11, y + 12); ctx.lineTo(x + 8, y + 8); ctx.lineTo(x + 8, y + 30);
    ctx.lineTo(x - 8, y + 30); ctx.lineTo(x - 8, y + 8); ctx.lineTo(x - 11, y + 12);
    ctx.closePath(); ctx.fill();
  }
}

function well(ctx, t, st) {
  ctx.fillStyle = '#8d929e'; ctx.fillRect(58, 306, 52, 34);
  ctx.fillStyle = '#6e7480'; ctx.fillRect(58, 306, 52, 8);
  ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(64, 306); ctx.lineTo(64, 268); ctx.moveTo(104, 306); ctx.lineTo(104, 268); ctx.stroke();
  ctx.fillStyle = t.roof;
  ctx.beginPath(); ctx.moveTo(52, 270); ctx.lineTo(84, 248); ctx.lineTo(116, 270); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(60,44,28,0.9)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(84, 270); ctx.lineTo(84, 292); ctx.stroke();
  if (st.wellBucket) {
    ctx.fillStyle = '#a8763e';
    ctx.beginPath(); ctx.moveTo(74, 292); ctx.lineTo(94, 292); ctx.lineTo(90, 308); ctx.lineTo(78, 308); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#4aa3c8'; ctx.fillRect(76, 292, 16, 4);
  }
}

function signpost(ctx, t, st) {
  ctx.fillStyle = '#6b4a2c'; ctx.fillRect(248, 282, 7, 52);
  ctx.fillStyle = '#a8763e';
  ctx.beginPath();
  ctx.moveTo(222, 278); ctx.lineTo(276, 278); ctx.lineTo(288, 290); ctx.lineTo(276, 302); ctx.lineTo(222, 302);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#7a5527'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#fff3d6';
  ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(st.signText, 250, 291);
}

function bicycle(ctx, t, st) {
  if (!st.bicycle) return;
  ctx.strokeStyle = '#33333d'; ctx.lineWidth = 3;
  [178, 216].forEach(x => { ctx.beginPath(); ctx.arc(x, 292, 14, 0, 7); ctx.stroke(); });
  ctx.strokeStyle = '#c94f4f'; ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(178, 292); ctx.lineTo(194, 268); ctx.lineTo(212, 270); ctx.lineTo(216, 292);
  ctx.moveTo(194, 268); ctx.lineTo(198, 292); ctx.lineTo(216, 292);
  ctx.stroke();
  ctx.strokeStyle = '#33333d'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(188, 264); ctx.lineTo(200, 264); ctx.moveTo(212, 270); ctx.lineTo(210, 260); ctx.lineTo(220, 258); ctx.stroke();
}

function fenceAndCat(ctx, t, st) {
  ctx.fillStyle = '#8a6a44';
  for (let x = 356; x <= 524; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 268); ctx.lineTo(x + 6, 258); ctx.lineTo(x + 12, 268); ctx.lineTo(x + 12, 300); ctx.lineTo(x, 300);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillRect(352, 274, 188, 6); ctx.fillRect(352, 288, 188, 6);
  if (st.sunHat) {
    ctx.fillStyle = '#f2d38a';
    ctx.beginPath(); ctx.ellipse(512, 258, 20, 6, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(512, 256, 11, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#c94f6a'; ctx.fillRect(501, 252, 22, 5);
  }
  if (st.cat === 'none') return;
  const cx = st.cat === 'roof' ? 392 : 392;
  const cy = st.cat === 'roof' ? 196 : 252;
  ctx.fillStyle = st.catColor;
  ctx.beginPath(); ctx.ellipse(cx, cy, 17, 11, 0, 0, 7); ctx.fill();          // body
  ctx.beginPath(); ctx.arc(cx + 15, cy - 9, 9, 0, 7); ctx.fill();              // head
  ctx.beginPath();                                                              // ears
  ctx.moveTo(cx + 8, cy - 15); ctx.lineTo(cx + 10, cy - 23); ctx.lineTo(cx + 14, cy - 16);
  ctx.moveTo(cx + 16, cy - 16); ctx.lineTo(cx + 21, cy - 23); ctx.lineTo(cx + 23, cy - 14);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = st.catColor; ctx.lineWidth = 5; ctx.lineCap = 'round';    // tail
  ctx.beginPath(); ctx.moveTo(cx - 16, cy + 2); ctx.quadraticCurveTo(cx - 30, cy - 8, cx - 26, cy - 22); ctx.stroke();
  ctx.fillStyle = '#ffd982';                                                    // eyes
  ctx.beginPath(); ctx.arc(cx + 12, cy - 10, 1.8, 0, 7); ctx.arc(cx + 19, cy - 10, 1.8, 0, 7); ctx.fill();
}

function lanterns(ctx, t, st) {
  const spots = [[238, 300], [356, 300], [252, 344], [392, 344], [300, 300]];
  const order = [0, 1, 2, 3, 4];
  for (let i = 0; i < st.lanterns; i++) {
    const [x, y] = spots[order[i]];
    ctx.strokeStyle = '#4a3423'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x, y + 34); ctx.lineTo(x, y - 16); ctx.stroke();
    const gl = ctx.createRadialGradient(x, y - 24, 2, x, y - 24, 44);
    gl.addColorStop(0, 'rgba(255,205,110,0.75)'); gl.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = gl; ctx.fillRect(x - 44, y - 68, 88, 88);
    ctx.fillStyle = '#ffcf7a';
    ctx.beginPath(); ctx.roundRect(x - 9, y - 36, 18, 24, 6); ctx.fill();
    ctx.strokeStyle = '#7a4a1e'; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.fillStyle = '#7a4a1e'; ctx.fillRect(x - 11, y - 40, 22, 5);
  }
}

function flowersAndPumpkins(ctx, t, st) {
  const spots = [[196, 330], [222, 344], [182, 352], [238, 362], [206, 372], [168, 336], [252, 338]];
  const cols = ['#e86a8a', '#ffd166', '#fdf3da', '#b48ae8'];
  for (let i = 0; i < st.flowers; i++) {
    const [x, y] = spots[i];
    ctx.strokeStyle = '#3f7a46'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(x, y + 14); ctx.lineTo(x, y); ctx.stroke();
    ctx.fillStyle = cols[i % 4];
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      ctx.beginPath(); ctx.arc(x + Math.cos(a) * 6, y + Math.sin(a) * 6, 5, 0, 7); ctx.fill();
    }
    ctx.fillStyle = '#ffdf6a'; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill();
  }
  const pk = [[84, 338], [116, 346], [66, 354], [134, 336]];
  for (let i = 0; i < st.pumpkins; i++) {
    const [x, y] = pk[i];
    ctx.fillStyle = '#e07f24';
    ctx.beginPath(); ctx.ellipse(x, y, 15, 12, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(150,80,20,0.7)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(x, y, 8, 12, 0, 0, 7); ctx.stroke();
    ctx.fillStyle = '#4a7a3a'; ctx.fillRect(x - 2, y - 16, 5, 7);
  }
}

function snowman(ctx) {
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(252, 338, 24, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(252, 302, 16, 0, 7); ctx.fill();
  ctx.fillStyle = '#22222a';
  ctx.beginPath(); ctx.arc(247, 298, 2.2, 0, 7); ctx.arc(257, 298, 2.2, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(252, 330, 2.4, 0, 7); ctx.arc(252, 342, 2.4, 0, 7); ctx.fill();
  ctx.fillStyle = '#e07f24';
  ctx.beginPath(); ctx.moveTo(252, 302); ctx.lineTo(268, 305); ctx.lineTo(252, 307); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#6b4a2c'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(232, 322); ctx.lineTo(212, 306); ctx.moveTo(272, 322); ctx.lineTo(292, 308); ctx.stroke();
  ctx.fillStyle = '#c94f4f'; ctx.fillRect(238, 312, 28, 7);
}

function river(ctx, t, st) {
  const g = ctx.createLinearGradient(0, 356, 0, 420);
  g.addColorStop(0, t.river); g.addColorStop(1, t.riverHi);
  ctx.globalAlpha = 0.92; ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(0, 362);
  ctx.quadraticCurveTo(180, 348, 340, 360); ctx.quadraticCurveTo(470, 370, 560, 358);
  ctx.lineTo(560, 420); ctx.lineTo(0, 420); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 1;
  // ripples
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
  const r = rng(777);
  for (let i = 0; i < 16; i++) {
    const x = 16 + r() * 520, y = 372 + r() * 40, len = 14 + r() * 26;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
  }
  // bridge
  ctx.fillStyle = '#8a6a44';
  const bw = 132, bx = 84;
  for (let i = 0; i < st.bridgePlanks; i++) {
    ctx.fillRect(bx + i * (bw / 6), 344 - Math.sin(i / 5 * Math.PI) * 8, bw / 6 - 3, 8);
  }
  ctx.strokeStyle = '#6b4a2c'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(bx, 336); ctx.quadraticCurveTo(bx + bw / 2, 316, bx + bw, 336); ctx.stroke();
  // ducks
  const duckAt = [[128, 382], [176, 394], [152, 374]];
  for (let i = 0; i < st.ducks; i++) {
    const [x, y] = duckAt[i];
    ctx.fillStyle = '#fdf6e0';
    ctx.beginPath(); ctx.ellipse(x, y, 15, 9, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 13, y - 8, 7, 0, 7); ctx.fill();
    ctx.fillStyle = '#e8a33a';
    ctx.beginPath(); ctx.moveTo(x + 19, y - 9); ctx.lineTo(x + 28, y - 6); ctx.lineTo(x + 19, y - 4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#22222a'; ctx.beginPath(); ctx.arc(x + 15, y - 10, 1.8, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(x, y + 8, 20, 4, 0, 0, Math.PI); ctx.stroke();
  }
  // boat
  const bx2 = 452, by = 356;
  ctx.fillStyle = '#7a4a26';
  ctx.beginPath(); ctx.moveTo(bx2 - 46, by); ctx.lineTo(bx2 + 46, by); ctx.lineTo(bx2 + 32, by + 20); ctx.lineTo(bx2 - 32, by + 20);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#96603a'; ctx.fillRect(bx2 - 46, by - 5, 92, 7);
  ctx.strokeStyle = '#5a3d26'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(bx2, by - 4); ctx.lineTo(bx2, by - 78); ctx.stroke();
  if (st.sail !== 'none') {
    ctx.fillStyle = '#fdf6e0';
    ctx.beginPath(); ctx.moveTo(bx2 + 4, by - 76); ctx.lineTo(bx2 + 4, by - 10); ctx.lineTo(bx2 + 42, by - 10);
    ctx.closePath(); ctx.fill();
    if (st.sail === 'striped') {
      ctx.save();
      ctx.beginPath(); ctx.moveTo(bx2 + 4, by - 76); ctx.lineTo(bx2 + 4, by - 10); ctx.lineTo(bx2 + 42, by - 10);
      ctx.closePath(); ctx.clip();
      ctx.fillStyle = '#c94f4f';
      ctx.fillRect(bx2, by - 62, 48, 11); ctx.fillRect(bx2, by - 38, 48, 11);
      ctx.restore();
    }
    ctx.strokeStyle = 'rgba(90,61,38,0.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(bx2 + 4, by - 76); ctx.lineTo(bx2 + 4, by - 10); ctx.lineTo(bx2 + 42, by - 10); ctx.closePath(); ctx.stroke();
  }
  if (st.boatFlag) {
    ctx.fillStyle = '#e84f6a';
    ctx.beginPath(); ctx.moveTo(bx2, by - 78); ctx.lineTo(bx2 + 22, by - 71); ctx.lineTo(bx2, by - 64);
    ctx.closePath(); ctx.fill();
  }
}
