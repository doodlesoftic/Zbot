import { Check, CheckCheck } from "lucide-react";

interface RecipientNodeProps {
  id: string;
  x: number;
  y: number;
  status: "Ready" | "Sending" | "Sent";
}

export function RecipientNode({ id, x, y, status }: RecipientNodeProps) {
  return (
    <div
      aria-hidden="true"
      style={{ left: x, top: y, width: 64, height: 64 }}
      className="absolute z-20 flex items-center justify-center rounded-full border-2 border-paper bg-midnight text-sm font-bold text-lime shadow-md select-none"
    >
      <span>{id}</span>
      <span className="absolute -bottom-1 -right-1 inline-flex h-6 w-6 items-center justify-center rounded-full border border-paper bg-forest text-white">
        {status === "Sent" ? (
          <CheckCheck className="h-3.5 w-3.5 text-lime" />
        ) : (
          <Check className="h-3.5 w-3.5" />
        )}
      </span>
    </div>
  );
}
