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

// ---------- Chistes ----------
const LINES = {
  start: [
    ['agent', '¡Alto ahí! ¡Muéstrame tus papeles!'],
    ['runner', '¿Papeles? Traigo servilletas del taco, ¿te sirven?'],
  ],
  taco: [
    ['runner', '¡Al pastor! Esto sí es un beneficio laboral.'],
    ['runner', 'Con este taco tengo energía hasta para pagar impuestos... que ya pago, por cierto.'],
    ['runner', 'Uno más y corro hasta Canadá.'],
    ['runner', 'Johnson, ¿quieres uno? Ah no, que tú comes puro sándwich de mayonesa.'],
    ['agent', '¡Deja de comer y entrégate!'],
    ['runner', 'Doble tortilla, doble velocidad.'],
  ],
  stumble: [
    ['agent', '¡Ja! ¡Ya casi eres mío!'],
    ['runner', '¡Ay! ¿Quién deja esto en medio de la calle?'],
    ['agent', 'Mi bono depende de ti, amigo.'],
    ['runner', 'Tranquilo, Johnson, que esta calle la pavimenté yo.'],
  ],
  close: [
    ['agent', '¡Te tengo!'],
    ['runner', 'Eso mismo dijiste el martes.'],
    ['agent', '¡Ríndete! ¡Tengo un formulario para ti!'],
    ['runner', 'Yo crucé un desierto, compa. Esto es un trote.'],
  ],
  escape: [
    ['agent', 'Me entrenaron para perseguir abuelitas, no atletas...'],
    ['runner', '¡Haz cardio, Johnson!'],
    ['agent', '*jadeo* ...esto no estaba en el folleto de reclutamiento...'],
    ['runner', 'Más rápido que tu trámite de asilo, ¿eh?'],
  ],
  jump: [
    ['runner', '¡Este salto es más alto que el muro!'],
    ['runner', '¡Olé!'],
  ],
  slide: [
    ['runner', 'Por abajo, como el sueldo.'],
  ],
  caught: [
    'Johnson: "Ahora a llenar 40 formularios..." · Chuy: "Nos vemos la semana que viene, ya me sé el camino."',
    'Johnson: "¡Por fin! ...¿alguien sabe hacer los tacos que él traía?"',
    'Chuy: "Tranqui, Johnson. Mañana te toca correr de nuevo."',
  ],
};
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

// ---------- Estado ----------
let obstacles = [], tacos = [];
let state = 'menu';
let speed, distance, tacoCount, gap, invuln, nextSpawnZ, lastCloseTalk, wasClose;
let introT = 0, agentRel = 2.4;
const player = { lane: 0, x: 0, y: 0, vy: 0, slide: 0, z: 0 };

function reset() {
  for (const o of obstacles) scene.remove(o);
  for (const t of tacos) scene.remove(t);
  obstacles = []; tacos = [];
  Object.assign(player, { lane: 0, x: 0, y: 0, vy: 0, slide: 0, z: 0 });
  speed = START_SPEED;
  distance = 0; tacoCount = 0;
  gap = 0.45; // empieza cerca, para que se vea al agente
  invuln = 0;
  nextSpawnZ = -30;
  lastCloseTalk = 0;
  wasClose = true;
  buildings.forEach((b, i) => { b.position.z = -Math.floor(i / 2) * 10; });
}

// ---------- Generación ----------
function spawnRow(z) {
  const r = Math.random();
  const free = pick(LANES);
  const others = LANES.filter((l) => l !== free);
  if (r < 0.3) {
    // Un obstáculo en un carril, tacos en otro
    const l = pick(others);
    makeObstaclePush(pick(['low', 'high', 'van']), l, z);
    tacoLine(free, z, 5);
  } else if (r < 0.65) {
    // Dos carriles bloqueados
    for (const l of others) makeObstaclePush(pick(['low', 'high', 'van', 'van']), l, z);
    tacoLine(free, z, 4);
  } else if (r < 0.85) {
    // Fila completa que hay que saltar o pasar por abajo
    const t = pick(['low', 'high']);
    for (const l of LANES) makeObstaclePush(t, l, z);
    if (t === 'low') tacoArc(free, z);
  } else {
    // Furgoneta con tacos al costado
    makeObstaclePush('van', free, z - 3);
    tacoLine(pick(others), z, 6);
  }
}
function makeObstaclePush(type, lane, z) {
  const o = makeObstacle(type, lane);
  o.position.z = z;
  obstacles.push(o);
}
function tacoLine(lane, z, n) {
  for (let i = 0; i < n; i++) tacos.push(makeTaco(lane, 0.8, z + 4 - i * 2));
}
function tacoArc(lane, z) {
  for (let i = -2; i <= 2; i++) tacos.push(makeTaco(lane, 0.9 + (4 - i * i) * 0.55, z + i * 1.6));
}

// ---------- Diálogos ----------
const bubbles = { runner: document.getElementById('bubbleRunner'), agent: document.getElementById('bubbleAgent') };
const bubbleTimers = {};
let talkCooldown = 0;
function say(who, text, ms = 2600) {
  const el = bubbles[who];
  el.querySelector('span').textContent = text;
  el.classList.add('show');
  clearTimeout(bubbleTimers[who]);
  bubbleTimers[who] = setTimeout(() => el.classList.remove('show'), ms);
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
function move(dir) {
  if (state !== 'play') return;
  const target = player.lane + dir;
  if (target < -1 || target > 1) return;
  // ¿Hay una furgoneta al lado? Te golpeas contra ella.
  const blocked = obstacles.some((o) => {
    const d = o.userData;
    return d.type === 'van' && d.lane === target && Math.abs(o.position.z - player.z) < d.hit[2] + 0.4;
  });
  if (blocked) { stumble(0.25); return; }
  player.lane = target;
}
function jump() {
  if (state !== 'play' || player.y > 0.01) return;
  player.vy = JUMP_V;
  player.slide = 0;
  if (Math.random() < 0.15) talk('jump');
}
function slide() {
  if (state !== 'play') return;
  if (player.y > 0.01) player.vy = -JUMP_V * 1.2; // bajar rápido
  player.slide = SLIDE_TIME;
  if (Math.random() < 0.1) talk('slide');
}
addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (['arrowleft', 'a'].includes(k)) move(-1);
  else if (['arrowright', 'd'].includes(k)) move(1);
  else if (['arrowup', 'w', ' '].includes(k)) jump();
  else if (['arrowdown', 's'].includes(k)) slide();
  else if (k === 'enter' && state !== 'play') start();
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

// ---------- Juego ----------
const ui = {
  score: document.getElementById('score'),
  tacos: document.getElementById('tacos'),
  chase: document.getElementById('chaseFill'),
  start: document.getElementById('start'),
  over: document.getElementById('over'),
  overText: document.getElementById('overText'),
};
document.getElementById('playBtn').onclick = start;
document.getElementById('againBtn').onclick = start;

function start() {
  reset();
  state = 'play';
  introT = 2.5;
  agentRel = 2.4;
  ui.start.classList.add('hidden');
  ui.over.classList.add('hidden');
  hideBubbles();
  talkCooldown = 0;
  say('agent', LINES.start[0][1], 2200);
  setTimeout(() => state === 'play' && say('runner', LINES.start[1][1], 2600), 900);
  talkCooldown = 5;
}

function stumble(amount) {
  if (invuln > 0) return;
  gap -= amount;
  invuln = 1.0;
  speed = Math.max(START_SPEED, speed * 0.85);
  if (gap <= 0) caught();
  else talk('stumble', true);
}

function caught() {
  state = 'over';
  gap = 0;
  hideBubbles();
  const best = Math.max(+localStorage.getItem('runner-best') || 0, Math.floor(distance));
  localStorage.setItem('runner-best', best);
  ui.overText.innerHTML = `${pick(LINES.caught)}<br><br><b>${Math.floor(distance)} m</b> · 🌮 ${tacoCount} · Récord: ${best} m`;
  setTimeout(() => ui.over.classList.remove('hidden'), 700);
}

function update(dt, t) {
  if (state === 'play') {
    speed = Math.min(MAX_SPEED, speed + dt * 0.35);
    player.z -= speed * dt;
    distance += speed * dt * 0.5;
    invuln = Math.max(0, invuln - dt);
    talkCooldown -= dt;

    // El agente se queda atrás con el tiempo
    gap = Math.min(1, gap + dt * 0.035);
    const close = gap < 0.3;
    if (close && !wasClose && t - lastCloseTalk > 6) { talk('close', true); lastCloseTalk = t; }
    if (!close && wasClose && gap > 0.75) { talk('escape'); wasClose = false; }
    if (close) wasClose = true;

    // Movimiento lateral y salto
    player.x += (player.lane * LANE_W - player.x) * Math.min(1, dt * 14);
    player.vy -= GRAVITY * dt;
    player.y = Math.max(0, player.y + player.vy * dt);
    if (player.y === 0) player.vy = 0;
    player.slide = Math.max(0, player.slide - dt);

    // Generar filas
    while (nextSpawnZ > player.z - VIEW_AHEAD) {
      spawnRow(nextSpawnZ);
      nextSpawnZ -= 18 + Math.random() * 8 + speed * 0.25;
    }

    // Colisiones
    const pTop = player.y + (player.slide > 0 ? 0.9 : 2.0);
    for (const o of obstacles) {
      const d = o.userData;
      if (d.done || Math.abs(o.position.x - player.x) > LANE_W * 0.55) continue;
      if (Math.abs(o.position.z - player.z) > d.hit[2] + 0.3) continue;
      const [minY, maxY] = d.hit;
      if (player.y < maxY && pTop > minY) {
        d.done = true;
        if (d.type === 'van') { stumble(0.6); }
        else stumble(0.45);
        if (state !== 'play') break;
      }
    }
    for (const tc of tacos) {
      if (tc.userData.taken) continue;
      if (Math.abs(tc.position.z - player.z) < 0.9 && Math.abs(tc.position.x - player.x) < 1 &&
          Math.abs(tc.position.y - (player.y + 1)) < 1.3) {
        tc.userData.taken = true;
        tc.visible = false;
        tacoCount++;
        if (tacoCount % 12 === 0 || (tacoCount > 3 && Math.random() < 0.08)) talk('taco');
      }
    }

    // Limpiar lo que quedó atrás
    obstacles = obstacles.filter((o) => {
      if (o.position.z > player.z + 15) { scene.remove(o); return false; }
      return true;
    });
    tacos = tacos.filter((tc) => {
      if (tc.position.z > player.z + 15 || tc.userData.taken) { scene.remove(tc); return false; }
      return true;
    });
    for (const b of buildings) if (b.position.z > player.z + 20) b.position.z -= 140;
  }

  // Posiciones visuales
  runner.position.set(player.x, player.y, player.z);
  runner.rotation.z = (player.x - player.lane * LANE_W) * 0.08;
  runner.visible = state === 'menu' || invuln <= 0 || Math.floor(t * 12) % 2 === 0;
  animateRun(runner, t, state === 'play' ? speed : 8, player.y > 0.05, player.slide > 0);

  introT = Math.max(0, introT - dt);
  const target = state === 'over' ? 0.9 : introT > 0 ? 2.4 : 1.2 + gap * 12;
  agentRel += (target - agentRel) * Math.min(1, dt * 3);
  const ax = player.x + (state === 'play' && introT > 0 ? (player.x > 0 ? -1.3 : 1.3) : 0);
  agent.position.x += (ax - agent.position.x) * Math.min(1, dt * (state === 'over' ? 8 : 3));
  agent.position.z = player.z + agentRel;
  agent.position.y = 0;
  animateRun(agent, t, state === 'over' ? 2 : (state === 'play' ? speed * 0.95 : 8), false, false);

  for (const tc of tacos) tc.rotation.y = t * 3;

  road.position.z = player.z - 120;
  sidewalk.position.z = player.z - 120;
  roadTex.offset.y = player.z / 10;

  camera.position.set(player.x * 0.6, 4.2 + player.y * 0.3, player.z + 7.5);
  camera.lookAt(player.x * 0.7, 1.4, player.z - 6);
  sun.position.set(player.x - 8, 18, player.z + 6);
  sun.target.position.set(player.x, 0, player.z - 4);

  ui.score.textContent = `${Math.floor(distance)} m`;
  ui.tacos.textContent = `🌮 ${tacoCount}`;
  ui.chase.style.width = `${Math.round((1 - gap) * 100)}%`;
}

reset();
agent.position.set(0, 0, player.z + agentRel);
let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(dt, now / 1000);
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// Para pruebas automáticas
window.__runner = { get state() { return state; }, get distance() { return distance; }, get tacos() { return tacoCount; }, get gap() { return gap; }, start, move, jump, slide };
