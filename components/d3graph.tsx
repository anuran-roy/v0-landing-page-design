"use client"

import { useEffect, useRef } from "react"
import * as d3 from "d3"

interface Node extends d3.SimulationNodeDatum {
  id: string
  type: "primary" | "secondary"
}

interface Link extends d3.SimulationLinkDatum<Node> {
  source: string | Node
  target: string | Node
}

interface D3GraphProps {
  opacity?: number
}

export default function D3Graph({ opacity = 1 }: D3GraphProps) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current) return

    const svg = d3.select(svgRef.current)
    const width = svgRef.current.clientWidth
    const height = svgRef.current.clientHeight

    svg.selectAll("*").remove()

    // Generate network data
    const numNodes = 120
    const nodes: Node[] = []

    for (let i = 0; i < numNodes; i++) {
      nodes.push({
        id: `node-${i}`,
        type: Math.random() < 0.15 ? "primary" : "secondary",
      })
    }

    const links: Link[] = []
    nodes.forEach((node, i) => {
      const numConnections = Math.floor(Math.random() * 4) + 2
      for (let j = 0; j < numConnections; j++) {
        const targetIndex = Math.floor(Math.random() * numNodes)
        if (targetIndex !== i) {
          links.push({
            source: node.id,
            target: nodes[targetIndex].id,
          })
        }
      }
    })

    // Create force simulation
    const simulation = d3
      .forceSimulation(nodes)
      .force(
        "link",
        d3
          .forceLink<Node, Link>(links)
          .id((d) => d.id)
          .distance(50),
      )
      .force("charge", d3.forceManyBody().strength(-100))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide().radius(10))

    // Create container group
    const g = svg.append("g")

    // Draw links
    const link = g
      .append("g")
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke", "#1e293b")
      .attr("stroke-opacity", 0.4)
      .attr("stroke-width", 0.5)

    // Draw nodes
    const node = g
      .append("g")
      .selectAll("circle")
      .data(nodes)
      .join("circle")
      .attr("r", (d) => (d.type === "primary" ? 6 : 4))
      .attr("fill", (d) => (d.type === "primary" ? "#ff6b35" : "#06b6d4"))
      .attr("stroke", (d) => (d.type === "primary" ? "#ff8c5a" : "#22d3ee"))
      .attr("stroke-width", 1)
      .style("filter", "drop-shadow(0 0 3px currentColor)")

    // Update positions on simulation tick
    simulation.on("tick", () => {
      link
        .attr("x1", (d) => (d.source as Node).x || 0)
        .attr("y1", (d) => (d.source as Node).y || 0)
        .attr("x2", (d) => (d.target as Node).x || 0)
        .attr("y2", (d) => (d.target as Node).y || 0)

      node.attr("cx", (d) => d.x || 0).attr("cy", (d) => d.y || 0)
    })

    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.75, 1.25])
      .on("zoom", (event) => {
        g.attr("transform", event.transform)
      })

    svg.call(zoom)

    // Cleanup
    return () => {
      simulation.stop()
    }
  }, [])

  return <svg ref={svgRef} className="w-full h-full" style={{ opacity, background: "#050505" }} />
}
