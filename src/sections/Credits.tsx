import { Clapperboard, TerminalSquare } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { credits } from "../content/site";

export default function Credits() {
  return (
    <section className="section credits-section" id="credits">
      <Reveal>
        <SectionHeader
          eyebrow="04 / Credits"
          title="Everything used to build this."
          body="谢幕不是工具清单，而是这套 AI-native 工作方式的片尾字幕。所有工具都只是演员，真正的导演是判断。"
        />
      </Reveal>

      <Reveal className="credits-roll" aria-label="工具片尾字幕">
        {credits.map((item) => (
          <div className="credit-line" key={item.group}>
            <strong>{item.group}</strong>
            <div>
              {item.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </div>
        ))}
      </Reveal>

      <Reveal className="final-terminal">
        <div className="window-bar">
          <span />
          <span />
          <span />
          <strong>zachary@credits ~ zsh</strong>
        </div>
        <p>
          <TerminalSquare size={16} /> $ cat epilogue.md
        </p>
        <h3>这个网站已有 49+ 条知识节点，100+ 次链接，上次更新于 2026.07。</h3>
        <p>
          <Clapperboard size={16} /> Built with AI & taste. Still evolving.
        </p>
      </Reveal>
    </section>
  );
}
