// Carga modelos .glb propios (ver modelos/modelos.js) y los usa en lugar de los personajes de bloques.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MODELOS } from './modelos/modelos.js';

const mixers = [];

function findClip(clips, words) {
  return clips.find((c) => words.some((w) => c.name.toLowerCase().includes(w)));
}

async function loadSkin(character, cfg) {
  if (!cfg || !cfg.archivo) return;
  let gltf;
  try {
    gltf = await new GLTFLoader().loadAsync('modelos/' + cfg.archivo);
  } catch (e) {
    console.warn(`No se pudo cargar modelos/${cfg.archivo}; se usa el personaje de bloques.`, e);
    return;
  }
  const model = gltf.scene;
  model.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });

  // Escala y posición automáticas: pies en el suelo, centrado, con la altura pedida.
  const holder = new THREE.Group();
  holder.add(model);
  holder.rotation.y = THREE.MathUtils.degToRad(cfg.girarY ?? 180);
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const s = (cfg.alto || 2) / (size.y || 1);
  model.scale.setScalar(s);
  const box2 = new THREE.Box3().setFromObject(model);
  const c = box2.getCenter(new THREE.Vector3());
  model.position.set(-c.x, -box2.min.y, -c.z);

  // El "slide" gira este grupo si el modelo no trae animación de deslizarse.
  const pose = new THREE.Group();
  pose.add(holder);
  character.add(pose);
  character.userData.body.visible = false;

  const clips = gltf.animations || [];
  const mixer = new THREE.AnimationMixer(model);
  mixers.push(mixer);
  const act = (clip) => (clip ? mixer.clipAction(clip) : null);
  const run = act(findClip(clips, ['correr', 'run']) || clips[0]);
  const jump = act(findClip(clips, ['saltar', 'jump']));
  const slide = act(findClip(clips, ['deslizar', 'slide']));
  if (run) run.play();
  character.userData.skin = { pose, mixer, run, jump, slide, current: run };
}

export function loadSkins(runner, agent) {
  return Promise.all([loadSkin(runner, MODELOS.corredor), loadSkin(agent, MODELOS.perseguidor)]);
}

export function updateSkins(dt) {
  for (const m of mixers) m.update(dt);
}

// Elige la animación según lo que hace el personaje. Devuelve false si no tiene modelo propio.
export function animateSkin(ch, speed, airborne, sliding) {
  const sk = ch.userData.skin;
  if (!sk) return false;
  let want = sk.run;
  if (airborne && sk.jump) want = sk.jump;
  if (sliding && sk.slide) want = sk.slide;
  if (want && want !== sk.current) {
    want.reset().play();
    if (sk.current) sk.current.crossFadeTo(want, 0.15, false);
    sk.current = want;
  }
  if (sk.run) sk.run.timeScale = Math.max(0.3, speed / 18);
  // Sin animación de deslizarse: se inclina hacia atrás. Sin animaciones: rebota.
  sk.pose.rotation.x = sliding && !sk.slide ? 1.2 : 0;
  sk.pose.position.y = sliding && !sk.slide ? 0.25 : (!sk.run && !airborne ? Math.abs(Math.sin(performance.now() / 1000 * speed * 0.9)) * 0.08 : 0);
  return true;
}
