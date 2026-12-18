import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * CoursesBackground3D
 * Viewport-sized Three.js WebGL particle wave + indigo/emerald light rings.
 * Pauses rendering via IntersectionObserver when scrolled outside #courses.
 */
export default function CoursesBackground3D() {
  const hostRef = useRef(null);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return undefined;

    let renderer;
    let rafId = null;
    let isVisible = true;
    const disposables = [];

    try {
      const width = container.clientWidth || 1280;
      const height = container.clientHeight || 720;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 1.4, 9);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
      renderer.setSize(width, height);
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const cols = 42;
      const rows = 22;
      const count = cols * rows;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const cIndigo = new THREE.Color(0x4f4fd6);
      const cGreen = new THREE.Color(0x14d968);

      let i = 0;
      for (let ix = 0; ix < cols; ix++) {
        for (let iz = 0; iz < rows; iz++) {
          const u = ix / (cols - 1);
          const v = iz / (rows - 1);
          positions[i * 3] = (u - 0.5) * 20;
          positions[i * 3 + 1] = -2.2;
          positions[i * 3 + 2] = (v - 0.5) * 11;

          const mixed = cIndigo.clone().lerp(cGreen, u * 0.7 + v * 0.3);
          colors[i * 3] = mixed.r;
          colors[i * 3 + 1] = mixed.g;
          colors[i * 3 + 2] = mixed.b;
          i++;
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const uniforms = {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
      };

      const mat = new THREE.ShaderMaterial({
        uniforms,
        vertexColors: true,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: `
          uniform float uTime;
          uniform vec2 uMouse;
          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            vColor = color;
            vec3 pos = position;

            pos.y += sin(pos.x * 0.5 + uTime * 1.1) * 0.45;
            pos.y += cos(pos.z * 0.7 + uTime * 0.9) * 0.35;

            float d = distance(pos.xz, uMouse * vec2(8.0, 4.5));
            float ripple = smoothstep(3.2, 0.0, d);
            pos.y += ripple * 1.05;

            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_PointSize = (28.0 + ripple * 24.0) / -mvPosition.z;
            vAlpha = 0.25 + ripple * 0.52;
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vAlpha;
          void main() {
            float dist = length(gl_PointCoord - vec2(0.5));
            if (dist > 0.5) discard;
            float glow = smoothstep(0.5, 0.05, dist);
            gl_FragColor = vec4(vColor, glow * vAlpha);
          }
        `,
      });

      const points = new THREE.Points(geo, mat);
      scene.add(points);
      disposables.push(geo, mat);

      const ringGeo1 = new THREE.TorusGeometry(4.2, 0.018, 10, 72);
      const ringMat1 = new THREE.MeshBasicMaterial({
        color: 0x00ad4a,
        transparent: true,
        opacity: 0.22,
      });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
      ring1.position.set(-4.5, 1.6, -3);
      scene.add(ring1);

      const ringGeo2 = new THREE.TorusGeometry(3.4, 0.018, 10, 72);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: 0x6262ff,
        transparent: true,
        opacity: 0.22,
      });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.position.set(4.8, 0.4, -4);
      scene.add(ring2);
      disposables.push(ringGeo1, ringMat1, ringGeo2, ringMat2);

      let mx = 0;
      let my = 0;
      const onPointerMove = (e) => {
        if (!isVisible) return;
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        mx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        my = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        uniforms.uMouse.value.set(mx, -my);
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const ro = new ResizeObserver(() => {
        if (!container) return;
        const w = container.clientWidth || 1280;
        const h = container.clientHeight || 720;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      ro.observe(container);

      const clock = new THREE.Clock();
      const renderLoop = () => {
        if (!isVisible) {
          rafId = null;
          return;
        }
        rafId = requestAnimationFrame(renderLoop);
        const t = clock.getElapsedTime();
        uniforms.uTime.value = t;

        camera.position.x += (mx * 0.6 - camera.position.x) * 0.04;
        camera.position.y += (1.4 + my * 0.35 - camera.position.y) * 0.04;
        camera.lookAt(0, -0.4, 0);

        ring1.rotation.x = t * 0.14;
        ring1.rotation.y = t * 0.18;
        ring2.rotation.x = -t * 0.12;
        ring2.rotation.y = -t * 0.16;

        renderer.render(scene, camera);
      };

      const startLoop = () => {
        if (rafId === null) {
          clock.getDelta();
          renderLoop();
        }
      };

      const sectionEl = container.closest('#courses') || container;
      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isVisible = Boolean(entry?.isIntersecting);
          if (isVisible) {
            startLoop();
          } else if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
        },
        { rootMargin: '250px 0px' }
      );
      io.observe(sectionEl);
      startLoop();

      return () => {
        io.disconnect();
        if (rafId !== null) cancelAnimationFrame(rafId);
        ro.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        disposables.forEach((d) => d.dispose && d.dispose());
        renderer.dispose();
      };
    } catch {
      setDisabled(true);
      return undefined;
    }
  }, []);

  if (disabled) return null;

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none h-full w-full opacity-85"
    />
  );
}
