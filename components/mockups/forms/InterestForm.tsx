import { Check, MoreVertical, X } from "lucide-react";
import { formSceneContent } from "@/content/form-scene";
import { cn } from "@/lib/utils";

interface InterestFormProps {
  checkedCount: number;
  confirmed: boolean;
}

export function InterestForm({ checkedCount, confirmed }: InterestFormProps) {
  const { interestForm } = formSceneContent;
  const activeSet = new Set(interestForm.selected.slice(0, checkedCount));

  return (
    <div
      aria-hidden="true"
      style={{ left: 80, top: 90, width: 340, height: 440, transform: "rotate(-3deg)" }}
      className="absolute z-10 flex flex-col justify-between rounded-[20px] rounded-bl-[4px] border border-midnight/10 bg-paper p-5 shadow-[0_24px_60px_rgba(0,31,63,0.12)] select-none"
    >
      <div>
        <div className="flex items-center justify-between border-b border-midnight/10 pb-3">
          <X className="h-4 w-4 text-midnight/60" />
          <span className="text-[13px] font-semibold text-midnight">{interestForm.header}</span>
          <MoreVertical className="h-4 w-4 text-midnight/60" />
        </div>

        <h3 className="mt-4 text-[16px] font-semibold text-midnight">
          {interestForm.title}
        </h3>
        <p className="mt-0.5 text-[12px] text-midnight/60">{interestForm.subtitle}</p>

        <div className="mt-4 space-y-2">
          {interestForm.options.map((opt) => {
            const checked = activeSet.has(opt);
            return (
              <div
                key={opt}
                className={cn(
                  "flex items-center justify-between rounded-xl border px-3 py-2 text-[12px] transition-colors",
                  checked
                    ? "border-forest bg-mist font-medium text-midnight"
                    : "border-midnight/10 bg-paper text-midnight/75"
                )}
              >
                <span>{opt}</span>
                <span
                  className={cn(
                    "inline-flex h-4 w-4 items-center justify-center rounded border",
                    checked
                      ? "border-forest bg-forest text-white"
                      : "border-midnight/25 bg-paper"
                  )}
                >
                  {checked && <Check className="h-3 w-3" />}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <div
          className={cn(
            "flex h-10 w-full items-center justify-center gap-1.5 rounded-[10px] text-[12px] font-semibold text-white transition-colors",
            confirmed ? "bg-midnight" : "bg-forest"
          )}
        >
          {confirmed && <Check className="h-3.5 w-3.5 text-lime" />}
          <span>{interestForm.button}</span>
        </div>
        <div className="text-center text-[10px] text-midnight/45">
          {interestForm.footer}
        </div>
      </div>
    </div>
  );
}
