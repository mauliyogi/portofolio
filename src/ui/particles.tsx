import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Particles3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current!;
    const width = window.innerWidth;
    const height = window.innerHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.position = "fixed";
    renderer.domElement.style.inset = "0";
    renderer.domElement.style.zIndex = "0";
    renderer.domElement.style.pointerEvents = "none";
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 1, 1000);
    camera.position.z = 180;

    // Create particle field
    const count = 3000;
    const positions = new Float32Array(count * 3);
    const basePositions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const radiusMin = 20;
    const radiusMax = 140;
    for (let i = 0; i < count; i++) {
      const r = radiusMin + Math.random() * (radiusMax - radiusMin);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      const idx = i * 3;
      positions[idx] = basePositions[idx] = x;
      positions[idx + 1] = basePositions[idx + 1] = y;
      positions[idx + 2] = basePositions[idx + 2] = z;
      velocities[idx] = (Math.random() - 0.5) * 0.02;
      velocities[idx + 1] = (Math.random() - 0.5) * 0.02;
      velocities[idx + 2] = (Math.random() - 0.5) * 0.02;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    // Round particle texture
    function circleTexture(size = 64) {
      const cvs = document.createElement('canvas');
      cvs.width = cvs.height = size;
      const ctx = cvs.getContext('2d')!;
      const r = size / 2;
      const grd = ctx.createRadialGradient(r, r, r * 0.1, r, r, r);
      grd.addColorStop(0, 'rgba(255,255,255,1)');
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(r, r, r, 0, Math.PI * 2);
      ctx.fill();
      const tex = new THREE.CanvasTexture(cvs);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      return tex;
    }

    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 2.2,
      map: circleTexture(64),
      alphaTest: 0.01,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let frameId: number;
    let t = 0;
    let targetRX = 0;
    let targetRY = 0;
    let cursorWorld = new THREE.Vector3(9999, 9999, 0);
    let shapeMode = false;
    let shapeTargets: Float32Array | null = null;

    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0); // z=0 plane
    const raycaster = new THREE.Raycaster();
    const onMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1; // -1..1
      const ny = (e.clientY / window.innerHeight) * 2 - 1; // -1..1
      targetRY = nx * 0.25;
      targetRX = -ny * 0.15;
      raycaster.setFromCamera(new THREE.Vector2(nx, -ny), camera);
      const point = new THREE.Vector3();
      raycaster.ray.intersectPlane(plane, point);
      cursorWorld.copy(point);
    };
    window.addEventListener("mousemove", onMouseMove);

    const onClick = () => {
      shapeMode = !shapeMode;
      if (shapeMode) {
        // Build targets from text "UAV"
        const pts = textPoints('UAV', 440, 8);
        shapeTargets = new Float32Array(count * 3);
        shapeTargets.fill(NaN);
        const m = Math.min(pts.length, count);
        for (let i = 0; i < m; i++) {
          const idx = i * 3;
          shapeTargets[idx] = pts[i].x;
          shapeTargets[idx + 1] = pts[i].y;
          shapeTargets[idx + 2] = 0;
        }
      } else {
        shapeTargets = null;
      }
    };
    window.addEventListener('click', onClick);

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      t += 0.016; // ~60fps units
      points.rotation.y += 0.0015;
      points.rotation.x += Math.sin(t * 0.25) * 0.0006;

      // ease camera rotation a bit based on mouse
      camera.rotation.x += (targetRX - camera.rotation.x) * 0.04;
      camera.rotation.y += (targetRY - camera.rotation.y) * 0.04;

      // particle dynamics
      const pos = geometry.attributes.position.array as Float32Array;
      const friction = 0.98;
      const disperse = 0.006; // slow outward drift
      const pushRadius = 26;
      const pushStrength = 0.35;
      const attractStrength = 0.08;
      const n = count;
      for (let i = 0; i < n; i++) {
        const idx = i * 3;
        let x = pos[idx];
        let y = pos[idx + 1];
        let z = pos[idx + 2];

        // Outward disperse
        const len = Math.max(1e-4, Math.hypot(x, y, z));
        x += (x / len) * disperse;
        y += (y / len) * disperse;
        z += (z / len) * disperse * 0.2; // slightly flatter in Z

        // Cursor push in XY plane at z≈0
        const dx = x - cursorWorld.x;
        const dy = y - cursorWorld.y;
        const dz = (z - cursorWorld.z);
        const d2 = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (d2 < pushRadius) {
          const f = (1 - d2 / pushRadius) * pushStrength;
          x += (dx / (d2 || 1)) * f;
          y += (dy / (d2 || 1)) * f;
          z += (dz / (d2 || 1)) * f * 0.3;
        }

        // Shape attraction when active
        if (shapeMode && shapeTargets) {
          const tx = shapeTargets[idx];
          if (!Number.isNaN(tx)) {
            const ty = shapeTargets[idx + 1];
            const tz = shapeTargets[idx + 2];
            const ax = (tx - x) * attractStrength;
            const ay = (ty - y) * attractStrength;
            const az = (tz - z) * (attractStrength * 0.6);
            velocities[idx] += ax; velocities[idx + 1] += ay; velocities[idx + 2] += az;
          }
        }

        // Integrate velocity
        x += velocities[idx];
        y += velocities[idx + 1];
        z += velocities[idx + 2];
        velocities[idx] *= friction;
        velocities[idx + 1] *= friction;
        velocities[idx + 2] *= friction;

        pos[idx] = x;
        pos[idx + 1] = y;
        pos[idx + 2] = z;
      }
      (geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;

      // match color to theme each few frames
      if (Math.floor(t * 10) % 10 === 0) {
        const dark = document.documentElement.classList.contains("dark");
        material.color.setHex(dark ? 0xffffff : 0x111111);
        material.opacity = dark ? 0.85 : 0.65;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener('click', onClick);
      window.removeEventListener("mousemove", onMouseMove);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement) renderer.domElement.parentElement.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={containerRef} aria-hidden />;
}

// Convert text into a set of 2D points in world space (z=0)
function textPoints(text: string, width = 480, step = 6) {
  const cvs = document.createElement('canvas');
  const height = Math.round(width / 2.8);
  cvs.width = width; cvs.height = height;
  const ctx = cvs.getContext('2d')!;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = '#fff';
  ctx.font = `bold ${Math.round(height * 0.8)}px Arial, Helvetica, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, height / 2);
  const img = ctx.getImageData(0, 0, width, height).data;
  const pts: { x: number, y: number }[] = [];
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const idx = (y * width + x) * 4 + 3;
      const a = img[idx];
      if (a > 128) {
        // Map to world coords roughly centered (~[-90..90], [-30..30])
        const wx = (x / width - 0.5) * 220;
        const wy = (0.5 - y / height) * 90;
        pts.push({ x: wx, y: wy });
      }
    }
  }
  return pts;
}
