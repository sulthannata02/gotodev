"use client";

import { useState } from "react";
import { ArrowRight, Layers } from "lucide-react";
import type { DiagramStep } from "@/types/curriculum";

interface InteractiveDiagramProps {
  title: string;
  caption: string;
  steps: DiagramStep[];
}

export function InteractiveDiagram({ title, caption, steps }: InteractiveDiagramProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = steps[activeIdx] ?? steps[0];

  if (!current) return null;

  return (
    <div className="border border-[rgba(196,206,255,0.18)] bg-[#0E1352] p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4 border-b border-[rgba(196,206,255,0.14)] pb-4">
        <div>
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-white">
            <Layers className="h-4 w-4 text-[#FF9F3F]" />
            <span>{title}</span>
          </h3>
          <p className="mt-1 text-xs text-[#B8C0EB]">{caption}</p>
        </div>
        <span className="shrink-0 font-mono-code text-xs tabular-nums text-[#FF9F3F]">
          {activeIdx + 1}/{steps.length}
        </span>
      </div>

      {/* Stepper Pills */}
      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:flex lg:flex-wrap">
        {steps.map((step, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={step.title}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`flex items-center gap-2 px-3 py-2 text-left text-xs font-semibold transition-colors ${
                isActive
                  ? "bg-[#EC482C] text-white"
                  : "border border-[rgba(196,206,255,0.16)] bg-[#141A64] text-[#B8C0EB] hover:border-[#FF9F3F]/60 hover:text-white"
              }`}
            >
              <span className="tabular-nums opacity-80">{idx + 1}.</span>
              <span className="truncate">{step.title.replace(/^\d+\.\s*/, "")}</span>
            </button>
          );
        })}
      </div>

      {/* Active Step Visual Detail */}
      <div className="mt-4 border border-[rgba(196,206,255,0.16)] bg-[#050A32] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-base font-bold text-white">{current.title}</p>
          <span className="border border-[#FF9F3F]/35 bg-[#FF9F3F]/10 px-2.5 py-0.5 text-xs font-medium text-[#FF9F3F]">
            {current.actor}
          </span>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-[#D6DCFA]">{current.detail}</p>

        {current.snippet && (
          <pre className="mt-3 overflow-x-auto border border-[rgba(196,206,255,0.12)] bg-[#0A1045] p-3 font-mono-code text-xs leading-relaxed text-[#FFCF8B]">
            {current.snippet}
          </pre>
        )}

        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={() => setActiveIdx((prev) => (prev + 1) % steps.length)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF9F3F] hover:text-white"
          >
            <span>Tahap berikutnya</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
