export interface TimelineCard {
  year: string
  month: string
  tags: { form: string; paradigm: string }
  event: string
  insight: string
}

export const timelineData: TimelineCard[] = [
  { year: '2023', month: '02', tags: { form: 'AI Chatbot', paradigm: 'Prompt 工程' }, event: 'Midjourney 爆火，AI 绘画浪潮', insight: 'OpenFlow 从 0 到 1，第一次在 AI 产品里做运营——发现「运营 AI 产品」和「用 AI 做运营」是两件事。' },
  { year: '2023', month: '下半年', tags: { form: 'AI Chatbot', paradigm: 'Prompt 工程' }, event: 'GPT-4 发布，Agent 概念兴起', insight: '从「做 AI 产品」转向「被 AI 推荐」——GEO 的问题意识萌芽。' },
  { year: '2024', month: '上半年', tags: { form: 'Copilot', paradigm: 'Prompt → Context 工程' }, event: 'LangChain/LangGraph 生态成熟，Copilot 范式普及', insight: '第一次跑通 LangGraph 的 HITL 断点——对「人机协同光谱」的顿悟，AdFlow 诞生。' },
  { year: '2024', month: '下半年', tags: { form: 'AI IDE', paradigm: 'Context 工程' }, event: 'AI 搜索成为主流入口，Cursor 等 AI IDE 爆发', insight: 'GEO Score 公式跑通，AIRA 模型成型——从直觉到可度量。' },
  { year: '2025', month: '上半年', tags: { form: 'AI IDE → AI Workflow', paradigm: 'Context → Harness 工程' }, event: 'Agent 范式爆发，Skill 生态出现，AI Workflow 工具链成熟', insight: '写 AGENTS.md 那套「最狠失败判定」——把个人工作哲学沉淀为可执行的规则系统。' },
  { year: '2025', month: '下半年', tags: { form: 'AI Workflow', paradigm: 'Harness 工程' }, event: '多 Agent 协作成为主流，NoCode+Agent 平台化', insight: '用 NoCode+CatX+CatDesk 搭建 GEO 多 Agent 系统——1 个总控 + 7 个 Sub Agent + 46 个 Skills，从造轮子到搭积木。' },
  { year: '2026', month: '上半年', tags: { form: 'AI Workflow → AI Agent', paradigm: 'Harness → Loop 工程' }, event: 'Agent 自主闭环成为现实，Loop 工程范式兴起', insight: '个人知识库 Cron 自动进化 + Skill 自我评估闭环——从「人驱动 AI」到「AI 自驱动 + 人监督」，Loop 工程让一切可自运转。' },
  { year: '2026', month: '中', tags: { form: 'AI Agent', paradigm: 'Loop 工程' }, event: 'Agent 范式全面成熟，个人 AI 工作流闭环', insight: '这个网站本身就是 Agent 闭环的产物——从设计到内容到代码，全链路 AI-native。品味到此为止，但生长不会停止。' },
]

export interface IMessage {
  type: 'received' | 'sent'
  text: string
  time: string
}

export interface Project {
  num: string
  title: string
  sub: string
  meta: string[]
  /** 截图路径：放在 src/assets/ 下，如 /src/assets/openflow.png；留空则用渐变占位 */
  screenshot?: string
  dualTrack: { topTime: string; topEvent: string; bottomTime: string; bottomEvent: string }
  messages: IMessage[]
}

export const projects: Project[] = [
  {
    num: '01',
    title: 'OpenFlow',
    sub: 'AI 绘画产品从 0 到 1',
    meta: ['联合创始人 · 主导产品规划与运营', '4 人团队'],
    dualTrack: { topTime: '2023.02', topEvent: 'Midjourney 爆火，AI 绘画浪潮', bottomTime: '2023.02', bottomEvent: 'OpenFlow 诞生' },
    messages: [
      { type: 'received', text: '忠炜说想做个 AI 绘画产品，觉得风口到了。', time: '2023.02.14 14:32' },
      { type: 'sent', text: '干。先出一个 MVP，能出图就行，别等完美。', time: '2023.02.14 14:35' },
      { type: 'received', text: '歸藏说设计他来，小灰说前端他搞定。', time: '2023.02.14 15:01' },
      { type: 'sent', text: '那我们四个人，够了。先上小红书做内容获客，39 个社群分城市拉。', time: '2023.02.14 15:03' },
    ],
  },
  {
    num: '02',
    title: 'GEO',
    sub: '生成式引擎优化全案体系',
    meta: ['GEO 全案 + AIRA 模型 + GEO Score + 多 Agent 工作系统'],
    dualTrack: { topTime: '2024.下半年', topEvent: 'AI 搜索成为主流入口', bottomTime: '2024.下半年', bottomEvent: 'GEO 全案体系成型' },
    messages: [
      { type: 'received', text: 'AI 搜索会取代传统搜索吗？品牌在 AI 回答里根本看不到。', time: '2024.09 22:15' },
      { type: 'sent', text: '不是取代，是分层。传统搜索解决「找到」，AI 搜索解决「信任」。品牌要做的是让 AI 提到你、且说好话。', time: '2024.09 22:18' },
      { type: 'sent', text: '我定义了一个公式：提及率×40% + 首位率×25% + 情感×20% + 引用深度×15% = GEO Score。', time: '2024.09 22:20' },
      { type: 'received', text: '怎么跑这个流程？人工采样太慢了。', time: '2024.09 23:01' },
      { type: 'sent', text: '用 NoCode 做壳、CatX Agent 做核、CatDesk 做手。1 个总控 + 7 个 Sub Agent + 46 个 Skills。从诊断到验证全自动。', time: '2024.09 23:05' },
    ],
  },
  {
    num: '03',
    title: 'AdFlow',
    sub: '广告全链路 AI Agent 系统',
    meta: ['收到 Brief 后 5 分钟出完整方案包', 'Python 3.11 + LangGraph + ChromaDB + Flask SSE', '~3000 行核心代码'],
    dualTrack: { topTime: '2024.上半年', topEvent: 'LangChain/LangGraph 生态成熟', bottomTime: '2024.上半年', bottomEvent: 'AdFlow 诞生' },
    messages: [
      { type: 'received', text: '销售收到 Brief 到出方案，平均要 2 天。能不能压到几分钟？', time: '2024.03 10:22' },
      { type: 'sent', text: '可以。4 个子 Agent 并行跑——人群、渠道、竞品、节奏，每个独立策略再汇总。', time: '2024.03 10:25' },
      { type: 'received', text: '那质量怎么保证？AI 乱写怎么办？', time: '2024.03 10:26' },
      { type: 'sent', text: 'HITL。高风险节点加人工审批断点——AI 做执行，人做决策。Brief 解析 temperature=0.1 求确定性，素材生成 0.7 求创意。', time: '2024.03 10:28' },
    ],
  },
  {
    num: '04',
    title: 'Aha Wiki',
    sub: '个人进化知识库',
    meta: ['AI 原生 · 四维混合架构 · Cron 自动进化'],
    dualTrack: { topTime: '2025.上半年', topEvent: 'Agent 范式爆发，Skill 生态出现', bottomTime: '2025.上半年', bottomEvent: 'Aha Wiki 上线' },
    messages: [
      { type: 'received', text: '笔记越记越多，但感觉什么都没记住。', time: '2025.01 23:45' },
      { type: 'sent', text: '因为你在「录入」不是在「建构」。笔记要和现实碰撞才算知识。不与现实碰撞的思考不降熵只增熵。', time: '2025.01 23:48' },
      { type: 'sent', text: '看了 Karpathy 的 LLM-Wiki 模式——LLM 负责书记员工作，人负责提好问题。一条笔记一个概念，原子化。', time: '2025.01 23:52' },
      { type: 'received', text: '那怎么保证不变成死库？', time: '2025.01 23:55' },
      { type: 'sent', text: '知识温度模型。hot/warm/cold/dead 四级，Cron 每周自动升降。停止输入就是熵增，就是 dead。', time: '2025.01 23:57' },
    ],
  },
  {
    num: '05',
    title: 'Zachary',
    sub: '开源项目与 AI 实践',
    meta: ['GitHub: github.com/zk980818', '3 个公开仓库 · adflow / devon-cat / personal-ai-agent-website'],
    dualTrack: { topTime: '2025.下半年', topEvent: '多 Agent 协作成为主流，平台化', bottomTime: '2025.下半年', bottomEvent: 'Zachary 开源项目上线 GitHub' },
    messages: [
      { type: 'received', text: 'prompt 越写越长，但换个场景就废了。', time: '2025.06 09:15' },
      { type: 'sent', text: '因为 prompt 是一次性的。方法才可复用。不堆 prompt，把方法沉淀为可复用、可维护、可评估的 AI 资产——开源在 github.com/zk980818。', time: '2025.06 09:17' },
    ],
  },
]

export interface VibeCard {
  icon: string
  name: string
  desc: string
}

export const vibeCards: VibeCard[] = [
  { icon: '🎮', name: 'snake-game', desc: '经典贪吃蛇 · 纯 JS 实现 · 第一次 Vibe Coding 体验' },
  { icon: '📊', name: 'sales-dashboard', desc: '销售数据看板 · 实时图表 · 从需求到上线 2 小时' },
  { icon: '📱', name: 'smart-screen-demo', desc: '智慧屏广告 Demo · 交互原型 · 客户演示用' },
  { icon: '🌐', name: 'personal-website', desc: '这个网站本身 · 从设计到代码全链路 AI-native' },
  { icon: '🧠', name: 'ai-concept-evolution', desc: 'AI 概念演化可视化 · D3.js 交互 · 知识图谱雏形' },
]

export const marqueeItems = ['Prompt 工程', 'Context 工程', 'Harness 工程', 'Loop 工程', 'AI Chatbot', 'Copilot', 'AI IDE', 'AI Workflow', 'AI Agent']

export const testimonials = [
  { text: '干。先出一个 MVP，能出图就行，别等完美。', author: 'OpenFlow · 2023.02.14' },
  { text: '不是取代，是分层。传统搜索解决「找到」，AI 搜索解决「信任」。', author: 'GEO · 2024.09' },
  { text: 'HITL。高风险节点加人工审批断点——AI 做执行，人做决策。', author: 'AdFlow · 2024.03' },
  { text: '不与现实碰撞的思考不降熵只增熵。', author: 'Aha Wiki · 2025.01' },
  { text: '因为 prompt 是一次性的。方法才可复用。', author: 'Zachary · 2025.06' },
  { text: '第一次发现需求，第二次就该自动完成。', author: 'AGENTS.md' },
]

export const credits = [
  { name: '模型', items: ['LongCat', 'GPT-5.5', 'Opus 4.8', 'Gemini 3.5'] },
  { name: 'Agent', items: ['CatDesk', 'Codex', 'Claude Code', 'Hermes'] },
  { name: '设计', items: ['Lovart', 'Mobbin', 'Pinterest'] },
  { name: '动画', items: ['Lottie', 'Remotion'] },
  { name: '笔记', items: ['飞书文档', 'Notion', 'Obsidian'] },
  { name: '代码编辑', items: ['Cursor'] },
  { name: '可视化', items: ['D3.js'] },
  { name: '滚动动效', items: ['GSAP'] },
  { name: '部署托管', items: ['Vercel', 'Cloudflare Pages'] },
  { name: '开源生态', items: ['LangGraph', 'pgvector', 'Apache-2.0'] },
]
