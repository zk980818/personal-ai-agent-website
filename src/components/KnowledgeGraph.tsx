import { useEffect, useRef } from 'react'
import * as d3 from 'd3'
import { graphData, heatColors, groupColors, type GraphNode, type GraphLink } from '../data/graphData'

export default function KnowledgeGraph() {
  const containerRef = useRef<HTMLDivElement>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const width = container.clientWidth
    const height = container.clientHeight

    // Clear any existing SVG
    container.innerHTML = ''

    const svg = d3.select(container).append('svg')
      .attr('width', width).attr('height', height)
      .attr('viewBox', [0, 0, width, height])

    const defs = svg.append('defs')
    Object.entries(heatColors).forEach(([key, color]) => {
      const grad = defs.append('radialGradient').attr('id', `g-${key}`)
      grad.append('stop').attr('offset', '0%').attr('stop-color', color).attr('stop-opacity', 1)
      grad.append('stop').attr('offset', '100%').attr('stop-color', color).attr('stop-opacity', 0.3)
    })

    const filter = defs.append('filter').attr('id', 'glow')
      .attr('x', '-50%').attr('y', '-50%').attr('width', '200%').attr('height', '200%')
    filter.append('feGaussianBlur').attr('stdDeviation', 4).attr('result', 'blur')
    const merge = filter.append('feMerge')
    merge.append('feMergeNode').attr('in', 'blur')
    merge.append('feMergeNode').attr('in', 'SourceGraphic')

    const g = svg.append('g')
    const zoom = d3.zoom<SVGSVGElement, unknown>().scaleExtent([0.3, 3]).on('zoom', (e) => g.attr('transform', e.transform))
    svg.call(zoom)

    const nodes = graphData.nodes.map(n => ({ ...n })) as GraphNode[]
    const links = graphData.links.map(l => ({ ...l })) as GraphLink[]

    const simulation = d3.forceSimulation<GraphNode>(nodes)
      .force('link', d3.forceLink<GraphNode, GraphLink>(links).id(d => d.id)
        .distance(d => 80 + (1 - (d.strength || 0.5)) * 60)
        .strength(d => d.strength || 0.3))
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide<GraphNode>().radius(d => d.size + 8))
      .force('x', d3.forceX(width / 2).strength(0.05))
      .force('y', d3.forceY(height / 2).strength(0.05))

    const link = g.append('g').selectAll('line').data(links).join('line')
      .attr('stroke', d => {
        const s = nodes.find(n => n.id === (typeof d.source === 'string' ? d.source : d.source.id))
        const t = nodes.find(n => n.id === (typeof d.target === 'string' ? d.target : d.target.id))
        if (s && t) {
          if (s.heat === 'hot' && t.heat === 'hot') return 'rgba(239,68,68,0.2)'
          if (s.heat === 'dead' || t.heat === 'dead') return 'rgba(107,114,128,0.08)'
          return 'rgba(255,255,255,0.1)'
        }
        return 'rgba(255,255,255,0.05)'
      })
      .attr('stroke-width', d => (d.strength || 0.5) * 2)
      .attr('stroke-opacity', 0.6)

    const node = g.append('g').selectAll<SVGGElement, GraphNode>('g').data(nodes).join('g')
      .style('cursor', 'pointer')
      .call(d3.drag<SVGGElement, GraphNode>()
        .on('start', (event, d) => { if (!event.active) simulation.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y })
        .on('drag', (event, d) => { d.fx = event.x; d.fy = event.y })
        .on('end', (event, d) => { if (!event.active) simulation.alphaTarget(0); d.fx = null; d.fy = null })
      )

    node.append('circle').attr('class', 'node-glow')
      .attr('r', d => d.size + 6).attr('fill', d => heatColors[d.heat])
      .attr('opacity', d => d.heat === 'hot' ? 0.15 : d.heat === 'dead' ? 0.02 : 0.08)
      .attr('filter', 'url(#glow)')

    node.append('circle').attr('class', 'node-circle')
      .attr('r', d => d.size).attr('fill', d => `url(#g-${d.heat})`)
      .attr('stroke', d => groupColors[d.group] || '#71717a')
      .attr('stroke-width', d => d.heat === 'hot' ? 2 : 1).attr('stroke-opacity', 0.6)

    node.append('text').text(d => d.label)
      .attr('font-size', d => Math.max(10, d.size * 0.5) + 'px')
      .attr('fill', d => d.heat === 'dead' ? '#52525b' : '#f5f5f7')
      .attr('text-anchor', 'middle').attr('dy', d => d.size + 14)
      .attr('font-family', 'Inter, sans-serif')
      .attr('font-weight', d => d.heat === 'hot' ? 600 : 400)
      .attr('opacity', d => d.heat === 'dead' ? 0.3 : 0.8)
      .style('pointer-events', 'none')

    const tooltip = tooltipRef.current

    node.on('mouseenter', function (event, d) {
      d3.select(this).select('.node-glow').transition().duration(200).attr('opacity', 0.3)
      if (tooltip) {
        tooltip.innerHTML = `<div class="node-tooltip-title">${d.label}</div><div class="node-tooltip-heat">热度: ${d.heat.toUpperCase()} · 分组: ${d.group}</div><div style="margin-top:4px;font-size:11px;">${d.summary}</div>`
        tooltip.classList.add('show')
      }
    }).on('mousemove', function (event) {
      if (!tooltip || !container) return
      const rect = container.getBoundingClientRect()
      let x = event.clientX - rect.left + 12
      let y = event.clientY - rect.top + 12
      if (x + 260 > rect.width) x = event.clientX - rect.left - 272
      if (y + 90 > rect.height) y = event.clientY - rect.top - 90
      tooltip.style.left = x + 'px'
      tooltip.style.top = y + 'px'
    }).on('mouseleave', function (event, d) {
      d3.select(this).select('.node-glow').transition().duration(200)
        .attr('opacity', d.heat === 'hot' ? 0.15 : d.heat === 'dead' ? 0.02 : 0.08)
      if (tooltip) tooltip.classList.remove('show')
    })

    simulation.on('tick', () => {
      link.attr('x1', d => (d.source as GraphNode).x!).attr('y1', d => (d.source as GraphNode).y!)
        .attr('x2', d => (d.target as GraphNode).x!).attr('y2', d => (d.target as GraphNode).y!)
      node.attr('transform', d => {
        d.x = Math.max(d.size + 5, Math.min(width - d.size - 5, d.x!))
        d.y = Math.max(d.size + 5, Math.min(height - d.size - 5, d.y!))
        return `translate(${d.x},${d.y})`
      })
    })

    const onResize = () => {
      const w = container.clientWidth, h = container.clientHeight
      svg.attr('width', w).attr('height', h).attr('viewBox', [0, 0, w, h])
      simulation.force('center', d3.forceCenter(w / 2, h / 2))
        .force('x', d3.forceX(w / 2).strength(0.05))
        .force('y', d3.forceY(h / 2).strength(0.05)).alpha(0.3).restart()
    }
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      simulation.stop()
      container.innerHTML = ''
    }
  }, [])

  return (
    <>
      <div ref={containerRef} className="w-full h-[480px] bg-ink-2 border border-white/8 rounded-3xl overflow-hidden relative" />
      <div ref={tooltipRef} className="node-tooltip" />
    </>
  )
}
