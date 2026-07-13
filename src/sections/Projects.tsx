import { ArrowRight, RadioTower, Workflow } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { projects } from "../content/site";

export default function Projects() {
  return (
    <section className="section echo-section" id="echo">
      <Reveal>
        <SectionHeader
          eyebrow="02 / Echo"
          title="行业发出声响，我用项目做出回响。"
          body="五个项目串成一条认知线：做 AI 产品的运营者，被 AI 搜索改变的人，用 AI 造工具的工程师，用 AI 管理知识的思考者，把 AI 方法论开源的布道者。"
        />
      </Reveal>

      <div className="echo-rail">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.05} className="echo-card">
            <div className="echo-signal">
              <RadioTower size={18} />
              <span>{project.year}</span>
              <strong>{project.signal}</strong>
            </div>
            <div className="echo-response">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{project.name}</h3>
              <p>{project.intro}</p>
            </div>
            <div className="project-system-card">
              <Workflow size={20} />
              <strong>{project.response}</strong>
              <p>{project.metric}</p>
            </div>
            <div className="echo-actions">
              <span>{project.reflection}</span>
              <Link aria-label={`查看 ${project.name}`} to={`/projects/${project.slug}`}>
                <ArrowRight size={20} />
              </Link>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="vibe-row">
        <span>Vibe Coding</span>
        <strong>snake-game</strong>
        <strong>sales-dashboard</strong>
        <strong>smart-screen-demo</strong>
        <span>不是项目，是日常。</span>
      </Reveal>
    </section>
  );
}
