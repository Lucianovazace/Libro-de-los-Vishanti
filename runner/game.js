import * as THREE from 'three';

// ---------- Configuración ----------
const LANE_W = 2.6;
const LANES = [-1, 0, 1];
const START_SPEED = 14;
const MAX_SPEED = 34;
const GRAVITY = 38;
const JUMP_V = 13.5;
const SLIDE_TIME = 0.75;
const VIEW_AHEAD = 140;

import { LINES } from './chistes.js';
import { loadSkins, updateSkins, animateSkin } from './skins.js';

const pick = (a) => a[Math.floor(Math.random() * a.length)];

// ---------- Escena ----------
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
document.body.prepend(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87b8e8);
scene.fog = new THREE.Fog(0x87b8e8, 50, VIEW_AHEAD);

const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.1, 300);
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

scene.add(new THREE.HemisphereLight(0xffffff, 0x556677, 1.1));
const sun = new THREE.DirectionalLight(0xffffff, 1.6);
sun.position.set(-8, 18, 6);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 60 });
scene.add(sun, sun.target);

const mat = (color, extra = {}) => new THREE.MeshLambertMaterial({ color, ...extra });
const box = (w, h, d, m) => {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
};

// Calle con carriles
function roadTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#4a4e57'; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#d8d8d8';
  for (const x of [256 / 3, 512 / 3]) g.fillRect(x - 2, 0, 4, 128);
  g.fillStyle = '#c9a227';
  g.fillRect(0, 0, 6, 256); g.fillRect(250, 0, 6, 256);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1, 40);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const roadTex = roadTexture();
const road = new THREE.Mesh(new THREE.PlaneGeometry(LANE_W * 3 + 0.6, 400), new THREE.MeshLambertMaterial({ map: roadTex }));
road.rotation.x = -Math.PI / 2;
road.receiveShadow = true;
scene.add(road);
const sidewalk = new THREE.Mesh(new THREE.PlaneGeometry(60, 400), mat(0xb9b2a5));
sidewalk.rotation.x = -Math.PI / 2;
sidewalk.position.y = -0.02;
sidewalk.receiveShadow = true;
scene.add(sidewalk);

// Edificios recicables
const BUILDING_COLORS = [0xe76f51, 0xf4a261, 0xe9c46a, 0x2a9d8f, 0x8ab17d, 0xb56576, 0x6d597a, 0xf2cc8f];
const buildings = [];
for (let i = 0; i < 28; i++) {
  const side = i % 2 ? 1 : -1;
  const h = 6 + Math.random() * 14;
  const b = box(6, h, 8, mat(pick(BUILDING_COLORS)));
  b.position.set(side * (LANE_W * 1.5 + 6), h / 2, -Math.floor(i / 2) * 10);
  scene.add(b);
  buildings.push(b);
}

// ---------- Personajes ----------
function makeLabel(text, bg, fg) {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, 128, 64);
  g.fillStyle = fg; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, 64, 34);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeCharacter({ shirt, pants, skin, hat, backLabel }) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const torso = box(0.75, 0.85, 0.42, mat(shirt));
  torso.position.y = 1.25;
  body.add(torso);
  if (backLabel) {
    const label = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.31), new THREE.MeshBasicMaterial({ map: backLabel }));
    label.position.set(0, 1.35, 0.215);
    body.add(label);
  }
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), mat(skin));
  head.position.y = 1.95;
  head.castShadow = true;
  body.add(head);
  body.add(hat);
  const legs = [];
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(s * 0.2, 0.85, 0);
    const leg = box(0.26, 0.85, 0.28, mat(pants));
    leg.position.y = -0.42;
    pivot.add(leg);
    body.add(pivot);
    legs.push(pivot);
  }
  const arms = [];
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(s * 0.5, 1.6, 0);
    const arm = box(0.2, 0.7, 0.22, mat(shirt));
    arm.position.y = -0.33;
    pivot.add(arm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), mat(skin));
    hand.position.y = -0.72;
    pivot.add(hand);
    body.add(pivot);
    arms.push(pivot);
  }
  root.userData = { body, legs, arms };
  return root;
}

function animateRun(ch, t, speed, airborne, sliding) {
  if (animateSkin(ch, speed, airborne, sliding)) return;
  const { body, legs, arms } = ch.userData;
  const swing = airborne ? 0.6 : Math.sin(t * speed * 0.9) * 0.9;
  legs[0].rotation.x = swing; legs[1].rotation.x = -swing;
  arms[0].rotation.x = -swing * 0.8; arms[1].rotation.x = swing * 0.8;
  body.rotation.x = sliding ? 1.2 : 0;
  body.position.y = sliding ? 0.25 : airborne ? 0 : Math.abs(Math.sin(t * speed * 0.9)) * 0.08;
}

// Chuy: camisa roja, gorra
const capRunner = new THREE.Group();
const capTop = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x2a9d8f));
const capBrim = box(0.36, 0.05, 0.3, mat(0x2a9d8f));
capTop.position.y = 2.02; capBrim.position.set(0, 2.03, -0.3);
capRunner.add(capTop, capBrim);
const runner = makeCharacter({ shirt: 0xd62828, pants: 0x264653, skin: 0xb07650, hat: capRunner });

scene.add(runner);

// Agente: uniforme azul, gorra, "ICE" en la espalda
const capAgent = new THREE.Group();
const capA = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.16, 16), mat(0x10182a));
const brimA = box(0.4, 0.04, 0.26, mat(0x10182a));
capA.position.y = 2.16; brimA.position.set(0, 2.1, -0.28);
capAgent.add(capA, brimA);
const agent = makeCharacter({ shirt: 0x1d3557, pants: 0x10182a, skin: 0xf1c6a8, hat: capAgent, backLabel: makeLabel('ICE', '#1d3557', '#ffd23f') });
// La etiqueta va en +z del cuerpo y el agente mira a -z sin rotar: así la cámara ve su espalda.
scene.add(agent);

// ---------- Obstáculos y tacos ----------
const obstacleMats = {
  low: mat(0xf77f00),
  stripe: mat(0xffffff),
  high: mat(0xe63946),
  post: mat(0x555555),
  van: mat(0xf1faee),
  vanStripe: mat(0x457b9d),
  window: mat(0x1d3557),
};

function makeObstacle(type, lane) {
  const g = new THREE.Group();
  g.position.x = lane * LANE_W;
  let hit; // caja de colisión relativa: [minY, maxY, halfDepth]
  if (type === 'low') {
    const b = box(LANE_W * 0.85, 0.8, 0.4, obstacleMats.low);
    b.position.y = 0.4;
    const s = box(LANE_W * 0.86, 0.16, 0.42, obstacleMats.stripe);
    s.position.y = 0.55;
    g.add(b, s);
    hit = [0, 0.8, 0.25];
  } else if (type === 'high') {
    const bar = box(LANE_W * 0.9, 0.5, 0.3, obstacleMats.high);
    bar.position.y = 1.55;
    g.add(bar);
    for (const s of [-1, 1]) {
      const p = box(0.12, 1.8, 0.12, obstacleMats.post);
      p.position.set(s * LANE_W * 0.42, 0.9, 0);
      g.add(p);
    }
    hit = [1.1, 1.8, 0.2];
  } else {
    const len = 7;
    const v = box(LANE_W * 0.82, 2.6, len, obstacleMats.van);
    v.position.y = 1.5;
    const st = box(LANE_W * 0.83, 0.3, len + 0.02, obstacleMats.vanStripe);
    st.position.y = 1.3;
    const w = box(LANE_W * 0.7, 0.8, 0.05, obstacleMats.window);
    w.position.set(0, 2.2, len / 2 + 0.01);
    g.add(v, st, w);
    for (const zz of [-len / 2 + 1.2, len / 2 - 1.2]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, LANE_W * 0.86, 12), obstacleMats.post);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(0, 0.35, zz);
      g.add(wheel);
    }
    hit = [0, 2.8, len / 2];
  }
  g.userData = { type, lane, hit, done: false };
  scene.add(g);
  return g;
}

const tacoGeo = {
  shell: new THREE.CylinderGeometry(0.42, 0.42, 0.22, 16, 1, false, 0, Math.PI),
  fill: new THREE.CylinderGeometry(0.36, 0.36, 0.16, 16, 1, false, 0, Math.PI),
};
const tacoMats = { shell: mat(0xf4c95d), fill: mat(0x7cb518), meat: mat(0x9c4a1a) };
function makeTaco(lane, y, z) {
  const g = new THREE.Group();
  const shell = new THREE.Mesh(tacoGeo.shell, tacoMats.shell);
  shell.rotation.x = Math.PI / 2;
  const fill = new THREE.Mesh(tacoGeo.fill, tacoMats.fill);
  fill.rotation.x = Math.PI / 2;
  fill.position.y = 0.06;
  const meat = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 4), tacoMats.meat);
  meat.position.set(0.1, 0.25, 0);
  g.add(shell, fill, meat);
  g.position.set(lane * LANE_W, y, z);
  g.userData = { lane, taken: false };
  scene.add(g);
  return g;
}

// ---------- Azar con semilla (mismo mundo para los dos jugadores) ----------
function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
let rng = Math.random;
const rpick = (a) => a[Math.floor(rng() * a.length)];

// ---------- Estado ----------
// mode: 'solo' o 'mp'. En 'mp', myRole es 'runner' o 'agent'.
let mode = 'solo';
let myRole = 'runner';
let obstacles = [], tacos = [];
let state = 'menu'; // menu | countdown | play | over
let roundTime, tacoCount, gap, nextSpawnZ, rowIndex, tacoId, lastCloseTalk, wasClose;
let introT = 0, agentRel = 2.4;

function newBody(z) {
  return { lane: 0, x: 0, y: 0, vy: 0, slide: 0, z, stumbleT: 0, invuln: 0, burst: 0, dist: 0 };
}
let me = newBody(0);            // el personaje que controlo
let other = newBody(0);         // el otro personaje (red) en multijugador
let otherNet = null;            // último estado recibido

const MP_START_GAP = 18;        // metros de ventaja inicial de Chuy
const MP_ESCAPE = 45;           // si Chuy se aleja esto, escapa
const AGENT_MULT = 1.05;        // el agente corre un poco más rápido

function baseSpeed() { return Math.min(MAX_SPEED, START_SPEED + roundTime * 0.35); }

function clearWorld() {
  for (const o of obstacles) scene.remove(o);
  for (const t of tacos) scene.remove(t);
  obstacles = []; tacos = [];
}

function reset(seed) {
  clearWorld();
  rng = seed == null ? Math.random : mulberry32(seed);
  roundTime = 0; tacoCount = 0;
  gap = 0.45;
  nextSpawnZ = -30; rowIndex = 0; tacoId = 0;
  lastCloseTalk = 0; wasClose = true;
  if (mode === 'mp') {
    const runnerZ = 0, agentZ = MP_START_GAP;
    me = newBody(myRole === 'runner' ? runnerZ : agentZ);
    other = newBody(myRole === 'runner' ? agentZ : runnerZ);
    otherNet = null;
  } else {
    me = newBody(0);
  }
  buildings.forEach((b, i) => { b.position.z = me.z - Math.floor(i / 2) * 10; });
}

// ---------- Generación ----------
function spawnRow(z) {
  const r = rng();
  const free = rpick(LANES);
  const others = LANES.filter((l) => l !== free);
  if (r < 0.3) {
    makeObstaclePush(rpick(['low', 'high', 'van']), rpick(others), z);
    tacoLine(free, z, 5);
  } else if (r < 0.65) {
    for (const l of others) makeObstaclePush(rpick(['low', 'high', 'van', 'van']), l, z);
    tacoLine(free, z, 4);
  } else if (r < 0.85) {
    const t = rpick(['low', 'high']);
    for (const l of LANES) makeObstaclePush(t, l, z);
    if (t === 'low') tacoArc(free, z);
  } else {
    makeObstaclePush('van', free, z - 3);
    tacoLine(rpick(others), z, 6);
  }
}
function makeObstaclePush(type, lane, z) {
  const o = makeObstacle(type, lane);
  o.position.z = z;
  obstacles.push(o);
}
function addTaco(lane, y, z) {
  const t = makeTaco(lane, y, z);
  t.userData.id = tacoId++;
  tacos.push(t);
}
function tacoLine(lane, z, n) {
  for (let i = 0; i < n; i++) addTaco(lane, 0.8, z + 4 - i * 2);
}
function tacoArc(lane, z) {
  for (let i = -2; i <= 2; i++) addTaco(lane, 0.9 + (4 - i * i) * 0.55, z + i * 1.6);
}
function ensureWorld(frontZ) {
  while (nextSpawnZ > frontZ - VIEW_AHEAD) {
    spawnRow(nextSpawnZ);
    rowIndex++;
    // La separación depende sólo del número de fila, para que ambos generen lo mismo.
    nextSpawnZ -= 18 + rng() * 8 + Math.min(10, rowIndex * 0.12);
  }
}
function cleanupWorld(rearZ) {
  obstacles = obstacles.filter((o) => {
    if (o.position.z > rearZ + 15) { scene.remove(o); return false; }
    return true;
  });
  tacos = tacos.filter((tc) => {
    if (tc.position.z > rearZ + 15 || tc.userData.taken) { scene.remove(tc); return false; }
    return true;
  });
}

// ---------- Diálogos ----------
const bubbles = { runner: document.getElementById('bubbleRunner'), agent: document.getElementById('bubbleAgent') };
const bubbleTimers = {};
let talkCooldown = 0;
function say(who, text, ms = 2600, share = true) {
  const el = bubbles[who];
  el.querySelector('span').textContent = text;
  el.classList.add('show');
  clearTimeout(bubbleTimers[who]);
  bubbleTimers[who] = setTimeout(() => el.classList.remove('show'), ms);
  if (share && mode === 'mp') send({ t: 'say', who, text, ms });
}
function talk(kind, force = false) {
  if (!force && talkCooldown > 0) return;
  const [who, text] = pick(LINES[kind]);
  say(who, text);
  talkCooldown = 4;
}
function hideBubbles() {
  for (const k in bubbles) bubbles[k].classList.remove('show');
}

// ---------- Controles ----------
function playing() { return state === 'play'; }
function move(dir) {
  if (!playing()) return;
  const target = me.lane + dir;
  if (target < -1 || target > 1) return;
  const blocked = obstacles.some((o) => {
    const d = o.userData;
    return d.type === 'van' && d.lane === target && Math.abs(o.position.z - me.z) < d.hit[2] + 0.4;
  });
  if (blocked) { stumble(0.25); return; }
  me.lane = target;
}
function jump() {
  if (!playing() || me.y > 0.01) return;
  me.vy = JUMP_V;
  me.slide = 0;
  if (myRole === 'runner' && Math.random() < 0.15) talk('jump');
}
function slide() {
  if (!playing()) return;
  if (me.y > 0.01) me.vy = -JUMP_V * 1.2;
  me.slide = SLIDE_TIME;
  if (myRole === 'runner' && Math.random() < 0.1) talk('slide');
}
addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return;
  const k = e.key.toLowerCase();
  if (['arrowleft', 'a'].includes(k)) move(-1);
  else if (['arrowright', 'd'].includes(k)) move(1);
  else if (['arrowup', 'w', ' '].includes(k)) jump();
  else if (['arrowdown', 's'].includes(k)) slide();
  else if (k === 'enter' && state === 'menu' && !$('start').classList.contains('hidden')) startSolo();
  else return;
  e.preventDefault();
});
let touch0 = null;
addEventListener('touchstart', (e) => { touch0 = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }, { passive: true });
addEventListener('touchmove', (e) => {
  if (!touch0) return;
  const dx = e.touches[0].clientX - touch0.x, dy = e.touches[0].clientY - touch0.y;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 28) return;
  if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 1 : -1);
  else if (dy < 0) jump(); else slide();
  touch0 = null;
}, { passive: true });

// ---------- Pantallas ----------
const $ = (id) => document.getElementById(id);
const ui = {
  score: $('score'), tacos: $('tacos'), chase: $('chaseFill'), chaseLabel: $('chaseLabel'),
  overTitle: $('overTitle'), overText: $('overText'), countdown: $('countdown'), roleTag: $('roleTag'),
};
const SCREENS = ['start', 'mpMenu', 'lobby', 'over'];
function show(id) {
  for (const s of SCREENS) $(s).classList.toggle('hidden', s !== id);
}

$('playBtn').onclick = startSolo;
$('againBtn').onclick = () => (mode === 'mp' ? requestRematch() : startSolo());
$('mpBtn').onclick = () => { $('mpError').textContent = ''; show('mpMenu'); };
$('mpBack').onclick = () => show('start');
$('hostBtn').onclick = hostRoom;
$('joinBtn').onclick = () => joinRoom($('joinCode').value);
$('joinCode').addEventListener('keydown', (e) => { if (e.key === 'Enter') joinRoom($('joinCode').value); });
$('lobbyLeave').onclick = leaveMp;
$('overLeave').onclick = leaveMp;
$('roleRunner').onclick = () => setHostRole('runner');
$('roleAgent').onclick = () => setHostRole('agent');
$('goBtn').onclick = () => hostStartRound();
$('copyLink').onclick = async () => {
  try { await navigator.clipboard.writeText(roomLink()); $('copyLink').textContent = '¡Copiado!'; }
  catch { $('copyLink').textContent = roomLink(); }
  setTimeout(() => { $('copyLink').textContent = 'Copiar link'; }, 2500);
};

// ---------- Modo solo ----------
function startSolo() {
  mode = 'solo'; myRole = 'runner';
  reset(null);
  beginRound(0);
}

let countdownTimer = null;
function beginRound(countdownSecs) {
  clearInterval(countdownTimer);
  show(null);
  hideBubbles();
  talkCooldown = 5;
  introT = mode === 'solo' ? 2.5 : 0;
  agentRel = 2.4;
  ui.roleTag.textContent = mode === 'mp' ? (myRole === 'runner' ? 'Sos Chuy 🏃' : 'Sos el agente 👮') : '';
  ui.chaseLabel.textContent = mode === 'mp' ? 'Distancia entre los dos' : 'Distancia con el agente';
  ui.tacos.classList.toggle('hidden', mode === 'mp' && myRole === 'agent');
  ensureWorld(Math.min(me.z, other.z));
  if (countdownSecs > 0) {
    state = 'countdown';
    let n = countdownSecs;
    ui.countdown.textContent = n;
    ui.countdown.classList.remove('hidden');
    countdownTimer = setInterval(() => {
      n--;
      if (n > 0) { ui.countdown.textContent = n; return; }
      clearInterval(countdownTimer);
      ui.countdown.classList.add('hidden');
      goPlay();
    }, 1000);
  } else goPlay();
}
function goPlay() {
  state = 'play';
  if (mode === 'solo' || isHost) {
    say('agent', LINES.start[0][1], 2200);
    setTimeout(() => state === 'play' && say('runner', LINES.start[1][1], 2600), 900);
  }
}

function stumble(amount) {
  if (me.invuln > 0) return;
  me.invuln = 1.0;
  if (mode === 'solo') {
    gap -= amount;
    if (gap <= 0) { endSolo(); return; }
    talk('stumble', true);
  } else {
    me.stumbleT = 1.2;
    if (myRole === 'runner') talk('stumble', true);
    else talk('escape', true);
  }
}

function endSolo() {
  state = 'over';
  gap = 0;
  hideBubbles();
  const d = Math.floor(me.dist);
  const best = Math.max(+localStorage.getItem('runner-best') || 0, d);
  localStorage.setItem('runner-best', best);
  ui.overTitle.textContent = '¡Te agarraron!';
  ui.overText.innerHTML = `${pick(LINES.caught)}<br><br><b>${d} m</b> · 🌮 ${tacoCount} · Récord: ${best} m`;
  $('againBtn').textContent = 'Otra vez';
  $('againBtn').disabled = false;
  $('overLeave').classList.add('hidden');
  setTimeout(() => show('over'), 700);
}

// ---------- Física de un personaje ----------
function stepBody(b, dt, mult) {
  b.invuln = Math.max(0, b.invuln - dt);
  b.stumbleT = Math.max(0, b.stumbleT - dt);
  b.burst = Math.max(0, b.burst - dt);
  const stumbleMult = b.stumbleT > 0 ? 0.55 + 0.45 * (1 - b.stumbleT / 1.2) : 1;
  const v = baseSpeed() * mult * stumbleMult * (b.burst > 0 ? 1.25 : 1);
  b.z -= v * dt;
  b.dist += v * dt * 0.5;
  b.x += (b.lane * LANE_W - b.x) * Math.min(1, dt * 14);
  b.vy -= GRAVITY * dt;
  b.y = Math.max(0, b.y + b.vy * dt);
  if (b.y === 0) b.vy = 0;
  b.slide = Math.max(0, b.slide - dt);
  return v;
}

function collide(b) {
  const top = b.y + (b.slide > 0 ? 0.9 : 2.0);
  for (const o of obstacles) {
    const d = o.userData;
    if (d.done || Math.abs(o.position.x - b.x) > LANE_W * 0.55) continue;
    if (Math.abs(o.position.z - b.z) > d.hit[2] + 0.3) continue;
    if (b.y < d.hit[1] && top > d.hit[0]) {
      d.done = true; // en multijugador cada uno tiene su propia copia del mundo
      stumble(d.type === 'van' ? 0.6 : 0.45);
      if (!playing()) return;
    }
  }
}

function collectTacos(b) {
  for (const tc of tacos) {
    if (tc.userData.taken) continue;
    if (Math.abs(tc.position.z - b.z) < 0.9 && Math.abs(tc.position.x - b.x) < 1 &&
        Math.abs(tc.position.y - (b.y + 1)) < 1.3) {
      tc.userData.taken = true;
      tc.visible = false;
      tacoCount++;
      b.burst = 0.12;
      if (mode === 'mp') send({ t: 'taco', id: tc.userData.id });
      if (tacoCount % 12 === 0 || (tacoCount > 3 && Math.random() < 0.08)) talk('taco');
    }
  }
}

// ---------- Bucle ----------
function runnerBody() { return mode === 'solo' || myRole === 'runner' ? me : other; }
function agentBody() { return mode === 'mp' && myRole === 'agent' ? me : other; }

function update(dt, t) {
  talkCooldown -= dt;
  if (state === 'play') {
    roundTime += dt;
    if (mode === 'solo') {
      stepBody(me, dt, 1);
      gap = Math.min(1, gap + dt * 0.035);
      const close = gap < 0.3;
      if (close && !wasClose && t - lastCloseTalk > 6) { talk('close', true); lastCloseTalk = t; }
      if (!close && wasClose && gap > 0.75) { talk('escape'); wasClose = false; }
      if (close) wasClose = true;
    } else {
      stepBody(me, dt, myRole === 'agent' ? AGENT_MULT : 1);
      updateRemote(dt);
      if (myRole === 'agent' && Math.abs(me.x - other.x) > 1.4) {
        // No puede pasarlo por el costado: se queda pegado detrás
        me.z = Math.max(me.z, other.z + 1.0);
      }
      sendState(t);
      if (isHost) checkMpEnd(t);
    }
    collide(me);
    if (playing() && myRole === 'runner') collectTacos(me);
    ensureWorld(Math.min(me.z, mode === 'mp' ? other.z : me.z));
    cleanupWorld(Math.max(me.z, mode === 'mp' ? other.z : me.z));
    for (const b of buildings) if (b.position.z > Math.max(me.z, mode === 'mp' ? other.z : me.z) + 20) b.position.z -= 140;
  } else if (mode === 'mp' && state !== 'menu') {
    updateRemote(dt);
  }

  // Personajes en pantalla
  const R = runnerBody(), A = agentBody();
  const speedNow = state === 'play' ? baseSpeed() : 8;
  runner.position.set(R.x, R.y, R.z);
  runner.rotation.z = (R.x - R.lane * LANE_W) * 0.08;
  runner.visible = state === 'menu' || R.invuln <= 0 || Math.floor(t * 12) % 2 === 0;
  animateRun(runner, t, speedNow, R.y > 0.05, R.slide > 0);

  if (mode === 'solo') {
    introT = Math.max(0, introT - dt);
    const target = state === 'over' ? 0.9 : introT > 0 ? 2.4 : 1.2 + gap * 12;
    agentRel += (target - agentRel) * Math.min(1, dt * 3);
    const ax = me.x + (state === 'play' && introT > 0 ? (me.x > 0 ? -1.3 : 1.3) : 0);
    agent.position.x += (ax - agent.position.x) * Math.min(1, dt * (state === 'over' ? 8 : 3));
    agent.position.z = me.z + agentRel;
    agent.position.y = 0;
    animateRun(agent, t, state === 'over' ? 2 : speedNow * 0.95, false, false);
  } else {
    agent.position.set(A.x, A.y, A.z);
    agent.visible = A.invuln <= 0 || Math.floor(t * 12) % 2 === 0;
    animateRun(agent, t, state === 'over' ? 2 : speedNow, A.y > 0.05, A.slide > 0);
  }

  for (const tc of tacos) tc.rotation.y = t * 3;

  road.position.z = me.z - 120;
  sidewalk.position.z = me.z - 120;
  roadTex.offset.y = me.z / 10;

  camera.position.set(me.x * 0.6, 4.2 + me.y * 0.3, me.z + 7.5);
  camera.lookAt(me.x * 0.7, 1.4, me.z - 6);
  sun.position.set(me.x - 8, 18, me.z + 6);
  sun.target.position.set(me.x, 0, me.z - 4);

  if (mode === 'solo') {
    ui.score.textContent = `${Math.floor(me.dist)} m`;
    ui.chase.style.width = `${Math.round((1 - gap) * 100)}%`;
  } else {
    const d = Math.max(0, A.z - R.z);
    ui.score.textContent = `${Math.floor(roundTime || 0)} s · ${Math.floor(d)} m`;
    ui.chase.style.width = `${Math.round(Math.max(0, Math.min(1, 1 - d / MP_ESCAPE)) * 100)}%`;
  }
  ui.tacos.textContent = `🌮 ${tacoCount}`;
}

// ================= MULTIJUGADOR =================
// Conexión directa entre navegadores con PeerJS (WebRTC). El servidor público de PeerJS
// sólo sirve para que los dos se encuentren; el juego viaja de navegador a navegador.
const params = new URLSearchParams(location.search);
const PEER_PREFIX = 'lagranhuida-';
let peer = null, conn = null, isHost = false, roomCode = '', hostRole = 'runner';
let lastSend = 0, mpSeed = 0, lastRecv = 0, lastPing = 0;

function loadPeerJs() {
  if (window.Peer) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js';
    s.onload = resolve;
    s.onerror = () => reject(new Error('No se pudo cargar PeerJS'));
    document.head.appendChild(s);
  });
}
function peerOptions() {
  // ?peerhost=localhost:9000 permite usar un servidor propio (pruebas).
  const h = params.get('peerhost');
  if (!h) return {};
  const [host, port] = h.split(':');
  return { host, port: +port || 9000, path: '/', secure: false };
}
function makeCode() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  return Array.from({ length: 5 }, () => A[Math.floor(Math.random() * A.length)]).join('');
}
function roomLink() {
  const u = new URL(location.href);
  u.search = '';
  u.searchParams.set('sala', roomCode);
  if (params.get('peerhost')) u.searchParams.set('peerhost', params.get('peerhost'));
  return u.toString();
}
function send(msg) {
  if (conn && conn.open) conn.send(msg);
}

async function hostRoom() {
  try { await loadPeerJs(); } catch (e) { $('mpError').textContent = e.message; return; }
  isHost = true;
  roomCode = makeCode();
  $('lobbyTitle').textContent = 'Tu sala';
  $('lobbyCode').textContent = roomCode;
  $('lobbyCodeWrap').classList.remove('hidden');
  $('roleWrap').classList.remove('hidden');
  $('goBtn').classList.remove('hidden');
  $('goBtn').disabled = true;
  $('lobbyStatus').textContent = 'Conectando…';
  show('lobby');
  setHostRole(hostRole);
  peer = new window.Peer(PEER_PREFIX + roomCode, peerOptions());
  peer.on('open', () => { $('lobbyStatus').textContent = 'Esperando a tu amigo…'; });
  peer.on('connection', (c) => {
    if (conn && conn.open) { c.on('open', () => { c.send({ t: 'full' }); setTimeout(() => c.close(), 500); }); return; }
    setupConn(c);
  });
  peer.on('error', (e) => {
    if (e.type === 'unavailable-id') { peer.destroy(); hostRoom(); return; }
    $('lobbyStatus').textContent = 'Error de conexión: ' + e.type;
  });
}

async function joinRoom(code) {
  code = (code || '').trim().toUpperCase();
  if (code.length < 4) { $('mpError').textContent = 'Escribí el código de la sala.'; return; }
  try { await loadPeerJs(); } catch (e) { $('mpError').textContent = e.message; return; }
  isHost = false;
  roomCode = code;
  $('lobbyTitle').textContent = 'Sala ' + code;
  $('lobbyCodeWrap').classList.add('hidden');
  $('roleWrap').classList.add('hidden');
  $('goBtn').classList.add('hidden');
  $('lobbyStatus').textContent = 'Conectando…';
  show('lobby');
  peer = new window.Peer(undefined, peerOptions());
  peer.on('open', () => setupConn(peer.connect(PEER_PREFIX + code, { reliable: true })));
  peer.on('error', (e) => {
    if (e.type === 'peer-unavailable') {
      $('mpError').textContent = 'No encontré esa sala. Revisá el código.';
      cleanupPeer(); show('mpMenu');
    } else $('lobbyStatus').textContent = 'Error de conexión: ' + e.type;
  });
}

function setupConn(c) {
  conn = c;
  conn.on('open', () => {
    lastRecv = performance.now();
    if (isHost) {
      $('lobbyStatus').textContent = '¡Tu amigo entró! Elegí tu personaje y empezá.';
      $('goBtn').disabled = false;
      send({ t: 'role', hostRole });
    } else {
      $('lobbyStatus').textContent = 'Conectado. Esperando que el anfitrión empiece…';
    }
  });
  conn.on('data', onData);
  conn.on('close', onDisconnect);
  conn.on('error', onDisconnect);
}

function setHostRole(r) {
  hostRole = r;
  $('roleRunner').className = r === 'runner' ? 'sel' : 'alt';
  $('roleAgent').className = r === 'agent' ? 'sel' : 'alt';
  if (isHost) send({ t: 'role', hostRole });
}

function hostStartRound() {
  mpSeed = Math.floor(Math.random() * 2 ** 31);
  send({ t: 'start', seed: mpSeed, hostRole });
  startMpRound(mpSeed, hostRole === 'runner' ? 'runner' : 'agent');
}

function startMpRound(seed, role) {
  mode = 'mp';
  myRole = role;
  reset(seed);
  beginRound(3);
}

function requestRematch() {
  if (!isHost) return;
  setHostRole(hostRole === 'runner' ? 'agent' : 'runner'); // cambian de rol
  hostStartRound();
}

function sendState(t) {
  if (t - lastSend < 0.05) return;
  lastSend = t;
  send({ t: 's', z: me.z, x: me.x, y: me.y, l: me.lane, sl: me.slide, iv: me.invuln, rt: roundTime });
}

// Latido: si el otro deja de mandar datos 15 segundos, se cortó.
function heartbeat(now) {
  if (!conn || !conn.open) return;
  if (now - lastPing > 1000) { lastPing = now; send({ t: 'p' }); }
  if (now - lastRecv > 15000) onDisconnect();
}

function updateRemote(dt) {
  if (!otherNet) {
    // Aún sin datos: avanza a la misma velocidad base.
    if (state === 'play') other.z -= baseSpeed() * dt;
    return;
  }
  // Extrapola con la velocidad medida y suaviza.
  const since = (performance.now() - otherNet.at) / 1000;
  const zTarget = otherNet.z + otherNet.vz * Math.min(since, 0.25);
  other.z += (zTarget - other.z) * Math.min(1, dt * 12);
  other.x += (otherNet.x - other.x) * Math.min(1, dt * 14);
  other.y = otherNet.y;
  other.lane = otherNet.l;
  other.slide = otherNet.sl;
  other.invuln = otherNet.iv;
}

function onData(m) {
  lastRecv = performance.now();
  switch (m.t) {
    case 'role':
      hostRole = m.hostRole;
      if (!isHost) $('lobbyStatus').textContent = `Conectado. Vas a ser ${m.hostRole === 'runner' ? 'el agente 👮' : 'Chuy 🏃'}. Esperando que el anfitrión empiece…`;
      break;
    case 'start':
      startMpRound(m.seed, m.hostRole === 'runner' ? 'agent' : 'runner');
      break;
    case 's': {
      const now = performance.now();
      let vz = -baseSpeed();
      if (otherNet && now > otherNet.at) vz = (m.z - otherNet.z) / ((now - otherNet.at) / 1000);
      if (!isFinite(vz) || Math.abs(vz) > MAX_SPEED * 2) vz = otherNet ? otherNet.vz : -baseSpeed();
      otherNet = { ...m, at: now, vz };
      break;
    }
    case 'say':
      say(m.who, m.text, m.ms, false);
      break;
    case 'taco': {
      const tc = tacos.find((x) => x.userData.id === m.id);
      if (tc) { tc.userData.taken = true; tc.visible = false; }
      break;
    }
    case 'end':
      endMp(m.winner, m.time, m.tacos);
      break;
    case 'full':
      $('mpError').textContent = 'Esa sala ya tiene dos jugadores.';
      cleanupPeer(); show('mpMenu');
      break;
  }
}

// El anfitrión decide cuándo termina la ronda (para que ambos vean lo mismo).
function checkMpEnd(t) {
  const R = runnerBody(), A = agentBody();
  if (!otherNet && roundTime < 1) return;
  const d = A.z - R.z;
  let winner = null;
  if (d < 1.2 && Math.abs(A.x - R.x) < 1.4) winner = 'agent';
  else if (d > MP_ESCAPE) winner = 'runner';
  else {
    if (d < 5 && t - lastCloseTalk > 7) { talk('close', true); lastCloseTalk = t; }
  }
  if (winner) {
    const tc = myRole === 'runner' ? tacoCount : null;
    send({ t: 'end', winner, time: roundTime, tacos: tc });
    endMp(winner, roundTime, tc);
  }
}

function endMp(winner, time, tacosFromHost) {
  if (state === 'over') return;
  state = 'over';
  hideBubbles();
  const iWon = winner === myRole;
  const tacosShown = myRole === 'runner' ? tacoCount : tacosFromHost;
  ui.overTitle.textContent = iWon ? '¡Ganaste!' : '¡Perdiste!';
  const how = winner === 'agent'
    ? `El agente alcanzó a Chuy a los ${Math.floor(time)} s.<br>${pick(LINES.caught)}`
    : `Chuy se escapó a los ${Math.floor(time)} s. Johnson va a tener que explicarle a su jefe.`;
  ui.overText.innerHTML = how + (tacosShown != null ? `<br><br>🌮 ${tacosShown}` : '');
  $('againBtn').textContent = isHost ? 'Revancha (cambian roles)' : 'Esperando revancha…';
  $('againBtn').disabled = !isHost;
  $('overLeave').classList.remove('hidden');
  setTimeout(() => show('over'), 700);
}

function onDisconnect() {
  if (!conn) return; // ya salimos nosotros
  cleanupPeer();
  state = 'menu';
  ui.countdown.classList.add('hidden');
  hideBubbles();
  mode = 'solo';
  ui.roleTag.textContent = '';
  $('mpError').textContent = 'Se cortó la conexión con tu amigo.';
  show('mpMenu');
}

function cleanupPeer() {
  clearInterval(countdownTimer);
  const c = conn, p = peer;
  conn = null; peer = null; otherNet = null;
  try { c && c.close(); } catch {}
  try { p && p.destroy(); } catch {}
}

function leaveMp() {
  cleanupPeer();
  mode = 'solo';
  state = 'menu';
  ui.roleTag.textContent = '';
  ui.tacos.classList.remove('hidden');
  show('start');
}

// Si llegaron con un link de sala, entran directo.
if (params.get('sala')) {
  $('joinCode').value = params.get('sala');
  joinRoom(params.get('sala'));
}

// ---------- Arranque ----------
reset(null);
agent.position.set(0, 0, me.z + agentRel);
let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(dt, now / 1000);
  updateSkins(dt);
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
loadSkins(runner, agent);
// Con setInterval (y no en el bucle de dibujo) el latido sigue aunque la pestaña quede en segundo plano.
setInterval(() => heartbeat(performance.now()), 1000);

// Para pruebas automáticas
window.__runner = {
  get state() { return state; }, get mode() { return mode; }, get role() { return myRole; },
  get distance() { return me.dist; }, get tacos() { return tacoCount; }, get gap() { return gap; },
  get bodies() { return { me: { ...me }, other: { ...other } }; }, get roundTime() { return roundTime; },
  get obstacleCount() { return obstacles.length; }, get rowIndex() { return rowIndex; },
  start: startSolo, move, jump, slide,
};
