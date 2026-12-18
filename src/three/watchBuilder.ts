import * as THREE from 'three';
import {
  CaseMaterialOption,
  DialStyleOption,
  FinishOption,
  StrapStyleOption,
  WatchComponentId,
  WatchConfiguration,
} from './types';
import {
  createBrushedMetalRoughnessTexture,
  createCaseBackEngravingTexture,
  createDialTrackTexture,
  createGenevaStripesTexture,
  createLeatherTexture,
  createMainspringTexture,
  createPerlageTexture,
} from './proceduralTextures';

export interface WatchMaterials {
  caseMat: THREE.MeshPhysicalMaterial;
  bezelMat: THREE.MeshPhysicalMaterial;
  accentMetalMat: THREE.MeshPhysicalMaterial;
  bridgeMat: THREE.MeshPhysicalMaterial;
  mainplateMat: THREE.MeshStandardMaterial;
  gearGoldMat: THREE.MeshPhysicalMaterial;
  gearSteelMat: THREE.MeshPhysicalMaterial;
  handsMetalMat: THREE.MeshPhysicalMaterial;
  bluedSteelMat: THREE.MeshPhysicalMaterial;
  rubyMat: THREE.MeshPhysicalMaterial;
  dialMat: THREE.MeshStandardMaterial;
  lumeMat: THREE.MeshStandardMaterial;
  secondHandMat: THREE.MeshPhysicalMaterial;
  crystalMat: THREE.MeshPhysicalMaterial;
  leatherMat: THREE.MeshStandardMaterial;
  braceletMat: THREE.MeshPhysicalMaterial;
  caseBackMat: THREE.MeshStandardMaterial;
  mainspringMat: THREE.MeshStandardMaterial;
}

export interface WatchParts {
  root: THREE.Group;
  crystalGroup: THREE.Group;
  bezelGroup: THREE.Group;
  handsGroup: THREE.Group;
  hourHand: THREE.Group;
  minuteHand: THREE.Group;
  secondHand: THREE.Group;
  dialGroup: THREE.Group;
  dialDisc: THREE.Mesh;
  gearTrainGroup: THREE.Group;
  mainspringBarrel: THREE.Group;
  centerWheel: THREE.Group;
  thirdWheel: THREE.Group;
  fourthWheel: THREE.Group;
  escapeWheel: THREE.Group;
  balanceAssembly: THREE.Group;
  balanceWheel: THREE.Group;
  hairspring: THREE.Mesh;
  palletFork: THREE.Group;
  movementMainplate: THREE.Group;
  caseBodyGroup: THREE.Group;
  crownGroup: THREE.Group;
  caseBackGroup: THREE.Group;
  strapGroup: THREE.Group;
  upperStrap: THREE.Group;
  lowerStrap: THREE.Group;
  leatherMeshes: THREE.Object3D[];
  braceletMeshes: THREE.Object3D[];
  partGroups: Record<WatchComponentId, THREE.Object3D>;
}

export interface WatchRig {
  parts: WatchParts;
  materials: WatchMaterials;
  textures: THREE.Texture[];
  dialTextures: Record<DialStyleOption, THREE.CanvasTexture>;
  leatherTextures: Record<'black' | 'brown' | 'blue', { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture }>;
  maxAnisotropy: number;
  isSoftwareGl: boolean;
  currentExplode: number;
  escapeAccum: number;
  lastEscapeStep: number;
}

function tagComponent(obj: THREE.Object3D, componentId: WatchComponentId) {
  obj.userData.componentId = componentId;
  obj.traverse((child) => {
    child.userData.componentId = componentId;
    if ((child as THREE.Mesh).isMesh) {
      child.layers.enable(1);
    }
  });
}

function createGearGeometry(
  outerRadius: number,
  teeth: number,
  toothDepth: number,
  thickness: number,
  spokes = 5,
  hubRatio = 0.28,
  rimRatio = 0.78
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const rootR = outerRadius - toothDepth;
  const pitchStep = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * pitchStep;
    const a1 = a0 + pitchStep * 0.18;
    const a2 = a0 + pitchStep * 0.34;
    const a3 = a0 + pitchStep * 0.56;
    const a4 = a0 + pitchStep * 0.72;

    const p0x = Math.cos(a0) * rootR;
    const p0y = Math.sin(a0) * rootR;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);

    shape.lineTo(Math.cos(a1) * rootR, Math.sin(a1) * rootR);
    shape.lineTo(Math.cos(a2) * outerRadius, Math.sin(a2) * outerRadius);
    shape.lineTo(Math.cos(a3) * outerRadius, Math.sin(a3) * outerRadius);
    shape.lineTo(Math.cos(a4) * rootR, Math.sin(a4) * rootR);
  }
  shape.closePath();

  // Central arbor hole
  const arborHole = new THREE.Path();
  arborHole.absarc(0, 0, outerRadius * 0.09, 0, Math.PI * 2, true);
  shape.holes.push(arborHole);

  // Spoked cutouts
  if (spokes > 0) {
    const innerR = outerRadius * hubRatio;
    const outerCutR = outerRadius * rimRatio;
    const sectorStep = (Math.PI * 2) / spokes;
    const gapAngle = 0.18;

    for (let s = 0; s < spokes; s++) {
      const startA = s * sectorStep + gapAngle;
      const endA = (s + 1) * sectorStep - gapAngle;
      if (endA <= startA) continue;

      const cutout = new THREE.Path();
      cutout.moveTo(Math.cos(startA) * innerR, Math.sin(startA) * innerR);
      cutout.absarc(0, 0, innerR, startA, endA, false);
      cutout.lineTo(Math.cos(endA) * outerCutR, Math.sin(endA) * outerCutR);
      cutout.absarc(0, 0, outerCutR, endA, startA, true);
      cutout.closePath();
      shape.holes.push(cutout);
    }
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: thickness * 0.14,
    bevelSize: toothDepth * 0.14,
    bevelSegments: 1,
    curveSegments: 12,
  });
  geo.center();
  return geo;
}

function createEscapeWheelGeometry(outerRadius: number, teeth = 15, thickness = 0.025): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const rootR = outerRadius * 0.72;
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const aTip = a0 + step * 0.42;
    const aHook = a0 + step * 0.56;
    const aBack = a0 + step * 0.25;

    const p0x = Math.cos(a0) * rootR;
    const p0y = Math.sin(a0) * rootR;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);

    shape.lineTo(Math.cos(aTip) * outerRadius, Math.sin(aTip) * outerRadius);
    shape.lineTo(Math.cos(aHook) * (outerRadius * 0.96), Math.sin(aHook) * (outerRadius * 0.96));
    shape.lineTo(Math.cos(aBack) * (rootR * 1.03), Math.sin(aBack) * (rootR * 1.03));
  }
  shape.closePath();

  const innerR = outerRadius * 0.24;
  const outerCutR = rootR * 0.85;
  const spokes = 3;
  const sectorStep = (Math.PI * 2) / spokes;
  for (let s = 0; s < spokes; s++) {
    const startA = s * sectorStep + 0.22;
    const endA = (s + 1) * sectorStep - 0.22;
    const hole = new THREE.Path();
    hole.moveTo(Math.cos(startA) * innerR, Math.sin(startA) * innerR);
    hole.absarc(0, 0, innerR, startA, endA, false);
    hole.lineTo(Math.cos(endA) * outerCutR, Math.sin(endA) * outerCutR);
    hole.absarc(0, 0, outerCutR, endA, startA, true);
    hole.closePath();
    shape.holes.push(hole);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 1,
    curveSegments: 8,
  });
  geo.center();
  return geo;
}

function createSkeletonBridgeGeometry(
  outerR: number,
  startAngle: number,
  endAngle: number,
  thickness: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const innerR = outerR * 0.42;
  shape.moveTo(Math.cos(startAngle) * innerR, Math.sin(startAngle) * innerR);
  shape.absarc(0, 0, innerR, startAngle, endAngle, false);
  shape.lineTo(Math.cos(endAngle) * outerR, Math.sin(endAngle) * outerR);
  shape.absarc(0, 0, outerR, endAngle, startAngle, true);
  shape.closePath();

  const midA = (startAngle + endAngle) * 0.5;
  const midR = (innerR + outerR) * 0.5;
  const aperture = new THREE.Path();
  aperture.absarc(
    Math.cos(midA) * midR,
    Math.sin(midA) * midR,
    (outerR - innerR) * 0.26,
    0,
    Math.PI * 2,
    true
  );
  shape.holes.push(aperture);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
    curveSegments: 24,
  });
  geo.translate(0, 0, -thickness * 0.5);
  return geo;
}

function createDauphineHandGeometry(length: number, width: number, tail: number, depth: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -tail);
  shape.lineTo(-width * 0.55, 0);
  shape.lineTo(0, length);
  shape.lineTo(width * 0.55, 0);
  shape.closePath();

  // Skeletonized inner cutout in the hand
  const cut = new THREE.Path();
  cut.moveTo(0, length * 0.14);
  cut.lineTo(-width * 0.22, length * 0.22);
  cut.lineTo(0, length * 0.62);
  cut.lineTo(width * 0.22, length * 0.22);
  cut.closePath();
  shape.holes.push(cut);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: depth * 0.35,
    bevelSize: width * 0.08,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -depth * 0.5);
  return geo;
}

function createLugGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(0.32, 0.04);
  shape.quadraticCurveTo(0.42, 0.26, 0.36, 0.56);
  shape.lineTo(0.14, 0.60);
  shape.quadraticCurveTo(0.11, 0.28, 0, 0.12);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.28,
    bevelEnabled: true,
    bevelThickness: 0.028,
    bevelSize: 0.024,
    bevelSegments: 3,
    curveSegments: 16,
  });
  geo.translate(0, 0, -0.14);
  return geo;
}

export function buildChronosWatch(
  maxAnisotropy: number,
  isSoftwareGl: boolean,
  initialConfig: WatchConfiguration
): WatchRig {
  const textures: THREE.Texture[] = [];

  const geneva = createGenevaStripesTexture(maxAnisotropy);
  const perlage = createPerlageTexture(maxAnisotropy);
  const brushedRoughness = createBrushedMetalRoughnessTexture(maxAnisotropy);
  const mainspringTex = createMainspringTexture(maxAnisotropy);
  const caseBackTex = createCaseBackEngravingTexture(maxAnisotropy);

  textures.push(geneva.map, geneva.roughnessMap, perlage, brushedRoughness, mainspringTex, caseBackTex);

  const dialTextures: Record<DialStyleOption, THREE.CanvasTexture> = {
    skeleton: createDialTrackTexture('skeleton', maxAnisotropy),
    'midnight-blue': createDialTrackTexture('midnight-blue', maxAnisotropy),
    ivory: createDialTrackTexture('ivory', maxAnisotropy),
    'obsidian-black': createDialTrackTexture('obsidian-black', maxAnisotropy),
  };
  textures.push(...Object.values(dialTextures));

  const leatherTextures = {
    black: createLeatherTexture('#17181c', maxAnisotropy),
    brown: createLeatherTexture('#5a351e', maxAnisotropy),
    blue: createLeatherTexture('#13223b', maxAnisotropy),
  };
  textures.push(
    leatherTextures.black.map,
    leatherTextures.black.bumpMap,
    leatherTextures.brown.map,
    leatherTextures.brown.bumpMap,
    leatherTextures.blue.map,
    leatherTextures.blue.bumpMap
  );

  // Materials
  const caseMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#191b20'),
    metalness: 0.94,
    roughness: 0.22,
    roughnessMap: brushedRoughness,
    anisotropy: 0.75,
    anisotropyRotation: Math.PI / 2,
    clearcoat: 0.3,
    clearcoatRoughness: 0.2,
    envMapIntensity: 1.35,
  });

  const bezelMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#191b20'),
    metalness: 0.96,
    roughness: 0.12,
    anisotropy: 0.6,
    clearcoat: 0.65,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.5,
  });

  const accentMetalMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#C6A66B'),
    metalness: 0.96,
    roughness: 0.15,
    clearcoat: 0.4,
    envMapIntensity: 1.45,
  });

  const bridgeMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#9ea2a8'),
    map: geneva.map,
    roughnessMap: geneva.roughnessMap,
    metalness: 0.9,
    roughness: 0.28,
    anisotropy: 0.5,
    envMapIntensity: 1.25,
  });

  const mainplateMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#6f737a'),
    map: perlage,
    metalness: 0.85,
    roughness: 0.38,
    envMapIntensity: 1.0,
  });

  const gearGoldMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#D8B874'),
    metalness: 0.98,
    roughness: 0.11,
    roughnessMap: brushedRoughness,
    anisotropy: 0.65,
    clearcoat: 0.55,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.85,
  });

  const gearSteelMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#D2D5DC'),
    metalness: 0.98,
    roughness: 0.12,
    roughnessMap: brushedRoughness,
    anisotropy: 0.7,
    clearcoat: 0.5,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.8,
  });

  const handsMetalMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#DFC48C'),
    metalness: 1.0,
    roughness: 0.08,
    anisotropy: 0.35,
    clearcoat: 0.85,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.95,
  });

  const bluedSteelMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#1e4a8c'),
    metalness: 0.94,
    roughness: 0.12,
    clearcoat: 0.85,
    envMapIntensity: 1.6,
  });

  const rubyMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#b5143b'),
    emissive: new THREE.Color('#300310'),
    emissiveIntensity: 0.4,
    metalness: 0.1,
    roughness: 0.08,
    clearcoat: 1.0,
    envMapIntensity: 1.6,
  });

  const dialMat = new THREE.MeshStandardMaterial({
    map: dialTextures[initialConfig.dialStyle],
    transparent: true,
    metalness: 0.35,
    roughness: 0.42,
    side: THREE.DoubleSide,
    envMapIntensity: 1.0,
  });

  const lumeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#F0EBDD'),
    emissive: new THREE.Color('#F0EBDD'),
    emissiveIntensity: 0.18,
    roughness: 0.4,
    metalness: 0.05,
  });

  const secondHandMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#DFC48C'),
    metalness: 1.0,
    roughness: 0.08,
    clearcoat: 0.85,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.95,
  });

  const crystalMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#e8f1f8'),
    metalness: 0.0,
    roughness: 0.04,
    transmission: isSoftwareGl ? 0 : 0.93,
    transparent: true,
    opacity: isSoftwareGl ? 0.24 : 1.0,
    ior: 1.77, // Synthetic sapphire index of refraction
    thickness: 0.35,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    reflectivity: 0.95,
    envMapIntensity: 1.65,
    depthWrite: false,
  });

  const leatherMat = new THREE.MeshStandardMaterial({
    map: leatherTextures.black.map,
    bumpMap: leatherTextures.black.bumpMap,
    bumpScale: 0.025,
    roughness: 0.68,
    metalness: 0.06,
    envMapIntensity: 0.7,
  });

  const braceletMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#BFC1C3'),
    metalness: 0.94,
    roughness: 0.24,
    roughnessMap: brushedRoughness,
    anisotropy: 0.7,
    envMapIntensity: 1.3,
  });

  const caseBackMat = new THREE.MeshStandardMaterial({
    map: caseBackTex,
    metalness: 0.88,
    roughness: 0.25,
    envMapIntensity: 1.2,
  });

  const mainspringMat = new THREE.MeshStandardMaterial({
    map: mainspringTex,
    metalness: 0.75,
    roughness: 0.35,
  });

  const materials: WatchMaterials = {
    caseMat,
    bezelMat,
    accentMetalMat,
    bridgeMat,
    mainplateMat,
    gearGoldMat,
    gearSteelMat,
    handsMetalMat,
    bluedSteelMat,
    rubyMat,
    dialMat,
    lumeMat,
    secondHandMat,
    crystalMat,
    leatherMat,
    braceletMat,
    caseBackMat,
    mainspringMat,
  };

  // Root Assembly
  const root = new THREE.Group();
  root.name = 'ChronosWatchRoot';

  // 1. Middle Case & Lugs
  const caseBodyGroup = new THREE.Group();
  const caseProfile = [
    new THREE.Vector2(1.48, -0.24),
    new THREE.Vector2(1.66, -0.21),
    new THREE.Vector2(1.74, -0.06),
    new THREE.Vector2(1.74, 0.14),
    new THREE.Vector2(1.65, 0.22),
    new THREE.Vector2(1.48, 0.22),
    new THREE.Vector2(1.44, 0.12),
    new THREE.Vector2(1.44, -0.18),
    new THREE.Vector2(1.48, -0.24),
  ];
  const caseLatheGeo = new THREE.LatheGeometry(caseProfile, 72);
  caseLatheGeo.rotateX(Math.PI / 2);
  const middleCaseMesh = new THREE.Mesh(caseLatheGeo, caseMat);
  middleCaseMesh.castShadow = true;
  middleCaseMesh.receiveShadow = true;
  caseBodyGroup.add(middleCaseMesh);

  // Inner rehaut flange ring
  const rehautGeo = new THREE.CylinderGeometry(1.44, 1.41, 0.22, 64, 1, true);
  rehautGeo.rotateX(Math.PI / 2);
  const rehautMesh = new THREE.Mesh(rehautGeo, accentMetalMat);
  rehautMesh.position.z = 0.09;
  caseBodyGroup.add(rehautMesh);

  // 4 Sculpted curved lugs
  const lugGeo = createLugGeometry();
  const lugPositions = [
    { x: -0.96, y: 1.48, sx: 1, sy: 1, rz: 0.08 },
    { x: 0.96, y: 1.48, sx: -1, sy: 1, rz: -0.08 },
    { x: -0.96, y: -1.48, sx: 1, sy: -1, rz: -0.08 },
    { x: 0.96, y: -1.48, sx: -1, sy: -1, rz: 0.08 },
  ];
  lugPositions.forEach((lp) => {
    const lug = new THREE.Mesh(lugGeo, caseMat);
    lug.position.set(lp.x, lp.y, -0.06);
    lug.scale.set(lp.sx, lp.sy, 1);
    lug.rotation.z = lp.rz;
    lug.rotation.x = lp.sy > 0 ? 0.14 : -0.14;
    lug.castShadow = true;
    lug.receiveShadow = true;
    caseBodyGroup.add(lug);
  });

  // Spring bars
  const springBarGeo = new THREE.CylinderGeometry(0.032, 0.032, 1.24, 16);
  springBarGeo.rotateZ(Math.PI / 2);
  const topSpringBar = new THREE.Mesh(springBarGeo, gearSteelMat);
  topSpringBar.position.set(0, 1.88, -0.12);
  const botSpringBar = new THREE.Mesh(springBarGeo, gearSteelMat);
  botSpringBar.position.set(0, -1.88, -0.12);
  caseBodyGroup.add(topSpringBar, botSpringBar);
  tagComponent(caseBodyGroup, 'case');

  // 2. Stepped Bezel
  const bezelGroup = new THREE.Group();
  const bezelProfile = [
    new THREE.Vector2(1.42, 0.21),
    new THREE.Vector2(1.66, 0.21),
    new THREE.Vector2(1.68, 0.26),
    new THREE.Vector2(1.58, 0.34),
    new THREE.Vector2(1.44, 0.35),
    new THREE.Vector2(1.41, 0.29),
    new THREE.Vector2(1.42, 0.21),
  ];
  const bezelGeo = new THREE.LatheGeometry(bezelProfile, 72);
  bezelGeo.rotateX(Math.PI / 2);
  const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
  bezelMesh.castShadow = true;
  bezelGroup.add(bezelMesh);

  // Subtle gold/accent inner bezel chamfer ring
  const chamferRingGeo = new THREE.TorusGeometry(1.43, 0.018, 12, 72);
  const chamferRing = new THREE.Mesh(chamferRingGeo, accentMetalMat);
  chamferRing.position.z = 0.345;
  bezelGroup.add(chamferRing);
  tagComponent(bezelGroup, 'bezel');

  // 3. Domed Sapphire Crystal
  const crystalGroup = new THREE.Group();
  const crystalPts: THREE.Vector2[] = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const r = t * 1.41;
    const y = 0.34 + Math.cos(t * Math.PI * 0.48) * 0.11;
    crystalPts.push(new THREE.Vector2(r, y));
  }
  const crystalGeo = new THREE.LatheGeometry(crystalPts, 64);
  crystalGeo.rotateX(Math.PI / 2);
  const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
  crystalMesh.renderOrder = 10;
  crystalGroup.add(crystalMesh);
  tagComponent(crystalGroup, 'crystal');

  // 4. Crown & Chronograph Pushers
  const crownGroup = new THREE.Group();
  const crownTubeGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.16, 24);
  crownTubeGeo.rotateZ(Math.PI / 2);
  const crownTube = new THREE.Mesh(crownTubeGeo, accentMetalMat);
  crownTube.position.set(1.78, 0, 0);
  crownGroup.add(crownTube);

  // Fluted crown body
  const crownBodyGeo = new THREE.CylinderGeometry(0.19, 0.19, 0.17, 24);
  crownBodyGeo.rotateZ(Math.PI / 2);
  const crownBody = new THREE.Mesh(crownBodyGeo, accentMetalMat);
  crownBody.position.set(1.89, 0, 0);
  crownGroup.add(crownBody);

  // Crown flutes via InstancedMesh (24 ribs)
  const fluteGeo = new THREE.BoxGeometry(0.15, 0.022, 0.022);
  const fluteInst = new THREE.InstancedMesh(fluteGeo, caseMat, 24);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    dummy.position.set(1.89, Math.cos(a) * 0.192, Math.sin(a) * 0.192);
    dummy.rotation.set(a, 0, 0);
    dummy.updateMatrix();
    fluteInst.setMatrixAt(i, dummy.matrix);
  }
  fluteInst.computeBoundingSphere();
  crownGroup.add(fluteInst);

  // Crown end cap
  const crownCapGeo = new THREE.CylinderGeometry(0.12, 0.16, 0.04, 24);
  crownCapGeo.rotateZ(Math.PI / 2);
  const crownCap = new THREE.Mesh(crownCapGeo, caseMat);
  crownCap.position.set(1.98, 0, 0);
  crownGroup.add(crownCap);

  // Side pushers at 2 and 4 o'clock
  const pusherAngles = [Math.PI / 6, -Math.PI / 6];
  pusherAngles.forEach((ang) => {
    const pusher = new THREE.Group();
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.18, 16), caseMat);
    stem.rotation.z = Math.PI / 2;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.09, 0.08, 16), accentMetalMat);
    cap.rotation.z = Math.PI / 2;
    cap.position.x = 0.08;
    pusher.add(stem, cap);
    pusher.position.set(Math.cos(ang) * 1.76, Math.sin(ang) * 1.76, 0);
    pusher.rotation.z = ang;
    crownGroup.add(pusher);
  });
  tagComponent(crownGroup, 'crown');

  // 5. Movement Mainplate & Geneva-Striped Bridges
  const movementMainplate = new THREE.Group();

  // Openworked outer movement ring
  const plateRingShape = new THREE.Shape();
  plateRingShape.absarc(0, 0, 1.38, 0, Math.PI * 2, false);
  const innerCutout = new THREE.Path();
  innerCutout.absarc(0, 0, 1.06, 0, Math.PI * 2, true);
  plateRingShape.holes.push(innerCutout);

  const plateRingGeo = new THREE.ExtrudeGeometry(plateRingShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    curveSegments: 48,
  });
  plateRingGeo.translate(0, 0, -0.14);
  const plateRing = new THREE.Mesh(plateRingGeo, mainplateMat);
  movementMainplate.add(plateRing);

  // Skeleton bridges (Geneva-striped)
  const bridge1 = new THREE.Mesh(
    createSkeletonBridgeGeometry(1.32, Math.PI * 0.62, Math.PI * 1.18, 0.05),
    bridgeMat
  );
  bridge1.position.z = -0.05;
  const bridge2 = new THREE.Mesh(
    createSkeletonBridgeGeometry(1.28, Math.PI * 1.32, Math.PI * 1.78, 0.05),
    bridgeMat
  );
  bridge2.position.z = -0.09;
  const bridge3 = new THREE.Mesh(
    createSkeletonBridgeGeometry(1.24, Math.PI * 0.14, Math.PI * 0.48, 0.045),
    bridgeMat
  );
  bridge3.position.z = -0.02;

  // Central cross bridge supporting center arbor
  const centerBridgeShape = new THREE.Shape();
  centerBridgeShape.moveTo(-1.32, -0.08);
  centerBridgeShape.lineTo(1.32, -0.08);
  centerBridgeShape.lineTo(1.32, 0.08);
  centerBridgeShape.lineTo(-1.32, 0.08);
  centerBridgeShape.closePath();
  const centerBridgeGeo = new THREE.ExtrudeGeometry(centerBridgeShape, {
    depth: 0.04,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
  });
  centerBridgeGeo.translate(0, 0, -0.11);
  const centerBridge = new THREE.Mesh(centerBridgeGeo, bridgeMat);
  centerBridge.rotation.z = -0.42;

  movementMainplate.add(bridge1, bridge2, bridge3, centerBridge);

  // Synthetic Ruby Jewels + Blued Screws
  const jewelCoords: [number, number, number][] = [
    [0, 0, 0.02],
    [-0.44, 0.46, 0.01],
    [-0.38, -0.34, 0.01],
    [0.0, -0.58, 0.01],
    [0.44, -0.28, 0.01],
    [0.54, 0.18, 0.05],
    [-0.85, 0.25, -0.01],
    [-0.75, -0.65, -0.04],
    [0.15, 0.85, -0.01],
  ];
  const rubyGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.025, 16);
  rubyGeo.rotateX(Math.PI / 2);
  const chatonGeo = new THREE.TorusGeometry(0.048, 0.012, 8, 20);
  jewelCoords.forEach(([jx, jy, jz]) => {
    const ruby = new THREE.Mesh(rubyGeo, rubyMat);
    ruby.position.set(jx, jy, jz);
    const chaton = new THREE.Mesh(chatonGeo, gearGoldMat);
    chaton.position.set(jx, jy, jz + 0.005);
    movementMainplate.add(ruby, chaton);
  });

  const screwCoords: [number, number, number][] = [
    [-1.15, 0.35, -0.01],
    [-1.08, -0.55, -0.05],
    [0.95, 0.65, 0.01],
    [0.98, -0.58, -0.04],
    [-0.25, 1.12, -0.01],
    [0.25, -1.14, -0.05],
    [-0.95, 0.78, -0.01],
    [0.54, 0.56, 0.04],
  ];
  const screwGeo = new THREE.CylinderGeometry(0.038, 0.038, 0.028, 16);
  screwGeo.rotateX(Math.PI / 2);
  screwCoords.forEach(([sx, sy, sz]) => {
    const screw = new THREE.Mesh(screwGeo, bluedSteelMat);
    screw.position.set(sx, sy, sz);
    movementMainplate.add(screw);
  });
  tagComponent(movementMainplate, 'case-back');

  // 6. Coordinated Gear Train & Mainspring Barrel
  const gearTrainGroup = new THREE.Group();

  // Mainspring Barrel (at 10:30 / -0.44, 0.46)
  const mainspringBarrel = new THREE.Group();
  mainspringBarrel.position.set(-0.44, 0.46, 0.02);
  const barrelGear = new THREE.Mesh(createGearGeometry(0.42, 42, 0.04, 0.06, 4, 0.25, 0.76), gearGoldMat);
  const mainspringDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.038, 32), mainspringMat);
  mainspringDisc.rotation.x = Math.PI / 2;
  mainspringDisc.position.z = -0.015;
  const barrelCap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.075, 20), gearSteelMat);
  barrelCap.rotation.x = Math.PI / 2;
  mainspringBarrel.add(barrelGear, mainspringDisc, barrelCap);
  tagComponent(mainspringBarrel, 'mainspring');

  // Center Wheel (0, 0)
  const centerWheel = new THREE.Group();
  centerWheel.position.set(0, 0, -0.01);
  const centerGear = new THREE.Mesh(createGearGeometry(0.36, 36, 0.036, 0.035, 5, 0.26, 0.78), gearGoldMat);
  centerWheel.add(centerGear);

  // Third Wheel (-0.38, -0.34)
  const thirdWheel = new THREE.Group();
  thirdWheel.position.set(-0.38, -0.34, 0.02);
  const thirdGear = new THREE.Mesh(createGearGeometry(0.27, 28, 0.032, 0.03, 5, 0.25, 0.76), gearSteelMat);
  thirdWheel.add(thirdGear);

  // Fourth Wheel (0, -0.58)
  const fourthWheel = new THREE.Group();
  fourthWheel.position.set(0, -0.58, -0.02);
  const fourthGear = new THREE.Mesh(createGearGeometry(0.24, 24, 0.03, 0.028, 4, 0.26, 0.75), gearGoldMat);
  fourthWheel.add(fourthGear);

  // Escape Wheel (0.44, -0.28)
  const escapeWheel = new THREE.Group();
  escapeWheel.position.set(0.44, -0.28, 0.02);
  const escapeGear = new THREE.Mesh(createEscapeWheelGeometry(0.19, 15, 0.024), gearSteelMat);
  escapeWheel.add(escapeGear);

  tagComponent(centerWheel, 'gear-train');
  tagComponent(thirdWheel, 'gear-train');
  tagComponent(fourthWheel, 'gear-train');
  tagComponent(escapeWheel, 'escapement');

  gearTrainGroup.add(mainspringBarrel, centerWheel, thirdWheel, fourthWheel, escapeWheel);

  // 7. Balance Wheel, Hairspring & Swiss Lever Escapement
  const balanceAssembly = new THREE.Group();

  // Balance wheel positioned prominently at ~2 o'clock (0.54, 0.18)
  const balanceWheel = new THREE.Group();
  balanceWheel.position.set(0.54, 0.18, 0.045);

  const balanceRim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.026, 12, 48), gearGoldMat);
  balanceWheel.add(balanceRim);

  // 3 balance spokes
  for (let s = 0; s < 3; s++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.022, 0.018), gearGoldMat);
    spoke.rotation.z = (s * Math.PI) / 3;
    balanceWheel.add(spoke);
  }

  // 12 timing weight screws around balance rim
  const weightGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.035, 8);
  const weightInst = new THREE.InstancedMesh(weightGeo, gearSteelMat, 12);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 0.345, Math.sin(a) * 0.345, 0);
    dummy.rotation.set(0, 0, a + Math.PI / 2);
    dummy.updateMatrix();
    weightInst.setMatrixAt(i, dummy.matrix);
  }
  weightInst.computeBoundingSphere();
  balanceWheel.add(weightInst);

  // Spiral hairspring (Archimedean spiral TubeGeometry)
  const spiralPts: THREE.Vector3[] = [];
  const turns = 4.5;
  const totalPts = 120;
  for (let i = 0; i <= totalPts; i++) {
    const t = i / totalPts;
    const angle = t * Math.PI * 2 * turns;
    const r = 0.035 + t * 0.16;
    spiralPts.push(new THREE.Vector3(Math.cos(angle) * r, Math.sin(angle) * r, 0.022));
  }
  const spiralCurve = new THREE.CatmullRomCurve3(spiralPts);
  const hairspringGeo = new THREE.TubeGeometry(spiralCurve, 96, 0.0055, 6, false);
  const hairspring = new THREE.Mesh(hairspringGeo, bluedSteelMat);
  hairspring.position.set(0.54, 0.18, 0.045);

  // Balance cock bridge
  const cockShape = new THREE.Shape();
  cockShape.moveTo(0.46, 0.56);
  cockShape.quadraticCurveTo(0.68, 0.54, 0.62, 0.18);
  cockShape.lineTo(0.47, 0.18);
  cockShape.quadraticCurveTo(0.52, 0.44, 0.46, 0.56);
  const cockGeo = new THREE.ExtrudeGeometry(cockShape, {
    depth: 0.03,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
  });
  const balanceCock = new THREE.Mesh(cockGeo, accentMetalMat);
  balanceCock.position.z = 0.065;

  // Swiss Lever Pallet Fork bridging escape wheel (0.44, -0.28) and balance (0.54, 0.18)
  const palletFork = new THREE.Group();
  palletFork.position.set(0.49, -0.06, 0.02);
  const leverArm = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.30, 0.016), gearSteelMat);
  const anchorHead = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.014, 8, 16, Math.PI * 0.8), gearSteelMat);
  anchorHead.position.y = -0.14;
  anchorHead.rotation.z = Math.PI * 0.1;
  const palletRuby1 = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.035, 0.02), rubyMat);
  palletRuby1.position.set(-0.065, -0.17, 0);
  const palletRuby2 = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.035, 0.02), rubyMat);
  palletRuby2.position.set(0.065, -0.17, 0);
  palletFork.add(leverArm, anchorHead, palletRuby1, palletRuby2);

  tagComponent(balanceWheel, 'balance-wheel');
  tagComponent(hairspring, 'balance-wheel');
  tagComponent(balanceCock, 'balance-wheel');
  tagComponent(palletFork, 'escapement');

  balanceAssembly.add(balanceWheel, hairspring, balanceCock, palletFork);

  // 8. Dial, Chapter Ring & Applied Baton Hour Markers
  const dialGroup = new THREE.Group();
  const dialDiscGeo = new THREE.CircleGeometry(1.38, 72);
  const dialDisc = new THREE.Mesh(dialDiscGeo, dialMat);
  dialDisc.position.z = 0.12;
  dialDisc.receiveShadow = true;
  dialGroup.add(dialDisc);

  // 12 Applied Faceted Hour Markers
  const markerGeo = new THREE.BoxGeometry(0.048, 0.18, 0.036);
  const markerInlayGeo = new THREE.BoxGeometry(0.022, 0.12, 0.01);
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const radius = 1.21;
    const markerHolder = new THREE.Group();
    const isDouble = i === 0;
    if (isDouble) {
      const mL = new THREE.Mesh(markerGeo, accentMetalMat);
      mL.position.x = -0.042;
      const mR = new THREE.Mesh(markerGeo, accentMetalMat);
      mR.position.x = 0.042;
      const iL = new THREE.Mesh(markerInlayGeo, lumeMat);
      iL.position.set(-0.042, 0, 0.02);
      const iR = new THREE.Mesh(markerInlayGeo, lumeMat);
      iR.position.set(0.042, 0, 0.02);
      markerHolder.add(mL, mR, iL, iR);
    } else {
      const m = new THREE.Mesh(markerGeo, accentMetalMat);
      const inlay = new THREE.Mesh(markerInlayGeo, lumeMat);
      inlay.position.z = 0.02;
      markerHolder.add(m, inlay);
    }
    markerHolder.position.set(Math.sin(angle) * radius, Math.cos(angle) * radius, 0.145);
    markerHolder.rotation.z = -angle;
    dialGroup.add(markerHolder);
  }
  tagComponent(dialGroup, 'dial');

  // 9. Hands (Hour, Minute, Second)
  const handsGroup = new THREE.Group();

  const hourHand = new THREE.Group();
  hourHand.position.z = 0.19;
  const hourMesh = new THREE.Mesh(createDauphineHandGeometry(0.74, 0.11, 0.18, 0.024), handsMetalMat);
  const hourLume = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.32, 0.014), lumeMat);
  hourLume.position.set(0, 0.44, 0.012);
  hourHand.add(hourMesh, hourLume);

  const minuteHand = new THREE.Group();
  minuteHand.position.z = 0.225;
  const minMesh = new THREE.Mesh(createDauphineHandGeometry(1.12, 0.085, 0.22, 0.022), handsMetalMat);
  const minLume = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.50, 0.012), lumeMat);
  minLume.position.set(0, 0.62, 0.012);
  minuteHand.add(minMesh, minLume);

  const secondHand = new THREE.Group();
  secondHand.position.z = 0.26;
  const secBlade = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.46, 0.014), secondHandMat);
  secBlade.position.y = 0.42;
  const secCounter = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.014, 10, 24), secondHandMat);
  secCounter.position.y = -0.32;
  const secCap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.065, 0.036, 24), handsMetalMat);
  secCap.rotation.x = Math.PI / 2;
  secondHand.add(secBlade, secCounter, secCap);

  handsGroup.add(hourHand, minuteHand, secondHand);
  tagComponent(handsGroup, 'hands');

  // 10. Exhibition Case Back
  const caseBackGroup = new THREE.Group();
  const backRingGeo = new THREE.RingGeometry(1.06, 1.56, 64);
  backRingGeo.rotateY(Math.PI);
  const backRingMesh = new THREE.Mesh(backRingGeo, caseBackMat);
  backRingMesh.position.z = -0.255;

  const backRimGeo = new THREE.TorusGeometry(1.31, 0.055, 12, 64);
  const backRim = new THREE.Mesh(backRimGeo, caseMat);
  backRim.position.z = -0.22;

  const backCrystalGeo = new THREE.CircleGeometry(1.08, 48);
  backCrystalGeo.rotateY(Math.PI);
  const backCrystal = new THREE.Mesh(backCrystalGeo, crystalMat);
  backCrystal.position.z = -0.23;
  backCrystal.renderOrder = 9;

  caseBackGroup.add(backRingMesh, backRim, backCrystal);
  tagComponent(caseBackGroup, 'case-back');

  // 11. Articulated Strap & Metal Bracelet
  const strapGroup = new THREE.Group();
  const upperStrap = new THREE.Group();
  const lowerStrap = new THREE.Group();

  const leatherMeshes: THREE.Object3D[] = [];
  const braceletMeshes: THREE.Object3D[] = [];

  // Build curved leather strap segments (top & bottom)
  function createCurvedStrapHalf(sign: 1 | -1): THREE.Group {
    const half = new THREE.Group();
    const segCount = 10;
    for (let i = 0; i < segCount; i++) {
      const t = i / (segCount - 1);
      const width = THREE.MathUtils.lerp(1.16, 0.96, t);
      const segGeo = new THREE.BoxGeometry(width, 0.34, 0.14);
      const seg = new THREE.Mesh(segGeo, leatherMat);
      // Curve gently backwards along -Z as it wraps around a wrist
      const arcAngle = t * 0.85;
      const y = sign * (1.88 + Math.sin(arcAngle) * 1.95);
      const z = -0.14 - (1 - Math.cos(arcAngle)) * 1.85;
      seg.position.set(0, y, z);
      seg.rotation.x = sign * arcAngle;
      seg.castShadow = true;
      seg.receiveShadow = true;
      half.add(seg);
    }
    // Keeper loop on upper strap
    if (sign === 1) {
      const keeper = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.18, 0.19), leatherMat);
      keeper.position.set(0, 2.75, -0.35);
      keeper.rotation.x = 0.42;
      half.add(keeper);
    } else {
      // Pin buckle at end of lower strap
      const buckle = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.045, 8, 24), accentMetalMat);
      buckle.scale.set(1.05, 0.55, 1);
      buckle.position.set(0, -3.55, -0.82);
      buckle.rotation.x = -0.85;
      half.add(buckle);
    }
    return half;
  }

  const upperLeatherHalf = createCurvedStrapHalf(1);
  const lowerLeatherHalf = createCurvedStrapHalf(-1);
  upperStrap.add(upperLeatherHalf);
  lowerStrap.add(lowerLeatherHalf);
  leatherMeshes.push(upperLeatherHalf, lowerLeatherHalf);

  // Build 3-link brushed metallic bracelet (top & bottom)
  function createCurvedBraceletHalf(sign: 1 | -1): THREE.Group {
    const half = new THREE.Group();
    const linkCount = 8;
    for (let i = 0; i < linkCount; i++) {
      const t = i / (linkCount - 1);
      const totalW = THREE.MathUtils.lerp(1.18, 0.94, t);
      const arcAngle = t * 0.85;
      const y = sign * (1.88 + Math.sin(arcAngle) * 1.92);
      const z = -0.13 - (1 - Math.cos(arcAngle)) * 1.82;

      const linkRow = new THREE.Group();
      linkRow.position.set(0, y, z);
      linkRow.rotation.x = sign * arcAngle;

      const sideW = totalW * 0.31;
      const centerW = totalW * 0.34;
      const leftLink = new THREE.Mesh(new THREE.BoxGeometry(sideW, 0.31, 0.14), braceletMat);
      leftLink.position.x = -(centerW * 0.5 + sideW * 0.5 + 0.01);
      const rightLink = new THREE.Mesh(new THREE.BoxGeometry(sideW, 0.31, 0.14), braceletMat);
      rightLink.position.x = centerW * 0.5 + sideW * 0.5 + 0.01;
      const centerLink = new THREE.Mesh(new THREE.BoxGeometry(centerW, 0.30, 0.15), accentMetalMat);

      linkRow.add(leftLink, rightLink, centerLink);
      half.add(linkRow);
    }
    return half;
  }

  const upperBraceletHalf = createCurvedBraceletHalf(1);
  const lowerBraceletHalf = createCurvedBraceletHalf(-1);
  upperBraceletHalf.visible = false;
  lowerBraceletHalf.visible = false;
  upperStrap.add(upperBraceletHalf);
  lowerStrap.add(lowerBraceletHalf);
  braceletMeshes.push(upperBraceletHalf, lowerBraceletHalf);

  strapGroup.add(upperStrap, lowerStrap);
  tagComponent(strapGroup, 'strap');

  // Assemble all layers into root
  root.add(
    strapGroup,
    caseBackGroup,
    caseBodyGroup,
    movementMainplate,
    gearTrainGroup,
    balanceAssembly,
    dialGroup,
    handsGroup,
    crownGroup,
    bezelGroup,
    crystalGroup
  );

  const partGroups: Record<WatchComponentId, THREE.Object3D> = {
    crystal: crystalGroup,
    bezel: bezelGroup,
    hands: handsGroup,
    dial: dialGroup,
    'gear-train': centerWheel,
    'balance-wheel': balanceWheel,
    escapement: escapeWheel,
    mainspring: mainspringBarrel,
    case: caseBodyGroup,
    crown: crownGroup,
    'case-back': caseBackGroup,
    strap: strapGroup,
  };

  const parts: WatchParts = {
    root,
    crystalGroup,
    bezelGroup,
    handsGroup,
    hourHand,
    minuteHand,
    secondHand,
    dialGroup,
    dialDisc,
    gearTrainGroup,
    mainspringBarrel,
    centerWheel,
    thirdWheel,
    fourthWheel,
    escapeWheel,
    balanceAssembly,
    balanceWheel,
    hairspring,
    palletFork,
    movementMainplate,
    caseBodyGroup,
    crownGroup,
    caseBackGroup,
    strapGroup,
    upperStrap,
    lowerStrap,
    leatherMeshes,
    braceletMeshes,
    partGroups,
  };

  const rig: WatchRig = {
    parts,
    materials,
    textures,
    dialTextures,
    leatherTextures,
    maxAnisotropy,
    isSoftwareGl,
    currentExplode: 0,
    escapeAccum: 0,
    lastEscapeStep: 0,
  };

  applyWatchConfiguration(rig, initialConfig);
  return rig;
}

const CASE_PALETTES: Record<
  CaseMaterialOption,
  { base: string; accent: string; secondHand: string }
> = {
  'champagne-gold': {
    base: '#C6A66B',
    accent: '#D8BC83',
    secondHand: '#E5CFA0',
  },
  'brushed-silver': {
    base: '#BFC1C3',
    accent: '#D9DBDE',
    secondHand: '#2359A8',
  },
  'black-titanium': {
    base: '#1A1C21',
    accent: '#C6A66B',
    secondHand: '#C6A66B',
  },
  'muted-bronze': {
    base: '#80694A',
    accent: '#C6A66B',
    secondHand: '#F0EBDD',
  },
};

const FINISH_PARAMS: Record<
  FinishOption,
  { roughness: number; clearcoat: number; anisotropy: number }
> = {
  polished: { roughness: 0.09, clearcoat: 0.9, anisotropy: 0.15 },
  brushed: { roughness: 0.24, clearcoat: 0.25, anisotropy: 0.85 },
  satin: { roughness: 0.34, clearcoat: 0.12, anisotropy: 0.45 },
};

export function applyWatchConfiguration(rig: WatchRig, config: WatchConfiguration) {
  const { materials, parts, dialTextures, leatherTextures } = rig;
  const palette = CASE_PALETTES[config.caseMaterial];
  const finish = FINISH_PARAMS[config.finish];

  // Case & Bezel metal
  materials.caseMat.color.set(palette.base);
  materials.caseMat.roughness = finish.roughness;
  materials.caseMat.clearcoat = finish.clearcoat;
  materials.caseMat.anisotropy = finish.anisotropy;

  materials.bezelMat.color.set(palette.base);
  materials.bezelMat.roughness = Math.max(0.06, finish.roughness * 0.65);
  materials.bezelMat.clearcoat = Math.min(1, finish.clearcoat + 0.25);

  materials.accentMetalMat.color.set(palette.accent);
  materials.handsMetalMat.color.set(palette.accent);
  materials.secondHandMat.color.set(palette.secondHand);

  // Bracelet matches case metal
  materials.braceletMat.color.set(palette.base);
  materials.braceletMat.roughness = finish.roughness;

  // Dial texture
  const dialTex = dialTextures[config.dialStyle];
  if (materials.dialMat.map !== dialTex) {
    materials.dialMat.map = dialTex;
    materials.dialMat.needsUpdate = true;
  }

  // Strap / Bracelet toggle
  const isBracelet = config.strapStyle === 'metal-bracelet';
  parts.leatherMeshes.forEach((m) => (m.visible = !isBracelet));
  parts.braceletMeshes.forEach((m) => (m.visible = isBracelet));

  if (!isBracelet) {
    const strapKey: 'black' | 'brown' | 'blue' =
      config.strapStyle === 'brown-leather'
        ? 'brown'
        : config.strapStyle === 'blue-leather'
        ? 'blue'
        : 'black';
    const texPair = leatherTextures[strapKey];
    if (materials.leatherMat.map !== texPair.map) {
      materials.leatherMat.map = texPair.map;
      materials.leatherMat.bumpMap = texPair.bumpMap;
      materials.leatherMat.needsUpdate = true;
    }
  }
}

export function updateWatchAnimation(
  rig: WatchRig,
  elapsed: number,
  delta: number,
  targetExplode: number
) {
  const { parts } = rig;

  // 1. Smoothly damp exploded view separation
  rig.currentExplode = THREE.MathUtils.damp(rig.currentExplode, targetExplode, 6.5, delta);
  const e = rig.currentExplode;

  parts.crystalGroup.position.z = e * 1.95;
  parts.bezelGroup.position.z = e * 1.42;
  parts.secondHand.position.z = 0.26 + e * 1.05;
  parts.minuteHand.position.z = 0.225 + e * 0.90;
  parts.hourHand.position.z = 0.19 + e * 0.75;
  parts.dialGroup.position.z = e * 0.48;
  parts.gearTrainGroup.position.z = e * 0.08;
  parts.mainspringBarrel.position.z = 0.02 + e * 0.16;
  parts.centerWheel.position.z = -0.01 + e * 0.10;
  parts.thirdWheel.position.z = 0.02 + e * 0.04;
  parts.fourthWheel.position.z = -0.02 - e * 0.02;
  parts.escapeWheel.position.z = 0.02 - e * 0.06;
  parts.balanceAssembly.position.z = -e * 0.14;
  parts.movementMainplate.position.z = -e * 0.42;
  parts.caseBodyGroup.position.z = -e * 0.78;
  parts.crownGroup.position.z = -e * 0.78;
  parts.crownGroup.position.x = e * 0.45;
  parts.caseBackGroup.position.z = -e * 1.38;

  // Strap halves separate cleanly along Z and Y
  parts.strapGroup.position.z = -e * 0.95;
  parts.upperStrap.position.y = e * 0.52;
  parts.lowerStrap.position.y = -e * 0.52;

  // 2. True-to-time slow mechanical hands synced to real seconds, minutes, and hours
  const now = new Date();
  const sec = now.getSeconds() + now.getMilliseconds() / 1000;
  const min = now.getMinutes() + sec / 60;
  const hr = (now.getHours() % 12) + min / 60;

  // Exact real-time angular progression:
  // Second hand: 1 revolution per 60 seconds (6 deg/sec)
  // Minute hand: 1 revolution per 60 minutes (0.1 deg/sec)
  // Hour hand: 1 revolution per 12 hours (0.00833 deg/sec)
  parts.secondHand.rotation.z = -(sec / 60) * Math.PI * 2;
  parts.minuteHand.rotation.z = -(min / 60) * Math.PI * 2;
  parts.hourHand.rotation.z = -(hr / 12) * Math.PI * 2;

  // 3. Calmer, deliberate Balance Wheel oscillation (2.2 Hz) so motion reads clearly
  const omega = elapsed * Math.PI * 2 * 2.2;
  const balanceAngle = Math.sin(omega) * 1.95;
  parts.balanceWheel.rotation.z = balanceAngle;

  // Spiral hairspring breathes gently in phase with balance wheel
  const breath = 1 + Math.sin(omega) * 0.055;
  parts.hairspring.scale.set(breath, breath, 1);

  // Swiss lever pallet fork ticks cleanly as balance passes center
  const forkAngle = Math.tanh(Math.sin(omega) * 5.0) * 0.2;
  parts.palletFork.rotation.z = forkAngle;

  // 4. Slow, mechanically calibrated gear train driven by true time progression
  const totalSecToday = hr * 3600;
  const fourthAngle = (totalSecToday / 60) * Math.PI * 2; // 1 rev per minute (seconds wheel)
  const minuteDriveAngle = (totalSecToday / 3600) * Math.PI * 2; // 1 rev per hour (center wheel)

  parts.fourthWheel.rotation.z = -fourthAngle;
  parts.escapeWheel.rotation.z = fourthAngle * (24 / 15) * 0.5;
  parts.thirdWheel.rotation.z = fourthAngle * (24 / 28) * 0.25;
  parts.centerWheel.rotation.z = -minuteDriveAngle * 3.0;
  parts.mainspringBarrel.rotation.z = minuteDriveAngle * 1.5;
}

export function disposeWatchRig(rig: WatchRig) {
  rig.parts.root.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      const mesh = obj as THREE.Mesh;
      mesh.geometry.dispose();
    }
  });
  Object.values(rig.materials).forEach((m) => m.dispose());
  rig.textures.forEach((t) => t.dispose());
}
