export const siteProfile = {
  siteName: "AI Agent Product Builder",
  name: "个人品牌名称待补充",
  role: "AI Agent 产品与商业实践者",
  oneLiner: "把模糊机会拆成可验证系统，把 AI 能力接进真实业务循环。",
  status: "当前关注：Agent 工作流、AI 原生产品、个人知识系统、商业化验证",
  email: "yourname@example.com",
  github: "https://github.com/yourname",
  resume: "/resume-placeholder.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/yourname" },
    { label: "即刻 / X / LinkedIn 待补", href: "#" }
  ],
  assumptions: [
    "姓名、头像、联系方式、公司经历、真实项目数据尚未提供，当前版本以可替换占位内容呈现。",
    "网站定位先按 AI Agent + 产品 + 商业复合型个人品牌设计。",
    "项目页保留完整信息字段，等待真实截图、视频、结果数据和复盘补齐。"
  ]
};

export const navigation = [
  { label: "关于", href: "#about" },
  { label: "AI 框架", href: "#agent-framework" },
  { label: "Build", href: "#build-framework" },
  { label: "项目", href: "#projects" },
  { label: "经历", href: "#timeline" },
  { label: "文章", href: "#writing" },
  { label: "联系", href: "#contact" }
];

export const aboutBlocks = [
  {
    title: "职业经历",
    body: "从业务问题出发，连接用户洞察、产品设计、工程实现与商业结果。真实经历待补充后可替换为公司、岗位和阶段成果。"
  },
  {
    title: "AI 实践",
    body: "持续把 LLM、工具调用、知识库、CLI、自动化任务和产品界面组合成可运行的 Agent 工作流。"
  },
  {
    title: "商业判断",
    body: "关注价值链、获客路径、付费意愿和组织 adoption，不把 AI 当展示效果，而当效率结构。"
  },
  {
    title: "差异化能力",
    body: "能在一张取景框里同时看见技术边界、用户动机、产品节奏和商业约束。"
  }
];

export const agentFramework = {
  pillars: [
    {
      name: "Prompt",
      question: "如何把意图变成可执行指令？",
      detail: "定义角色、目标、约束、输出格式和评估标准，让模型知道什么叫完成。"
    },
    {
      name: "Context",
      question: "模型需要知道什么？",
      detail: "筛选任务资料、历史状态、业务规则和外部知识，减少噪音，提高判断密度。"
    },
    {
      name: "Harness",
      question: "能力如何被装进系统？",
      detail: "用工具、权限、文件系统、代码执行、MCP 和沙箱把模型接到真实环境。"
    },
    {
      name: "Loop",
      question: "结果如何变好？",
      detail: "通过计划、执行、检查、记忆、反馈和定时任务形成持续迭代。"
    }
  ],
  components: [
    "LLM",
    "Planning",
    "Memory",
    "Knowledge",
    "Skills",
    "Tools",
    "MCP",
    "CLI",
    "Environment",
    "Permission",
    "Sandbox",
    "File System",
    "Code Execution",
    "Scheduled Tasks"
  ]
};

export const buildFramework = [
  { title: "取景", items: ["第一性原理", "信息论", "商业与科技结合"], note: "先判断问题真正的变量、约束和价值流。" },
  { title: "建模", items: ["系统论", "控制论", "Top-down"], note: "把复杂对象拆成结构、反馈回路和优先级。" },
  { title: "试错", items: ["Bottom-up", "奥卡姆剃刀", "嗅觉"], note: "用最小可验证动作接近真实需求。" },
  { title: "表达", items: ["品味", "取景框", "叙事"], note: "把系统能力翻译成能被理解和记住的体验。" }
];

export const projects = [
  {
    slug: "agent-workbench",
    name: "Agent Workbench",
    intro: "面向个人与小团队的 Agent 工作流实验台。",
    background: "AI 工具很多，但真实业务里最缺的是可复用流程、上下文管理和可控执行。",
    problem: "如何让 Agent 从一次性对话变成可持续执行的生产力系统？",
    role: "产品策划 / 工作流设计 / 前端实现",
    solution: "围绕任务目标、上下文、工具、权限和复盘搭建工作台，并预留 MCP 与 CLI 接口。",
    process: "先设计任务生命周期，再搭建原型，最后用真实写作、研究和代码任务验证。",
    result: "当前为占位案例，待补充真实转化、使用频次、节省时间等数据。",
    metric: "待补充：例如任务完成时间 -40%，复用率 +65%。",
    reflection: "Agent 产品的关键不是把模型放进界面，而是建立清晰的执行边界和反馈循环。",
    cover: "Agent 工作台封面占位，推荐比例 16:9，WebP 或 AVIF",
    video: "Agent 操作演示视频占位，推荐时长 20 秒，WebM 或 MP4"
  },
  {
    slug: "knowledge-os",
    name: "Personal Knowledge OS",
    intro: "把阅读、写作、索引和复盘连成个人知识操作系统。",
    background: "知识管理常停留在收藏，缺少提问、沉淀、调用和再生产。",
    problem: "如何让知识从资料库进入每天的判断和产出？",
    role: "方法论设计 / 内容系统搭建 / 自动化实践",
    solution: "用 inbox、原子笔记、索引、主题地图和生成式卡片建立知识循环。",
    process: "从个人阅读流开始，逐步抽象为可复用模板与技能。",
    result: "待补充：沉淀文章数量、检索效率、产出节奏。",
    metric: "待补充：例如每周稳定输出 3 篇长文或 10 张知识卡。",
    reflection: "好的知识系统不是更大的仓库，而是更短的思考路径。",
    cover: "知识系统界面占位，推荐比例 4:3，WebP 或 AVIF",
    video: "知识流转演示视频占位，推荐时长 10 至 30 秒，WebM 或 MP4"
  },
  {
    slug: "business-signal",
    name: "Business Signal Map",
    intro: "用数据、叙事和行业结构判断机会质量。",
    background: "AI 项目容易被技术新鲜感牵引，忽略谁付费、为何现在、壁垒在哪。",
    problem: "如何快速判断一个方向是不是值得投入？",
    role: "行业研究 / 产品策略 / 可视化表达",
    solution: "以价值链、瓶颈、捕获点和 adoption friction 建立机会判断图谱。",
    process: "收集公开资料、访谈线索和竞品路径，形成一页式决策地图。",
    result: "待补充：服务过的项目、决策命中率、商业结果。",
    metric: "待补充：例如缩短调研周期 50%。",
    reflection: "商业嗅觉来自对结构的反复校准，而不是单点灵感。",
    cover: "商业地图视觉占位，推荐比例 16:9，WebP 或 AVIF",
    video: "地图生成过程占位，推荐时长 15 秒，WebM 或 MP4"
  }
];

export const timeline = [
  {
    period: "现在",
    title: "AI Agent 与产品实践",
    body: "围绕 Agent、工具调用、知识系统和个人生产力持续构建。真实公司/角色待补。"
  },
  {
    period: "上一阶段",
    title: "产品与商业项目",
    body: "负责从问题定义、原型验证到落地交付的完整链路。成果数据待补。"
  },
  {
    period: "更早",
    title: "学习与跨域积累",
    body: "阅读、写作、技术实验、游戏和健身共同形成长期输入系统。"
  }
];

export const writings = [
  {
    slug: "agent-is-loop",
    title: "Agent 不是机器人，是一套可恢复的循环",
    tag: "Agent 实践",
    excerpt: "从 Prompt、Context、Harness、Loop 四个层次理解 Agent 产品。"
  },
  {
    slug: "taste-as-product-signal",
    title: "品味是一种产品信号",
    tag: "产品方法论",
    excerpt: "审美不是装饰，它决定一个产品如何组织注意力和信任。"
  },
  {
    slug: "build-before-brand",
    title: "先把东西做出来，再谈个人品牌",
    tag: "阶段总结",
    excerpt: "个人网站应该让项目、判断和复盘自己说话。"
  }
];

export const lifeItems = ["摄影", "阅读", "健身", "写作", "游戏", "城市漫游"];
