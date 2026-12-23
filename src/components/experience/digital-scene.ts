import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

const MARKS: Record<string, string> = {
  impression: "intro",
  disconnect: "turn",
  transform: "approach",
  design: "apart",
  screens: "rebuild",
  build: "reveal",
  perform: "finale",
};

type Layer = {
  mesh: THREE.Mesh;
  home: THREE.Vector3;
  explode: THREE.Vector3;
  spin: THREE.Euler;
};

export type SceneHandle = {
  dispose: () => void;
  seek: (id: string) => void;
};

export async function mountDigitalScene(root: HTMLElement, canvas: HTMLCanvasElement): Promise<SceneHandle> {
  await document.fonts.ready.catch(() => undefined);

  const wide = window.matchMedia("(min-width: 768px)").matches;
  const spreadK = wide ? 1 : 0.62;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, wide ? 1.75 : 1.25));
  renderer.setSize(root.clientWidth, root.clientHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x0b0a09, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0b0a09, 9, 20);
  scene.background = new THREE.Color(0x0b0a09);

  const camera = new THREE.PerspectiveCamera(32, viewAspect(root), 0.1, 50);
  camera.position.set(wide ? 0.55 : 0.15, 0.28, wide ? 6.5 : 7.6);

  const look = new THREE.Vector3(0, 0.05, 0);

  scene.add(new THREE.AmbientLight(0xfff4ea, 0.35));
  const hemi = new THREE.HemisphereLight(0xfff1e4, 0x1a1410, 0.55);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xfff2e2, 2.4);
  key.position.set(4.5, 6.2, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 20;
  key.shadow.camera.left = -6;
  key.shadow.camera.right = 6;
  key.shadow.camera.top = 6;
  key.shadow.camera.bottom = -6;
  scene.add(key);

  const rim = new THREE.DirectionalLight(0xe25b2a, 1.15);
  rim.position.set(-5, 2.2, -3);
  scene.add(rim);

  const fill = new THREE.DirectionalLight(0x9eb4c8, 0.45);
  fill.position.set(-3, 1, 4);
  scene.add(fill);

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(9, 72),
    new THREE.MeshStandardMaterial({ color: 0x141210, roughness: 0.92, metalness: 0 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.85;
  floor.receiveShadow = true;
  scene.add(floor);

  const browser = new THREE.Group();
  browser.position.y = 0.12;
  scene.add(browser);

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0x2a2724,
    metalness: 0.45,
    roughness: 0.38,
  });
  const bezel = buildBezel(chromeMat);
  bezel.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
  });
  browser.add(bezel);

  const generic: Layer[] = [];
  const premium: Layer[] = [];

  const gBg = plane(3.22, 1.9, solid(0xf0ebe4), 0, 0.02, 0.04);
  generic.push(layer(gBg, v(0, 0.02, 0.04), v(0, 0, -0.85), e(0.08, 0, 0)));

  generic.push(
    textLayer("HOME     ABOUT     SERVICES     CONTACT", {
      w: 2.7,
      h: 0.2,
      color: "#5c564e",
      size: 42,
      home: v(0, 0.74, 0.08),
      explode: v(-1.7 * spreadK, 1.15, 1.15),
      spin: e(0, 0, -0.35),
    }),
  );
  generic.push(
    textLayer("Welcome to our company", {
      w: 2.6,
      h: 0.48,
      color: "#2c2926",
      size: 78,
      weight: "560",
      home: v(-0.05, 0.32, 0.1),
      explode: v(1.35 * spreadK, 0.85, 1.55),
      spin: e(-0.4, 0.2, 0),
    }),
  );
  generic.push(
    textLayer("A wide range of solutions for all your needs.", {
      w: 2.3,
      h: 0.28,
      color: "#5a554e",
      size: 40,
      home: v(-0.15, -0.02, 0.09),
      explode: v(-0.7 * spreadK, 0.15, 0.85),
      spin: e(0, 0.3, 0.12),
    }),
  );
  const cards = [
    { label: "Services", x: -1.05, ex: v(-2.15 * spreadK, -0.35, 1.25), spin: e(0.2, 0, 0.45) },
    { label: "About us", x: 0, ex: v(0.15, -1.45 * spreadK, 1.7), spin: e(0.55, 0, 0) },
    { label: "Get a quote", x: 1.05, ex: v(2.05 * spreadK, -0.25, 1.05), spin: e(0, -0.45, -0.2) },
  ];
  for (const card of cards) {
    generic.push(
      textLayer(card.label, {
        w: 0.92,
        h: 0.46,
        color: "#3a3632",
        bg: "#cfc9c0",
        size: 36,
        home: v(card.x, -0.62, 0.11),
        explode: card.ex,
        spin: card.spin,
      }),
    );
  }

  const pBg = plane(3.22, 1.9, solid(0x141210, 0), 0, 0.02, 0.05);
  premium.push(layer(pBg, v(0, 0.02, 0.05), v(0, 0.1, 0.9), e(0, 0, 0)));

  const photoMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
  });
  const photo = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 1.9), photoMat);
  premium.push(layer(photo, v(-0.85, 0.02, 0.12), v(-1.8 * spreadK, 0.2, 1.4), e(0, -0.45, 0)));
  new THREE.TextureLoader().load("/media/table.jpg", (tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    photoMat.map = tex;
    photoMat.needsUpdate = true;
  });

  premium.push(
    textLayer("SUPPER", {
      w: 1.4,
      h: 0.16,
      color: "#e25b2a",
      bg: "#141210",
      size: 36,
      opacity: 0,
      home: v(0.55, 0.48, 0.12),
      explode: v(1.5 * spreadK, 1.2, 1.3),
      spin: e(0, 0.2, 0.2),
    }),
  );
  premium.push(
    textLayer("Harbour & Rye", {
      w: 1.45,
      h: 0.55,
      color: "#f4efe6",
      bg: "#141210",
      size: 72,
      weight: "560",
      opacity: 0,
      home: v(0.55, 0.12, 0.14),
      explode: v(1.7 * spreadK, 0.2, 1.8),
      spin: e(-0.25, 0.35, 0),
    }),
  );
  premium.push(
    textLayer("Late light. A table worth staying for.", {
      w: 1.35,
      h: 0.32,
      color: "#cfc6b8",
      bg: "#141210",
      size: 34,
      opacity: 0,
      home: v(0.52, -0.28, 0.12),
      explode: v(0.4, -1.1 * spreadK, 1.1),
      spin: e(0.2, 0, -0.15),
    }),
  );
  premium.push(
    textLayer("Reserve", {
      w: 0.7,
      h: 0.22,
      color: "#0e0d0b",
      bg: "#e25b2a",
      size: 34,
      opacity: 0,
      home: v(0.28, -0.62, 0.13),
      explode: v(-0.4, -1.3 * spreadK, 1.4),
      spin: e(0, 0, 0.4),
    }),
  );

  for (const item of [...generic, ...premium]) browser.add(item.mesh);
  for (const item of premium) {
    item.mesh.position.copy(item.explode);
    item.mesh.rotation.copy(item.spin);
  }

  const frameHome = bezel.position.clone();
  bezel.userData.homeZ = frameHome.z;

  browser.rotation.set(0.08, -0.42, 0);

  const beats = {
    intro: root.querySelector<HTMLElement>("[data-beat='intro']"),
    turn: root.querySelector<HTMLElement>("[data-beat='turn']"),
    apart: root.querySelector<HTMLElement>("[data-beat='apart']"),
    rebuild: root.querySelector<HTMLElement>("[data-beat='rebuild']"),
    finale: root.querySelector<HTMLElement>("[data-beat='finale']"),
  };
  gsap.set(
    Object.values(beats).filter((el): el is HTMLElement => Boolean(el)),
    { autoAlpha: 0 },
  );
  if (beats.intro) gsap.set(beats.intro, { autoAlpha: 1 });

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: root,
      start: "top top",
      end: wide ? "+=500%" : "+=420%",
      pin: true,
      scrub: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  tl.addLabel("intro", 0);
  tl.to(browser.rotation, { y: 0.95, x: 0.08, duration: 1.35 }, 0);
  tl.to(camera.position, { x: wide ? 0.45 : 0.1, y: 0.28, z: wide ? 6.4 : 7.2, duration: 1.35 }, 0);
  tl.to(look, { x: 0, y: 0.05, z: 0, duration: 1.35 }, 0);

  tl.addLabel("turn", 1.35);
  tl.to(browser.rotation, { y: 0.22, x: 0.04, duration: 1.05 }, "turn");
  tl.to(camera.position, { x: 0.12, y: 0.16, z: wide ? 4.7 : 5.6, duration: 1.05 }, "turn");

  tl.addLabel("approach", 2.4);
  tl.to(browser.rotation, { y: 0.02, x: 0, duration: 0.9 }, "approach");
  tl.to(camera.position, { x: 0, y: 0.04, z: wide ? 3.15 : 4.1, duration: 0.9 }, "approach");
  tl.to(look, { z: 0.2, duration: 0.9 }, "approach");

  tl.addLabel("apart", 3.3);
  tl.to(camera.position, { z: wide ? 5.4 : 6.2, y: 0.2, duration: 0.45 }, "apart");
  tl.to(bezel.position, { z: -1.05, duration: 1.15 }, "apart");
  tl.to(bezel.rotation, { y: 0.42, x: -0.08, duration: 1.15 }, "apart");
  for (const item of generic) {
    tl.to(item.mesh.position, { x: item.explode.x, y: item.explode.y, z: item.explode.z, duration: 1.2 }, "apart");
    tl.to(
      item.mesh.rotation,
      { x: item.spin.x, y: item.spin.y, z: item.spin.z, duration: 1.2 },
      "apart",
    );
  }

  tl.addLabel("rebuild", 4.6);
  tl.to(
    generic.map((item) => item.mesh.material),
    { opacity: 0, duration: 0.45 },
    "rebuild",
  );
  tl.to(bezel.position, { z: 0, duration: 1.15 }, "rebuild");
  tl.to(bezel.rotation, { y: 0, x: 0, duration: 1.15 }, "rebuild");
  for (const item of premium) {
    tl.to(item.mesh.position, { x: item.home.x, y: item.home.y, z: item.home.z, duration: 1.25 }, "rebuild");
    tl.to(item.mesh.rotation, { x: 0, y: 0, z: 0, duration: 1.25 }, "rebuild");
    tl.to(item.mesh.material, { opacity: 1, duration: 0.7 }, "rebuild+=0.15");
  }

  tl.addLabel("reveal", 5.95);
  tl.to(browser.rotation, { y: 0, x: 0, duration: 0.7 }, "reveal");
  tl.to(camera.position, { x: wide ? 0.85 : 0.15, y: 0.22, z: wide ? 6.6 : 7.4, duration: 1.05 }, "reveal");
  tl.to(look, { x: -0.15, y: 0.05, z: 0, duration: 1.05 }, "reveal");

  tl.addLabel("finale", 6.7);

  const show = (el: HTMLElement | null, at: number, hold: number) => {
    if (!el) return;
    tl.to(el, { autoAlpha: 0, duration: 0.2 }, at + hold);
  };
  show(beats.intro, 0, 1.5);
  if (beats.turn) {
    tl.fromTo(beats.turn, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 }, 1.45);
    tl.to(beats.turn, { autoAlpha: 0, duration: 0.2 }, 3.15);
  }
  if (beats.apart) {
    tl.fromTo(beats.apart, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 }, 3.35);
    tl.to(beats.apart, { autoAlpha: 0, duration: 0.2 }, 4.55);
  }
  if (beats.rebuild) {
    tl.fromTo(beats.rebuild, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 }, 4.7);
    tl.to(beats.rebuild, { autoAlpha: 0, duration: 0.2 }, 6.15);
  }
  if (beats.finale) {
    tl.fromTo(beats.finale, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 6.45);
  }

  const read = () => ({
    rotY: browser.rotation.y,
    camZ: camera.position.z,
    spread: generic.reduce((sum, item) => sum + item.mesh.position.distanceTo(item.home), 0) / generic.length,
    premium: photoMat.opacity,
  });

  const publish = () => {
    const state = read();
    root.dataset.rotY = state.rotY.toFixed(4);
    root.dataset.camZ = state.camZ.toFixed(4);
    root.dataset.spread = state.spread.toFixed(4);
    root.dataset.premium = state.premium.toFixed(3);
  };

  const render = () => {
    camera.lookAt(look);
    publish();
    renderer.render(scene, camera);
  };
  gsap.ticker.add(render);

  const onResize = () => {
    camera.aspect = viewAspect(root);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, wide ? 1.75 : 1.25));
    renderer.setSize(root.clientWidth, root.clientHeight, false);
  };
  window.addEventListener("resize", onResize);

  const api = {
    setPin(progress: number) {
      const st = tl.scrollTrigger;
      if (!st) return;
      const y = st.start + (st.end - st.start) * THREE.MathUtils.clamp(progress, 0, 1);
      window.scrollTo(0, y);
      ScrollTrigger.update();
    },
    read,
  };
  (window as unknown as { __aino?: typeof api }).__aino = api;

  const seek = (id: string) => {
    const label = MARKS[id];
    const st = tl.scrollTrigger;
    if (!label || !st) return;
    const time = tl.labels[label] ?? 0;
    const progress = time / tl.duration();
    window.scrollTo(0, st.start + (st.end - st.start) * progress);
  };

  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
    render();
    const hash = window.location.hash.replace("#", "");
    if (hash && MARKS[hash]) seek(hash);
  });

  return {
    seek,
    dispose: () => {
      gsap.ticker.remove(render);
      window.removeEventListener("resize", onResize);
      tl.scrollTrigger?.kill();
      tl.kill();
      renderer.dispose();
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.geometry?.dispose();
        const material = mesh.material as THREE.Material | THREE.Material[];
        if (Array.isArray(material)) material.forEach((item) => item.dispose());
        else material?.dispose();
      });
      const holder = window as unknown as { __aino?: typeof api };
      if (holder.__aino === api) delete holder.__aino;
    },
  };
}

function viewAspect(root: HTMLElement) {
  return Math.max(root.clientWidth, 1) / Math.max(root.clientHeight, 1);
}

function v(x: number, y: number, z: number) {
  return new THREE.Vector3(x, y, z);
}

function e(x: number, y: number, z: number) {
  return new THREE.Euler(x, y, z);
}

function solid(color: number, opacity = 1) {
  return new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
    side: THREE.DoubleSide,
  });
}

function plane(w: number, h: number, material: THREE.Material, x: number, y: number, z: number) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  return mesh;
}

function layer(mesh: THREE.Mesh, home: THREE.Vector3, explode: THREE.Vector3, spin: THREE.Euler): Layer {
  mesh.position.copy(home);
  return { mesh, home, explode, spin };
}

function textLayer(
  text: string,
  opts: {
    w: number;
    h: number;
    color: string;
    bg?: string;
    size: number;
    weight?: string;
    opacity?: number;
    home: THREE.Vector3;
    explode: THREE.Vector3;
    spin: THREE.Euler;
  },
): Layer {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = opts.bg ?? "#d8d3cb";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = opts.color;
    let fontSize = opts.size * 2;
    ctx.font = `${opts.weight ?? "500"} ${fontSize}px Outfit, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    while (fontSize > 28 && ctx.measureText(text).width > canvas.width * 0.88) {
      fontSize -= 4;
      ctx.font = `${opts.weight ?? "500"} ${fontSize}px Outfit, sans-serif`;
    }
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const material = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    opacity: opts.opacity ?? 1,
    side: THREE.DoubleSide,
  });
  return layer(plane(opts.w, opts.h, material, opts.home.x, opts.home.y, opts.home.z), opts.home, opts.explode, opts.spin);
}

function buildBezel(material: THREE.Material) {
  const group = new THREE.Group();
  const W = 3.42;
  const H = 2.12;
  const t = 0.07;
  const d = 0.16;
  const add = (w: number, h: number, depth: number, x: number, y: number, z: number) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, depth), material);
    mesh.position.set(x, y, z);
    group.add(mesh);
  };
  add(W, t, d, 0, H / 2 - t / 2, 0);
  add(W, t, d, 0, -H / 2 + t / 2, 0);
  add(t, H, d, -W / 2 + t / 2, 0, 0);
  add(t, H, d, W / 2 - t / 2, 0, 0);
  const backMat = new THREE.MeshStandardMaterial({ color: 0x1a1816, metalness: 0.2, roughness: 0.7 });
  const back = new THREE.Mesh(new THREE.BoxGeometry(W - t, H - t, 0.05), backMat);
  back.position.z = -0.05;
  group.add(back);
  const bar = new THREE.Mesh(
    new THREE.BoxGeometry(W - t * 2, 0.16, 0.02),
    new THREE.MeshStandardMaterial({ color: 0x3a3632, roughness: 0.5, metalness: 0.2 }),
  );
  bar.position.set(0, H / 2 - t - 0.12, 0.07);
  group.add(bar);
  for (const x of [-1.45, -1.32, -1.19]) {
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.028, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0x8d877e, roughness: 0.4, metalness: 0.3 }),
    );
    dot.position.set(x, bar.position.y, 0.09);
    group.add(dot);
  }
  return group;
}
