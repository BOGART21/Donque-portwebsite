import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroCanvasProps {
  theme: 'ocean' | 'lagoon';
}

interface BubbleNode {
  mesh: THREE.Mesh;
  baseX: number;
  baseZ: number;
  speed: number;
  phase: number;
  sway: number;
}

/**
 * Subtle Bikini Bottom underwater 3D Three.js scene:
 * - Translucent rising 3D glass bubbles
 * - Architectural diamond-lattice gold & aqua centerpiece (nod to Bikini Bottom's pineapple geometry)
 * - Gentle ocean current orbital rings & plankton particles
 * - Smooth cursor-reactive parallax
 */
export function HeroCanvas({ theme }: HeroCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const initialThemeRef = useRef(theme);
  const matsRef = useRef<{
    latticeMat: THREE.MeshBasicMaterial;
    coreMat: THREE.MeshPhysicalMaterial;
    ringMat: THREE.MeshBasicMaterial;
    bubbleMat: THREE.MeshPhysicalMaterial;
    planktonMat: THREE.PointsMaterial;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    // Underwater lighting: sunlit top caustic key + cyan/teal rim
    const ambientLight = new THREE.AmbientLight(0xbceeff, 0.95);
    scene.add(ambientLight);

    const sunCausticLight = new THREE.DirectionalLight(0xfff4c2, 1.55);
    sunCausticLight.position.set(3.5, 6, 5);
    scene.add(sunCausticLight);

    const reefRimLight = new THREE.DirectionalLight(0x22d3ee, 1.1);
    reefRimLight.position.set(-5, -3, 3);
    scene.add(reefRimLight);

    const isLagoon = initialThemeRef.current === 'lagoon';

    const sculpture = new THREE.Group();
    const setResponsivePosition = (w: number) => {
      if (w >= 960) {
        sculpture.position.set(2.0, 0.05, 0);
        sculpture.scale.setScalar(1);
      } else {
        sculpture.position.set(0, -0.35, -0.7);
        sculpture.scale.setScalar(0.78);
      }
    };
    setResponsivePosition(width);
    scene.add(sculpture);

    // Outer architectural diamond-lattice shell (subtle SpongeBob gold wireframe)
    const outerGeo = new THREE.IcosahedronGeometry(1.52, 1);
    const latticeMat = new THREE.MeshBasicMaterial({
      color: isLagoon ? 0x0284c7 : 0xfacc15,
      wireframe: true,
      transparent: true,
      opacity: isLagoon ? 0.2 : 0.22,
    });
    const outerMesh = new THREE.Mesh(outerGeo, latticeMat);
    sculpture.add(outerMesh);

    // Inner ocean-glass faceted core
    const innerGeo = new THREE.OctahedronGeometry(0.9, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: isLagoon ? 0x38bdf8 : 0x0ea5e9,
      roughness: 0.14,
      metalness: 0.08,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: isLagoon ? 0.42 : 0.48,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeo, coreMat);
    sculpture.add(innerMesh);

    // Gentle ocean-current orbital rings
    const ringMat = new THREE.MeshBasicMaterial({
      color: isLagoon ? 0x0e7490 : 0x5eead4,
      transparent: true,
      opacity: isLagoon ? 0.22 : 0.24,
    });

    const ring1Geo = new THREE.TorusGeometry(2.15, 0.008, 12, 120);
    const ring1 = new THREE.Mesh(ring1Geo, ringMat);
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
    sculpture.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.58, 0.006, 12, 120);
    const ring2 = new THREE.Mesh(ring2Geo, ringMat);
    ring2.rotation.set(-Math.PI * 0.26, Math.PI * 0.42, 0);
    sculpture.add(ring2);

    // Rising 3D translucent glass bubbles around the underwater scene
    const bubbleGeo = new THREE.SphereGeometry(1, 20, 20);
    const bubbleMat = new THREE.MeshPhysicalMaterial({
      color: isLagoon ? 0xe0f2fe : 0xa5f3fc,
      roughness: 0.08,
      metalness: 0.05,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: isLagoon ? 0.42 : 0.38,
    });

    const bubblesGroup = new THREE.Group();
    scene.add(bubblesGroup);

    const bubbles: BubbleNode[] = [];
    for (let i = 0; i < 16; i++) {
      const mesh = new THREE.Mesh(bubbleGeo, bubbleMat);
      const radius = 0.055 + (i % 4) * 0.035;
      mesh.scale.setScalar(radius);
      const baseX = ((i * 1.73) % 7.4) - 3.7;
      const baseY = ((i * 1.37) % 6.2) - 3.1;
      const baseZ = ((i % 5) - 2) * 0.55;
      mesh.position.set(baseX, baseY, baseZ);
      bubblesGroup.add(mesh);
      bubbles.push({
        mesh,
        baseX,
        baseZ,
        speed: 0.22 + (i % 5) * 0.06,
        phase: i * 0.9,
        sway: 0.14 + (i % 3) * 0.06,
      });
    }

    // Bioluminescent plankton specks
    const planktonCount = 64;
    const positions = new Float32Array(planktonCount * 3);
    for (let i = 0; i < planktonCount; i++) {
      const r = 2.0 + (i % 6) * 0.42;
      const theta = (i / planktonCount) * Math.PI * 2;
      const phi = Math.acos(1 - 2 * ((i + 0.5) / planktonCount));
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.78;
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const planktonGeo = new THREE.BufferGeometry();
    planktonGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const planktonMat = new THREE.PointsMaterial({
      color: isLagoon ? 0x0284c7 : 0x67e8f9,
      size: 0.04,
      transparent: true,
      opacity: isLagoon ? 0.36 : 0.48,
    });
    const plankton = new THREE.Points(planktonGeo, planktonMat);
    sculpture.add(plankton);

    matsRef.current = { latticeMat, coreMat, ringMat, bubbleMat, planktonMat };

    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetPointer.x = nx * 0.35;
      targetPointer.y = ny * 0.24;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      setResponsivePosition(w);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.045;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.045;

      if (!prefersReduced) {
        outerMesh.rotation.y = elapsed * 0.14 + currentPointer.x;
        outerMesh.rotation.x = elapsed * 0.08 - currentPointer.y * 0.8;

        innerMesh.rotation.y = -elapsed * 0.22 + currentPointer.x * 1.1;
        innerMesh.rotation.z = elapsed * 0.11;

        ring1.rotation.z = elapsed * 0.08;
        ring2.rotation.z = -elapsed * 0.06;

        plankton.rotation.y = elapsed * 0.05 + currentPointer.x * 0.5;

        const baseSculptureY = window.innerWidth >= 960 ? 0.05 : -0.35;
        sculpture.position.y = baseSculptureY + Math.sin(elapsed * 0.9) * 0.12;

        // Gentle upward bubble rise + sinusoidal water sway
        for (const b of bubbles) {
          b.mesh.position.y += b.speed * 0.016;
          if (b.mesh.position.y > 3.2) {
            b.mesh.position.y = -3.2;
          }
          b.mesh.position.x =
            b.baseX + Math.sin(elapsed * 1.1 + b.phase) * b.sway + currentPointer.x * 0.35;
          b.mesh.position.z = b.baseZ + Math.cos(elapsed * 0.8 + b.phase) * 0.1;
        }
      }

      renderer.render(scene, camera);
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      outerGeo.dispose();
      innerGeo.dispose();
      ring1Geo.dispose();
      ring2Geo.dispose();
      bubbleGeo.dispose();
      planktonGeo.dispose();
      latticeMat.dispose();
      coreMat.dispose();
      ringMat.dispose();
      bubbleMat.dispose();
      planktonMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    const mats = matsRef.current;
    if (!mats) return;

    const isLagoon = theme === 'lagoon';
    mats.latticeMat.color.setHex(isLagoon ? 0x0284c7 : 0xfacc15);
    mats.latticeMat.opacity = isLagoon ? 0.2 : 0.22;

    mats.coreMat.color.setHex(isLagoon ? 0x38bdf8 : 0x0ea5e9);
    mats.coreMat.opacity = isLagoon ? 0.42 : 0.48;

    mats.ringMat.color.setHex(isLagoon ? 0x0e7490 : 0x5eead4);
    mats.ringMat.opacity = isLagoon ? 0.22 : 0.24;

    mats.bubbleMat.color.setHex(isLagoon ? 0xe0f2fe : 0xa5f3fc);
    mats.bubbleMat.opacity = isLagoon ? 0.42 : 0.38;

    mats.planktonMat.color.setHex(isLagoon ? 0x0284c7 : 0x67e8f9);
    mats.planktonMat.opacity = isLagoon ? 0.36 : 0.48;
  }, [theme]);

  return <div ref={mountRef} className="hero-canvas-wrap" aria-hidden="true" />;
}
