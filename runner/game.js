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

import { LINES as LINES_MX, LINES_DINERO, LINES_PIBE } from './chistes.js';
let LINES = LINES_MX;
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

const hemi = new THREE.HemisphereLight(0xffffff, 0x556677, 1.1);
scene.add(hemi);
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

// ---------- Escenarios: mina al comienzo, ciudad, túnel a mitad de camino, ciudad ----------
const SKY = new THREE.Color(0x87b8e8);
const MINE_START_Z = 60, MINE_END_Z = -420;          // ~0 a 240 m
const TUNNEL_START_Z = -1400, TUNNEL_END_Z = -1900;  // ~700 a 950 m
const MINE_DARK = new THREE.Color(0x1c140e);
const TUNNEL_DARK = new THREE.Color(0x1b1e26);
const HALF_W = LANE_W * 1.5 + 0.9;

function canvasTex(draw, w = 128, h = 128) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const tileTex = () => canvasTex((g) => {
  g.fillStyle = '#9aa3a8'; g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#c8cfd2';
  for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) g.fillRect(x * 32 + 1, y * 16 + 1, 30, 14);
  g.fillStyle = '#5c6b73'; g.fillRect(0, 96, 128, 10);
});
// Roca: manchas al azar en tonos tierra
const rockTex = () => canvasTex((g, w, h) => {
  g.fillStyle = '#5a4332'; g.fillRect(0, 0, w, h);
  const tones = ['#6e5440', '#4a3628', '#7b6048', '#3e2d21', '#86694f'];
  for (let i = 0; i < 260; i++) {
    g.fillStyle = tones[i % tones.length];
    g.beginPath();
    g.ellipse(Math.random() * w, Math.random() * h, 3 + Math.random() * 10, 2 + Math.random() * 6, Math.random() * 3, 0, Math.PI * 2);
    g.fill();
  }
});
const dirtTex = () => canvasTex((g, w, h) => {
  g.fillStyle = '#5b4a3a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 500; i++) {
    g.fillStyle = Math.random() < 0.5 ? '#4b3c2f' : '#6a5745';
    g.fillRect(Math.random() * w, Math.random() * h, 2, 2);
  }
});

function mouth(z, color, facing) {
  // Pared con un hueco del ancho de la calle (boca del túnel). facing: +1 se ve desde +z.
  const H = 6.2;
  const g = new THREE.Group();
  const m = mat(color);
  const top = new THREE.Mesh(new THREE.BoxGeometry(60, 14, 2), m);
  top.position.set(0, H + 7, z);
  g.add(top);
  for (const sgn of [-1, 1]) {
    const side = new THREE.Mesh(new THREE.BoxGeometry(30, H + 0.5, 2), m);
    side.position.set(sgn * (HALF_W + 15), (H + 0.5) / 2, z);
    g.add(side);
  }
  return g;
}

// Túnel de ruta iluminado (a mitad de camino)
function buildRoadTunnel(startZ, endZ) {
  const g = new THREE.Group();
  const len = startZ - endZ, mid = (startZ + endZ) / 2, H = 6.2;
  const wallTex = tileTex();
  wallTex.repeat.set(len / 8, 1);
  const wallMat = new THREE.MeshLambertMaterial({ map: wallTex });
  for (const sgn of [-1, 1]) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(0.6, H, len), wallMat);
    w.position.set(sgn * (HALF_W + 0.3), H / 2, mid);
    w.receiveShadow = true;
    g.add(w);
  }
  const ceil = new THREE.Mesh(new THREE.BoxGeometry(HALF_W * 2 + 1.2, 0.5, len), mat(0x3a3f47));
  ceil.position.set(0, H + 0.25, mid);
  g.add(ceil);
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffe3a3 });
  const sideMat = new THREE.MeshBasicMaterial({ color: 0xff9f43 });
  for (let z = startZ - 5; z > endZ + 3; z -= 9) {
    const l = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 0.6), lampMat);
    l.position.set(0, H - 0.02, z);
    g.add(l);
    for (const sgn of [-1, 1]) {
      const sl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.25, 0.9), sideMat);
      sl.position.set(sgn * (HALF_W - 0.02), 3.4, z + 4);
      g.add(sl);
    }
  }
  g.add(mouth(startZ + 1, 0x6b5b4b), mouth(endZ - 1, 0x6b5b4b));
  scene.add(g);
}

// Mina: roca, vigas de madera, rieles por carril y faroles
function buildMine(startZ, endZ) {
  const g = new THREE.Group();
  const len = startZ - endZ, mid = (startZ + endZ) / 2, H = 5.6;
  const rt = rockTex();
  rt.repeat.set(len / 10, 1);
  const rockMat = new THREE.MeshLambertMaterial({ map: rt });
  for (const sgn of [-1, 1]) {
    const w = new THREE.Mesh(new THREE.BoxGeometry(0.8, H + 1, len), rockMat);
    w.position.set(sgn * (HALF_W + 0.4), (H + 1) / 2, mid);
    w.receiveShadow = true;
    g.add(w);
  }
  const ct = rockTex();
  ct.repeat.set(1, len / 10);
  const ceil = new THREE.Mesh(new THREE.BoxGeometry(HALF_W * 2 + 1.6, 0.6, len), new THREE.MeshLambertMaterial({ map: ct, color: 0x9a8a7a }));
  ceil.position.set(0, H + 0.3, mid);
  g.add(ceil);
  // Piso de tierra sobre la calle
  const dt = dirtTex();
  dt.repeat.set(2, len / 6);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(HALF_W * 2, len), new THREE.MeshLambertMaterial({ map: dt }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0.01, mid);
  floor.receiveShadow = true;
  g.add(floor);
  // Rieles y durmientes
  const railMat = mat(0x8d99a6), sleeperMat = mat(0x4a3423);
  for (const lane of LANES) {
    for (const sgn of [-1, 1]) {
      const r = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, len), railMat);
      r.position.set(lane * LANE_W + sgn * 0.45, 0.06, mid);
      g.add(r);
    }
  }
  const sleeperGeo = new THREE.BoxGeometry(LANE_W * 0.55, 0.05, 0.25);
  const sleepers = new THREE.InstancedMesh(sleeperGeo, sleeperMat, Math.ceil(len / 1.2) * 3);
  const mtx = new THREE.Matrix4();
  let i = 0;
  for (let z = startZ; z > endZ && i < sleepers.count; z -= 1.2) {
    for (const lane of LANES) mtx.makeTranslation(lane * LANE_W, 0.03, z), sleepers.setMatrixAt(i++, mtx);
  }
  sleepers.count = i;
  g.add(sleepers);
  // Marcos de madera y faroles
  const woodMat = mat(0x7a5230);
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffb347 });
  const postGeo = new THREE.BoxGeometry(0.35, H, 0.35);
  const beamGeo = new THREE.BoxGeometry(HALF_W * 2 + 0.6, 0.4, 0.4);
  for (let z = startZ - 4; z > endZ + 2; z -= 8) {
    for (const sgn of [-1, 1]) {
      const p = new THREE.Mesh(postGeo, woodMat);
      p.position.set(sgn * (HALF_W - 0.1), H / 2, z);
      p.castShadow = false;
      g.add(p);
    }
    const b = new THREE.Mesh(beamGeo, woodMat);
    b.position.set(0, H - 0.2, z);
    g.add(b);
    if (Math.round(z / 8) % 2 === 0) {
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.32, 0.22), lampMat);
      lamp.position.set((Math.round(z / 16) % 2 ? 1 : -1) * (HALF_W - 0.45), 3.6, z);
      g.add(lamp);
    }
  }
  // Rocas sueltas a los costados
  const rockGeo = new THREE.DodecahedronGeometry(0.6, 0);
  const rocks = new THREE.InstancedMesh(rockGeo, mat(0x5e4634), Math.ceil(len / 3) * 2);
  const q = new THREE.Quaternion(), sc = new THREE.Vector3(), pos = new THREE.Vector3();
  i = 0;
  for (let z = startZ; z > endZ && i < rocks.count; z -= 3) {
    for (const sgn of [-1, 1]) {
      const s = 0.5 + Math.random() * 0.9;
      sc.set(s, s * (0.6 + Math.random() * 0.6), s);
      q.setFromEuler(new THREE.Euler(Math.random() * 3, Math.random() * 3, 0));
      pos.set(sgn * (HALF_W - 0.1), Math.random() * 1.2, z + Math.random() * 2);
      rocks.setMatrixAt(i++, mtx.compose(pos, q, sc));
    }
  }
  rocks.count = i;
  g.add(rocks);
  // Entrada tapada detrás de la cámara y boca de salida hacia la ciudad
  const back = new THREE.Mesh(new THREE.BoxGeometry(HALF_W * 2 + 2, H + 1, 1), mat(0x24190f));
  back.position.set(0, (H + 1) / 2, startZ + 0.5);
  g.add(back);
  g.add(mouth(endZ - 1, 0x5a4332));
  scene.add(g);
}

buildMine(MINE_START_Z, MINE_END_Z);
buildRoadTunnel(TUNNEL_START_Z, TUNNEL_END_Z);

// Bienvenida a Tijuana: cartel de ruta al salir de la mina y el Arco sobre la avenida.
function buildTijuana(exitZ) {
  const g = new THREE.Group();
  // Cartel verde sobre la calle, sostenido por un pórtico
  const signTex = (() => {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 192;
    const x = c.getContext('2d');
    x.fillStyle = '#0b6b3a'; x.fillRect(0, 0, 512, 192);
    x.strokeStyle = '#fff'; x.lineWidth = 8; x.strokeRect(10, 10, 492, 172);
    x.fillStyle = '#fff'; x.textAlign = 'center';
    x.font = 'bold 34px sans-serif'; x.fillText('Bienvenidos a', 256, 62);
    x.font = 'bold 92px sans-serif'; x.fillText('TIJUANA', 256, 156);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const signZ = exitZ - 30;
  const panel = new THREE.Mesh(new THREE.BoxGeometry(7.5, 2.8, 0.2), [
    mat(0x0b6b3a), mat(0x0b6b3a), mat(0x0b6b3a), mat(0x0b6b3a),
    new THREE.MeshBasicMaterial({ map: signTex }), mat(0x0b6b3a),
  ]);
  panel.position.set(0, 7.2, signZ);
  g.add(panel);
  const steel = mat(0x8d99a6);
  for (const sgn of [-1, 1]) {
    const post = box(0.3, 8.6, 0.3, steel);
    post.position.set(sgn * (HALF_W + 0.4), 4.3, signZ);
    g.add(post);
  }
  const bar = box(HALF_W * 2 + 1.1, 0.3, 0.3, steel);
  bar.position.set(0, 8.4, signZ - 0.2);
  g.add(bar);

  // El Arco: dos tubos metálicos curvos que cruzan la avenida, con el reloj arriba
  const arcZ = exitZ - 120;
  const metal = new THREE.MeshLambertMaterial({ color: 0xc9ced3 });
  const R = 14;
  for (const [dz, r, tube] of [[-0.7, R, 0.7], [0.7, R - 0.4, 0.5]]) {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 12, 64, Math.PI), metal);
    arc.position.set(0, 0, arcZ + dz);
    arc.castShadow = true;
    g.add(arc);
  }
  // Travesaños entre los dos tubos
  for (let a = 0.15; a < Math.PI; a += Math.PI / 14) {
    const t = box(0.25, 0.25, 1.5, metal);
    t.position.set(Math.cos(a) * (R - 0.2), Math.sin(a) * (R - 0.2), arcZ);
    g.add(t);
  }
  // Reloj
  const clockTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const x = c.getContext('2d');
    x.fillStyle = '#f4ede1'; x.beginPath(); x.arc(128, 128, 124, 0, Math.PI * 2); x.fill();
    x.strokeStyle = '#333'; x.lineWidth = 10; x.stroke();
    x.lineWidth = 6;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      x.beginPath(); x.moveTo(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100);
      x.lineTo(128 + Math.cos(a) * 115, 128 + Math.sin(a) * 115); x.stroke();
    }
    x.lineWidth = 10; x.beginPath(); x.moveTo(128, 128); x.lineTo(128, 60); x.stroke();
    x.lineWidth = 7; x.beginPath(); x.moveTo(128, 128); x.lineTo(185, 150); x.stroke();
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const clock = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.4, 32), [
    metal, new THREE.MeshBasicMaterial({ map: clockTex }), new THREE.MeshBasicMaterial({ map: clockTex }),
  ]);
  clock.rotation.x = Math.PI / 2;
  clock.position.set(0, R + 1.6, arcZ);
  g.add(clock);
  scene.add(g);
}
buildTijuana(MINE_END_Z);

// ---------- Desierto de Texas (entre ~1,2 y 1,8 km) ----------
const DESERT_START_Z = -2400, DESERT_END_Z = -3600;
const DESERT_SKY = new THREE.Color(0xf3c98f);
function textTex(lines, { w = 512, h = 256, bg = '#fff', fg = '#000', border = null } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, w, h);
  if (border) { x.strokeStyle = border; x.lineWidth = 10; x.strokeRect(12, 12, w - 24, h - 24); }
  x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
  for (const [text, size, y] of lines) { x.font = `bold ${size}px sans-serif`; x.fillText(text, w / 2, y); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const desertMats = {
  sand: mat(0xe2b67c), cactus: mat(0x3f8f3a), cactusDark: mat(0x2f6f2c), tumble: mat(0x9c7a4c),
  hay: mat(0xe0c060), hayBand: mat(0xa0722e), wood: mat(0x8b5a2b), woodDark: mat(0x5c3a1e),
  mesa: mat(0xc0643a), mesaTop: mat(0xa8532f), cow: mat(0xf4efe6), cowSpot: mat(0x2b2b2b), horn: mat(0xf0e2c0),
  metal: mat(0x8d99a6), dark: mat(0x333333), blue: mat(0x2b5c9e), red: mat(0xc0392b),
};
// Cactus saguaro: tronco con dos brazos
const cylGeo = new THREE.CylinderGeometry(0.35, 0.4, 1, 10);
function makeCactus(h = 4) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(cylGeo, desertMats.cactus);
  trunk.scale.set(1, h, 1); trunk.position.y = h / 2; trunk.castShadow = true;
  const top = new THREE.Mesh(new THREE.SphereGeometry(0.36, 10, 6), desertMats.cactus);
  top.position.y = h;
  g.add(trunk, top);
  for (const [side, y, up] of [[-1, h * 0.45, h * 0.3], [1, h * 0.6, h * 0.25]]) {
    const out = new THREE.Mesh(cylGeo, desertMats.cactusDark);
    out.scale.set(0.6, 0.9, 0.6); out.rotation.z = Math.PI / 2;
    out.position.set(side * 0.55, y, 0);
    const arm = new THREE.Mesh(cylGeo, desertMats.cactus);
    arm.scale.set(0.6, up, 0.6);
    arm.position.set(side * 0.95, y + up / 2, 0);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 5), desertMats.cactus);
    cap.position.set(side * 0.95, y + up, 0);
    g.add(out, arm, cap);
  }
  return g;
}
function makeCow() {
  const g = new THREE.Group();
  const spotTex = canvasTex((x, w, h) => {
    x.fillStyle = '#f4efe6'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#2b2b2b';
    for (let i = 0; i < 7; i++) { x.beginPath(); x.ellipse(Math.random() * w, Math.random() * h, 10 + Math.random() * 18, 8 + Math.random() * 12, Math.random() * 3, 0, Math.PI * 2); x.fill(); }
  });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1, 2.2), new THREE.MeshLambertMaterial({ map: spotTex }));
  body.position.y = 1.3;
  const head = box(0.6, 0.6, 0.7, desertMats.cow);
  head.position.set(0, 1.7, -1.3);
  const snout = box(0.5, 0.3, 0.2, mat(0xe8a0a0));
  snout.position.set(0, 1.55, -1.7);
  g.add(body, head, snout);
  // Cuernos largos (longhorn)
  const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.08, 1.6, 6), desertMats.horn);
  horn.rotation.z = Math.PI / 2; horn.position.set(0, 2.05, -1.25);
  g.add(horn);
  for (const sx of [-1, 1]) {
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.35, 6), desertMats.horn);
    tip.position.set(sx * 0.85, 2.2, -1.25);
    g.add(tip);
    for (const zz of [-0.8, 0.8]) {
      const leg = box(0.22, 0.85, 0.22, desertMats.cow);
      leg.position.set(sx * 0.35, 0.42, zz);
      g.add(leg);
    }
  }
  return g;
}
const animated = []; // molinos y bombas de petróleo
function makeWindmill() {
  const g = new THREE.Group();
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const leg = box(0.15, 9, 0.15, desertMats.wood);
    leg.position.set(sx * 0.8, 4.5, sz * 0.8);
    leg.rotation.set(sz * 0.08, 0, -sx * 0.08);
    g.add(leg);
  }
  const rotor = new THREE.Group();
  rotor.position.set(0, 9.3, 0.3);
  for (let i = 0; i < 12; i++) {
    const blade = box(0.25, 1.6, 0.04, desertMats.metal);
    blade.position.y = 0.9;
    const arm = new THREE.Group();
    arm.rotation.z = (i / 12) * Math.PI * 2;
    arm.add(blade);
    rotor.add(arm);
  }
  const tail = box(0.05, 0.8, 1.8, desertMats.red);
  tail.position.set(0, 9.3, -1.1);
  g.add(rotor, tail);
  animated.push((dt) => { rotor.rotation.z += dt * 2; });
  return g;
}
function makePumpJack() {
  const g = new THREE.Group();
  const base = box(1.2, 0.3, 4, desertMats.dark);
  base.position.y = 0.15;
  const post = box(0.3, 2.6, 0.3, desertMats.dark);
  post.position.set(0, 1.5, 0);
  const beam = new THREE.Group();
  beam.position.set(0, 2.8, 0);
  const bar = box(0.3, 0.35, 4, desertMats.blue);
  const headPiece = box(0.4, 1.1, 0.5, desertMats.blue);
  headPiece.position.set(0, -0.3, -2.1);
  beam.add(bar, headPiece);
  g.add(base, post, beam);
  const phase = Math.random() * 6;
  animated.push((dt, t) => { beam.rotation.x = Math.sin(t * 1.6 + phase) * 0.35; });
  return g;
}
function makeWaterTower() {
  const g = new THREE.Group();
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const leg = box(0.25, 10, 0.25, desertMats.metal);
    leg.position.set(sx * 1.6, 5, sz * 1.6);
    g.add(leg);
  }
  const tankTex = textTex([['TEXAS', 120, 128]], { w: 1024, h: 256, bg: '#d9dde0', fg: '#1d3557' });
  tankTex.wrapS = THREE.RepeatWrapping; tankTex.repeat.set(2, 1);
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 3.5, 24), new THREE.MeshLambertMaterial({ map: tankTex }));
  tank.position.y = 11.7;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(3.2, 1.4, 24), desertMats.metal);
  roof.position.y = 14.1;
  g.add(tank, roof);
  return g;
}
function makeBillboard(tex, w = 10, h = 4) {
  const g = new THREE.Group();
  const panel = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.2), [
    desertMats.woodDark, desertMats.woodDark, desertMats.woodDark, desertMats.woodDark,
    new THREE.MeshBasicMaterial({ map: tex }), desertMats.woodDark,
  ]);
  panel.position.y = 3 + h / 2;
  g.add(panel);
  for (const sx of [-1, 1]) {
    const p = box(0.3, 3 + h, 0.3, desertMats.wood);
    p.position.set(sx * w * 0.35, (3 + h) / 2, 0.2);
    g.add(p);
  }
  return g;
}
function makeFlag(customTex) {
  const c = document.createElement('canvas');
  c.width = 300; c.height = 200;
  const x = c.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, 300, 100);
  x.fillStyle = '#bf0a30'; x.fillRect(0, 100, 300, 100);
  x.fillStyle = '#002868'; x.fillRect(0, 0, 100, 200);
  x.fillStyle = '#fff'; x.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 16 : 40, a = -Math.PI / 2 + (i * Math.PI) / 5;
    x.lineTo(50 + Math.cos(a) * r, 100 + Math.sin(a) * r);
  }
  x.fill();
  const t = customTex || new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 9, 8), desertMats.metal);
  pole.position.y = 4.5;
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(3, 2), new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide }));
  flag.position.set(1.5, 7.8, 0);
  flag.rotation.y = Math.PI / 2 * 0; 
  g.add(pole, flag);
  animated.push((dt, tt) => { flag.rotation.y = Math.sin(tt * 2) * 0.15; });
  return g;
}

function buildDesert(startZ, endZ) {
  const g = new THREE.Group();
  const len = startZ - endZ, mid = (startZ + endZ) / 2;
  const sand = new THREE.Mesh(new THREE.PlaneGeometry(400, len + 80), desertMats.sand);
  sand.rotation.x = -Math.PI / 2;
  sand.position.set(0, -0.01, mid);
  sand.receiveShadow = true;
  g.add(sand);
  // Mesetas a lo lejos
  for (let i = 0; i < 16; i++) {
    const side = i % 2 ? 1 : -1;
    const w = 20 + Math.random() * 30, h = 10 + Math.random() * 18;
    const m = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.45, w * 0.6, h, 7), desertMats.mesa);
    m.position.set(side * (70 + Math.random() * 80), h / 2, startZ - (i / 16) * len - Math.random() * 30);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.47, w * 0.47, 1.2, 7), desertMats.mesaTop);
    top.position.set(m.position.x, h + 0.3, m.position.z);
    g.add(m, top);
  }
  // Cactus al costado de la ruta
  for (let z = startZ - 10; z > endZ + 10; z -= 9 + Math.random() * 10) {
    const side = Math.random() < 0.5 ? -1 : 1;
    const c = makeCactus(3 + Math.random() * 3);
    c.position.set(side * (HALF_W + 3 + Math.random() * 18), 0, z);
    c.rotation.y = Math.random() * Math.PI;
    g.add(c);
  }
  // Vacas pastando
  for (let i = 0; i < 14; i++) {
    const cow = makeCow();
    const side = i % 2 ? 1 : -1;
    cow.position.set(side * (14 + Math.random() * 25), 0, startZ - 40 - Math.random() * (len - 80));
    cow.rotation.y = Math.random() * Math.PI * 2;
    g.add(cow);
  }
  // Cartel de bienvenida, molinos, bombas de petróleo, tanque de agua, bandera, carteles
  const welcome = makeBillboard(textTex([['WELCOME TO', 46, 70], ['★ TEXAS ★', 110, 160], ['The Lone Star State', 34, 225]], { bg: '#002868', fg: '#fff', border: '#bf0a30' }), 10, 5);
  welcome.position.set(-(HALF_W + 7), 0, startZ - 25);
  welcome.rotation.y = 0.25;
  const mess = makeBillboard(textTex([["DON'T MESS", 80, 90], ['WITH TEXAS', 80, 180]], { bg: '#fff', fg: '#bf0a30', border: '#002868' }), 10, 4);
  mess.position.set(HALF_W + 8, 0, startZ - 330);
  mess.rotation.y = -0.25;
  const bbq = makeBillboard(textTex([['BIG TEX BBQ', 76, 95], ['¡Todo es más grande en Texas!', 32, 190]], { bg: '#5c3a1e', fg: '#ffd23f', border: '#ffd23f' }), 10, 4);
  bbq.position.set(-(HALF_W + 8), 0, startZ - 700);
  bbq.rotation.y = 0.25;
  g.add(welcome, mess, bbq);
  const tower = makeWaterTower();
  tower.position.set(HALF_W + 22, 0, startZ - 160);
  const flag = makeFlag();
  flag.position.set(-(HALF_W + 4), 0, startZ - 40);
  g.add(tower, flag);
  for (const [x, z] of [[-26, -120], [30, -480], [-34, -900]]) {
    const w = makeWindmill();
    w.position.set(x, 0, startZ + z);
    g.add(w);
  }
  for (const [x, z] of [[24, -260], [36, -290], [-28, -600], [-40, -640], [26, -1000]]) {
    const p = makePumpJack();
    p.position.set(x, 0, startZ + z);
    p.rotation.y = Math.random() * Math.PI;
    g.add(p);
  }
  scene.add(g);
}
buildDesert(DESERT_START_Z, DESERT_END_Z);

// ---------- Oklahoma (entre ~2,2 y 2,8 km): llanura, trigales, tierra roja y tornados ----------
const OK_START_Z = -4400, OK_END_Z = -5600;
const OK_SKY = new THREE.Color(0x9fb3c4); // cielo de tormenta
const okMats = {
  wheat: mat(0xc9b25a), redDirt: mat(0xa0522d), green: mat(0x2e7d32), greenDark: mat(0x1b5e20),
  yellow: mat(0xf2c14e), bison: mat(0x4a3020), bisonHair: mat(0x2e1d12), whale: mat(0x2f7fd8),
  fence: mat(0xd9c7a3), tornado: new THREE.MeshLambertMaterial({ color: 0x6b6f75, transparent: true, opacity: 0.55, depthWrite: false }),
};
function wheatTex() {
  return canvasTex((x, w, h) => {
    x.fillStyle = '#c9b25a'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#b89f45' : '#d8c26a'; x.fillRect(0, (i * h) / 16, w, h / 32); }
  });
}
function makeBison() {
  const g = new THREE.Group();
  const body = box(1.2, 1.1, 2.2, okMats.bison);
  body.position.y = 1.2;
  const hump = box(1.3, 0.9, 1.1, okMats.bisonHair);
  hump.position.set(0, 1.8, -0.5);
  const head = box(0.8, 0.8, 0.7, okMats.bisonHair);
  head.position.set(0, 1.3, -1.35);
  g.add(body, hump, head);
  for (const sx of [-1, 1]) {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.3, 6), desertMats.horn);
    horn.position.set(sx * 0.45, 1.75, -1.35);
    horn.rotation.z = -sx * 0.6;
    g.add(horn);
    for (const zz of [-0.8, 0.8]) {
      const leg = box(0.25, 0.75, 0.25, okMats.bisonHair);
      leg.position.set(sx * 0.38, 0.38, zz);
      g.add(leg);
    }
  }
  return g;
}
// Tornado a lo lejos, con una vaca dando vueltas
function makeTornado(passenger = makeCow) {
  const g = new THREE.Group();
  const funnel = new THREE.Group();
  for (let i = 0; i < 9; i++) {
    const r = 1.2 + i * i * 0.18;
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.6, r, 4.2, 14, 1, true), okMats.tornado);
    ring.position.set(Math.sin(i * 0.7) * 0.8, 2 + i * 3.8, 0);
    funnel.add(ring);
  }
  const cloud = new THREE.Mesh(new THREE.SphereGeometry(22, 16, 8), new THREE.MeshLambertMaterial({ color: 0x5d636b }));
  cloud.scale.set(1.4, 0.25, 1);
  cloud.position.y = 38;
  const cow = passenger();
  cow.scale.setScalar(1.3);
  const orbit = new THREE.Group();
  orbit.add(cow);
  cow.position.set(9, 16, 0);
  g.add(funnel, cloud, orbit);
  const phase = Math.random() * 5;
  animated.push((dt, t) => {
    funnel.rotation.y += dt * 3;
    orbit.rotation.y += dt * 1.4;
    cow.rotation.x += dt * 2; cow.rotation.z += dt * 1.3;
    cow.position.y = 16 + Math.sin(t * 0.8 + phase) * 5;
    g.position.x = g.userData.x0 + Math.sin(t * 0.15 + phase) * 15;
  });
  return g;
}
function makeWhale() {
  // La ballena azul de la Ruta 66 (Catoosa), sonriente, al lado de un estanque
  const g = new THREE.Group();
  const pond = new THREE.Mesh(new THREE.CircleGeometry(10, 24), mat(0x3d7ea6));
  pond.rotation.x = -Math.PI / 2; pond.position.y = 0.02;
  const body = new THREE.Mesh(new THREE.SphereGeometry(3, 18, 12), okMats.whale);
  body.scale.set(1, 0.8, 2.2); body.position.y = 2;
  const tail = new THREE.Mesh(new THREE.ConeGeometry(1.6, 3, 4), okMats.whale);
  tail.rotation.x = -Math.PI / 2; tail.position.set(0, 3, 7.5);
  const smileTex = canvasTex((x, w, h) => {
    x.fillStyle = '#2f7fd8'; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#fff'; x.lineWidth = 8; x.beginPath(); x.arc(64, 30, 45, 0.2 * Math.PI, 0.8 * Math.PI); x.stroke();
    x.fillStyle = '#fff'; x.beginPath(); x.arc(30, 40, 8, 0, Math.PI * 2); x.arc(98, 40, 8, 0, Math.PI * 2); x.fill();
  });
  const face = new THREE.Mesh(new THREE.CircleGeometry(2.2, 20), new THREE.MeshBasicMaterial({ map: smileTex }));
  face.position.set(0, 2.2, -6.55); face.rotation.y = Math.PI;
  const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1, 1, 12), mat(0xd62828));
  hat.position.set(0, 4.6, -2);
  g.add(pond, body, tail, face, hat);
  return g;
}
function okFlagTex() {
  const c = document.createElement('canvas');
  c.width = 300; c.height = 200;
  const x = c.getContext('2d');
  x.fillStyle = '#3a75c4'; x.fillRect(0, 0, 300, 200);
  x.fillStyle = '#c8a26b'; x.beginPath(); x.ellipse(150, 90, 55, 45, 0, 0, Math.PI * 2); x.fill();
  x.strokeStyle = '#fff'; x.lineWidth = 6; x.beginPath(); x.moveTo(110, 90); x.lineTo(190, 90); x.stroke();
  x.fillStyle = '#fff'; x.font = 'bold 30px sans-serif'; x.textAlign = 'center'; x.fillText('OKLAHOMA', 150, 180);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function makeRoute66Shield(size = 1) {
  return textTex([['ROUTE', 60, 70], ['66', 140, 170], ['OKLAHOMA', 30, 232]], { w: 256, h: 256, bg: '#fff', fg: '#111', border: '#111' });
}
function buildOklahoma(startZ, endZ) {
  const g = new THREE.Group();
  const len = startZ - endZ, mid = (startZ + endZ) / 2;
  const wt = wheatTex();
  wt.repeat.set(20, len / 10);
  const field = new THREE.Mesh(new THREE.PlaneGeometry(400, len + 80), new THREE.MeshLambertMaterial({ map: wt }));
  field.rotation.x = -Math.PI / 2;
  field.position.set(0, -0.01, mid);
  field.receiveShadow = true;
  g.add(field);
  // Banquinas de tierra roja
  for (const sgn of [-1, 1]) {
    const dirt = new THREE.Mesh(new THREE.PlaneGeometry(6, len + 80), okMats.redDirt);
    dirt.rotation.x = -Math.PI / 2;
    dirt.position.set(sgn * (LANE_W * 1.5 + 0.3 + 3), 0.004, mid);
    g.add(dirt);
  }
  // Tornados a lo lejos
  for (const [x, z] of [[-90, -200], [110, -650], [-120, -1050]]) {
    const t = makeTornado();
    t.userData.x0 = x;
    t.position.set(x, 0, startZ + z);
    g.add(t);
  }
  // Bisontes y vacas
  for (let i = 0; i < 16; i++) {
    const a = i % 3 === 0 ? makeCow() : makeBison();
    const side = i % 2 ? 1 : -1;
    a.position.set(side * (14 + Math.random() * 30), 0, startZ - 40 - Math.random() * (len - 80));
    a.rotation.y = Math.random() * Math.PI * 2;
    g.add(a);
  }
  // Silos, molinos y torres de petróleo
  for (const [x, z] of [[-24, -90], [28, -420], [-30, -760], [26, -1100]]) {
    const silo = new THREE.Group();
    for (const dx of [0, 3.4]) {
      const s = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 9, 16), desertMats.metal);
      s.position.set(dx, 4.5, 0);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(1.5, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), desertMats.metal);
      cap.position.set(dx, 9, 0);
      silo.add(s, cap);
    }
    const barn = box(6, 4, 8, desertMats.red);
    barn.position.set(-6, 2, 2);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(5, 2, 4), mat(0x5a2a1a));
    roof.rotation.y = Math.PI / 4; roof.scale.set(0.9, 1, 1.2); roof.position.set(-6, 5, 2);
    silo.add(barn, roof);
    silo.position.set(x, 0, startZ + z);
    g.add(silo);
  }
  for (const [x, z] of [[-34, -260], [36, -560], [-28, -980]]) {
    const w = makeWindmill(); w.position.set(x, 0, startZ + z); g.add(w);
  }
  for (const [x, z] of [[22, -150], [32, -170], [-26, -500], [24, -880], [36, -900]]) {
    const p = makePumpJack(); p.position.set(x, 0, startZ + z); p.rotation.y = Math.random() * Math.PI; g.add(p);
  }
  // Cartel de bienvenida, Ruta 66, bandera y la ballena azul
  const welcome = makeBillboard(textTex([['WELCOME TO', 46, 70], ['OKLAHOMA', 100, 155], ['¡Ojo con los tornados!', 34, 225]], { bg: '#3a75c4', fg: '#fff', border: '#f2c14e' }), 10, 5);
  welcome.position.set(-(HALF_W + 7), 0, startZ - 25);
  welcome.rotation.y = 0.25;
  const r66 = makeBillboard(makeRoute66Shield(), 4, 4);
  r66.position.set(HALF_W + 5, 0, startZ - 140);
  r66.rotation.y = -0.25;
  const r66b = makeBillboard(makeRoute66Shield(), 4, 4);
  r66b.position.set(-(HALF_W + 5), 0, startZ - 620);
  r66b.rotation.y = 0.25;
  const storm = makeBillboard(textTex([['TORNADO ALLEY', 66, 95], ['Refugio a 2 km →', 40, 185]], { bg: '#f2c14e', fg: '#111', border: '#111' }), 9, 4);
  storm.position.set(HALF_W + 8, 0, startZ - 420);
  storm.rotation.y = -0.25;
  g.add(welcome, r66, r66b, storm);
  const flag = makeFlag(okFlagTex());
  flag.position.set(-(HALF_W + 4), 0, startZ - 45);
  g.add(flag);
  const whale = makeWhale();
  whale.position.set(HALF_W + 26, 0, startZ - 760);
  whale.rotation.y = -0.6;
  g.add(whale);
  scene.add(g);
}
buildOklahoma(OK_START_Z, OK_END_Z);

// ---------- Kansas (entre ~3,2 y 3,8 km): girasoles, trigo y el camino de ladrillos amarillos ----------
const KS_START_Z = -6400, KS_END_Z = -7600;
const KS_SKY = new THREE.Color(0xb3dcff);
const ksMats = {
  grass: mat(0x8fb34a), stem: mat(0x4f7d2a), petal: mat(0xf7c600), center: mat(0x5a3a1a),
  combine: mat(0xc62828), combineDark: mat(0x7f1d1d), concrete: mat(0xe6e2d8), twine: mat(0xc8a165), twineDark: mat(0x9c7a46),
  corn: mat(0xf2d14b), crate: mat(0x9c6b3c), pipe: mat(0xb0bec5), house: mat(0xf4ede1), roofGray: mat(0x6d6d6d), straw: mat(0xe6c55a),
};
function brickTex() {
  return canvasTex((x, w, h) => {
    x.fillStyle = '#c9a227'; x.fillRect(0, 0, w, h);
    for (let row = 0; row < 16; row++) {
      const off = row % 2 ? 8 : 0;
      for (let col = -1; col < 9; col++) {
        x.fillStyle = ['#f2d14b', '#e8c53a', '#f5da62'][(row + col) % 3];
        x.fillRect(col * 16 + off + 1, row * 8 + 1, 14, 6);
      }
    }
    x.fillStyle = 'rgba(120,80,20,.55)';
    x.fillRect(w / 3 - 1, 0, 2, h); x.fillRect((2 * w) / 3 - 1, 0, 2, h);
  });
}
function makeFarmhouse() {
  const g = new THREE.Group();
  const body = box(3, 2.4, 3.4, ksMats.house);
  body.position.y = 1.2;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.7, 1.6, 4), ksMats.roofGray);
  roof.rotation.y = Math.PI / 4; roof.position.y = 3.2;
  const door = box(0.7, 1.3, 0.05, mat(0x7a5230));
  door.position.set(0, 0.65, -1.72);
  g.add(body, roof, door);
  return g;
}
function makeScarecrow() {
  const g = new THREE.Group();
  const post = box(0.15, 3, 0.15, desertMats.wood);
  post.position.y = 1.5;
  const arms = box(2, 0.12, 0.12, desertMats.wood);
  arms.position.y = 2.3;
  const shirt = box(0.8, 0.9, 0.35, mat(0x3b6ea8));
  shirt.position.y = 2.1;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), ksMats.straw);
  head.position.y = 2.85;
  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.6, 10), mat(0x5c3a1e));
  hat.position.y = 3.25;
  g.add(post, arms, shirt, head, hat);
  return g;
}
function ksFlagTex() {
  const c = document.createElement('canvas');
  c.width = 300; c.height = 200;
  const x = c.getContext('2d');
  x.fillStyle = '#1e3f8f'; x.fillRect(0, 0, 300, 200);
  x.fillStyle = '#f7c600';
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; x.beginPath(); x.ellipse(150 + Math.cos(a) * 22, 70 + Math.sin(a) * 22, 14, 6, a, 0, Math.PI * 2); x.fill(); }
  x.fillStyle = '#5a3a1a'; x.beginPath(); x.arc(150, 70, 14, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#f7c600'; x.font = 'bold 40px sans-serif'; x.textAlign = 'center'; x.fillText('KANSAS', 150, 170);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function buildKansas(startZ, endZ) {
  const g = new THREE.Group();
  const len = startZ - endZ, mid = (startZ + endZ) / 2;
  const field = new THREE.Mesh(new THREE.PlaneGeometry(400, len + 80), ksMats.grass);
  field.rotation.x = -Math.PI / 2;
  field.position.set(0, -0.01, mid);
  field.receiveShadow = true;
  g.add(field);
  // Camino de ladrillos amarillos sobre la ruta
  const bt = brickTex();
  bt.repeat.set(1, len / 4);
  const bricks = new THREE.Mesh(new THREE.PlaneGeometry(LANE_W * 3 + 0.6, len), new THREE.MeshLambertMaterial({ map: bt }));
  bricks.rotation.x = -Math.PI / 2;
  bricks.position.set(0, 0.006, mid);
  bricks.receiveShadow = true;
  g.add(bricks);
  // Campos de girasoles (instanciados)
  const n = 1400;
  const stems = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.05, 0.06, 1.6, 5), ksMats.stem, n);
  const heads = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.38, 0.38, 0.08, 10), ksMats.petal, n);
  const centers = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.18, 0.18, 0.1, 8), ksMats.center, n);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3(1, 1, 1);
  const face = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2 - 0.25, 0, 0));
  let i = 0;
  for (const [x0, x1, z0, z1] of [[-34, -8, -20, -300], [8, 40, -380, -700], [-40, -9, -760, -1100], [9, 30, -60, -260]]) {
    for (let k = 0; k < n / 4 && i < n; k++) {
      const x = x0 + Math.random() * (x1 - x0), z = startZ + z0 + Math.random() * (z1 - z0);
      const s = 0.8 + Math.random() * 0.5;
      sc.set(s, s, s);
      m.compose(p.set(x, 0.8 * s, z), q.identity(), sc); stems.setMatrixAt(i, m);
      m.compose(p.set(x, 1.65 * s, z), face, sc); heads.setMatrixAt(i, m);
      m.compose(p.set(x, 1.65 * s + 0.01, z - 0.04), face, sc); centers.setMatrixAt(i, m);
      i++;
    }
  }
  stems.count = heads.count = centers.count = i;
  g.add(stems, heads, centers);
  // Elevadores de grano
  for (const [x, z] of [[-30, -150], [34, -560], [-36, -980]]) {
    const el = new THREE.Group();
    for (let k = 0; k < 4; k++) {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 16, 16), ksMats.concrete);
      c.position.set(k * 3.2, 8, 0);
      el.add(c);
    }
    const head = box(3, 4, 3, ksMats.concrete);
    head.position.set(4.8, 18, 0);
    const label = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.6), new THREE.MeshBasicMaterial({ map: textTex([['KANSAS CO-OP', 90, 128]], { w: 1024, h: 256, bg: '#e6e2d8', fg: '#1e3f8f' }) }));
    label.position.set(4.8, 13, 1.65);
    el.add(head, label);
    el.position.set(x, 0, startZ + z);
    el.rotation.y = x < 0 ? 0.4 : -0.4;
    g.add(el);
  }
  // Tornado llevándose una casa de granja
  for (const [x, z] of [[-100, -350], [120, -850]]) {
    const t = makeTornado(makeFarmhouse);
    t.userData.x0 = x;
    t.position.set(x, 0, startZ + z);
    g.add(t);
  }
  // Espantapájaros, vacas, molinos y granjas
  for (let k = 0; k < 10; k++) {
    const s = makeScarecrow();
    const side = k % 2 ? 1 : -1;
    s.position.set(side * (12 + Math.random() * 20), 0, startZ - 30 - Math.random() * (len - 60));
    s.rotation.y = Math.random() * 0.6 - 0.3;
    g.add(s);
  }
  for (let k = 0; k < 8; k++) {
    const c = makeCow();
    c.position.set((k % 2 ? 1 : -1) * (20 + Math.random() * 25), 0, startZ - 50 - Math.random() * (len - 100));
    c.rotation.y = Math.random() * Math.PI * 2;
    g.add(c);
  }
  for (const [x, z] of [[30, -220], [-32, -640], [28, -1050]]) {
    const w = makeWindmill(); w.position.set(x, 0, startZ + z); g.add(w);
  }
  for (const [x, z] of [[24, -460], [-26, -820]]) {
    const h = makeFarmhouse(); h.scale.setScalar(1.6); h.position.set(x, 0, startZ + z); h.rotation.y = x < 0 ? 0.5 : -0.5; g.add(h);
  }
  // Carteles y bandera
  const boards = [
    [textTex([['WELCOME TO', 46, 70], ['KANSAS', 110, 155], ['The Sunflower State', 34, 225]], { bg: '#1e3f8f', fg: '#f7c600', border: '#f7c600' }), -1, -25, 10, 5],
    [textTex([["WORLD'S LARGEST", 56, 80], ['BALL OF TWINE →', 62, 170]], { bg: '#fff', fg: '#5c3a1e', border: '#c8a165' }), 1, -280, 10, 4],
    [textTex([['KANSAS CITY', 64, 90], ['BBQ & RIBS', 64, 185]], { bg: '#5c1a1a', fg: '#ffd23f', border: '#ffd23f' }), -1, -600, 10, 4],
    [textTex([['KANSAS:', 70, 85], ['más plano que una tortilla', 40, 180]], { bg: '#f7c600', fg: '#1e3f8f', border: '#1e3f8f' }), 1, -900, 10, 4],
  ];
  for (const [tex, side, z, w, h] of boards) {
    const b = makeBillboard(tex, w, h);
    b.position.set(side * (HALF_W + 7), 0, startZ + z);
    b.rotation.y = -side * 0.25;
    g.add(b);
  }
  const flag = makeFlag(ksFlagTex());
  flag.position.set(-(HALF_W + 4), 0, startZ - 45);
  g.add(flag);
  scene.add(g);
}
buildKansas(KS_START_Z, KS_END_Z);

// ---------- Nebraska (entre ~4,2 y 4,8 km): maizales, Chimney Rock, Carhenge y trenes de carga ----------
const NE_START_Z = -8400, NE_END_Z = -9600;
const NE_SKY = new THREE.Color(0xc8dbe8);
const neMats = {
  soil: mat(0x6b4f33), stalk: mat(0x7fa83a), leaf: mat(0x6c9a32), tassel: mat(0xd9c46a),
  rock: mat(0xb98b62), rockDark: mat(0x8e6a48), carGray: mat(0x9aa0a6), trough: mat(0x8d99a6), water: mat(0x3d7ea6),
  red: mat(0xc8102e), white: mat(0xf4f4f4), truck: mat(0xf4ede1), trailer: mat(0x8d99a6), cob: mat(0xf2d14b), husk: mat(0x9cbf5a),
  boxcar: [mat(0x8b2e1f), mat(0x2f4f6f), mat(0x6b5b3a), mat(0x7a2a2a), mat(0x3d5a3d)],
};
function makeCarhengeCar() {
  const g = new THREE.Group();
  const body = box(1.8, 4.2, 1.4, neMats.carGray);
  body.position.y = 2.1;
  const cabin = box(1.5, 1.8, 0.6, neMats.carGray);
  cabin.position.set(0, 2.2, 0.95);
  g.add(body, cabin);
  return g;
}
function buildNebraska(startZ, endZ) {
  const g = new THREE.Group();
  const len = startZ - endZ, mid = (startZ + endZ) / 2;
  const soil = new THREE.Mesh(new THREE.PlaneGeometry(400, len + 80), neMats.soil);
  soil.rotation.x = -Math.PI / 2;
  soil.position.set(0, -0.05, mid);
  soil.receiveShadow = true;
  g.add(soil);
  // Maizales: hileras de plantas altas a los dos lados (instanciadas)
  const n = 4400;
  const stalks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.05, 0.07, 2.4, 5), neMats.stalk, n);
  const leafGeo = new THREE.BoxGeometry(1.1, 0.03, 0.14);
  leafGeo.translate(0.5, 0, 0);
  const leaves = new THREE.InstancedMesh(leafGeo, neMats.leaf, n * 3);
  const ears = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.07, 0.25, 3, 6), neMats.tassel, n);
  let li = 0, ei = 0;
  const lq = new THREE.Quaternion();
  const tassels = new THREE.InstancedMesh(new THREE.ConeGeometry(0.08, 0.4, 4), neMats.tassel, n);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3();
  let i = 0;
  for (let z = startZ - 5; z > endZ + 5 && i < n; z -= 1.6) {
    for (const side of [-1, 1]) {
      for (let row = 0; row < 5 && i < n; row++) {
        if (z < startZ - 300 && z > startZ - 380 && side > 0) continue; // claro para Carhenge
        const x = side * (HALF_W + 3 + row * 1.4 + Math.random() * 0.4);
        const s = 0.85 + Math.random() * 0.35;
        sc.set(s, s, s);
        q.setFromEuler(new THREE.Euler(0, Math.random() * 3, 0));
        stalks.setMatrixAt(i, m.compose(p.set(x, 1.2 * s, z), q, sc));
        for (let k = 0; k < 3; k++) {
          lq.setFromEuler(new THREE.Euler(0, Math.random() * 6.3, 0.35 + Math.random() * 0.4, 'YZX'));
          leaves.setMatrixAt(li++, m.compose(p.set(x, (0.7 + k * 0.55) * s, z), lq, sc));
        }
        if (Math.random() < 0.5) ears.setMatrixAt(ei++, m.compose(p.set(x + 0.1, 1.3 * s, z), q, sc));
        tassels.setMatrixAt(i, m.compose(p.set(x, 2.5 * s, z), q, sc));
        i++;
      }
    }
  }
  stalks.count = tassels.count = i;
  leaves.count = li; ears.count = ei;
  g.add(stalks, leaves, tassels, ears);
  // Chimney Rock a lo lejos
  for (const [x, z] of [[-110, -250], [130, -900]]) {
    const cr = new THREE.Group();
    const baseCone = new THREE.Mesh(new THREE.ConeGeometry(26, 22, 10), neMats.rock);
    baseCone.position.y = 11;
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 4, 26, 8), neMats.rockDark);
    spire.position.y = 33;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(2.4, 4, 8), neMats.rockDark);
    tip.position.y = 48;
    cr.add(baseCone, spire, tip);
    cr.position.set(x, 0, startZ + z);
    g.add(cr);
  }
  // Carhenge: autos parados en círculo, con algunos encima
  const ch = new THREE.Group();
  const R = 9;
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    const c = makeCarhengeCar();
    c.position.set(Math.cos(a) * R, 0, Math.sin(a) * R);
    c.rotation.y = -a + Math.PI / 2;
    ch.add(c);
    if (k % 2 === 0) {
      const top = box(1.6, 1.4, 4.6, neMats.carGray);
      const a2 = a + Math.PI / 12;
      top.position.set(Math.cos(a2) * R, 4.9, Math.sin(a2) * R);
      top.rotation.y = -a2;
      ch.add(top);
    }
  }
  ch.position.set(HALF_W + 18, 0, startZ - 340);
  g.add(ch);
  // Tren de carga que avanza paralelo a la ruta
  const train = new THREE.Group();
  const loco = box(3, 4, 10, mat(0xf2c14e));
  loco.position.set(0, 2.6, 0);
  const locoCab = box(3, 1.6, 3, mat(0xc8102e));
  locoCab.position.set(0, 5.2, 2.5);
  train.add(loco, locoCab);
  for (let k = 1; k <= 14; k++) {
    const car = box(3, 3.6, 12, neMats.boxcar[k % neMats.boxcar.length]);
    car.position.set(0, 2.4, k * 13);
    train.add(car);
  }
  const rail = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.2, len), desertMats.metal);
  rail.position.set(-60, 0.1, mid);
  g.add(rail);
  train.position.set(-60, 0, startZ);
  g.add(train);
  animated.push((dt, t) => { train.position.z = startZ - ((t * 12) % (len - 200)); });
  // Vacas, molinos y bandera
  for (let k = 0; k < 10; k++) {
    const c = makeCow();
    c.position.set((k % 2 ? 1 : -1) * (22 + Math.random() * 25), 0, startZ - 40 - Math.random() * (len - 80));
    c.rotation.y = Math.random() * Math.PI * 2;
    g.add(c);
  }
  for (const [x, z] of [[30, -150], [-34, -620], [32, -1000]]) {
    const w = makeWindmill(); w.position.set(x, 0, startZ + z); g.add(w);
  }
  const boards = [
    [textTex([['WELCOME TO', 46, 70], ['NEBRASKA', 100, 155], ['The Cornhusker State', 34, 225]], { bg: '#c8102e', fg: '#fff', border: '#fff' }), -1, -25],
    [textTex([['CARHENGE', 90, 95], ['← ¡a la derecha!', 44, 185]], { bg: '#2f4f6f', fg: '#fff', border: '#fff' }), 1, -260],
    [textTex([['NEBRASKA:', 70, 85], ['honestamente, no es para todos', 32, 180]], { bg: '#fff', fg: '#c8102e', border: '#c8102e' }), -1, -520],
    [textTex([['OMAHA', 90, 90], ['STEAKS', 90, 185]], { bg: '#111', fg: '#f2c14e', border: '#f2c14e' }), 1, -780],
    [textTex([['GO BIG RED!', 110, 128]], { bg: '#c8102e', fg: '#fff', border: '#fff' }), -1, -1020],
  ];
  for (const [tex, side, z] of boards) {
    const b = makeBillboard(tex, 10, 4);
    b.position.set(side * (HALF_W + 9), 0, startZ + z);
    b.rotation.y = -side * 0.25;
    g.add(b);
  }
  const flagTex = textTex([['★', 90, 80], ['NEBRASKA', 46, 160]], { w: 300, h: 200, bg: '#1e3f8f', fg: '#d4af37' });
  const flag = makeFlag(flagTex);
  flag.position.set(-(HALF_W + 2.2), 0, startZ - 45);
  g.add(flag);
  scene.add(g);
}
buildNebraska(NE_START_Z, NE_END_Z);

function makeNebraskaObstacle(g, type) {
  if (type === 'low') {
    // Bebedero de ganado: saltar
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, LANE_W * 0.85, 16, 1, false, 0, Math.PI), neMats.trough);
    tank.rotation.z = Math.PI / 2; tank.rotation.x = Math.PI;
    tank.position.y = 0.72;
    const water = box(LANE_W * 0.84, 0.05, 1.3, neMats.water);
    water.position.y = 0.62;
    g.add(tank, water);
    return [0, 0.8, 0.5];
  }
  if (type === 'high') {
    // Barrera de paso a nivel bajada: pasar por abajo
    const stripes = canvasTex((x, w, h) => {
      for (let k = 0; k < 8; k++) { x.fillStyle = k % 2 ? '#c8102e' : '#f4f4f4'; x.fillRect((k * w) / 8, 0, w / 8 + 1, h); }
    });
    const arm = new THREE.Mesh(new THREE.BoxGeometry(LANE_W * 1.0, 0.3, 0.2), new THREE.MeshLambertMaterial({ map: stripes }));
    arm.position.y = 1.55;
    const post = box(0.25, 2.6, 0.25, neMats.white);
    post.position.set(LANE_W * 0.47, 1.3, 0.3);
    const cross = box(1.4, 0.2, 0.05, neMats.white);
    cross.position.set(LANE_W * 0.47, 2.45, 0.3); cross.rotation.z = 0.6;
    const cross2 = cross.clone(); cross2.rotation.z = -0.6;
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff2b2b }));
    lamp.position.set(LANE_W * 0.47, 1.9, 0.1);
    g.add(arm, post, cross, cross2, lamp);
    animated.push((dt, t) => { lamp.visible = Math.floor(t * 3) % 2 === 0; });
    return [1.1, 1.8, 0.2];
  }
  if (type === 'car') {
    // Choclo gigante tirado en la ruta: se puede saltar
    const cob = new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 1.4, 6, 12), neMats.cob);
    cob.rotation.z = Math.PI / 2;
    cob.position.y = 0.6;
    g.add(cob);
    for (const sx of [-1, 1]) {
      const husk = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.4, 6), neMats.husk);
      husk.rotation.z = sx * Math.PI / 2;
      husk.position.set(sx * 1.05, 0.6, 0);
      g.add(husk);
    }
    return [0, 1.55, 0.7];
  }
  // Camión con acoplado de ganado: cambiarse de carril
  const cab = box(LANE_W * 0.75, 2.4, 2.2, neMats.red);
  cab.position.set(0, 1.5, -2.6);
  const glass = box(LANE_W * 0.7, 0.8, 0.05, desertMats.dark);
  glass.position.set(0, 2.1, -3.71);
  const trailer = box(LANE_W * 0.8, 2.6, 5, neMats.trailer);
  trailer.position.set(0, 1.7, 1.1);
  g.add(cab, glass, trailer);
  for (let k = 0; k < 6; k++) {
    for (const sx of [-1, 1]) {
      const slot = box(0.05, 0.25, 0.55, desertMats.dark);
      slot.position.set(sx * LANE_W * 0.401, 2.3, -1 + k * 0.8);
      g.add(slot);
    }
  }
  for (const zz of [-2.6, 0, 2.6]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, LANE_W * 0.82, 12), desertMats.dark);
    wheel.rotation.z = Math.PI / 2; wheel.position.set(0, 0.45, zz);
    g.add(wheel);
  }
  return [0, 2.8, 3.7];
}

function makeKansasObstacle(g, type) {
  if (type === 'low') {
    // Cajones de choclos: saltar
    for (const sx of [-0.6, 0.6]) {
      const crate = box(1.1, 0.6, 0.8, ksMats.crate);
      crate.position.set(sx, 0.3, 0);
      g.add(crate);
      for (let k = 0; k < 4; k++) {
        const corn = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.35, 3, 6), ksMats.corn);
        corn.rotation.z = Math.PI / 2;
        corn.position.set(sx - 0.33 + k * 0.22, 0.68, (k % 2) * 0.15 - 0.07);
        g.add(corn);
      }
    }
    return [0, 0.8, 0.25];
  }
  if (type === 'high') {
    // Brazo de un regador de pivote: pasar por abajo
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, LANE_W * 1.05, 10), ksMats.pipe);
    pipe.rotation.z = Math.PI / 2;
    pipe.position.y = 1.6;
    g.add(pipe);
    for (const sx of [-1, 1]) {
      const legA = box(0.1, 1.9, 0.1, ksMats.pipe);
      legA.position.set(sx * LANE_W * 0.45, 0.95, -0.2); legA.rotation.x = 0.15;
      const legB = box(0.1, 1.9, 0.1, ksMats.pipe);
      legB.position.set(sx * LANE_W * 0.45, 0.95, 0.2); legB.rotation.x = -0.15;
      g.add(legA, legB);
    }
    for (let k = -2; k <= 2; k++) {
      const drop = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.5, 4), ksMats.pipe);
      drop.position.set(k * 0.5, 1.3, 0);
      g.add(drop);
    }
    return [1.1, 1.8, 0.2];
  }
  if (type === 'car') {
    // La bola de hilo más grande del mundo (versión de bolsillo): se puede saltar
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.78, 18, 14), ksMats.twine);
    ball.position.y = 0.78;
    ball.castShadow = true;
    g.add(ball);
    for (let k = 0; k < 5; k++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.79, 0.025, 4, 28), ksMats.twineDark);
      ring.position.y = 0.78;
      ring.rotation.set(Math.random() * 3, Math.random() * 3, 0);
      g.add(ring);
    }
    return [0, 1.55, 0.8];
  }
  // Cosechadora roja: cambiarse de carril
  const body = box(LANE_W * 0.75, 2.2, 4.5, ksMats.combine);
  body.position.set(0, 1.6, 0.6);
  const cab = box(LANE_W * 0.55, 1.2, 1.3, desertMats.dark);
  cab.position.set(0, 3.3, -0.8);
  const header = box(LANE_W * 0.95, 0.7, 1, ksMats.combineDark);
  header.position.set(0, 0.6, -2.2);
  const reel = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, LANE_W * 0.9, 10), ksMats.corn);
  reel.rotation.z = Math.PI / 2; reel.position.set(0, 1.1, -2.3);
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 2.4, 8), ksMats.combine);
  spout.rotation.z = Math.PI / 2.6; spout.position.set(0.9, 2.9, 1.4);
  g.add(body, cab, header, reel, spout);
  for (const sx of [-1, 1]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.5, 14), desertMats.dark);
    wheel.rotation.z = Math.PI / 2; wheel.position.set(sx * LANE_W * 0.4, 0.85, -0.4);
    g.add(wheel);
  }
  return [0, 2.8, 2.7];
}

function makeOklahomaObstacle(g, type) {
  if (type === 'low') {
    // Cerca de madera para saltar
    for (const y of [0.3, 0.65]) {
      const rail = box(LANE_W * 0.9, 0.14, 0.12, okMats.fence);
      rail.position.y = y;
      g.add(rail);
    }
    for (const sx of [-1, 0, 1]) {
      const p = box(0.14, 0.85, 0.14, desertMats.woodDark);
      p.position.set(sx * LANE_W * 0.42, 0.42, 0);
      g.add(p);
    }
    return [0, 0.8, 0.25];
  }
  if (type === 'high') {
    // Cartel de la Ruta 66 colgando: pasar por abajo
    const sign = new THREE.Mesh(new THREE.BoxGeometry(LANE_W * 0.95, 0.6, 0.15), [
      desertMats.metal, desertMats.metal, desertMats.metal, desertMats.metal,
      new THREE.MeshBasicMaterial({ map: textTex([['ROUTE 66', 130, 128]], { bg: '#fff', fg: '#111', border: '#111' }) }), desertMats.metal,
    ]);
    sign.position.y = 1.55;
    g.add(sign);
    for (const sx of [-1, 1]) {
      const p = box(0.15, 2.2, 0.15, desertMats.metal);
      p.position.set(sx * LANE_W * 0.44, 1.1, 0);
      g.add(p);
    }
    return [1.1, 1.8, 0.2];
  }
  if (type === 'car') {
    // Fardo redondo de heno: se puede saltar
    const bale = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, LANE_W * 0.7, 18), desertMats.hay);
    bale.rotation.z = Math.PI / 2;
    bale.position.y = 0.75;
    bale.castShadow = true;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.77, 0.77, 0.12, 18), desertMats.hayBand);
    band.rotation.z = Math.PI / 2;
    band.position.y = 0.75;
    g.add(bale, band);
    return [0, 1.55, 0.8];
  }
  // Tractor verde: hay que cambiarse de carril
  const body = box(LANE_W * 0.7, 1.4, 3, okMats.green);
  body.position.set(0, 1.4, 0.3);
  const cab = box(LANE_W * 0.6, 1.4, 1.4, okMats.greenDark);
  cab.position.set(0, 2.6, 1);
  const glass = box(LANE_W * 0.62, 0.8, 1.3, desertMats.dark);
  glass.position.set(0, 2.75, 1);
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.2, 8), desertMats.dark);
  pipe.position.set(0.5, 2.6, -0.8);
  g.add(body, cab, glass, pipe);
  for (const sx of [-1, 1]) {
    const back = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.5, 16), desertMats.dark);
    back.rotation.z = Math.PI / 2; back.position.set(sx * LANE_W * 0.4, 1, 1.2);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.52, 12), okMats.yellow);
    rim.rotation.z = Math.PI / 2; rim.position.copy(back.position);
    const front = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.4, 14), desertMats.dark);
    front.rotation.z = Math.PI / 2; front.position.set(sx * LANE_W * 0.36, 0.55, -1);
    g.add(back, rim, front);
  }
  return [0, 2.8, 1.6];
}
function updateScenery(dt, t) { for (const f of animated) f(dt, t); }
function hideBuildingsInDesert(b) {
  const z = b.position.z;
  b.visible = !((z < DESERT_START_Z + 25 && z > DESERT_END_Z - 25) || (z < OK_START_Z + 25 && z > OK_END_Z - 25) || (z < KS_START_Z + 25 && z > KS_END_Z - 25) || (z < NE_START_Z + 25 && z > NE_END_Z - 25));
}

// Obstáculos del desierto (misma caja de choque que los de la ciudad)
function makeDesertObstacle(g, type) {
  if (type === 'low') {
    // Arbusto rodante: gira mientras está en la ruta
    const ball = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const s = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 1), new THREE.MeshLambertMaterial({ color: 0x9c7a4c, wireframe: true }));
      s.rotation.set(i, i * 2, i * 0.5);
      ball.add(s);
    }
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 0), desertMats.tumble);
    ball.add(core);
    ball.position.y = 0.5;
    for (const sx of [-0.62, 0.62]) {
      const b = ball.clone();
      b.position.x = sx;
      g.add(b);
      g.userData.spin = g.userData.spin || [];
      g.userData.spin.push(b);
    }
    return [0, 0.8, 0.25];
  }
  if (type === 'high') {
    // Tranquera de rancho con cartel arriba
    const sign = new THREE.Mesh(new THREE.BoxGeometry(LANE_W * 0.95, 0.55, 0.15), [
      desertMats.wood, desertMats.wood, desertMats.wood, desertMats.wood,
      new THREE.MeshBasicMaterial({ map: textTex([['RANCH', 150, 128]], { bg: '#8b5a2b', fg: '#f4ede1' }) }), desertMats.wood,
    ]);
    sign.position.y = 1.55;
    g.add(sign);
    for (const sx of [-1, 1]) {
      const p = box(0.25, 2.2, 0.25, desertMats.woodDark);
      p.position.set(sx * LANE_W * 0.44, 1.1, 0);
      g.add(p);
    }
    return [1.1, 1.8, 0.2];
  }
  if (type === 'car') {
    // Fardos de heno: se pueden saltar
    for (const [x, y] of [[-0.55, 0.45], [0.55, 0.45], [0, 1.15]]) {
      const bale = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.6, 14), desertMats.hay);
      bale.rotation.x = Math.PI / 2;
      bale.position.set(x, y, 0);
      bale.castShadow = true;
      g.add(bale);
    }
    return [0, 1.55, 0.9];
  }
  // Cactus gigante: hay que cambiarse de carril
  const c = makeCactus(4.5);
  g.add(c);
  return [0, 2.8, 0.6];
}

function smooth01(t) {
  const k = Math.max(0, Math.min(1, t));
  return k * k * (3 - 2 * k);
}
// 1 dentro del tramo, 0 afuera, con transición suave en las bocas.
function zoneFactor(z, startZ, endZ, hasEntrance) {
  const exit = smooth01((z - (endZ - 12)) / 45);
  const enter = hasEntrance ? smooth01(((startZ + 12) - z) / 45) : 1;
  return Math.min(exit, enter);
}
function zoneAt(z) {
  if (z <= MINE_START_Z && z > MINE_END_Z) return 'mine';
  if (z <= TUNNEL_START_Z && z > TUNNEL_END_Z) return 'tunnel';
  if (z <= DESERT_START_Z && z > DESERT_END_Z) return 'desert';
  if (z <= OK_START_Z && z > OK_END_Z) return 'oklahoma';
  if (z <= KS_START_Z && z > KS_END_Z) return 'kansas';
  if (z <= NE_START_Z && z > NE_END_Z) return 'nebraska';
  return 'city';
}
function applyAmbience(z) {
  const fm = zoneFactor(z, MINE_START_Z, MINE_END_Z, false);
  const ft = zoneFactor(z, TUNNEL_START_Z, TUNNEL_END_Z, true);
  const fd = zoneFactor(z, DESERT_START_Z, DESERT_END_Z, true);
  const fo = zoneFactor(z, OK_START_Z, OK_END_Z, true);
  const fk = zoneFactor(z, KS_START_Z, KS_END_Z, true);
  const fn = zoneFactor(z, NE_START_Z, NE_END_Z, true);
  scene.background.copy(SKY).lerp(DESERT_SKY, fd * 0.7).lerp(OK_SKY, fo * 0.8).lerp(KS_SKY, fk * 0.7).lerp(NE_SKY, fn * 0.7).lerp(MINE_DARK, fm).lerp(TUNNEL_DARK, ft);
  scene.fog.color.copy(scene.background);
  const f = Math.max(fm, ft);
  scene.fog.far = VIEW_AHEAD - fm * 65 - ft * 50;
  sun.intensity = 1.6 - f * 1.3 + fd * 0.3;
  sidewalk.material.color.setHex(0xb9b2a5).lerp(desertMats.sand.color, fd).lerp(okMats.wheat.color, fo).lerp(ksMats.grass.color, fk).lerp(neMats.soil.color, fn);
  sun.intensity -= fo * 0.35;
  hemi.intensity = 1.1 - fm * 0.35 - ft * 0.45;
  hemi.color.setHex(0xffffff).lerp(new THREE.Color(0xffc38a), fm);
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

// Chuy: camisa roja, sombrero y poncho
function stripeTexture(colors, w = 128, h = 128, horizontal = true) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  const n = colors.length;
  colors.forEach((col, i) => {
    g.fillStyle = col;
    if (horizontal) g.fillRect(0, (i * h) / n, w, h / n + 1);
    else g.fillRect((i * w) / n, 0, w / n + 1, h);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const capRunner = new THREE.Group();
const hatMat = mat(0xd9a441);
const hatBand = mat(0xb5232f);
const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.66, 0.05, 28), hatMat);
hatBrim.position.y = 2.12;
const hatRim = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.035, 6, 28), hatMat);
hatRim.rotation.x = Math.PI / 2;
hatRim.position.y = 2.16;
const hatCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.25, 0.42, 20), hatMat);
hatCrown.position.y = 2.35;
const hatStripe = new THREE.Mesh(new THREE.CylinderGeometry(0.235, 0.245, 0.07, 20), hatBand);
hatStripe.position.y = 2.2;
for (const m of [hatBrim, hatCrown]) m.castShadow = true;
capRunner.add(hatBrim, hatRim, hatCrown, hatStripe);
// Poncho: una pirámide truncada de tela a rayas sobre los hombros
const ponchoTex = stripeTexture(['#b5232f', '#f2c14e', '#2a9d8f', '#f2c14e', '#b5232f', '#f4ede1', '#b5232f', '#2a9d8f', '#f2c14e', '#b5232f']);
const poncho = new THREE.Mesh(
  new THREE.CylinderGeometry(0.2, 0.68, 0.8, 4, 1, true),
  new THREE.MeshLambertMaterial({ map: ponchoTex, side: THREE.DoubleSide }),
);
poncho.rotation.y = Math.PI / 4;
poncho.position.y = 1.32;
poncho.castShadow = true;
const fringe = new THREE.Mesh(new THREE.CylinderGeometry(0.69, 0.72, 0.08, 4, 1, true), new THREE.MeshLambertMaterial({ color: 0xf4ede1, side: THREE.DoubleSide }));
fringe.rotation.y = Math.PI / 4;
fringe.position.y = 0.9;
capRunner.add(poncho, fringe);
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

// ---------- Modo Dinero: Don Billete (disfrazado de plata) y el Recaudador ----------
const billTex = canvasTex((x, w, h) => {
  x.fillStyle = '#7fb069'; x.fillRect(0, 0, w, h);
  x.strokeStyle = '#2d6a4f'; x.lineWidth = 8; x.strokeRect(8, 8, w - 16, h - 16);
  x.beginPath(); x.arc(w / 2, h / 2, w * 0.3, 0, Math.PI * 2); x.fillStyle = '#b7e4c7'; x.fill();
  x.fillStyle = '#1b4332'; x.font = `bold ${w * 0.5}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText('$', w / 2, h / 2 + 4);
  x.font = `bold ${w * 0.14}px sans-serif`;
  x.fillText('100', w * 0.18, h * 0.14); x.fillText('100', w * 0.82, h * 0.86);
}, 256, 300);
billTex.wrapS = billTex.wrapT = THREE.ClampToEdgeWrapping;
const coinTex = canvasTex((x, w, h) => {
  x.fillStyle = '#f2c14e'; x.fillRect(0, 0, w, h);
  x.strokeStyle = '#b8860b'; x.lineWidth = 10; x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 8, 0, Math.PI * 2); x.stroke();
  x.fillStyle = '#8a6100'; x.font = `bold ${w * 0.62}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillText('$', w / 2, h / 2 + 4);
});
coinTex.wrapS = coinTex.wrapT = THREE.ClampToEdgeWrapping;
const coinMats = [mat(0xd4a017), new THREE.MeshLambertMaterial({ map: coinTex }), new THREE.MeshLambertMaterial({ map: coinTex })];

const moneyHat = new THREE.Group();
// Galera verde con una moneda de oro gigante adelante
const topHat = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.42, 18), mat(0x2d6a4f));
topHat.position.y = 2.38;
const topBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.04, 18), mat(0x2d6a4f));
topBrim.position.y = 2.18;
const hatCoin = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 20), coinMats);
hatCoin.rotation.x = Math.PI / 2;
hatCoin.position.set(0, 2.38, 0.26);
moneyHat.add(topHat, topBrim, hatCoin);
// El disfraz: un billete gigante tipo sándwich, con el $ adelante y atrás
const billMats = [mat(0x2d6a4f), mat(0x2d6a4f), mat(0x2d6a4f), mat(0x2d6a4f),
  new THREE.MeshLambertMaterial({ map: billTex }), new THREE.MeshLambertMaterial({ map: billTex })];
const bill = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.25, 0.5), billMats);
bill.position.y = 1.22;
bill.castShadow = true;
moneyHat.add(bill);
const moneyRunner = makeCharacter({ shirt: 0x40916c, pants: 0x1b4332, skin: 0xe0ac69, hat: moneyHat });

const taxHat = new THREE.Group();
const hair = new THREE.Mesh(new THREE.SphereGeometry(0.295, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2.3), mat(0x3a3a3a));
hair.position.y = 1.96;
taxHat.add(hair);
for (const sx of [-1, 1]) {
  const lens = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.02, 6, 14), mat(0x111111));
  lens.position.set(sx * 0.11, 1.98, -0.27);
  taxHat.add(lens);
}
const tie = box(0.12, 0.5, 0.03, mat(0xc1121f));
tie.position.set(0, 1.4, -0.23);
const collar = box(0.3, 0.12, 0.03, mat(0xffffff));
collar.position.set(0, 1.64, -0.225);
taxHat.add(tie, collar);
const taxman = makeCharacter({ shirt: 0x6c717c, pants: 0x3a3d44, skin: 0xe8c4a0, hat: taxHat, backLabel: makeLabel('FISCO', '#6c717c', '#ffffff') });
const briefcase = box(0.14, 0.4, 0.55, mat(0x5c3a1e));
briefcase.position.set(0, -0.95, 0);
taxman.userData.arms[1].add(briefcase);

// ---------- Modo Pibe: Nico (gorra, mochila, zapatillas) y el Señor Naranja ----------
const kidHat = new THREE.Group();
const kidCap = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x2a9d8f));
kidCap.position.y = 1.98;
const kidVisor = box(0.36, 0.04, 0.3, mat(0x2a9d8f));
kidVisor.position.set(0, 2.0, 0.36); // gorra para atrás
const backpack = box(0.6, 0.7, 0.3, mat(0xf77f00));
backpack.position.set(0, 1.3, 0.36);
const packPocket = box(0.42, 0.3, 0.08, mat(0xd35400));
packPocket.position.set(0, 1.15, 0.54);
kidHat.add(kidCap, kidVisor, backpack, packPocket);
const kid = makeCharacter({ shirt: 0xffd23f, pants: 0x3a6ea5, skin: 0xd8a47f, hat: kidHat });
for (const leg of kid.userData.legs) {
  const shoe = box(0.3, 0.16, 0.42, mat(0xffffff));
  shoe.position.set(0, -0.82, -0.06);
  const sole = box(0.31, 0.05, 0.43, mat(0xe63946));
  sole.position.set(0, -0.9, -0.06);
  leg.add(shoe, sole);
}
kid.userData.body.scale.setScalar(0.85);

const orangeHat = new THREE.Group();
const blond = new THREE.Mesh(new THREE.SphereGeometry(0.31, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2.2), mat(0xf4d35e));
blond.position.y = 1.97;
const swoop = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.42, 4, 10), mat(0xf4d35e));
swoop.rotation.z = Math.PI / 2;
swoop.position.set(0.03, 2.2, -0.2);
orangeHat.add(blond, swoop);
const longTie = box(0.13, 0.75, 0.03, mat(0xc1121f));
longTie.position.set(0, 1.27, -0.23);
const whiteCollar = box(0.32, 0.14, 0.03, mat(0xffffff));
whiteCollar.position.set(0, 1.64, -0.225);
orangeHat.add(longTie, whiteCollar);
const orangeMan = makeCharacter({ shirt: 0x1f3a93, pants: 0x1f3a93, skin: 0xf08a3c, hat: orangeHat });
orangeMan.userData.body.scale.set(1.12, 1, 1.15); // más ancho

// Cada "elenco" se monta dentro del mismo personaje (runner / agent), así el resto del juego no cambia.
function adoptBody(target, donor) {
  target.add(donor.userData.body);
  return { body: donor.userData.body, legs: donor.userData.legs, arms: donor.userData.arms };
}
runner.userData.variants = { mexicano: { ...runner.userData }, dinero: adoptBody(runner, moneyRunner), pibe: adoptBody(runner, kid) };
agent.userData.variants = { mexicano: { ...agent.userData }, dinero: adoptBody(agent, taxman), pibe: adoptBody(agent, orangeMan) };
delete runner.userData.variants.mexicano.variants;
delete agent.userData.variants.mexicano.variants;

const CASTS = {
  mexicano: {
    runner: 'Chuy', agent: 'Agente Johnson', agentShort: 'el agente', runnerIcon: '🏃', agentIcon: '👮',
    item: '🌮', shoot: '🔫', lines: LINES_MX,
    intro: 'Chuy sale de trabajar y el agente Johnson anda con ganas de cumplir su cuota. Corre, esquiva y junta tacos.',
    escaped: 'Johnson va a tener que explicarle a su jefe.',
  },
  dinero: {
    runner: 'Don Billete', agent: 'El Recaudador', agentShort: 'el recaudador', runnerIcon: '💵', agentIcon: '💼',
    item: '🪙', shoot: '📄', lines: LINES_DINERO,
    intro: 'Don Billete salió disfrazado de plata y el recaudador de impuestos quiere cobrarle hasta el disfraz. Corre, esquiva y junta monedas.',
    escaped: 'El recaudador va a tener que llenar el formulario de contribuyente prófugo.',
  },
  pibe: {
    runner: 'Nico', agent: 'El Señor Naranja', agentShort: 'el Señor Naranja', runnerIcon: '🧢', agentIcon: '🍊',
    item: '🍭', shoot: '📄', lines: LINES_PIBE,
    intro: 'Nico le hizo un dibujo en la pared al Señor Naranja y no le gustó cómo quedó el pelo. Corre, esquiva y junta chupetines.',
    escaped: 'El Señor Naranja dice que igual ganó él, por muchísimo.',
  },
};
let castId = 'mexicano';
let CAST = CASTS.mexicano;
function applyCast(id) {
  if (!CASTS[id]) id = 'mexicano';
  castId = id; CAST = CASTS[id]; LINES = CAST.lines;
  for (const ch of [runner, agent]) {
    const v = ch.userData.variants;
    for (const k in v) v[k].body.visible = false;
    Object.assign(ch.userData, v[id]);
    // Si hay un modelo propio cargado (skins.js), el cuerpo armado acá queda oculto.
    v[id].body.visible = !ch.userData.skin;
  }
  const t = (id2, txt) => { const el = document.getElementById(id2); if (el) el.textContent = txt; };
  t('bubbleRunnerName', CAST.runner); t('bubbleAgentName', CAST.agent);
  t('startIntro', CAST.intro);
  t('mpIntro', `Uno es ${CAST.runner} y el otro es ${CAST.agentShort}. ${CAST.runner} gana si se aleja lo suficiente; ${CAST.agentShort} gana si lo alcanza.`);
  t('roleRunner', `${CAST.runner} ${CAST.runnerIcon}`);
  t('roleAgent', `${CAST.agent.replace(/^El /, '')} ${CAST.agentIcon}`);
  t('shootBtn', CAST.shoot);
  for (const b of document.querySelectorAll('[data-cast]')) b.className = b.dataset.cast === id ? 'sel' : 'alt';
  localStorage.setItem('runner-cast', id);
}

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

const mineMats = { wood: mat(0x8b5a2b), woodDark: mat(0x5c3a1e), cart: mat(0x6d7178), cartRim: mat(0x3f4348), ore: mat(0x4a3a2c), gold: mat(0xe9c46a) };
// Obstáculos con aspecto de mina: misma caja de choque que los de la ciudad.
function makeMineObstacle(g, type) {
  if (type === 'low') {
    for (const sx of [-0.55, 0.55]) {
      const crate = box(1.05, 0.8, 0.8, mineMats.wood);
      crate.position.set(sx, 0.4, 0);
      const band = box(1.07, 0.1, 0.82, mineMats.woodDark);
      band.position.set(sx, 0.55, 0);
      g.add(crate, band);
    }
    return [0, 0.8, 0.25];
  }
  if (type === 'high') {
    const beam = box(LANE_W * 0.95, 0.45, 0.4, mineMats.wood);
    beam.position.y = 1.55;
    g.add(beam);
    for (const sx of [-1, 1]) {
      const p = box(0.25, 1.8, 0.25, mineMats.woodDark);
      p.position.set(sx * LANE_W * 0.42, 0.9, 0);
      g.add(p);
    }
    return [1.1, 1.8, 0.2];
  }
  // Dos carritos mineros cargados de roca
  for (const zz of [-1.8, 1.8]) {
    const body = box(LANE_W * 0.78, 1.5, 3.2, mineMats.cart);
    body.position.set(0, 1.15, zz);
    const rim = box(LANE_W * 0.82, 0.15, 3.3, mineMats.cartRim);
    rim.position.set(0, 1.95, zz);
    const load = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mineMats.ore);
    load.scale.set(LANE_W * 0.36, 0.55, 1.5);
    load.position.set(0, 1.95, zz);
    const nugget = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18), mineMats.gold);
    nugget.position.set(0.3, 2.35, zz - 0.4);
    g.add(body, rim, load, nugget);
    for (const wz of [-1, 1]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, LANE_W * 0.85, 12), mineMats.cartRim);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(0, 0.32, zz + wz * 1.05);
      g.add(wheel);
    }
  }
  return [0, 2.8, 3.5];
}

// Autos: todos con el mismo diseño, cada uno de un color. Son más bajos que los
// autobuses, así que se pueden saltar.
const CAR_COLORS = [0xe63946, 0x1d6fb8, 0xf4a261, 0x2a9d8f, 0xf1c40f, 0x8e44ad, 0xecf0f1, 0x2d3436, 0x27ae60, 0xff7eb6];
const carMats = { glass: mat(0x1d2b3a), tire: mat(0x222222), light: new THREE.MeshBasicMaterial({ color: 0xfff3c4 }), tail: new THREE.MeshBasicMaterial({ color: 0xff3b3b }), bumper: mat(0x9aa3a8) };
let nextCarColor = 0;
function makeCar(g) {
  const paint = mat(CAR_COLORS[nextCarColor % CAR_COLORS.length]);
  const len = 3.8, w = LANE_W * 0.72;
  const body = box(w, 0.7, len, paint);
  body.position.y = 0.6;
  const cabin = box(w * 0.86, 0.6, len * 0.52, paint);
  cabin.position.set(0, 1.25, 0.15);
  const glass = box(w * 0.88, 0.42, len * 0.46, carMats.glass);
  glass.position.set(0, 1.27, 0.15);
  g.add(body, cabin, glass);
  for (const zz of [-len / 2 + 0.02, len / 2 - 0.02]) {
    const bumper = box(w * 1.02, 0.18, 0.12, carMats.bumper);
    bumper.position.set(0, 0.35, zz);
    g.add(bumper);
  }
  for (const sx of [-1, 1]) {
    const head = box(0.35, 0.16, 0.05, carMats.light);
    head.position.set(sx * w * 0.32, 0.72, -len / 2 - 0.01);
    const tail = box(0.35, 0.16, 0.05, carMats.tail);
    tail.position.set(sx * w * 0.32, 0.72, len / 2 + 0.01);
    g.add(head, tail);
    for (const zz of [-1.2, 1.2]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.3, 14), carMats.tire);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(sx * w * 0.48, 0.33, zz);
      g.add(wheel);
    }
  }
  return [0, 1.55, len / 2];
}

function makeObstacle(type, lane, zone = 'city') {
  const g = new THREE.Group();
  g.position.x = lane * LANE_W;
  let hit; // caja de colisión relativa: [minY, maxY, halfDepth]
  if (zone === 'mine') {
    hit = makeMineObstacle(g, type);
  } else if (zone === 'desert') {
    hit = makeDesertObstacle(g, type);
  } else if (zone === 'oklahoma') {
    hit = makeOklahomaObstacle(g, type);
  } else if (zone === 'kansas') {
    hit = makeKansasObstacle(g, type);
  } else if (zone === 'nebraska') {
    hit = makeNebraskaObstacle(g, type);
  } else if (type === 'low') {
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
  } else if (type === 'car') {
    hit = makeCar(g);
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
const coinGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.08, 22);
// Chupetín: disco con espiral de colores y palito
const lolliTex = canvasTex((x, w, h) => {
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h);
  x.lineWidth = 14; x.lineCap = 'round';
  const cols = ['#ff4d8d', '#ffd23f', '#3ec1d3', '#7bd389'];
  for (let k = 0; k < 4; k++) {
    x.strokeStyle = cols[k]; x.beginPath();
    for (let a = 0; a < Math.PI * 6; a += 0.1) {
      const r = (a / (Math.PI * 6)) * (w / 2 - 6), aa = a + (k * Math.PI) / 2;
      x.lineTo(w / 2 + Math.cos(aa) * r, h / 2 + Math.sin(aa) * r);
    }
    x.stroke();
  }
}, 256, 256);
lolliTex.wrapS = lolliTex.wrapT = THREE.ClampToEdgeWrapping;
const lolliGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.1, 24);
const lolliMats = [mat(0xff4d8d), new THREE.MeshLambertMaterial({ map: lolliTex }), new THREE.MeshLambertMaterial({ map: lolliTex })];
const stickGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.6, 6);
const stickMat = mat(0xffffff);
function makeTaco(lane, y, z) {
  const g = new THREE.Group();
  if (castId === 'pibe') {
    const candy = new THREE.Mesh(lolliGeo, lolliMats);
    candy.rotation.x = Math.PI / 2;
    candy.position.y = 0.15;
    const stick = new THREE.Mesh(stickGeo, stickMat);
    stick.position.y = -0.32;
    g.add(candy, stick);
    g.position.set(lane * LANE_W, y, z);
    g.userData = { lane, taken: false };
    scene.add(g);
    return g;
  }
  if (castId === 'dinero') {
    const coin = new THREE.Mesh(coinGeo, coinMats);
    coin.rotation.x = Math.PI / 2;
    g.add(coin);
    g.position.set(lane * LANE_W, y, z);
    g.userData = { lane, taken: false };
    scene.add(g);
    return g;
  }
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
  clearShots();
  nextShotT = 9 + Math.random() * 6; nextRandomTalk = 10 + Math.random() * 6; shotCooldown = 0;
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
  buildings.forEach((b, i) => { b.position.z = me.z - Math.floor(i / 2) * 10; hideBuildingsInDesert(b); });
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
  const zone = zoneAt(z);
  // En la ciudad, la mitad de los autobuses son autos de colores (con la semilla, igual para los dos jugadores).
  if (type === 'van' && zone !== 'mine' && rng() < 0.5) {
    type = 'car';
    nextCarColor = Math.floor(rng() * CAR_COLORS.length);
  }
  const o = makeObstacle(type, lane, zone);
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
    return (d.type === 'van' || d.type === 'car') && d.lane === target && Math.abs(o.position.z - me.z) < d.hit[2] + 0.4;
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
  else if (k === 'f' || k === 'e') agentShoot();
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
for (const b of document.querySelectorAll('[data-cast]')) b.onclick = () => { applyCast(b.dataset.cast); reset(null); };
applyCast(localStorage.getItem('runner-cast') || 'mexicano');
$('shootBtn').onclick = (e) => { e.currentTarget.blur(); agentShoot(); };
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
  $('shootBtn').classList.toggle('hidden', !(mode === 'mp' && myRole === 'agent'));
  ui.roleTag.textContent = mode === 'mp' ? (myRole === 'runner' ? `Sos ${CAST.runner} ${CAST.runnerIcon}` : `Sos ${CAST.agentShort} ${CAST.agentIcon}`) : '';
  ui.chaseLabel.textContent = mode === 'mp' ? 'Distancia entre los dos' : `Distancia con ${CAST.agentShort}`;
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

// ---------- Disparos del agente ----------
// Primero aparece el aviso "¡Tiene un arma!" y se marca en rojo el carril donde está Chuy.
// Al segundo sale el disparo por ese carril: se esquiva cambiándose de carril, saltando o deslizándose.
const SHOT_WARN = 1.0;
const SHOT_SPEED = 14; // cuánto más rápido que el corredor
let shots = [];
let nextShotT = 12, nextRandomTalk = 12, shotCooldown = 0;
const shotMat = new THREE.MeshBasicMaterial({ color: 0xffd23f });
const tariffMat = new THREE.MeshBasicMaterial({ map: textTex([['ARANCEL', 52, 80], ['200 %', 70, 170]], { w: 256, h: 256, bg: '#fff', fg: '#1f3a93', border: '#f08a3c' }) });
const ticketMat = new THREE.MeshBasicMaterial({ map: textTex([['MULTA', 70, 70], ['$$$', 80, 170]], { w: 256, h: 256, bg: '#fff', fg: '#c1121f', border: '#c1121f' }) });
const trailMat = new THREE.MeshBasicMaterial({ color: 0xff6b35, transparent: true, opacity: 0.6 });
function clearShots() {
  if (marker) { scene.remove(marker); marker = null; }
  for (const sh of shots) scene.remove(sh);
  shots = [];
}
const markerMat = new THREE.MeshBasicMaterial({ color: 0xff2e3f, transparent: true, opacity: 0.5, depthWrite: false });
let marker = null;
function scheduleShot() {
  const lane = runnerBody().lane;
  if (marker) scene.remove(marker);
  marker = new THREE.Mesh(new THREE.PlaneGeometry(LANE_W * 0.8, 30), markerMat);
  marker.rotation.x = -Math.PI / 2;
  marker.position.set(lane * LANE_W, 0.03, 0);
  marker.userData.lane = lane;
  scene.add(marker);
  setTimeout(() => {
    if (marker) { scene.remove(marker); marker = null; }
    if (state === 'play') fireShot(lane);
  }, SHOT_WARN * 1000);
}
function announceShot() {
  const [who, text] = pick(LINES.gun);
  say(who, text, 1600);
  scheduleShot();
}
function fireShot(lane) {
  const R = runnerBody();
  const g = new THREE.Group();
  const ball = castId !== 'mexicano'
    ? new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.65, 0.04), castId === 'pibe' ? tariffMat : ticketMat)
    : new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), shotMat);
  const trail = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.13, 1.6, 8), trailMat);
  trail.rotation.x = Math.PI / 2;
  trail.position.z = 0.85;
  g.add(ball, trail);
  g.position.set(lane * LANE_W, 1.35, R.z + 12);
  g.userData = { hit: false };
  scene.add(g);
  shots.push(g);
}
function updateShots(dt) {
  const R = runnerBody();
  const v = baseSpeed() + SHOT_SPEED;
  shots = shots.filter((sh) => {
    sh.position.z -= v * dt;
    // Sólo la pantalla de Chuy decide si le pegó (en solo, siempre).
    if (!sh.userData.hit && myRole === 'runner' && state === 'play' &&
        Math.abs(sh.position.z - R.z) < 0.6 && Math.abs(sh.position.x - R.x) < 0.8) {
      const top = R.y + (R.slide > 0 ? 0.9 : 2.0);
      if (R.y < 1.5 && top > 1.2) {
        sh.userData.hit = true;
        sh.visible = false;
        stumble(0.35);
      }
    }
    if (sh.position.z < R.z - 40 || sh.userData.hit) { scene.remove(sh); return false; }
    return true;
  });
}
// En multijugador dispara el jugador que es agente (tecla F o el botón).
function agentShoot() {
  if (mode !== 'mp' || myRole !== 'agent' || state !== 'play' || shotCooldown > 0) return;
  shotCooldown = 8;
  send({ t: 'shot' });
  announceShot();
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
  ui.overText.innerHTML = `${pick(LINES.caught)}<br><br><b>${d} m</b> · ${CAST.item} ${tacoCount} · Récord: ${best} m`;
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
      stumble(d.type === 'van' ? 0.6 : d.type === 'car' ? 0.5 : 0.45);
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
    shotCooldown = Math.max(0, shotCooldown - dt);
    $('shootBtn').disabled = shotCooldown > 0;
    if (mode === 'solo' && roundTime > nextShotT) {
      nextShotT = roundTime + 9 + Math.random() * 7;
      announceShot();
    }
    if (myRole === 'runner' && roundTime > nextRandomTalk) {
      nextRandomTalk = roundTime + 12 + Math.random() * 8;
      if (talkCooldown <= 0) talk('random');
    }
    ensureWorld(Math.min(me.z, mode === 'mp' ? other.z : me.z));
    cleanupWorld(Math.max(me.z, mode === 'mp' ? other.z : me.z));
    for (const b of buildings) if (b.position.z > Math.max(me.z, mode === 'mp' ? other.z : me.z) + 20) { b.position.z -= 140; hideBuildingsInDesert(b); }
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

  if (state === 'play' || state === 'over') updateShots(dt);
  if (marker) marker.position.z = runnerBody().z - 12;
  for (const tc of tacos) tc.rotation.y = t * 3;
  updateScenery(dt, t);
  for (const o of obstacles) if (o.userData.spin) for (const b of o.userData.spin) b.rotation.x -= dt * 6;

  road.position.z = me.z - 120;
  sidewalk.position.z = me.z - 120;
  roadTex.offset.y = me.z / 10;

  applyAmbience(me.z);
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
  ui.tacos.textContent = `${CAST.item} ${tacoCount}`;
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
      send({ t: 'role', hostRole, cast: castId });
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
  if (isHost) send({ t: 'role', hostRole, cast: castId });
}

function hostStartRound() {
  mpSeed = Math.floor(Math.random() * 2 ** 31);
  send({ t: 'start', seed: mpSeed, hostRole, cast: castId });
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
      if (m.cast && m.cast !== castId) applyCast(m.cast);
      if (!isHost) $('lobbyStatus').textContent = `Conectado. Vas a ser ${m.hostRole === 'runner' ? `${CAST.agentShort} ${CAST.agentIcon}` : `${CAST.runner} ${CAST.runnerIcon}`}. Esperando que el anfitrión empiece…`;
      break;
    case 'start':
      if (m.cast && m.cast !== castId) applyCast(m.cast);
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
    case 'shot':
      // El aviso llega como diálogo compartido; acá sólo programamos el disparo.
      scheduleShot();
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
    ? `${CAST.agent} alcanzó a ${CAST.runner} a los ${Math.floor(time)} s.<br>${pick(LINES.caught)}`
    : `${CAST.runner} se escapó a los ${Math.floor(time)} s. ${CAST.escaped}`;
  ui.overText.innerHTML = how + (tacosShown != null ? `<br><br>${CAST.item} ${tacosShown}` : '');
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
  $('shootBtn').classList.add('hidden');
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
  $('shootBtn').classList.add('hidden');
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
  get obstacleCount() { return obstacles.length; }, get marker() { return marker && [marker.position.x, marker.position.z, marker.visible, marker.parent === scene]; }, get rowIndex() { return rowIndex; },
  start: startSolo, move, jump, slide,
};
