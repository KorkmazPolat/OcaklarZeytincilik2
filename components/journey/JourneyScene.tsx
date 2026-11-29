"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { JOURNEY_DURATION, journeySteps } from "@/lib/journey";
import { createJourneyWorld } from "./journey-world";

type Props = {
  playing: boolean;
  speed: number;
  cameraRevision: number;
  seek: { time: number; revision: number };
  onProgress: (time: number) => void;
  onReady: () => void;
  onError: () => void;
};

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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0xffffff, 1);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.setAttribute("role", "img");
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-4, 4, 2.2, -2.2, 0.1, 50);
    camera.position.set(3.6, 3.6, 8.5);
    const target = new THREE.Vector3(0, 1.75, 0);
    camera.lookAt(target);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(target);
    controls.enableDamping = true;
    controls.dampingFactor = 0.1;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = 0.8;
    controls.maxPolarAngle = 1.45;
    controls.minAzimuthAngle = -0.7;
    controls.maxAzimuthAngle = 0.9;
    controls.saveState();
    scene.add(new THREE.HemisphereLight(0xffffff, 0xb8c4a4, 1.7));
    const sun = new THREE.DirectionalLight(0xfff7e9, 2.8);
    sun.position.set(-3, 8, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, {
      left: -5,
      right: 5,
      top: 5,
      bottom: -5,
      near: 0.1,
      far: 25,
    });
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.normalBias = 0.025;
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0xffffff, 0.6);
    fill.position.set(4, 4, -6);
    scene.add(fill);
    // Studio reflections make glass and stainless steel readable without remote assets.
    const room = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(room, 0.04);
    scene.environment = environment.texture;
    scene.environmentIntensity = 0.65;
    room.dispose();
    pmrem.dispose();
    const world = createJourneyWorld(scene);
    let visible = true;
    const intersection = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
      },
      { rootMargin: "120px" },
    );
    intersection.observe(container);
    function resize() {
      const width = Math.max(1, container.clientWidth),
        height = Math.max(1, container.clientHeight);
      renderer.setSize(width, height, false);
      const aspect = width / height;
      const span = Math.max(4.8, 5.2 / aspect);
      camera.left = (-span * aspect) / 2;
      camera.right = (span * aspect) / 2;
      camera.top = span / 2;
      camera.bottom = -span / 2;
      camera.updateProjectionMatrix();
      controls.enabled = width >= 640;
      renderer.domElement.style.touchAction = width >= 640 ? "none" : "pan-y";
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();
    let time = 0,
      lastFrame = performance.now(),
      lastReport = 0,
      revision = -1,
      lastScene = -1,
      cameraRevision = 0,
      lastAction = "";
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
        time = THREE.MathUtils.clamp(state.seek.time, 0, JOURNEY_DURATION);
        revision = state.seek.revision;
      }
      if (!visible || document.hidden) return;
      if (state.playing)
        time = Math.min(JOURNEY_DURATION, time + elapsed * state.speed);
      const frame = world.update(time);
      if (
        frame.index !== lastScene ||
        cameraRevision !== state.cameraRevision
      ) {
        controls.reset();
        lastScene = frame.index;
        cameraRevision = state.cameraRevision;
      }
      const action = frame.index + "-" + frame.moving + "-" + frame.complete;
      if (action !== lastAction) {
        const title = journeySteps[frame.index].title;
        renderer.domElement.setAttribute(
          "aria-label",
          title +
            " sahnesi: " +
            (frame.leaving
              ? "çiftçi sağa yürüyerek sonraki aşamaya geçiyor."
              : frame.entering
                ? "çiftçi sahneye yürüyerek geliyor."
                : frame.complete
                  ? "zeytinyağı şişesi dolduruldu ve kapatıldı."
                  : "çiftçi bu aşamadaki işi yakın planda tamamlıyor."),
        );
        lastAction = action;
      }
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
      world.dispose();
      environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [onProgress, onReady, onError]);
  return <div ref={host} className="absolute inset-0" />;
}
