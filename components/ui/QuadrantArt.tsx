import { cn } from "@/lib/utils";

interface QuadrantArtProps {
  dark?: boolean;
  className?: string;
}

export function QuadrantArt({ dark = false, className }: QuadrantArtProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "grid grid-cols-2 grid-rows-2 gap-1.5 overflow-hidden rounded-tail p-1.5",
        dark ? "bg-midnight/60" : "bg-mist",
        className
      )}
    >
      <div
        className="rounded-tl-[18px] rounded-tr-[4px] rounded-br-[4px] rounded-bl-[4px]"
        style={{
          background: dark
            ? "conic-gradient(from 180deg at 50% 50%, #001F3F 0deg, #1E488F 180deg, #00804C 360deg)"
            : "conic-gradient(from 180deg at 50% 50%, #F6F7ED 0deg, #DBE64C 180deg, #74C365 360deg)",
        }}
      />
      <div
        className="rounded-tr-[18px] rounded-tl-[4px] rounded-br-[4px] rounded-bl-[4px]"
        style={{
          background: dark
            ? "conic-gradient(from 90deg at 50% 50%, #1E488F 0deg, #DBE64C 160deg, #001F3F 360deg)"
            : "conic-gradient(from 90deg at 50% 50%, #74C365 0deg, #00804C 180deg, #F6F7ED 360deg)",
        }}
      />
      <div
        className="rounded-bl-[4px] rounded-tl-[4px] rounded-tr-[4px] rounded-br-[4px]"
        style={{
          background: dark
            ? "conic-gradient(from 270deg at 50% 50%, #00804C 0deg, #001F3F 200deg, #1E488F 360deg)"
            : "conic-gradient(from 270deg at 50% 50%, #DBE64C 0deg, #F6F7ED 180deg, #74C365 360deg)",
        }}
      />
      <div
        className="rounded-br-[18px] rounded-tl-[4px] rounded-tr-[4px] rounded-bl-[4px]"
        style={{
          background: dark
            ? "conic-gradient(from 0deg at 50% 50%, #DBE64C 0deg, #74C365 140deg, #001F3F 360deg)"
            : "conic-gradient(from 0deg at 50% 50%, #00804C 0deg, #DBE64C 180deg, #F6F7ED 360deg)",
        }}
      />
    </div>
  );
}
