import * as React from "react";
import { cn } from "@/lib/utils";

export type CardVariant = "paper" | "mist" | "midnight" | "product";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  indexNumber?: string;
}

export function Card({
  variant = "paper",
  indexNumber,
  className,
  children,
  ...props
}: CardProps) {
  const variants: Record<CardVariant, string> = {
    paper:
      "bg-paper border border-midnight/10 rounded-tail p-6 md:p-8 transition-all duration-150 hover:border-forest hover:-translate-y-1",
    mist: "bg-mist rounded-tail p-6 md:p-8",
    midnight: "bg-midnight text-white rounded-tail p-6 md:p-8 border border-white/10",
    product:
      "bg-paper border border-midnight/10 rounded-tail p-4 md:p-6 shadow-[0_24px_60px_-15px_rgba(0,31,63,0.14)]",
  };

  return (
    <div className={cn(variants[variant], className)} {...props}>
      {variant === "midnight" && indexNumber && (
        <div className="mb-4 text-sm font-medium tracking-[0.14em] text-lime">
          {indexNumber}
        </div>
      )}
      {children}
    </div>
  );
}
