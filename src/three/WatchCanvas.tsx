import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {
  applyWatchConfiguration,
  buildChronosWatch,
  disposeWatchRig,
  updateWatchAnimation,
  WatchRig,
} from './watchBuilder';
import {
  CameraPreset,
  WatchComponentId,
  WatchConfiguration,
} from './types';

export interface ScrollWatchState {
  watchRotX: number;
  watchRotY: number;
  watchRotZ: number;
  watchPosX: number;
  watchPosY: number;
  camPosX: number;
  camPosY: number;
  camPosZ: number;
  camTargetX: number;
  camTargetY: number;
  camTargetZ: number;
  explode: number;
  autoSpinSpeed: number;
  keyLightIntensity: number;
  rimLightIntensity: number;
}

export const DEFAULT_SCROLL_WATCH_STATE: ScrollWatchState = {
  watchRotX: -0.22,
  watchRotY: -0.35,
  watchRotZ: 0.06,
  watchPosX: 0,
  watchPosY: 0,
  camPosX: 0.6,
  camPosY: 0.25,
  camPosZ: 6.4,
  camTargetX: 0,
  camTargetY: 0,
  camTargetZ: 0,
  explode: 0,
  autoSpinSpeed: 0.14,
  keyLightIntensity: 2.6,
  rimLightIntensity: 2.2,
};

const CAMERA_PRESETS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number]; explode?: number }
> = {
  hero: { pos: [1.3, 0.5, 5.9], target: [0, 0, 0], explode: 0 },
  front: { pos: [0, 0, 5.6], target: [0, 0, 0], explode: 0 },
  side: { pos: [5.5, 0.25, 0.9], target: [0, 0, 0], explode: 0 },
  back: { pos: [0.3, 0.1, -5.6], target: [0, 0, 0], explode: 0 },
  movement: { pos: [0.55, 0.18, 3.1], target: [0.22, 0.05, 0], explode: 0.18 },
  exploded: { pos: [3.4, 1.3, 5.8], target: [0, 0, 0], explode: 1.0 },
};

interface WatchCanvasProps {
  configuration: WatchConfiguration;
  mode?: 'scroll' | 'interactive';
  scrollStateRef?: React.MutableRefObject<ScrollWatchState>;
  cameraPreset?: CameraPreset;
  explodeOverride?: number;
  autoRotate?: boolean;
  onSelectComponent?: (id: WatchComponentId | null) => void;
  selectedComponent?: WatchComponentId | null;
  enableZoom?: boolean;
  className?: string;
}

// Pre-allocated math helpers outside render loop (zero GC)
const _raycaster = new THREE.Raycaster();
const _pointer = new THREE.Vector2();
const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

export const WatchCanvas: React.FC<WatchCanvasProps> = ({
  configuration,
  mode = 'interactive',
  scrollStateRef,
  cameraPreset = 'hero',
  explodeOverride = 0,
  autoRotate = true,
  onSelectComponent,
  enableZoom = true,
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const rigRef = useRef<WatchRig | null>(null);
  const [webglError, setWebglError] = useState(false);

  // Store reactive props in refs so WebGL scene never tears down on prop updates
  const configRef = useRef(configuration);
  const modeRef = useRef(mode);
  const presetRef = useRef(cameraPreset);
  const explodeRef = useRef(explodeOverride);
  const autoRotateRef = useRef(autoRotate);
  const onSelectRef = useRef(onSelectComponent);
  const transitionActiveRef = useRef(false);

  configRef.current = configuration;
  modeRef.current = mode;
  explodeRef.current = explodeOverride;
  autoRotateRef.current = autoRotate;
  onSelectRef.current = onSelectComponent;

  useEffect(() => {
    if (presetRef.current !== cameraPreset) {
      presetRef.current = cameraPreset;
      transitionActiveRef.current = true;
    }
  }, [cameraPreset]);

  // Apply watch configuration changes instantaneously to materials/geometries
  useEffect(() => {
    if (rigRef.current) {
      applyWatchConfiguration(rigRef.current, configuration);
    }
  }, [configuration]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth || 800, container.clientHeight || 600);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x08090b, 0.028);

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    const initialPreset = CAMERA_PRESETS[presetRef.current] || CAMERA_PRESETS.hero;
    camera.position.set(...initialPreset.pos);

    // Studio Reflection Environment (mandatory for luxury metals & sapphire crystal)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Three-Point Studio Lighting + Warm/Cool Contrast
    const hemiLight = new THREE.HemisphereLight(0xdce6f5, 0x2b2218, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.6);
    keyLight.position.set(4.5, 5.5, 5.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xaec4e8, 0.95);
    fillLight.position.set(-5.0, -2.0, 3.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xc6a66b, 2.2);
    rimLight.position.set(-2.5, 3.5, -5.5);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softboxTop = new THREE.RectAreaLight(0xfff7ea, 3.2, 5, 2.2);
      softboxTop.position.set(0, 4.5, 3.5);
      softboxTop.lookAt(0, 0, 0);
      scene.add(softboxTop);

      const softboxSide = new THREE.RectAreaLight(0xd9e4f5, 1.8, 2.5, 5);
      softboxSide.position.set(-4.5, 0, 2.5);
      softboxSide.lookAt(0, 0, 0);
      scene.add(softboxSide);
    }

    // Build Procedural Mechanical Skeleton Watch
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const rig = buildChronosWatch(maxAniso, isSoftwareGl, configRef.current);
    rigRef.current = rig;
    scene.add(rig.parts.root);

    // Contact shadow plane beneath watch
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d')!;
    const sGrad = sCtx.createRadialGradient(128, 128, 10, 128, 128, 124);
    sGrad.addColorStop(0, 'rgba(0,0,0,0.65)');
    sGrad.addColorStop(0.55, 'rgba(0,0,0,0.22)');
    sGrad.addColorStop(1, 'rgba(0,0,0,0)');
    sCtx.fillStyle = sGrad;
    sCtx.fillRect(0, 0, 256, 256);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(6.5, 6.5),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.55,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -3.85;
    scene.add(shadowPlane);

    // OrbitControls for interactive inspection
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = enableZoom;
    controls.minDistance = 2.6;
    controls.maxDistance = 10.5;
    controls.target.set(...initialPreset.target);

    const handleControlStart = () => {
      transitionActiveRef.current = false;
    };
    controls.addEventListener('start', handleControlStart);

    // Pointer drag offset in scroll mode (lets user tilt/inspect watch without breaking scroll)
    let isDraggingScroll = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragOffsetX = 0;
    let dragOffsetY = 0;
    let pointerDownPos = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
      if (modeRef.current === 'scroll') {
        isDraggingScroll = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (modeRef.current === 'scroll' && isDraggingScroll) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dragOffsetY += dx * 0.0065;
        dragOffsetX = THREE.MathUtils.clamp(dragOffsetX + dy * 0.005, -0.8, 0.8);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      isDraggingScroll = false;
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist < 6 && onSelectRef.current) {
        const rect = renderer.domElement.getBoundingClientRect();
        _pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        _pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        _raycaster.layers.set(1);
        _raycaster.setFromCamera(_pointer, camera);
        const hits = _raycaster.intersectObjects([rig.parts.root], true);
        if (hits.length > 0) {
          let curr: THREE.Object3D | null = hits[0].object;
          while (curr && !curr.userData.componentId) {
            curr = curr.parent;
          }
          if (curr?.userData.componentId) {
            onSelectRef.current(curr.userData.componentId as WatchComponentId);
          }
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // WebGL Context Loss Safety
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const onContextRestored = () => {
      setWebglError(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Resize Observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Pre-compile shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Animation Loop
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    let spinAccum = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (sync && state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();

      if (modeRef.current === 'scroll' && scrollStateRef) {
        controls.enabled = false;
        const s = scrollStateRef.current;

        // Subtle continuous ambient spin when not dragging
        if (!isDraggingScroll) {
          spinAccum += delta * s.autoSpinSpeed;
          dragOffsetX = THREE.MathUtils.damp(dragOffsetX, 0, 1.8, delta);
        }

        rig.parts.root.rotation.x = THREE.MathUtils.damp(
          rig.parts.root.rotation.x,
          s.watchRotX + dragOffsetX,
          5.0,
          delta
        );
        rig.parts.root.rotation.y = THREE.MathUtils.damp(
          rig.parts.root.rotation.y,
          s.watchRotY + dragOffsetY + Math.sin(elapsed * 0.45) * 0.08 + spinAccum * 0.15,
          5.0,
          delta
        );
        rig.parts.root.rotation.z = THREE.MathUtils.damp(
          rig.parts.root.rotation.z,
          s.watchRotZ,
          5.0,
          delta
        );

        rig.parts.root.position.x = THREE.MathUtils.damp(
          rig.parts.root.position.x,
          s.watchPosX,
          5.0,
          delta
        );
        rig.parts.root.position.y = THREE.MathUtils.damp(
          rig.parts.root.position.y,
          s.watchPosY + Math.sin(elapsed * 0.9) * 0.035,
          5.0,
          delta
        );

        camera.position.x = THREE.MathUtils.damp(camera.position.x, s.camPosX, 4.5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, s.camPosY, 4.5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, s.camPosZ, 4.5, delta);

        _targetLookAt.set(s.camTargetX, s.camTargetY, s.camTargetZ);
        camera.lookAt(_targetLookAt);

        keyLight.intensity = THREE.MathUtils.damp(keyLight.intensity, s.keyLightIntensity, 4.0, delta);
        rimLight.intensity = THREE.MathUtils.damp(rimLight.intensity, s.rimLightIntensity, 4.0, delta);

        updateWatchAnimation(rig, elapsed, delta, s.explode);
      } else {
        controls.enabled = true;
        controls.autoRotate = autoRotateRef.current && !isSoftwareGl && !transitionActiveRef.current;
        controls.autoRotateSpeed = 0.75;

        if (transitionActiveRef.current) {
          const p = CAMERA_PRESETS[presetRef.current] || CAMERA_PRESETS.hero;
          _targetCamPos.set(...p.pos);
          _targetLookAt.set(...p.target);
          camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, 5.5, delta);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, 5.5, delta);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, 5.5, delta);
          controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLookAt.x, 5.5, delta);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLookAt.y, 5.5, delta);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLookAt.z, 5.5, delta);

          if (camera.position.distanceTo(_targetCamPos) < 0.03) {
            transitionActiveRef.current = false;
          }
        }

        controls.update();

        // Subtle organic float
        rig.parts.root.position.y = Math.sin(elapsed * 0.85) * 0.025;
        const targetExplode =
          explodeRef.current > 0
            ? explodeRef.current
            : CAMERA_PRESETS[presetRef.current]?.explode ?? 0;
        updateWatchAnimation(rig, elapsed, delta, targetExplode);
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      disposeWatchRig(rig);
      shadowPlane.geometry.dispose();
      (shadowPlane.material as THREE.Material).dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, [enableZoom, scrollStateRef]);

  if (webglError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#08090B] border border-[#27282C] p-8 text-center ${className}`}
      >
        <p className="font-editorial text-2xl text-[#F0EBDD] mb-2">CHRONOS Calibre CH-01</p>
        <p className="text-sm text-[#BFC1C3] max-w-md">
          Interactive 3D viewport requires WebGL hardware or software rendering support.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className={`w-full h-full relative select-none cursor-grab active:cursor-grabbing ${className}`}
      aria-label="Interactive 3D mechanical skeleton wristwatch"
    />
  );
};
