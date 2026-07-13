import { useScrollReveal } from '../hooks/useScrollReveal'
import { useRipple } from '../hooks/useRipple'
import KnowledgeGraph from './KnowledgeGraph'

export default function CanvasSection() {
  const { ref: kgRef, visible: kgVisible } = useScrollReveal<HTMLDivElement>({ threshold: 0.1 })
  const ripple = useRipple()

  const wvLayers = [
    {
      num: '01', name: '本体论', q: '世界是什么样的',
      concepts: [
        { name: '系统论', desc: '局部之和不等于整体，单个笔记无意义，在连接中才涌现知识' },
        { name: '信息熵', desc: '知识库价值在降熵，把碎片组织为低熵结构' },
        { name: '耗散结构', desc: '开放系统需持续输入输出，Cron 进化就是维持有序' },
        { name: '演化与突变', desc: '渐变积累到临界点发生质变——新概念连接两个无关领域' },
        { name: '能量守恒', desc: '注意力有限，知识温度模型做优先级分配' },
      ],
    },
    {
      num: '02', name: '认识论', q: '怎么认识世界',
      concepts: [
        { name: '建构主义', desc: '认知不是推理的产物，是交互的产物。每条笔记都是与现实碰撞后产生的' },
        { name: '贝叶斯定律', desc: '世界是概率分布，笔记随时间更新、连接、降级——贝叶斯更新在知识管理中的映射' },
        { name: '证伪原则', desc: 'cold→dead 降级就是知识被「证伪」后的自然淘汰' },
        { name: '奥卡姆剃刀', desc: '如无必要勿增实体——原子笔记原则就是认识论层面的剃刀' },
      ],
    },
    {
      num: '03', name: '方法论', q: '怎么行动',
      concepts: [
        { name: '降噪', root: '← 信息论（熵）', desc: '知识温度模型区分 hot/warm/cold/dead，做信号与噪声分离' },
        { name: '压强', root: '← 能量守恒', desc: '精力有限时聚焦 hot 节点，时间是最大的杠杆' },
        { name: '能动', root: '← 耗散结构 + 建构', desc: '不输出 = 封闭系统 = 熵增。Cron 进化不让你停下来' },
        { name: '闭环', root: '← 控制论 + 贝叶斯', desc: '每周知识进化 = 行动→反馈→迭代，没有反馈是开环系统' },
        { name: '鸿沟', root: '← 达克效应 / 跨越鸿沟', desc: '最悲观时刻往往最接近真实价值' },
      ],
    },
  ]

  const methodNodes = [
    { tag: '起点', name: 'Vibe Coding', desc: '凭直觉和 AI 对话写代码，快速验证想法' },
    { tag: '第一层跃迁', name: 'SDD', desc: 'Spec-Driven Development，先写 spec 再动手，13 步聚焦关键节点' },
    { tag: '核心公式', name: 'Harness Engineering', desc: 'Agent = Model + Harness，构建工程环境让 AI 变可靠', highlight: true },
    { tag: '终点', name: 'EDD', desc: 'Eval-Driven Development，概率性产品建立质量确定性的唯一手段' },
  ]

  const tempGauges = [
    { temp: 'hot', name: 'Hot', count: '12 条', fill: '72%' },
    { temp: 'warm', name: 'Warm', count: '18 条', fill: '55%' },
    { temp: 'cold', name: 'Cold', count: '14 条', fill: '30%' },
    { temp: 'dead', name: 'Dead', count: '5 条', fill: '12%' },
  ]

  return (
    <section id="canvas" className="step-dark py-[120px] bg-ink text-paper">
      <div className="container-width">
        <div className="font-mono text-[13px] text-ink-lighter tracking-widest uppercase mb-5">Step 3 — 无限画布</div>
        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.15] tracking-tight mb-6 text-paper"><span data-split-text>理论与实践，在同一个网站上闭环。</span></h2>
        <p className="text-[clamp(1rem,2vw,1.2rem)] text-ink-faint leading-[1.8] mb-15 max-w-[600px]">
          你在项目页看到 Aha Wiki 的知识管理方法论，翻到这页直接看到这套方法论产出的实际知识网络。<br />
          这不是完成的作品，而是一个还在生长的系统。
        </p>

        {/* 知识星图 */}
          <div ref={kgRef} className="mb-15" data-scale-in style={{ opacity: 1, transition: 'opacity 0.8s' }}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-paper tracking-tight">可交互知识星图</h3>
            <div className="flex gap-3.5">
              {['hot', 'warm', 'cold', 'dead'].map((t) => (
                <span key={t} className="flex items-center gap-1.5 text-[11px] text-ink-faint">
                  <span className={`w-2 h-2 rounded-full bg-temp-${t}`} />{t.charAt(0).toUpperCase() + t.slice(1)}
                </span>
              ))}
            </div>
          </div>
          <KnowledgeGraph />
          <p className="text-center text-[11px] text-ink-faint mt-2.5 font-mono">拖拽节点 · 滚轮缩放 · 点击查看摘要</p>
        </div>

        {/* 世界观推导链 */}
        <div className="mb-15">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-paper mb-1.5 tracking-tight">世界观推导链</h3>
            <p className="text-sm text-ink-faint max-w-[560px]">从「世界是什么样的」到「怎么认识世界」再到「怎么行动」的完整推导链</p>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            {wvLayers.map((layer, i) => (
              <div key={i} className="w-full bg-ink-2 border border-white/8 rounded-3xl p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full" style={{
                  background: i === 0 ? 'linear-gradient(180deg, #f5f5f7, #18181b)' : i === 1 ? 'linear-gradient(180deg, #a1a1aa, #f5f5f7)' : 'linear-gradient(180deg, #d4d4d8, #a1a1aa)'
                }} />
                <div className="flex items-baseline gap-3.5 mb-4">
                  <span className="font-mono text-[13px] text-ink font-semibold">{layer.num}</span>
                  <span className="text-xl font-bold text-paper">{layer.name}</span>
                  <span className="text-[13px] text-ink-faint ml-auto">{layer.q}</span>
                </div>
                <div className="grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-2.5">
                    {layer.concepts.map((c, j) => (
                     <div key={j} className="p-3.5 bg-ink-3 border border-white/8 rounded-xl transition-all hover:border-white/20 hover:-translate-y-0.5 ripple-container glass-hover" onMouseDown={ripple}>
                       {'root' in c ? (
                        <>
                          <div className="text-[17px] font-bold text-paper mb-0.5">{c.name}</div>
                          <div className="text-[10px] text-ink font-mono mb-1.5">{c.root}</div>
                          <div className="text-[11px] text-ink-faint leading-snug">{c.desc}</div>
                        </>
                      ) : (
                        <>
                          <div className="text-sm font-semibold text-ink-faint mb-1">{c.name}</div>
                          <div className="text-[11px] text-ink-faint leading-snug">{c.desc}</div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )).flatMap((el, i, arr) => i < arr.length - 1 ? [el, <div key={`arrow${i}`} className="text-[22px] text-ink opacity-40">↓</div>] : [el])}
          </div>
        </div>

        {/* 方法论链条 */}
        <div className="mb-15">
          <div className="mb-6"><h3 className="text-2xl font-bold text-paper tracking-tight">方法论链条：从 spec 到 eval 的闭环</h3></div>
          <div className="flex items-stretch gap-1.5 flex-wrap">
            {methodNodes.map((node, i) => (
              <div key={i} className="flex items-stretch gap-1.5">
                <div
                  className={`flex-1 min-w-[190px] p-5 bg-ink-2 border rounded-2xl transition-all hover:border-white/20 hover:-translate-y-1 ripple-container glass-hover ${node.highlight ? 'border-white/20 bg-ink/3' : 'border-white/8'}`}
                  onMouseDown={ripple}
                >
                  <div className="text-[10px] font-mono text-ink-lighter mb-1.5 uppercase tracking-wide">{node.tag}</div>
                  <div className="text-lg font-bold text-paper mb-2">{node.name}</div>
                  <div className="text-xs text-ink-faint leading-relaxed">{node.desc}</div>
                </div>
                {i < methodNodes.length - 1 && <div className="flex items-center text-ink text-lg opacity-40">→</div>}
              </div>
            ))}
          </div>
        </div>

        {/* 跨域同构 */}
        <div className="mb-15">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-paper mb-1.5 tracking-tight">跨域同构：三个模型一个规律</h3>
            <p className="text-sm text-ink-faint max-w-[560px]">Gartner 曲线、达克效应、跨越鸿沟——期望与现实碰撞的普遍规律</p>
          </div>
          <div className="p-7 bg-ink-2 border border-white/8 rounded-3xl" data-scale-in>
            <svg viewBox="0 0 800 320" className="w-full max-w-[760px] h-auto block mx-auto">
              <line x1="60" y1="280" x2="760" y2="280" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
              <line x1="60" y1="40" x2="60" y2="280" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
              <path d="M 60 240 Q 200 80, 280 80 Q 360 80, 380 200 Q 420 260, 500 230 Q 650 180, 740 100" fill="none" stroke="#f5f5f7" strokeWidth="2.5" opacity="0.8" />
              <path d="M 60 260 Q 150 100, 220 90 Q 280 100, 300 220 Q 350 270, 450 250 Q 600 200, 740 120" fill="none" stroke="#a1a1aa" strokeWidth="2" strokeDasharray="6,4" opacity="0.7" />
              <path d="M 60 230 L 200 100 L 260 100 L 340 260 L 420 250 Q 600 180, 740 110" fill="none" stroke="#71717a" strokeWidth="2" strokeDasharray="3,5" opacity="0.6" />
              <text x="200" y="65" fill="#f5f5f7" fontSize="11" fontFamily="JetBrains Mono">期望膨胀峰值</text>
              <text x="330" y="300" fill="rgba(255,255,255,0.4)" fontSize="11" fontFamily="JetBrains Mono">死亡谷</text>
              <text x="650" y="90" fill="rgba(255,255,255,0.4)" fontSize="11" fontFamily="JetBrains Mono">价值兑现</text>
            </svg>
            <div className="flex gap-5 justify-center mt-4">
              <span className="flex items-center gap-1.5 text-xs text-ink-faint"><span className="w-2.5 h-2.5 rounded-full bg-paper" />Gartner 技术成熟度曲线</span>
              <span className="flex items-center gap-1.5 text-xs text-ink-faint"><span className="w-2.5 h-2.5 rounded-full bg-ink-fainter" />达克效应</span>
              <span className="flex items-center gap-1.5 text-xs text-ink-faint"><span className="w-2.5 h-2.5 rounded-full bg-ink-lighter" />跨越鸿沟</span>
            </div>
            <div className="mt-5 p-4 bg-ink/3 rounded-xl text-[13px] text-ink-faint leading-relaxed">
              <strong className="text-ink-faint">核心洞察：</strong>新事物出现 → 期望膨胀 → 死亡谷 → 真正价值兑现。在个体（达克效应）、产品（Gartner）、市场（跨越鸿沟）三个尺度上自相似。最悲观的时刻，往往是最接近真实价值的时刻。
            </div>
          </div>
        </div>

        {/* 知识温度仪表盘 */}
        <div className="mb-15">
          <div className="mb-6"><h3 className="text-2xl font-bold text-paper tracking-tight">知识温度模型</h3></div>
          <div className="grid grid-cols-4 gap-3.5">
            {tempGauges.map((gauge) => (
              <div key={gauge.temp} className="p-5 bg-ink-2 border border-white/8 rounded-2xl text-center transition-all hover:-translate-y-1 hover:border-white/20 ripple-container glass-hover" onMouseDown={ripple}>
                <div className="w-[72px] h-[72px] mx-auto mb-3 bg-ink-3 rounded-full overflow-hidden relative flex items-end">
                  <div className={`w-full transition-all duration-1000 rounded-b-[36px] bg-temp-${gauge.temp}`} style={{ height: gauge.fill, boxShadow: gauge.temp === 'hot' ? '0 0 16px rgba(239,68,68,0.3)' : 'none' }} />
                </div>
                <div className="text-[15px] font-bold text-paper">{gauge.name}</div>
                <div className="text-xs text-ink-faint mt-0.5">{gauge.count}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
