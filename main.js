const canvas = document.getElementById('webgl');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 8, 15);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// LIGHT
scene.add(new THREE.AmbientLight(0xffffff, 1));

// LOAD MODEL
const loader = new THREE.GLTFLoader();
const hotspots3D = {};

loader.load('riverstone.gltf', (gltf) => {
  scene.add(gltf.scene);

  // These names MUST match empties in Blender
  hotspots3D.inbound = gltf.scene.getObjectByName('HOTSPOT_Inbound');
  hotspots3D.storage = gltf.scene.getObjectByName('HOTSPOT_Storage');
  hotspots3D.cold = gltf.scene.getObjectByName('HOTSPOT_Cold');
  hotspots3D.outbound = gltf.scene.getObjectByName('HOTSPOT_Outbound');
});

// CAMERA TARGETS (same as Verge3D)
const cameraTargets = {
  inbound: new THREE.Vector3(0, 3, 5),
  storage: new THREE.Vector3(5, 3, 5),
  cold: new THREE.Vector3(-5, 3, 5),
  outbound: new THREE.Vector3(0, 3, -5),
};

let currentTarget = camera.position.clone();

// LEFT MENU / HOTSPOT CLICK
window.focusArea = function (area) {
  currentTarget = cameraTargets[area].clone();
};

// PROJECT HOTSPOTS
function updateHotspot(name, elementId) {
  const obj = hotspots3D[name];
  if (!obj) return;

  const vector = obj.getWorldPosition(new THREE.Vector3());
  vector.project(camera);

  const x = (vector.x * 0.5 + 0.5) * window.innerWidth;
  const y = (-vector.y * 0.5 + 0.5) * window.innerHeight;

  const el = document.getElementById(elementId);
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
}

// ANIMATION LOOP
function animate() {
  requestAnimationFrame(animate);

  // Smooth camera zoom
  camera.position.lerp(currentTarget, 0.05);
  camera.lookAt(0, 0, 0);

  updateHotspot('inbound', 'hs-inbound');
  updateHotspot('storage', 'hs-storage');
  updateHotspot('cold', 'hs-cold');
  updateHotspot('outbound', 'hs-outbound');

  renderer.render(scene, camera);
}

animate();

// RESIZE
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
