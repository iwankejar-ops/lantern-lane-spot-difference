import { W, H, THEMES, BASE, LEVELS, paint } from './scenes.js';

const $ = id => document.getElementById(id);
const cvA = $('cv-a'), cvB = $('cv-b');
const ctxA = cvA.getContext('2d'), ctxB = cvB.getContext('2d');

const game = {
  level: 0, found: new Set(), misses: 0, score: 0, hints: 3,
  startedAt: 0, elapsed: 0, timer: null, done: false, sound: true,
  pulses: [], crosses: [], hintSpot: null,
};

function states() {
  const lv = LEVELS[game.level];
  const a = { ...BASE };
  const b = { ...BASE };
  for (const d of lv.diffs) b[d.key] = d.to;
  return { a, b, lv };
}

function draw() {
  const { a, b, lv } = states();
  const theme = THEMES[lv.theme];
  paint(ctxA, theme, a);
  paint(ctxB, theme, b);
  const now = performance.now();
  for (const i of game.found) {
    const d = lv.diffs[i];
    ring(ctxA, d.ax ?? d.x, d.ay ?? d.y, d.r, '#57d977');
    ring(ctxB, d.x, d.y, d.r, '#57d977');
  }
  game.pulses = game.pulses.filter(p => now - p.t < 650);
  for (const p of game.pulses) {
    const k = (now - p.t) / 650;
    ring(p.ctx, p.x, p.y, p.r + k * 26, `rgba(87,217,119,${1 - k})`);
  }
  game.crosses = game.crosses.filter(c => now - c.t < 700);
  for (const c of game.crosses) {
    const k = 1 - (now - c.t) / 700;
    c.ctx.strokeStyle = `rgba(255,92,92,${k})`;
    c.ctx.lineWidth = 5; c.ctx.lineCap = 'round';
    c.ctx.beginPath();
    c.ctx.moveTo(c.x - 13, c.y - 13); c.ctx.lineTo(c.x + 13, c.y + 13);
    c.ctx.moveTo(c.x + 13, c.y - 13); c.ctx.lineTo(c.x - 13, c.y + 13);
    c.ctx.stroke();
  }
  if (game.hintSpot && now - game.hintSpot.t < 1600) {
    const s = game.hintSpot;
    const wob = Math.sin((now - s.t) / 130) * 5;
    ring(ctxA, s.ax ?? s.x, s.ay ?? s.y, s.r + wob, '#ffd166');
    ring(ctxB, s.x, s.y, s.r + wob, '#ffd166');
  } else game.hintSpot = null;
  if (game.pulses.length || game.crosses.length || game.hintSpot) requestAnimationFrame(draw);
}

function ring(ctx, x, y, r, color) {
  ctx.strokeStyle = color; ctx.lineWidth = 4;
  ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 5;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(x, y, r - 4, 0, 7); ctx.stroke();
}

function ui() {
  const lv = LEVELS[game.level];
  $('ui-level').textContent = `${game.level + 1} / ${LEVELS.length} · ${THEMES[lv.theme].name}`;
  $('ui-found').textContent = `${game.found.size} of ${lv.diffs.length}`;
  $('ui-remain').textContent = lv.diffs.length - game.found.size;
  $('ui-score').textContent = game.score;
  $('ui-miss').textContent = game.misses;
  $('ui-hints').textContent = game.hints;
  $('btn-hint').disabled = game.hints <= 0 || game.done;
  const dots = $('dots');
  dots.innerHTML = '';
  LEVELS.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dot' + (i < game.level ? ' done' : i === game.level ? ' on' : '');
    dots.appendChild(d);
  });
}

function fmtTime(s) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function tick() {
  if (game.done) return;
  game.elapsed = Math.floor((performance.now() - game.startedAt) / 1000);
  $('ui-time').textContent = fmtTime(game.elapsed);
}

let toastTimer = null;
function toast(msg) {
  const el = $('toast');
  el.textContent = msg; el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
}

// --- tiny synth: chime, thud, fanfare. No audio files. ---
let actx = null;
function tone(freq, t0, dur, type = 'sine', gain = 0.16) {
  if (!game.sound) return;
  actx = actx || new (window.AudioContext || window.webkitAudioContext)();
  const o = actx.createOscillator(), g = actx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, actx.currentTime + t0);
  g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + t0 + dur);
  o.connect(g).connect(actx.destination);
  o.start(actx.currentTime + t0); o.stop(actx.currentTime + t0 + dur);
}
const sndFound = () => { tone(880, 0, 0.35); tone(1318, 0.09, 0.45); };
const sndMiss = () => tone(140, 0, 0.22, 'triangle', 0.2);
const sndWin = () => [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.5));

function startLevel(n, keepScore = true) {
  game.level = n;
  game.found = new Set();
  game.misses = 0;
  game.hints = 3;
  game.done = false;
  game.pulses = []; game.crosses = []; game.hintSpot = null;
  if (!keepScore) game.score = 0;
  game.startedAt = performance.now();
  game.elapsed = 0;
  $('ui-time').textContent = '0:00';
  $('overlay').hidden = true;
  clearInterval(game.timer);
  game.timer = setInterval(tick, 500);
  $('hint-text').textContent =
    `${THEMES[LEVELS[n].theme].name}: ${LEVELS[n].diffs.length} differences hide between the pictures.`;
  ui(); draw();
}

function clickPanel(ctx, ev) {
  if (game.done) return;
  const rect = ev.currentTarget.getBoundingClientRect();
  const x = (ev.clientX - rect.left) / rect.width * W;
  const y = (ev.clientY - rect.top) / rect.height * H;
  const lv = LEVELS[game.level];
  const isA = ctx === ctxA;
  let best = -1, bestDist = 1e9;
  lv.diffs.forEach((d, i) => {
    if (game.found.has(i)) return;
    const dx = x - (isA ? (d.ax ?? d.x) : d.x);
    const dy = y - (isA ? (d.ay ?? d.y) : d.y);
    const dist = Math.hypot(dx, dy);
    if (dist <= d.r + 8 && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) {
    game.found.add(best);
    const d = lv.diffs[best];
    game.pulses.push({ ctx, x: isA ? (d.ax ?? d.x) : d.x, y: isA ? (d.ay ?? d.y) : d.y, r: d.r, t: performance.now() });
    const gained = Math.max(40, 150 - game.elapsed);
    game.score += gained;
    sndFound();
    toast(`✓ ${d.label}  (+${gained})`);
    ui(); draw();
    if (game.found.size === lv.diffs.length) levelDone();
  } else {
    game.misses++;
    game.score = Math.max(0, game.score - 25);
    game.crosses.push({ ctx, x, y, t: performance.now() });
    sndMiss();
    toast('Not there — keep looking');
    ui(); draw();
  }
}

function levelDone() {
  game.done = true;
  clearInterval(game.timer);
  const bonus = Math.max(0, 300 - game.elapsed * 2) + game.hints * 50;
  game.score += bonus;
  sndWin(); ui();
  const last = game.level === LEVELS.length - 1;
  $('ov-title').textContent = last ? '🏮 Lantern Lane complete!' : 'Level complete';
  $('ov-text').textContent = last
    ? `Every difference found. Final score ${game.score}. The lane glows a little brighter tonight.`
    : `All ${LEVELS[game.level].diffs.length} found in ${fmtTime(game.elapsed)} with ${game.misses} misses. Time bonus +${bonus}.`;
  $('ov-next').textContent = last ? 'Play again' : 'Next level';
  setTimeout(() => { $('overlay').hidden = false; }, 650);
}

cvA.addEventListener('click', ev => clickPanel(ctxA, ev));
cvB.addEventListener('click', ev => clickPanel(ctxB, ev));
$('btn-hint').addEventListener('click', () => {
  if (game.hints <= 0 || game.done) return;
  const lv = LEVELS[game.level];
  const left = lv.diffs.map((d, i) => i).filter(i => !game.found.has(i));
  if (!left.length) return;
  const d = lv.diffs[left[Math.floor(Math.random() * left.length)]];
  game.hints--;
  game.score = Math.max(0, game.score - 30);
  game.hintSpot = { ...d, t: performance.now() };
  toast('Look inside the golden ring…');
  ui(); draw();
});
$('btn-restart').addEventListener('click', () => startLevel(game.level));
$('btn-sound').addEventListener('click', ev => {
  game.sound = !game.sound;
  ev.currentTarget.textContent = game.sound ? 'Sound on' : 'Sound off';
  ev.currentTarget.setAttribute('aria-pressed', String(game.sound));
});
$('ov-next').addEventListener('click', () => {
  if (game.level === LEVELS.length - 1) startLevel(0, false);
  else startLevel(game.level + 1);
});
$('ov-again').addEventListener('click', () => startLevel(game.level));

// Screenshot states for the entry dossier: ?shot=1..4 poses a real mid-game
// moment (found rings, a hint ring, a later theme, the win card) using the
// same code paths a player triggers.
const shot = new URLSearchParams(location.search).get('shot');
startLevel(0, false);
if (shot === '1') {
  [0, 2].forEach(i => game.found.add(i));
  game.score = 280; game.elapsed = 42; game.startedAt = performance.now() - 42000; $('ui-time').textContent = '0:42';
  toast('✓ The cat moved to the roof  (+140)');
  ui(); draw();
} else if (shot === '2') {
  startLevel(2); [0, 3, 5].forEach(i => game.found.add(i));
  game.score = 640; game.misses = 1; game.startedAt = performance.now() - 78000; $('ui-time').textContent = '1:18';
  game.hintSpot = { ...LEVELS[2].diffs[1], t: performance.now() };
  ui(); draw();
} else if (shot === '3') {
  startLevel(3); [0, 1, 3, 6].forEach(i => game.found.add(i));
  game.score = 1120; game.startedAt = performance.now() - 125000; $('ui-time').textContent = '2:05';
  toast('✓ Someone built a snowman  (+120)');
  ui(); draw();
} else if (shot === '4') {
  startLevel(4);
  LEVELS[4].diffs.forEach((_, i) => game.found.add(i));
  game.score = 1980; game.elapsed = 96; $('ui-time').textContent = '1:36';
  ui(); draw(); levelDone();
  $('overlay').hidden = false;
}
