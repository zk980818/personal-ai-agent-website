import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { buildFramework } from "../content/site";

export default function BuildFramework() {
  return (
    <section className="section build-section" id="build-framework">
      <Reveal>
        <SectionHeader
          eyebrow="03 / Build"
          title="一套从取景到表达的 Build 框架。"
          body="它把第一性原理、系统论、控制论、商业嗅觉和审美判断放在同一张工作台上。"
        />
      </Reveal>
      <div className="build-rail">
        {buildFramework.map((stage, index) => (
          <Reveal key={stage.title} delay={index * 0.05} className="build-stage">
            <span className="stage-index">{String(index + 1).padStart(2, "0")}</span>
            <h3>{stage.title}</h3>
            <p>{stage.note}</p>
            <div>
              {stage.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
