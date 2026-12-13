import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-2.5">
      {items.map((item, i) => {
        const isOpen = open === i;
        const idx = String(i + 1).padStart(2, "0");
        return (
          <div
            key={item.q}
            className={cn(
              "rounded-md border bg-[#141B24] transition-colors overflow-hidden",
              isOpen ? "border-blue-500/45 border-l-2 border-l-[#3B82F6]" : "border-blue-500/18",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#19222E]"
            >
              <span className="flex items-start gap-3.5">
                <span className="font-mono text-xs font-bold text-[#3B82F6] pt-1">{idx}</span>
                <span className="font-display text-sm sm:text-base font-semibold text-[#F1F5F9]">
                  {item.q}
                </span>
              </span>
              <ChevronDown
                className={cn(
                  "size-5 shrink-0 text-[#60A5FA] transition-transform duration-200",
                  isOpen && "rotate-180",
                )}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${i}`}
                className="border-t border-slate-800/80 px-5 py-4 pl-12 text-sm sm:text-base text-[#94A3B8] leading-relaxed"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
