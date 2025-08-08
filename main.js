// Basic Three.js Scene Setup
let scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0b0b);

let camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

let renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("gameCanvas") });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const light = new THREE.PointLight(0xffffff, 1, 100);
light.position.set(10, 10, 10);
scene.add(light);

// Player Cube
const playerGeo = new THREE.BoxGeometry(1, 1.5, 1);
const playerMat = new THREE.MeshStandardMaterial({ color: 0xaaaaaa });
const player = new THREE.Mesh(playerGeo, playerMat);
player.position.y = 0.75;
scene.add(player);

// Ground
const groundGeo = new THREE.PlaneGeometry(50, 50);
const groundMat = new THREE.MeshStandardMaterial({ color: 0x222222 });
const ground = new THREE.Mesh(groundGeo, groundMat);
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
animate();
