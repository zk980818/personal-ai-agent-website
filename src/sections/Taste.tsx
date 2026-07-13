import { GitBranch, Infinity, Layers, ScanLine } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { tasteMoments } from "../content/site";

export default function Taste() {
  return (
    <section className="section taste-section" id="taste">
      <Reveal>
        <SectionHeader
          eyebrow="01 / Taste"
          title="这不是 AI 时间线，是我的觉醒切片。"
          body="行业事件负责发出信号，个人时刻负责留下判断。产品形态和工程范式两条暗线一起推进，直到 Loop 工程让系统开始自运转。"
        />
      </Reveal>

      <Reveal className="evolution-strip">
        <div>
          <Layers size={18} />
          <span>AI Chatbot</span>
          <span>Copilot</span>
          <span>AI IDE</span>
          <span>Workflow</span>
          <strong>Agent</strong>
        </div>
        <div>
          <GitBranch size={18} />
          <span>Prompt</span>
          <span>Context</span>
          <span>Harness</span>
          <strong>Loop</strong>
          <Infinity size={22} />
        </div>
      </Reveal>

      <div className="taste-timeline">
        {tasteMoments.map((moment, index) => (
          <Reveal key={`${moment.time}-${moment.product}`} delay={index * 0.04} className="taste-card">
            <div className="taste-time">
              <ScanLine size={18} />
              <strong>{moment.time}</strong>
            </div>
            <div className="taste-meta">
              <span>{moment.product}</span>
              <span>{moment.paradigm}</span>
            </div>
            <p className="taste-event">{moment.event}</p>
            <h3>{moment.awakening}</h3>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
