"use client";

import { motion, useReducedMotion } from "framer-motion";
import { flowBuilderContent, type FlowNodeData } from "@/content/flow-builder";

const EASE = [0.22, 1, 0.36, 1] as const;

interface ConnectorsProps {
  nodes: FlowNodeData[];
  hoveredNodeId: string | null;
  activeNodeId: string | null;
  edgesDrawn: boolean;
}

export function Connectors({
  nodes,
  hoveredNodeId,
  activeNodeId,
  edgesDrawn,
}: ConnectorsProps) {
  const shouldReduceMotion = useReducedMotion();
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 780 564"
    >
      {flowBuilderContent.edges.map((edge, idx) => {
        const from = nodeMap[edge.from];
        const to = nodeMap[edge.to];
        if (!from || !to) return null;

        const x1 = from.x + from.w;
        const y1 = from.y + from.h / 2;
        const x2 = to.x;
        const y2 = to.y + to.h / 2;
        const dx = Math.abs(x2 - x1) * 0.5;
        const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

        const isHighlighted =
          hoveredNodeId === edge.from ||
          hoveredNodeId === edge.to ||
          (activeNodeId &&
            flowBuilderContent.activePath.includes(edge.from) &&
            flowBuilderContent.activePath.includes(edge.to));

        return (
          <motion.path
            key={`${edge.from}-${edge.to}`}
            d={d}
            fill="none"
            stroke={isHighlighted ? "#00804C" : "rgba(0, 31, 63, 0.25)"}
            strokeWidth={isHighlighted ? 2 : 1.5}
            initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: edgesDrawn ? 1 : 0 }}
            transition={{
              duration: 0.3,
              delay: shouldReduceMotion ? 0 : idx * 0.08,
              ease: EASE,
            }}
          />
        );
      })}
    </svg>
  );
}
