import Image from "next/image";
import { ArrowRight, Heart, MessageCircle, MoreHorizontal, Send } from "lucide-react";
import { ctwaSceneContent } from "@/content/ctwa-scene";

export function AdPost() {
  const { ad } = ctwaSceneContent;

  return (
    <div
      aria-hidden="true"
      style={{ left: 50, top: 60, width: 300, height: 470 }}
      className="absolute z-20 flex flex-col justify-between rounded-[20px] rounded-bl-[4px] border border-midnight/10 bg-paper p-3.5 shadow-[0_20px_50px_rgba(0,31,63,0.1)] select-none"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-midnight text-[11px] font-bold text-lime">
            {ad.initials}
          </span>
          <div>
            <div className="text-[12px] font-semibold text-midnight leading-tight">
              {ad.handle}
            </div>
            <div className="text-[10px] text-midnight/55">{ad.sponsored}</div>
          </div>
        </div>
        <MoreHorizontal className="h-4 w-4 text-midnight/50" />
      </div>

      {/* Product Art */}
      <div className="relative my-2.5 h-56 w-full rounded-xl bg-mist border border-midnight/10 overflow-hidden">
        <Image
          src="/brand/products/tee-1.jpg"
          alt="Urban Loom shirt"
          fill
          className="object-cover"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-lime px-3 py-1 text-[11px] font-semibold text-midnight shadow-xs">
          {ad.offerTag}
        </span>
      </div>

      {/* Forest WhatsApp Bar */}
      <div className="flex h-10 w-full items-center justify-between rounded-[10px] bg-forest px-3 text-white">
        <div className="flex items-center gap-2">
          <Image
            src="/brand/whatsapp.png"
            alt="WhatsApp"
            width={18}
            height={18}
            className="h-[18px] w-[18px] object-contain"
          />
          <span className="text-[11px] font-medium">{ad.ctaLabel}</span>
        </div>
        <ArrowRight className="h-3.5 w-3.5" />
      </div>

      {/* Actions + Caption */}
      <div className="mt-2.5 space-y-1.5">
        <div className="flex items-center gap-3 text-midnight/70">
          <Heart className="h-4 w-4 text-forest fill-forest" />
          <MessageCircle className="h-4 w-4" />
          <Send className="h-4 w-4" />
        </div>
        <p className="text-[11px] text-midnight/80">
          <span className="font-semibold text-midnight">{ad.handle}</span> {ad.caption}
        </p>
      </div>
    </div>
  );
}
