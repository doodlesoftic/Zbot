import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-[min(calc(100%-40px),1390px)] md:w-[min(calc(100%-64px),1390px)] lg:w-[min(calc(100%-96px),1390px)]",
        className
      )}
    >
      {children}
    </div>
  );
}
