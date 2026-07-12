import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { lifeItems } from "../content/site";

export default function Life() {
  return (
    <section className="section life-section" id="life">
      <Reveal>
        <SectionHeader
          eyebrow="07 / Life"
          title="真实感来自生活里的输入，而不只是工作里的产出。"
        />
      </Reveal>
      <Reveal className="life-strip">
        {lifeItems.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </Reveal>
    </section>
  );
}
