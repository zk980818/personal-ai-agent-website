import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { timeline } from "../content/site";

export default function Timeline() {
  return (
    <section className="section timeline-section" id="timeline">
      <Reveal>
        <SectionHeader
          eyebrow="05 / Timeline"
          title="经历不是年份列表，而是能力如何一层层长出来。"
        />
      </Reveal>
      <div className="timeline">
        {timeline.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.05} className="timeline-item">
            <time>{item.period}</time>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
