"use client";

import { flowBuilderContent } from "@/content/flow-builder";
import { Connectors } from "./Connectors";
import { FlowNode } from "./FlowNode";
import { ChatPreview } from "./ChatPreview";

interface CanvasProps {
  activeNodeId: string | null;
  hoveredNodeId: string | null;
  onHoverNode: (id: string | null) => void;
  edgesDrawn: boolean;
}

export function Canvas({
  activeNodeId,
  hoveredNodeId,
  onHoverNode,
  edgesDrawn,
}: CanvasProps) {
  return (
    <div
      className="relative h-[564px] w-[780px] bg-mist overflow-hidden"
      style={{
        backgroundImage: "radial-gradient(rgba(0,31,63,0.16) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      <Connectors
        nodes={flowBuilderContent.nodes}
        hoveredNodeId={hoveredNodeId}
        activeNodeId={activeNodeId}
        edgesDrawn={edgesDrawn}
      />
      {flowBuilderContent.nodes.map((node) => (
        <FlowNode
          key={node.id}
          node={node}
          isActive={activeNodeId === node.id}
          isHovered={hoveredNodeId === node.id}
          onHover={onHoverNode}
        />
      ))}
      <ChatPreview activeNodeId={activeNodeId} />
    </div>
  );
}
