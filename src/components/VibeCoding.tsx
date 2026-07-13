import { vibeCards } from '../data/siteData'
import { useScrollReveal } from '../hooks/useScrollReveal'

const vcGradients = [
  'linear-gradient(135deg, #0f3460, #16213e)',
  'linear-gradient(135deg, #2c5364, #0f2027)',
  'linear-gradient(135deg, #414345, #232526)',
  'linear-gradient(135deg, #1a1a2e, #0a0a0f)',
  'linear-gradient(135deg, #0f3460, #1a1a2e)',
]

export default function VibeCoding() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>({ threshold: 0.1 })

  return (
    <div ref={ref} className="mt-20 p-10 bg-gradient-to-br from-paper-2 to-paper-3 border border-black/8 rounded-3xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[3px] h-full bg-gradient-to-b from-ink to-ink-lighter" />
      <div className="flex items-baseline gap-4 mb-7 flex-wrap">
        <h3 className="text-[22px] font-bold text-ink tracking-tight">Vibe Coding 散点</h3>
        <span className="text-[11px] font-medium text-ink-lighter px-3 py-1 bg-paper border border-black/8 rounded-full font-mono">5 projects</span>
      </div>
      <p className="text-[13px] text-ink-lighter mb-6 leading-relaxed">不是「项目」，是日常。用 AI 对话写代码，快速验证想法，不追求完美，只追求「能跑」。</p>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-3">
        {vibeCards.map((card, i) => (
          <div
            key={i}
            className="vc-card bg-paper border border-black/8 rounded-2xl transition-all relative cursor-pointer overflow-hidden ripple-container glass-hover"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
              transitionDelay: `${i * 120}ms`,
            }}
          >
            {/* 渐变缩略条 */}
            <div className="h-[60px] relative overflow-hidden" style={{ background: vcGradients[i % vcGradients.length] }}>
              <div className="absolute inset-0 flex items-center justify-center text-2xl opacity-90">{card.icon}</div>
              <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.15) 100%)' }} />
            </div>
            <div className="p-4">
              <div className="font-mono text-[13px] font-semibold text-ink mb-1">{card.name}</div>
              <div className="text-[11px] text-ink-lighter leading-snug">{card.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
