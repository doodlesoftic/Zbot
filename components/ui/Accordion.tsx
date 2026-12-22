"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItemData {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItemData[];
  className?: string;
}

export function Accordion({ items, className }: AccordionProps) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      className={cn("divide-y divide-midnight/10 border-y border-midnight/10", className)}
    >
      {items.map((item, idx) => (
        <AccordionPrimitive.Item key={idx} value={`item-${idx}`}>
          <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger className="group flex flex-1 items-center justify-between gap-4 py-5 text-left text-lg font-medium text-midnight transition-colors hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nuit focus-visible:ring-offset-2 min-h-[44px] cursor-pointer">
              <span>{item.question}</span>
              <Plus
                className="h-5 w-5 shrink-0 text-midnight/70 transition-transform duration-200 group-data-[state=open]:rotate-45 group-data-[state=open]:text-forest"
                aria-hidden="true"
              />
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden text-base text-midnight/80 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <div className="pb-5 pr-8 leading-relaxed">{item.answer}</div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
