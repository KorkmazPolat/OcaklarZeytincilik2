"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import {
  JOURNEY_DURATION,
  JOURNEY_STEP_SECONDS,
  journeyFrame,
  journeySteps,
} from "@/lib/journey";

type Props = {
  playing: boolean;
  speed: number;
  overview: boolean;
  seek: { time: number; revision: number };
  onProgress: (time: number) => void;
  onReady: () => void;
  onError: () => void;
};
type Material = THREE.MeshStandardMaterial | THREE.ShadowMaterial;
const UP = new THREE.Vector3(0, 1, 0);
const ease = (value: number) => {
  const t = THREE.MathUtils.clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
};
const cycle = (value: number) => value - Math.floor(value);

export default function JourneyScene(props: Props) {
  const host = useRef<HTMLDivElement>(null);
  const signals = useRef(props);
  useEffect(() => {
    signals.current = props;
  }, [props]);
  const { onProgress, onReady, onError } = props;
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const container = element;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "low-power",
      });
    } catch {
      onError();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0xffffff, 1);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.domElement.setAttribute(
      "aria-label",
      "Zeytin toplayan bir çiftçi, ayıklama tezgâhı, yıkama haznesi, taş değirmen, yoğurma tankı, pres ve dolum istasyonundan oluşan 3B sahne",
    );
    renderer.domElement.setAttribute("role", "img");
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.background = null;
    const camera = new THREE.OrthographicCamera(-7, 7, 4, -4, 0.1, 100);
    camera.position.set(-3, 8, 12);
    const target = new THREE.Vector3(-9, 1.2, 0);
    camera.lookAt(target);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = 0.35;
    controls.maxPolarAngle = 1.3;
    controls.minAzimuthAngle = -0.7;
    controls.maxAzimuthAngle = 1.15;
    const hemisphere = new THREE.HemisphereLight(0xffffff, 0xc2ceb3, 2.5);
    scene.add(hemisphere);
    const sun = new THREE.DirectionalLight(0xfff6e8, 3);
    sun.position.set(-5, 12, 7);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -16;
    sun.shadow.camera.right = 16;
    sun.shadow.camera.top = 9;
    sun.shadow.camera.bottom = -9;
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.normalBias = 0.04;
    sun.shadow.bias = -0.0001;
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0xffffff, 1.1);
    fill.position.set(4, 5, -7);
    scene.add(fill);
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
      wood: material("#aa8052"),
      bark: material("#897157"),
      skin: material("#d9aa82"),
      shirt: material("#f0e9d9"),
      pants: material("#47634c"),
      boots: material("#574b3c"),
      straw: material("#dcc28c"),
      dark: material("#354736"),
      olive: material("#77843d"),
      blackOlive: material("#3e3e34"),
      steel: material("#bbc5c3", { metalness: 0.45, roughness: 0.38 }),
      darkSteel: material("#60726e", { metalness: 0.3 }),
      stone: material("#aaa89b"),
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
      const value = cylinder(
        parent,
        radius * 0.7,
        radius,
        vector.length(),
        mat,
      );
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
    const floorMaterial = new THREE.ShadowMaterial({opacity:0.09, color:"#66745c"});
    materials.add(floorMaterial);
    const floor = mesh(new THREE.PlaneGeometry(100, 100), floorMaterial, scene);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.22;
    floor.castShadow = false;
    const base = box(scene, 24, 0.18, 5.8, palette.ground, 0, -0.1, 0);
    base.receiveShadow = true;
    for (let x = -11.5; x < 12; x += 0.55)
      box(scene, 0.25, 0.012, 0.045, palette.grass, x, 0.005, 2.05);
    for (const step of journeySteps) {
      const disc = cylinder(
        scene,
        1.1,
        1.1,
        0.035,
        palette.white,
        step.x,
        0.015,
        0,
        40,
      );
      disc.receiveShadow = true;
    }
    // A small, hand-built olive grove. The canopy and olives share geometry.
    const tree = group(-9, 0, -0.45);
    branch(
      tree,
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.12, 1.8, 0),
      0.18,
      palette.bark,
    );
    const leafGeo = new THREE.IcosahedronGeometry(0.57, 1);
    for (let i = 0; i < 16; i++) {
      const angle = i * 2.399963,
        radius = 0.5 + 0.18 * (i % 3);
      const x = Math.cos(angle) * radius,
        y = 2.25 + (i % 4) * 0.23,
        z = Math.sin(angle) * radius * 0.7;
      if (i % 2 === 0)
        branch(
          tree,
          new THREE.Vector3(0.06, 1.3, 0),
          new THREE.Vector3(x, y, z),
          0.045,
          palette.bark,
        );
      const foliage = mesh(leafGeo, palette.leaves[i % 4], tree, x, y, z);
      foliage.scale.set(1.25, 0.8, 1.1);
      for (let n = 0; n < 3; n++)
        olive(tree, x + (n - 1) * 0.2, y - 0.32, z + 0.34, n % 2 === 0);
    }
    const net = box(tree, 2.7, 0.018, 2.1, material("#d8dfc0"), 0, 0.01, 0.2);
    net.rotation.y = 0.14;
    // Sorting table with wooden slats, separate leaves, and a full harvest crate.
    const sorting = group(-6);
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
    const wash = group(-3);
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
      olive(
        wash,
        -0.55 + (i % 4) * 0.35,
        1.2,
        -0.22 + Math.floor(i / 4) * 0.22,
      ),
    );
    // Traditional stone mill: two wheels orbit a central shaft.
    const mill = group(0);
    cylinder(mill, 0.93, 1, 0.25, palette.stone, 0, 0.5);
    cylinder(mill, 0.82, 0.82, 0.1, palette.paste, 0, 0.68);
    cylinder(mill, 0.065, 0.065, 1.2, palette.darkSteel, 0, 1.08);
    const wheels = new THREE.Group();
    wheels.position.y = 1.04;
    mill.add(wheels);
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
    const mixer = group(3);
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
    const lid = cylinder(
      mixer,
      0.67,
      0.67,
      0.04,
      palette.steel,
      0,
      1.48,
      -0.48,
    );
    lid.rotation.x = -1;
    // A representative hydraulic press with a compressing stack and golden oil.
    const press = group(6);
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
        i % 2 === 0 ? palette.paste : palette.wood,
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
    const filling = group(9);
    legs(filling, 1.6, 0.9, 0.8);
    box(filling, 1.8, 0.12, 1.1, palette.wood, 0, 0.87);
    function bottle(parent: THREE.Object3D, x: number, y: number, z: number) {
      const value = new THREE.Group();
      value.position.set(x, y, z);
      parent.add(value);
      cylinder(value, 0.17, 0.19, 0.62, palette.glass, 0, 0.32);
      cylinder(value, 0.075, 0.15, 0.15, palette.glass, 0, 0.7);
      cylinder(value, 0.065, 0.065, 0.18, palette.glass, 0, 0.85);
      const label = box(
        value,
        0.21,
        0.21,
        0.025,
        palette.shirt,
        0,
        0.34,
        0.175,
      );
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
    const cap = cylinder(
      finalBottle,
      0.083,
      0.083,
      0.1,
      palette.green,
      0,
      1.16,
    );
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
    // One recognisable farmer completes the entire journey.
    const farmer = group(-7.8, 0, 1.15);
    const body = new THREE.Group();
    farmer.add(body);
    box(body, 0.55, 0.58, 0.32, palette.shirt, 0, 1.15);
    box(body, 0.39, 0.42, 0.035, palette.pants, 0, 1.08, 0.18);
    for (const x of [-0.15, 0.15])
      box(body, 0.07, 0.35, 0.045, palette.pants, x, 1.35, 0.18);
    cylinder(body, 0.09, 0.1, 0.14, palette.skin, 0, 1.51);
    const head = sphere(body, 0.21, palette.skin, 0, 1.75);
    head.scale.y = 1.1;
    for (const x of [-0.065, 0.065])
      sphere(body, 0.019, palette.dark, x, 1.78, 0.183);
    sphere(body, 0.035, palette.skin, 0, 1.71, 0.21);
    cylinder(body, 0.39, 0.39, 0.045, palette.straw, 0, 1.98, 0, 24);
    cylinder(body, 0.23, 0.26, 0.18, palette.straw, 0, 2.08, 0, 24);
    cylinder(body, 0.257, 0.257, 0.045, palette.green, 0, 2.018, 0, 24);
    function arm(x: number) {
      const pivot = new THREE.Group();
      pivot.position.set(x, 1.4, 0);
      body.add(pivot);
      cylinder(pivot, 0.085, 0.075, 0.27, palette.shirt, 0, -0.13);
      cylinder(pivot, 0.065, 0.06, 0.25, palette.skin, 0, -0.38);
      sphere(pivot, 0.075, palette.skin, 0, -0.54);
      return pivot;
    }
    const leftArm = arm(-0.34),
      rightArm = arm(0.34);
    function leg(x: number) {
      const pivot = new THREE.Group();
      pivot.position.set(x, 0.9, 0);
      farmer.add(pivot);
      cylinder(pivot, 0.115, 0.09, 0.7, palette.pants, 0, -0.35);
      box(pivot, 0.21, 0.14, 0.34, palette.boots, 0, -0.8, 0.07);
      return pivot;
    }
    const leftLeg = leg(-0.16),
      rightLeg = leg(0.16);
    const basket = new THREE.Group();
    basket.position.set(-0.02, -0.58, 0.12);
    leftArm.add(basket);
    cylinder(basket, 0.29, 0.22, 0.35, palette.wood, 0, -0.06, 0, 16);
    mesh(
      new THREE.TorusGeometry(0.24, 0.024, 6, 20, Math.PI),
      palette.straw,
      basket,
      0,
      0.12,
    );
    for (let i = 0; i < 8; i++)
      olive(
        basket,
        -0.15 + (i % 3) * 0.14,
        0.12,
        -0.1 + Math.floor(i / 3) * 0.1,
      );
    const harvestDrops = Array.from({ length: 12 }, () =>
      olive(scene, 0, 0, 0),
    );
    // Restrained landscape details frame each workstation.
    for (let i = 0; i < 12; i++) {
      const x = -11 + i * 1.85;
      if (i % 3 === 0) {
        const rock = mesh(
          new THREE.IcosahedronGeometry(0.15, 0),
          palette.stone,
          scene,
          x,
          0.08,
          -2,
        );
        rock.scale.set(1.6, 0.5, 1);
      }
      for (let n = 0; n < 3; n++) {
        const grass = box(
          scene,
          0.025,
          0.18 + n * 0.03,
          0.02,
          palette.grass,
          x + n * 0.08,
          0.09,
          -2.2,
        );
        grass.rotation.z = (n - 1) * 0.3;
      }
    }
    let width = container.clientWidth,
      height = container.clientHeight;
    function resize() {
      width = container.clientWidth;
      height = container.clientHeight;
      renderer.setSize(width, height, false);
      controls.enabled = width >= 640;
      renderer.domElement.style.touchAction = width >= 640 ? "none" : "pan-y";
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();
    let visible = true;
    const intersection = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
      },
      { rootMargin: "120px" },
    );
    intersection.observe(container);
    let time = 0,
      lastFrame = performance.now(),
      lastReport = 0,
      revision = -1,
      span = 7;
    const goal = new THREE.Vector3(),
      delta = new THREE.Vector3();
    const contextLost = (event: Event) => {
      event.preventDefault();
      onError();
    };
    renderer.domElement.addEventListener("webglcontextlost", contextLost);
    onReady();
    renderer.setAnimationLoop((now: number) => {
      const elapsed = Math.min(0.08, (now - lastFrame) / 1000);
      if (now - lastFrame < 1000 / 30) return;
      lastFrame = now;
      const state = signals.current;
      if (state.seek.revision !== revision) {
        time = Math.max(0, Math.min(JOURNEY_DURATION, state.seek.time));
        revision = state.seek.revision;
      }
      if (!visible || document.hidden) return;
      if (state.playing)
        time = Math.min(JOURNEY_DURATION, time + elapsed * state.speed);
      const { index, progress } = journeyFrame(time);
      const active = journeySteps[index];
      const moving = index > 0 && progress < 0.22;
      const previous = index === 0 ? active.x : journeySteps[index - 1].x;
      const walk = ease(progress / 0.22);
      farmer.position.x =
        index === 0
          ? active.x + 1.05
          : THREE.MathUtils.lerp(previous + 0.8, active.x + 0.8, walk);
      farmer.position.z = 1.13;
      farmer.rotation.y = moving ? Math.PI / 2 : -0.4;
      farmer.position.y = moving ? Math.abs(Math.sin(time * 9)) * 0.035 : 0;
      leftLeg.rotation.x = moving ? Math.sin(time * 9) * 0.42 : 0;
      rightLeg.rotation.x = moving ? -Math.sin(time * 9) * 0.42 : 0;
      body.rotation.z = 0;
      leftArm.rotation.set(-0.25, 0, 0.12);
      rightArm.rotation.set(moving ? Math.sin(time * 9) * 0.35 : 0, 0, -0.15);
      basket.visible = index < 4;
      const working = !moving && time < JOURNEY_DURATION;
      if (index === 0) {
        rightArm.rotation.z = -2.3 + Math.sin(time * 3.3) * 0.28;
        rightArm.rotation.x = -0.6;
        farmer.rotation.y = -0.6;
      } else if (working) {
        rightArm.rotation.x = -1 + Math.sin(time * 3) * 0.18;
        rightArm.rotation.z = 0.3;
        body.rotation.z = 0.06 * Math.sin(time * 2);
      }
      if (index === 6) {
        rightArm.rotation.x = -1.5;
        rightArm.rotation.z = -0.2;
      }
      harvestDrops.forEach((drop, i) => {
        const f = cycle(time * 0.6 + i * 0.127);
        drop.visible = index === 0 && f > 0.15;
        drop.position.set(
          THREE.MathUtils.lerp(-8.6, -8.15, ease(f)),
          2.8 - f * 2.05,
          0.15 + f * 0.8,
        );
      });
      tree.rotation.z = index === 0 ? Math.sin(time * 2) * 0.008 : 0;
      sortingOlives.forEach((item, i) => {
        item.visible = index >= 1;
        item.position.y =
          1.16 + (index === 1 && working ? Math.sin(time * 3 + i) * 0.014 : 0);
      });
      sortedLeaves.forEach((leaf, i) => {
        leaf.visible = !(
          index > 1 ||
          (index === 1 && progress > 0.3 + i * 0.1)
        );
      });
      waterDrops.forEach((drop, i) => {
        drop.visible = index === 2 && working;
        drop.position.y = 1.82 - cycle(time * 1.4 + i * 0.1) * 0.65;
      });
      ripples.forEach((ring, i) => {
        ring.visible = index === 2;
        ring.scale.setScalar(0.7 + cycle(time * 0.6 + i * 0.33) * 2);
      });
      washingOlives.forEach((item, i) => {
        item.visible = index >= 2;
        item.position.y =
          1.2 + (index === 2 ? Math.sin(time * 2 + i) * 0.025 : 0);
      });
      water.position.y = 1.15 + (index === 2 ? Math.sin(time * 2) * 0.007 : 0);
      wheels.rotation.y =
        index >= 3
          ? Math.min(time - 3 * JOURNEY_STEP_SECONDS, JOURNEY_STEP_SECONDS) *
            1.1
          : 0;
      paddles.rotation.y =
        index >= 4
          ? Math.min(time - 4 * JOURNEY_STEP_SECONDS, JOURNEY_STEP_SECONDS) *
            0.8
          : 0;
      const pressure =
        index < 5 ? 0 : index > 5 ? 1 : ease((progress - 0.2) / 0.6);
      stack.scale.y = 1 - pressure * 0.55;
      platen.position.y = 1.43 - pressure * 0.55;
      oilStream.visible = index === 5 && progress > 0.35 && progress < 0.95;
      collectedOil.scale.y =
        index < 5 ? 0.01 : index > 5 ? 2.5 : Math.max(0.05, pressure * 2.5);
      const filled = index === 6 ? ease((progress - 0.2) / 0.55) : 0;
      oilLevel.scale.y = Math.max(0.01, filled);
      oilLevel.position.y = 0.035 + 0.25 * filled;
      cap.position.y =
        index === 6
          ? THREE.MathUtils.lerp(1.2, 0.98, ease((progress - 0.78) / 0.15))
          : 1.2;
      cap.visible = index === 6;
      fillingStream.visible = index === 6 && progress > 0.2 && progress < 0.78;
      if (time >= JOURNEY_DURATION) {
        rightArm.rotation.set(-0.2, 0, -1 + Math.sin(time) * 0.08);
        body.rotation.z = 0;
      }
      const desiredSpan = state.overview
        ? Math.max(9, 26 / (width / height))
        : width < 640
          ? 8
          : 7;
      span = THREE.MathUtils.lerp(span, desiredSpan, 0.07);
      const aspect = width / height;
      camera.left = (-span * aspect) / 2;
      camera.right = (span * aspect) / 2;
      camera.top = span / 2;
      camera.bottom = -span / 2;
      camera.updateProjectionMatrix();
      goal.set(state.overview ? 0 : active.x, 1.15, 0);
      delta.copy(goal).sub(controls.target).multiplyScalar(0.045);
      controls.target.add(delta);
      camera.position.add(delta);
      controls.update();
      renderer.render(scene, camera);
      if (now - lastReport > 140 || time >= JOURNEY_DURATION) {
        onProgress(time);
        lastReport = now;
      }
    });
    return () => {
      renderer.setAnimationLoop(null);
      resizeObserver.disconnect();
      intersection.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener("webglcontextlost", contextLost);
      const geometries = new Set<THREE.BufferGeometry>();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) geometries.add(object.geometry);
      });
      geometries.forEach((value) => value.dispose());
      materials.forEach((value) => value.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [onProgress, onReady, onError]);
  return <div ref={host} className="absolute inset-0" />;
}


