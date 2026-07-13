import { useScrollReveal } from '../hooks/useScrollReveal'
import { useRipple } from '../hooks/useRipple'

export default function DifferentSection() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>({ threshold: 0.1 })
  const ripple = useRipple()

  return (
    <section id="different" className="py-[120px] bg-paper">
      <div className="container-width">
        <div className="font-mono text-[13px] text-ink-faint tracking-widest uppercase mb-5">不同</div>
        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.15] tracking-tight mb-15 text-ink text-balance">
          <span data-split-text>其他人用 AI 做事。我用 AI 重新定义做事的方式。</span>
        </h2>

        <div ref={ref} className="space-y-4 max-w-[680px] mx-auto">
          {[
            { q: '别人积累 Prompt', a: '你积累方法论', desc: 'Prompt 是一次性的，方法才可复用。把隐性经验显性化、把个人方法论系统化、把碎片知识资产化。' },
            { q: '别人用 AI 做执行', a: '你用 AI 做决策', desc: '执行是 Copilot 模式，决策是 Agent 模式。前者是人类指挥 AI，后者是 AI 自主闭环。' },
            { q: '别人做工具', a: '你做系统', desc: '工具解决单点问题，系统解决全局问题。一个活一个技能管，不重叠不空白——MECE 原则。' },
            { q: '别人做项目', a: '你做资产', desc: '项目结束就归档，资产持续产生价值。Skill 和知识库就是你的资产。' },
            { q: '别人手动进化', a: '你 Cron 自动进化', desc: '手动进化靠意志力，Cron 进化靠系统。第一次发现需求手动做，第二次就该自动完成。' },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-paper-2 border border-black/8 rounded-2xl p-6 transition-all hover:border-black/15 hover:-translate-y-0.5 ripple-container glass-hover"
              onMouseDown={ripple}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: `${i * 100}ms`,
              }}
            >
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="text-sm text-ink-lighter line-through opacity-60">{item.q}</span>
                <span className="text-ink-light">→</span>
                <span className="text-lg font-bold text-ink">{item.a}</span>
              </div>
              <p className="text-[13px] text-ink-light leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
