import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { writings } from "../content/site";

export default function Writing() {
  return (
    <section className="section writing-section" id="writing">
      <Reveal>
        <SectionHeader
          eyebrow="06 / Writing"
          title="持续写作，用来校准判断。"
          body="文章支持后续持续增加，当前以主题占位展示内容节奏。"
        />
      </Reveal>
      <div className="writing-grid">
        {writings.map((writing, index) => (
          <Reveal key={writing.slug} delay={index * 0.05} className="writing-card">
            <span>{writing.tag}</span>
            <h3>{writing.title}</h3>
            <p>{writing.excerpt}</p>
            <Link to={`/writing/${writing.slug}`}>阅读全文</Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
