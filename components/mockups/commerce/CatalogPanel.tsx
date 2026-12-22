import Image from "next/image";
import { Minus, MoreVertical, Plus, X } from "lucide-react";
import { commerceSceneContent } from "@/content/commerce-scene";
import { cn } from "@/lib/utils";

const productImages = [
  "/brand/products/tee-2.jpg",
  "/brand/products/tee-3.jpg",
  "/brand/products/tee-4.jpg",
  "/brand/products/tee-5.jpg",
];

interface CatalogPanelProps {
  selectedCount: number;
  total: number;
  processing: boolean;
}

export function CatalogPanel({ selectedCount, total, processing }: CatalogPanelProps) {
  const { catalog } = commerceSceneContent;

  return (
    <div
      aria-hidden="true"
      style={{ left: 450, top: 30, width: 400, height: 500 }}
      className="absolute z-20 flex flex-col justify-between rounded-[20px] rounded-bl-[4px] border border-midnight/10 bg-paper p-4 shadow-[0_24px_60px_rgba(0,31,63,0.12)] select-none"
    >
      <div>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-midnight/10 pb-3">
          <X className="h-4 w-4 text-midnight/60" />
          <span className="text-[14px] font-semibold text-midnight">{catalog.title}</span>
          <MoreVertical className="h-4 w-4 text-midnight/60" />
        </div>

        {/* Product Rows */}
        <div className="mt-3 divide-y divide-midnight/10">
          {catalog.items.map((item, idx) => {
            const isAdded = idx < selectedCount;
            return (
              <div key={item.id} className="flex items-center justify-between py-2.5">
                <div className="flex items-center gap-3">
                  <span className="relative inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-mist border border-midnight/10 overflow-hidden">
                    <Image
                      src={productImages[idx] || "/brand/products/tee-1.jpg"}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </span>
                  <div>
                    <div className="text-[13px] font-medium text-midnight">{item.name}</div>
                    <div className="text-[12px] font-semibold text-forest">
                      ₹{item.price.toLocaleString("en-IN")}
                    </div>
                  </div>
                </div>

                {isAdded ? (
                  <div className="inline-flex items-center gap-2 rounded-lg border border-forest/30 bg-mist px-2 py-1 text-[11px] font-semibold text-midnight">
                    <Minus className="h-3 w-3 text-midnight/60" />
                    <span>1</span>
                    <Plus className="h-3 w-3 text-forest" />
                  </div>
                ) : (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-midnight/15 bg-paper text-midnight">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Cart Button */}
      <div
        className={cn(
          "flex h-11 w-full items-center justify-between rounded-[12px] rounded-bl-[4px] px-4 text-[13px] font-semibold text-white transition-colors",
          processing ? "bg-midnight" : "bg-forest"
        )}
      >
        <span>
          {processing
            ? "Processing..."
            : selectedCount > 0
            ? `View cart (${selectedCount} ${selectedCount === 1 ? "item" : "items"})`
            : "View cart"}
        </span>
        {total > 0 && !processing && (
          <span className="text-lime">₹{total.toLocaleString("en-IN")}</span>
        )}
      </div>
    </div>
  );
}
