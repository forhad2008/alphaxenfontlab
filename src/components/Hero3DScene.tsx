import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface Hero3DSceneProps {
  onSceneReady?: () => void;
}

interface FloatingGlyphInstance {
  mesh: THREE.Mesh;
  plane: 'background' | 'midground' | 'foreground';
  baseX: number;
  baseY: number;
  baseZ: number;
  rotSpeedX: number;
  rotSpeedY: number;
  rotSpeedZ: number;
  driftSpeedZ: number;
  floatSpeed: number;
  floatAmp: number;
  phase: number;
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.32, 'rgba(192, 132, 252, 0.88)'); // vivid neon purple
    grad.addColorStop(0.68, 'rgba(96, 165, 250, 0.42)'); // royal blue
    grad.addColorStop(1, 'rgba(4, 3, 10, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function seededRand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export const Hero3DScene: React.FC<Hero3DSceneProps> = ({ onSceneReady }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const onSceneReadyRef = useRef(onSceneReady);
  onSceneReadyRef.current = onSceneReady;
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      onSceneReady?.();
      return;
    }

    const gl = renderer.getContext();
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = debugInfo
      ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL))
      : String(gl.getParameter(gl.RENDERER));
    const isSoftwareGl = /SwiftShader|llvmpipe|Software|Mesa/i.test(rendererStr);

    const getViewportTier = () => {
      const w = window.innerWidth;
      if (w < 640) return 'mobile';
      if (w < 1024) return 'tablet';
      return 'desktop';
    };

    const initialTier = getViewportTier();
    const maxDpr = isSoftwareGl ? 1 : initialTier === 'mobile' ? 1.5 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.domElement.className = 'block w-full h-full';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#110a26', 0.024);

    // Environment map for metallic bevel reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(42, width / Math.max(height, 1), 0.1, 60);

    const getCameraBaseZ = (tier: 'mobile' | 'tablet' | 'desktop') => {
      if (tier === 'mobile') return 11.4;
      if (tier === 'tablet') return 9.6;
      return 8.4;
    };
    let cameraBaseZ = getCameraBaseZ(initialTier);
    camera.position.set(0, 0.15, cameraBaseZ);

    // Cinematic Two-Tone Space Lighting: Royal Blue (Left) + Vivid Violet-Purple (Right)
    const hemiLight = new THREE.HemisphereLight(0xa5b4fc, 0x2e1065, 0.95);
    scene.add(hemiLight);

    // Left Key: Royal Blue
    const royalBlueKey = new THREE.DirectionalLight(0x3b82f6, 3.8);
    royalBlueKey.position.set(-7.5, 4.0, 5.5);
    scene.add(royalBlueKey);

    // Right Key: Intense Electric Violet / Purple (gives glyphs on the right that striking purple sheen)
    const purpleKey = new THREE.DirectionalLight(0xa855f7, 4.8);
    purpleKey.position.set(7.5, 3.5, 4.5);
    scene.add(purpleKey);

    // Right Back Rim: Saturated Neon Purple / Lavender
    const purpleBackRim = new THREE.DirectionalLight(0xc084fc, 4.5);
    purpleBackRim.position.set(6.5, 2.0, -3.5);
    scene.add(purpleBackRim);

    // Left Back Rim: Crisp Royal Blue
    const blueBackRim = new THREE.DirectionalLight(0x60a5fa, 3.2);
    blueBackRim.position.set(-6.5, 2.0, -3.5);
    scene.add(blueBackRim);

    // Right Cluster Point Light: Immerses R, &, and lower right glyphs in purple light
    const purpleClusterPoint = new THREE.PointLight(0xa855f7, 3.8, 22, 1.3);
    purpleClusterPoint.position.set(4.5, -0.8, 1.8);
    scene.add(purpleClusterPoint);

    // Top Key Specular Light: Crisp specular glint on top bevels
    const topKey = new THREE.DirectionalLight(0xf1f5f9, 2.2);
    topKey.position.set(0, 7.5, 5.5);
    scene.add(topKey);

    // Shared PBR Materials
    const centerpieceMaterial = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      metalness: 0.92,
      roughness: 0.18,
      envMapIntensity: 1.6,
    });

    // Right side glyphs: Saturated purple-violet metallic finish (like R, &, g in image)
    const purpleMetallicMaterial = new THREE.MeshStandardMaterial({
      color: 0xd8b4fe,
      metalness: 0.88,
      roughness: 0.2,
      envMapIntensity: 1.55,
    });

    // Left side glyphs: Saturated royal-blue metallic finish (like X, a, 0 in image)
    const blueMetallicMaterial = new THREE.MeshStandardMaterial({
      color: 0x93c5fd,
      metalness: 0.88,
      roughness: 0.2,
      envMapIntensity: 1.55,
    });

    const midPurpleMaterial = new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      metalness: 0.84,
      roughness: 0.26,
      envMapIntensity: 1.35,
    });

    const midBlueMaterial = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      metalness: 0.84,
      roughness: 0.26,
      envMapIntensity: 1.35,
    });

    const bgObsidianMaterial = new THREE.MeshStandardMaterial({
      color: 0x818cf8,
      metalness: 0.8,
      roughness: 0.35,
      envMapIntensity: 1.15,
    });

    // Groups for staged reveal & organization
    const centerpieceGroup = new THREE.Group();
    const debrisGroup = new THREE.Group();
    scene.add(centerpieceGroup);
    scene.add(debrisGroup);

    // Subtle atmospheric space dust
    const particleCount = initialTier === 'mobile' ? 80 : initialTier === 'tablet' ? 140 : 240;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);
    const randP = seededRand(4207);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (randP() - 0.5) * 20;
      particlePositions[i * 3 + 1] = (randP() - 0.5) * 12;
      particlePositions[i * 3 + 2] = -13 + randP() * 19;
      particleSpeeds[i] = 0.2 + randP() * 0.55;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleTexture = createSoftParticleTexture();
    const particleMaterial = new THREE.PointsMaterial({
      size: initialTier === 'mobile' ? 0.085 : 0.075,
      map: particleTexture,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: 0xc7d2fe,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const getCenterpieceScale = (tier: 'mobile' | 'tablet' | 'desktop') => {
      if (tier === 'mobile') return 0.44;
      if (tier === 'tablet') return 0.55;
      return 0.66;
    };

    const loadedGeometries: THREE.BufferGeometry[] = [];
    const floatingInstances: FloatingGlyphInstance[] = [];
    const centerpieceRig = new THREE.Group();
    centerpieceGroup.add(centerpieceRig);
    let centerpieceMesh: THREE.Mesh | null = null;
    let orbitalRing1: THREE.Mesh | null = null;
    let orbitalRing2: THREE.Mesh | null = null;
    let disposed = false;

    const loader = new GLTFLoader();

    Promise.all([
      loader.loadAsync('./assets/3d-typography/centerpiece.glb'),
      loader.loadAsync('./assets/3d-typography/glyph-pack.glb'),
    ])
      .then(([centerGltf, packGltf]) => {
        if (disposed) return;

        // Set initial responsive scale on the centerpiece rig
        centerpieceRig.scale.setScalar(getCenterpieceScale(initialTier));
        centerpieceGroup.position.set(0, initialTier === 'mobile' ? 0.22 : 0.12, -1.6);

        // Extract centerpiece geometry - elegant, balanced professional scale
        centerGltf.scene.traverse((child) => {
          if ((child as THREE.Mesh).isMesh && !centerpieceMesh) {
            const geom = (child as THREE.Mesh).geometry;
            loadedGeometries.push(geom);
            centerpieceMesh = new THREE.Mesh(geom, centerpieceMaterial);
            centerpieceMesh.rotation.set(0.18, -0.32, -0.06);
            centerpieceRig.add(centerpieceMesh);
          }
        });

        // Dual cosmic orbital rings scaled harmoniously with the refined centerpiece A
        const ringGeom1 = new THREE.TorusGeometry(2.15, 0.011, 16, 140);
        const ringGeom2 = new THREE.TorusGeometry(2.55, 0.008, 16, 140);
        loadedGeometries.push(ringGeom1, ringGeom2);

        const ringMat = new THREE.MeshStandardMaterial({
          color: 0xddd6fe,
          metalness: 0.94,
          roughness: 0.18,
          emissive: 0x7c3aed,
          emissiveIntensity: 0.65,
        });

        orbitalRing1 = new THREE.Mesh(ringGeom1, ringMat);
        orbitalRing1.rotation.set(Math.PI * 0.44, 0.22, -0.28);
        centerpieceRig.add(orbitalRing1);

        orbitalRing2 = new THREE.Mesh(ringGeom2, ringMat);
        orbitalRing2.rotation.set(Math.PI * 0.48, -0.16, 0.18);
        centerpieceRig.add(orbitalRing2);

        // Extract reusable glyph geometries
        const glyphGeometries: THREE.BufferGeometry[] = [];
        packGltf.scene.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const geom = (child as THREE.Mesh).geometry;
            loadedGeometries.push(geom);
            glyphGeometries.push(geom);
          }
        });

        if (glyphGeometries.length > 0) {
          const totalCount =
            initialTier === 'mobile' ? 24 : initialTier === 'tablet' ? 44 : 72;
          const rand = seededRand(9137);

          for (let i = 0; i < totalCount; i++) {
            const geomIndex = (i * 7) % glyphGeometries.length;
            const geom = glyphGeometries[geomIndex];
            const ratio = i / totalCount;

            let plane: 'background' | 'midground' | 'foreground';
            let material: THREE.MeshStandardMaterial;
            let scale: number;
            let z: number;
            let xSpread: number;
            let ySpread: number;
            let driftSpeedZ: number;

            if (ratio < 0.48) {
              plane = 'background';
              material = bgObsidianMaterial;
              scale = 0.22 + rand() * 0.18;
              z = -11.5 + rand() * 5.2;
              xSpread = (rand() - 0.5) * 18.5;
              ySpread = (rand() - 0.5) * 10.8;
              driftSpeedZ = 0.14 + rand() * 0.18;
            } else if (ratio < 0.83) {
              plane = 'midground';
              scale = 0.34 + rand() * 0.25;
              z = -5.6 + rand() * 5.2;
              xSpread = (rand() - 0.5) * 14.2;
              ySpread = (rand() - 0.5) * 8.2;
              // Keep central centerpiece and title breathable
              if (Math.abs(xSpread) < 2.1 && Math.abs(ySpread) < 1.35) {
                xSpread += xSpread >= 0 ? 2.5 : -2.5;
              }
              driftSpeedZ = 0.24 + rand() * 0.26;
              // Right side receives vivid purple, left side royal blue
              material = xSpread >= 0 ? midPurpleMaterial : midBlueMaterial;
            } else {
              plane = 'foreground';
              scale = 0.56 + rand() * 0.3;
              z = 0.2 + rand() * 3.9;
              // Frame outer periphery left/right and upper/lower corners
              const sideSign = i % 2 === 0 ? 1 : -1;
              xSpread = sideSign * (2.8 + rand() * 4.4);
              ySpread = (rand() - 0.5) * 5.8;
              driftSpeedZ = 0.36 + rand() * 0.32;
              // Foreground right side (R, &, g, etc.) is vivid purple; left side (X, a, 0) is royal blue
              material = sideSign > 0 ? purpleMetallicMaterial : blueMetallicMaterial;
            }

            if (initialTier === 'mobile') {
              xSpread *= 0.62;
              ySpread *= 0.88;
              scale *= 0.84;
            }

            const mesh = new THREE.Mesh(geom, material);
            mesh.position.set(xSpread, ySpread, z);
            mesh.scale.setScalar(scale);
            mesh.rotation.set(
              rand() * Math.PI * 2,
              rand() * Math.PI * 2,
              rand() * Math.PI * 2
            );
            debrisGroup.add(mesh);

            floatingInstances.push({
              mesh,
              plane,
              baseX: xSpread,
              baseY: ySpread,
              baseZ: z,
              rotSpeedX: (rand() - 0.5) * 0.32,
              rotSpeedY: (rand() - 0.5) * 0.36,
              rotSpeedZ: (rand() - 0.5) * 0.22,
              driftSpeedZ,
              floatSpeed: 0.35 + rand() * 0.45,
              floatAmp: 0.14 + rand() * 0.26,
              phase: rand() * Math.PI * 2,
            });
          }
        }

        // Initial Stage 2/3 entrance state (instant for reduced-motion)
        if (!prefersReducedMotion) {
          centerpieceGroup.scale.setScalar(0.86);
          debrisGroup.scale.setScalar(0.92);
        }

        // Render initial frame immediately (essential for static / reduced-motion)
        renderer.render(scene, camera);
        onSceneReadyRef.current?.();
      })
      .catch(() => {
        if (!disposed) {
          setFallbackMode(true);
          onSceneReadyRef.current?.();
        }
      });

    // Pointer parallax state
    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointer.x = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointer.y = -(e.clientY / Math.max(window.innerHeight, 1)) * 2 + 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // Resize handling
    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const tier = getViewportTier();
      cameraBaseZ = getCameraBaseZ(tier);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      const dprCap = isSoftwareGl ? 1 : tier === 'mobile' ? 1.5 : 2;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
      renderer.setSize(w, h);

      // Keep centerpiece emblem beautifully scaled to current viewport tier
      centerpieceRig.scale.setScalar(getCenterpieceScale(tier));
      centerpieceGroup.position.set(0, tier === 'mobile' ? 0.22 : 0.12, -1.6);

      if (prefersReducedMotion) {
        camera.position.z = cameraBaseZ;
        renderer.render(scene, camera);
      }
    };
    window.addEventListener('resize', handleResize);

    // Visibility & offscreen pause
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let isContextLost = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      isContextLost = true;
    };
    const handleContextRestored = () => {
      isContextLost = false;
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    let rafId = 0;
    let timerId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      if (disposed) return;
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      if (!prefersReducedMotion && isVisible && isTabVisible && !isContextLost) {
        elapsed += dt;
        const tier = getViewportTier();

        // Staged Stage 2 & Stage 3 3D entrance easing (first ~1.0s)
        const cProgress = Math.min(elapsed / 0.85, 1);
        const cEase = 1 - Math.pow(1 - cProgress, 3);
        centerpieceGroup.scale.setScalar(0.86 + 0.14 * cEase);

        const dProgress = Math.min(Math.max((elapsed - 0.14) / 0.95, 0), 1);
        const dEase = 1 - Math.pow(1 - dProgress, 3);
        debrisGroup.scale.setScalar(0.92 + 0.08 * dEase);

        // 1. Centerpiece majestic asteroid-like rotation & slow float
        if (centerpieceMesh) {
          centerpieceMesh.rotation.y += dt * 0.095;
          centerpieceMesh.rotation.x = 0.16 + Math.sin(elapsed * 0.38) * 0.07;
          centerpieceMesh.rotation.z = -0.05 + Math.cos(elapsed * 0.28) * 0.04;
          centerpieceMesh.position.y = Math.sin(elapsed * 0.48) * 0.15;
        }

        if (orbitalRing1) {
          orbitalRing1.rotation.z += dt * 0.038;
        }
        if (orbitalRing2) {
          orbitalRing2.rotation.z -= dt * 0.028;
        }

        // 2. Floating glyph debris across 3 depth planes
        for (let i = 0; i < floatingInstances.length; i++) {
          const item = floatingInstances[i];
          item.mesh.rotation.x += item.rotSpeedX * dt;
          item.mesh.rotation.y += item.rotSpeedY * dt;
          item.mesh.rotation.z += item.rotSpeedZ * dt;

          item.mesh.position.z += item.driftSpeedZ * dt;
          if (item.mesh.position.z > 6.2) {
            item.mesh.position.z = item.plane === 'foreground' ? -8.5 : -11.5;
          }

          item.mesh.position.y =
            item.baseY + Math.sin(elapsed * item.floatSpeed + item.phase) * item.floatAmp;
          item.mesh.position.x =
            item.baseX + Math.cos(elapsed * item.floatSpeed * 0.7 + item.phase) * 0.18;
        }

        // 3. Space dust drift
        const posAttr = particleGeometry.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < particleCount; i++) {
          let z = posAttr.getZ(i) + particleSpeeds[i] * dt;
          if (z > 6.5) z = -13;
          posAttr.setZ(i, z);
        }
        posAttr.needsUpdate = true;

        // 4. Camera parallax (desktop/tablet) or smooth orbital drift (mobile)
        let targetX = 0;
        let targetY = 0.15;
        if (tier === 'mobile') {
          targetX = Math.sin(elapsed * 0.3) * 0.38;
          targetY = 0.22 + Math.cos(elapsed * 0.24) * 0.16;
        } else {
          const multX = tier === 'tablet' ? 0.35 : 0.72;
          const multY = tier === 'tablet' ? 0.22 : 0.42;
          targetX = pointer.x * multX;
          targetY = 0.15 + pointer.y * multY;
        }

        camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3.2, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 3.2, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, cameraBaseZ, 3.2, dt);
        camera.lookAt(0, 0.08, -1.6);

        renderer.render(scene, camera);
      }

      if (!prefersReducedMotion) {
        if (isSoftwareGl) {
          timerId = window.setTimeout(() => {
            if (!disposed) rafId = requestAnimationFrame(tick);
          }, 16);
        } else {
          rafId = requestAnimationFrame(tick);
        }
      }
    };

    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      loadedGeometries.forEach((g) => g.dispose());
      particleGeometry.dispose();
      particleTexture.dispose();
      particleMaterial.dispose();
      centerpieceMaterial.dispose();
      purpleMetallicMaterial.dispose();
      blueMetallicMaterial.dispose();
      midPurpleMaterial.dispose();
      midBlueMaterial.dispose();
      bgObsidianMaterial.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackMode) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#04030a] flex items-center justify-center overflow-hidden pointer-events-none"
      >
        <div className="w-[280px] sm:w-[420px] h-[280px] sm:h-[420px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.22)_0%,rgba(124,58,237,0.14)_45%,transparent_72%)] blur-2xl" />
        <span className="font-display font-extrabold text-[clamp(5rem,14vw,8.5rem)] leading-none text-white/[0.08] select-none tracking-tight">
          A
        </span>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
    />
  );
};
