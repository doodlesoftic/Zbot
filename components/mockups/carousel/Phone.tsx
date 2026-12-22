import Image from "next/image";
import { carouselSceneContent } from "@/content/carousel-scene";

export function Phone() {
  const { phone } = carouselSceneContent;

  return (
    <>
      {/* Phone Frame (x340 y20, 320x580) */}
      <div
        aria-hidden="true"
        style={{ left: 340, top: 20, width: 320, height: 580 }}
        className="absolute z-10 flex flex-col rounded-t-[32px] border border-midnight/15 bg-paper shadow-xl overflow-hidden select-none"
      >
        <div className="flex items-center justify-between bg-midnight px-5 pt-3 pb-1 text-[10px] text-white/75">
          <span>9:41</span>
          <span>5G</span>
        </div>
        <div className="flex items-center gap-3 bg-midnight px-4 py-3 text-white">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-lime text-xs font-bold text-midnight">
            {phone.initials}
          </span>
          <span className="text-sm font-medium">{phone.brand}</span>
        </div>
        <div className="flex-1 bg-mist/70 p-4">
          <div className="rounded-[14px] rounded-bl-[4px] border border-midnight/10 bg-paper px-3 py-2 text-[12px] text-midnight shadow-xs">
            {phone.greeting}
          </div>
        </div>
      </div>

      {/* Overlapping WhatsApp 64px Tile */}
      <div
        aria-hidden="true"
        style={{ left: 312, top: 44, width: 64, height: 64 }}
        className="absolute z-20 flex items-center justify-center rounded-[18px] rounded-bl-[4px] border border-midnight/10 bg-paper shadow-lg"
      >
        <Image
          src="/brand/whatsapp.png"
          alt="WhatsApp"
          width={36}
          height={36}
          className="h-9 w-9 object-contain"
        />
      </div>
    </>
  );
}
