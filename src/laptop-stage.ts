import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

type StickerStory = {
  id: string;
  title: string;
  meta: string;
  body: string;
  color: string;
  textColor: string;
};

export type LaptopStage = {
  destroy: () => void;
  setProgress: (progress: number) => void;
};

declare global {
  interface Window {
    zacharyLaptopStage?: LaptopStage;
  }
}

const stories: StickerStory[] = [
  {
    id: "bytedance",
    title: "ByteDance · 2022.11",
    meta: "大模型观察的起点",
    body: "开始系统关注 GPT 与大模型，并在字节跳动内部发起 GPT 相关交流社群。",
    color: "#111111",
    textColor: "#ffffff",
  },
  {
    id: "meitu",
    title: "Meitu · AI Image",
    meta: "影像与生成式创作",
    body: "持续关注 AI 影像产品、创作工具与普通用户之间的连接方式。",
    color: "#f36ca6",
    textColor: "#ffffff",
  },
  {
    id: "meituan",
    title: "Meituan · 2024 至今",
    meta: "商业化、增长与业务运营",
    body: "负责广告、权益、集团协同与线下供给项目，把业务目标转化为指标、机制与增长系统。",
    color: "#ffd426",
    textColor: "#171717",
  },
  {
    id: "openflow",
    title: "OpenFlow · 2023",
    meta: "AI 创业与产品化实践",
    body: "负责产品规划、内容体系与用户运营，服务 10 万+ 注册用户并建立 39 个社群。",
    color: "#2B7FD8",
    textColor: "#ffffff",
  },
  {
    id: "codex",
    title: "Codex · Builder Mode",
    meta: "Vibe Coding 与 Agent System",
    body: "使用 Codex 与 Claude Code，把产品想法快速变成可以运行、验证和持续迭代的系统。",
    color: "#f5f4ef",
    textColor: "#171717",
  },
  {
    id: "xiaotiao",
    title: "张小跳 · Xiaotiao",
    meta: "Life outside the system",
    body: "偶尔负责踩键盘、打断工作，以及提醒我系统之外还有真实生活。",
    color: "#fefcf6",
    textColor: "#171717",
  },
];

function roundedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
  context.closePath();
}

function createStickerTexture(story: StickerStory, label: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 320;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Unable to create sticker texture");

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.shadowColor = "rgba(0,0,0,0.24)";
  context.shadowBlur = 18;
  context.shadowOffsetY = 10;
  roundedRect(context, 24, 24, 720, 272, 58);
  context.fillStyle = "#f8f8f6";
  context.fill();
  context.shadowColor = "transparent";
  roundedRect(context, 40, 40, 688, 240, 45);
  context.fillStyle = story.id === "bytedance" ? "#f4f4f2" : story.color;
  context.fill();
  context.fillStyle = story.id === "bytedance" ? "#111111" : story.textColor;
  context.font = "900 italic 76px Arial, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(label, 384, 160);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createAppleTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Unable to create logo texture");
  context.clearRect(0, 0, 256, 256);
  context.fillStyle = "rgba(76,78,82,0.72)";
  context.beginPath();
  context.moveTo(130, 72);
  context.bezierCurveTo(111, 53, 80, 59, 65, 82);
  context.bezierCurveTo(40, 121, 62, 185, 91, 204);
  context.bezierCurveTo(105, 213, 116, 199, 132, 199);
  context.bezierCurveTo(149, 199, 159, 213, 175, 203);
  context.bezierCurveTo(193, 192, 207, 169, 214, 148);
  context.bezierCurveTo(184, 135, 179, 94, 204, 76);
  context.bezierCurveTo(185, 57, 154, 55, 130, 72);
  context.closePath();
  context.fill();
  context.beginPath();
  context.ellipse(151, 43, 18, 30, 0.62, 0, Math.PI * 2);
  context.fill();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createKeyboardTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 620;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Unable to create keyboard texture");
  context.clearRect(0, 0, canvas.width, canvas.height);

  const rows = [
    ["esc", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "delete"],
    ["tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]", "\\"],
    ["caps", "A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'", "return"],
    ["shift", "Z", "X", "C", "V", "B", "N", "M", ",", ".", "/", "shift"],
    ["fn", "ctrl", "opt", "cmd", "", "cmd", "opt", "◀", "▲", "▼", "▶"],
  ];
  const rowUnits = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.55],
    [1.45, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.25],
    [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.8],
    [2.2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25],
    [1, 1, 1, 1.25, 5.25, 1.25, 1, 0.8, 0.8, 0.8, 0.8],
  ];
  const keyUnit = 91;
  const gap = 12;
  const keyHeight = 94;
  rows.forEach((row, rowIndex) => {
    const units = rowUnits[rowIndex];
    const totalWidth = units.reduce((sum, unit) => sum + unit * keyUnit, 0) + gap * (row.length - 1);
    let x = (canvas.width - totalWidth) / 2;
    const y = 28 + rowIndex * 116;
    row.forEach((label, index) => {
      const width = units[index] * keyUnit;
      context.shadowColor = "rgba(0,0,0,0.42)";
      context.shadowBlur = 7;
      context.shadowOffsetY = 4;
      roundedRect(context, x, y, width, keyHeight, 13);
      context.fillStyle = "#121316";
      context.fill();
      context.shadowColor = "transparent";
      context.strokeStyle = "#34363a";
      context.lineWidth = 3;
      context.stroke();
      if (label) {
        context.fillStyle = "#d9d9d7";
        context.font = `${label.length > 3 ? 19 : 24}px Arial, sans-serif`;
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText(label, x + width / 2, y + keyHeight / 2);
      }
      x += width + gap;
    });
  });
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function smoothstep(value: number) {
  return value * value * (3 - 2 * value);
}

export function createLaptopStage(container: HTMLElement): LaptopStage {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.94;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = environment;

  const ambient = new THREE.HemisphereLight(0xffffff, 0x8b96a8, 1.25);
  scene.add(ambient);
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.45);
  keyLight.position.set(-4, 7, 6);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.bias = -0.0002;
  keyLight.shadow.normalBias = 0.06;
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0xc8d7ef, 0.65);
  rimLight.position.set(5, 3, -4);
  scene.add(rimLight);
  const backLight = new THREE.DirectionalLight(0xffffff, 1.35);
  backLight.position.set(-3, 5, -7);
  scene.add(backLight);

  const laptop = new THREE.Group();
  laptop.position.y = -0.3;
  laptop.scale.setScalar(0.94);
  scene.add(laptop);

  const metal = new THREE.MeshPhysicalMaterial({
    color: 0xc8c9ca,
    metalness: 0.82,
    roughness: 0.56,
    clearcoat: 0.03,
    clearcoatRoughness: 0.54,
    envMapIntensity: 0.46,
  });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x202125, metalness: 0.82, roughness: 0.28 });
  const lowerBase = new THREE.Mesh(new RoundedBoxGeometry(4.92, 0.075, 3.16, 8, 0.075), metal);
  lowerBase.position.y = 0.015;
  lowerBase.castShadow = true;
  lowerBase.receiveShadow = true;
  laptop.add(lowerBase);

  const upperDeck = new THREE.Mesh(new RoundedBoxGeometry(4.86, 0.065, 3.08, 8, 0.07), metal);
  upperDeck.position.y = 0.075;
  upperDeck.castShadow = true;
  upperDeck.receiveShadow = true;
  laptop.add(upperDeck);

  const frontLip = new THREE.Mesh(new RoundedBoxGeometry(4.56, 0.024, 0.055, 4, 0.02), darkMetal);
  frontLip.position.set(0, 0.035, 1.56);
  laptop.add(frontLip);

  const keyboard = new THREE.Mesh(
    new THREE.PlaneGeometry(3.78, 1.42),
    new THREE.MeshBasicMaterial({ map: createKeyboardTexture(), transparent: true, depthWrite: false }),
  );
  keyboard.rotation.x = -Math.PI / 2;
  keyboard.position.set(0, 0.114, -0.59);
  laptop.add(keyboard);

  const trackpad = new THREE.Mesh(
    new RoundedBoxGeometry(2.12, 0.012, 1.02, 6, 0.065),
    new THREE.MeshPhysicalMaterial({ color: 0xbfc0c1, roughness: 0.52, metalness: 0.76, envMapIntensity: 0.42 }),
  );
  trackpad.position.set(0, 0.116, 0.94);
  laptop.add(trackpad);

  const speakerGeometry = new THREE.CylinderGeometry(0.012, 0.012, 0.014, 8);
  const speakerMaterial = new THREE.MeshBasicMaterial({ color: 0x515256 });
  const speakers = new THREE.InstancedMesh(speakerGeometry, speakerMaterial, 180);
  const matrix = new THREE.Matrix4();
  let speakerIndex = 0;
  [-2.06, 2.06].forEach((centerX) => {
    for (let column = 0; column < 5; column += 1) {
      for (let row = 0; row < 18; row += 1) {
        matrix.makeTranslation(centerX - 0.09 + column * 0.045, 0.114, -1.15 + row * 0.075);
        speakers.setMatrixAt(speakerIndex, matrix);
        speakerIndex += 1;
      }
    }
  });
  speakers.instanceMatrix.needsUpdate = true;
  laptop.add(speakers);

  [-1.25, 1.25].forEach((x) => {
    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 1.5, 32), darkMetal);
    hinge.rotation.z = Math.PI / 2;
    hinge.position.set(x, 0.13, -1.48);
    laptop.add(hinge);
  });

  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.15, -1.47);
  laptop.add(lidPivot);
  const lid = new THREE.Mesh(new RoundedBoxGeometry(4.78, 3.18, 0.075, 8, 0.105), metal);
  lid.position.y = 1.59;
  lid.castShadow = true;
  lidPivot.add(lid);

  const glassBezel = new THREE.Mesh(
    new THREE.PlaneGeometry(4.57, 2.96),
    new THREE.MeshPhysicalMaterial({ color: 0x08090b, roughness: 0.12, metalness: 0.15, clearcoat: 0.72 }),
  );
  glassBezel.position.set(0, 1.59, 0.042);
  lidPivot.add(glassBezel);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(4.37, 2.73), new THREE.MeshBasicMaterial({ color: 0x2b7fd8 }));
  screen.position.set(0, 1.56, 0.046);
  lidPivot.add(screen);
  const cameraNotch = new THREE.Mesh(
    new RoundedBoxGeometry(0.42, 0.01, 0.12, 4, 0.04),
    new THREE.MeshBasicMaterial({ color: 0x050607 }),
  );
  cameraNotch.rotation.x = Math.PI / 2;
  cameraNotch.position.set(0, 2.9, 0.052);
  lidPivot.add(cameraNotch);
  const screenGlow = new THREE.PointLight(0x4d95e8, 0, 6);
  screenGlow.position.set(0, 1.2, 1.5);
  lidPivot.add(screenGlow);

  const stickerGroup = new THREE.Group();
  stickerGroup.position.set(0, 1.59, -0.042);
  stickerGroup.rotation.y = Math.PI;
  lidPivot.add(stickerGroup);
  const interactiveStickers: THREE.Mesh[] = [];
  const stickerSpecs = [
    { id: "bytedance", label: "ByteDance", x: 1.32, y: 0.62, width: 1.48, rotation: -0.07 },
    { id: "meitu", label: "MEITU", x: -1.42, y: 0.78, width: 1.1, rotation: 0.08 },
    { id: "meituan", label: "MEITUAN", x: 1.38, y: -0.72, width: 1.28, rotation: 0.05 },
    { id: "openflow", label: "OpenFlow", x: -1.38, y: -0.68, width: 1.38, rotation: -0.06 },
    { id: "codex", label: "CODEX", x: 0.12, y: -1.02, width: 1.02, rotation: 0.035 },
  ];
  stickerSpecs.forEach((spec) => {
    const story = stories.find((item) => item.id === spec.id);
    if (!story) return;
    const material = new THREE.MeshBasicMaterial({
      map: createStickerTexture(story, spec.label),
      transparent: true,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const sticker = new THREE.Mesh(new THREE.PlaneGeometry(spec.width, spec.width * 0.406), material);
    sticker.position.set(spec.x, spec.y, 0.012);
    sticker.rotation.z = spec.rotation;
    sticker.userData.story = story;
    stickerGroup.add(sticker);
    interactiveStickers.push(sticker);
  });

  const appleMark = new THREE.Mesh(
    new THREE.PlaneGeometry(0.72, 0.72),
    new THREE.MeshBasicMaterial({ map: createAppleTexture(), transparent: true, side: THREE.DoubleSide, depthWrite: false }),
  );
  appleMark.position.set(0, 0.02, 0.008);
  stickerGroup.add(appleMark);

  const catTexture = new THREE.TextureLoader().load("/zhang-xiaotiao.png");
  catTexture.colorSpace = THREE.SRGBColorSpace;
  const cat = new THREE.Mesh(
    new THREE.PlaneGeometry(1.35, 1.02),
    new THREE.MeshBasicMaterial({ map: catTexture, transparent: true, side: THREE.DoubleSide, depthWrite: false }),
  );
  cat.position.set(-0.03, 0.92, 0.018);
  cat.rotation.z = -0.12;
  cat.userData.story = stories.find((item) => item.id === "xiaotiao");
  stickerGroup.add(cat);
  interactiveStickers.push(cat);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 20),
    new THREE.ShadowMaterial({ color: 0x1a1a2e, opacity: 0.09 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.46;
  floor.receiveShadow = true;
  scene.add(floor);

  let targetProgress = 0;
  let currentProgress = 0;
  let frame = 0;
  let compactViewport = false;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let hovered: THREE.Mesh | null = null;
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const cameraStart = new THREE.Vector3(4.45, 2.7, -8.15);
  const cameraOpen = new THREE.Vector3(0, 1.65, 8.45);
  const cameraEnd = new THREE.Vector3(0, 1.55, 4.45);
  const lookStart = new THREE.Vector3(0, 1.02, -1.3);
  const lookOpen = new THREE.Vector3(0, 0.7, -0.3);
  const lookEnd = new THREE.Vector3(0, 1.25, -0.3);
  const look = new THREE.Vector3();

  function setPointer(event: PointerEvent) {
    const bounds = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
  }

  function pick(event: PointerEvent) {
    if (currentProgress > 0.22) return null;
    setPointer(event);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(interactiveStickers, false);
    return hits.length ? (hits[0].object as THREE.Mesh) : null;
  }

  function onPointerMove(event: PointerEvent) {
    const next = pick(event);
    if (next !== hovered) {
      if (hovered) hovered.scale.setScalar(1);
      hovered = next;
      if (hovered) hovered.scale.setScalar(1.08);
      renderer.domElement.style.cursor = hovered ? "pointer" : "grab";
    }
  }

  function onPointerDown(event: PointerEvent) {
    const sticker = pick(event);
    if (!sticker?.userData.story) return;
    window.dispatchEvent(new CustomEvent("zachary-sticker-open", { detail: sticker.userData.story }));
  }
  renderer.domElement.addEventListener("pointermove", onPointerMove);
  renderer.domElement.addEventListener("pointerdown", onPointerDown);

  function resize() {
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const enableShadows = width >= 700;
    compactViewport = width / height < 0.7;
    renderer.shadowMap.enabled = enableShadows;
    keyLight.castShadow = enableShadows;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(container);
  resize();

  function render() {
    currentProgress = reducedMotion ? targetProgress : currentProgress + (targetProgress - currentProgress) * 0.12;
    const openMotion = smoothstep(Math.min(1, currentProgress / 0.52));
    const zoomMotion = smoothstep(THREE.MathUtils.clamp((currentProgress - 0.52) / 0.16, 0, 1));
    lidPivot.rotation.x = THREE.MathUtils.lerp(-0.075, -0.12, openMotion);
    laptop.rotation.y = THREE.MathUtils.lerp(0.035, 0, openMotion);
    laptop.rotation.z = 0;
    const orbitAngle = THREE.MathUtils.lerp(2.64, 0, openMotion);
    const orbitRadius = THREE.MathUtils.lerp(8.3, 8.45, openMotion);
    camera.position.set(
      Math.sin(orbitAngle) * orbitRadius,
      THREE.MathUtils.lerp(cameraStart.y, cameraOpen.y, openMotion),
      -0.1 + Math.cos(orbitAngle) * orbitRadius,
    );
    camera.position.lerp(cameraEnd, zoomMotion);
    look.lerpVectors(lookStart, lookOpen, openMotion).lerp(lookEnd, zoomMotion);
    if (compactViewport) {
      camera.position.sub(look).multiplyScalar(2).add(look);
      camera.position.y += 0.35;
    }
    camera.fov = THREE.MathUtils.lerp(32, 45, zoomMotion);
    camera.updateProjectionMatrix();
    camera.lookAt(look);
    screenGlow.intensity = THREE.MathUtils.smoothstep(currentProgress, 0.4, 0.72) * 3.2;
    renderer.render(scene, camera);
    frame = requestAnimationFrame(render);
  }
  render();

  return {
    setProgress(progress: number) {
      targetProgress = THREE.MathUtils.clamp(progress, 0, 1);
    },
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      environment.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      container.replaceChildren();
    },
  };
}

const stageElement = document.getElementById("laptopStage");
if (stageElement) window.zacharyLaptopStage = createLaptopStage(stageElement);
