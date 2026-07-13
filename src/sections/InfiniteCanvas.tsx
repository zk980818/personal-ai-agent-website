import { useRef, useState } from "react";
import { Orbit, Play, RefreshCw, Route, Sparkles } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { canvasNodes, canvasPrinciples, methodChain, worldviewLayers } from "../content/site";

export default function InfiniteCanvas() {
  const [opened, setOpened] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const openCanvas = () => {
    setOpened(true);
    window.setTimeout(() => contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  };

  return (
    <section className={`section canvas-section ${opened ? "is-opened" : ""}`} id="canvas">
      <Reveal>
        <SectionHeader
          eyebrow="03 / Infinite Canvas"
          title="无限画布。"
          body="理论与实践在同一个网站上闭环。点击入口，进入这套知识网络。"
        />
      </Reveal>

      <Reveal className="canvas-gateway">
        <button className="touch-portal" type="button" onClick={openCanvas} aria-expanded={opened}>
          <div className="portal-stars" />
          <div className="wire-hand" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="human-hand" aria-hidden="true">
            <span />
          </div>
          <div className="portal-play">
            <Play size={22} fill="currentColor" />
          </div>
          <div className="portal-caption">
            <span>interaction 05</span>
            <strong>Touch the knowledge field</strong>
          </div>
        </button>
      </Reveal>

      <div ref={contentRef} className="canvas-unlocked-content">
        {opened ? (
          <Reveal className="canvas-open-note">
            <span>Canvas unlocked</span>
            <p>图谱是主角，文字只是读图指南。</p>
          </Reveal>
        ) : null}

        <Reveal className="canvas-board">
          <div className="graph-lines" />
          {canvasNodes.map((node) => (
            <button
              key={node.label}
              type="button"
              className={`knowledge-node is-${node.size}`}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              {node.label}
            </button>
          ))}
          <div className="canvas-guide">
            <Route size={18} />
            <span>Vibe Coding → SDD → Harness Engineering → EDD</span>
          </div>
        </Reveal>

        <Reveal className="method-chain">
          {methodChain.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </Reveal>

        <div className="worldview-grid">
          {worldviewLayers.map((layer, index) => (
            <Reveal key={layer.name} delay={index * 0.06} className="worldview-card">
              <span>0{index + 1}</span>
              <Orbit size={22} />
              <h3>{layer.name}</h3>
              <strong>{layer.title}</strong>
              <p>{layer.body}</p>
            </Reveal>
          ))}
        </div>

        <div className="principle-grid">
          {canvasPrinciples.map((principle) => (
            <Reveal key={principle.name} className="principle-card">
              <span>{principle.root}</span>
              <h3>{principle.name}</h3>
              <p>{principle.map}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="loop-principle">
          <Sparkles size={20} />
          <p>最悲观的时刻，往往是最接近真实价值的时刻。</p>
          <RefreshCw size={20} />
        </Reveal>
      </div>
    </section>
  );
}
