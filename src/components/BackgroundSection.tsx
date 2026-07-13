import { useScrollReveal } from '../hooks/useScrollReveal'
import { useRipple } from '../hooks/useRipple'

export default function BackgroundSection() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>({ threshold: 0.1 })
  const ripple = useRipple()

  return (
    <section id="background" className="step-dark py-[120px] bg-ink text-paper">
      <div className="container-width">
        <div className="font-mono text-[13px] text-ink-lighter tracking-widest uppercase mb-5">背景</div>
        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.15] tracking-tight mb-15 text-paper">
          <span data-split-text>一个实验：如果人不写代码，AI 写，结果会怎样？</span>
        </h2>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-3.5 max-w-[760px] mx-auto">
          {[
            { tag: '起点', title: '品味', desc: '三年轻沉淀 · AI 浪潮每个切片 · 不做百科做日记', from: 'Parker 风格', to: '黑白灰单色系 · 极简 · 高质感' },
            { tag: '核心', title: '回响', desc: '5 个项目 · 5 个频道 · 像看电视一样翻', from: '原生 HTML', to: 'React + TypeScript + Tailwind' },
            { tag: '终点', title: '无限画布', desc: 'D3.js 知识星图 · 34 节点 · 可交互可拖拽', from: '随机散落', to: 'D3 Force Layout' },
          ].map((card, i) => (
            <div
              key={i}
              className="bg-ink-2 border border-white/8 rounded-2xl p-6 transition-all hover:border-white/20 hover:-translate-y-1 ripple-container glass-hover"
              onMouseDown={ripple}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(30px)',
                transitionDelay: `${i * 150}ms`,
              }}
            >
              <div className="text-[11px] font-mono text-ink-lighter mb-2 uppercase tracking-wide">{card.tag}</div>
              <div className="text-2xl font-bold text-paper mb-3">{card.title}</div>
              <div className="text-[13px] text-ink-faint leading-relaxed mb-4">{card.desc}</div>
              <div className="pt-3.5 border-t border-white/8 space-y-2.5">
                <div>
                  <div className="text-[10px] text-ink-lighter mb-0.5 uppercase font-mono">From</div>
                  <div className="text-[12px] text-ink-faint line-through opacity-60">{card.from}</div>
                </div>
                <div>
                  <div className="text-[10px] text-ink-lighter mb-0.5 uppercase font-mono">To</div>
                  <div className="text-[12px] text-paper font-semibold">{card.to}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-[clamp(1rem,2vw,1.2rem)] text-ink-faint leading-[1.8] max-w-[500px] mx-auto italic">
            答案就是这个网站。<br />
            全程 AI-native，人类只做品味决策。
          </p>
        </div>
      </div>
    </section>
  )
}
