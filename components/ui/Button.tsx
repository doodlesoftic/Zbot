import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "dark" | "link";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  darkSurface?: boolean;
  iconLeft?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = ButtonBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({
  variant = "primary",
  darkSurface = false,
  iconLeft,
  className,
  children,
  ...props
}: ButtonProps) {
  const focusRing = darkSurface
    ? "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-[3px] focus-visible:ring-offset-midnight"
    : "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nuit focus-visible:ring-offset-[3px] focus-visible:ring-offset-paper";

  const base =
    "group inline-flex items-center justify-between gap-4 whitespace-nowrap leading-none w-full min-[480px]:w-max shrink-0 min-h-[44px] font-medium transition-all duration-150 ease-[cubic-bezier(0.2,0.8,0.2,1)] cursor-pointer disabled:opacity-50 disabled:pointer-events-none";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "h-[52px] pl-6 pr-2 bg-forest text-white rounded-tail-sm hover:bg-[#00683d]",
    secondary: darkSurface
      ? "h-[52px] px-6 border-[1.5px] border-white/30 text-white rounded-tail-sm hover:bg-white hover:text-midnight justify-center"
      : "h-[52px] px-6 border-[1.5px] border-midnight text-midnight rounded-tail-sm hover:bg-midnight hover:text-white justify-center",
    dark: "h-[52px] pl-6 pr-2 bg-lime text-midnight rounded-tail-sm hover:bg-[#cdd938]",
    link: darkSurface
      ? "relative text-lime px-1 py-2 text-[16px] w-max justify-start gap-2"
      : "relative text-forest px-1 py-2 text-[16px] w-max justify-start gap-2",
  };

  const content = (
    <>
      {variant === "link" ? (
        <span className="relative inline-flex items-center gap-2">
          {iconLeft}
          <span>{children}</span>
          <span
            aria-hidden="true"
            className={cn(
              "absolute -bottom-1 left-0 h-[1.5px] w-full origin-left scale-x-0 transition-transform duration-150 group-hover:scale-x-100",
              darkSurface ? "bg-lime" : "bg-forest"
            )}
          />
        </span>
      ) : (
        <span className="inline-flex items-center gap-2">
          {iconLeft}
          <span>{children}</span>
        </span>
      )}
      {(variant === "primary" || variant === "dark") && (
        <span
          aria-hidden="true"
          className={cn(
            "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] rounded-bl-[3px] transition-transform duration-150",
            variant === "primary" ? "bg-lime text-midnight" : "bg-midnight text-lime"
          )}
        >
          <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
        </span>
      )}
    </>
  );

  const classes = cn(base, variants[variant], focusRing, className);

  if ("href" in props && props.href !== undefined) {
    const { href, ...rest } = props;
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
}
