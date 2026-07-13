import { useEffect, useMemo, useState } from "react";
import { projects, siteProfile } from "../content/site";
import { setPageTitle } from "../utils/seo";

type Page = "home" | "works" | "system";

const commandLines = [
  { kind: "cmd", text: "$ whoami" },
  { kind: "out", text: "> Zachary" },
  { kind: "space", text: "" },
  { kind: "cmd", text: "$ cat about.md" },
  { kind: "out", text: "> AI-native System Builder" },
  { kind: "out", text: "  GEO / Agent workflow / Knowledge OS" },
  { kind: "out", text: "  用 AI 把方法论、项目和知识系统编排成一个人也能运转的小团队" },
  { kind: "space", text: "" },
  { kind: "cmd", text: "$ echo \"1 person + AI = 1 team\"" },
  { kind: "gold", text: "> 1 person + AI = 1 team" },
  { kind: "space", text: "" },
  { kind: "cmd", text: "$ open zachary-os.app" },
  { kind: "out", text: "> launching..." },
  { kind: "out", text: "[████████████] 100%" }
];

const navItems: Array<{ id: Page; num: string; label: string }> = [
  { id: "home", num: "01", label: "主页" },
  { id: "works", num: "02", label: "作品集" },
  { id: "system", num: "03", label: "我的OS" }
];

const desktopIcons = [
  "GEO Score",
  "AdFlow",
  "Aha Wiki",
  "Open Skills",
  "AGENTS.md",
  "AIRA Model",
  "Prompt Library",
  "Knowledge Cron",
  "Work With Me",
  "Build Logs",
  "Vibe Lab",
  "Credits"
];

const capabilityColumns = [
  {
    title: "RESEARCH & THINK",
    items: [
      ["GEO 诊断", "把提及率、首位率、情感和引用深度变成可度量优化工作流"],
      ["AI 搜索研究", "围绕品牌如何被 AI 推荐、引用和信任做系统拆解"],
      ["问题建模", "先把问题写清楚，再让 Agent 执行和验证"]
    ]
  },
  {
    title: "CREATE & BUILD",
    items: [
      ["AdFlow", "Brief 进来，策略包、版位素材、PPT 和排期表出去"],
      ["Vibe Coding", "用 Codex / Cursor 快速搭原型，把想法压成可运行页面"],
      ["Skill 资产", "不堆 prompt，把方法沉淀为可复用、可维护的 AI 技能"]
    ]
  },
  {
    title: "ANALYZE & OPERATE",
    items: [
      ["知识系统", "Markdown + wikilink + frontmatter + Cron，让知识持续进化"],
      ["多 Agent 编排", "总控 + 子 Agent + Skills，把复杂工作拆成稳定链路"],
      ["复盘闭环", "每次项目都留下指标、判断和下一轮可执行动作"]
    ]
  }
];

const workCards = [
  {
    dim: "dim_01",
    title: "AI 产品与增长",
    body: "从 OpenFlow 到 GEO，把 AI 产品的冷启动、内容获客和推荐机制沉淀成方法。",
    links: ["OpenFlow：10 万+ 注册用户", "GEO：AIRA + GEO Score", "AI 搜索策略手册"]
  },
  {
    dim: "dim_02",
    title: "Agent 系统",
    body: "把广告、知识、内容和运营流程拆成可以被 Agent 编排、监督和复用的系统。",
    links: ["AdFlow：LangGraph 多 Agent", "GEO：1 总控 + 7 Sub Agent", "Aha Wiki：知识温度模型"]
  },
  {
    dim: "dim_03",
    title: "知识与方法论",
    body: "把个人思考从灵感保存升级成自动索引、周期进化、可调用的知识操作系统。",
    links: ["49+ 原子笔记", "open-skills / open-prompts", "Harness → Loop 工程"]
  },
  {
    dim: "dim_04",
    title: "正在生成",
    body: "网站、工具、Agent、方法论都还在迭代。下一版会补上真实截图、视频和案例链接。",
    links: ["个人项目截图", "GitHub Demo", "公开文章与教程"]
  }
];

const systemNodes = [
  { label: "GEO", x: 18, y: 26 },
  { label: "AIRA", x: 42, y: 18 },
  { label: "AdFlow", x: 68, y: 32 },
  { label: "Aha Wiki", x: 26, y: 58 },
  { label: "Skills", x: 54, y: 62 },
  { label: "Loop", x: 78, y: 70 }
];

function Intro({ onLaunch }: { onLaunch: () => void }) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Enter") onLaunch();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onLaunch]);

  return (
    <section className="intro-screen" onClick={onLaunch}>
      <div className="macbook-wrapper">
        <div className="macbook-screen-bezel">
          <div className="macbook-notch" />
          <div className="macbook-screen">
            <div className="terminal">
              <div className="terminal-titlebar">
                <span className="terminal-dot red" />
                <span className="terminal-dot yellow" />
                <span className="terminal-dot green" />
                <span className="terminal-title">zachary@universe ~ zsh</span>
              </div>
              {commandLines.map((line, index) => (
                <p className={`term-line ${line.kind}`} style={{ animationDelay: `${index * 0.12}s` }} key={`${line.text}-${index}`}>
                  {line.text || "\u00a0"}
                </p>
              ))}
            </div>
          </div>
        </div>
        <div className="macbook-hinge" />
        <div className="macbook-base" />
        <div className="macbook-shadow" />
      </div>
      <button className="launch-cue" type="button">
        Press Enter to Launch
        <span>↓</span>
      </button>
    </section>
  );
}

function PillNav({ page, setPage, launched }: { page: Page; setPage: (page: Page) => void; launched: boolean }) {
  return (
    <nav className={`pill-nav ${launched ? "" : "hidden-during-intro"}`} aria-label="主导航">
      {navItems.map((item) => (
        <button className={page === item.id ? "active" : ""} key={item.id} type="button" onClick={() => setPage(item.id)}>
          <span>{item.num}</span>
          {item.label}
        </button>
      ))}
    </nav>
  );
}

function HomePage() {
  const [openIcon, setOpenIcon] = useState("GEO Score");
  const stars = useMemo(
    () =>
      Array.from({ length: 72 }, (_, index) => ({
        left: `${(index * 37) % 96}%`,
        top: `${(index * 53) % 88}%`,
        size: `${10 + (index % 5) * 3}px`,
        delay: `${(index % 9) * 0.22}s`
      })),
    []
  );

  return (
    <section className="desktop-page">
      <div className="desktop-menubar">
        <strong>zachary OS</strong>
        <span>About</span>
        <span>Values</span>
        <span>Now</span>
        <time>2026</time>
      </div>
      <div className="stars" aria-hidden="true">
        {stars.map((star, index) => (
          <span style={star} key={index}>✦</span>
        ))}
      </div>
      <img className="desktop-sticker" src="/assets/zachary-sticker.png" alt="Zachary OS sticker" />
      <div className="desktop-icons">
        {desktopIcons.map((icon, index) => (
          <button
            className="dicon"
            style={{ top: `${24 + (index % 6) * 90}px`, right: `${24 + Math.floor(index / 6) * 92}px` }}
            type="button"
            key={icon}
            onClick={() => setOpenIcon(icon)}
          >
            <span className={`dicon-art ${index % 3 === 0 ? "folder" : "file"}`} />
            <span>{icon}</span>
          </button>
        ))}
      </div>
      <div className="os-window">
        <div className="os-traffic">
          <span className="tl-close" />
          <span className="tl-min" />
          <span className="tl-max" />
        </div>
        <div className="os-body">
          <p className="window-kicker">open / {openIcon}</p>
          <h2>{openIcon}</h2>
          <p>
            这是 Zachary OS 里的一个工作节点。它不是装饰，而是把项目、方法论、知识和 Agent 工作流连接起来的入口。
          </p>
          <a href="#contact">Work With Me →</a>
        </div>
      </div>
      <ExitTerminal />
    </section>
  );
}

function WorksPage() {
  return (
    <section className="works-page">
      <header className="workflow-head">
        <h1>1 Person + AI = 1 Team</h1>
        <p>Zachary · AI-native System Builder · GEO / Agent / Knowledge OS</p>
      </header>
      <div className="capability-grid">
        {capabilityColumns.map((column) => (
          <article key={column.title}>
            <h2>{column.title}</h2>
            {column.items.map(([title, body]) => (
              <div className="capability-item" key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </article>
        ))}
      </div>
      <div className="shell-label">$ ls works/</div>
      <h2 className="section-heading">作品集</h2>
      <div className="works-grid">
        {workCards.map((card) => (
          <article className="work-card" key={card.dim}>
            <span>{card.dim}</span>
            <h3>{card.title}</h3>
            <p>{card.body}</p>
            <div className="work-links">
              {card.links.map((link) => (
                <a href={siteProfile.github} key={link}>{link}</a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function SystemPage() {
  return (
    <section className="system-page">
      <p>Scroll 缩放 · Drag 移动画布</p>
      <div className="system-board">
        {systemNodes.map((node, index) => (
          <button className="system-node" style={{ left: `${node.x}%`, top: `${node.y}%` }} key={node.label} type="button">
            <span>{String(index + 1).padStart(2, "0")}</span>
            {node.label}
          </button>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M18 26 C34 10, 52 12, 68 32 S72 64, 78 70" />
          <path d="M26 58 C36 40, 44 30, 42 18" />
          <path d="M26 58 C42 74, 58 76, 78 70" />
          <path d="M54 62 C58 48, 62 38, 68 32" />
        </svg>
      </div>
    </section>
  );
}

function ExitTerminal() {
  return (
    <footer className="exit-terminal" id="contact">
      <div className="terminal-titlebar">
        <span className="terminal-dot red" />
        <span className="terminal-dot yellow" />
        <span className="terminal-dot green" />
        <span className="terminal-title">zachary@contact ~ zsh</span>
      </div>
      <p><span>$</span> cat contact.md</p>
      <p>mail: <a href={`mailto:${siteProfile.email}`}>{siteProfile.email}</a></p>
      <p>github: <a href={siteProfile.github}>github.com/zk980818</a></p>
      <p>wechat: {siteProfile.wechat}</p>
      <p><span>$</span> fortune</p>
      <strong>第一次发现需求，第二次就该自动完成。</strong>
      <small>
        Adapted from Esther's hiesther.me under CC BY-NC 4.0. Original: hiesther.me / esthersjw/esther-website-1.
      </small>
    </footer>
  );
}

export default function App() {
  const [launched, setLaunched] = useState(false);
  const [page, setPage] = useState<Page>("home");

  useEffect(() => {
    setPageTitle("Zachary OS - 1 Person + AI = 1 Team");
  }, []);

  return (
    <>
      {!launched ? <Intro onLaunch={() => setLaunched(true)} /> : null}
      {launched ? (
        <main className="tab-shell">
          {page === "home" ? <HomePage /> : null}
          {page === "works" ? <WorksPage /> : null}
          {page === "system" ? <SystemPage /> : null}
        </main>
      ) : null}
      <PillNav page={page} setPage={setPage} launched={launched} />
    </>
  );
}
