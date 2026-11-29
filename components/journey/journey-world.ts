import * as THREE from "three";
import { journeySceneFrame } from "@/lib/journey";
import { createJourneyTexture } from "./journey-textures";
type Material = THREE.MeshStandardMaterial | THREE.ShadowMaterial;
const UP = new THREE.Vector3(0, 1, 0);
const ease = (value: number) => {
  const t = THREE.MathUtils.clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
};
const cycle = (value: number) => value - Math.floor(value);
export function createJourneyWorld(scene: THREE.Scene) {
  const materials = new Set<Material>();
  function material(
    color: string,
    options: Partial<THREE.MeshStandardMaterialParameters> = {},
  ) {
    const value = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.75,
      ...options,
    });
    materials.add(value);
    return value;
  }
  const textureCache = new Map<string, THREE.CanvasTexture | null>();
  function map(kind: Parameters<typeof createJourneyTexture>[0]) {
    if (!textureCache.has(kind))
      textureCache.set(kind, createJourneyTexture(kind));
    return textureCache.get(kind) ?? null;
  }
  const palette = {
    ground: material("#f2f5ec"),
    grass: material("#c2cfab"),
    green: material("#496547"),
    leaves: [
      material("#607a4b"),
      material("#809664"),
      material("#a0af83"),
      material("#526e43"),
    ],
    wood: material("#b68d5e", {
      map: map("wood"),
      bumpMap: map("wood"),
      bumpScale: 0.012,
    }),
    wicker: material("#b29a6e", { map: map("wicker"), roughness: 0.9 }),
    filter: material("#bcb59c", {
      map: map("fabric"),
      bumpMap: map("fabric"),
      bumpScale: 0.015,
    }),
    bark: material("#746b57", {
      map: map("bark"),
      bumpMap: map("bark"),
      bumpScale: 0.04,
    }),
    skin: material("#d9aa82"),
    shirt: material("#f0e9d9", { map: map("fabric"), roughness: 0.95 }),
    pants: material("#47634c"),
    boots: material("#574b3c"),
    straw: material("#dcc28c", { map: map("wicker"), roughness: 0.95 }),
    dark: material("#354736"),
    olive: material("#77843d"),
    blackOlive: material("#3e3e34"),
    steel: material("#c1c9c9", { metalness: 0.75, roughness: 0.28 }),
    darkSteel: material("#60726e", { metalness: 0.3 }),
    stone: material("#b9b8ae", {
      map: map("stone"),
      bumpMap: map("stone"),
      bumpScale: 0.035,
    }),
    paste: material("#768043"),
    oil: material("#d6a128", { metalness: 0.1, roughness: 0.3 }),
    water: material("#90c2cb", {
      transparent: true,
      opacity: 0.75,
      roughness: 0.25,
    }),
    glass: material("#e2eee2", {
      transparent: true,
      opacity: 0.28,
      roughness: 0.15,
      depthWrite: false,
    }),
    white: material("#fafaf5"),
    belt: material("#d7dec9"),
  };
  function mesh(
    geometry: THREE.BufferGeometry,
    mat: Material,
    parent: THREE.Object3D,
    x = 0,
    y = 0,
    z = 0,
  ) {
    const value = new THREE.Mesh(geometry, mat);
    value.position.set(x, y, z);
    value.castShadow = true;
    value.receiveShadow = true;
    parent.add(value);
    return value;
  }
  function box(
    parent: THREE.Object3D,
    w: number,
    h: number,
    d: number,
    mat: Material,
    x = 0,
    y = 0,
    z = 0,
  ) {
    return mesh(new THREE.BoxGeometry(w, h, d), mat, parent, x, y, z);
  }
  function cylinder(
    parent: THREE.Object3D,
    top: number,
    bottom: number,
    height: number,
    mat: Material,
    x = 0,
    y = 0,
    z = 0,
    segments = 24,
  ) {
    return mesh(
      new THREE.CylinderGeometry(top, bottom, height, segments),
      mat,
      parent,
      x,
      y,
      z,
    );
  }
  function sphere(
    parent: THREE.Object3D,
    r: number,
    mat: Material,
    x = 0,
    y = 0,
    z = 0,
  ) {
    return mesh(new THREE.SphereGeometry(r, 12, 8), mat, parent, x, y, z);
  }
  function branch(
    parent: THREE.Object3D,
    from: THREE.Vector3,
    to: THREE.Vector3,
    radius: number,
    mat: Material,
  ) {
    const vector = to.clone().sub(from);
    const value = cylinder(parent, radius * 0.7, radius, vector.length(), mat);
    value.position.copy(from.clone().add(to).multiplyScalar(0.5));
    value.quaternion.setFromUnitVectors(UP, vector.normalize());
    return value;
  }
  function group(x: number, y = 0, z = 0) {
    const value = new THREE.Group();
    value.position.set(x, y, z);
    scene.add(value);
    return value;
  }
  function olive(
    parent: THREE.Object3D,
    x: number,
    y: number,
    z: number,
    dark = false,
  ) {
    const value = sphere(
      parent,
      0.09,
      dark ? palette.blackOlive : palette.olive,
      x,
      y,
      z,
    );
    value.scale.set(0.8, 1.2, 0.85);
    return value;
  }
  function legs(
    parent: THREE.Object3D,
    width = 1.4,
    depth = 0.8,
    height = 0.9,
  ) {
    for (const x of [-width / 2, width / 2])
      for (const z of [-depth / 2, depth / 2])
        cylinder(
          parent,
          0.04,
          0.055,
          height,
          palette.darkSteel,
          x,
          height / 2,
          z,
          10,
        );
  }
  const floorMaterial = new THREE.ShadowMaterial({
    opacity: 0.09,
    color: "#66745c",
  });
  materials.add(floorMaterial);
  const floor = mesh(new THREE.PlaneGeometry(100, 100), floorMaterial, scene);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.22;
  floor.castShadow = false;
  const base = cylinder(scene, 2.9, 2.94, 0.1, palette.ground, 0, -0.08, 0, 72);
  base.scale.z = 0.68;
  // A twisted trunk, individual silver-green leaves and fruit, rather than a solid canopy.
  const tree = group(-0.55, 0, -0.25);
  const trunkPoints = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.06, 0.5, 0.02),
    new THREE.Vector3(-0.08, 1.05, -0.01),
    new THREE.Vector3(0.12, 1.7, 0),
  ];
  mesh(
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(trunkPoints),
      24,
      0.15,
      10,
      false,
    ),
    palette.bark,
    tree,
  );
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    branch(
      tree,
      new THREE.Vector3(Math.cos(a) * 0.5, 0.035, Math.sin(a) * 0.4),
      new THREE.Vector3(0, 0.38, 0),
      0.085,
      palette.bark,
    );
  }
  const leafShape = new THREE.Shape();
  leafShape.moveTo(0, 0);
  leafShape.quadraticCurveTo(0.053, 0.1, 0, 0.25);
  leafShape.quadraticCurveTo(-0.053, 0.1, 0, 0);
  const leafGeometry = new THREE.ShapeGeometry(leafShape);
  const leaves = new THREE.InstancedMesh(
    leafGeometry,
    material("#59764d", { side: THREE.DoubleSide, roughness: 0.88 }),
    960,
  );
  leaves.castShadow = true;
  leaves.receiveShadow = true;
  tree.add(leaves);
  const leafTransform = new THREE.Object3D();
  const leafColor = new THREE.Color();
  let leafIndex = 0;
  let seed = 41;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 12; i++) {
    const angle = i * 2.399963;
    const center = new THREE.Vector3(
      Math.cos(angle) * (0.62 + (i % 3) * 0.16),
      2.05 + (i % 4) * 0.24,
      Math.sin(angle) * 0.62,
    );
    const fork = new THREE.Vector3(center.x * 0.5, 1.65, center.z * 0.5);
    branch(tree, trunkPoints[3], fork, 0.065, palette.bark);
    branch(tree, fork, center, 0.035, palette.bark);
    for (let twig = 0; twig < 3; twig++) {
      const end = center
        .clone()
        .add(
          new THREE.Vector3(
            (random() - 0.5) * 0.8,
            0.15 + random() * 0.35,
            (random() - 0.5) * 0.7,
          ),
        );
      branch(tree, center, end, 0.013, palette.bark);
    }
    for (let n = 0; n < 80; n++) {
      leafTransform.position.set(
        center.x + (random() - 0.5) * 1.05,
        center.y + (random() - 0.5) * 0.8,
        center.z + (random() - 0.5) * 0.95,
      );
      leafTransform.rotation.set(
        random() * Math.PI,
        random() * Math.PI * 2,
        random() * Math.PI * 2,
      );
      leafTransform.scale.setScalar(0.65 + random() * 0.65);
      leafTransform.updateMatrix();
      leaves.setMatrixAt(leafIndex, leafTransform.matrix);
      leafColor.setHSL(
        0.22 + random() * 0.05,
        0.15 + random() * 0.13,
        0.28 + random() * 0.28,
      );
      leaves.setColorAt(leafIndex++, leafColor);
    }
    for (let n = 0; n < 4; n++)
      olive(
        tree,
        center.x + (n - 1.5) * 0.15,
        center.y - 0.2,
        center.z + 0.3,
        n % 3 === 0,
      ).scale.multiplyScalar(0.75);
  }
  const netMaterial = material("#ced7b8", {
    map: map("net"),
    transparent: true,
    side: THREE.DoubleSide,
    opacity: 0.8,
  });
  const net = mesh(
    new THREE.PlaneGeometry(3.1, 2.6),
    netMaterial,
    tree,
    0,
    0.015,
    0.2,
  );
  net.rotation.x = -Math.PI / 2;
  net.rotation.z = 0.12;
  net.castShadow = false;
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4;
    const rock = mesh(
      new THREE.IcosahedronGeometry(0.07, 1),
      palette.stone,
      tree,
      Math.cos(a) * 1.6,
      0.04,
      Math.sin(a) * 1.25,
    );
    rock.scale.set(1.6, 0.6, 1);
  }
  // Sorting table with wooden slats, separate leaves, and a full harvest crate.
  const sorting = group(-0.55);
  legs(sorting, 1.6, 0.85, 0.95);
  for (let i = 0; i < 7; i++)
    box(sorting, 0.22, 0.12, 1, palette.wood, -0.72 + i * 0.24, 1, 0);
  const sortingOlives: THREE.Mesh[] = [];
  for (let i = 0; i < 20; i++)
    sortingOlives.push(
      olive(
        sorting,
        -0.65 + (i % 5) * 0.3,
        1.16,
        -0.3 + Math.floor(i / 5) * 0.2,
        i % 3 === 0,
      ),
    );
  const sortedLeaves: THREE.Mesh[] = [];
  for (let i = 0; i < 5; i++) {
    const leaf = sphere(
      sorting,
      0.12,
      palette.leaves[1],
      -0.6 + i * 0.3,
      1.19,
      0.1,
    );
    leaf.scale.set(1.8, 0.15, 0.5);
    leaf.rotation.y = i;
    sortedLeaves.push(leaf);
  }
  box(sorting, 0.65, 0.4, 0.5, palette.wood, -0.95, 0.24, 0.55);
  for (let i = 0; i < 10; i++)
    olive(
      sorting,
      -1.15 + (i % 4) * 0.12,
      0.48,
      0.4 + Math.floor(i / 4) * 0.12,
    );
  // A water basin with a spout, ripples, and a stream of droplets.
  const wash = group(-0.55);
  legs(wash, 1.5, 0.85, 0.85);
  box(wash, 1.65, 0.35, 1.05, palette.steel, 0, 0.95, 0);
  const water = box(wash, 1.47, 0.055, 0.86, palette.water, 0, 1.15, 0);
  branch(
    wash,
    new THREE.Vector3(-0.65, 1.15, -0.3),
    new THREE.Vector3(-0.65, 1.85, -0.3),
    0.045,
    palette.darkSteel,
  );
  branch(
    wash,
    new THREE.Vector3(-0.65, 1.85, -0.3),
    new THREE.Vector3(-0.15, 1.85, -0.3),
    0.045,
    palette.darkSteel,
  );
  const ripples: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const ring = mesh(
      new THREE.TorusGeometry(0.13, 0.009, 6, 30),
      palette.water,
      wash,
      -0.15,
      1.19,
      -0.3,
    );
    ring.rotation.x = -Math.PI / 2;
    ripples.push(ring);
  }
  const waterDrops = Array.from({ length: 10 }, () =>
    sphere(wash, 0.025, palette.water, -0.15, 1.5, -0.3),
  );
  const washingOlives = Array.from({ length: 12 }, (_, i) =>
    olive(wash, -0.55 + (i % 4) * 0.35, 1.2, -0.22 + Math.floor(i / 4) * 0.22),
  );
  // Traditional stone mill: two wheels orbit a central shaft.
  const mill = group(-0.55);
  cylinder(mill, 0.93, 1, 0.25, palette.stone, 0, 0.5);
  cylinder(mill, 0.82, 0.82, 0.1, palette.paste, 0, 0.68);
  cylinder(mill, 0.065, 0.065, 1.2, palette.darkSteel, 0, 1.08);
  const wheels = new THREE.Group();
  wheels.position.y = 1.04;
  mill.add(wheels);
  const grindingWheels: THREE.Mesh[] = [];
  for (const x of [-0.43, 0.43]) {
    const wheel = cylinder(
      wheels,
      0.43,
      0.43,
      0.23,
      palette.stone,
      x,
      0,
      0,
      32,
    );
    wheel.rotation.z = Math.PI / 2;
    grindingWheels.push(wheel);
  }
  branch(
    wheels,
    new THREE.Vector3(-0.6, 0, 0),
    new THREE.Vector3(0.6, 0, 0),
    0.04,
    palette.darkSteel,
  );
  const hopper = cylinder(
    mill,
    0.37,
    0.13,
    0.45,
    palette.steel,
    0.9,
    1.25,
    0,
    4,
  );
  hopper.rotation.y = Math.PI / 4;
  // Open mixing tank: the olive paste and slow paddle remain visible.
  const mixer = group(-0.55);
  legs(mixer, 0.8, 0.8, 0.5);
  mesh(
    new THREE.CylinderGeometry(0.66, 0.66, 0.85, 32, 1, true),
    palette.steel,
    mixer,
    0,
    0.95,
    0,
  );
  cylinder(mixer, 0.62, 0.62, 0.15, palette.paste, 0, 1.2);
  const paddles = new THREE.Group();
  paddles.position.y = 1.32;
  mixer.add(paddles);
  cylinder(paddles, 0.035, 0.035, 0.8, palette.darkSteel, 0, 0.02);
  box(paddles, 1.1, 0.07, 0.12, palette.darkSteel, 0, 0, 0);
  box(paddles, 0.12, 0.07, 1.1, palette.darkSteel, 0, 0, 0);
  cylinder(mixer, 0.24, 0.24, 0.3, palette.darkSteel, 0, 1.91);
  for (const x of [-0.72, 0.72])
    branch(
      mixer,
      new THREE.Vector3(x, 0.2, 0),
      new THREE.Vector3(x, 1.78, 0),
      0.035,
      palette.steel,
    );
  box(mixer, 1.5, 0.09, 0.12, palette.steel, 0, 1.75);
  const lid = cylinder(mixer, 0.67, 0.67, 0.04, palette.steel, 0, 1.48, -0.48);
  lid.rotation.x = -1;
  // A representative hydraulic press with a compressing stack and golden oil.
  const press = group(-0.55);
  box(press, 1.9, 0.17, 1.3, palette.darkSteel, 0, 0.18);
  for (const x of [-0.75, 0.75])
    box(press, 0.15, 2.15, 0.18, palette.green, x, 1.2, 0);
  box(press, 1.8, 0.2, 0.45, palette.green, 0, 2.22, 0);
  cylinder(press, 0.13, 0.13, 0.65, palette.steel, 0, 1.94);
  const stack = new THREE.Group();
  stack.position.y = 0.42;
  press.add(stack);
  for (let i = 0; i < 8; i++)
    cylinder(
      stack,
      0.52,
      0.52,
      0.09,
      i % 2 === 0 ? palette.paste : palette.filter,
      0,
      i * 0.1,
    );
  const platen = cylinder(press, 0.6, 0.6, 0.13, palette.steel, 0, 1.43);
  const oilStream = cylinder(
    press,
    0.025,
    0.025,
    0.6,
    palette.oil,
    0.5,
    0.36,
    0.6,
    8,
  );
  cylinder(press, 0.37, 0.29, 0.18, palette.steel, 0.5, 0.12, 0.85);
  const collectedOil = cylinder(
    press,
    0.31,
    0.27,
    0.035,
    palette.oil,
    0.5,
    0.24,
    0.85,
  );
  // Final filling station, a visible oil level, and the cap being fitted.
  const filling = group(-0.4);
  legs(filling, 1.6, 0.9, 0.8);
  box(filling, 1.8, 0.12, 1.1, palette.wood, 0, 0.87);
  const bottleLabel = material("#ffffff", { map: map("label") });
  function bottle(parent: THREE.Object3D, x: number, y: number, z: number) {
    const value = new THREE.Group();
    value.position.set(x, y, z);
    parent.add(value);
    cylinder(value, 0.17, 0.19, 0.62, palette.glass, 0, 0.32);
    cylinder(value, 0.075, 0.15, 0.15, palette.glass, 0, 0.7);
    cylinder(value, 0.065, 0.065, 0.18, palette.glass, 0, 0.85);
    const label = box(value, 0.21, 0.21, 0.025, bottleLabel, 0, 0.34, 0.175);
    box(label, 0.1, 0.025, 0.012, palette.green, 0, 0.01, 0.02);
    return value;
  }
  const finalBottle = bottle(filling, -0.1, 0.94, 0.15);
  const oilLevel = cylinder(
    finalBottle,
    0.145,
    0.16,
    0.5,
    palette.oil,
    0,
    0.28,
  );
  const cap = cylinder(finalBottle, 0.083, 0.083, 0.1, palette.green, 0, 1.16);
  for (const x of [0.48, 0.85]) {
    const stored = bottle(filling, x, 0.94, -0.22);
    stored.scale.setScalar(0.7);
    cylinder(stored, 0.15, 0.16, 0.55, palette.oil, 0, 0.3);
    cylinder(stored, 0.08, 0.08, 0.1, palette.green, 0, 0.97);
  }
  branch(
    filling,
    new THREE.Vector3(-0.65, 0.95, -0.3),
    new THREE.Vector3(-0.65, 2.2, -0.3),
    0.04,
    palette.darkSteel,
  );
  branch(
    filling,
    new THREE.Vector3(-0.65, 2.2, -0.3),
    new THREE.Vector3(-0.1, 2.2, 0.15),
    0.04,
    palette.darkSteel,
  );
  const fillingStream = cylinder(
    filling,
    0.018,
    0.018,
    0.3,
    palette.oil,
    -0.1,
    2.02,
    0.15,
    8,
  );

  function rim(
    parent: THREE.Object3D,
    radius: number,
    y: number,
    mat: Material,
    x = 0,
    z = 0,
  ) {
    const ring = mesh(
      new THREE.TorusGeometry(radius, 0.017, 8, 48),
      mat,
      parent,
      x,
      y,
      z,
    );
    ring.rotation.x = Math.PI / 2;
    return ring;
  }
  function gauge(parent: THREE.Object3D, x: number, y: number, z: number) {
    const dial = new THREE.Group();
    dial.position.set(x, y, z);
    parent.add(dial);
    const shell = cylinder(dial, 0.12, 0.12, 0.06, palette.steel);
    shell.rotation.x = Math.PI / 2;
    mesh(new THREE.CircleGeometry(0.102, 32), palette.white, dial, 0, 0, 0.033);
    for (let i = 0; i < 9; i++) {
      const a = -Math.PI * 0.1 + (i * Math.PI * 1.2) / 8;
      const tick = box(
        dial,
        0.007,
        0.018,
        0.004,
        palette.dark,
        Math.cos(a) * 0.08,
        Math.sin(a) * 0.08,
        0.038,
      );
      tick.rotation.z = a - Math.PI / 2;
    }
    const needle = box(
      dial,
      0.007,
      0.074,
      0.007,
      palette.dark,
      0,
      0.025,
      0.041,
    );
    needle.rotation.z = -0.65;
  }
  rim(mixer, 0.66, 1.38, palette.steel);
  rim(mixer, 0.66, 0.55, palette.steel);
  gauge(mixer, 0.43, 1.12, 0.61);
  const hoseCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.72, 1.5, 0),
    new THREE.Vector3(1.05, 1.2, 0.2),
    new THREE.Vector3(0.95, 0.4, 0.4),
    new THREE.Vector3(0.68, 0.55, 0.1),
  ]);
  mesh(
    new THREE.TubeGeometry(hoseCurve, 20, 0.025, 8, false),
    palette.darkSteel,
    mixer,
  );
  gauge(press, 0.48, 1.95, 0.27);
  for (const x of [-0.75, 0.75])
    for (const y of [0.3, 2.2]) sphere(press, 0.045, palette.steel, x, y, 0.12);
  for (const wheel of grindingWheels) {
    for (const y of [-0.12, 0.12]) {
      rim(wheel, 0.34, y, palette.darkSteel);
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        const groove = box(
          wheel,
          0.25,
          0.006,
          0.012,
          palette.bark,
          Math.cos(a) * 0.2,
          y,
          Math.sin(a) * 0.2,
        );
        groove.rotation.y = -a;
      }
    }
  }
  for (const x of [-0.78, 0.78]) {
    box(wash, 0.06, 0.12, 1.1, palette.steel, x, 1.12);
    for (let i = 0; i < 4; i++)
      sphere(wash, 0.018, palette.darkSteel, x, 1.19, -0.35 + i * 0.23);
  }
  for (const station of [wash, mixer, press]) {
    box(station, 0.26, 0.3, 0.13, palette.darkSteel, 0.77, 1.05, 0.45);
    const button = cylinder(
      station,
      0.035,
      0.035,
      0.025,
      palette.green,
      0.77,
      1.11,
      0.53,
      16,
    );
    button.rotation.x = Math.PI / 2;
    const stop = cylinder(
      station,
      0.035,
      0.035,
      0.025,
      material("#a04e37"),
      0.77,
      0.99,
      0.53,
      16,
    );
    stop.rotation.x = Math.PI / 2;
  }
  // One articulated farmer carries the harvest through the successive close-up sets.
  const farmer = group(1.05, 0, 0.95);
  const body = new THREE.Group();
  farmer.add(body);
  mesh(
    new THREE.CapsuleGeometry(0.24, 0.3, 6, 16),
    palette.shirt,
    body,
    0,
    1.15,
    0,
  ).scale.z = 0.8;
  box(body, 0.35, 0.4, 0.035, palette.pants, 0, 1.08, 0.21);
  for (const x of [-0.15, 0.15]) {
    box(body, 0.055, 0.35, 0.04, palette.pants, x, 1.35, 0.205);
    sphere(body, 0.022, palette.steel, x, 1.31, 0.24);
  }
  box(body, 0.19, 0.12, 0.02, palette.pants, 0, 1.1, 0.245);
  cylinder(body, 0.085, 0.1, 0.14, palette.skin, 0, 1.51);
  const head = sphere(body, 0.205, palette.skin, 0, 1.75);
  head.scale.set(0.88, 1.14, 0.94);
  const hair = sphere(body, 0.205, palette.dark, 0, 1.83, -0.025);
  hair.scale.set(0.91, 0.7, 0.86);
  for (const x of [-0.19, 0.19])
    sphere(body, 0.045, palette.skin, x, 1.74, 0).scale.y = 1.3;
  for (const x of [-0.064, 0.064]) {
    sphere(body, 0.018, palette.dark, x, 1.78, 0.177);
    box(body, 0.055, 0.009, 0.014, palette.dark, x, 1.83, 0.17);
  }
  sphere(body, 0.035, palette.skin, 0, 1.72, 0.2);
  const mouth = mesh(
    new THREE.TorusGeometry(0.035, 0.005, 5, 12, Math.PI),
    palette.bark,
    body,
    0,
    1.665,
    0.178,
  );
  mouth.rotation.z = Math.PI;
  cylinder(body, 0.36, 0.39, 0.04, palette.straw, 0, 1.98, 0, 40);
  cylinder(body, 0.21, 0.25, 0.18, palette.straw, 0, 2.08, 0, 32);
  cylinder(body, 0.246, 0.246, 0.04, palette.green, 0, 2.02, 0, 32);
  function arm(x: number) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 1.4, 0);
    body.add(pivot);
    mesh(
      new THREE.CapsuleGeometry(0.078, 0.15, 4, 12),
      palette.shirt,
      pivot,
      0,
      -0.13,
    );
    const elbow = new THREE.Group();
    elbow.position.y = -0.28;
    pivot.add(elbow);
    cylinder(elbow, 0.061, 0.052, 0.23, palette.skin, 0, -0.12);
    const hand = mesh(
      new THREE.CapsuleGeometry(0.055, 0.055, 4, 10),
      palette.skin,
      elbow,
      0,
      -0.28,
    );
    hand.scale.z = 0.65;
    sphere(elbow, 0.026, palette.skin, x < 0 ? 0.06 : -0.06, -0.26, 0.02);
    return { pivot, elbow };
  }
  const leftRig = arm(-0.29),
    rightRig = arm(0.29);
  const leftArm = leftRig.pivot,
    rightArm = rightRig.pivot;
  function leg(x: number) {
    const pivot = new THREE.Group();
    pivot.position.set(x, 0.88, 0);
    farmer.add(pivot);
    mesh(
      new THREE.CapsuleGeometry(0.09, 0.48, 5, 12),
      palette.pants,
      pivot,
      0,
      -0.33,
    );
    const boot = mesh(
      new THREE.CapsuleGeometry(0.09, 0.15, 5, 12),
      palette.boots,
      pivot,
      0,
      -0.77,
      0.055,
    );
    boot.rotation.x = Math.PI / 2;
    box(pivot, 0.19, 0.035, 0.33, palette.boots, 0, -0.85, 0.055);
    return pivot;
  }
  const leftLeg = leg(-0.14),
    rightLeg = leg(0.14);
  const basket = new THREE.Group();
  basket.position.set(-0.02, -0.35, 0.12);
  basket.rotation.x = 0.63;
  leftRig.elbow.add(basket);
  cylinder(basket, 0.22, 0.22, 0.035, palette.wood, 0, -0.22, 0, 32);
  for (let i = 0; i < 11; i++) {
    const h = -0.2 + i * 0.032,
      r = 0.22 + (h + 0.2) * 0.2;
    const weave = mesh(
      new THREE.TorusGeometry(r, 0.012, 5, 40),
      palette.wicker,
      basket,
      0,
      h,
    );
    weave.rotation.x = Math.PI / 2;
  }
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI) / 12;
    branch(
      basket,
      new THREE.Vector3(Math.cos(a) * 0.22, -0.22, Math.sin(a) * 0.22),
      new THREE.Vector3(Math.cos(a) * 0.29, 0.14, Math.sin(a) * 0.29),
      0.008,
      palette.wicker,
    );
  }
  mesh(
    new THREE.TorusGeometry(0.26, 0.018, 6, 32, Math.PI),
    palette.wicker,
    basket,
    0,
    0.12,
  );
  const basketOlives = Array.from({ length: 18 }, (_, i) =>
    olive(
      basket,
      -0.16 + (i % 4) * 0.1,
      0.09 + Math.floor(i / 12) * 0.06,
      -0.13 + (Math.floor(i / 4) % 3) * 0.1,
      i % 4 === 0,
    ),
  );
  const harvestDrops = Array.from({ length: 5 }, () => olive(scene, 0, 0, 0));

  const stages = [tree, sorting, wash, mill, mixer, press, filling];
  const basketTarget = new THREE.Vector3();
  function update(seconds: number) {
    const frame = journeySceneFrame(seconds);
    const { index, workProgress, walkProgress, moving, complete } = frame;
    const workTime = workProgress * 6;
    stages.forEach((stage, i) => {
      stage.visible = i === index;
    });
    farmer.position.set(
      frame.actorX,
      moving ? Math.abs(Math.sin(walkProgress * Math.PI * 2)) * 0.025 : 0,
      0.95,
    );
    farmer.rotation.y = moving ? Math.PI / 2 : -1.0;
    leftLeg.rotation.x = moving
      ? Math.sin(walkProgress * Math.PI * 2) * 0.48
      : 0;
    rightLeg.rotation.x = moving
      ? -Math.sin(walkProgress * Math.PI * 2) * 0.48
      : 0;
    body.rotation.z = 0;
    leftArm.rotation.set(-0.18, 0, 0.07);
    leftRig.elbow.rotation.x = -0.45;
    rightArm.rotation.set(
      moving ? Math.sin(walkProgress * Math.PI * 2) * 0.3 : 0,
      0,
      -0.08,
    );
    rightRig.elbow.rotation.x = -0.2;
    basket.visible = index < 2;
    const working = !moving && !complete;
    if (working && index === 0) {
      rightArm.rotation.set(-0.5, 0, -2.7 + Math.sin(workTime * 3.3) * 0.18);
      rightRig.elbow.rotation.x = -0.35 + Math.sin(workTime * 3.3) * 0.15;
      body.rotation.z = -0.04;
    } else if (working) {
      rightArm.rotation.x = -1.3 + Math.sin(workTime * 3) * 0.12;
      rightRig.elbow.rotation.x = -0.4 + Math.sin(workTime * 3) * 0.18;
      body.rotation.z = 0.025 * Math.sin(workTime * 2);
      if (index >= 4) {
        leftArm.rotation.x = -0.85;
        leftRig.elbow.rotation.x = -0.6;
      }
    }
    if (index === 6 && working) {
      rightArm.rotation.set(-1.4, 0, 0.1);
      rightRig.elbow.rotation.x = -0.35;
    }
    if (complete) {
      farmer.rotation.y = -0.25;
      rightArm.rotation.set(-0.2, 0, -0.65);
      rightRig.elbow.rotation.x = -0.4;
    }
    const pouring = index === 1 && working ? Math.sin(Math.PI * THREE.MathUtils.clamp(workProgress / 0.55, 0, 1)) : 0;
    if (index === 1 && working) leftArm.rotation.x -= pouring * 0.45;
    basket.rotation.x = 0.63 + pouring * 1.4;
    farmer.updateMatrixWorld(true);
    basket.getWorldPosition(basketTarget);
    const harvestAmount = index === 0 ? workProgress : index === 1 ? 1 - ease((workProgress - 0.12) / 0.35) : 0;
    basketOlives.forEach((item, i) => { item.visible = i < Math.ceil(harvestAmount * basketOlives.length); });
    harvestDrops.forEach((drop, i) => {
      const f = cycle(workTime * 0.65 + i * 0.19);
      drop.visible = index === 0 && working && f > 0.12;
      drop.position.set(
        THREE.MathUtils.lerp(0.1, basketTarget.x, ease(f)),
        THREE.MathUtils.lerp(2.55, basketTarget.y + 0.12, f * f),
        THREE.MathUtils.lerp(0.1, basketTarget.z, ease(f)),
      );
    });
    tree.rotation.z =
      index === 0 && working ? Math.sin(workTime * 2) * 0.006 : 0;
    sortingOlives.forEach((item, i) => {
      item.visible = workProgress > 0.12 + (i % 5) * 0.04;
      item.position.y =
        1.16 +
        (index === 1 && working ? Math.sin(workTime * 3 + i) * 0.012 : 0);
    });
    sortedLeaves.forEach((leaf, i) => {
      leaf.visible = workProgress < 0.3 + i * 0.11;
    });
    waterDrops.forEach((drop, i) => {
      drop.visible = index === 2 && working;
      drop.position.y = 1.82 - cycle(workTime * 1.4 + i * 0.1) * 0.65;
    });
    ripples.forEach((ring, i) => {
      ring.visible = index === 2 && working;
      ring.scale.setScalar(0.7 + cycle(workTime * 0.6 + i * 0.33) * 2);
    });
    washingOlives.forEach((item, i) => {
      item.position.y =
        1.2 + (index === 2 && working ? Math.sin(workTime * 2 + i) * 0.02 : 0);
    });
    water.position.y =
      1.15 + (index === 2 && working ? Math.sin(workTime * 2) * 0.005 : 0);
    wheels.rotation.y = index === 3 ? workTime * 0.9 : 0;
    paddles.rotation.y = index === 4 ? workTime * 0.8 : 0;
    const pressure = index === 5 ? ease(workProgress) : 0;
    stack.scale.y = 1 - pressure * 0.55;
    platen.position.y = 1.43 - pressure * 0.55;
    oilStream.visible =
      index === 5 && working && workProgress > 0.28 && workProgress < 0.96;
    collectedOil.scale.y = index === 5 ? Math.max(0.02, pressure * 2.5) : 0.02;
    const filled = index === 6 ? ease((workProgress - 0.08) / 0.65) : 0;
    oilLevel.scale.y = Math.max(0.01, filled);
    oilLevel.position.y = 0.035 + 0.25 * filled;
    cap.position.y = THREE.MathUtils.lerp(
      1.2,
      0.98,
      ease((workProgress - 0.78) / 0.15),
    );
    cap.visible = index === 6;
    fillingStream.visible =
      index === 6 && working && workProgress > 0.08 && workProgress < 0.76;
    return frame;
  }
  return {
    update,
    dispose() {
      const geometries = new Set<THREE.BufferGeometry>();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) geometries.add(object.geometry);
        if (object instanceof THREE.InstancedMesh) object.dispose();
      });
      geometries.forEach((value) => value.dispose());
      materials.forEach((value) => value.dispose());
      textureCache.forEach((value) => value?.dispose());
    },
  };
}
