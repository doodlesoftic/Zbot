import Image from "next/image";

export function Hub() {
  return (
    <div
      aria-hidden="true"
      style={{ left: 230 - 65, top: 340 - 65, width: 130, height: 130 }}
      className="absolute z-20 flex items-center justify-center rounded-full bg-forest shadow-[0_20px_50px_rgba(0,128,76,0.28)] select-none"
    >
      <div className="flex h-[96px] w-[96px] items-center justify-center rounded-full border border-lime/40 bg-midnight">
        <Image
          src="/brand/zbot-favicon.png"
          alt="Zbot"
          width={56}
          height={56}
          className="h-14 w-14 rounded-xl object-contain"
        />
      </div>
    </div>
  );
}
