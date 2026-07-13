import { timelineData } from '../data/siteData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useRipple } from '../hooks/useRipple'

export default function TasteSection() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>()
  const ripple = useRipple()

  return (
    <section id="taste" className="step-dark py-[120px] bg-ink text-paper">
      <div className="container-width">
        <div className="font-mono text-[13px] text-ink-lighter tracking-widest uppercase mb-5">Step 1 — 品味</div>
        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.15] tracking-tight mb-6 text-paper"><span data-split-text>首先，从 AI 浪潮中汲取养分。</span></h2>
        <p className="text-[clamp(1rem,2vw,1.2rem)] text-ink-lighter leading-[1.8] mb-15 max-w-[600px]">
          这不是百科式时间线，而是个人的「AI 觉醒时刻」切片。<br />
          每个切片配一个时间戳和一个技术概念，像日记条目一样。
        </p>

        {/* 演化轨道 */}
        <div className="mb-15 flex flex-col gap-4">
          <div className="px-6 py-4 bg-ink-2 border border-white/8 rounded-xl ripple-container glass-hover" onMouseDown={ripple} data-scale-in>
            <div className="text-xs font-semibold text-ink-lighter mb-2">产品形态演化</div>
            <div className="flex items-center gap-2 flex-wrap font-mono text-[13px] text-ink-lighter">
              <span>AI Chatbot</span><span className="text-ink opacity-50">→</span>
              <span>Copilot</span><span className="text-ink opacity-50">→</span>
              <span>AI IDE</span><span className="text-ink opacity-50">→</span>
              <span>AI Workflow</span><span className="text-ink opacity-50">→</span>
              <span className="text-ink-lighter font-semibold">AI Agent</span>
            </div>
          </div>
          <div className="px-6 py-4 bg-ink-2 border border-white/8 rounded-xl ripple-container glass-hover" onMouseDown={ripple} data-scale-in>
            <div className="text-xs font-semibold text-ink-lighter mb-2">工程范式跃迁</div>
            <div className="flex items-center gap-2 flex-wrap font-mono text-[13px] text-ink-lighter">
              <span>Prompt 工程</span><span className="text-ink opacity-50">→</span>
              <span>Context 工程</span><span className="text-ink opacity-50">→</span>
              <span>Harness 工程</span><span className="text-ink opacity-50">→</span>
              <span className="text-ink-lighter font-semibold">Loop 工程</span>
            </div>
          </div>
        </div>

        {/* 时间线 */}
        <div ref={ref} className="relative max-w-[800px]">
          <div className="absolute left-[100px] top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-ink to-transparent opacity-20" />

          {timelineData.map((card, i) => {
            const cardVisible = visible
            return (
              <div
                key={i}
                className="flex gap-8 mb-6 relative transition-all duration-600"
                style={{
                  opacity: cardVisible ? 1 : 0,
                  transform: cardVisible ? 'translateY(0)' : 'translateY(30px)',
                  transitionDelay: `${i * 80}ms`,
                }}
              >
                <div className="min-w-[80px] text-right pt-5">
                  <span className="block text-[28px] font-extrabold text-paper leading-none">{card.year}</span>
                  <span className="block text-xs text-ink-lighter mt-1 font-mono">{card.month}</span>
                </div>
                <div className="absolute left-[94px] top-7 w-3.5 h-3.5 bg-ink border-[3px] border-ink rounded-full z-10 transition-all hover:bg-ink hover:shadow-[0_0_16px_rgba(10,10,15,0.12)]" />
                <div
                  className="flex-1 bg-ink-2 border border-white/8 rounded-2xl px-6 py-5 transition-all hover:border-white/20 hover:bg-ink-3 ripple-container glass-hover"
                  onMouseDown={ripple}
                >
                  <div className="flex gap-2 mb-2.5">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full font-medium bg-ink/6 text-ink-lighter border border-ink/20">{card.tags.form}</span>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full font-medium bg-white/5 text-ink-lighter border border-white/8">{card.tags.paradigm}</span>
                  </div>
                  <h3 className="text-[17px] font-semibold text-paper mb-2 leading-snug">{card.event}</h3>
                  <p className="text-sm text-ink-faint leading-relaxed">{card.insight}</p>
                </div>
              </div>
            )
          })}

          {/* 无限节点 */}
          <div className="flex gap-8 mb-6 relative">
            <div className="min-w-[80px] text-right pt-5">
              <span className="text-[42px] font-extrabold text-ink leading-none">∞</span>
            </div>
            <div className="absolute left-[94px] top-7 w-3.5 h-3.5 bg-ink border-[3px] border-ink rounded-full z-10" />
            <div className="flex-1 border border-dashed border-ink/30 bg-ink/3 rounded-2xl px-6 py-5">
              <p className="text-[15px] italic text-ink-faint">{`未来不可预测，但值得期待。唯一确定的是：下一次觉醒，会比上一次更快。`}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
