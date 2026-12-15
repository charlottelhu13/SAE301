/* Univers Mario · Multivers Escape (SAÉ 301) — version 0.1.0 : la base
   Le moteur de rendu démarre et affiche une scène de test (sol + cube).
   Les versions suivantes remplacent cette scène par l'île, puis ajoutent le joueur, les lunes et l'interface. */
import * as THREE from 'three';
import { DATA } from './data.js';
import { $, tick } from './core/utils.js';
import { game } from './core/state.js';
import { initRenderer, render } from './core/renderer.js';

function setLoad(txt, pct){ $('#loadTxt').textContent = txt; $('#loadBar').style.width = pct + '%'; }
function hideLoader(){ const l = $('#loader'); l.classList.add('done'); setTimeout(() => l.remove(), 700); }

let cube;
async function start(){
  if (!initRenderer()) { setLoad('WebGL n’est pas disponible sur cet appareil.', 100); return; }
  const { scene, camera } = game;
  setLoad('Préparation de la scène…', 50); await tick();
  scene.background = new THREE.Color('#8fd3ff');
  scene.add(new THREE.HemisphereLight('#ffffff', '#4a8a3a', 1.2));
  const sun = new THREE.DirectionalLight('#fff3d6', 2); sun.position.set(5, 10, 4); scene.add(sun);
  const sol = new THREE.Mesh(new THREE.CircleGeometry(12, 48), new THREE.MeshStandardMaterial({ color: '#5fc24a' }));
  sol.rotation.x = -Math.PI / 2; scene.add(sol);
  cube = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 1.6), new THREE.MeshStandardMaterial({ color: '#f4c430' }));
  cube.position.y = 1.5; scene.add(cube);
  camera.position.set(0, 5, 10); camera.lookAt(0, 1, 0);
  console.info(`[v0.1.0] données chargées : ${DATA.points.length} points, ${DATA.lunes.length} lunes, ${DATA.pouvoirs.length} pouvoirs`);
  setLoad('C’est parti !', 100); hideLoader(); game.mode = 'play';
  requestAnimationFrame(frame);
}

const clock = new THREE.Clock();
function frame(){
  requestAnimationFrame(frame);
  const dt = Math.min(clock.getDelta(), 1 / 20);
  game.time += dt;
  cube.rotation.y += dt; cube.position.y = 1.5 + Math.sin(game.time * 2) * 0.3;
  render();
}

start().catch(err => { console.error(err); setLoad('Oups, la scène n’a pas pu se charger. Recharge la page.', 100); });
