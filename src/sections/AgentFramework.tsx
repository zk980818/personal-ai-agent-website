import { Cpu, FileCode2, KeyRound, Network, RotateCcw, Waypoints } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { agentFramework } from "../content/site";

const icons = [Cpu, Network, FileCode2, RotateCcw];

export default function AgentFramework() {
  return (
    <section className="section agent-section" id="agent-framework">
      <Reveal>
        <SectionHeader
          eyebrow="02 / AI Framework"
          title="Agent 的核心不是智能幻觉，而是一个可控系统。"
          body="Prompt 负责意图，Context 负责事实，Harness 负责连接环境，Loop 负责持续变好。"
        />
      </Reveal>
      <div className="agent-map">
        {agentFramework.pillars.map((pillar, index) => {
          const Icon = icons[index];
          return (
            <Reveal key={pillar.name} delay={index * 0.06} className="pillar">
              <div className="pillar-icon">
                <Icon size={20} />
              </div>
              <p>{pillar.question}</p>
              <h3>{pillar.name}</h3>
              <span>{pillar.detail}</span>
            </Reveal>
          );
        })}
      </div>
      <Reveal className="system-diagram">
        <div className="diagram-core">
          <Waypoints size={30} />
          <strong>Agent Runtime</strong>
          <span>计划、调用、检查、记忆</span>
        </div>
        <div className="component-cloud">
          {agentFramework.components.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="diagram-rule">
          <KeyRound size={18} />
          <span>权限、沙箱和环境边界决定 Agent 能做什么，也决定它应该被信任到什么程度。</span>
        </div>
      </Reveal>
    </section>
  );
}
