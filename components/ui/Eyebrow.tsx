import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}

export function Eyebrow({ children, dark = false, className }: EyebrowProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.14em]",
        dark ? "text-white/80" : "text-midnight/80",
        className
      )}
    >
      <span className="h-2 w-2 shrink-0 bg-lime" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
