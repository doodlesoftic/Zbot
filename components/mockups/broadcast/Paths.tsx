import { broadcastSceneContent } from "@/content/broadcast-scene";

export function Paths({ active }: { active: boolean }) {
  const stroke = active ? "#00804C" : "rgba(0, 31, 63, 0.25)";

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1000 640"
    >
      {/* Preview (380, 320) -> Campaign Card (430, 320) */}
      <path
        d="M 380 320 C 400 320, 410 320, 430 320"
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeDasharray="6 6"
      />
      {/* Campaign Card (690, 300) -> Recipients */}
      {broadcastSceneContent.recipients.map((r) => {
        const x1 = 690;
        const y1 = 300;
        const x2 = r.x;
        const y2 = r.y + 32;
        const dx = (x2 - x1) * 0.5;
        return (
          <path
            key={r.id}
            d={`M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`}
            fill="none"
            stroke={stroke}
            strokeWidth="2"
            strokeDasharray="6 6"
          />
        );
      })}
    </svg>
  );
}
