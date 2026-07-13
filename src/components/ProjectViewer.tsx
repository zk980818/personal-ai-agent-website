import { useState, useRef, useCallback, useEffect } from 'react'
import { projects } from '../data/siteData'
import type { Project } from '../data/siteData'
import { useRipple } from '../hooks/useRipple'
import { useScrollReveal } from '../hooks/useScrollReveal'
import ScratchReveal from './ScratchReveal'

function ProjectSlide({ project, index }: { project: Project; index: number }) {
  const ripple = useRipple()
  const { ref, visible } = useScrollReveal<HTMLDivElement>({ threshold: 0.1 })

  return (
    <div ref={ref} className="project-slide flex-[0_0_100%] scroll-snap-align-start scroll-snap-stop-always p-10 relative border-r border-black/8 last:border-r-0" style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.8s' }}>
      <div className="absolute top-5 right-6 font-mono text-sm font-bold text-ink-faint tracking-wider">CH {String(index + 1).padStart(2, '0')} / 05</div>
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-black/8">
        <span className="text-[11px] font-mono text-ink-faint tracking-wider uppercase">{project.title}</span>
        <span className="flex-1 h-px bg-gradient-to-r from-ink-faint to-transparent" />
      </div>

      <div className="project-block">
        {/* 双轨 */}
        <div className="grid grid-cols-[1fr_50px_1fr] items-center mb-8">
          <div className="p-3.5 px-5 rounded-xl bg-paper-3 border border-black/8 text-right">
            <span className="block font-mono text-[11px] text-ink-faint">{project.dualTrack.topTime}</span>
            <span className="text-sm font-medium text-ink-light">{project.dualTrack.topEvent}</span>
          </div>
          <div className="flex flex-col items-center h-[50px] justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-ink shadow-[0_0_8px_rgba(10,10,15,0.12)]" />
            <span className="w-0.5 h-4 bg-ink opacity-30" />
            <span className="w-2.5 h-2.5 rounded-full bg-ink-light" />
          </div>
          <div className="p-3.5 px-5 rounded-xl bg-ink/6 border border-ink/20 text-left">
            <span className="block font-mono text-[11px] text-ink">{project.dualTrack.bottomTime}</span>
            <span className="text-sm font-semibold text-ink">{project.dualTrack.bottomEvent}</span>
          </div>
        </div>

        {/* 项目卡片 */}
        <div className="max-w-[720px] mx-auto">
          <div className="flex items-baseline gap-3.5 mb-2 flex-wrap">
            <span className="font-mono text-[13px] text-ink font-semibold">{project.num}</span>
            <h3 className="text-[1.8rem] font-extrabold text-ink tracking-tight">{project.title}</h3>
            <span className="text-[15px] text-ink-lighter">{project.sub}</span>
          </div>
          <div className="flex gap-3.5 flex-wrap mb-7 text-xs text-ink-faint">
            {project.meta.map((m, i) => (
              <span key={i} className="relative pr-3.5">
                {m}
                {i < project.meta.length - 1 && <span className="absolute right-0">·</span>}
              </span>
            ))}
          </div>

          {/* iMessage 对话 */}
          <div className="max-w-[460px] mx-auto mb-8 p-5 bg-paper-3 rounded-2xl flex flex-col gap-1.5">
            {project.messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[80%] px-3.5 py-2.5 rounded-[18px] text-sm leading-relaxed transition-all duration-400 ${msg.type === 'sent' ? 'self-end bg-ink text-white rounded-br-sm' : 'self-start bg-white text-ink rounded-bl-sm shadow-sm'}`}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'scale(1)' : 'scale(0.8)',
                  transitionDelay: `${i * 350}ms`,
                }}
              >
                <p>{msg.text}</p>
                <span className="block text-[10px] mt-1 opacity-50 font-mono">{msg.time}</span>
              </div>
            ))}
          </div>

          {/* 知识卡 */}
          <div className="bg-paper-2 border border-black/8 rounded-3xl p-7 relative overflow-hidden ripple-container glass-hover" onMouseDown={ripple}>
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-ink via-ink-light to-ink-faint" />

            {project.num === '01' && <OpenFlowKC />}
            {project.num === '02' && <GEOKC />}
            {project.num === '03' && <AdFlowKC />}
            {project.num === '04' && <AhaWikiKC />}
            {project.num === '05' && <ZacharyKC />}
          </div>
        </div>
      </div>
    </div>
  )
}

function KCLabel({ children }: { children: React.ReactNode }) {
  return <div className="font-mono text-[11px] uppercase tracking-wider text-ink font-semibold mb-5">{children}</div>
}

function KCDarkLine({ children }: { children: React.ReactNode }) {
  return <div className="text-[11px] text-ink-faint font-mono pt-3.5 border-t border-black/8 opacity-60">{children}</div>
}

function OpenFlowKC() {
  return (
    <>
      <KCLabel>知识卡 — OpenFlow 运营三洞察</KCLabel>
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[{ n: '10万+', l: '注册用户' }, { n: '39', l: '运营社群' }, { n: '46', l: '知识库文章' }].map((s, i) => (
          <div key={i} className="text-center py-4 px-2 bg-white rounded-xl border border-black/4">
            <div className="text-2xl font-extrabold text-ink">{s.n}</div>
            <div className="text-[11px] text-ink-lighter mt-0.5">{s.l}</div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2.5 mb-4">
        <div className="text-[13px] text-ink-light leading-relaxed">→ 小红书内容获客：AI 绘画教程 + 作品展示 + 痛点场景，自然流量冷启动</div>
        <div className="text-[13px] text-ink-light leading-relaxed">→ 39 个社群分城市运营：地域归属感 + 本地化玩法，留存率远超泛社群</div>
        <div className="text-[13px] text-ink-light leading-relaxed">→ MVP → PMF 关键迭代：从「AI 画图工具」到「AI 创作社区」的定位跃迁</div>
      </div>
      <ScratchReveal>歸藏 → AI 自媒体头部博主 · 忠炜 → 光年 PM · 小灰 → 全栈创业。他们后来去了哪，本身就是一个故事。</ScratchReveal>
      <KCDarkLine>AGENTS.md 规则映射：概念 → 原型 → 评估（前半段）</KCDarkLine>
    </>
  )
}

function GEOKC() {
  return (
    <>
      <KCLabel>知识卡 — GEO 三层架构</KCLabel>
      <div className="flex flex-col items-center gap-1 mb-5">
        {[
          { name: 'NoCode 做壳', desc: '零代码搭建前端交互界面，用户操作入口' },
          { name: 'CatX Agent 做核', desc: '多 Agent 编排引擎：1 总控 + 7 Sub Agent' },
          { name: 'CatDesk 做手', desc: '桌面端 Agent，执行实际操作' },
        ].map((layer, i) => (
          <div key={i} className="w-full max-w-[340px] px-5 py-3.5 bg-white border border-ink/20 rounded-xl text-center">
            <div className="text-[15px] font-semibold text-ink mb-0.5">{layer.name}</div>
            <div className="text-xs text-ink-lighter">{layer.desc}</div>
          </div>
        )).flatMap((el, i, arr) => i < arr.length - 1 ? [el, <div key={`a${i}`} className="text-ink text-base">↓</div>] : [el])}
      </div>
      <div className="mb-3 p-3.5 bg-ink/3 rounded-xl border border-black/8">
        <div className="text-[11px] font-semibold text-ink mb-1 font-mono">GEO Score</div>
        <div className="text-[13px] text-ink-light font-mono leading-relaxed">提及率×40% + 首位率×25% + 情感×20% + 引用深度×15%</div>
      </div>
      <div className="mb-3 p-3.5 bg-ink/3 rounded-xl border border-black/8">
        <div className="text-[11px] font-semibold text-ink mb-1 font-mono">AIRA 模型</div>
        <div className="text-[13px] text-ink-light font-mono leading-relaxed">Arousal（需求唤起）→ Inquiry（AI 询问）→ Reception（信任接受）→ Action（行动转化）</div>
      </div>
      <KCDarkLine>AGENTS.md 规则映射：概念→原型→评估→编码→定时→监控 全流程闭环</KCDarkLine>
    </>
  )
}

function AdFlowKC() {
  return (
    <>
      <KCLabel>知识卡 — AdFlow 状态机架构</KCLabel>
      <div className="flex items-center gap-1.5 flex-wrap mb-4 p-4 bg-white rounded-xl">
        <div className="px-3 py-1.5 bg-paper-2 border border-black/8 rounded-lg text-[11px] font-medium text-ink-light whitespace-nowrap">Brief 解析</div>
        <span className="text-ink text-xs">→</span>
        <div className="px-1.5 py-1.5">
          <div className="flex flex-col gap-0.5">
            {['人群 Agent', '渠道 Agent', '竞品 Agent', '节奏 Agent'].map((a, i) => (
              <div key={i} className="px-2 py-0.5 bg-paper-2 border border-black/8 rounded text-[10px] text-ink-lighter text-center whitespace-nowrap">{a}</div>
            ))}
          </div>
        </div>
        <span className="text-ink text-xs">→</span>
        <div className="px-3 py-1.5 bg-ink/6 border border-ink text-ink rounded-lg text-[11px] font-medium whitespace-nowrap">HITL 审批</div>
        <span className="text-ink text-xs">→</span>
        <div className="px-3 py-1.5 bg-paper-2 border border-black/8 rounded-lg text-[11px] font-medium text-ink-light whitespace-nowrap">素材生成</div>
        <span className="text-ink text-xs">→</span>
        <div className="px-3 py-1.5 bg-paper-2 border border-black/8 rounded-lg text-[11px] font-medium text-ink-light whitespace-nowrap">资源打包</div>
        <span className="text-ink text-xs">→</span>
        <div className="px-3 py-1.5 bg-paper-2 border border-black/8 rounded-lg text-[11px] font-medium text-ink-light whitespace-nowrap">结案报告</div>
      </div>
      <div className="p-3.5 bg-white rounded-xl text-[13px] text-ink-light leading-relaxed mb-4">
        <strong className="text-ink">设计哲学：</strong>Compound AI System 思想（多组件协同、各自可替换）；按任务特性配置参数；在高风险节点保留人类决策权。
      </div>
      <KCDarkLine>AGENTS.md 规则映射：完整六步闭环（概念→原型→评估→编码→定时→监控）</KCDarkLine>
    </>
  )
}

function AhaWikiKC() {
  return (
    <>
      <KCLabel>知识卡 — Aha Wiki 四维架构</KCLabel>
      <div className="grid grid-cols-2 gap-2.5 mb-5">
        {[
          { axis: '空间维度', method: 'PARA', desc: 'Projects / Areas / Resources / Archives — 东西放哪' },
          { axis: '时间维度', method: 'CODE', desc: 'Capture / Organize / Distill / Express — 东西怎么流动' },
          { axis: 'AI 维度', method: 'LLM Wiki', desc: 'Karpathy 模式 — AI 怎么辅助' },
          { axis: '粒度维度', method: '原子笔记', desc: '一条笔记一个概念 — 笔记切多细' },
        ].map((dim, i) => (
          <div key={i} className="p-3.5 bg-white border border-black/8 rounded-xl">
            <div className="text-[10px] text-ink-lighter mb-0.5">{dim.axis}</div>
            <div className="text-[15px] font-bold text-ink mb-1">{dim.method}</div>
            <div className="text-[11px] text-ink-light leading-snug">{dim.desc}</div>
          </div>
        ))}
      </div>
      <div className="p-3.5 bg-white rounded-xl">
        <div className="text-[11px] font-semibold text-ink-lighter mb-2">知识温度模型</div>
        <div className="flex h-9 rounded-lg overflow-hidden">
          <div className="flex-1 flex items-center justify-center text-[10px] font-semibold text-white bg-temp-hot">Hot · 活跃</div>
          <div className="flex-1 flex items-center justify-center text-[10px] font-semibold text-white bg-temp-warm">Warm · 温热</div>
          <div className="flex-1 flex items-center justify-center text-[10px] font-semibold text-white bg-temp-cold">Cold · 冷却</div>
          <div className="flex-1 flex items-center justify-center text-[10px] font-semibold text-white bg-temp-dead">Dead · 归档</div>
        </div>
      </div>
      <KCDarkLine>AGENTS.md 规则映射：第二次就该自动完成（Cron 自动进化）</KCDarkLine>
    </>
  )
}

function ZacharyKC() {
  return (
    <>
      <KCLabel>知识卡 — Zachary 开源项目</KCLabel>
      <div className="grid grid-cols-1 gap-3 mb-4">
        {[
          { name: 'adflow', desc: '广告全链路 AI Agent 系统 · Python', stars: '2', tags: ['LangGraph', 'HITL', 'Compound AI'] },
          { name: 'devon-cat', desc: '爱宠 vibecoding · TypeScript', stars: '0', tags: ['Vibe Coding', '宠物', 'AI 交互'] },
          { name: 'personal-ai-agent-website', desc: '个人 AI Agent 网站 · TypeScript', stars: '0', tags: ['React', 'GSAP', 'D3.js'] },
        ].map((repo, i) => (
          <a key={i} href={`https://github.com/zk980818/${repo.name}`} target="_blank" rel="noopener noreferrer" className="block p-4 bg-white border border-black/8 rounded-xl transition-all hover:border-black/15 hover:-translate-y-0.5 ripple-container glass-hover">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="font-mono text-[13px] font-semibold text-ink">{repo.name}</span>
              <span className="text-[10px] text-ink-faint font-mono">★ {repo.stars}</span>
            </div>
            <div className="text-xs text-ink-lighter mb-2.5">{repo.desc}</div>
            <div className="flex flex-wrap gap-1.5">
              {repo.tags.map((t, j) => (
                <span key={j} className="text-[10px] px-1.5 py-0.5 bg-ink/6 text-ink rounded-full font-mono">{t}</span>
              ))}
            </div>
          </a>
        ))}
      </div>
      <div className="p-3.5 bg-white rounded-xl text-[13px] text-ink-light leading-relaxed mb-4">
        <strong className="text-ink">GitHub 主页：</strong>
        <a href="https://github.com/zk980818" target="_blank" rel="noopener noreferrer" className="text-ink font-mono underline decoration-dotted hover:text-ink-light">github.com/zk980818</a>
      </div>
      <KCDarkLine>AGENTS.md 规则映射：MECE 原则（一个活一个技能管，不重叠不空白）</KCDarkLine>
    </>
  )
}

export default function ProjectViewer() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [currentSlide, setCurrentSlide] = useState(0)
  const totalSlides = projects.length

  const updateNav = useCallback((index: number) => {
    setCurrentSlide(Math.max(0, Math.min(index, totalSlides - 1)))
  }, [totalSlides])

  const goToSlide = useCallback((index: number) => {
    const track = trackRef.current
    if (!track) return
    const newIndex = Math.max(0, Math.min(index, totalSlides - 1))
    const slideWidth = track.children[0]?.clientWidth || track.clientWidth
    track.scrollTo({ left: slideWidth * newIndex, behavior: 'smooth' })
    updateNav(newIndex)
  }, [totalSlides, updateNav])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    let scrollTimer: ReturnType<typeof setTimeout>
    const onScroll = () => {
      clearTimeout(scrollTimer)
      scrollTimer = setTimeout(() => {
        const slideWidth = track.children[0]?.clientWidth || track.clientWidth
        const newSlide = Math.round(track.scrollLeft / slideWidth)
        updateNav(newSlide)
      }, 100)
    }
    track.addEventListener('scroll', onScroll, { passive: true })

    const onKey = (e: KeyboardEvent) => {
      const rect = track.getBoundingClientRect()
      if (rect.top > window.innerHeight || rect.bottom < 0) return
      if (e.key === 'ArrowLeft') { e.preventDefault(); goToSlide(currentSlide - 1) }
      else if (e.key === 'ArrowRight') { e.preventDefault(); goToSlide(currentSlide + 1) }
    }
    document.addEventListener('keydown', onKey)

    return () => {
      track.removeEventListener('scroll', onScroll)
      document.removeEventListener('keydown', onKey)
    }
  }, [currentSlide, goToSlide, updateNav])

  return (
    <div className="relative mt-10">
      <div className="border-2 border-black/8 rounded-3xl overflow-hidden bg-paper-2 shadow-[0_8px_40px_rgba(0,0,0,0.04)]">
        <div ref={trackRef} className="pv-track flex overflow-x-auto scroll-smooth" style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}>
          {projects.map((project, i) => (
            <ProjectSlide key={i} project={project} index={i} />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 mt-5">
        {Array.from({ length: totalSlides }).map((_, i) => (
          <button
            key={i}
            className={`rounded-full border border-black/8 cursor-pointer transition-all ${i === currentSlide ? 'w-7 bg-ink' : 'w-2 h-2 bg-black/8'}`}
            style={{ height: '8px' }}
            onClick={() => goToSlide(i)}
            aria-label={`频道 ${i + 1}`}
          />
        ))}
        <div className="flex gap-2 ml-4">
          <button
            className="w-9 h-9 rounded-full border border-black/8 bg-paper flex items-center justify-center text-base text-ink-lighter transition-all hover:bg-ink hover:text-white hover:border-ink disabled:opacity-30 disabled:cursor-not-allowed"
            onClick={() => goToSlide(currentSlide - 1)}
            disabled={currentSlide === 0}
            aria-label="上一个"
          >‹</button>
          <button
            className="w-9 h-9 rounded-full border border-black/8 bg-paper flex items-center justify-center text-base text-ink-lighter transition-all hover:bg-ink hover:text-white hover:border-ink disabled:opacity-30 disabled:cursor-not-allowed"
            onClick={() => goToSlide(currentSlide + 1)}
            disabled={currentSlide === totalSlides - 1}
            aria-label="下一个"
          >›</button>
        </div>
      </div>
    </div>
  )
}
