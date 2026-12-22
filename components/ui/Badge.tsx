import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "lime" | "mist" | "midnight" | "mantis";
  className?: string;
}

export function Badge({ children, variant = "lime", className }: BadgeProps) {
  const variants = {
    lime: "bg-lime text-midnight",
    mist: "bg-mist text-midnight border border-midnight/10",
    midnight: "bg-midnight text-white",
    mantis: "bg-mantis text-midnight",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium tracking-wide",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
