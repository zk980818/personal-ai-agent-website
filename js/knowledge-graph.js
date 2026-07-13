/* ========================================
   知识星图 — D3.js Force-Directed Graph
   适配 Parker 风格暗色 section
   ======================================== */

(function () {
    'use strict';

    const graphData = {
        nodes: [
            { id: 'systems', label: '系统论', group: 'ontology', heat: 'hot', size: 22, summary: '局部之和不等于整体，单个笔记无意义，在连接中才涌现知识' },
            { id: 'entropy', label: '信息熵', group: 'ontology', heat: 'hot', size: 20, summary: '知识库价值在降熵，把碎片组织为低熵结构' },
            { id: 'dissipative', label: '耗散结构', group: 'ontology', heat: 'warm', size: 18, summary: '开放系统需持续输入输出，Cron 进化维持有序' },
            { id: 'evolution', label: '演化与突变', group: 'ontology', heat: 'warm', size: 17, summary: '渐变积累到临界点发生质变' },
            { id: 'energy', label: '能量守恒', group: 'ontology', heat: 'cold', size: 14, summary: '注意力有限，知识温度模型做优先级分配' },
            { id: 'constructivism', label: '建构主义', group: 'epistemology', heat: 'hot', size: 21, summary: '认知不是推理的产物，是交互的产物' },
            { id: 'bayes', label: '贝叶斯定律', group: 'epistemology', heat: 'hot', size: 20, summary: '世界是概率分布，笔记随时间更新、连接、降级' },
            { id: 'falsification', label: '证伪原则', group: 'epistemology', heat: 'warm', size: 16, summary: 'cold→dead 降级就是知识被证伪后的自然淘汰' },
            { id: 'occam', label: '奥卡姆剃刀', group: 'epistemology', heat: 'warm', size: 15, summary: '如无必要勿增实体——原子笔记原则' },
            { id: 'denoise', label: '降噪', group: 'methodology', heat: 'hot', size: 19, summary: '知识温度模型区分 hot/warm/cold/dead，信号与噪声分离' },
            { id: 'pressure', label: '压强', group: 'methodology', heat: 'hot', size: 18, summary: '精力有限时聚焦 hot 节点，时间是最大的杠杆' },
            { id: 'agency', label: '能动', group: 'methodology', heat: 'warm', size: 17, summary: '不输出=封闭系统=熵增，Cron 进化不让你停下来' },
            { id: 'loop', label: '闭环', group: 'methodology', heat: 'hot', size: 19, summary: '行动→反馈→迭代，没有反馈是开环系统' },
            { id: 'chasm', label: '鸿沟', group: 'methodology', heat: 'warm', size: 16, summary: '最悲观时刻往往最接近真实价值' },
            { id: 'vibe', label: 'Vibe Coding', group: 'engineering', heat: 'warm', size: 15, summary: '凭直觉和 AI 对话写代码，快速验证想法' },
            { id: 'sdd', label: 'SDD', group: 'engineering', heat: 'warm', size: 16, summary: 'Spec-Driven Development，先写 spec 再动手' },
            { id: 'harness', label: 'Harness Engineering', group: 'engineering', heat: 'hot', size: 20, summary: 'Agent = Model + Harness，构建工程环境让 AI 变可靠' },
            { id: 'edd', label: 'EDD', group: 'engineering', heat: 'warm', size: 16, summary: 'Eval-Driven Development，概率性产品建立质量确定性' },
            { id: 'para', label: 'PARA', group: 'knowledge', heat: 'warm', size: 16, summary: 'Projects/Areas/Resources/Archives — 东西放哪' },
            { id: 'code', label: 'CODE', group: 'knowledge', heat: 'warm', size: 16, summary: 'Capture/Organize/Distill/Express — 东西怎么流动' },
            { id: 'llmwiki', label: 'LLM Wiki', group: 'knowledge', heat: 'hot', size: 18, summary: 'Karpathy 模式 — LLM 负责书记员工作' },
            { id: 'atomic', label: '原子笔记', group: 'knowledge', heat: 'hot', size: 17, summary: '一条笔记一个概念' },
            { id: 'firstprinciples', label: '第一性原理', group: 'business', heat: 'warm', size: 17, summary: '从底层假设独立推演，不依赖类比' },
            { id: 'unit', label: '单元思维', group: 'business', heat: 'cold', size: 13, summary: '拆解到最小经济单元分析' },
            { id: 'feedback', label: '反馈思维', group: 'business', heat: 'warm', size: 15, summary: '←控制论+贝叶斯' },
            { id: 'margin', label: '边际思维', group: 'business', heat: 'cold', size: 13, summary: '每多投入一份的增量价值' },
            { id: 'endgame', label: '终局思维', group: 'business', heat: 'warm', size: 15, summary: '←演化视角，从终局倒推当前决策' },
            { id: 'smallpond', label: '小池塘大鱼', group: 'business', heat: 'hot', size: 18, summary: '核心原则：小池塘大鱼 > 大池塘小鱼' },
            { id: 'gartner', label: 'Gartner 曲线', group: 'isomorphism', heat: 'warm', size: 16, summary: '技术成熟度曲线：期望膨胀→死亡谷→价值兑现' },
            { id: 'dunning', label: '达克效应', group: 'isomorphism', heat: 'warm', size: 15, summary: '愚昧之巅→绝望之谷→开悟之坡' },
            { id: 'crossing', label: '跨越鸿沟', group: 'isomorphism', heat: 'cold', size: 14, summary: '创新者→早期采用者→鸿沟→早期大众' },
            { id: 'geo', label: 'GEO Score', group: 'geo', heat: 'hot', size: 20, summary: '提及率×40%+首位率×25%+情感×20%+引用深度×15%' },
            { id: 'aira', label: 'AIRA 模型', group: 'geo', heat: 'warm', size: 17, summary: 'Arousal→Inquiry→Reception→Action' },
            { id: 'oldprompt', label: '长 Prompt', group: 'archived', heat: 'dead', size: 10, summary: '已被 Skill 替代的旧 prompt 模板' },
            { id: 'manualflow', label: '手工流程', group: 'archived', heat: 'dead', size: 10, summary: '已被 Agent 自动化的手动操作流程' },
        ],
        links: [
            { source: 'systems', target: 'entropy', strength: 1 },
            { source: 'entropy', target: 'dissipative', strength: 0.8 },
            { source: 'dissipative', target: 'evolution', strength: 0.6 },
            { source: 'energy', target: 'dissipative', strength: 0.5 },
            { source: 'systems', target: 'constructivism', strength: 0.7 },
            { source: 'entropy', target: 'bayes', strength: 0.8 },
            { source: 'dissipative', target: 'constructivism', strength: 0.6 },
            { source: 'evolution', target: 'bayes', strength: 0.5 },
            { source: 'constructivism', target: 'bayes', strength: 0.8 },
            { source: 'bayes', target: 'falsification', strength: 0.7 },
            { source: 'falsification', target: 'occam', strength: 0.5 },
            { source: 'entropy', target: 'denoise', strength: 0.9 },
            { source: 'energy', target: 'pressure', strength: 0.9 },
            { source: 'dissipative', target: 'agency', strength: 0.8 },
            { source: 'constructivism', target: 'agency', strength: 0.7 },
            { source: 'bayes', target: 'loop', strength: 0.8 },
            { source: 'falsification', target: 'denoise', strength: 0.5 },
            { source: 'denoise', target: 'pressure', strength: 0.6 },
            { source: 'agency', target: 'loop', strength: 0.7 },
            { source: 'loop', target: 'edd', strength: 0.9 },
            { source: 'pressure', target: 'sdd', strength: 0.7 },
            { source: 'agency', target: 'harness', strength: 0.8 },
            { source: 'denoise', target: 'sdd', strength: 0.6 },
            { source: 'vibe', target: 'sdd', strength: 0.8 },
            { source: 'sdd', target: 'harness', strength: 0.9 },
            { source: 'harness', target: 'edd', strength: 0.9 },
            { source: 'llmwiki', target: 'constructivism', strength: 0.5 },
            { source: 'atomic', target: 'occam', strength: 0.8 },
            { source: 'para', target: 'systems', strength: 0.5 },
            { source: 'code', target: 'loop', strength: 0.6 },
            { source: 'llmwiki', target: 'atomic', strength: 0.7 },
            { source: 'firstprinciples', target: 'occam', strength: 0.6 },
            { source: 'feedback', target: 'loop', strength: 0.8 },
            { source: 'feedback', target: 'bayes', strength: 0.7 },
            { source: 'endgame', target: 'evolution', strength: 0.6 },
            { source: 'unit', target: 'atomic', strength: 0.5 },
            { source: 'margin', target: 'pressure', strength: 0.5 },
            { source: 'smallpond', target: 'pressure', strength: 0.6 },
            { source: 'gartner', target: 'dunning', strength: 0.9 },
            { source: 'dunning', target: 'crossing', strength: 0.9 },
            { source: 'gartner', target: 'chasm', strength: 0.7 },
            { source: 'chasm', target: 'crossing', strength: 0.6 },
            { source: 'geo', target: 'aira', strength: 0.8 },
            { source: 'geo', target: 'loop', strength: 0.6 },
            { source: 'aira', target: 'feedback', strength: 0.5 },
            { source: 'oldprompt', target: 'vibe', strength: 0.2 },
            { source: 'manualflow', target: 'harness', strength: 0.2 },
        ]
    };

    const heatColors = { hot: '#ef4444', warm: '#f97316', cold: '#3b82f6', dead: '#6b7280' };
    const groupColors = {
        ontology: '#f5f5f7', epistemology: '#d4d4d8', methodology: '#a1a1aa',
        engineering: '#71717a', knowledge: '#f5f5f7', business: '#d4d4d8',
        isomorphism: '#a1a1aa', geo: '#f5f5f7', archived: '#52525b'
    };

    function initKnowledgeGraph() {
        const container = document.getElementById('knowledge-graph');
        if (!container || typeof d3 === 'undefined') return;

        const width = container.clientWidth;
        const height = container.clientHeight;

        const svg = d3.select('#knowledge-graph').append('svg')
            .attr('width', width).attr('height', height)
            .attr('viewBox', [0, 0, width, height]);

        const defs = svg.append('defs');
        Object.entries(heatColors).forEach(([key, color]) => {
            const grad = defs.append('radialGradient').attr('id', `g-${key}`);
            grad.append('stop').attr('offset', '0%').attr('stop-color', color).attr('stop-opacity', 1);
            grad.append('stop').attr('offset', '100%').attr('stop-color', color).attr('stop-opacity', 0.3);
        });

        const filter = defs.append('filter').attr('id', 'glow')
            .attr('x', '-50%').attr('y', '-50%').attr('width', '200%').attr('height', '200%');
        filter.append('feGaussianBlur').attr('stdDeviation', 4).attr('result', 'blur');
        const merge = filter.append('feMerge');
        merge.append('feMergeNode').attr('in', 'blur');
        merge.append('feMergeNode').attr('in', 'SourceGraphic');

        const g = svg.append('g');
        const zoom = d3.zoom().scaleExtent([0.3, 3]).on('zoom', (e) => g.attr('transform', e.transform));
        svg.call(zoom);

        const simulation = d3.forceSimulation(graphData.nodes)
            .force('link', d3.forceLink(graphData.links).id(d => d.id)
                .distance(d => 80 + (1 - (d.strength || 0.5)) * 60)
                .strength(d => d.strength || 0.3))
            .force('charge', d3.forceManyBody().strength(-300))
            .force('center', d3.forceCenter(width / 2, height / 2))
            .force('collision', d3.forceCollide().radius(d => d.size + 8))
            .force('x', d3.forceX(width / 2).strength(0.05))
            .force('y', d3.forceY(height / 2).strength(0.05));

        const link = g.append('g').selectAll('line').data(graphData.links).join('line')
            .attr('stroke', d => {
                const s = graphData.nodes.find(n => n.id === (d.source.id || d.source));
                const t = graphData.nodes.find(n => n.id === (d.target.id || d.target));
                if (s && t) {
                     if (s.heat === 'hot' && t.heat === 'hot') return 'rgba(239,68,68,0.2)';
                     if (s.heat === 'dead' || t.heat === 'dead') return 'rgba(107,114,128,0.08)';
                     return 'rgba(255,255,255,0.1)';
                }
                return 'rgba(255,255,255,0.05)';
            })
            .attr('stroke-width', d => (d.strength || 0.5) * 2)
            .attr('stroke-opacity', 0.6);

        const node = g.append('g').selectAll('g').data(graphData.nodes).join('g')
            .style('cursor', 'pointer')
            .call(d3.drag().on('start', dragStart).on('drag', dragging).on('end', dragEnd));

        node.append('circle').attr('class', 'node-glow')
            .attr('r', d => d.size + 6).attr('fill', d => heatColors[d.heat])
            .attr('opacity', d => d.heat === 'hot' ? 0.15 : d.heat === 'dead' ? 0.02 : 0.08)
            .attr('filter', 'url(#glow)');

        node.append('circle').attr('class', 'node-circle')
            .attr('r', d => d.size).attr('fill', d => `url(#g-${d.heat})`)
            .attr('stroke', d => groupColors[d.group] || '#7c3aed')
            .attr('stroke-width', d => d.heat === 'hot' ? 2 : 1).attr('stroke-opacity', 0.6);

        node.append('text').text(d => d.label)
            .attr('font-size', d => Math.max(10, d.size * 0.5) + 'px')
            .attr('fill', d => d.heat === 'dead' ? '#52525b' : '#f5f5f7')
            .attr('text-anchor', 'middle').attr('dy', d => d.size + 14)
            .attr('font-family', 'Inter, sans-serif')
            .attr('font-weight', d => d.heat === 'hot' ? 600 : 400)
            .attr('opacity', d => d.heat === 'dead' ? 0.3 : 0.8)
            .style('pointer-events', 'none');

        const tooltip = document.getElementById('node-tooltip');

        node.on('mouseenter', function (event, d) {
            d3.select(this).select('.node-glow').transition().duration(200).attr('opacity', 0.3);
            tooltip.innerHTML = `<div class="node-tooltip-title">${d.label}</div><div class="node-tooltip-heat">热度: ${d.heat.toUpperCase()} · 分组: ${d.group}</div><div style="margin-top:4px;font-size:11px;">${d.summary}</div>`;
            tooltip.classList.add('show');
        }).on('mousemove', function (event) {
            const rect = container.getBoundingClientRect();
            let x = event.clientX - rect.left + 12;
            let y = event.clientY - rect.top + 12;
            if (x + 260 > rect.width) x = event.clientX - rect.left - 272;
            if (y + 90 > rect.height) y = event.clientY - rect.top - 90;
            tooltip.style.left = x + 'px';
            tooltip.style.top = y + 'px';
        }).on('mouseleave', function (event, d) {
            d3.select(this).select('.node-glow').transition().duration(200)
                .attr('opacity', d => d.heat === 'hot' ? 0.15 : d.heat === 'dead' ? 0.02 : 0.08);
            tooltip.classList.remove('show');
        });

        simulation.on('tick', () => {
            link.attr('x1', d => d.source.x).attr('y1', d => d.source.y)
                .attr('x2', d => d.target.x).attr('y2', d => d.target.y);
            node.attr('transform', d => {
                d.x = Math.max(d.size + 5, Math.min(width - d.size - 5, d.x));
                d.y = Math.max(d.size + 5, Math.min(height - d.size - 5, d.y));
                return `translate(${d.x},${d.y})`;
            });
        });

        function dragStart(event, d) { if (!event.active) simulation.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y; }
        function dragging(event, d) { d.fx = event.x; d.fy = event.y; }
        function dragEnd(event, d) { if (!event.active) simulation.alphaTarget(0); d.fx = null; d.fy = null; }

        window.addEventListener('resize', () => {
            const w = container.clientWidth, h = container.clientHeight;
            svg.attr('width', w).attr('height', h).attr('viewBox', [0, 0, w, h]);
            simulation.force('center', d3.forceCenter(w / 2, h / 2))
                .force('x', d3.forceX(w / 2).strength(0.05))
                .force('y', d3.forceY(h / 2).strength(0.05)).alpha(0.3).restart();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initKnowledgeGraph);
    } else {
        initKnowledgeGraph();
    }
})();
