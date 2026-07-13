type StickerStory = {
  id: string;
  title: string;
  meta: string;
  body: string;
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
  },
  {
    id: "meitu",
    title: "Meitu · AI Image",
    meta: "影像与生成式创作",
    body: "持续关注 AI 影像产品、创作工具与普通用户之间的连接方式。",
  },
  {
    id: "meituan",
    title: "Meituan · 2024 至今",
    meta: "商业化、增长与业务运营",
    body: "负责广告、权益、集团协同与线下供给项目，把业务目标转化为指标、机制与增长系统。",
  },
  {
    id: "openflow",
    title: "OpenFlow · 2023",
    meta: "AI 创业与产品化实践",
    body: "负责产品规划、内容体系与用户运营，服务 10 万+ 注册用户并建立 39 个社群。",
  },
  {
    id: "codex",
    title: "Codex · Builder Mode",
    meta: "Vibe Coding 与 Agent System",
    body: "使用 Codex 与 Claude Code，把产品想法快速变成可以运行、验证和持续迭代的系统。",
  },
  {
    id: "xiaotiao",
    title: "张小跳 · Xiaotiao",
    meta: "Life outside the system",
    body: "偶尔负责踩键盘、打断工作，以及提醒我系统之外还有真实生活。",
  },
];

const stageCss = `
.p25-root{position:absolute;inset:0;display:grid;place-items:center;perspective:1500px;overflow:hidden;isolation:isolate}
.p25-rig{position:relative;width:760px;height:600px;transform-style:preserve-3d;transform-origin:50% 46%;will-change:transform}
.p25-lid{position:absolute;left:30px;top:0;width:700px;height:410px;transform-origin:50% 100%;transform-style:preserve-3d;will-change:transform;z-index:4}
.p25-face{position:absolute;inset:0;border-radius:15px 15px 8px 8px;overflow:hidden;will-change:opacity;transition:box-shadow .2s ease}
.p25-back{background:#4b4c4f url('/space-gray-texture.png') center/cover;box-shadow:0 34px 70px rgba(10,11,13,.25),inset 0 0 0 1px rgba(255,255,255,.16)}
.p25-front{background:#202126;padding:11px;opacity:0;box-shadow:0 26px 64px rgba(10,11,13,.24),inset 0 0 0 1px rgba(255,255,255,.08)}
.p25-screen{position:relative;width:100%;height:100%;background:#2b7fd8;border-radius:7px;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.p25-screen::after{content:'';position:absolute;inset:0;background-image:url('/space-gray-texture.png');background-size:700px 410px;opacity:.035;pointer-events:none}
.p25-notch{position:absolute;left:50%;top:0;width:92px;height:13px;transform:translateX(-50%);background:#202126;border-radius:0 0 8px 8px;z-index:2}
.p25-logo{position:absolute;left:50%;top:50%;width:74px;height:74px;transform:translate(-50%,-50%);opacity:.3;filter:grayscale(1) brightness(.28);pointer-events:none}
.p25-sticker{position:absolute;border:5px solid #f4f4f2;border-radius:8px;padding:9px 15px;font:900 italic 20px/1 Arial,sans-serif;letter-spacing:0;color:#f6f6f4;background:#151619;box-shadow:0 8px 14px rgba(0,0,0,.22);cursor:pointer;transition:transform .18s ease,box-shadow .18s ease;white-space:nowrap}
.p25-sticker:hover{transform:translateY(-4px) rotate(var(--r)) scale(1.04);box-shadow:0 13px 20px rgba(0,0,0,.27)}
.p25-sticker.light{color:#17181a;background:#f3f3f0}
.p25-sticker.s-byte{left:70px;top:112px;--r:-5deg;transform:rotate(-5deg)}
.p25-sticker.s-meitu{right:68px;top:70px;--r:6deg;transform:rotate(6deg)}
.p25-sticker.s-meituan{right:65px;bottom:66px;--r:-4deg;transform:rotate(-4deg)}
.p25-sticker.s-openflow{left:58px;bottom:64px;--r:4deg;transform:rotate(4deg)}
.p25-sticker.s-codex{left:50%;bottom:30px;--r:-2deg;transform:translateX(-50%) rotate(-2deg)}
.p25-sticker.s-codex:hover{transform:translateX(-50%) translateY(-4px) rotate(-2deg) scale(1.04)}
.p25-cat{position:absolute;left:50%;top:34px;width:154px;height:126px;transform:translateX(-50%) rotate(-4deg);border:0;background:transparent;padding:0;filter:drop-shadow(0 8px 8px rgba(0,0,0,.2));cursor:pointer;transition:transform .18s ease}
.p25-cat:hover{transform:translateX(-50%) translateY(-5px) rotate(-2deg) scale(1.04)}
.p25-cat img{width:100%;height:100%;object-fit:contain;pointer-events:none}
.p25-hinges{position:absolute;left:66px;top:405px;width:628px;height:13px;display:flex;justify-content:space-between;z-index:5;pointer-events:none}
.p25-hinge{width:214px;height:13px;border-radius:6px;background:#17181b;box-shadow:inset 0 2px 0 rgba(255,255,255,.12)}
.p25-base{position:absolute;left:65px;top:410px;width:630px;height:270px;transform-origin:50% 0;transform-style:preserve-3d;border-radius:5px 5px 16px 16px;background:#4b4c4f url('/space-gray-texture.png') center/cover;box-shadow:0 32px 40px rgba(10,11,13,.22),inset 0 0 0 1px rgba(255,255,255,.13);overflow:hidden;will-change:transform,opacity;z-index:2}
.p25-deck{position:absolute;left:18px;top:12px;width:594px;height:238px;object-fit:fill;pointer-events:none}
.p25-front-edge{position:absolute;left:8%;right:8%;bottom:0;height:7px;border-radius:0 0 9px 9px;background:#2d2e31;box-shadow:inset 0 2px 0 rgba(255,255,255,.1)}
.p25-stage-shadow{position:absolute;width:680px;height:34px;border-radius:50%;background:rgba(12,13,16,.2);filter:blur(18px);transform:translateY(242px);will-change:opacity,transform;z-index:-1}
@media(max-width:768px){.p25-rig{transform-origin:50% 46%}.p25-sticker{border-width:6px}.p25-stage-shadow{width:600px}}
`;

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

function phase(value: number, start: number, end: number) {
  return clamp((value - start) / (end - start));
}

function ease(value: number) {
  return value * value * (3 - 2 * value);
}

function lerp(from: number, to: number, value: number) {
  return from + (to - from) * value;
}

function createDeckTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1520;
  canvas.height = 650;
  const context = canvas.getContext("2d");
  if (!context) return "";
  context.clearRect(0, 0, canvas.width, canvas.height);

  context.fillStyle = "#292a2d";
  for (const startX of [70, 1390]) {
    for (let x = 0; x < 6; x += 1) {
      for (let y = 0; y < 20; y += 1) {
        context.beginPath();
        context.arc(startX + x * 13, 54 + y * 15, 3.2, 0, Math.PI * 2);
        context.fill();
      }
    }
  }

  const labels = ["esc", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "del"];
  for (let row = 0; row < 5; row += 1) {
    for (let column = 0; column < 14; column += 1) {
      const x = 238 + column * 76;
      const y = 34 + row * 65;
      context.beginPath();
      context.roundRect(x, y, 66, 53, 8);
      context.fillStyle = "#121315";
      context.fill();
      context.strokeStyle = "#3a3b3e";
      context.lineWidth = 2;
      context.stroke();
      context.fillStyle = "#d7d7d5";
      context.font = "16px Arial, sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(row === 0 ? labels[column] : String.fromCharCode(65 + ((row - 1) * 14 + column) % 26), x + 33, y + 27);
    }
  }

  context.beginPath();
  context.roundRect(520, 390, 480, 205, 20);
  context.fillStyle = "rgba(70,71,74,.34)";
  context.fill();
  context.strokeStyle = "rgba(22,23,25,.48)";
  context.lineWidth = 4;
  context.stroke();
  return canvas.toDataURL("image/png");
}

function stickerMarkup(id: string, label: string, classes: string) {
  return `<button class="p25-sticker ${classes}" type="button" data-story="${id}">${label}</button>`;
}

export function createLaptopStage(container: HTMLElement): LaptopStage {
  const style = document.createElement("style");
  style.dataset.p25Laptop = "true";
  style.textContent = stageCss;
  document.head.appendChild(style);

  container.innerHTML = `
    <div class="p25-root">
      <div class="p25-stage-shadow"></div>
      <div class="p25-rig">
        <div class="p25-lid">
          <div class="p25-face p25-back">
            <img class="p25-logo" src="/zachary-mark.svg" alt="">
            ${stickerMarkup("bytedance", "ByteDance", "light s-byte")}
            ${stickerMarkup("meitu", "MEITU", "s-meitu")}
            ${stickerMarkup("meituan", "MEITUAN", "light s-meituan")}
            ${stickerMarkup("openflow", "OpenFlow", "s-openflow")}
            ${stickerMarkup("codex", "CODEX", "light s-codex")}
            <button class="p25-cat" type="button" data-story="xiaotiao" aria-label="张小跳">
              <img src="/zhang-xiaotiao.png" alt="">
            </button>
          </div>
          <div class="p25-face p25-front">
            <div class="p25-screen"><div class="p25-notch"></div></div>
          </div>
        </div>
        <div class="p25-hinges"><span class="p25-hinge"></span><span class="p25-hinge"></span></div>
        <div class="p25-base">
          <img class="p25-deck" alt="" src="${createDeckTexture()}">
          <div class="p25-front-edge"></div>
        </div>
      </div>
    </div>`;

  const rig = container.querySelector<HTMLElement>(".p25-rig")!;
  const lid = container.querySelector<HTMLElement>(".p25-lid")!;
  const back = container.querySelector<HTMLElement>(".p25-back")!;
  const front = container.querySelector<HTMLElement>(".p25-front")!;
  const base = container.querySelector<HTMLElement>(".p25-base")!;
  const hinges = container.querySelector<HTMLElement>(".p25-hinges")!;
  const shadow = container.querySelector<HTMLElement>(".p25-stage-shadow")!;
  const storyButtons = Array.from(container.querySelectorAll<HTMLElement>("[data-story]"));
  let targetProgress = 0;
  let currentProgress = 0;
  let frame = 0;
  let viewportScale = 1;
  let terminalViewportScale = 1;

  const openStory = (event: Event) => {
    const id = (event.currentTarget as HTMLElement).dataset.story;
    const story = stories.find((item) => item.id === id);
    if (story) window.dispatchEvent(new CustomEvent("zachary-sticker-open", { detail: story }));
  };
  storyButtons.forEach((button) => button.addEventListener("click", openStory));

  const resize = () => {
    const width = container.clientWidth;
    viewportScale = width < 1100 ? Math.max(0.32, (width - 32) / 1050) : 1;
    terminalViewportScale = width <= 768 ? Math.min(0.5, (width - 18) / 700) : 1;
  };
  const observer = new ResizeObserver(resize);
  observer.observe(container);
  resize();

  function render() {
    currentProgress += (targetProgress - currentProgress) * 0.1;
    const unfold = ease(phase(currentProgress, 0.08, 0.62));
    const faceTurn = ease(phase(currentProgress, 0.38, 0.56));
    const enter = ease(phase(currentProgress, 0.58, 0.77));
    const responsiveScale = lerp(viewportScale, terminalViewportScale, enter);
    const scale = responsiveScale * lerp(1, 0.92, unfold) * lerp(1, 1.145, enter);
    const y = lerp(-150, -25, unfold) + lerp(0, 93, enter);
    const rotateZ = lerp(-5.5, 0, unfold);
    const rotateY = lerp(-9, 0, unfold);

    rig.style.transform = `translate3d(0,${y}px,0) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`;
    lid.style.transform = `rotateX(${lerp(-104, 0, unfold)}deg)`;
    back.style.opacity = String(1 - faceTurn);
    front.style.opacity = String(faceTurn);
    const baseAngle = lerp(76, 72, unfold) + enter * 8;
    const baseY = enter * 64;
    base.style.transform = `translateY(${baseY}px) rotateX(${baseAngle}deg)`;
    base.style.opacity = String(Math.max(0, 1 - enter));
    hinges.style.opacity = String(1 - enter * 0.9);
    shadow.style.opacity = String(lerp(0.34, 0.9, unfold) * (1 - enter));
    shadow.style.transform = `translateY(${lerp(218, 246, unfold) + enter * 55}px) scale(${lerp(0.78, 1, unfold)})`;
    storyButtons.forEach((button) => { button.style.pointerEvents = currentProgress < 0.24 ? "auto" : "none"; });
    frame = requestAnimationFrame(render);
  }
  render();

  return {
    setProgress(progress: number) {
      targetProgress = clamp(progress);
    },
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      storyButtons.forEach((button) => button.removeEventListener("click", openStory));
      style.remove();
      container.replaceChildren();
    },
  };
}

const stageElement = document.getElementById("laptopStage");
if (stageElement) window.zacharyLaptopStage = createLaptopStage(stageElement);
