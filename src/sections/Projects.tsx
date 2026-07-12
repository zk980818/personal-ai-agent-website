import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import AssetPlaceholder from "../components/AssetPlaceholder";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { projects } from "../content/site";

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <Reveal>
        <SectionHeader
          eyebrow="04 / Projects"
          title="用项目证明能力，而不是只证明观点。"
          body="当前项目为结构化占位，补充真实资料后可直接变成作品集与详情页。"
        />
      </Reveal>
      <div className="featured-project">
        <Reveal className="featured-copy">
          <p className="eyebrow">精选项目</p>
          <h3>{projects[0].name}</h3>
          <p>{projects[0].intro}</p>
          <Link className="text-link" to={`/projects/${projects[0].slug}`}>
            查看详情
            <ArrowRight size={18} />
          </Link>
        </Reveal>
        <Reveal className="featured-media">
          <AssetPlaceholder label={projects[0].cover} />
        </Reveal>
      </div>
      <div className="project-list">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.06} className="project-row">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{project.name}</h3>
              <p>{project.intro}</p>
            </div>
            <Link aria-label={`查看 ${project.name}`} to={`/projects/${project.slug}`}>
              <ArrowRight size={20} />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
