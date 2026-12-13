import * as THREE from 'three';

export interface SceneMaterials {
  anodizedObsidian: THREE.MeshStandardMaterial;
  matteGraphite: THREE.MeshStandardMaterial;
  brushedAluminum: THREE.MeshPhysicalMaterial;
  machinedTitanium: THREE.MeshStandardMaterial;
  carMetallicPaint: THREE.MeshPhysicalMaterial;
  tireRubber: THREE.MeshStandardMaterial;
  brakeDiscSteel: THREE.MeshPhysicalMaterial;
  warmAmberMetal: THREE.MeshPhysicalMaterial;
  amberEmissive: THREE.MeshStandardMaterial;
  headlightLed: THREE.MeshStandardMaterial;
  taillightLed: THREE.MeshStandardMaterial;
  airflowRibbon: THREE.MeshBasicMaterial;
  opticalGlass: THREE.MeshPhysicalMaterial;
  guideRail: THREE.MeshStandardMaterial;
  dispose: () => void;
}

export function createSceneMaterials(isSoftwareGl: boolean): SceneMaterials {
  const anodizedObsidian = new THREE.MeshStandardMaterial({
    color: 0x1a202c,
    metalness: 0.48,
    roughness: 0.45,
  });

  const matteGraphite = new THREE.MeshStandardMaterial({
    color: 0x11151d,
    metalness: 0.14,
    roughness: 0.82,
  });

  const brushedAluminum = new THREE.MeshPhysicalMaterial({
    color: 0xd0d9e4,
    metalness: 0.92,
    roughness: 0.19,
    clearcoat: 0.28,
    clearcoatRoughness: 0.24,
    anisotropy: 0.78,
  });

  const machinedTitanium = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    metalness: 0.84,
    roughness: 0.3,
  });

  // Automotive metallic clearcoat body finish (liquid slate-graphite silver)
  const carMetallicPaint = new THREE.MeshPhysicalMaterial({
    color: 0x475569,
    metalness: 0.82,
    roughness: 0.18,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    reflectivity: 0.95,
  });

  const tireRubber = new THREE.MeshStandardMaterial({
    color: 0x14171e,
    metalness: 0.04,
    roughness: 0.88,
  });

  const brakeDiscSteel = new THREE.MeshPhysicalMaterial({
    color: 0xbcc6d4,
    metalness: 0.94,
    roughness: 0.24,
    anisotropy: 0.85,
  });

  const warmAmberMetal = new THREE.MeshPhysicalMaterial({
    color: 0xe59a38,
    metalness: 0.86,
    roughness: 0.22,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
  });

  const amberEmissive = new THREE.MeshStandardMaterial({
    color: 0xe59a38,
    emissive: 0xe59a38,
    emissiveIntensity: 1.45,
    metalness: 0.2,
    roughness: 0.32,
  });

  const headlightLed = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0xe2f0ff,
    emissiveIntensity: 2.1,
    roughness: 0.15,
    metalness: 0.1,
  });

  const taillightLed = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    emissive: 0xef4444,
    emissiveIntensity: 1.85,
    roughness: 0.2,
    metalness: 0.1,
  });

  const airflowRibbon = new THREE.MeshBasicMaterial({
    color: 0xe59a38,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });

  const opticalGlass = new THREE.MeshPhysicalMaterial({
    color: 0x93c5fd,
    metalness: 0.08,
    roughness: 0.07,
    transmission: isSoftwareGl ? 0 : 0.72,
    transparent: true,
    opacity: isSoftwareGl ? 0.38 : 0.92,
    ior: 1.52,
    thickness: 0.35,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    depthWrite: false,
  });

  const guideRail = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.78,
    roughness: 0.35,
  });

  const all = [
    anodizedObsidian,
    matteGraphite,
    brushedAluminum,
    machinedTitanium,
    carMetallicPaint,
    tireRubber,
    brakeDiscSteel,
    warmAmberMetal,
    amberEmissive,
    headlightLed,
    taillightLed,
    airflowRibbon,
    opticalGlass,
    guideRail,
  ];

  return {
    anodizedObsidian,
    matteGraphite,
    brushedAluminum,
    machinedTitanium,
    carMetallicPaint,
    tireRubber,
    brakeDiscSteel,
    warmAmberMetal,
    amberEmissive,
    headlightLed,
    taillightLed,
    airflowRibbon,
    opticalGlass,
    guideRail,
    dispose() {
      all.forEach((m) => m.dispose());
    },
  };
}
