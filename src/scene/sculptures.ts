import * as THREE from 'three';
import { SectionId } from '../data/resumeData';
import { SceneMaterials } from './materials';
import { SceneTextures } from './textures';

export interface StationSculpture {
  id: SectionId;
  group: THREE.Group;
  hitProxy: THREE.Mesh;
  hoverRing: THREE.Mesh;
  position: THREE.Vector3;
  markerAnchor: THREE.Vector3;
  update: (elapsed: number, isActive: boolean, isHovered: boolean, delta: number) => void;
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function addShowroomTurntable(
  group: THREE.Group,
  mats: SceneMaterials,
  textures: SceneTextures,
  radius: number,
  castShadow: boolean,
): THREE.Mesh {
  // Soft radial contact shadow flush above floor (y=0.015 avoids Z-fighting)
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(radius * 2.8, radius * 2.8),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      depthWrite: false,
      opacity: 0.7,
    }),
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.015;
  group.add(shadowPlane);

  // Outer chamfered showroom turntable ring
  const outerBase = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.96, radius * 1.02, 0.13, 48),
    mats.matteGraphite,
  );
  outerBase.position.y = 0.065;
  outerBase.receiveShadow = true;
  outerBase.castShadow = castShadow;
  group.add(outerBase);

  const innerDeck = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.89, radius * 0.92, 0.08, 48),
    mats.anodizedObsidian,
  );
  innerDeck.position.y = 0.17;
  innerDeck.receiveShadow = true;
  innerDeck.castShadow = castShadow;
  group.add(innerDeck);

  // Recessed warm-amber automotive showroom turntable perimeter LED ring
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xe59a38,
    emissive: 0xe59a38,
    emissiveIntensity: 0.55,
    metalness: 0.5,
    roughness: 0.3,
  });
  const hoverRing = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.925, 0.02, 12, 64),
    ringMat,
  );
  hoverRing.rotation.x = Math.PI / 2;
  hoverRing.position.y = 0.145;
  group.add(hoverRing);

  return hoverRing;
}

function addHitProxy(
  group: THREE.Group,
  id: SectionId,
  width: number,
  height: number,
  depth: number,
): THREE.Mesh {
  const hitProxy = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  hitProxy.position.y = height / 2 + 0.1;
  hitProxy.layers.set(1);
  hitProxy.userData.stationId = id;
  group.add(hitProxy);
  return hitProxy;
}

function createWheelUnit(mats: SceneMaterials, castShadow: boolean): THREE.Group {
  const wheel = new THREE.Group();

  // Tire tread cylinder (oriented along Z axle)
  const tire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.35, 0.25, 28),
    mats.tireRubber,
  );
  tire.rotation.x = Math.PI / 2;
  tire.castShadow = castShadow;
  wheel.add(tire);

  // Machined alloy rim barrel
  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 0.26, 24),
    mats.brushedAluminum,
  );
  rim.rotation.x = Math.PI / 2;
  wheel.add(rim);

  // Dark inner recess
  const recess = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 0.265, 20),
    mats.matteGraphite,
  );
  recess.rotation.x = Math.PI / 2;
  wheel.add(recess);

  // 5 alloy spokes
  const spokeGeo = new THREE.BoxGeometry(0.036, 0.4, 0.27);
  for (let i = 0; i < 5; i++) {
    const spoke = new THREE.Mesh(spokeGeo, mats.brushedAluminum);
    spoke.rotation.z = (i / 5) * Math.PI;
    wheel.add(spoke);
  }

  // Center hub cap with amber accent
  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 0.28, 16),
    mats.warmAmberMetal,
  );
  hub.rotation.x = Math.PI / 2;
  wheel.add(hub);

  return wheel;
}

/**
 * Station 0: Sculpted Automotive Fastback Concept Car & Wind-Tunnel Streamlines (12+ parts)
 */
export function createAutomotiveConceptCar(
  position: THREE.Vector3,
  mats: SceneMaterials,
  textures: SceneTextures,
  castShadow: boolean,
): StationSculpture {
  const group = new THREE.Group();
  group.position.copy(position);

  const hoverRing = addShowroomTurntable(group, mats, textures, 2.35, castShadow);

  const turntable = new THREE.Group();
  turntable.position.y = 0.21;
  turntable.rotation.y = -0.58;
  group.add(turntable);

  // Aerodynamic fastback side-profile body extruded across car width
  const bodyShape = new THREE.Shape();
  bodyShape.moveTo(-1.85, 0.28); // Front lower chin
  bodyShape.lineTo(-1.92, 0.48); // Front nose tip
  bodyShape.quadraticCurveTo(-1.82, 0.72, -1.25, 0.78); // Sculpted hood
  bodyShape.lineTo(-0.52, 1.24); // Raked windshield A-pillar
  bodyShape.quadraticCurveTo(0.18, 1.32, 0.88, 1.12); // Fastback roofline
  bodyShape.lineTo(1.68, 0.84); // Rear deck & integrated ducktail
  bodyShape.lineTo(1.86, 0.68); // Rear fascia top
  bodyShape.lineTo(1.82, 0.34); // Rear bumper bottom
  bodyShape.lineTo(1.38, 0.26); // Rear diffuser
  bodyShape.lineTo(-1.48, 0.24); // Underbody flat floor
  bodyShape.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: 1.46,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.08,
    bevelSegments: 4,
  });
  bodyGeo.translate(0, 0, -0.73);
  const bodyMesh = new THREE.Mesh(bodyGeo, mats.carMetallicPaint);
  bodyMesh.castShadow = castShadow;
  bodyMesh.receiveShadow = true;
  turntable.add(bodyMesh);

  // Smoked glass cabin greenhouse canopy sitting flush over upper beltline
  const cabinShape = new THREE.Shape();
  cabinShape.moveTo(-1.05, 0.8);
  cabinShape.lineTo(-0.46, 1.22);
  cabinShape.quadraticCurveTo(0.18, 1.28, 0.8, 1.09);
  cabinShape.lineTo(1.22, 0.85);
  cabinShape.closePath();

  const cabinGeo = new THREE.ExtrudeGeometry(cabinShape, {
    depth: 1.24,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.04,
    bevelSegments: 3,
  });
  cabinGeo.translate(0, 0, -0.62);
  const cabinGlass = new THREE.Mesh(cabinGeo, mats.opticalGlass);
  cabinGlass.position.y = 0.03;
  cabinGlass.renderOrder = 4;
  turntable.add(cabinGlass);

  // Carbon-graphite lower aero splitter, side skirts & rear diffuser
  const aeroSkirt = new THREE.Mesh(
    new THREE.BoxGeometry(3.78, 0.11, 1.66),
    mats.matteGraphite,
  );
  aeroSkirt.position.set(-0.02, 0.24, 0);
  aeroSkirt.castShadow = castShadow;
  turntable.add(aeroSkirt);

  // Sculpted side mirror pods
  const mirrorGeo = new THREE.BoxGeometry(0.18, 0.09, 0.22);
  const leftMirror = new THREE.Mesh(mirrorGeo, mats.carMetallicPaint);
  leftMirror.position.set(-0.62, 0.89, 0.82);
  turntable.add(leftMirror);

  const rightMirror = new THREE.Mesh(mirrorGeo, mats.carMetallicPaint);
  rightMirror.position.set(-0.62, 0.89, -0.82);
  turntable.add(rightMirror);

  // Signature full-width front LED DRL headlamp bar
  const frontLightBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.06, 1.48),
    mats.headlightLed,
  );
  frontLightBar.position.set(-1.96, 0.56, 0);
  turntable.add(frontLightBar);

  // Signature full-width rear crimson LED taillight blade
  const rearLightBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.065, 1.5),
    mats.taillightLed,
  );
  rearLightBar.position.set(1.9, 0.71, 0);
  turntable.add(rearLightBar);

  // Four multi-part alloy wheels & stationary amber performance brake calipers
  const wheelCoords: Array<[number, number, number]> = [
    [-1.16, 0.35, 0.78],
    [-1.16, 0.35, -0.78],
    [1.14, 0.35, 0.78],
    [1.14, 0.35, -0.78],
  ];
  const wheels: THREE.Group[] = [];
  wheelCoords.forEach(([wx, wy, wz]) => {
    const wheel = createWheelUnit(mats, castShadow);
    wheel.position.set(wx, wy, wz);
    turntable.add(wheel);
    wheels.push(wheel);

    // Performance amber brake caliper inside wheel
    const caliper = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.16, 0.08),
      mats.warmAmberMetal,
    );
    caliper.position.set(wx + 0.1, wy + 0.04, wz > 0 ? wz - 0.06 : wz + 0.06);
    turntable.add(caliper);
  });

  // Sculpted wind-tunnel aerodynamic airflow streamlines sweeping over the car body
  const streamlinesGroup = new THREE.Group();
  turntable.add(streamlinesGroup);

  const laneZ = [-0.46, 0, 0.46];
  laneZ.forEach((zOff, idx) => {
    const heightBoost = idx === 1 ? 0.14 : 0.04;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.45, 0.42, zOff),
      new THREE.Vector3(-1.7, 0.92 + heightBoost, zOff),
      new THREE.Vector3(-0.35, 1.48 + heightBoost, zOff),
      new THREE.Vector3(0.95, 1.32 + heightBoost, zOff),
      new THREE.Vector3(2.35, 0.88, zOff),
    ]);
    const tubeGeo = new THREE.TubeGeometry(curve, 44, 0.014, 6, false);
    const tube = new THREE.Mesh(tubeGeo, mats.airflowRibbon);
    streamlinesGroup.add(tube);
  });

  const hitProxy = addHitProxy(group, 'intro', 4.4, 2.2, 2.8);

  return {
    id: 'intro',
    group,
    hitProxy,
    hoverRing,
    position: position.clone(),
    markerAnchor: new THREE.Vector3(position.x, position.y + 2.35, position.z),
    update(elapsed, isActive, isHovered, delta) {
      const targetYRot = -0.55 + Math.sin(elapsed * 0.4) * 0.14;
      turntable.rotation.y = THREE.MathUtils.damp(turntable.rotation.y, targetYRot, 2.8, delta);

      // Gentle rolling wheel rotation symbolizing motion
      const wheelSpin = isHovered ? 2.4 : isActive ? 1.15 : 0.45;
      wheels.forEach((w) => {
        w.rotation.z += delta * wheelSpin;
      });

      // Subtle aerodynamic streamline shimmer
      streamlinesGroup.position.y = Math.sin(elapsed * 1.8) * 0.025;

      const ringMat = hoverRing.material as THREE.MeshStandardMaterial;
      ringMat.emissiveIntensity = THREE.MathUtils.damp(
        ringMat.emissiveIntensity,
        isHovered ? 1.85 : isActive ? 1.1 : 0.35,
        6,
        delta,
      );
    },
  };
}

/**
 * Station 1: Automotive Digital Cockpit Dashboard & Steering Wheel Assembly (11 parts)
 */
export function createDigitalCockpit(
  position: THREE.Vector3,
  mats: SceneMaterials,
  textures: SceneTextures,
  castShadow: boolean,
): StationSculpture {
  const group = new THREE.Group();
  group.position.copy(position);

  const hoverRing = addShowroomTurntable(group, mats, textures, 2.05, castShadow);

  const rig = new THREE.Group();
  rig.position.y = 0.21;
  rig.rotation.y = 0.24;
  group.add(rig);

  // Heavy cockpit pedestal pillar & center console bridge
  const pedestal = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.92, 0.72),
    mats.matteGraphite,
  );
  pedestal.position.set(0, 0.46, -0.18);
  pedestal.castShadow = castShadow;
  rig.add(pedestal);

  // Angled center console deck
  const consoleBridge = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.14, 1.25),
    mats.anodizedObsidian,
  );
  consoleBridge.position.set(0.32, 0.62, 0.42);
  consoleBridge.rotation.x = 0.22;
  consoleBridge.castShadow = castShadow;
  rig.add(consoleBridge);

  // Rotary automotive HMI controller dial (LatheGeometry) on center console
  const dialPoints = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.24, 0.0),
    new THREE.Vector2(0.24, 0.06),
    new THREE.Vector2(0.18, 0.08),
    new THREE.Vector2(0.17, 0.17),
    new THREE.Vector2(0.14, 0.19),
    new THREE.Vector2(0.0, 0.19),
  ];
  const rotaryDial = new THREE.Mesh(
    new THREE.LatheGeometry(dialPoints, 32),
    mats.brushedAluminum,
  );
  rotaryDial.position.set(0.45, 0.72, 0.62);
  rotaryDial.rotation.x = 0.22;
  rig.add(rotaryDial);

  const dialTrim = new THREE.Mesh(
    new THREE.TorusGeometry(0.185, 0.015, 10, 32),
    mats.warmAmberMetal,
  );
  dialTrim.rotation.x = Math.PI / 2 + 0.22;
  dialTrim.position.set(0.45, 0.78, 0.63);
  rig.add(dialTrim);

  // Panoramic curved cockpit dashboard housing
  const dashGroup = new THREE.Group();
  dashGroup.position.set(0, 1.48, -0.15);
  dashGroup.rotation.x = -0.1;
  rig.add(dashGroup);

  const binnacleShape = createRoundedRectShape(3.35, 1.24, 0.18);
  const binnacleGeo = new THREE.ExtrudeGeometry(binnacleShape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.035,
    bevelSegments: 4,
  });
  binnacleGeo.center();
  const binnacle = new THREE.Mesh(binnacleGeo, mats.brushedAluminum);
  binnacle.castShadow = castShadow;
  dashGroup.add(binnacle);

  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(3.18, 1.08, 0.07),
    mats.anodizedObsidian,
  );
  bezel.position.z = 0.13;
  dashGroup.add(bezel);

  // Crisp automotive OLED panoramic cluster + HMI display
  const screenMat = new THREE.MeshStandardMaterial({
    map: textures.cockpitCluster,
    emissiveMap: textures.cockpitCluster,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.6,
    roughness: 0.15,
    metalness: 0.08,
  });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.04, 0.96), screenMat);
  screen.position.z = 0.168;
  dashGroup.add(screen);

  const coverGlass = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 1.02), mats.opticalGlass);
  coverGlass.position.z = 0.18;
  coverGlass.renderOrder = 4;
  dashGroup.add(coverGlass);

  // Ambient cabin LED strip beneath the panoramic display
  const ambientBar = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 0.028, 0.04),
    mats.amberEmissive,
  );
  ambientBar.position.set(0, -0.62, 0.14);
  dashGroup.add(ambientBar);

  // Sculpted sport steering column + steering wheel on the driver side
  const steeringColumn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.13, 0.85, 20),
    mats.machinedTitanium,
  );
  steeringColumn.rotation.x = Math.PI / 2 - 0.22;
  steeringColumn.position.set(-0.76, 1.24, 0.34);
  rig.add(steeringColumn);

  const steeringWheel = new THREE.Group();
  steeringWheel.position.set(-0.76, 1.33, 0.78);
  steeringWheel.rotation.x = -0.22;
  rig.add(steeringWheel);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(0.48, 0.052, 16, 48),
    mats.anodizedObsidian,
  );
  rim.castShadow = castShadow;
  steeringWheel.add(rim);

  // 12-o'clock amber sport alignment marker
  const topMarker = new THREE.Mesh(
    new THREE.BoxGeometry(0.055, 0.11, 0.115),
    mats.warmAmberMetal,
  );
  topMarker.position.set(0, 0.48, 0);
  steeringWheel.add(topMarker);

  // Center horn boss & 3 machined aluminum spokes
  const centerHub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.15, 0.09, 24),
    mats.matteGraphite,
  );
  centerHub.rotation.x = Math.PI / 2;
  steeringWheel.add(centerHub);

  const leftSpoke = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.075, 0.05),
    mats.brushedAluminum,
  );
  leftSpoke.position.set(-0.27, -0.02, 0);
  steeringWheel.add(leftSpoke);

  const rightSpoke = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.075, 0.05),
    mats.brushedAluminum,
  );
  rightSpoke.position.set(0.27, -0.02, 0);
  steeringWheel.add(rightSpoke);

  const bottomSpoke = new THREE.Mesh(
    new THREE.BoxGeometry(0.085, 0.36, 0.05),
    mats.brushedAluminum,
  );
  bottomSpoke.position.set(0, -0.27, 0);
  steeringWheel.add(bottomSpoke);

  const hitProxy = addHitProxy(group, 'experience', 3.7, 2.5, 2.5);

  return {
    id: 'experience',
    group,
    hitProxy,
    hoverRing,
    position: position.clone(),
    markerAnchor: new THREE.Vector3(position.x, position.y + 2.65, position.z),
    update(elapsed, isActive, isHovered, delta) {
      const targetRot = 0.24 + Math.sin(elapsed * 0.45) * 0.08;
      rig.rotation.y = THREE.MathUtils.damp(rig.rotation.y, targetRot, 3.5, delta);
      // Realistic gentle steering wheel sweep
      steeringWheel.rotation.z = Math.sin(elapsed * 0.9) * (isHovered ? 0.38 : 0.18);
      rotaryDial.rotation.y += delta * (isHovered ? 1.2 : 0.35);

      const ringMat = hoverRing.material as THREE.MeshStandardMaterial;
      ringMat.emissiveIntensity = THREE.MathUtils.damp(
        ringMat.emissiveIntensity,
        isHovered ? 1.85 : isActive ? 1.1 : 0.35,
        6,
        delta,
      );
    },
  };
}

/**
 * Station 2: Automotive Infotainment HIL & Test Automation Bench (10+ parts)
 */
export function createProjectsBench(
  position: THREE.Vector3,
  mats: SceneMaterials,
  textures: SceneTextures,
  castShadow: boolean,
): StationSculpture {
  const group = new THREE.Group();
  group.position.copy(position);

  const hoverRing = addShowroomTurntable(group, mats, textures, 1.98, castShadow);

  const assembly = new THREE.Group();
  assembly.position.y = 0.21;
  group.add(assembly);

  // Automotive bench lower ECU rack module
  const ecuRack = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.34, 0.92),
    mats.anodizedObsidian,
  );
  ecuRack.position.set(0, 0.22, 0);
  ecuRack.castShadow = castShadow;
  assembly.add(ecuRack);

  // ECU heat-sink aluminum front trim
  const ecuTrim = new THREE.Mesh(
    new THREE.BoxGeometry(1.92, 0.06, 0.05),
    mats.brushedAluminum,
  );
  ecuTrim.position.set(0, 0.24, 0.46);
  assembly.add(ecuTrim);

  // Twin vertical aluminum test-rig stanchions
  const stanchionGeo = new THREE.CylinderGeometry(0.055, 0.065, 1.68, 16);
  const leftPost = new THREE.Mesh(stanchionGeo, mats.machinedTitanium);
  leftPost.position.set(-0.75, 1.15, -0.14);
  leftPost.castShadow = castShadow;
  assembly.add(leftPost);

  const rightPost = new THREE.Mesh(stanchionGeo, mats.machinedTitanium);
  rightPost.position.set(0.75, 1.15, -0.14);
  rightPost.castShadow = castShadow;
  assembly.add(rightPost);

  // Curved amber CAN-bus harness cables linking the ECU rack to the display panels
  [-0.55, 0.55].forEach((xSide) => {
    const cableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(xSide, 0.38, 0.2),
      new THREE.Vector3(xSide * 1.25, 0.78, -0.26),
      new THREE.Vector3(xSide * 0.85, 1.38, -0.18),
    ]);
    const cable = new THREE.Mesh(
      new THREE.TubeGeometry(cableCurve, 24, 0.024, 8, false),
      mats.warmAmberMetal,
    );
    assembly.add(cable);
  });

  // 3 articulated automotive HMI / QA validation display modules
  const panelConfigs = [
    {
      tex: textures.projectInfotainment,
      x: 0,
      y: 1.56,
      z: 0.32,
      ry: 0,
      w: 1.56,
      h: 1.02,
      featured: true,
    },
    {
      tex: textures.projectAutomation,
      x: -1.42,
      y: 1.44,
      z: 0.02,
      ry: 0.42,
      w: 1.24,
      h: 0.84,
      featured: false,
    },
    {
      tex: textures.projectBackend,
      x: 1.42,
      y: 1.44,
      z: 0.02,
      ry: -0.42,
      w: 1.24,
      h: 0.84,
      featured: false,
    },
  ];

  const panels: THREE.Group[] = [];
  panelConfigs.forEach((cfg) => {
    const pGroup = new THREE.Group();
    pGroup.position.set(cfg.x, cfg.y, cfg.z);
    pGroup.rotation.y = cfg.ry;

    const bezel = new THREE.Mesh(
      new THREE.BoxGeometry(cfg.w + 0.12, cfg.h + 0.12, 0.08),
      cfg.featured ? mats.brushedAluminum : mats.anodizedObsidian,
    );
    bezel.castShadow = castShadow;
    pGroup.add(bezel);

    const screenMat = new THREE.MeshStandardMaterial({
      map: cfg.tex,
      emissiveMap: cfg.tex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.5,
      roughness: 0.18,
      metalness: 0.1,
    });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(cfg.w, cfg.h), screenMat);
    screen.position.z = 0.044;
    pGroup.add(screen);

    const topStrip = new THREE.Mesh(
      new THREE.BoxGeometry(cfg.w * 0.45, 0.026, 0.03),
      cfg.featured ? mats.amberEmissive : mats.warmAmberMetal,
    );
    topStrip.position.set(0, cfg.h / 2 + 0.06, 0.03);
    pGroup.add(topStrip);

    assembly.add(pGroup);
    panels.push(pGroup);
  });

  // Crossbar mounting rail
  const arm = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.08, 0.09), mats.brushedAluminum);
  arm.position.set(0, 1.46, -0.14);
  assembly.add(arm);

  const hitProxy = addHitProxy(group, 'projects', 3.9, 2.7, 2.2);

  return {
    id: 'projects',
    group,
    hitProxy,
    hoverRing,
    position: position.clone(),
    markerAnchor: new THREE.Vector3(position.x, position.y + 2.85, position.z),
    update(elapsed, isActive, isHovered, delta) {
      const targetRotY = -0.18 + Math.sin(elapsed * 0.5) * 0.08;
      assembly.rotation.y = THREE.MathUtils.damp(assembly.rotation.y, targetRotY, 3.5, delta);
      panels.forEach((p, idx) => {
        const baseY = panelConfigs[idx].y;
        const bob = Math.sin(elapsed * 1.15 + idx * 1.4) * 0.03;
        p.position.y = THREE.MathUtils.damp(p.position.y, baseY + bob, 5, delta);
      });
      const ringMat = hoverRing.material as THREE.MeshStandardMaterial;
      ringMat.emissiveIntensity = THREE.MathUtils.damp(
        ringMat.emissiveIntensity,
        isHovered ? 1.85 : isActive ? 1.1 : 0.35,
        6,
        delta,
      );
    },
  };
}

/**
 * Station 3: Precision Automotive Alloy Wheel, Ventilated Brake Rotor & Caliper (12 parts)
 * 6 sculpted alloy spokes symbolize the 6 resume technical skill domains.
 */
export function createWheelBrakeAssembly(
  position: THREE.Vector3,
  mats: SceneMaterials,
  textures: SceneTextures,
  castShadow: boolean,
): StationSculpture {
  const group = new THREE.Group();
  group.position.copy(position);

  const hoverRing = addShowroomTurntable(group, mats, textures, 1.95, castShadow);

  // Showroom dyno display cradle supporting the wheel axle
  const standRig = new THREE.Group();
  standRig.position.y = 0.21;
  standRig.rotation.y = 0.3;
  group.add(standRig);

  const axlePost = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 1.38, 0.34),
    mats.machinedTitanium,
  );
  axlePost.position.set(0, 0.69, -0.34);
  axlePost.castShadow = castShadow;
  standRig.add(axlePost);

  const axleShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 0.68, 24),
    mats.anodizedObsidian,
  );
  axleShaft.rotation.x = Math.PI / 2;
  axleShaft.position.set(0, 1.38, -0.05);
  standRig.add(axleShaft);

  // Stationary performance brake caliper gripping the rotor at 2-o'clock
  const caliperGroup = new THREE.Group();
  caliperGroup.position.set(0, 1.38, 0.04);
  standRig.add(caliperGroup);

  const caliperBody = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.13, 12, 24, Math.PI * 0.42),
    mats.warmAmberMetal,
  );
  caliperBody.rotation.z = -0.25;
  caliperBody.castShadow = castShadow;
  caliperGroup.add(caliperBody);

  // Rotating wheel + ventilated brake rotor assembly
  const wheelSpinner = new THREE.Group();
  wheelSpinner.position.set(0, 1.38, 0.14);
  standRig.add(wheelSpinner);

  // Outer vulcanized performance tire
  const outerTire = new THREE.Mesh(
    new THREE.TorusGeometry(1.06, 0.24, 24, 56),
    mats.tireRubber,
  );
  outerTire.castShadow = castShadow;
  wheelSpinner.add(outerTire);

  // Outer machined brushed-aluminum rim lip
  const rimBarrel = new THREE.Mesh(
    new THREE.TorusGeometry(0.84, 0.065, 18, 56),
    mats.brushedAluminum,
  );
  rimBarrel.castShadow = castShadow;
  wheelSpinner.add(rimBarrel);

  // Ventilated steel brake disc rotor recessed inside
  const brakeRotor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.68, 0.06, 42),
    mats.brakeDiscSteel,
  );
  brakeRotor.rotation.x = Math.PI / 2;
  brakeRotor.position.z = -0.1;
  wheelSpinner.add(brakeRotor);

  // 6 sculpted split alloy spokes (representing the 6 technical skill categories)
  const spokeGeo = new THREE.BoxGeometry(0.1, 0.78, 0.075);
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const spoke = new THREE.Mesh(spokeGeo, mats.brushedAluminum);
    spoke.position.set(Math.cos(angle) * 0.44, Math.sin(angle) * 0.44, 0.04);
    spoke.rotation.z = angle + Math.PI / 2;
    spoke.castShadow = castShadow;
    wheelSpinner.add(spoke);

    // Machined lug bolt
    const lug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 0.08, 6),
      mats.machinedTitanium,
    );
    lug.rotation.x = Math.PI / 2;
    lug.position.set(Math.cos(angle) * 0.18, Math.sin(angle) * 0.18, 0.09);
    wheelSpinner.add(lug);
  }

  // Center-lock performance hub cap with glowing amber ring
  const hubCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.15, 0.12, 24),
    mats.anodizedObsidian,
  );
  hubCap.rotation.x = Math.PI / 2;
  hubCap.position.z = 0.07;
  wheelSpinner.add(hubCap);

  const hubRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.135, 0.016, 10, 32),
    mats.amberEmissive,
  );
  hubRing.position.z = 0.13;
  wheelSpinner.add(hubRing);

  const hitProxy = addHitProxy(group, 'skills', 2.8, 2.9, 2.2);

  return {
    id: 'skills',
    group,
    hitProxy,
    hoverRing,
    position: position.clone(),
    markerAnchor: new THREE.Vector3(position.x, position.y + 3.0, position.z),
    update(elapsed, isActive, isHovered, delta) {
      const spinRate = isHovered ? 1.7 : isActive ? 0.85 : 0.4;
      wheelSpinner.rotation.z -= delta * spinRate;
      const targetRot = 0.3 + Math.sin(elapsed * 0.45) * 0.09;
      standRig.rotation.y = THREE.MathUtils.damp(standRig.rotation.y, targetRot, 3.2, delta);

      const ringMat = hoverRing.material as THREE.MeshStandardMaterial;
      ringMat.emissiveIntensity = THREE.MathUtils.damp(
        ringMat.emissiveIntensity,
        isHovered ? 1.85 : isActive ? 1.1 : 0.35,
        6,
        delta,
      );
    },
  };
}

/**
 * Station 4: Automotive Showroom Welcome Arch & Resume Folio (8 parts)
 */
export function createContactFolio(
  position: THREE.Vector3,
  mats: SceneMaterials,
  textures: SceneTextures,
  castShadow: boolean,
): StationSculpture {
  const group = new THREE.Group();
  group.position.copy(position);

  const hoverRing = addShowroomTurntable(group, mats, textures, 1.85, castShadow);

  const folioRig = new THREE.Group();
  folioRig.position.y = 0.21;
  group.add(folioRig);

  // Swept illuminated showroom welcome arch framing the folio
  const outerArch = new THREE.Mesh(
    new THREE.TorusGeometry(1.38, 0.055, 16, 48, Math.PI),
    mats.brushedAluminum,
  );
  outerArch.position.y = 0.96;
  outerArch.castShadow = castShadow;
  folioRig.add(outerArch);

  const ledArch = new THREE.Mesh(
    new THREE.TorusGeometry(1.3, 0.018, 12, 48, Math.PI),
    mats.amberEmissive,
  );
  ledArch.position.y = 0.96;
  folioRig.add(ledArch);

  // Arch base stanchions
  const postGeo = new THREE.BoxGeometry(0.12, 0.96, 0.16);
  const leftPost = new THREE.Mesh(postGeo, mats.machinedTitanium);
  leftPost.position.set(-1.38, 0.48, 0);
  folioRig.add(leftPost);

  const rightPost = new THREE.Mesh(postGeo, mats.machinedTitanium);
  rightPost.position.set(1.38, 0.48, 0);
  folioRig.add(rightPost);

  // Machined desk saddle
  const saddle = new THREE.Mesh(
    new THREE.BoxGeometry(1.62, 0.16, 0.56),
    mats.machinedTitanium,
  );
  saddle.position.y = 0.12;
  saddle.castShadow = castShadow;
  folioRig.add(saddle);

  // Upright beveled architectural resume folio monolith
  const monolithGroup = new THREE.Group();
  monolithGroup.position.set(0, 1.2, 0);
  monolithGroup.rotation.x = -0.07;
  folioRig.add(monolithGroup);

  const bodyShape = createRoundedRectShape(1.48, 1.96, 0.1);
  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 3,
  });
  bodyGeo.center();
  const bodyMesh = new THREE.Mesh(bodyGeo, mats.anodizedObsidian);
  bodyMesh.castShadow = castShadow;
  monolithGroup.add(bodyMesh);

  const clasp = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 2.0, 0.18),
    mats.brushedAluminum,
  );
  clasp.position.set(-0.72, 0, 0);
  monolithGroup.add(clasp);

  const faceMat = new THREE.MeshStandardMaterial({
    map: textures.contactFolio,
    emissiveMap: textures.contactFolio,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.34,
    roughness: 0.3,
    metalness: 0.2,
  });
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.32, 1.82), faceMat);
  face.position.set(0.05, 0, 0.088);
  monolithGroup.add(face);

  const hitProxy = addHitProxy(group, 'contact', 3.0, 2.8, 2.0);

  return {
    id: 'contact',
    group,
    hitProxy,
    hoverRing,
    position: position.clone(),
    markerAnchor: new THREE.Vector3(position.x, position.y + 2.75, position.z),
    update(elapsed, isActive, isHovered, delta) {
      const targetRotY = -0.24 + Math.sin(elapsed * 0.5) * 0.09;
      folioRig.rotation.y = THREE.MathUtils.damp(folioRig.rotation.y, targetRotY, 3.5, delta);

      const ringMat = hoverRing.material as THREE.MeshStandardMaterial;
      ringMat.emissiveIntensity = THREE.MathUtils.damp(
        ringMat.emissiveIntensity,
        isHovered ? 1.85 : isActive ? 1.1 : 0.35,
        6,
        delta,
      );
    },
  };
}

/**
 * Automotive Design-Studio & Wind-Tunnel Showroom Corridor
 * Features proving-ground track floor, overhead studio LED light gantry ribs, and streaming aerodynamic wind-tunnel streaks.
 */
export function createAutomotiveWindTunnel(
  scene: THREE.Scene,
  stationPositions: THREE.Vector3[],
  mats: SceneMaterials,
  textures: SceneTextures,
): { update: (elapsed: number, delta: number) => void; dispose: () => void } {
  const disposables: Array<{ dispose: () => void }> = [];

  // Proving-ground matte showroom floor
  const floorGeo = new THREE.PlaneGeometry(140, 185);
  const floorMat = new THREE.MeshStandardMaterial({
    map: textures.floorTrack,
    roughness: 0.72,
    metalness: 0.22,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, -28);
  floor.receiveShadow = true;
  scene.add(floor);
  disposables.push(floorGeo, floorMat);

  // Twin parallel brushed-steel & amber automotive test-track guide rails linking stations
  const railCurve = new THREE.CatmullRomCurve3(
    stationPositions.map((p) => new THREE.Vector3(p.x, 0.05, p.z)),
  );
  const railGeo = new THREE.TubeGeometry(railCurve, 140, 0.036, 10, false);
  scene.add(new THREE.Mesh(railGeo, mats.guideRail));
  disposables.push(railGeo);

  const fiberCurve = new THREE.CatmullRomCurve3(
    stationPositions.map((p) => new THREE.Vector3(p.x, 0.088, p.z)),
  );
  const fiberGeo = new THREE.TubeGeometry(fiberCurve, 140, 0.011, 6, false);
  scene.add(new THREE.Mesh(fiberGeo, mats.amberEmissive));
  disposables.push(fiberGeo);

  // Overhead automotive studio light gantry arches (reflecting cleanly across metallic car clearcoat)
  const archCount = 14;
  const archGeo = new THREE.TorusGeometry(9.2, 0.09, 10, 48, Math.PI);
  const archMat = new THREE.MeshStandardMaterial({
    color: 0x1e2533,
    metalness: 0.75,
    roughness: 0.35,
  });
  const arches = new THREE.InstancedMesh(archGeo, archMat, archCount);

  // Overhead studio softbox LED strip lights mounted along the ceiling apex of each arch
  const lightStripGeo = new THREE.BoxGeometry(5.6, 0.06, 0.22);
  const lightStripMat = new THREE.MeshBasicMaterial({
    color: 0xe2ecfa,
    transparent: true,
    opacity: 0.52,
  });
  const lightStrips = new THREE.InstancedMesh(lightStripGeo, lightStripMat, archCount);

  const dummy = new THREE.Object3D();
  for (let i = 0; i < archCount; i++) {
    const z = 7 - i * 5.2;
    dummy.position.set(0, 0, z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 0.85, 1);
    dummy.updateMatrix();
    arches.setMatrixAt(i, dummy.matrix);

    dummy.position.set(0, 7.65, z);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    lightStrips.setMatrixAt(i, dummy.matrix);
  }
  arches.instanceMatrix.needsUpdate = true;
  arches.computeBoundingSphere();
  scene.add(arches);

  lightStrips.instanceMatrix.needsUpdate = true;
  lightStrips.computeBoundingSphere();
  scene.add(lightStrips);
  disposables.push(archGeo, archMat, lightStripGeo, lightStripMat);

  // Animated wind-tunnel aerodynamic airflow velocity streaks streaming along the showroom corridor
  const streakCount = 84;
  const streakGeo = new THREE.BoxGeometry(0.022, 0.022, 1.35);
  const streakMat = new THREE.MeshBasicMaterial({
    color: 0xe59a38,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
  });
  const streaks = new THREE.InstancedMesh(streakGeo, streakMat, streakCount);
  const streakData: Array<{ x: number; y: number; z: number; speed: number; len: number }> = [];

  for (let i = 0; i < streakCount; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const x = side * (3.6 + ((i * 37) % 52) / 10);
    const y = 0.55 + ((i * 29) % 44) / 10;
    const z = 10 - ((i * 83) % 740) / 10;
    const speed = 3.2 + ((i * 19) % 30) / 10;
    const len = 0.65 + ((i * 13) % 90) / 100;
    streakData.push({ x, y, z, speed, len });

    dummy.position.set(x, y, z);
    dummy.scale.set(1, 1, len);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    streaks.setMatrixAt(i, dummy.matrix);
  }
  streaks.instanceMatrix.needsUpdate = true;
  streaks.frustumCulled = false;
  scene.add(streaks);
  disposables.push(streakGeo, streakMat);

  return {
    update(_elapsed: number, delta: number) {
      for (let i = 0; i < streakCount; i++) {
        const s = streakData[i];
        s.z += delta * s.speed;
        if (s.z > 12) {
          s.z = -64;
        }
        dummy.position.set(s.x, s.y, s.z);
        dummy.scale.set(1, 1, s.len);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        streaks.setMatrixAt(i, dummy.matrix);
      }
      streaks.instanceMatrix.needsUpdate = true;
    },
    dispose() {
      disposables.forEach((d) => d.dispose());
    },
  };
}
