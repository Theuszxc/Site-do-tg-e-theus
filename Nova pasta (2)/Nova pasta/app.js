// === CENA BÁSICA ===
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75, window.innerWidth / window.innerHeight, 0.1, 1000
);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('bg'), antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);

// === CRIAR PARTÍCULAS ===
const particleCount = 8000;
const geometry = new THREE.BufferGeometry();
const positions = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount; i++) {
  positions[i * 3] = (Math.random() - 0.5) * 10;   // x
  positions[i * 3 + 1] = (Math.random() - 0.5) * 10; // y
  positions[i * 3 + 2] = (Math.random() - 0.5) * 10; // z
}

geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

const material = new THREE.PointsMaterial({
  color: 0xaa66ff,
  size: 0.05,
  transparent: true,
});

const particles = new THREE.Points(geometry, material);
scene.add(particles);

camera.position.z = 6;

// === ANIMAÇÕES ===
function explode() {
  gsap.to(particles.rotation, { y: "+=6", duration: 3, ease: "power2.inOut" });
  gsap.to(particles.position, { z: -5, duration: 3, ease: "power2.inOut" });
  gsap.to(material, { opacity: 0, duration: 3, ease: "power1.in" });
}

function reform() {
  gsap.to(particles.rotation, { y: 0, duration: 3, ease: "power2.inOut" });
  gsap.to(particles.position, { z: 0, duration: 3, ease: "power2.inOut" });
  gsap.to(material, { opacity: 1, duration: 3, ease: "power1.out" });
}

let exploded = false;
window.addEventListener('click', () => {
  exploded ? reform() : explode();
  exploded = !exploded;
});

// === LOOP DE ANIMAÇÃO ===
function animate() {
  requestAnimationFrame(animate);
  particles.rotation.x += 0.001;
  renderer.render(scene, camera);
}
animate();

// === AJUSTE DE TELA ===
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});