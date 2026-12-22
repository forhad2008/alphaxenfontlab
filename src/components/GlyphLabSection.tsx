import {useEffect, useRef, useState} from 'react';
import {
  ArrowRight,
  Pause,
  Play,
  SlidersHorizontal,
  Sparkles,
  Type,
  X,
} from 'lucide-react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

type FinishPreset = 'cobalt' | 'prism' | 'mono';

interface FloatingGlyphInstance {
  mesh: THREE.Mesh;
  plane: 'background' | 'midground' | 'foreground';
  baseX: number;
  baseY: number;
  rotSpeedX: number;
  rotSpeedY: number;
  rotSpeedZ: number;
  driftSpeedZ: number;
  floatSpeed: number;
  floatAmp: number;
  phase: number;
}

interface GlyphLabSectionProps {
  isDark: boolean;
  onBrowseFonts?: () => void;
  onBrandInquiry?: (brandName: string) => void;
}

const PAGE_BG_LIGHT = '#fafaf9';
const PAGE_BG_DARK = '#0c0c0e';

const FINISH_CONFIGS: Record<
  FinishPreset,
  {
    label: string;
    swatch: string;
    leftKey: number;
    rightKey: number;
    leftRim: number;
    rightRim: number;
    pointLight: number;
    hemiSky: number;
    hemiGroundLight: number;
    hemiGroundDark: number;
    centerLight: number;
    centerDark: number;
    accentA: number;
    accentB: number;
    midA: number;
    midB: number;
    bgGlyph: number;
  }
> = {
  cobalt: {
    label: 'Studio Cobalt',
    swatch: '#1d4ed8',
    leftKey: 0x2563eb,
    rightKey: 0x60a5fa,
    leftRim: 0x3b82f6,
    rightRim: 0x93c5fd,
    pointLight: 0x1d4ed8,
    hemiSky: 0xdbeafe,
    hemiGroundLight: 0x94a3b8,
    hemiGroundDark: 0x0f172a,
    centerLight: 0x1e293b,
    centerDark: 0xf1f5f9,
    accentA: 0x1d4ed8,
    accentB: 0x60a5fa,
    midA: 0x3b82f6,
    midB: 0x94a3b8,
    bgGlyph: 0x64748b,
  },
  prism: {
    label: 'Royal Prism',
    swatch: '#7c3aed',
    leftKey: 0x3b82f6,
    rightKey: 0xa855f7,
    leftRim: 0x60a5fa,
    rightRim: 0xc084fc,
    pointLight: 0xa855f7,
    hemiSky: 0xa5b4fc,
    hemiGroundLight: 0x64748b,
    hemiGroundDark: 0x2e1065,
    centerLight: 0x312e81,
    centerDark: 0xf1f5f9,
    accentA: 0x60a5fa,
    accentB: 0xc084fc,
    midA: 0x3b82f6,
    midB: 0xa855f7,
    bgGlyph: 0x818cf8,
  },
  mono: {
    label: 'Chrome Mono',
    swatch: '#52525b',
    leftKey: 0xffffff,
    rightKey: 0xd4d4d8,
    leftRim: 0xe4e4e7,
    rightRim: 0xa1a1aa,
    pointLight: 0xe4e4e7,
    hemiSky: 0xffffff,
    hemiGroundLight: 0x71717a,
    hemiGroundDark: 0x18181b,
    centerLight: 0x18181b,
    centerDark: 0xf4f4f5,
    accentA: 0x27272a,
    accentB: 0x71717a,
    midA: 0x52525b,
    midB: 0xa1a1aa,
    bgGlyph: 0x71717a,
  },
};

function seededRand(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function createSoftParticleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,0.95)');
    grad.addColorStop(0.35, 'rgba(255,255,255,0.45)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const ASSET_BASE = `${import.meta.env.BASE_URL || '/'}assets/3d-typography`;

export function GlyphLabSection({
  isDark,
  onBrowseFonts,
  onBrandInquiry,
}: GlyphLabSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sceneApplyRef = useRef<((dark: boolean, preset: FinishPreset) => void) | null>(null);

  const isDarkRef = useRef(isDark);
  isDarkRef.current = isDark;

  const [preset, setPreset] = useState<FinishPreset>('mono');
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState<number>(1);
  const [dockOpen, setDockOpen] = useState(false);
  const [fallbackMode, setFallbackMode] = useState(false);
  const [brandName, setBrandName] = useState('');

  const trimmedBrand = brandName.trim();

  const handleBrandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onBrandInquiry?.(trimmedBrand);
  };

  const presetRef = useRef<FinishPreset>(preset);
  presetRef.current = preset;
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const speedRef = useRef(speed);
  speedRef.current = speed;

  useEffect(() => {
    sceneApplyRef.current?.(isDark, preset);
  }, [isDark, preset]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render|Mesa/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: true,
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const getViewportTier = () => {
      const w = container.clientWidth || window.innerWidth;
      if (w < 640) return 'mobile';
      if (w < 1024) return 'tablet';
      return 'desktop';
    };

    const initialTier = getViewportTier();
    const maxDpr = isSoftwareGl ? 1 : initialTier === 'mobile' ? 1.5 : 2;
    const initW = container.clientWidth || window.innerWidth;
    const initH = container.clientHeight || 560;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(initW, initH);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.className = 'block w-full h-full';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialBg = isDarkRef.current ? PAGE_BG_DARK : PAGE_BG_LIGHT;
    const fog = new THREE.FogExp2(initialBg, 0.022);
    scene.fog = fog;
    scene.background = null;

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(42, initW / Math.max(initH, 1), 0.1, 60);
    const getCameraBaseZ = (tier: 'mobile' | 'tablet' | 'desktop') => {
      if (tier === 'mobile') return 9.8;
      if (tier === 'tablet') return 9.4;
      return 9.1;
    };
    let cameraBaseZ = getCameraBaseZ(initialTier);
    camera.position.set(0, 0.15, cameraBaseZ);

    // Balanced studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x94a3b8, 1.0);
    scene.add(hemiLight);

    const leftKey = new THREE.DirectionalLight(0x2563eb, 3.2);
    leftKey.position.set(-7.5, 4.0, 5.5);
    scene.add(leftKey);

    const rightKey = new THREE.DirectionalLight(0x60a5fa, 3.6);
    rightKey.position.set(7.5, 3.5, 4.5);
    scene.add(rightKey);

    const rightBackRim = new THREE.DirectionalLight(0x93c5fd, 3.8);
    rightBackRim.position.set(6.5, 2.0, -3.5);
    scene.add(rightBackRim);

    const leftBackRim = new THREE.DirectionalLight(0x3b82f6, 2.8);
    leftBackRim.position.set(-6.5, 2.0, -3.5);
    scene.add(leftBackRim);

    const clusterPoint = new THREE.PointLight(0x1d4ed8, 3.2, 22, 1.3);
    clusterPoint.position.set(4.5, -0.8, 1.8);
    scene.add(clusterPoint);

    const topKey = new THREE.DirectionalLight(0xffffff, 2.4);
    topKey.position.set(0, 7.5, 5.5);
    scene.add(topKey);

    // Shared PBR Materials
    const centerpieceMaterial = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.9,
      roughness: 0.18,
      envMapIntensity: 1.5,
    });
    const accentAMaterial = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      metalness: 0.86,
      roughness: 0.2,
      envMapIntensity: 1.45,
    });
    const accentBMaterial = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      metalness: 0.86,
      roughness: 0.22,
      envMapIntensity: 1.45,
    });
    const midAMaterial = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      metalness: 0.82,
      roughness: 0.28,
      envMapIntensity: 1.3,
    });
    const midBMaterial = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.82,
      roughness: 0.3,
      envMapIntensity: 1.3,
    });
    const bgGlyphMaterial = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.78,
      roughness: 0.38,
      envMapIntensity: 1.1,
    });

    // Subtle atmospheric dust particles
    const particleCount = initialTier === 'mobile' ? 70 : initialTier === 'tablet' ? 120 : 200;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = new Float32Array(particleCount);
    const randP = seededRand(4207);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (randP() - 0.5) * 20;
      particlePositions[i * 3 + 1] = (randP() - 0.5) * 12;
      particlePositions[i * 3 + 2] = -13 + randP() * 19;
      particleSpeeds[i] = 0.18 + randP() * 0.45;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3),
    );
    const particleTexture = createSoftParticleTexture();
    const particleMaterial = new THREE.PointsMaterial({
      size: initialTier === 'mobile' ? 0.08 : 0.068,
      map: particleTexture,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: THREE.NormalBlending,
      color: 0x1d4ed8,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const applyThemeAndPreset = (dark: boolean, p: FinishPreset) => {
      const cfg = FINISH_CONFIGS[p];
      // Keep the stage backdrop locked to the page body color; only tint the 3D glyphs.
      fog.color.set(dark ? PAGE_BG_DARK : PAGE_BG_LIGHT);
      hemiLight.color.setHex(cfg.hemiSky);
      hemiLight.groundColor.setHex(dark ? cfg.hemiGroundDark : cfg.hemiGroundLight);
      hemiLight.intensity = dark ? 0.95 : 1.15;

      leftKey.color.setHex(cfg.leftKey);
      rightKey.color.setHex(cfg.rightKey);
      leftBackRim.color.setHex(cfg.leftRim);
      rightBackRim.color.setHex(cfg.rightRim);
      clusterPoint.color.setHex(cfg.pointLight);

      centerpieceMaterial.color.setHex(dark ? cfg.centerDark : cfg.centerLight);
      centerpieceMaterial.roughness = dark ? 0.17 : 0.22;
      accentAMaterial.color.setHex(cfg.accentA);
      accentBMaterial.color.setHex(cfg.accentB);
      midAMaterial.color.setHex(cfg.midA);
      midBMaterial.color.setHex(cfg.midB);
      bgGlyphMaterial.color.setHex(cfg.bgGlyph);

      // Keep ambient dust neutral to the page theme so presets don't wash the backdrop.
      particleMaterial.color.setHex(dark ? 0xd4d4d8 : 0x52525b);
      particleMaterial.opacity = dark ? 0.34 : 0.18;
      particleMaterial.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      particleMaterial.needsUpdate = true;

      renderer.toneMappingExposure = dark ? 1.22 : 1.06;
    };

    sceneApplyRef.current = applyThemeAndPreset;
    applyThemeAndPreset(isDarkRef.current, presetRef.current);

    const centerpieceGroup = new THREE.Group();
    const centerpieceRig = new THREE.Group();
    const debrisGroup = new THREE.Group();
    centerpieceGroup.add(centerpieceRig);
    scene.add(centerpieceGroup);
    scene.add(debrisGroup);

    const getCenterpieceScale = (tier: 'mobile' | 'tablet' | 'desktop') =>
      tier === 'mobile' ? 0.66 : 0.64;

    const loadedGeometries: THREE.BufferGeometry[] = [];
    const floatingInstances: FloatingGlyphInstance[] = [];
    let centerpieceMesh: THREE.Mesh | null = null;
    let disposed = false;

    const loader = new GLTFLoader();
    Promise.all([
      loader.loadAsync(`${ASSET_BASE}/centerpiece.glb`),
      loader.loadAsync(`${ASSET_BASE}/glyph-pack.glb`),
    ])
      .then(([centerGltf, packGltf]) => {
        if (disposed) return;

        centerpieceRig.scale.setScalar(getCenterpieceScale(initialTier));
        centerpieceGroup.position.set(0, initialTier === 'mobile' ? 0.18 : 0.12, -1.6);

        centerGltf.scene.traverse((child) => {
          if ((child as THREE.Mesh).isMesh && !centerpieceMesh) {
            const geom = (child as THREE.Mesh).geometry;
            loadedGeometries.push(geom);
            centerpieceMesh = new THREE.Mesh(geom, centerpieceMaterial);
            centerpieceMesh.rotation.set(0.18, -0.32, -0.06);
            centerpieceRig.add(centerpieceMesh);
          }
        });

        const glyphGeometries: THREE.BufferGeometry[] = [];
        packGltf.scene.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const geom = (child as THREE.Mesh).geometry;
            loadedGeometries.push(geom);
            glyphGeometries.push(geom);
          }
        });

        if (glyphGeometries.length > 0) {
          const isMobile = initialTier === 'mobile';
          const isTablet = initialTier === 'tablet';
          const totalCount = isMobile ? 28 : isTablet ? 44 : 68;
          const rand = seededRand(9137);

          for (let i = 0; i < totalCount; i++) {
            const geom = glyphGeometries[(i * 7) % glyphGeometries.length];
            const ratio = i / totalCount;

            let plane: 'background' | 'midground' | 'foreground';
            let material: THREE.MeshStandardMaterial;
            let scale: number;
            let z: number;
            let xSpread: number;
            let ySpread: number;
            let driftSpeedZ: number;

            const sideRight = i % 2 === 0;
            if (ratio < 0.36) {
              plane = 'background';
              material = bgGlyphMaterial;
              scale = 0.56 + rand() * 0.38;
              z = -10.5 + rand() * 3.8;
              xSpread = isMobile ? 4.8 : isTablet ? 8.2 : 9.8;
              ySpread = isMobile ? 4.8 : 5.4;
              driftSpeedZ = 0.12 + rand() * 0.14;
            } else if (ratio < 0.78) {
              plane = 'midground';
              material = sideRight ? midAMaterial : midBMaterial;
              scale = 0.68 + rand() * 0.44;
              z = -6.5 + rand() * 4.5;
              xSpread = isMobile ? 3.8 : isTablet ? 6.6 : 8.0;
              ySpread = isMobile ? 4.0 : 4.2;
              driftSpeedZ = 0.18 + rand() * 0.2;
            } else {
              plane = 'foreground';
              material = sideRight ? accentBMaterial : accentAMaterial;
              scale = 0.72 + rand() * 0.42;
              z = -3.4 + rand() * 5.2;
              xSpread = isMobile ? 3.2 : isTablet ? 5.6 : 7.0;
              ySpread = isMobile ? 3.4 : 3.6;
              driftSpeedZ = 0.24 + rand() * 0.24;
            }

            const mesh = new THREE.Mesh(geom, material);
            // Frame the center A cleanly: allow glyphs above/below near the center column,
            // otherwise bias outside the central silhouette.
            const sign = sideRight ? 1 : -1;
            const placeAboveOrBelow = i % 4 === 1;
            let baseX: number;
            let baseY: number;
            if (placeAboveOrBelow) {
              baseX = (rand() - 0.5) * 2 * (xSpread * 0.65);
              const vSign = i % 8 === 1 ? 1 : -1;
              baseY = vSign * (1.85 + rand() * Math.max(1.1, ySpread - 1.85));
            } else {
              const rawX = (0.34 + rand() * 0.66) * xSpread * sign;
              baseX = Math.max(-xSpread, Math.min(xSpread, rawX));
              baseY = (rand() - 0.5) * 2 * ySpread;
            }

            mesh.position.set(baseX, baseY, z);
            mesh.scale.setScalar(scale);
            mesh.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
            debrisGroup.add(mesh);

            floatingInstances.push({
              mesh,
              plane,
              baseX,
              baseY,
              rotSpeedX: (rand() - 0.5) * 0.3,
              rotSpeedY: (rand() - 0.5) * 0.34,
              rotSpeedZ: (rand() - 0.5) * 0.2,
              driftSpeedZ,
              floatSpeed: 0.32 + rand() * 0.42,
              floatAmp: 0.14 + rand() * 0.24,
              phase: rand() * Math.PI * 2,
            });
          }
        }

        if (!prefersReducedMotion) {
          centerpieceGroup.scale.setScalar(0.88);
          debrisGroup.scale.setScalar(0.94);
        }

        if (!isSoftwareGl) {
          renderer.compile(scene, camera);
        }
        renderer.render(scene, camera);
      })
      .catch(() => {
        if (!disposed) {
          setFallbackMode(true);
        }
      });

    // Pointer parallax tracking scoped to the section
    const pointer = {x: 0, y: 0};
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointer.x = Math.max(-1, Math.min(1, nx));
      pointer.y = Math.max(-1, Math.min(1, ny));
    };
    window.addEventListener('pointermove', handlePointerMove, {passive: true});

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 560;
      const tier = getViewportTier();
      cameraBaseZ = getCameraBaseZ(tier);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      const dprCap = isSoftwareGl ? 1 : tier === 'mobile' ? 1.5 : 2;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
      renderer.setSize(w, h);
      centerpieceRig.scale.setScalar(getCenterpieceScale(tier));
      centerpieceGroup.position.set(0, tier === 'mobile' ? 0.18 : 0.12, -1.6);
      if (prefersReducedMotion) {
        camera.position.z = cameraBaseZ;
        renderer.render(scene, camera);
      }
    };
    window.addEventListener('resize', handleResize);

    // Pause automatically when offscreen or tab is hidden
    let isVisible = false;
    let isTabVisible = !document.hidden;
    let isContextLost = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      {threshold: 0.02},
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

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            timerId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            timerId = window.setTimeout(cb, 80);
          }
        };
        timerId = window.setTimeout(poll, 5);
      } else {
        timerId = window.setTimeout(cb, 80);
      }
    }

    const tick = (now?: number) => {
      if (disposed) return;
      const t = now ?? performance.now();
      const rawDt = Math.min((t - lastTime) * 0.001, 0.05);
      lastTime = t;

      if (isVisible && isTabVisible && !isContextLost) {
        const dt = pausedRef.current || prefersReducedMotion ? 0 : rawDt * speedRef.current;
        elapsed += dt;

        const tier = getViewportTier();
        const cProgress = Math.min(elapsed / 0.85, 1);
        const cEase = 1 - Math.pow(1 - cProgress, 3);
        centerpieceGroup.scale.setScalar(prefersReducedMotion ? 1 : 0.88 + 0.12 * cEase);

        const dProgress = Math.min(Math.max((elapsed - 0.12) / 0.9, 0), 1);
        const dEase = 1 - Math.pow(1 - dProgress, 3);
        debrisGroup.scale.setScalar(prefersReducedMotion ? 1 : 0.94 + 0.06 * dEase);

        if (centerpieceMesh && dt > 0) {
          centerpieceMesh.rotation.y += dt * 0.14;
          centerpieceMesh.rotation.x = 0.16 + Math.sin(elapsed * 0.42) * 0.08;
          centerpieceMesh.rotation.z = -0.05 + Math.cos(elapsed * 0.3) * 0.04;
          centerpieceMesh.position.y = Math.sin(elapsed * 0.5) * 0.14;
        }

        if (dt > 0) {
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

          const posAttr = particleGeometry.getAttribute('position') as THREE.BufferAttribute;
          for (let i = 0; i < particleCount; i++) {
            let z = posAttr.getZ(i) + particleSpeeds[i] * dt;
            if (z > 6.5) z = -13;
            posAttr.setZ(i, z);
          }
          posAttr.needsUpdate = true;
        }

        let targetX = 0;
        let targetY = 0.14;
        if (tier === 'mobile') {
          targetX = Math.sin(elapsed * 0.32) * 0.36;
          targetY = 0.2 + Math.cos(elapsed * 0.25) * 0.14;
        } else {
          const multX = tier === 'tablet' ? 0.35 : 0.72;
          const multY = tier === 'tablet' ? 0.22 : 0.42;
          targetX = pointer.x * multX;
          targetY = 0.14 + pointer.y * multY;
        }

        camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3.2, Math.max(rawDt, 0.016));
        camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 3.2, Math.max(rawDt, 0.016));
        camera.position.z = THREE.MathUtils.damp(camera.position.z, cameraBaseZ, 3.2, Math.max(rawDt, 0.016));
        camera.lookAt(0, 0.08, -1.6);

        renderer.render(scene, camera);
      }

      if (!prefersReducedMotion) {
        if (isSoftwareGl) {
          afterDraw(() => tick());
        } else {
          rafId = requestAnimationFrame(tick);
        }
      }
    };

    if (!prefersReducedMotion) {
      if (isSoftwareGl) {
        afterDraw(() => tick());
      } else {
        rafId = requestAnimationFrame(tick);
      }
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
      sceneApplyRef.current = null;
      loadedGeometries.forEach((g) => g.dispose());
      particleGeometry.dispose();
      particleTexture.dispose();
      particleMaterial.dispose();
      centerpieceMaterial.dispose();
      accentAMaterial.dispose();
      accentBMaterial.dispose();
      midAMaterial.dispose();
      midBMaterial.dispose();
      bgGlyphMaterial.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      id="glyph-lab"
      aria-label="Interactive 3D Typography"
      className="scroll-mt-20 border-t border-black/10 dark:border-white/10"
    >
      {/* Full-width Studio 3D Stage */}
      <div className="relative w-full h-[460px] sm:h-[560px] lg:h-[640px] overflow-hidden bg-[#fafaf9] dark:bg-[#0c0c0e] transition-colors duration-300">
        {fallbackMode ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center px-6">
            <Sparkles className="w-8 h-8 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
            <span className="font-playfair italic text-[clamp(4.5rem,12vw,8rem)] leading-none text-black/10 dark:text-white/10 select-none">
              AX
            </span>
            <p className="text-xs text-black/60 dark:text-white/60">
              3D preview requires WebGL support on this device.
            </p>
          </div>
        ) : (
          <div ref={containerRef} className="absolute inset-0 w-full h-full" />
        )}

        {/* Interactive Brand Name Bar (solid/rgba surface, zero backdrop-filter) */}
        <div className="pointer-events-none absolute bottom-5 sm:bottom-6 left-4 right-20 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-full sm:max-w-[540px] z-10 flex flex-col items-center gap-2">
          {trimmedBrand && (
            <p
              aria-live="polite"
              className="max-w-full truncate px-3 font-playfair italic text-2xl sm:text-3xl tracking-tight select-none transition-colors"
              style={{
                color: isDark ? 'rgba(245,245,244,0.92)' : 'rgba(10,10,10,0.88)',
              }}
            >
              {trimmedBrand}
            </p>
          )}

          <form
            onSubmit={handleBrandSubmit}
            className="pointer-events-auto w-full flex items-center gap-1.5 sm:gap-2 p-1.5 pl-3.5 sm:pl-4 rounded-full border shadow-lg"
            style={{
              backgroundColor: isDark ? 'rgba(18,18,21,0.94)' : 'rgba(255,255,255,0.96)',
              borderColor: isDark ? 'rgba(255,255,255,0.16)' : 'rgba(10,10,10,0.14)',
            }}
          >
            <Type
              className={`w-4 h-4 shrink-0 ${
                isDark ? 'text-white/45' : 'text-black/45'
              }`}
              aria-hidden="true"
            />
            <input
              type="text"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              maxLength={40}
              placeholder="Your brand name..."
              aria-label="Type your brand name to preview or inquire"
              className={`flex-1 min-w-0 bg-transparent text-xs sm:text-sm py-1.5 focus:outline-none ${
                isDark
                  ? 'text-white placeholder:text-white/45'
                  : 'text-[#0a0a0a] placeholder:text-black/45'
              }`}
            />
            {onBrowseFonts && (
              <button
                type="button"
                onClick={onBrowseFonts}
                className={`hidden sm:inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isDark
                    ? 'text-white/75 hover:text-white hover:bg-white/10'
                    : 'text-black/70 hover:text-black hover:bg-black/5'
                }`}
              >
                Fonts
              </button>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-[#0a0a0a] hover:bg-[#1d4ed8] text-white dark:bg-white dark:text-[#0a0a0a] dark:hover:bg-[#2563eb] dark:hover:text-white text-xs font-medium px-3.5 sm:px-4 py-2 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{trimmedBrand ? 'Inquire' : 'Custom Type'}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>

        {/* Round Control Toggle Icon & Floating Control Window (solid/rgba surface, zero backdrop-filter) */}
        <div className="absolute bottom-5 right-5 sm:bottom-6 sm:right-6 z-20 flex flex-col items-end gap-2.5">
          {dockOpen && (
            <div
              role="dialog"
              aria-label="3D Glyph Lab Controls"
              className="w-[272px] sm:w-[292px] rounded-2xl border shadow-2xl overflow-hidden"
              style={{
                backgroundColor: isDark ? 'rgba(18,18,21,0.96)' : 'rgba(255,255,255,0.97)',
                borderColor: isDark ? 'rgba(255,255,255,0.16)' : 'rgba(10,10,10,0.14)',
                color: isDark ? '#f5f5f4' : '#0a0a0a',
              }}
            >
              {/* Window Header */}
              <div
                className="flex items-center justify-between px-4 py-3 border-b"
                style={{
                  borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(10,10,10,0.08)',
                }}
              >
                <span className="text-xs font-semibold tracking-wide">
                  Scene Controls
                </span>
                <button
                  type="button"
                  onClick={() => setDockOpen(false)}
                  aria-label="Close controls window"
                  className={`p-1 rounded-full transition-colors cursor-pointer ${
                    isDark
                      ? 'text-white/65 hover:text-white hover:bg-white/10'
                      : 'text-black/60 hover:text-black hover:bg-black/5'
                  }`}
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-4 space-y-4">
                {/* Finish Presets */}
                <div className="space-y-2">
                  <p className="text-[11px] font-medium text-black/55 dark:text-white/55">
                    Finish
                  </p>
                  <div className="flex flex-col gap-1.5" role="group" aria-label="Finish preset">
                    {(['mono', 'cobalt', 'prism'] as FinishPreset[]).map((key) => {
                      const cfg = FINISH_CONFIGS[key];
                      const active = preset === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setPreset(key)}
                          className={`w-full inline-flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer border ${
                            active
                              ? isDark
                                ? 'bg-white text-[#0a0a0a] border-white'
                                : 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                              : isDark
                                ? 'bg-transparent border-white/15 text-white/80 hover:border-white/35'
                                : 'bg-transparent border-black/15 text-black/80 hover:border-black/35'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2">
                            <span
                              className="w-2.5 h-2.5 rounded-full border border-black/20 dark:border-white/30 shrink-0"
                              style={{backgroundColor: cfg.swatch}}
                              aria-hidden="true"
                            />
                            <span>{cfg.label}</span>
                          </span>
                          {key === 'mono' && (
                            <span
                              className={`text-[10px] ${
                                active
                                  ? isDark
                                    ? 'text-black/60'
                                    : 'text-white/70'
                                  : 'text-black/45 dark:text-white/45'
                              }`}
                            >
                              Primary
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Motion Speed & Pause */}
                <div
                  className="pt-3 border-t space-y-2"
                  style={{
                    borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(10,10,10,0.08)',
                  }}
                >
                  <p className="text-[11px] font-medium text-black/55 dark:text-white/55">
                    Motion
                  </p>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPaused((prev) => !prev)}
                      aria-label={paused ? 'Resume 3D animation' : 'Pause 3D animation'}
                      className={`inline-flex items-center justify-center gap-1.5 flex-1 px-3 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        isDark
                          ? 'border-white/15 text-white/85 hover:border-white/35'
                          : 'border-black/15 text-black/85 hover:border-black/35'
                      }`}
                    >
                      {paused ? (
                        <>
                          <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                          <span>Play</span>
                        </>
                      ) : (
                        <>
                          <Pause className="w-3 h-3 fill-current" aria-hidden="true" />
                          <span>Pause</span>
                        </>
                      )}
                    </button>

                    {([0.5, 1, 1.8] as const).map((val) => {
                      const active = speed === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSpeed(val)}
                          className={`px-2.5 py-2 rounded-xl text-[11px] font-medium tabular-nums transition-colors cursor-pointer whitespace-nowrap border ${
                            active
                              ? isDark
                                ? 'bg-white text-[#0a0a0a] border-white'
                                : 'bg-[#0a0a0a] text-white border-[#0a0a0a]'
                              : isDark
                                ? 'border-white/15 text-white/70 hover:text-white'
                                : 'border-black/15 text-black/70 hover:text-black'
                          }`}
                        >
                          {val}×
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Round Floating Trigger Icon */}
          <button
            type="button"
            onClick={() => setDockOpen((prev) => !prev)}
            aria-label={dockOpen ? 'Hide 3D scene controls' : 'Open 3D scene controls'}
            aria-expanded={dockOpen}
            className="w-11 h-11 rounded-full border shadow-lg flex items-center justify-center transition-transform hover:scale-105 active:scale-95 cursor-pointer"
            style={{
              backgroundColor: dockOpen
                ? isDark
                  ? '#ffffff'
                  : '#0a0a0a'
                : isDark
                  ? 'rgba(18,18,21,0.92)'
                  : 'rgba(255,255,255,0.95)',
              borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(10,10,10,0.16)',
              color: dockOpen
                ? isDark
                  ? '#0a0a0a'
                  : '#ffffff'
                : isDark
                  ? '#f5f5f4'
                  : '#0a0a0a',
            }}
          >
            {dockOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
