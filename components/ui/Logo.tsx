import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  priority?: boolean;
  className?: string;
}

export function Logo({ priority = false, className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nuit focus-visible:ring-offset-2 rounded-sm",
        className
      )}
    >
      <Image
        src="/brand/zbot-logo-dark.png"
        alt="Zbot"
        width={165}
        height={44}
        priority={priority}
        className="h-[38px] md:h-[44px] w-auto object-contain"
      />
    </Link>
  );
}
