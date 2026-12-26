import * as THREE from './vendor/three.module.min.js';

/**
 * Interactive 3D Ceramic Coffee Mug, Crema Swirl, Steam Particles & Orbiting Beans.
 */
export function mountCoffeeRoast3D(container) {
  if (!container) return null;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const w = Math.max(container.clientWidth, 300);
  const h = Math.max(container.clientHeight, 330);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const disposables = [];
  const track = (x) => {
    disposables.push(x);
    return x;
  };

  scene.add(new THREE.AmbientLight(0xfff5ea, 1.3));
  const sun = new THREE.DirectionalLight(0xfff1d6, 1.9);
  sun.position.set(5, 8, 6);
  scene.add(sun);

  const copperGlow = new THREE.PointLight(0xc87941, 1.6, 16);
  copperGlow.position.set(-4, 2.5, 3);
  scene.add(copperGlow);

  const stageGroup = new THREE.Group();
  scene.add(stageGroup);

  // Brass Saucer
  const saucer = new THREE.Mesh(
    track(new THREE.CylinderGeometry(1.75, 1.45, 0.12, 48)),
    track(new THREE.MeshStandardMaterial({ color: 0xc87941, roughness: 0.28, metalness: 0.65 }))
  );
  saucer.position.y = -0.95;
  stageGroup.add(saucer);

  // Ceramic Mug Body
  const mugMat = track(new THREE.MeshStandardMaterial({ color: 0xf7f1e8, roughness: 0.26, metalness: 0.05 }));
  const mug = new THREE.Mesh(track(new THREE.CylinderGeometry(0.95, 0.82, 1.65, 48)), mugMat);
  mug.position.y = -0.08;
  stageGroup.add(mug);

  // Mug Rim & Handle
  const rim = new THREE.Mesh(track(new THREE.TorusGeometry(0.95, 0.06, 16, 48)), mugMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.74;
  stageGroup.add(rim);

  const handle = new THREE.Mesh(track(new THREE.TorusGeometry(0.45, 0.09, 16, 32, Math.PI)), mugMat);
  handle.position.set(0.9, 0.02, 0);
  handle.rotation.z = -Math.PI / 2;
  stageGroup.add(handle);

  // Coffee Crema Surface (changes color with roast selection!)
  const cremaMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x6f3b1a,
      emissive: 0x3b1b0a,
      emissiveIntensity: 0.22,
      roughness: 0.2,
    })
  );
  const crema = new THREE.Mesh(track(new THREE.CylinderGeometry(0.89, 0.89, 0.05, 44)), cremaMat);
  crema.position.y = 0.67;
  stageGroup.add(crema);

  const foamRing = new THREE.Mesh(
    track(new THREE.TorusGeometry(0.45, 0.08, 12, 36)),
    track(new THREE.MeshStandardMaterial({ color: 0xe3bfa1, roughness: 0.45 }))
  );
  foamRing.rotation.x = Math.PI / 2;
  foamRing.position.y = 0.7;
  stageGroup.add(foamRing);

  // Orbiting Roasted Coffee Beans
  const beanMat = track(
    new THREE.MeshStandardMaterial({ color: 0x3e2214, roughness: 0.48, metalness: 0.1 })
  );
  const beans = [];
  for (let i = 0; i < 12; i += 1) {
    const bean = new THREE.Mesh(track(new THREE.SphereGeometry(0.14, 16, 12)), beanMat);
    bean.scale.set(1.35, 0.75, 0.95);
    bean.userData = {
      angle: (i / 12) * Math.PI * 2,
      radius: 1.7 + (i % 3) * 0.28,
      yBase: -0.35 + (i % 4) * 0.36,
      speed: 0.35 + (i % 3) * 0.1,
    };
    stageGroup.add(bean);
    beans.push(bean);
  }

  // Rising Steam Particles
  const steamGeo = track(new THREE.SphereGeometry(0.08, 10, 10));
  const steamMeshes = [];
  for (let s = 0; s < 14; s += 1) {
    const mat = track(
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.24 })
    );
    const puff = new THREE.Mesh(steamGeo, mat);
    puff.userData = { phase: s * 0.45, xOff: (Math.random() - 0.5) * 0.45, zOff: (Math.random() - 0.5) * 0.45 };
    stageGroup.add(puff);
    steamMeshes.push(puff);
  }

  const orbit = { theta: 0.4, phi: 1.15, radius: 5.4 };
  const target = { ...orbit };
  let dragging = false;
  let prev = { x: 0, y: 0 };

  const el = renderer.domElement;
  const onDown = (e) => {
    dragging = true;
    prev = { x: e.clientX, y: e.clientY };
  };
  const onMove = (e) => {
    if (!dragging) return;
    target.theta -= (e.clientX - prev.x) * 0.008;
    target.phi = Math.max(0.55, Math.min(1.48, target.phi - (e.clientY - prev.y) * 0.006));
    prev = { x: e.clientX, y: e.clientY };
  };
  const onUp = () => {
    dragging = false;
  };

  el.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);

  const ro = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const nw = Math.max(entry.contentRect.width, 280);
      const nh = Math.max(entry.contentRect.height, 320);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    }
  });
  ro.observe(container);

  const clock = new THREE.Clock();
  let raf = 0;

  function animate() {
    raf = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    if (!dragging && !prefersReducedMotion) {
      target.theta += 0.0035;
    }

    orbit.theta += (target.theta - orbit.theta) * 0.08;
    orbit.phi += (target.phi - orbit.phi) * 0.08;

    camera.position.x = orbit.radius * Math.sin(orbit.phi) * Math.sin(orbit.theta);
    camera.position.y = orbit.radius * Math.cos(orbit.phi);
    camera.position.z = orbit.radius * Math.sin(orbit.phi) * Math.cos(orbit.theta);
    camera.lookAt(0, 0.1, 0);

    if (!prefersReducedMotion) {
      beans.forEach((b) => {
        const a = b.userData.angle + t * b.userData.speed;
        b.position.set(
          Math.cos(a) * b.userData.radius,
          b.userData.yBase + Math.sin(t * 1.4 + a) * 0.12,
          Math.sin(a) * b.userData.radius
        );
        b.rotation.y += 0.02;
        b.rotation.x += 0.01;
      });

      steamMeshes.forEach((st) => {
        const cyc = ((t * 0.45 + st.userData.phase) % 1);
        st.position.set(
          st.userData.xOff + Math.sin(t * 2 + st.userData.phase) * 0.1,
          0.85 + cyc * 1.45,
          st.userData.zOff
        );
        st.scale.setScalar(0.7 + cyc * 1.4);
        st.material.opacity = (1 - cyc) * 0.25;
      });
    }

    renderer.render(scene, camera);
  }
  animate();

  return {
    setRoastTone: (hexColor) => {
      cremaMat.color.set(hexColor);
    },
    destroy: () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      disposables.forEach((d) => d.dispose && d.dispose());
      renderer.dispose();
    },
  };
}
