import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { SECTIONS, SectionId } from '../data/resumeData';
import { createSceneMaterials } from '../scene/materials';
import {
  createAutomotiveConceptCar,
  createAutomotiveWindTunnel,
  createContactFolio,
  createDigitalCockpit,
  createProjectsBench,
  createWheelBrakeAssembly,
  StationSculpture,
} from '../scene/sculptures';
import { createSceneTextures } from '../scene/textures';

interface Portfolio3DCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  activeSection: SectionId;
  inspectMode: boolean;
  onSelectSection: (sectionId: SectionId) => void;
  onWebGLUnavailable: () => void;
}

// Pre-allocated math helpers at module scope to eliminate GC pressure in the render loop
const _camPosTarget = new THREE.Vector3();
const _lookAtTarget = new THREE.Vector3();
const _currentLookAt = new THREE.Vector3();
const _projVec = new THREE.Vector3();
const _pointerNdc = new THREE.Vector2();

const STATION_WORLD_POSITIONS: THREE.Vector3[] = [
  new THREE.Vector3(2.45, 0, 0),
  new THREE.Vector3(-2.45, 0, -14),
  new THREE.Vector3(2.45, 0, -28),
  new THREE.Vector3(-2.45, 0, -42),
  new THREE.Vector3(2.3, 0, -56),
];

const CAMERA_WAYPOINTS: Array<{ pos: THREE.Vector3; look: THREE.Vector3 }> = [
  { pos: new THREE.Vector3(-0.2, 2.25, 7.6), look: new THREE.Vector3(0.45, 1.15, 0) },
  { pos: new THREE.Vector3(0.25, 2.48, -6.2), look: new THREE.Vector3(-0.45, 1.42, -14) },
  { pos: new THREE.Vector3(-0.2, 2.48, -20.1), look: new THREE.Vector3(0.45, 1.5, -28) },
  { pos: new THREE.Vector3(0.25, 2.48, -34.2), look: new THREE.Vector3(-0.45, 1.48, -42) },
  { pos: new THREE.Vector3(-0.15, 2.35, -48.5), look: new THREE.Vector3(0.4, 1.4, -56) },
];

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const Portfolio3DCanvas: React.FC<Portfolio3DCanvasProps> = ({
  scrollProgressRef,
  activeSection,
  inspectMode,
  onSelectSection,
  onWebGLUnavailable,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const markerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeSectionRef = useRef<SectionId>(activeSection);
  const inspectModeRef = useRef<boolean>(inspectMode);
  const onSelectSectionRef = useRef(onSelectSection);
  const onWebGLUnavailableRef = useRef(onWebGLUnavailable);

  activeSectionRef.current = activeSection;
  inspectModeRef.current = inspectMode;
  onSelectSectionRef.current = onSelectSection;
  onWebGLUnavailableRef.current = onWebGLUnavailable;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      onWebGLUnavailableRef.current();
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(window.innerWidth, window.innerHeight);

    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    const scene = new THREE.Scene();
    const bgHex = 0x0c0f14;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.024);

    const camera = new THREE.PerspectiveCamera(
      44,
      window.innerWidth / window.innerHeight,
      0.1,
      140,
    );
    camera.position.copy(CAMERA_WAYPOINTS[0].pos);
    _currentLookAt.copy(CAMERA_WAYPOINTS[0].look);
    camera.lookAt(_currentLookAt);

    // Mandatory Studio Environment Reflection via RoomEnvironment on every device
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.85;
    pmremGenerator.dispose();
    roomEnv.dispose();

    // 3-point warm/cool automotive showroom lighting rig
    const hemiLight = new THREE.HemisphereLight(0xc2d8f5, 0x181d27, 0.88);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.35);
    keyLight.position.set(8, 15, 10);
    keyLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.camera.near = 2;
      keyLight.shadow.camera.far = 90;
      keyLight.shadow.camera.left = -22;
      keyLight.shadow.camera.right = 22;
      keyLight.shadow.camera.top = 22;
      keyLight.shadow.camera.bottom = -22;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7aa2d8, 1.25);
    rimLight.position.set(-10, 9, -24);
    scene.add(rimLight);

    // Subtle warm tracking accent light following the camera corridor
    const stationAccentLight = new THREE.PointLight(0xe59a38, 2.4, 17, 1.8);
    stationAccentLight.position.set(2.4, 3.2, 2.2);
    scene.add(stationAccentLight);

    const textures = createSceneTextures(renderer);
    const mats = createSceneMaterials(isSoftwareGl);
    const castShadow = !isSoftwareGl;

    const corridor = createAutomotiveWindTunnel(scene, STATION_WORLD_POSITIONS, mats, textures);

    const sculptures: StationSculpture[] = [
      createAutomotiveConceptCar(STATION_WORLD_POSITIONS[0], mats, textures, castShadow),
      createDigitalCockpit(STATION_WORLD_POSITIONS[1], mats, textures, castShadow),
      createProjectsBench(STATION_WORLD_POSITIONS[2], mats, textures, castShadow),
      createWheelBrakeAssembly(STATION_WORLD_POSITIONS[3], mats, textures, castShadow),
      createContactFolio(STATION_WORLD_POSITIONS[4], mats, textures, castShadow),
    ];

    const hitProxies: THREE.Mesh[] = [];
    sculptures.forEach((s) => {
      scene.add(s.group);
      hitProxies.push(s.hitProxy);
    });

    // Camera splines for silky scroll gliding
    const posSpline = new THREE.CatmullRomCurve3(CAMERA_WAYPOINTS.map((w) => w.pos));
    const lookSpline = new THREE.CatmullRomCurve3(CAMERA_WAYPOINTS.map((w) => w.look));

    // Pre-warm shaders on GPU devices
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax, raycasting, and inspect-mode orbit drag state
    const pointer = { x: 0, y: 0, smoothX: 0, smoothY: 0 };
    const orbit = {
      dragging: false,
      lastX: 0,
      lastY: 0,
      azimuth: 0,
      targetAzimuth: 0,
      polarOffset: 0,
      targetPolarOffset: 0,
    };

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    let hoveredStation: SectionId | null = null;
    let lastRaycastMs = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointer.x = nx;
      pointer.y = ny;

      if (orbit.dragging && inspectModeRef.current) {
        const dx = e.clientX - orbit.lastX;
        const dy = e.clientY - orbit.lastY;
        orbit.lastX = e.clientX;
        orbit.lastY = e.clientY;
        orbit.targetAzimuth -= dx * 0.0075;
        orbit.targetPolarOffset = THREE.MathUtils.clamp(
          orbit.targetPolarOffset + dy * 0.005,
          -0.45,
          0.65,
        );
        return;
      }

      const now = performance.now();
      if (now - lastRaycastMs < 48) return;
      lastRaycastMs = now;

      _pointerNdc.set(nx, ny);
      raycaster.setFromCamera(_pointerNdc, camera);
      const hits = raycaster.intersectObjects(hitProxies, false);
      if (hits.length > 0) {
        const stationId = hits[0].object.userData.stationId as SectionId;
        hoveredStation = stationId;
        renderer.domElement.style.cursor = 'pointer';
      } else {
        hoveredStation = null;
        renderer.domElement.style.cursor = inspectModeRef.current ? 'grab' : 'default';
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (inspectModeRef.current && e.target === renderer.domElement) {
        orbit.dragging = true;
        orbit.lastX = e.clientX;
        orbit.lastY = e.clientY;
        renderer.domElement.style.cursor = 'grabbing';
      }
    };

    const handlePointerUp = () => {
      if (orbit.dragging) {
        orbit.dragging = false;
        renderer.domElement.style.cursor = inspectModeRef.current ? 'grab' : 'default';
      }
    };

    const handleClick = (e: MouseEvent) => {
      if (e.target !== renderer.domElement) return;
      _pointerNdc.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1,
      );
      raycaster.setFromCamera(_pointerNdc, camera);
      const hits = raycaster.intersectObjects(hitProxies, false);
      if (hits.length > 0) {
        const stationId = hits[0].object.userData.stationId as SectionId;
        onSelectSectionRef.current(stationId);
      }
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };

    const handleContextRestored = () => {
      contextLost = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    renderer.domElement.addEventListener('click', handleClick);
    window.addEventListener('resize', handleResize);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    let frameId = 0;
    let disposed = false;
    let contextLost = false;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function updateSpatialMarkers() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const isInspect = inspectModeRef.current;

      sculptures.forEach((sc, idx) => {
        const btn = markerRefs.current[idx];
        if (!btn) return;

        _projVec.copy(sc.markerAnchor);
        _projVec.project(camera);

        const dist = camera.position.distanceTo(sc.position);
        const inFront = _projVec.z < 1 && _projVec.z > -1;
        const onScreen =
          inFront &&
          _projVec.x >= -0.9 &&
          _projVec.x <= 0.9 &&
          _projVec.y >= -0.82 &&
          _projVec.y <= 0.82;

        // Show crisp 3D spatial marker over active sculpture in inspect mode or hovered sculpture, plus subtle nearby station tags
        const isCurrent = activeSectionRef.current === sc.id;
        const shouldShow =
          onScreen &&
          dist < 22 &&
          (isInspect ? isCurrent || dist < 16 : isCurrent || hoveredStation === sc.id);

        if (!shouldShow) {
          btn.style.opacity = '0';
          btn.style.pointerEvents = 'none';
          return;
        }

        const sx = (_projVec.x * 0.5 + 0.5) * w;
        const sy = (-_projVec.y * 0.5 + 0.5) * h;

        btn.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
        btn.style.opacity = isCurrent || hoveredStation === sc.id ? '1' : '0.68';
        btn.style.pointerEvents = 'auto';
      });
    }

    function tick() {
      if (disposed) return;

      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;
      elapsed += delta;

      if (!contextLost) {
        // Smooth cursor parallax
        pointer.smoothX = THREE.MathUtils.damp(pointer.smoothX, pointer.x, 4.5, delta);
        pointer.smoothY = THREE.MathUtils.damp(pointer.smoothY, pointer.y, 4.5, delta);

        const isMobile = window.innerWidth < 960;

        if (inspectModeRef.current) {
          // Center camera on active sculpture with full drag-to-orbit inspection
          const activeIdx = Math.max(
            0,
            SECTIONS.findIndex((s) => s.id === activeSectionRef.current),
          );
          const focusPos = STATION_WORLD_POSITIONS[activeIdx];
          orbit.azimuth = THREE.MathUtils.damp(orbit.azimuth, orbit.targetAzimuth, 6, delta);
          orbit.polarOffset = THREE.MathUtils.damp(
            orbit.polarOffset,
            orbit.targetPolarOffset,
            6,
            delta,
          );

          const orbitRadius = isMobile ? 7.6 : 6.4;
          const baseAzimuth = orbit.azimuth + pointer.smoothX * 0.14;
          _camPosTarget.set(
            focusPos.x + Math.sin(baseAzimuth) * orbitRadius,
            2.35 + orbit.polarOffset * 2.2 + pointer.smoothY * 0.2,
            focusPos.z + Math.cos(baseAzimuth) * orbitRadius,
          );
          _lookAtTarget.set(focusPos.x, 1.45, focusPos.z);
        } else {
          // Reset inspect orbit gently when returning to guided scroll
          orbit.targetAzimuth = THREE.MathUtils.damp(orbit.targetAzimuth, 0, 4, delta);
          orbit.targetPolarOffset = THREE.MathUtils.damp(orbit.targetPolarOffset, 0, 4, delta);

          const t = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
          posSpline.getPoint(t, _camPosTarget);
          lookSpline.getPoint(t, _lookAtTarget);

          // On narrower screens, pull camera slightly back and toward sculpture X so it reads cleanly
          if (isMobile) {
            _camPosTarget.z += 1.6;
            _camPosTarget.y += 0.35;
          }

          // Subtle cursor parallax offset
          _camPosTarget.x += pointer.smoothX * 0.42;
          _camPosTarget.y += pointer.smoothY * 0.24;
          _lookAtTarget.x += pointer.smoothX * 0.15;
        }

        // Frame-rate independent exponential damping for camera motion
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _camPosTarget.x, 4.8, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _camPosTarget.y, 4.8, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _camPosTarget.z, 4.8, delta);

        _currentLookAt.x = THREE.MathUtils.damp(_currentLookAt.x, _lookAtTarget.x, 5.2, delta);
        _currentLookAt.y = THREE.MathUtils.damp(_currentLookAt.y, _lookAtTarget.y, 5.2, delta);
        _currentLookAt.z = THREE.MathUtils.damp(_currentLookAt.z, _lookAtTarget.z, 5.2, delta);
        camera.lookAt(_currentLookAt);

        // Move warm accent light cleanly along with camera focus
        stationAccentLight.position.x = THREE.MathUtils.damp(
          stationAccentLight.position.x,
          _currentLookAt.x,
          3.5,
          delta,
        );
        stationAccentLight.position.z = THREE.MathUtils.damp(
          stationAccentLight.position.z,
          _currentLookAt.z + 2.4,
          3.5,
          delta,
        );

        // Animate sculptures & studio ambient motes
        const currentId = activeSectionRef.current;
        for (let i = 0; i < sculptures.length; i++) {
          const sc = sculptures[i];
          sc.update(elapsed, sc.id === currentId, hoveredStation === sc.id, delta);
        }
        corridor.update(elapsed, delta);

        renderer.render(scene, camera);
        updateSpatialMarkers();
      }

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
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      corridor.dispose();
      textures.dispose();
      mats.dispose();
      envRT.dispose();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else if (obj.material) {
            obj.material.dispose();
          }
        }
      });

      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Isolated WebGL canvas mount */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Crisp DOM-projected 3D spatial markers (no backdrop-blur over WebGL) */}
      <div className="pointer-events-none fixed inset-0 z-10 hidden md:block">
        {SECTIONS.map((sec, idx) => (
          <button
            key={sec.id}
            ref={(el) => {
              markerRefs.current[idx] = el;
            }}
            type="button"
            onClick={() => onSelectSection(sec.id)}
            style={{ opacity: 0 }}
            className="absolute top-0 left-0 px-3 py-1.5 rounded-lg bg-[#121722]/92 border border-white/15 text-left transition-opacity duration-200 hover:border-[#E59A38]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E59A38]"
          >
            <div className="flex items-center gap-2 whitespace-nowrap">
              <span className="font-mono text-[11px] font-medium text-[#E59A38] tabular-nums">
                {sec.index}
              </span>
              <span className="text-xs font-medium text-[#F1F5F9]">{sec.sculptureTitle}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
