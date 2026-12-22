import { ChevronRight } from "lucide-react";

interface ConnectorsProps {
  nodePositions: { id: string; x: number; y: number }[];
  activeAppId: string | null;
}

export function Connectors({ nodePositions, activeAppId }: ConnectorsProps) {
  return (
    <>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 960 640"
      >
        {nodePositions.map((n) => (
          <line
            key={n.id}
            x1={n.x}
            y1={n.y}
            x2={230}
            y2={340}
            stroke={activeAppId === n.id ? "#00804C" : "rgba(0, 31, 63, 0.2)"}
            strokeWidth={activeAppId === n.id ? 2 : 1.5}
            strokeDasharray="5 5"
          />
        ))}
        <line
          x1={295}
          y1={340}
          x2={560}
          y2={340}
          stroke="#00804C"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
      </svg>

      {/* Chevrons hub -> phone */}
      <div
        aria-hidden="true"
        style={{ left: 390, top: 328 }}
        className="absolute z-10 flex items-center text-forest"
      >
        <ChevronRight className="h-5 w-5" />
        <ChevronRight className="h-5 w-5 -ml-2" />
        <ChevronRight className="h-5 w-5 -ml-2" />
      </div>
    </>
  );
}
