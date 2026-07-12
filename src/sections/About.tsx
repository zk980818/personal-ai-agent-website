import { aboutBlocks, siteProfile } from "../content/site";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";

export default function About() {
  return (
    <section className="section about" id="about">
      <Reveal>
        <SectionHeader
          eyebrow="01 / About"
          title="不是把 AI 放进简历，而是把判断、工具和交付放进同一条链路。"
          body="这部分用于回答：我是谁、我在做什么、我有什么独特之处。真实经历补齐后会替换当前占位叙事。"
        />
      </Reveal>
      <div className="about-layout">
        <Reveal className="portrait-panel">
          <div className="portrait-placeholder">
            <span>个人头像占位</span>
            <small>1200x1500 WebP</small>
          </div>
          <p>{siteProfile.oneLiner}</p>
        </Reveal>
        <div className="about-grid">
          {aboutBlocks.map((block, index) => (
            <Reveal key={block.title} delay={index * 0.05} className="about-item">
              <span>0{index + 1}</span>
              <h3>{block.title}</h3>
              <p>{block.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
