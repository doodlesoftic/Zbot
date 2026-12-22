import Image from "next/image";
import { Check, ExternalLink, Reply } from "lucide-react";
import { carouselSceneContent } from "@/content/carousel-scene";
import { cn } from "@/lib/utils";

interface CarouselCardProps {
  name: string;
  detail: string;
  image: string;
  position: "left" | "center" | "right";
  showAdded: boolean;
}

const posStyles = {
  left: { left: 50, top: 240, scale: 1, zIndex: 20 },
  center: { left: 365, top: 215, scale: 1.05, zIndex: 30 },
  right: { left: 680, top: 240, scale: 1, zIndex: 20 },
};

export function CarouselCard({ name, detail, image, position, showAdded }: CarouselCardProps) {
  const s = posStyles[position];
  const isCenter = position === "center";

  return (
    <div
      aria-hidden="true"
      style={{
        left: s.left,
        top: s.top,
        width: 270,
        height: 300,
        transform: `scale(${s.scale})`,
        zIndex: s.zIndex,
      }}
      className={cn(
        "absolute flex flex-col justify-between rounded-[20px] rounded-bl-[4px] border bg-paper p-4 transition-all duration-500 select-none",
        isCenter
          ? "border-forest shadow-[0_28px_70px_rgba(0,31,63,0.18)]"
          : "border-midnight/10 shadow-[0_16px_40px_rgba(0,31,63,0.1)]"
      )}
    >
      <div>
        <div className="relative h-28 w-full rounded-xl bg-mist border border-midnight/10 overflow-hidden">
          <Image src={image} alt={name} fill className="object-cover" />
          {isCenter && showAdded && (
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-lime px-2.5 py-0.5 text-[10px] font-semibold text-midnight shadow-xs">
              <Check className="h-3 w-3" />
              {carouselSceneContent.addedChip}
            </span>
          )}
        </div>
        <div className="mt-3 text-[14px] font-semibold text-midnight">{name}</div>
        <div className="text-[12px] text-midnight/70">{detail}</div>
      </div>

      <div className="space-y-1.5 border-t border-midnight/10 pt-2.5">
        <div className="flex h-8 w-full items-center justify-center gap-1.5 rounded-[10px] bg-forest text-[11px] font-semibold text-white">
          <ExternalLink className="h-3 w-3" />
          <span>{carouselSceneContent.buttons.buy}</span>
        </div>
        <div className="flex h-8 w-full items-center justify-center gap-1.5 rounded-[10px] bg-mist text-[11px] font-medium text-midnight">
          <Reply className="h-3 w-3" />
          <span>{carouselSceneContent.buttons.more}</span>
        </div>
      </div>
    </div>
  );
}
