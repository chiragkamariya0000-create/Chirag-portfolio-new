"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Car part -> portfolio section. [side, height, front] are fractions of the car's size
const PARTS = [
  { id: "projects", label: "Projects", at: [0, 0.25, 0.48] },
  { id: "resume", label: "Resume", at: [0, 0.5, 0.26] },
  { id: "about", label: "About", at: [0, 0.8, 0.03] },
  { id: "education", label: "Education", at: [0, 0.85, -0.2] },
  { id: "achievements", label: "Certificates", at: [0, 0.95, -0.46] },
  { id: "skills", label: "Skills", at: [-0.3, 0.45, -0.06] },
  { id: "contact", label: "Contact", at: [-0.48, 0.35, -0.32] },
] as const;

// Set to Math.PI if the front of your model points the wrong way
const MODEL_ROTATION = 0;
const MODEL_CREDIT = "2026 Red Bull RB22 model by Dave Love (CC BY 4.0)";
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

// Skill categories shown on the car in the Skills section
export const SKILL_PARTS = [
  { id: "core-cs", label: "Core CS", at: [0, 0.9, -0.22] },
  { id: "frontend-mobile", label: "Frontend", at: [0, 0.3, 0.46] },
  { id: "backend-realtime", label: "Backend", at: [0, 0.8, 0.08] },
  { id: "tools-platforms", label: "Tools", at: [-0.48, 0.35, -0.32] },
] as const;

type Part = { id: string; label: string; at: readonly [number, number, number] };

export function Car3D({
  fallback,
  parts = PARTS,
  onPick = go,
  active,
  view = [-3.7, 1.25, 3.7],
  hint = "Click a part to open that section",
}: {
  fallback: ReactNode;
  parts?: readonly Part[];
  onPick?: (id: string) => void;
  active?: string;
  view?: [number, number, number];
  hint?: string;
}) {
  const mount = useRef<HTMLDivElement>(null);
  const [credit, setCredit] = useState("");
  const labels = useRef<(HTMLButtonElement | null)[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    let dead = false;
    let cleanup = () => {};

    let near: IntersectionObserver | undefined;

    (async () => {
      await new Promise<void>((resolve) => {
        near = new IntersectionObserver(([e]) => e.isIntersecting && resolve(), { rootMargin: "400px" });
        if (mount.current) near.observe(mount.current);
      });
      near?.disconnect();
      const THREE = await import("three");
      const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
      const { DRACOLoader } = await import("three/examples/jsm/loaders/DRACOLoader.js");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      const el = mount.current;
      if (dead || !el) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      const rimLight = new THREE.DirectionalLight(0xe63946, 2);
      rimLight.position.set(4, 2, 4);
      scene.add(rimLight);

      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableZoom = false; // keep wheel scroll for the page
      controls.enablePan = false;
      controls.enableDamping = true;
      controls.maxPolarAngle = Math.PI / 2.05;
      controls.autoRotate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      controls.autoRotateSpeed = 0.8;
      renderer.domElement.style.touchAction = "pan-y"; // vertical swipe still scrolls

      const size = new THREE.Vector3(1.9, 1.3, 4.5);
      const spots = parts.map(() => new THREE.Vector3());
      const raycaster = new THREE.Raycaster();
      let car: import("three").Object3D | null = null;
      let down = [0, 0];

      renderer.domElement.addEventListener("pointerdown", (e) => (down = [e.clientX, e.clientY]));
      renderer.domElement.addEventListener("pointerup", (e) => {
        if (!car || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
        const r = renderer.domElement.getBoundingClientRect();
        const pointer = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
        raycaster.setFromCamera(pointer, camera);
        const hit = raycaster.intersectObject(car, true)[0];
        if (!hit) return;
        const distance = spots.map((s) => s.distanceTo(hit.point));
        onPick(parts[distance.indexOf(Math.min(...distance))].id);
      });
      el.addEventListener("pointerenter", () => (controls.autoRotate = false));

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = el;
        if (!w || !h) return;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        const fit = Math.max(1, 1.5 / camera.aspect);
        controls.target.set(0, 0.6, 0);
        camera.position.set(view[0] * fit, 0.6 + view[1] * fit, view[2] * fit);
      };
      const ro = new ResizeObserver(resize);
      ro.observe(el);
      resize();

      const draco = new DRACOLoader().setDecoderPath("/draco/");
      const loader = new GLTFLoader().setDRACOLoader(draco);
      // Falls back to the older car if the F1 model fails
      const gltf = await loader
        .loadAsync("/models/redbull.glb")
        .then((g) => ({ scene: g.scene, turn: MODEL_ROTATION }))
        .catch(() => loader.loadAsync("/models/car.glb").then((g) => ({ scene: g.scene, turn: Math.PI })));
      if (dead) return;
      setCredit(gltf.turn === MODEL_ROTATION ? MODEL_CREDIT : "Ferrari 458 model by vicent091036");
      const model = gltf.scene;
      model.rotation.y = gltf.turn;
      // Fit any model: long side on the z axis, 4.5 units long, sitting on the floor
      let box = new THREE.Box3().setFromObject(model);
      let dim = box.getSize(new THREE.Vector3());
      if (dim.x > dim.z) model.rotation.y += Math.PI / 2;
      model.scale.multiplyScalar(4.5 / Math.max(dim.x, dim.z));
      box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      model.position.sub(new THREE.Vector3(center.x, box.min.y, center.z));
      dim = box.getSize(size);
      parts.forEach((p, i) => spots[i].set(p.at[0] * dim.x, p.at[1] * dim.y, p.at[2] * dim.z));
      scene.add(model);
      car = model;
      setStatus("ready");

      const frame = () => {
        controls.update();
        renderer.render(scene, camera);
        const v = new THREE.Vector3();
        spots.forEach((spot, i) => {
          const b = labels.current[i];
          if (!b) return;
          v.copy(spot).project(camera);
          b.style.left = `${(v.x + 1) * 50}%`;
          b.style.top = `${(1 - v.y) * 50}%`;
        });
      };
      // Render only while the hero is on screen
      const io = new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? frame : null));
      io.observe(el);

      cleanup = () => {
        io.disconnect();
        ro.disconnect();
        renderer.setAnimationLoop(null);
        controls.dispose();
        draco.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch(() => !dead && setStatus("failed"));

    return () => {
      dead = true;
      near?.disconnect();
      cleanup();
    };
  }, []);

  if (status === "failed") return <>{fallback}</>;

  return (
    <div className="flex h-full flex-col">
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div ref={mount} className="absolute inset-0 cursor-grab active:cursor-grabbing" />
        {status === "loading" && (
          <p className="absolute inset-0 grid place-items-center text-sm text-[#ecebe7]/70">Loading 3D car…</p>
        )}
        {status === "ready" &&
          parts.map((p, i) => (
            <button
              key={p.id}
              type="button"
              ref={(b) => {
                labels.current[i] = b;
              }}
              onClick={() => onPick(p.id)}
              aria-pressed={active === p.id}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E0613A] px-2 py-1 text-[10px] hover:bg-[#E0613A] hover:text-white cursor-pointer ${active === p.id ? "bg-[#E0613A] text-white" : "bg-white/95 text-[#101216] font-medium shadow"}`}
            >
              {p.label}
            </button>
          ))}
      </div>
      <p className="py-2 text-center text-[11px] text-[#ecebe7]/70">Drag to rotate · {hint}{credit && ` · ${credit}`}</p>
    </div>
  );
}
