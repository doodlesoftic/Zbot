"use client";

import { Calendar, Send } from "lucide-react";
import { broadcastSceneContent } from "@/content/broadcast-scene";
import { cn } from "@/lib/utils";

interface CampaignCardProps {
  status: "Ready" | "Sending" | "Sent";
  progress: number;
}

export function CampaignCard({ status, progress }: CampaignCardProps) {
  const { campaign } = broadcastSceneContent;

  return (
    <div
      aria-hidden="true"
      style={{ left: 430, top: 190, width: 260, height: 260 }}
      className="absolute z-20 flex flex-col justify-between rounded-[20px] rounded-bl-[4px] border border-midnight/10 bg-paper p-5 shadow-[0_20px_50px_rgba(0,31,63,0.1)] select-none"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[16px] font-semibold text-midnight">{campaign.title}</h3>
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
              status === "Sent"
                ? "bg-mantis/25 text-forest"
                : status === "Sending"
                ? "bg-lime text-midnight"
                : "bg-mist text-midnight/70"
            )}
          >
            {status}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {campaign.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-medium text-midnight/80 border border-midnight/10"
            >
              {chip}
            </span>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-[11px] text-midnight/65">
          <Calendar className="h-3.5 w-3.5 text-forest shrink-0" />
          <span>{campaign.schedule}</span>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-[11px] text-midnight/65 mb-1">
            <span>{campaign.contactsCount}</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-mist overflow-hidden">
            <div
              className="h-full rounded-full bg-forest transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex h-9 w-full items-center justify-center gap-2 rounded-[10px] bg-forest text-[12px] font-medium text-white">
          <Send className="h-3.5 w-3.5" />
          <span>{campaign.buttonLabel}</span>
        </div>
      </div>
    </div>
  );
}
