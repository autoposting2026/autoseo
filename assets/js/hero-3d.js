/**
 * ============================================================================
 * VIBEVAULT STEP 3 — Three.js Ambient Node Field + 3D Contact Pass
 * File: assets/js/hero-3d.js
 * ============================================================================
 */

const THREE_CDN =
  "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

async function initHero3D() {
  const canvas = document.getElementById("hero-canvas");
  const heroSection = document.getElementById("top");
  if (!canvas || !heroSection) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReducedMotion) return;

  let THREE;
  try {
    THREE = await import(THREE_CDN);
  } catch (err) {
    console.warn("VibeVault 3D: Three.js failed to load, falling back to CSS glow.", err);
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
  } catch {
    return;
  }

  const isMobile = window.innerWidth < 768;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75));
  renderer.setSize(heroSection.clientWidth, heroSection.clientHeight, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    52,
    heroSection.clientWidth / Math.max(heroSection.clientHeight, 1),
    0.1,
    100
  );
  camera.position.z = isMobile ? 16 : 14;

  const worldGroup = new THREE.Group();
  scene.add(worldGroup);

  const coreGeo = new THREE.IcosahedronGeometry(isMobile ? 2.1 : 2.6, 1);
  const coreWire = new THREE.WireframeGeometry(coreGeo);
  const coreMat = new THREE.LineBasicMaterial({
    color: 0x6366f1,
    transparent: true,
    opacity: 0.24
  });
  const coreMesh = new THREE.LineSegments(coreWire, coreMat);
  coreMesh.position.set(isMobile ? 0 : 4.2, isMobile ? 1.1 : 0.2, -1.5);
  worldGroup.add(coreMesh);

  const innerGeo = new THREE.OctahedronGeometry(isMobile ? 1.05 : 1.35, 0);
  const innerWire = new THREE.WireframeGeometry(innerGeo);
  const innerMat = new THREE.LineBasicMaterial({
    color: 0x2dd4bf,
    transparent: true,
    opacity: 0.35
  });
  const innerMesh = new THREE.LineSegments(innerWire, innerMat);
  coreMesh.add(innerMesh);

  const nodeCount = isMobile ? 34 : 62;
  const spreadX = isMobile ? 14 : 22;
  const spreadY = isMobile ? 11 : 12;
  const spreadZ = 8;
  const maxLinkDist = isMobile ? 3.2 : 3.6;

  const positions = new Float32Array(nodeCount * 3);
  const colors = new Float32Array(nodeCount * 3);
  const velocities = [];

  const colorIndigo = new THREE.Color(0x6366f1);
  const colorMint = new THREE.Color(0x2dd4bf);
  const colorSnow = new THREE.Color(0xcbd5e1);

  for (let i = 0; i < nodeCount; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * spreadX;
    positions[i3 + 1] = (Math.random() - 0.5) * spreadY;
    positions[i3 + 2] = (Math.random() - 0.5) * spreadZ - 1;

    velocities.push({
      x: (Math.random() - 0.5) * 0.008,
      y: (Math.random() - 0.5) * 0.008,
      z: (Math.random() - 0.5) * 0.004
    });

    const chosen = i % 3 === 0 ? colorMint : i % 3 === 1 ? colorIndigo : colorSnow;
    colors[i3] = chosen.r;
    colors[i3 + 1] = chosen.g;
    colors[i3 + 2] = chosen.b;
  }

  const pointsGeo = new THREE.BufferGeometry();
  pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  pointsGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const pointsMat = new THREE.PointsMaterial({
    size: isMobile ? 0.14 : 0.12,
    vertexColors: true,
    transparent: true,
    opacity: 0.85
  });

  const nodesMesh = new THREE.Points(pointsGeo, pointsMat);
  worldGroup.add(nodesMesh);

  const maxConnections = (nodeCount * (nodeCount - 1)) / 2;
  const linePositions = new Float32Array(maxConnections * 6);
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute(
    "position",
    new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage)
  );

  const lineMat = new THREE.LineBasicMaterial({
    color: 0x6366f1,
    transparent: true,
    opacity: 0.17
  });

  const linksMesh = new THREE.LineSegments(lineGeo, lineMat);
  worldGroup.add(linksMesh);

  const pointer = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  let scrollOffset = 0;
  window.addEventListener(
    "scroll",
    () => {
      scrollOffset = Math.min(window.scrollY / 600, 1);
    },
    { passive: true }
  );

  function handleResize() {
    const w = heroSection.clientWidth;
    const h = Math.max(heroSection.clientHeight, 1);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener("resize", handleResize, { passive: true });

  let isHeroVisible = true;
  let animFrameId = null;

  const observer = new IntersectionObserver(
    (entries) => {
      isHeroVisible = entries[0]?.isIntersecting ?? true;
      if (isHeroVisible && !document.hidden && !animFrameId) {
        animFrameId = requestAnimationFrame(animate);
      }
    },
    { threshold: 0.05 }
  );
  observer.observe(heroSection);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && isHeroVisible && !animFrameId) {
      animFrameId = requestAnimationFrame(animate);
    }
  });

  function animate() {
    if (!isHeroVisible || document.hidden) {
      animFrameId = null;
      return;
    }

    animFrameId = requestAnimationFrame(animate);

    pointer.currentX += (pointer.targetX - pointer.currentX) * 0.04;
    pointer.currentY += (pointer.targetY - pointer.currentY) * 0.04;

    worldGroup.rotation.y = pointer.currentX * 0.14;
    worldGroup.rotation.x = pointer.currentY * 0.09 + scrollOffset * 0.18;

    coreMesh.rotation.y += 0.0022;
    coreMesh.rotation.x += 0.0011;
    innerMesh.rotation.y -= 0.0045;
    innerMesh.rotation.z += 0.002;

    const halfX = spreadX / 2;
    const halfY = spreadY / 2;
    const halfZ = spreadZ / 2;

    for (let i = 0; i < nodeCount; i++) {
      const i3 = i * 3;
      const v = velocities[i];

      positions[i3] += v.x;
      positions[i3 + 1] += v.y;
      positions[i3 + 2] += v.z;

      if (positions[i3] > halfX || positions[i3] < -halfX) v.x *= -1;
      if (positions[i3 + 1] > halfY || positions[i3 + 1] < -halfY) v.y *= -1;
      if (positions[i3 + 2] > halfZ - 1 || positions[i3 + 2] < -halfZ - 1) v.z *= -1;
    }
    pointsGeo.attributes.position.needsUpdate = true;

    let vertexIndex = 0;
    const maxDistSq = maxLinkDist * maxLinkDist;

    for (let i = 0; i < nodeCount; i++) {
      const i3 = i * 3;
      const ax = positions[i3];
      const ay = positions[i3 + 1];
      const az = positions[i3 + 2];

      for (let j = i + 1; j < nodeCount; j++) {
        const j3 = j * 3;
        const dx = ax - positions[j3];
        const dy = ay - positions[j3 + 1];
        const dz = az - positions[j3 + 2];
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < maxDistSq) {
          linePositions[vertexIndex++] = ax;
          linePositions[vertexIndex++] = ay;
          linePositions[vertexIndex++] = az;
          linePositions[vertexIndex++] = positions[j3];
          linePositions[vertexIndex++] = positions[j3 + 1];
          linePositions[vertexIndex++] = positions[j3 + 2];
        }
      }
    }

    lineGeo.setDrawRange(0, vertexIndex / 3);
    lineGeo.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  }

  animFrameId = requestAnimationFrame(animate);
}

function getProtectedEmail() {
  const userCodes = [111, 102, 102, 105, 99, 101, 46, 108, 108, 116, 100];
  const domainCodes = [103, 109, 97, 105, 108, 46, 99, 111, 109];
  const user = String.fromCharCode(...userCodes);
  const domain = String.fromCharCode(...domainCodes);
  return `${user}@${domain}`;
}

async function copyTextSafe(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }

  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.opacity = "0";
  document.body.appendChild(helper);
  helper.select();

  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(helper);
  return ok;
}

function initContactPass() {
  const passEl = document.getElementById("contact-pass");
  const emailDisplay = document.getElementById("contact-email-display");
  const mailtoBtn = document.getElementById("contact-mailto-btn");
  const copyBtn = document.getElementById("contact-copy-btn");

  if (!passEl || !emailDisplay || !mailtoBtn || !copyBtn) return;

  const email = getProtectedEmail();
  const subject = encodeURIComponent("Hello VibeVault");

  emailDisplay.textContent = email;
  mailtoBtn.setAttribute("href", `mailto:${email}?subject=${subject}`);

  passEl.addEventListener("pointermove", (e) => {
    const rect = passEl.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    passEl.style.setProperty("--mx", `${xPct.toFixed(1)}%`);
    passEl.style.setProperty("--my", `${yPct.toFixed(1)}%`);
  });

  passEl.addEventListener("pointerleave", () => {
    passEl.style.setProperty("--mx", "50%");
    passEl.style.setProperty("--my", "50%");
  });

  let copyTimer = null;
  copyBtn.addEventListener("click", async () => {
    const copied = await copyTextSafe(email);
    if (!copied) return;

    if (!copyBtn.dataset.originalLabel) {
      copyBtn.dataset.originalLabel = copyBtn.textContent.trim();
    }

    const copiedText = copyBtn.dataset.copiedLabel || "Copied ✓";
    copyBtn.textContent = copiedText;
    copyBtn.classList.add("is-copied");
    passEl.classList.add("is-copied");

    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyBtn.textContent = copyBtn.dataset.originalLabel || "Copy Address";
      delete copyBtn.dataset.originalLabel;
      copyBtn.classList.remove("is-copied");
      passEl.classList.remove("is-copied");
    }, 2200);
  });

  window.addEventListener("vibevault:langchange", () => {
    delete copyBtn.dataset.originalLabel;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initHero3D();
  initContactPass();
});
