import { Check } from "lucide-react";
import { formSceneContent } from "@/content/form-scene";
import { cn } from "@/lib/utils";

interface SignupFormProps {
  typedName: string;
  typedEmail: string;
  termsChecked: boolean;
}

export function SignupForm({ typedName, typedEmail, termsChecked }: SignupFormProps) {
  const { signupForm } = formSceneContent;

  return (
    <div
      aria-hidden="true"
      style={{ left: 480, top: 70, width: 340, height: 470, transform: "rotate(3deg)" }}
      className="absolute z-20 flex flex-col justify-between rounded-[20px] rounded-bl-[4px] border border-midnight/10 bg-paper p-5 shadow-[0_24px_60px_rgba(0,31,63,0.14)] select-none"
    >
      <div className="space-y-4">
        <h3 className="text-[16px] font-semibold text-midnight leading-snug">
          {signupForm.title}
        </h3>

        <div className="space-y-3">
          <div>
            <div className="text-[11px] font-medium text-midnight/70 mb-1">Name</div>
            <div
              className={cn(
                "flex h-10 items-center rounded-xl border px-3 text-[12px] text-midnight bg-mist",
                typedName ? "border-forest" : "border-midnight/15"
              )}
            >
              {typedName || <span className="text-midnight/40">Your name</span>}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-medium text-midnight/70 mb-1">Email</div>
            <div
              className={cn(
                "flex h-10 items-center rounded-xl border px-3 text-[12px] text-midnight bg-mist",
                typedEmail ? "border-forest" : "border-midnight/15"
              )}
            >
              {typedEmail || <span className="text-midnight/40">you@example.com</span>}
            </div>
          </div>
        </div>

        <div className="space-y-2.5 pt-1 text-[12px]">
          <div className="flex items-center gap-2.5 text-midnight">
            <span
              className={cn(
                "inline-flex h-4 w-4 items-center justify-center rounded border",
                termsChecked
                  ? "border-forest bg-forest text-white"
                  : "border-midnight/25 bg-paper"
              )}
            >
              {termsChecked && <Check className="h-3 w-3" />}
            </span>
            <span>{signupForm.termsLabel}</span>
          </div>
          <div className="flex items-center gap-2.5 text-midnight/65">
            <span className="inline-flex h-4 w-4 rounded border border-midnight/25 bg-paper" />
            <span>{signupForm.offersLabel}</span>
          </div>
        </div>
      </div>

      <div className="flex h-11 w-full items-center justify-center rounded-[12px] rounded-bl-[4px] bg-forest text-[13px] font-semibold text-white">
        {signupForm.button}
      </div>
    </div>
  );
}
