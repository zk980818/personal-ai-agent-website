import { credits } from '../data/siteData'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useRipple } from '../hooks/useRipple'
import ScratchReveal from './ScratchReveal'

export default function CurtainSection() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>({ threshold: 0.1 })
  const ripple = useRipple()

  return (
    <section id="curtain" className="curtain-sec py-[120px] bg-ink text-paper">
      <div className="container-width">
        <div className="font-mono text-[13px] text-ink-lighter tracking-widest uppercase mb-5">Step 4 — 谢幕</div>
        <h2 className="text-[clamp(2.5rem,6vw,4rem)] font-extrabold leading-[1.1] tracking-tight mb-6 text-paper text-balance">
          <span data-split-text>品味到此为止。生长不会停止。</span>
        </h2>
        <p className="text-[clamp(1rem,2vw,1.2rem)] text-ink-faint leading-[1.8] mb-20 max-w-[500px]">
          这个网站本身就是 Agent 闭环的产物——<br />从设计到内容到代码，全链路 AI-native。
        </p>

        {/* Credits */}
        <div ref={ref} className="mb-20">
          <div className="font-mono text-[11px] text-ink-lighter uppercase tracking-wider mb-6">Made with</div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {credits.map((credit, i) => (
              <div
                key={i}
                className="transition-all"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(15px)',
                  transitionDelay: `${i * 60}ms`,
                }}
              >
                <div className="text-[11px] text-ink-lighter font-mono uppercase mb-2">{credit.name}</div>
                <div className="flex flex-col gap-1">
                  {credit.items.map((item, j) => (
                    <span key={j} className="text-sm text-paper font-medium">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 最终刮刮乐 */}
        <div className="max-w-[600px] mx-auto mb-15">
          <div className="text-center mb-5">
            <div className="font-mono text-[11px] text-ink-lighter uppercase tracking-wider mb-2">最后一步</div>
            <h3 className="text-xl font-bold text-paper">撕开这层遮挡，看到真相</h3>
          </div>
          <ScratchReveal hintText="🔒 撕开看真相">
            <div className="text-center py-2">
              <p className="text-[15px] text-paper leading-relaxed mb-3 font-semibold">
                真相是：这个网站没有终点。
              </p>
              <p className="text-[13px] text-ink-faint leading-relaxed">
                每周 Cron 会自动更新知识星图，<br />
                每个项目都在持续进化，<br />
                每个概念都在与现实碰撞。<br /><br />
                你看到的不是完成态，<br />
                而是一个 <span className="text-paper font-semibold">还在生长的系统</span>。
              </p>
            </div>
          </ScratchReveal>
        </div>

        {/* 联系方式 */}
        <div className="text-center">
          <div className="font-mono text-[11px] text-ink-lighter uppercase tracking-wider mb-6">Get in touch</div>
          <div className="flex gap-4 justify-center flex-wrap">
            {[
              { label: 'Email', value: 'hi@ahawiki.dev', href: 'mailto:hi@ahawiki.dev' },
              { label: 'GitHub', value: 'github.com/zk980818', href: 'https://github.com/zk980818' },
              { label: 'X', value: '@zk980818', href: '#' },
            ].map((contact, i) => (
              <a
                key={i}
                href={contact.href}
                className="px-6 py-3 bg-ink-2 border border-white/8 rounded-full text-sm text-paper font-medium transition-all hover:border-white/20 hover:-translate-y-0.5 ripple-container glass-hover"
                onMouseDown={ripple}
              >
                <span className="text-ink-lighter text-[11px] font-mono uppercase mr-2">{contact.label}</span>
                {contact.value}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
